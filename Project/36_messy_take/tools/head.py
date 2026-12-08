"""Optional, for captions that sit behind the head.   python head.py WORKDIR START END [START END ...]   -> WORKDIR/head/<frame>.png
Works for dark hair in front of a light, plain wall. Other backgrounds need a person cut-out model (not added yet)."""
import sys, pathlib, cv2, numpy as np
W = pathlib.Path(sys.argv[1]); t = list(map(float, sys.argv[2:])); (W / 'head').mkdir(exist_ok=True)
want = {f for a, b in zip(t[::2], t[1::2]) for f in range(max(0, int(a * 30) - 3), int(b * 30) + 4)}
v = cv2.VideoCapture(str(W / 'face.mp4')); f = 0
while True:
    ok, im = v.read()
    if not ok: break
    if f in want:
        g = cv2.GaussianBlur(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY), (3, 3), 0).astype(np.float32)
        wall = np.median(g[120:260, 380:700]); hair = np.percentile(g[480:700, 420:680], 20)
        hi, lo = hair + (wall - hair) * .75, hair + (wall - hair) * .45
        core = (g < (hi + lo) / 2).astype(np.uint8); core[1000:] = 0
        core = cv2.morphologyEx(core, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8))          # drops cables
        n, lab, st, _ = cv2.connectedComponentsWithStats(core); big = 1 + int(np.argmax(st[1:, 4])); m = (lab == big).astype(np.uint8)
        c, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); m = cv2.drawContours(np.zeros_like(m), c, -1, 1, -1)
        y = int(np.argmax(m.any(1))); cols = np.where(m[y:y + 420].any(0))[0]
        near = cv2.dilate(m, np.ones((13, 13), np.uint8)); soft = np.clip((hi - g) / (hi - lo), 0, 1) * near
        inner = cv2.erode(m, np.ones((7, 7), np.uint8)); a = np.maximum(soft, inner)
        cv2.imwrite(str(W / 'head' / f'{f}.png'), np.dstack([im, (a * 255).astype(np.uint8)]), [cv2.IMWRITE_PNG_COMPRESSION, 3])
        if f % 10 == 0: print(f, 'top of hair', y, 'wall', int(wall), 'hair', int(hair), 'width', cols.min(), cols.max())
    f += 1
