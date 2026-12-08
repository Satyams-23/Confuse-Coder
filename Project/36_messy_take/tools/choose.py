"""Step 2. Suggest which pieces to keep: the last good take of every line.
   python choose.py WORKDIR [--script script.txt]
   Writes WORKDIR/keep.json. Claude then reads it, checks the REVIEW notes and fixes it.
   With a script: pieces are matched to the script in order. Without one: a piece is dropped when it is said again later."""
import sys; sys.stdout.reconfigure(encoding='utf-8', errors='replace')   # Windows consoles crash on Hindi
import argparse, json, re, unicodedata
from difflib import SequenceMatcher
from functools import lru_cache

ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = '_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split()
def say(n):
    if n < 20: return [ONES[n]]
    if n < 100: return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])
    if n < 1000: return [ONES[n // 100], 'hundred'] + (say(n % 100) if n % 100 else [])
    if n < 10 ** 6: return say(n // 1000) + ['thousand'] + (say(n % 1000) if n % 1000 else [])
    return list(str(n))

# Hindi letters -> English letters, so Whisper's Hindi can be matched with a Hinglish script
_C = dict(zip('कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहळ', 'k kh g gh n ch chh j jh n t th d dh n t th d dh n p ph b bh m y r l v sh sh s h l'.split()))
_V = dict(zip('अआइईउऊऋएऐओऔऑऍ', 'a aa i i u u ri e ai o au o e'.split()))
_M = dict(zip('ािीुूृेैोौॉॅ', 'a i i u u ri e ai o au o e'.split()))
def roman(text):
    def word(m):
        w = unicodedata.normalize('NFD', m.group()).replace('़', ''); out = ''
        for i, c in enumerate(w):
            nx = w[i + 1] if i + 1 < len(w) else ''
            if c in _C: out += _C[c] + ('a' if nx and nx not in _M and nx != '्' else '')
            elif c in 'ंँ': out += 'n'
            elif '०' <= c <= '९': out += str(ord(c) - ord('०'))
            else: out += _V.get(c) or _M.get(c) or ''
        return out
    return re.sub('[ऀ-ॣ०-ॿ]+', word, text).replace('।', '.')

def toks(text):
    """[(plain word, index of the written word it came from)]"""
    out = []
    for k, w in enumerate(roman(text).split()):
        w = re.sub(r'(?<=\d),(?=\d)', '', w.lower().replace('’', "'").replace("'", ''))
        w = re.sub(r'(?<=[a-z])\.(?=[a-z]{2})', ' dot ', w).replace('%', ' percent ')
        for p in re.findall(r'\d+|[^\W\d_]+', w):
            out += [(q, k) for q in (say(int(p)) if p.isascii() and p.isdigit() else [p])]
    return out

@lru_cache(None)
def sim(a, b):
    if a == b: return 1.0
    r = SequenceMatcher(None, a, b, autojunk=False).ratio()
    return r if r >= 0.6 else 0.0
def weight(w): return 0.5 if len(w) <= 3 else 1.0

FAKE = re.compile(r"^\W*(thank(s| you)( so much)? for watching|thank you|please subscribe|subtitles? by.*|you)\W*$", re.I)
def clean(p):
    t = p['text'].strip()
    if not re.search(r'\w', t) or '____' in t or FAKE.match(t): return []
    return toks(' '.join(w[2] for w in p['words']) if p['words'] else t)

# ---------- with a script ----------
SKIP_SCRIPT, SKIP_PIECE, SWAP, USE = 0.5, 0.3, 0.25, 0.35

def align(ws, S, s):
    """Best score of saying script words s.. with piece words ws, for every end e -> {e: (score, first, last)}"""
    W = len(ws); lim = min(len(S), s + W + 5)
    row = {0: (0.0, None, None)}                       # piece position -> (score, first matched, last matched)
    for k in range(1, W + 1): row[k] = (-SKIP_PIECE * k, None, None)
    res = {}
    for e in range(s + 1, lim + 1):
        sw = S[e - 1]; new = {0: (row[0][0] - SKIP_SCRIPT, None, None)}
        for k in range(1, W + 1):
            m = sim(ws[k - 1], sw); p = row[k - 1]
            c = [(p[0] + m * weight(sw), p[1] if p[1] is not None else k - 1, k - 1) if m else (p[0] - SWAP, p[1], p[2]),
                 (row[k][0] - SKIP_SCRIPT, row[k][1], row[k][2]), (new[k - 1][0] - SKIP_PIECE, new[k - 1][1], new[k - 1][2])]
            new[k] = max(c, key=lambda z: z[0])
        row = new
        if row[W][1] is not None: res[e] = row[W]
    return res

def best_path(ids, P, S, lo, hi):
    """Pieces in order, script in order, highest total match. Returns (score, [(piece, s, e, score, first, last)])"""
    best = {lo: (0.0, ())}
    for i in ids:
        upd = {}
        for s, table in AL[i].items():
            if s < lo or s >= hi: continue
            prev = max((v for p, v in best.items() if p <= s), key=lambda v: v[0], default=None)
            if prev is None: continue
            for e, (sc, f, l) in table.items():
                if e > hi or sc < 0.4: continue
                t = prev[0] + sc - USE
                if t > upd.get(e, best.get(e, (-1,)))[0]: upd[e] = (t, prev[1] + ((i, s, e, sc, f, l),))
        for e, v in upd.items():
            if v[0] >= best.get(e, (-1,))[0]: best[e] = v
    return max(best.values(), key=lambda v: v[0])

AL = {}
def with_script(P, script):
    st = toks(script); S = [w for w, _ in st]; raw = script.split()
    W = {p['i']: [w for w, _ in clean(p)] for p in P}
    AL.clear(); AL.update({i: {s: align(ws, S, s) for s in range(len(S)) if any(sim(w, S[s]) for w in ws)} for i, ws in W.items() if ws})
    ids = sorted(AL)
    path = list(best_path(ids, P, S, 0, len(S))[1])
    # last good take wins: redo a line with the pieces recorded after it, if they say it nearly as well
    changed = True
    while changed:
        changed = False
        for size in (4, 3, 2, 1):
            for g in range(len(path) - size + 1):
                grp = path[g:g + size]
                after = path[g + size][0] if g + size < len(path) else 10 ** 9
                s0, e0 = grp[0][1], grp[-1][2]; have = sum(x[3] - USE for x in grp)
                # a) only newer pieces   b) false start: the rest of the group already says the line from its first word
                for later, need in (([i for i in ids if grp[-1][0] < i < after], 0.7), ([x[0] for x in grp[1:]], 0.8)):
                    if not later: continue
                    sc, alt = best_path(later, P, S, s0, e0)
                    if alt and sc >= need * have and alt[0][1] == s0 and alt[-1][2] >= e0 - 1: path[g:g + size] = list(alt); changed = True; break
                if changed: break
            if changed: break
    keep = []; review = []; pos = 0; extra = []
    # misheard short lines: fill a hole in the script with the newest unused pieces recorded there, if they sound close
    for x, y in zip([(-1, 0, 0)] + path, path + [(10 ** 9, len(S), 0)]):
        hole = S[x[2]:y[1]]; n = 0; got = []
        for i in reversed([i for i in ids if x[0] < i < y[0]]):
            if n + len(W[i]) > len(hole): break
            got.insert(0, i); n += len(W[i])
        if got and n >= 0.6 * len(hole) and SequenceMatcher(None, ''.join(w for i in got for w in W[i]), ''.join(hole), autojunk=False).ratio() >= 0.5:
            q = x[2] + len(hole) - n
            for i in got:
                extra.append((i, q, q + len(W[i]), 0.0, 0, len(W[i]) - 1)); q += len(W[i])
    path = sorted(path + extra)
    byi = {p['i']: p for p in P}
    for i, s, e, sc, f, l in path:
        if s - pos >= 2: review.append(f'script words not found before piece {i}: "{" ".join(S[pos:s])}"')
        pos = e
        full = sum(weight(w) for w in S[s:e])
        k = {'piece': i, 'text': ' '.join(raw[j] for j in sorted({st[q][1] for q in range(s, e)})), 'heard': byi[i]['text'], 'match': round(sc / full, 2)}
        # extra words at the ends are cut only when a real pause separates them
        c = clean(byi[i]); wd = byi[i]['words']
        if wd:
            a, b = c[f][1], c[l][1]
            if a > 0 and wd[a][0] - wd[a - 1][1] >= 0.2: k['from'] = round(wd[a][0] - 0.05, 3)
            if b < len(wd) - 1 and wd[b + 1][0] - wd[b][1] >= 0.2: k['to'] = round(wd[b][1] + 0.08, 3)
            if (a > 0 and 'from' not in k) or (b < len(wd) - 1 and 'to' not in k): review.append(f'piece {i} may have extra words: "{byi[i]["text"]}"')
        if k['match'] < 0.55: review.append(f'piece {i} is a weak match ({k["match"]}): heard "{k["heard"]}" for "{k["text"]}"')
        keep.append(k)
    if len(S) - pos >= 2: review.append(f'script words not found at the end: "{" ".join(S[pos:])}"')
    return keep, review

# ---------- without a script ----------
def without_script(P, look=14):
    W = [(p, [w for w, _ in clean(p)]) for p in P]; W = [x for x in W if x[1]]
    keep = []; review = []
    for n, (p, ws) in enumerate(W):
        later = [w for _, v in W[n + 1:n + 1 + look] for w in v]
        tot = sum(weight(w) for w in ws); best = 0
        for s in range(len(later)):
            if not sim(ws[0], later[s]) and (len(ws) < 2 or not sim(ws[1], later[s])): continue
            q = s; got = 0
            for w in ws:
                hit = next((z for z in range(q, min(q + 3, len(later))) if sim(w, later[z])), None)
                if hit is not None: got += weight(w) * sim(w, later[hit]); q = hit + 1
            best = max(best, got / tot)
        if best >= 0.7: continue
        keep.append({'piece': p['i'], 'text': p['text'], 'heard': p['text']})
        if best >= 0.45 or len(ws) <= 2: review.append(f'piece {p["i"]} could be a false start: "{p["text"]}"')
    return keep, review

def choose(P, script=None):
    if not script: return without_script(P)
    keep, review = with_script(P, script)
    used = {k['piece'] for k in keep}
    for p in P:                              # the same words twice inside one piece = a retake without a pause
        w = [t for t, _ in clean(p)]
        if p['i'] in used and any(len(''.join(w[a:a + 3])) > 7 and all(sim(x, y) >= 0.8 for x, y in zip(w[a:a + 3], w[b:b + 3])) for a in range(len(w) - 5) for b in range(a + 3, len(w) - 2)):
            review.append(f'piece {p["i"]} may say the line twice: "{p["text"]}"')
    for k in without_script(P)[0]:           # spoken once, not in the script: maybe an ad-lib, maybe noise
        if k['piece'] not in used: review.append(f'NOT USED piece {k["piece"]}: "{k["text"]}" (add it if it is a real line)')
    return keep, review

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('work'); ap.add_argument('--script'); o = ap.parse_args()
    P = json.load(open(o.work + '/pieces.json', encoding='utf-8'))['pieces']
    keep, review = choose(P, open(o.script, encoding='utf-8').read() if o.script else None)
    json.dump({'keep': keep, 'review': review}, open(o.work + '/keep.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for k in keep: print(k['piece'], k.get('match', ''), k['text'], '' if k['text'] == k['heard'] else f"  [heard: {k['heard']}]")
    print('\nREVIEW'); print('\n'.join('- ' + r for r in review) or 'nothing')
