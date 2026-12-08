"""Step 1. Split a raw take at its silences and transcribe every piece on its own.
   python listen.py raw.mp4 WORKDIR [--script script.txt] [--model medium] [--lang en]
   Writes WORKDIR/a16.wav and WORKDIR/pieces.json (resumes if stopped)."""
import sys; sys.stdout.reconfigure(encoding='utf-8', errors='replace')   # Windows consoles crash on Hindi
import argparse, json, os, re, subprocess, wave
import numpy as np

HINGLISH = 'Haan toh aap log dekho, main bata raha hoon ki yeh kaise hota hai, theek hai? Isliye pehle check karo, phir batao.'

def load(path):
    w = wave.open(path); sr = w.getframerate()
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768, sr

def split(x, sr, min_sil=0.35, min_len=0.15):
    """Speech pieces [start, end]. The threshold adapts to the room noise of this recording."""
    h = int(sr * 0.02); n = len(x) // h
    db = 20 * np.log10(np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)) + 1e-5)
    floor, loud = np.percentile(db, 10), np.percentile(db, 95)
    thr = min(max(floor + 8, loud - 28), loud - 10)
    on = db > thr
    out = []; i = 0
    while i < n:
        if not on[i]: i += 1; continue
        j = i
        while j < n and on[j]: j += 1
        a, b = i * 0.02, j * 0.02
        if out and a - out[-1][1] < min_sil: out[-1][1] = b
        else: out.append([a, b])
        i = j
    return [p for p in out if p[1] - p[0] >= min_len], dict(floor=round(float(floor), 1), loud=round(float(loud), 1), thr=round(float(thr), 1))

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('raw'); ap.add_argument('work')
    ap.add_argument('--script'); ap.add_argument('--model', default='medium'); ap.add_argument('--lang')
    o = ap.parse_args(); os.makedirs(o.work, exist_ok=True)
    wav, out = o.work + '/a16.wav', o.work + '/pieces.json'
    raw = os.path.abspath(o.raw)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-vn', '-ac', '1', '-ar', '16000', wav], check=True)
    x, sr = load(wav); ps, info = split(x, sr)
    meta = {'raw': raw, 'duration': round(len(x) / sr, 3), 'levels': info, 'model': o.model}
    old = json.load(open(out, encoding='utf-8')) if os.path.exists(out) else {}
    done = old.get('pieces', []) if all(old.get(k) == v for k, v in meta.items()) else []
    print(f'{len(ps)} pieces, {info}, {len(done)} already done', flush=True)
    x = x * min(30, 0.9 / max(1e-4, float(np.percentile(np.abs(x), 99.9)))); x = np.clip(x, -1, 1)   # quiet phone audio is hard to transcribe
    from faster_whisper import WhisperModel
    m = WhisperModel(o.model, device='cpu', compute_type='int8')
    lang = o.lang
    if not lang:  # decide once, on the longest pieces
        big = np.concatenate([x[int(a * sr):int(b * sr)] for a, b in sorted(ps, key=lambda p: p[0] - p[1])[:8]])[:30 * sr]
        lang = m.transcribe(big)[1].language
    # rare words from the script help with names; a full-sentence prompt makes Whisper invent lines in silence
    hot = None
    if o.script:
        ws = re.findall(r"[^\W\d_][\w.]{5,}", open(o.script, encoding='utf-8').read())
        hot = ', '.join(dict.fromkeys(ws))[:350]
    save = lambda: json.dump({**meta, 'lang': lang, 'pieces': done}, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    if lang == 'hi':   # short Hindi pieces are heard badly alone: listen in ~14 s stretches, ask for English letters, then hand the words back to the pieces
        i = len(done)
        while i < len(ps):
            j = i + 1
            while j < len(ps) and ps[j][1] - ps[i][0] <= 14: j += 1
            s0 = max(0, ps[i][0] - 0.2)
            segs, _ = m.transcribe(x[int(s0 * sr):int((ps[j - 1][1] + 0.2) * sr)], language=lang, beam_size=5, word_timestamps=True, initial_prompt=HINGLISH, hotwords=hot, condition_on_previous_text=False)
            got = {k: [] for k in range(i, j)}
            for sg in segs:
                for w in sg.words or []:
                    a, b = s0 + w.start, s0 + w.end
                    k = max(range(i, j), key=lambda q: (min(b, ps[q][1]) - max(a, ps[q][0])))
                    got[k].append([round(max(a, ps[k][0] - 0.05), 3), round(min(b, ps[k][1] + 0.05), 3), w.word.strip()])
            for k in range(i, j):
                done.append({'i': k, 'a': round(ps[k][0], 3), 'b': round(ps[k][1], 3), 'text': ' '.join(w[2] for w in got[k]), 'words': got[k]})
                print(f"{k:3d} {ps[k][0]:7.2f}-{ps[k][1]:7.2f} {done[-1]['text']}", flush=True)
            save(); i = j
    for i, (a, b) in enumerate(ps):
        if i < len(done): continue
        s0 = max(0, a - 0.05)
        segs, _ = m.transcribe(x[int(s0 * sr):int((b + 0.05) * sr)], language=lang, beam_size=5, word_timestamps=True, hotwords=hot,
                               condition_on_previous_text=False, max_new_tokens=min(400, int((b - a) * (10 if lang == 'en' else 45)) + (8 if lang == 'en' else 30)))
        segs = list(segs)
        ws = [[round(s0 + w.start, 3), round(s0 + w.end, 3), w.word.strip()] for s in segs for w in (s.words or [])]
        done.append({'i': i, 'a': round(a, 3), 'b': round(b, 3), 'text': ' '.join(s.text.strip() for s in segs), 'words': ws,
                     'quiet': round(max([s.no_speech_prob for s in segs], default=1), 2)})
        print(f"{i:3d} {a:7.2f}-{b:7.2f} {done[-1]['text']}", flush=True)
        save()
    print('DONE', out)

if __name__ == '__main__': main()
