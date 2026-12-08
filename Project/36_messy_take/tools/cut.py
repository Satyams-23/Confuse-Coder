"""Step 3. Cut the kept pieces into one clean take.
   python cut.py WORKDIR [--pace fast|normal] [--no-video]
   Reads pieces.json + keep.json. Writes face.mp4 (silent), voice.wav, words.json, cuts.json, preview.mp4."""
import sys; sys.stdout.reconfigure(encoding='utf-8', errors='replace')   # Windows consoles crash on Hindi
import argparse, json, os, re, subprocess
import numpy as np
from choose import sim, toks
from listen import load
FPS, SR = 30, 48000

def run(*a): return subprocess.run(['ffmpeg', '-hide_banner', '-y', *map(str, a)], check=True, capture_output=True, text=True, encoding='utf-8', errors='replace').stderr

def times(text, heard, a, b):
    """Start/end of every written word, anchored on the heard words that sound the same."""
    A = toks(text); H = [(w, heard[k]) for w, k in toks(' '.join(re.sub(r'\s+', '', h[2]) or '-' for h in heard))]
    n, m = len(A), len(H)
    T = [[0.0] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            v = sim(A[i][0], H[j][0]); T[i][j] = max(T[i + 1][j], T[i][j + 1], T[i + 1][j + 1] + v if v else 0)
    hit = {}; i = j = 0
    while i < n and j < m:
        v = sim(A[i][0], H[j][0])
        if v and T[i][j] == T[i + 1][j + 1] + v:
            s, e, _ = H[j][1]; o = hit.get(A[i][1]); hit[A[i][1]] = [min(s, o[0]), max(e, o[1])] if o else [s, e]; i += 1; j += 1
        elif T[i][j] == T[i + 1][j]: i += 1
        else: j += 1
    W = text.split(); out = [hit.get(k) for k in range(len(W))]; k = 0
    while k < len(W):
        if out[k]: k += 1; continue
        q = k
        while q < len(W) and not out[q]: q += 1
        lo = out[k - 1][1] if k else a; hi = max(lo + 0.05 * (q - k), out[q][0] if q < len(W) else b)
        L = sum(len(w) + 1 for w in W[k:q]); c = 0
        for z in range(k, q):
            s = lo + (hi - lo) * c / L; c += len(W[z]) + 1; out[z] = [s, lo + (hi - lo) * c / L]
        k = q
    return [(w, *t) for w, t in zip(W, out)]

# pace: words per second to aim for, slowest and fastest speed-up, padding before/after a piece, longest pause kept inside a line
PACE = {'normal': (3.7, 1.0, 1.15, 0.10, 0.14, 9), 'fast': (4.8, 1.12, 1.25, 0.06, 0.08, 0.22)}

def quiet(x, sr, a, b, thr, longest):
    """Split a..b where the voice stops for longer than `longest` seconds."""
    h = 0.02; n = int((b - a) / h); out = []; st = a; run = 0
    for i in range(n + 1):
        y = x[int((a + i * h) * sr):int((a + (i + 1) * h) * sr)]
        if i < n and len(y) and 20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-5) < thr: run += 1; continue
        q = a + i * h
        if run * h > longest and i < n and q - run * h > a + 0.15: out.append([st, q - run * h + 0.07]); st = q - 0.05
        run = 0
    out.append([st, b]); return [q for q in out if q[1] - q[0] >= 0.25] or [[a, b]]   # tiny leftovers are clicks or breaths

def plan(P, keep, total, pace, x, sr, thr):
    goal, slow, top, pre, post, longest = PACE[pace]
    segs = []; words = []; f0 = 0
    for k in keep:
        p = P[k['piece']]; a, b = k.get('from', p['a']), k.get('to', p['b'])
        hd = [w for w in p['words'] if w[1] > a and w[0] < b]
        marks = [w.split('*') for w in k['text'].split()]   # word*y = highlight colour y/r/g/c
        marks = [(m[0] + m[1][1:], m[1][0]) if len(m) > 1 else m for m in marks]; text = ' '.join(m[0] for m in marks)
        ww = times(text, hd, a, b)
        sa = a if 'from' in k else max(0, a - pre); sb = b if 'to' in k else min(total, b + post)
        parts = quiet(x, sr, sa, sb, thr, longest); spoken = sum(q[1] - q[0] for q in parts) - pre - post
        sp = k.get('speed') or (round(min(top, max(slow, goal / (len(toks(text)) / max(0.1, spoken)))), 3) if len(ww) > 2 else slow)
        mine = []
        for u, v in parts:
            n = max(1, round((v - u) / sp * FPS)); mine.append((u, v, f0 / FPS, n))
            segs.append({'piece': k['piece'], 'src': [round(u, 3), round(v, 3)], 'speed': sp, 'start': round(f0 / FPS, 4), 'frames': n}); f0 += n
        def out_time(z):
            for u, v, t0, n in mine:
                if z <= v: return t0 + min(max(0, (z - u) / sp), n / FPS)
            return f0 / FPS
        for (w, s, e), m in zip(ww, marks):
            s, e = out_time(s), out_time(e)
            words.append({'w': w, 's': round(s, 3), 'e': round(max(e, s + 0.03), 3), **({'k': m[1]} if len(m) > 1 else {})})
    return segs, words, f0

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('work'); ap.add_argument('--pace', choices=list(PACE), default='fast'); ap.add_argument('--no-video', action='store_true')
    o = ap.parse_args(); D = o.work
    J = json.load(open(D + '/pieces.json', encoding='utf-8')); raw = J['raw']
    P = {p['i']: p for p in J['pieces']}; keep = json.load(open(D + '/keep.json', encoding='utf-8'))['keep']
    if not keep: raise SystemExit('keep.json has no pieces')
    x, sr = load(D + '/a16.wav'); segs, words, N = plan(P, keep, J['duration'], o.pace, x, sr, J['levels']['thr'])
    json.dump({'fps': FPS, 'frames': N, 'duration': round(N / FPS, 3), 'starts': [s['start'] for s in segs], 'segments': segs}, open(D + '/cuts.json', 'w'), indent=1)
    json.dump(words, open(D + '/words.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(f"{J['duration']:.1f}s raw -> {N / FPS:.1f}s, {len(segs)} segments", flush=True)

    fc = []
    for i, s in enumerate(segs):
        a, b = s['src']; d = s['frames'] / FPS; n = round(d * SR)
        fc.append(f"[0:a:0]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample={SR},aformat=channel_layouts=mono,atempo={s['speed']},apad,atrim=end_sample={n},afade=t=in:d=0.012,afade=t=out:st={d - 0.012:.4f}:d=0.012[a{i}]")
    fc.append(''.join(f'[a{i}]' for i in range(len(segs))) + f'concat=n={len(segs)}:v=0:a=1,highpass=f=80,deesser=i=0.3,acompressor=threshold=-20dB:ratio=2.2:attack=6:release=100:makeup=2[out]')
    open(D + '/audio_filter.txt', 'w').write(';\n'.join(fc))
    run('-i', raw, '-/filter_complex', D + '/audio_filter.txt', '-map', '[out]', '-ar', SR, '-c:a', 'pcm_s16le', D + '/voice_pre.wav')
    log = run('-i', D + '/voice_pre.wav', '-af', 'loudnorm=print_format=json', '-f', 'null', '-')
    lufs = float(json.loads(log[log.rindex('{'):log.rindex('}') + 1])['input_i'])
    run('-i', D + '/voice_pre.wav', '-af', f'volume={-12.3 - lufs:.2f}dB,alimiter=limit=0.87:attack=4:release=60:level=false:latency=true', '-ar', SR, '-c:a', 'pcm_s16le', D + '/voice.wav')
    print('voice done', flush=True)
    if o.no_video: return

    os.makedirs(D + '/seg', exist_ok=True); names = []
    for i, s in enumerate(segs):
        a, b = s['src']; f = f"p{s['piece']}_{a}_{b}_{s['speed']}.mp4"; names.append(f)
        if os.path.exists(f'{D}/seg/{f}'): continue
        run('-ss', a, '-t', b - a + 0.2, '-i', raw, '-frames:v', s['frames'], '-vf',
            f"setpts=(PTS-STARTPTS)/{s['speed']},scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,fps={FPS},tpad=stop_mode=clone:stop_duration=1",
            '-an', '-c:v', 'libx264', '-crf', 17, '-preset', 'fast', '-g', FPS, '-pix_fmt', 'yuv420p', f'{D}/seg/tmp.mp4')
        os.replace(f'{D}/seg/tmp.mp4', f'{D}/seg/{f}'); print(f'video {i + 1}/{len(segs)}', flush=True)
    open(D + '/seg/list.txt', 'w').write(''.join(f"file '{f}'\n" for f in names))
    run('-f', 'concat', '-safe', 0, '-i', D + '/seg/list.txt', '-c', 'copy', '-movflags', '+faststart', D + '/face.mp4')
    run('-i', D + '/face.mp4', '-i', D + '/voice.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', D + '/preview.mp4')
    n = int(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', D + '/face.mp4'], capture_output=True, text=True).stdout.strip().strip(','))
    if n != N: raise SystemExit(f'SYNC ERROR: video has {n} frames, expected {N}')
    print('DONE', D + '/preview.mp4')

if __name__ == '__main__': main()
