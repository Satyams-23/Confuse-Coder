"""Listen again to an unclear part, with more context and English-letter Hinglish.
   python relisten.py WORKDIR START END ["hint words"]"""
import sys; sys.stdout.reconfigure(encoding='utf-8', errors='replace')
import json, numpy as np
from listen import load
D, args = sys.argv[1], sys.argv[2:]
from faster_whisper import WhisperModel
J = json.load(open(D + '/pieces.json', encoding='utf-8')); x, sr = load(D + '/a16.wav')
m = WhisperModel(J['model'], device='cpu', compute_type='int8')
hint = args.pop() if len(args) % 2 else ''
for a, b in zip(map(float, args[::2]), map(float, args[1::2])):
    y = x[int(a * sr):int(b * sr)]; y = np.clip(y * min(30, 0.9 / max(1e-4, float(np.percentile(np.abs(y), 99.9)))), -1, 1)
    segs, _ = m.transcribe(y, language=J['lang'], initial_prompt=hint or None, condition_on_previous_text=False, word_timestamps=True, temperature=0)
    for s in segs: print(f'{a + s.start:.2f}-{a + s.end:.2f}', s.text, '|', ' '.join(f'{w.word.strip()}@{a + w.start:.2f}' for w in s.words), flush=True)
