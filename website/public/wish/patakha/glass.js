// The "broken" screen: a picture of the last frame, cut into pieces around the hit point.
const R = (a, b) => a + Math.random() * (b - a);
export class Glass {
  constructor(canvas) { this.c = canvas; this.x = canvas.getContext('2d'); this.on = false; }
  clear() { this.on = false; this.x.setTransform(1, 0, 0, 1, 0, 0); this.x.clearRect(0, 0, this.c.width, this.c.height); }
  hit(view, px, py) {
    const d = Math.min(devicePixelRatio || 1, 2.5), W = this.W = innerWidth, H = this.H = innerHeight, c = this.c; this.d = d; c.width = Math.round(W * d); c.height = Math.round(H * d);
    const cx = this.cx = px * W, cy = this.cy = py * H, D = this.D = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.08;
    const N = 19, off = R(0, 6), rings = [0, .035, .075, .14, .24, .39, .62, 1.15], ang = Array.from({ length: N }, (_, i) => off + (i + R(-.34, .34)) / N * Math.PI * 2);
    const V = rings.map((r, j) => ang.map(a => { const k = r * D * (j ? R(.8, 1.2) : 1), b = a + (j > 1 ? R(-.075, .075) : 0); return [cx + Math.cos(b) * k, cy + Math.sin(b) * k]; }));
    this.cells = []; this.lines = [];
    for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < N; i++) {
      const n = (i + 1) % N, p = j ? [V[j][i], V[j + 1][i], V[j + 1][n], V[j][n]] : [V[0][0], V[1][i], V[1][n]];
      const mx = p.reduce((s, q) => s + q[0], 0) / p.length, my = p.reduce((s, q) => s + q[1], 0) / p.length, far = Math.hypot(mx - cx, my - cy);
      this.cells.push({ p, mx, my, dx: R(-9, 9), dy: R(-9, 9), lum: R(-.12, .16), wait: .02 + far / D * .28 + R(0, .3), vx: (mx - cx) / D * 260 + R(-60, 60), vy: R(-170, 20), w: R(-5, 5), tilt: R(3, 8) });
      this.lines.push({ a: V[j][i], b: V[j + 1][i], w: 2.3 - j * .2, r: rings[j] }); if (Math.random() < (j < 3 ? .95 : .66)) this.lines.push({ a: V[j + 1][i], b: V[j + 1][n], w: 1.5 - j * .1, r: rings[j + 1] });
    }
    for (let i = 0; i < 46; i++) {                    // hair cracks that wander off on their own
      let a = R(0, 6.3), r = R(.05, .5) * D, p = [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; a += R(-.9, .9);
      for (let k = 0; k < 4; k++) { const l = R(10, 46), q = [p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l]; this.lines.push({ a: p, b: q, w: .7, r: r / D + k * .05 }); p = q; a += R(-.5, .5); }
    }
    const mk = () => { const k = document.createElement('canvas'); k.width = c.width; k.height = c.height; const g = k.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [k, g]; };
    const [pic, g] = mk(); g.drawImage(view, 0, 0, W, H); const f = g.createRadialGradient(cx, cy, 0, cx, cy, D * .75); f.addColorStop(0, '#fffbe6'); f.addColorStop(.09, '#ffd667'); f.addColorStop(.24, 'rgba(255,112,24,.75)'); f.addColorStop(.5, 'rgba(150,30,30,.25)'); f.addColorStop(1, 'transparent'); g.fillStyle = f; g.fillRect(0, 0, W, H);
    const [all, b] = mk(); b.drawImage(pic, 0, 0, W, H);
    for (const q of this.cells) { b.save(); this.path(b, q.p); b.clip(); b.drawImage(pic, q.dx, q.dy, W, H); b.fillStyle = q.lum > 0 ? `rgba(255,255,255,${q.lum})` : `rgba(0,0,0,${-q.lum * 1.6})`; b.fillRect(0, 0, W, H); b.restore(); }
    this.broken = all; const [cr, k] = mk(); this.cracks(k); this.web = cr; this.pic = pic;
    this.bars = Array.from({ length: 15 }, () => ({ x: R(0, W), w: Math.random() < .75 ? R(1, 2.6) : R(5, 20), c: ['#39ff6a', '#ff35d0', '#ffffff', '#38d5ff', '#fff34a'][Math.random() * 5 | 0], at: R(0, .75), dead: Math.random() < .25 }));
    this.blot = [[0, 0, .2], [R(-.12, -.05), R(.08, .16), .11], [R(.06, .14), R(-.16, -.08), .12]].map(([x, y, r]) => { const p = [R(0, 6), R(0, 6), R(0, 6)]; return { x: cx + x * D, y: cy + y * D, p: Array.from({ length: 90 }, (_, i) => { const a = i / 90 * Math.PI * 2, k = r * D * (1 + .26 * Math.sin(a * 2 + p[0]) + .17 * Math.sin(a * 5 + p[1]) + .08 * Math.sin(a * 11 + p[2]) + R(-.03, .03)); return [Math.cos(a) * k, Math.sin(a) * k]; }) }; });
    this.cells.forEach(q => { const far = Math.hypot(q.mx - cx, q.my - cy) / D; q.dead = Math.random() < (far < .5 ? .3 : .08) ? R(.12, 1) : 9; });
    this.on = true;
  }
  path(g, p) { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); }
  cracks(g) {
    g.lineCap = 'round'; const go = (dx, style, add) => { for (const l of this.lines) { g.strokeStyle = style(l); g.lineWidth = Math.max(.4, l.w + add); g.beginPath(); g.moveTo(l.a[0] + dx, l.a[1] + dx); g.lineTo(l.b[0] + dx, l.b[1] + dx); g.stroke(); } };
    go(1.3, () => 'rgba(0,0,0,.6)', .9); go(0, l => `rgba(236,244,255,${Math.max(.42, .98 - l.r * .6)})`, 0);
    for (let i = 0; i < 150; i++) { const a = R(0, 6.3), r = Math.random() ** 2.2 * this.D * .11, x = this.cx + Math.cos(a) * r, y = this.cy + Math.sin(a) * r, s = R(1, 7); g.fillStyle = `rgba(255,255,255,${R(.15, .85)})`; this.path(g, [[x, y], [x + R(-s, s), y + R(-s, s)], [x + R(-s, s), y + R(-s, s)]]); g.fill(); }
  }
  reach(g, r) { g.beginPath(); g.arc(this.cx, this.cy, r, 0, 7); g.clip(); }
  // c = seconds since the hit; DEAD = screen goes black; FALL = pieces drop
  draw(c, DEAD, FALL) {
    if (!this.on) return true; const { x: g, W, H, d, D } = this; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
    const grow = c < .5 ? Math.min(.5, .16 + c * 3.4) : Math.min(1.2, .5 + (c - .5) * 6), r = grow * D;
    if (c < FALL) {
      if (c < DEAD) {
        g.drawImage(this.pic, 0, 0, W, H); g.save(); this.reach(g, r); g.drawImage(this.broken, 0, 0, W, H); g.restore();
        g.fillStyle = '#030306'; const s = Math.min(1, c / DEAD) ** .7; for (const b of this.blot) { this.path(g, b.p.map(q => [b.x + q[0] * s, b.y + q[1] * s])); g.shadowColor = '#3a1470'; g.shadowBlur = 26; g.fill(); } g.shadowBlur = 0; for (const q of this.cells) if (c > q.dead) { this.path(g, q.p); g.fill(); }
        for (const b of this.bars) if (c > b.at) { g.globalAlpha = b.w > 4 ? .55 : .92; g.fillStyle = b.dead ? '#000' : b.c; g.fillRect(b.x, 0, b.w, H); } g.globalAlpha = 1;
      } else { g.fillStyle = '#020204'; g.fillRect(0, 0, W, H); const k = c - DEAD; if (k < .16) { g.fillStyle = `rgba(220,235,255,${1 - k / .16})`; g.fillRect(0, H / 2 - 2 * (1 - k / .16), W, 4 * (1 - k / .16)); } const s = g.createLinearGradient(0, 0, W, H); s.addColorStop(.2, 'transparent'); s.addColorStop(.45, 'rgba(150,175,220,.11)'); s.addColorStop(.6, 'transparent'); g.fillStyle = s; g.fillRect(0, 0, W, H); }
      g.save(); this.reach(g, r); g.globalAlpha = c < DEAD ? 1 : .72; g.drawImage(this.web, 0, 0, W, H); g.restore();
      if (c < .3) { g.fillStyle = `rgba(255,250,235,${(1 - c / .3) ** 1.5})`; g.fillRect(0, 0, W, H); }
      return false;
    }
    const f = c - FALL; let left = 0;
    for (const q of this.cells) {
      const t = Math.max(0, f - q.wait), y = q.vy * t + 1250 * t * t; if (q.my + y > H + 260) continue; left++;
      g.save(); g.translate(q.mx + q.vx * t, q.my + y); g.rotate(q.w * t); g.scale(1, Math.cos(q.tilt * t)); g.translate(-q.mx, -q.my); this.path(g, q.p);
      const l = Math.min(1, t * 5); g.fillStyle = `rgb(${4 + l * (40 + q.lum * 200)},${5 + l * (48 + q.lum * 200)},${9 + l * (72 + q.lum * 200)})`; g.fill(); g.strokeStyle = 'rgba(226,238,255,.8)'; g.lineWidth = 1.1; g.stroke(); g.restore();
    }
    if (!left) this.clear(); return !left;
  }
}
