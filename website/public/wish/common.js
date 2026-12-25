// Shared by both games: sound made in code, sparks, and small 3D helpers.
import * as THREE from 'three';
import { Music } from './music.js';

export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const rnd = (a, b) => a + Math.random() * (b - a);
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- sound ---------- */
let AC = null, tune = null;
export const sound = {
  mute: false,
  wake() { try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); } catch { /* no audio */ } },
  play(k) { if (AC) { tune ||= new Music(AC); tune.mute = this.mute; tune.start(k); } },
  hush() { tune?.stop(); },
  setMute(m) { this.mute = m; if (tune) tune.mute = m; },
  sleep(s) { if (AC) s ? AC.suspend() : AC.resume(); },
  noise(len, freq, vol, type = 'lowpass', attack = 0) {
    if (!AC || this.mute) return;
    const t = AC.currentTime, b = AC.createBuffer(1, AC.sampleRate * len, AC.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) { const k = i / d.length; d[i] = (Math.random() * 2 - 1) * (attack && k < attack ? k / attack : (1 - k) ** 2); }
    const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
    s.buffer = b; f.type = type; f.frequency.value = freq; g.gain.value = vol;
    s.connect(f).connect(g).connect(AC.destination); s.start(t);
  },
  tone(f0, f1, len, vol, delay = 0, type = 'sine') {
    if (!AC || this.mute) return;
    const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g).connect(AC.destination); o.start(t); o.stop(t + len);
  },
  crack() { this.noise(.09, 2600, 1, 'bandpass'); this.tone(420, 110, .09, .6, 0, 'triangle'); },
  crowd(v = .5) { this.noise(2.6, 900, v, 'bandpass', .12); },
  boom() { this.noise(.9, 800, .6); this.tone(120, 38, .4, .5); },
  chime(i = 0) { [0, 4, 7, 12].forEach((n, k) => { const f = 523 * 2 ** ((n + i * 2) / 12); this.tone(f, f, .5, .09, k * .07); }); },
  pop(i = 0) { const f = 520 * 2 ** ((i % 8) / 12); this.tone(f, f * 1.5, .13, .16); },
  sad() { this.tone(330, 160, .45, .16, 0, 'triangle'); },
};

/* ---------- sparks ---------- */
const dot = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d');
  const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#fff'); g.addColorStop(.35, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'transparent');
  x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c);
})();
export const PARTY = ['#ff5d5d', '#59e0a0', '#6fb4ff', '#ff7ad1', '#ffc93c'];
export class Sparks {
  constructor(scene, size, gravity, n = 1800) {
    this.n = n; this.i = 0; this.g = gravity;
    this.pos = new Float32Array(n * 3).fill(1e5); this.col = new Float32Array(n * 3);
    this.p = Array.from({ length: n }, () => ({ l: 1, m: 0, v: new THREE.Vector3(), c: new THREE.Color() }));
    const geo = this.geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size, map: dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    pts.frustumCulled = false; scene.add(pts);
  }
  emit(x, y, z, vx, vy, vz, life, color) {
    const k = this.i = (this.i + 1) % this.n, p = this.p[k];
    p.l = 0; p.m = life; p.v.set(vx, vy, vz); p.c.set(color); this.pos.set([x, y, z], k * 3);
  }
  burst(x, y, z, speed, count, color, life = 1.5) {
    for (let i = 0; i < (calm ? count / 4 : count); i++) {
      const a = rnd(0, 6.283), u = rnd(-1, 1), s = Math.sqrt(1 - u * u), v = speed * (Math.random() < .7 ? rnd(.75, 1) : rnd(.1, .6));
      this.emit(x, y, z, Math.cos(a) * s * v, u * v, Math.sin(a) * s * v, life * rnd(.6, 1), Math.random() < .25 ? '#fff' : color);
    }
  }
  update(dt) {
    const drag = Math.exp(-1.6 * dt);
    this.p.forEach((p, k) => {
      if (p.l >= p.m) return;
      p.l += dt; const j = k * 3;
      if (p.l >= p.m) { this.pos[j] = 1e5; return; }
      p.v.multiplyScalar(drag); p.v.y -= this.g * dt;
      this.pos[j] += p.v.x * dt; this.pos[j + 1] += p.v.y * dt; this.pos[j + 2] += p.v.z * dt;
      const f = 1 - (p.l / p.m) ** 2; this.col[j] = p.c.r * f; this.col[j + 1] = p.c.g * f; this.col[j + 2] = p.c.b * f;
    });
    this.geo.attributes.position.needsUpdate = this.geo.attributes.color.needsUpdate = true;
  }
}

/* ---------- 3D helpers ---------- */
export const mat = (color, rough = .7, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra });
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export const skyTex = (...stops) => canvasTex(8, 512, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, 0, h); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); x.fillStyle = g; x.fillRect(0, 0, w, h);
});
export function glow(color, size) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  s.scale.setScalar(size); return s;
}
export function add(parent, geo, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m;
}

/* ---------- Christmas pieces ---------- */
export function santaHat(parent, s = 1) {
  const g = new THREE.Group(), red = mat('#d81e2c', .75), fluff = mat('#ffffff', 1); g.scale.setScalar(s); parent.add(g);
  let x = 0, y = 0;
  for (let i = 0; i < 7; i++) { const r = .165 * (1 - i / 7.6), c = add(g, new THREE.SphereGeometry(r, 16, 12), red, x, y, 0); c.scale.y = 1.05; y += .062 - i * .004; x += i * .011; }
  add(g, new THREE.SphereGeometry(.05, 12, 10), fluff, x, y - .03, 0);
  const t = add(g, new THREE.TorusGeometry(.155, .04, 10, 28), fluff, 0, -.03, 0); t.rotation.x = Math.PI / 2; return g;
}
export function xmasTree(parent, x, y, z, s = 1, bulb = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g);
  add(g, new THREE.CylinderGeometry(.13, .16, .6, 10), mat('#6b4022', .9), 0, .3, 0);
  for (let i = 0; i < 4; i++) {
    const r = 1.15 - i * .24, cy = .95 + i * .55; add(g, new THREE.ConeGeometry(r, 1.05, 18), mat('#1f7a3f', .85), 0, cy, 0);
    add(g, new THREE.ConeGeometry(r * .62, .58, 18), mat('#f4faff', .95), 0, cy + .26, 0);   // snow on every branch
    for (let k = 0; k < 9 - i; k++) { const a = k / (9 - i) * 6.283, q = add(g, new THREE.SphereGeometry(.15 - i * .015, 8, 6), mat('#f4faff', .95), Math.cos(a) * r * .66, cy - .02, Math.sin(a) * r * .66); q.scale.y = .6; }
    for (let k = 0; k < 7 - i; k++) { const a = k / (7 - i) * 6.283 + i, b = glow(PARTY[(k + i) % 5], .5 * bulb); b.position.set(Math.cos(a) * r * .82, cy - .34, Math.sin(a) * r * .82); g.add(b); add(g, new THREE.SphereGeometry(.07, 10, 8), mat(PARTY[(k + i) % 5], .25), b.position.x, b.position.y, b.position.z); }
  }
  const star = glow('#ffdf6b', 1.3 * bulb); star.position.y = 3.25; g.add(star); add(g, new THREE.OctahedronGeometry(.17), new THREE.MeshBasicMaterial({ color: '#ffe27a' }), 0, 3.25, 0); return g;
}
export function snowfall(scene, { w, y0, y1, z0, z1, size, n = 320, color = '#ffffff' }) {
  const p = new Float32Array(n * 3), ph = Array.from({ length: n }, () => rnd(0, 6.28)); for (let i = 0; i < n; i++) p.set([rnd(-w, w), rnd(y0, y1), rnd(z0, z1)], i * 3);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ size, map: dot, color, transparent: true, opacity: .85, depthWrite: false, fog: false })); pts.frustumCulled = false; scene.add(pts); let t = 0;
  return dt => { t += dt; for (let i = 0; i < n; i++) { const j = i * 3; p[j + 1] -= dt * (y1 - y0) * (.1 + (i % 5) * .015); p[j] += Math.sin(t + ph[i]) * dt * .25; if (p[j + 1] < y0) p[j + 1] = y1; } g.attributes.position.needsUpdate = true; };
}

/* ---------- New Year pieces ---------- */
export function goldSign(parent, text, x, y, z, w) {
  const tex = canvasTex(512, 320, (c, W, H) => {
    c.font = '800 300px "Baloo 2",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    c.strokeStyle = '#7a4a08'; c.lineWidth = 34; c.strokeText(text, W / 2, H / 2 + 24, W - 40);
    const g = c.createLinearGradient(0, 40, 0, H - 30); g.addColorStop(0, '#fff3b8'); g.addColorStop(.45, '#ffc93c'); g.addColorStop(1, '#f08a12'); c.fillStyle = g; c.fillText(text, W / 2, H / 2 + 24, W - 40);
    c.strokeStyle = '#fffbe0'; c.lineWidth = 9; c.setLineDash([1, 25]); c.lineCap = 'round'; c.strokeText(text, W / 2, H / 2 + 24, W - 40);
  });
  const m = add(parent, new THREE.PlaneGeometry(w, w * .625), new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: false }), x, y, z); m.castShadow = false;
  const g = glow('#ffb52e', w * 1.7); g.material.opacity = .4; g.position.set(x, y, z - .3); parent.add(g); return m;
}
export function balloons(parent, x, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g);
  [['#ffc93c', 0, 2.5, 0], ['#ff5d8f', -.5, 2.05, .1], ['#4f8dff', .52, 2.1, .05], ['#8d5bff', -.2, 1.6, .3], ['#ffffff', .35, 1.55, .3]].forEach(([c, bx, by, bz]) => {
    const b = add(g, new THREE.SphereGeometry(.4, 20, 16), mat(c, .18), bx, by, bz); b.scale.y = 1.18;
    const l = Math.hypot(bx, by - .45), t = add(g, new THREE.CylinderGeometry(.01, .01, l, 5), mat('#f3e6d0'), bx / 2, (by - .45) / 2, bz / 2); t.rotation.z = -Math.atan2(bx, by - .45); t.castShadow = false;
  });
  return g;
}
export function partyHat(parent) {
  const g = new THREE.Group(); parent.add(g);
  const m = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#ffc93c'; c.fillRect(0, 0, w, h); c.fillStyle = '#7b3ff2'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(i * 43, 0); c.lineTo(i * 43 + 20, 0); c.lineTo(i * 43 + 42, h); c.lineTo(i * 43 + 22, h); c.fill(); } });
  add(g, new THREE.ConeGeometry(.13, .36, 24), mat('#fff', .5, { map: m }), 0, .16, 0); add(g, new THREE.SphereGeometry(.05, 12, 10), mat('#ff4d8d', .8), 0, .36, 0); return g;
}

export const candyTex = (reps = 1) => {
  const t = canvasTex(64, 256, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#e01e2e'; for (let i = -1; i < 9; i++) { x.beginPath(); x.moveTo(0, i * 32); x.lineTo(w, i * 32 + 32); x.lineTo(w, i * 32 + 48); x.lineTo(0, i * 32 + 16); x.fill(); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.y = reps; return t;
};
export function snowman(parent, scarf) {
  const g = new THREE.Group(), w = mat('#f4f9ff', .95), k = mat('#1c1c26', .5), sc = mat(scarf, .8), wood = mat('#6b4022', .9); parent.add(g);
  add(g, new THREE.SphereGeometry(.44, 22, 16), w, 0, .4, 0); add(g, new THREE.SphereGeometry(.32, 22, 16), w, 0, 1.0, 0); add(g, new THREE.SphereGeometry(.235, 22, 16), w, 0, 1.47, 0);
  const n = add(g, new THREE.ConeGeometry(.05, .3, 10), mat('#ff8a1f', .7), 0, 1.47, .34); n.rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) add(g, new THREE.SphereGeometry(.034, 8, 8), k, s * .09, 1.55, .2); for (const y of [.88, 1.0, 1.12]) add(g, new THREE.SphereGeometry(.032, 8, 8), k, 0, y, .31);
  const r = add(g, new THREE.TorusGeometry(.2, .065, 10, 24), sc, 0, 1.27, 0); r.rotation.x = Math.PI / 2; add(g, new THREE.BoxGeometry(.12, .4, .05), sc, .14, 1.08, .29).rotation.x = -.15;
  add(g, new THREE.CylinderGeometry(.27, .27, .035, 22), k, 0, 1.65, 0); add(g, new THREE.CylinderGeometry(.17, .18, .28, 22), k, 0, 1.8, 0); add(g, new THREE.CylinderGeometry(.185, .185, .06, 22), sc, 0, 1.7, 0);
  const arm = s => { const p = new THREE.Group(); p.position.set(s * .28, 1.1, 0); add(p, new THREE.CylinderGeometry(.022, .03, .7, 7), wood, 0, -.33, 0); for (const f of [-1, 1]) { const t = add(p, new THREE.CylinderGeometry(.012, .016, .17, 6), wood, f * .05, -.7, 0); t.rotation.z = f * .7; } p.rotation.z = s * .55; g.add(p); return p; };
  return Object.assign(g, { a1: arm(-1), a2: arm(1), l1: new THREE.Group(), l2: new THREE.Group(), snow: true });
}
export function sleigh(parent) {
  const g = new THREE.Group(), red = mat('#d3202e', .35), gold = mat('#f2bf4a', .25, { metalness: .5 }), white = mat('#fff', 1), brown = mat('#8a5a34', .9), skin = mat('#d79a72'), dark = mat('#4a2c16', .8); parent.add(g);
  const s = new THREE.Shape(); s.moveTo(-.75, .75); s.bezierCurveTo(-.95, .2, -.7, -.1, -.35, -.1); s.lineTo(.35, -.1); s.bezierCurveTo(.75, -.1, .85, .25, .8, .5); s.bezierCurveTo(.55, .2, .3, .28, .1, .28); s.bezierCurveTo(-.3, .28, -.45, .4, -.5, .8); s.closePath();
  const body = new THREE.ExtrudeGeometry(s, { depth: .6, bevelSize: .035, bevelThickness: .035, curveSegments: 14 }); add(g, body, red, 0, 0, -.3);
  for (const z of [-.28, .28]) { const c = new THREE.CatmullRomCurve3([[-.85, -.3], [-.3, -.34], [.6, -.34], [.98, -.18], [.93, .02]].map(([x, y]) => new THREE.Vector3(x, y, z))); add(g, new THREE.TubeGeometry(c, 30, .032, 8), gold); for (const x of [-.4, .4]) add(g, new THREE.CylinderGeometry(.022, .022, .26, 6), gold, x, -.21, z); }
  add(g, new THREE.SphereGeometry(.3, 20, 16), red, .05, .55, 0); const b = add(g, new THREE.TorusGeometry(.285, .04, 8, 24), dark, .05, .5, 0); b.rotation.x = Math.PI / 2;
  add(g, new THREE.SphereGeometry(.17, 18, 14), skin, .1, .92, 0); add(g, new THREE.SphereGeometry(.17, 16, 12), white, .17, .82, 0).scale.set(.85, 1, 1); add(g, new THREE.SphereGeometry(.04, 10, 8), mat('#e88a72'), .27, .93, 0);
  for (const z of [-.07, .07]) add(g, new THREE.SphereGeometry(.024, 8, 8), dark, .25, .98, z);
  const h = santaHat(g, 1.05); h.position.set(.07, 1.04, 0); h.rotation.set(0, Math.PI, 0);
  for (const z of [-.25, .25]) { const a = add(g, new THREE.CapsuleGeometry(.065, .28, 4, 8), red, .28, .6, z); a.rotation.z = 1.1; add(g, new THREE.SphereGeometry(.065, 10, 8), white, .45, .68, z); }
  add(g, new THREE.SphereGeometry(.34, 18, 14), brown, -.42, .75, 0).scale.set(.9, 1.1, .9); add(g, new THREE.BoxGeometry(.24, .24, .24), mat('#3aa7e0', .4), -.38, 1.12, .08).rotation.y = .5;
  const d = new THREE.Group(); d.position.set(1.65, .2, 0); g.add(d);
  const t = add(d, new THREE.CapsuleGeometry(.17, .42, 6, 12), brown); t.rotation.z = Math.PI / 2; const nk = add(d, new THREE.CapsuleGeometry(.085, .3, 4, 10), brown, .35, .25, 0); nk.rotation.z = -.5;
  add(d, new THREE.SphereGeometry(.14, 14, 12), brown, .5, .48, 0).scale.set(1.25, .9, .85); add(d, new THREE.SphereGeometry(.055, 10, 8), new THREE.MeshBasicMaterial({ color: '#ff3324' }), .69, .47, 0); const gl = glow('#ff3a2a', .6); gl.position.set(.7, .47, 0); d.add(gl);
  for (const z of [-1, 1]) { const c = new THREE.CatmullRomCurve3([[.44, .58, .06], [.38, .8, .16], [.48, .98, .2]].map(([x, y, q]) => new THREE.Vector3(x, y, q * z))); add(d, new THREE.TubeGeometry(c, 10, .02, 6), dark); add(d, new THREE.CylinderGeometry(.014, .018, .18, 6), dark, .46, .82, .17 * z).rotation.z = -.9; add(d, new THREE.SphereGeometry(.022, 8, 8), dark, .57, .53, .1 * z); }
  g.legs = [[.24, 1], [.18, -1], [-.24, 1], [-.18, -1]].map(([x, z]) => { const p = new THREE.Group(); p.position.set(x, -.08, z * .09); add(p, new THREE.CapsuleGeometry(.035, .32, 4, 8), brown, 0, -.2, 0); d.add(p); return p; });
  for (const z of [-.15, .15]) { const c = new THREE.CatmullRomCurve3([[.45, .68, z * 1.6], [1.1, .3, z], [1.95, .45, z * .7]].map(q => new THREE.Vector3(...q))); add(g, new THREE.TubeGeometry(c, 16, .013, 5), gold).castShadow = false; }
  return g;
}

/* ---------- New Year: the old year plays against you, and the clock runs to midnight ---------- */
export function yearGuy(parent, text, color = '#5a6a92') {                 // a grumpy calendar with arms and legs
  const g = new THREE.Group(), dark = mat('#2a3150', .7), glove = mat('#f2f2f2', .8); parent.add(g);
  const face = canvasTex(320, 256, (c, W, H) => {
    c.fillStyle = '#e9e4d6'; c.fillRect(0, 0, W, H); c.fillStyle = color; c.fillRect(0, 0, W, 62); c.fillStyle = '#1b2036';
    for (const s of [-1, 1]) { c.beginPath(); c.arc(W / 2 + s * 46, 34, 13, 0, 7); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.arc(W / 2 + s * 42, 37, 6.5, 0, 7); c.fillStyle = '#111'; c.fill(); c.strokeStyle = '#111'; c.lineWidth = 8; c.beginPath(); c.moveTo(W / 2 + s * 68, 8); c.lineTo(W / 2 + s * 26, 24); c.stroke(); }
    c.fillStyle = '#1b2036'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `800 ${text.length > 3 ? 138 : 150}px "Baloo 2",sans-serif`; c.fillText(text, W / 2, 166, W - 24);
  });
  add(g, new THREE.BoxGeometry(1.15, .92, .16), [mat(color), mat(color), mat(color), mat(color), mat('#fff', .8, { map: face }), mat(color)], 0, 1.3, 0);
  for (const x of [-.32, 0, .32]) { const r = add(g, new THREE.TorusGeometry(.07, .02, 6, 14), mat('#d5d9e6', .3), x, 1.77, 0); r.rotation.y = Math.PI / 2; }
  const leg = s => { const p = new THREE.Group(); p.position.set(s * .24, .86, 0); add(p, new THREE.CapsuleGeometry(.075, .6, 4, 8), dark, 0, -.38, 0); add(p, new THREE.BoxGeometry(.17, .11, .32), mat('#e23b4e', .6), 0, -.79, .07); g.add(p); return p; };
  const arm = s => { const p = new THREE.Group(); p.position.set(s * .6, 1.45, 0); add(p, new THREE.CapsuleGeometry(.055, .5, 4, 8), dark, 0, -.3, 0); add(p, new THREE.SphereGeometry(.09, 10, 8), glove, 0, -.62, 0); g.add(p); return p; };
  return Object.assign(g, { l1: leg(-1), l2: leg(1), a1: arm(-1), a2: arm(1) });
}
export function clockFace(parent, x, y, z, w) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const m = add(parent, new THREE.PlaneGeometry(w, w), new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: false }), x, y, z); m.castShadow = false;
  const g = glow('#ffb52e', w * 1.8); g.material.opacity = .45; g.position.set(x, y, z - .3); parent.add(g);
  m.set = min => {                                                       // minutes left to 12:00
    const c = cv.getContext('2d'), P = Math.PI; c.clearRect(0, 0, 512, 512); c.save(); c.translate(256, 256);
    c.beginPath(); c.arc(0, 0, 250, 0, 7); c.fillStyle = '#f7b52b'; c.fill(); c.beginPath(); c.arc(0, 0, 222, 0, 7); c.fillStyle = min ? '#141a44' : '#fff3c9'; c.fill();
    for (let i = 0; i < 12; i++) { c.save(); c.rotate(i * P / 6); c.fillStyle = min ? '#ffd35c' : '#b1700a'; c.fillRect(-7, -212, 14, i % 3 ? 26 : 46); c.restore(); }
    const hand = (a, l, t, col) => { c.save(); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(-t, 26); c.lineTo(-t * .7, -l); c.lineTo(0, -l - 22); c.lineTo(t * .7, -l); c.lineTo(t, 26); c.fill(); c.restore(); };
    hand(-min * P / 360, 112, 15, min ? '#fff' : '#7a3b00'); hand(-min * P / 30, 168, 10, min ? '#ff5d7a' : '#e2323f'); c.beginPath(); c.arc(0, 0, 18, 0, 7); c.fillStyle = '#f7b52b'; c.fill();
    c.restore(); tex.needsUpdate = true;
  };
  return m;
}
export function danceFloor(cols, rows, dim = 1) {                          // tiles that change colour with the beat
  const cv = document.createElement('canvas'); cv.width = cols * 24; cv.height = rows * 24; const c = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const hues = [262, 292, 328, 214, 188, 42]; let t = 1, k = 0;
  tex.tick = dt => { if ((t += dt) < .48) return; t = 0; k++; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const on = (i * 3 + j * 5 + k * 2) % 7 < 2; c.fillStyle = '#0c0b24'; c.fillRect(i * 24, j * 24, 24, 24); c.fillStyle = `hsl(${hues[(i + j * 2 + k) % 6]} 72% ${(on ? 46 : 21) * dim}%)`; c.fillRect(i * 24 + 1.5, j * 24 + 1.5, 21, 21); } tex.needsUpdate = true; };
  tex.tick(0); return tex;
}
export function hotAirBalloon(parent) {
  const g = new THREE.Group(); parent.add(g); g.legs = [];
  const skin = canvasTex(512, 256, (c, W, H) => { for (let i = 0; i < 12; i++) { c.fillStyle = ['#6a2bd9', '#ffc93c', '#e8286b'][i % 3]; c.fillRect(i * W / 12, 0, W / 12 + 1, H); } c.fillStyle = '#141a44'; c.fillRect(0, 100, W, 62); c.fillStyle = '#ffd35c'; c.font = '800 58px "Baloo 2",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let i = 0; i < 4; i++) c.fillText('2027', W * (i + .5) / 4, 134); });
  const e = add(g, new THREE.SphereGeometry(.85, 32, 22), mat('#fff', .4, { map: skin }), 0, 1.0, 0); e.scale.y = 1.08; e.rotation.y = -.75;
  add(g, new THREE.CylinderGeometry(.32, .2, .28, 20, 1, true), mat('#e8286b', .5, { side: THREE.DoubleSide }), 0, .06, 0); add(g, new THREE.BoxGeometry(.46, .32, .4), mat('#a8662d', .9), 0, -.42, 0); add(g, new THREE.BoxGeometry(.52, .07, .46), mat('#ffc93c', .4), 0, -.26, 0);
  for (const x of [-.2, .2]) for (const z of [-.17, .17]) add(g, new THREE.CylinderGeometry(.012, .012, .32, 5), mat('#f3e6d0'), x, -.1, z);
  const f = glow('#ff9a2e', .8); f.position.set(0, -.02, .1); g.add(f); g.flame = f; return g;
}
