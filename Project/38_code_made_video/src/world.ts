import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

export type World = {draw: (t: number) => void};
const SUB = 14; // sub-frames per frame: real motion blur + smooth edges + soft shadows in one go
const SHUTTER = 0.55 / 30;

// ---------- time helpers ----------
const cl = (x: number) => Math.min(1, Math.max(0, x));
const seg = (t: number, a: number, b: number) => cl((t - a) / (b - a));
const io = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);
const out = (x: number) => 1 - (1 - x) ** 3;
const back = (x: number) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** damped wobble after an impact at time a */
const ring = (t: number, a: number, f = 5, d = 7) => (t < a ? 0 : io(cl((t - a) / 0.075)) * Math.exp(-(t - a) * d) * Math.cos((t - a) * f * Math.PI * 2));
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const keys = (t: number, k: [number, number][], e = io) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t <= k[i][0]) return mix(k[i - 1][1], k[i][1], e(seg(t, k[i - 1][0], k[i][0])));
  return k[k.length - 1][1];
};

type Run = [string, string];
const C = {ink: '#E9ECF5', dim: '#8C93AD', red: '#FF6B6B', green: '#8FE388', yel: '#FFC629', blue: '#7FB2FF', pink: '#FF9BD2'};

function label(w: number, h: number, draw: (g: CanvasRenderingContext2D, px: number) => void, px = 260) {
  const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px);
  const g = c.getContext('2d')!; g.textBaseline = 'middle'; draw(g, px);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 16;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: tx, transparent: true, depthWrite: false, toneMapped: false}));
}
const text = (runs: Run[], x: number, y: number, size: number, weight = 500) => (g: CanvasRenderingContext2D, px: number) => {
  g.font = `${weight} ${size * px}px JB`; let cx = x * px;
  runs.forEach(([s, c]) => { g.fillStyle = c; g.fillText(s, cx, y * px); cx += g.measureText(s).width; });
};

export function makeWorld(canvas: HTMLCanvasElement): World {
  const R = new THREE.WebGLRenderer({canvas, antialias: false, preserveDrawingBuffer: true});
  R.setSize(1080, 1920, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.0; R.autoClear = false;
  const S = new THREE.Scene();
  S.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.03).texture; S.environmentIntensity = 0.55;
  const cam = new THREE.PerspectiveCamera(28, 1080 / 1920, 1, 90);
  const sun = new THREE.DirectionalLight('#FFF1DC', 3.1); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, {left: -9, right: 9, top: 11, bottom: -9, near: 1, far: 50}); S.add(sun, sun.target);
  const rim = new THREE.DirectionalLight('#9CC4FF', 1.3); rim.position.set(8, 5, -3); S.add(rim);

  const std = (color: string, rough = 0.5, extra: object = {}) => new THREE.MeshPhysicalMaterial({color, roughness: rough, ...extra});
  const box = (w: number, h: number, d: number, r: number, m: THREE.Material) => { const b = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 6, r), m); b.castShadow = b.receiveShadow = true; return b; };

  // ---------- wall ----------
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(70, 70), std('#1F55F5', 0.85, {envMapIntensity: 0.5})); wall.position.set(0, 4, -3); wall.receiveShadow = true; S.add(wall);
  ['{ }', '( )', '[ ]', ';', '=>', '#', '< >', '" "', '==', '//'].forEach((s, i) => {
    const l = label(4, 3, (g, px) => { g.font = `700 ${1.7 * px}px JB`; g.textAlign = 'center'; g.fillStyle = 'rgba(120,165,255,.30)'; g.fillText(s, 2 * px, 1.5 * px); }, 90);
    l.position.set((i % 2 ? 3.1 : -3.1) + (rnd(i) - 0.5) * 1.2, -5.5 + i * 2.35, -2.95); l.rotation.z = (rnd(i + 40) - 0.5) * 0.7; S.add(l);
  });

  // ---------- editor (the stage) ----------
  const ed = new THREE.Group(); S.add(ed);
  ed.add(box(5.7, 3, 0.95, 0.2, std('#262B3D', 0.42, {clearcoat: 0.5, clearcoatRoughness: 0.35})));
  const code: Run[][] = [
    [['3 ', '#5C647F'], ['cart = [', C.ink]],
    [['4 ', '#5C647F'], ['  {', C.dim], ['"item"', C.blue], [': ', C.dim], ['"chai"', C.green], [',   ', C.dim], ['"price"', C.blue], [': ', C.dim], ['15', C.yel], ['},', C.dim]],
    [['5 ', '#5C647F'], ['  {', C.dim], ['"item"', C.blue], [': ', C.dim], ['"samosa"', C.green], [',        : ', C.dim], ['20', C.yel], ['},', C.dim]],
    [['6 ', '#5C647F'], [']', C.ink]],
    [['7 ', '#5C647F'], ['print', C.pink], ['(make_bill(cart))', C.ink]],
  ];
  const FS = 0.222, CH = FS * 0.6;
  const cl0 = label(5.4, 2.8, (g, px) => {
    g.fillStyle = '#171B29'; g.beginPath(); g.roundRect(0.08 * px, 0.06 * px, 1.35 * px, 0.4 * px, 0.12 * px); g.fill();
    text([['shop.py', C.ink]], 0.28, 0.27, 0.2, 700)(g, px);
    code.forEach((r, i) => text(r, 0.14, 0.8 + i * 0.42, FS)(g, px));
  });
  cl0.position.z = 0.482; ed.add(cl0);
  // the wrong key is a real little tile that flips from "cost" to "price"
  const tile = new THREE.Group(); const tw = CH * 7 + 0.1;
  tile.position.set(-2.7 + 0.14 + CH * (2 + 3 + 6 + 2 + 8 + 2) + tw / 2 - 0.05, 1.4 - 0.8 - 0.84, 0.53); ed.add(tile);
  const tileM = std('#2B3350', 0.4), tileB = box(tw, 0.33, 0.1, 0.045, tileM); tile.add(tileB);
  const tA = label(tw, 0.33, text([['"cost"', '#fff']], 0.05 + CH / 2, 0.172, FS, 700)); tA.position.z = 0.052; tile.add(tA);
  const tB = label(tw, 0.33, text([['"price"', '#fff']], 0.05, 0.172, FS, 700)); tB.position.z = -0.052; tB.rotation.x = Math.PI; tile.add(tB);
  // Run button on the ledge
  const btnBase = box(1.5, 0.12, 0.8, 0.06, std('#3A415A', 0.5)); btnBase.position.set(0, 1.54, 0); ed.add(btnBase);
  const btn = box(1.24, 0.26, 0.62, 0.1, std('#2FC26E', 0.3, {clearcoat: 1})); ed.add(btn);

  // ---------- terminal with the traceback ----------
  const TH = 8.3, term = new THREE.Group(); S.add(term);
  term.add(box(5.3, TH, 0.32, 0.16, std('#161926', 0.45, {clearcoat: 0.4, clearcoatRoughness: 0.4})));
  const F = (f: string, n: number, fn: string): Run[] => [['  File ', C.dim], [`"${f}"`, C.blue], [', line ', C.dim], [`${n}`, C.yel], [`, in ${fn}`, C.dim]];
  const L = (s: string): Run[] => [['    ' + s, C.ink]];
  const rows: Run[][] = [
    [['Traceback (most recent call last):', C.red]],
    F('shop.py', 7, '<module>'), L('print(make_bill(cart))'), F('bill.py', 4, 'make_bill'), L('total = sum_items(cart)'),
    F('bill.py', 8, 'sum_items'), L('return sum(line_total(i) for i in cart)'), F('bill.py', 8, '<genexpr>'), L('return sum(line_total(i) for i in cart)'),
    F('bill.py', 11, 'line_total'), L('return item["price"]'),
  ];
  const RH = 0.62, rowY = (i: number) => TH / 2 - 0.62 - i * RH;
  const rowG = rows.map((r, i) => {
    const g = new THREE.Group(); g.add(box(4.95, 0.52, 0.09, 0.045, std(i ? '#272C3F' : '#4A2030', 0.5)));
    const l = label(4.8, 0.5, text(r, 0.06, 0.26, 0.178)); l.position.z = 0.048; g.add(l); term.add(g); return g;
  });
  // last line: its own card (grows when lifted, flips to the answer)
  const card = new THREE.Group(); S.add(card);
  const cardM = std('#4A2030', 0.62, {envMapIntensity: 0.6}); card.add(box(2.5, 0.52, 0.13, 0.06, cardM));
  const kA = label(2.4, 0.5, text([['KeyError: ', '#fff'], ["'price'", '#FFE08A']], 0.075, 0.265, 0.22, 700), 700); kA.position.z = 0.068; card.add(kA);
  const kB = label(2.4, 0.5, text([['36.75', '#fff']], 0.72, 0.27, 0.32, 700), 700); kB.position.z = -0.068; kB.rotation.x = Math.PI; card.add(kB);

  // nothing of the terminal may peek out below the editor
  R.localClippingEnabled = true; const clip = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.6), clipR = clip.clone();
  const setClip = (o: THREE.Object3D, p: THREE.Plane) => o.traverse((m) => { const q = (m as THREE.Mesh).material as THREE.Material | undefined; if (q) { q.clippingPlanes = [p]; q.clipShadows = true; } });
  rowG.forEach((g) => setClip(g, clipR)); setClip(term.children[0], clip);

  // ---------- Cutting, the chai glass ----------
  const hero = new THREE.Group(), body = new THREE.Group(); hero.add(body); S.add(hero);
  const ribbed = (r0: number, r1: number, h: number, ribs: number, ribTop: number) => {
    const g = new THREE.CylinderGeometry(r1, r0, h, 144, 40, true), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), v = y / h + 0.5, a = Math.atan2(z, x);
      const m = 1 - ribs * (0.5 + 0.5 * Math.cos(a * 14)) * (1 - THREE.MathUtils.smoothstep(v, ribTop - 0.08, ribTop)) * THREE.MathUtils.smoothstep(v, 0, 0.05);
      const base = 1 - 0.14 * (1 - THREE.MathUtils.smoothstep(v, 0, 0.09)); p.setX(i, x * m * base); p.setZ(i, z * m * base);
    }
    g.computeVertexNormals(); return g;
  };
  const chai = std('#D9772B', 0.32, {clearcoat: 1, clearcoatRoughness: 0.08, emissive: '#8A3A08', emissiveIntensity: 0.22});
  const tea = new THREE.Mesh(ribbed(0.37, 0.485, 0.9, 0.05, 0.42), chai); tea.position.y = 0.45; tea.castShadow = true; tea.receiveShadow = true; body.add(tea);
  const cap = new THREE.Mesh(new THREE.CircleGeometry(0.33, 48).rotateX(Math.PI / 2), chai); cap.position.y = 0.005; body.add(cap);
  const foam = new THREE.Mesh(new THREE.CylinderGeometry(0.482, 0.482, 0.05, 72), std('#F6C98C', 0.6)); foam.position.y = 0.89; body.add(foam);
  const glassM = new THREE.MeshPhysicalMaterial({color: '#EAF4FF', roughness: 0.04, transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1, envMapIntensity: 2.2});
  const rimG = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.497, 0.24, 96, 1, true), glassM); rimG.position.y = 1.0; body.add(rimG);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.53, 0.02, 16, 96).rotateX(Math.PI / 2), std('#F4FAFF', 0.1, {clearcoat: 1})); lip.position.y = 1.12; lip.castShadow = true; body.add(lip);
  const black = std('#1B0F08', 0.18, {clearcoat: 1}), white = new THREE.MeshBasicMaterial({color: '#fff'});
  const eyes = [-1, 1].map((s) => {
    const e = new THREE.Group(); e.position.set(s * 0.17, 0.6, 0.425);
    const open = new THREE.Group(); const o = new THREE.Mesh(new THREE.SphereGeometry(0.078, 32, 24), black); o.scale.set(0.85, 1.3, 0.55);
    const gl = new THREE.Mesh(new THREE.SphereGeometry(0.024, 16, 12), white); gl.position.set(0.02, 0.045, 0.04); open.add(o, gl);
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.023, 12, 32, Math.PI), black); // happy eye
    e.add(open, arc); body.add(e); return {e, open, arc};
  });
  const mouth = new THREE.Group(); mouth.position.set(0, 0.42, 0.432); body.add(mouth);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.018, 12, 32, Math.PI).rotateZ(Math.PI), black); const oh = new THREE.Mesh(new THREE.SphereGeometry(0.055, 24, 18), std('#5A1410', 0.4)); oh.scale.z = 0.4; mouth.add(smile, oh);
  const limb = std('#C9661F', 0.4, {clearcoat: 0.6});
  const mkLimb = (len: number, r: number, end: number) => {
    const g = new THREE.Group(), c = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 8, 20), limb); c.position.y = -len / 2; c.castShadow = true;
    const h = new THREE.Mesh(new THREE.SphereGeometry(end, 24, 18), limb); h.position.y = -len; h.castShadow = true; g.add(c, h); return {g, h};
  };
  const arms = [-1, 1].map((s) => { const a = mkLimb(0.36, 0.062, 0.1); a.g.position.set(s * 0.44, 0.56, 0.06); body.add(a.g); return a.g; });
  const legs = [-1, 1].map((s) => { const a = mkLimb(0.22, 0.07, 0.095); a.g.position.set(s * 0.17, 0.02, 0); a.h.scale.set(1, 0.7, 1.35); a.h.position.z = 0.04; hero.add(a.g); return a.g; });
  const LEG = 0.27;

  // ---------- bits ----------
  const N = 150, bits = new THREE.InstancedMesh(new RoundedBoxGeometry(0.15, 0.15, 0.05, 2, 0.02), std('#ffffff', 0.45), N); bits.castShadow = true; bits.frustumCulled = false; S.add(bits);
  const pal = ['#FFC629', '#FF6B6B', '#2FC26E', '#FFFFFF', '#FF9BD2'].map((c) => new THREE.Color(c));
  const chaiC = new THREE.Color('#D9772B'), grn = new THREE.Color('#2FC26E'), D = new THREE.Object3D();
  for (let i = 0; i < N; i++) bits.setColorAt(i, i < 26 ? grn : i < 50 ? chaiC : pal[i % 5]);

  // ---------- KEY TIMES (from the voice) ----------
  const T = {press: 0.3, rise: 0.56, up: 1.42, calm: 2.2, leap: 3.12, land: 3.74, burst: 3.86, grab: 4.62, hold: 5.06, fix: 5.95, flip: 6.42, win: 6.62};
  const LEDGE = 1.5, TZ = -0.72;
  const termY = (t: number) => { // centre y of the terminal: shoots up from behind the editor, sinks later
    const lo = LEDGE - TH / 2 - 0.35, hi = LEDGE + TH / 2 - 0.45;
    const u = seg(t, T.rise, T.up);
    return mix(lo, hi, u < 1 ? 1 - (1 - u) ** 2.4 * (1 + 0.6 * u) : 1) + (t > T.up ? -0.22 * Math.exp(-(t - T.up) * 6) * Math.sin((t - T.up) * 26) : 0) - 9.5 * seg(t, 4.35, 5.0) ** 2;
  };
  const cy0 = LEDGE + 0.44; // last line's resting height once the terminal is up

  function update(t: number) {
    // editor: gives under every landing
    const hit = -0.16 * ring(t, T.press, 3.2, 9) - 0.2 * ring(t, T.land, 3.2, 8) - 0.12 * ring(t, T.hold, 3.4, 9) - 0.1 * ring(t, T.win + 0.42, 3.4, 9);
    ed.position.set(0, hit * 0.6, 0); ed.rotation.x = -hit * 0.35 + 0.03; ed.rotation.y = Math.sin(t * 0.7) * 0.03;
    ed.rotation.z = -0.05 * ring(t, T.land, 2.6, 7);
    const pr = Math.max(seg(t, T.press - 0.02, T.press + 0.03) - seg(t, T.rise, T.rise + 0.12), 0);
    btn.position.set(0, 1.68 - 0.12 * pr, 0);
    const bs = 1 - back(seg(t, 2.6, 2.9)); btn.visible = btnBase.visible = bs > 0.02; btn.scale.setScalar(Math.max(bs, 0.001)); btnBase.scale.setScalar(Math.max(bs, 0.001));

    // terminal
    const ty = termY(t), sway = t > T.rise ? 0.035 * Math.sin((t - T.rise) * 7) * (1 - seg(t, 1.6, 2.6)) : 0;
    term.position.set(0, ty, TZ); term.rotation.z = sway; term.visible = t > T.rise - 0.1 && t < 5.05;
    clipR.constant = t < T.burst ? 0.6 : 99;
    rowG.forEach((g, i) => {
      const a = T.burst + (rows.length - 1 - i) * 0.022, u = Math.max(0, t - a), dir = i % 2 ? 1 : -1, r = rnd(i + 3);
      g.position.set(dir * u * (3 + 4.5 * r), rowY(i) + u * (2.6 + 2 * rnd(i + 9)) - 13 * u * u, 0.18 + u * (3 + 3.5 * rnd(i + 20)));
      g.rotation.set(u * (3 - 6 * r), dir * u * 2.2, -dir * u * (2 + 3.5 * rnd(i + 30))); g.visible = u < 1.3;
      // each line pops in as the terminal shoots up
      const p = back(seg(t, T.rise + i * 0.06, T.rise + 0.2 + i * 0.06)); g.scale.set(mix(0.6, 1, p), 1, 1);
      if (t < a) g.position.z = mix(-0.02, 0.18, cl(p));
    });

    // hero ------------------------------------------------
    let x = 0, y = 1.8, z = 0.12, sq = 1, rz = 0, ry = 0, aL = 0.5, aR = 0.5, leg = 0, mood: 'open' | 'happy' | 'scared' | 'shut' = 'open', look = 0, mo = 0;
    const top = ty + TH / 2; // terminal's top edge
    if (t < T.rise) { // drop on Run
      const u = seg(t, -0.12, T.press); y = 1.81 + 2.7 * (1 - u * u); sq = mix(1.16, 1, 0) ; aL = aR = mix(2.6, 2.2, u); mood = 'happy'; mo = 0;
      if (t >= T.press) { y = 1.69; sq = 1 - 0.42 * ring(t, T.press, 3.4, 7); aL = aR = mix(2.2, 0.9, seg(t, T.press, T.press + 0.12)); }
    } else if (t < T.leap) { // riding the error up
      const j = seg(t, T.rise, T.rise + 0.2);
      y = Math.max(top, 1.69); z = mix(0.12, TZ, j); rz = -sway * 2.2; x = -Math.sin(sway) * TH * 0.5;
      const v = seg(t, T.rise, T.rise + 0.25) * (1 - seg(t, T.up - 0.35, T.up)); sq = 1 - 0.24 * v;
      const over = t > T.up - 0.12 ? Math.max(0, 0.75 * Math.sin(Math.PI * seg(t, T.up - 0.12, T.up + 0.24))) : 0; y += over; // thrown into the air when it stops
      sq += 0.2 * Math.sin(Math.PI * seg(t, T.up - 0.12, T.up + 0.24)) - 0.3 * ring(t, T.up + 0.24, 3.4, 8);
      aL = aR = mix(0.9, 2.55, seg(t, T.rise, T.rise + 0.2)) + Math.sin(t * 38) * 0.22 * (1 - seg(t, 1.75, 1.9)); mood = 'scared'; mo = 1;
      if (t > 1.72) { const k = 1 - seg(t, 2.12, 2.24); x += Math.sin(t * 95) * 0.022 * k; look = -0.09 * k; aL = aR = mix(2.55, 2.9, seg(t, 1.7, 1.8)); }
      if (t > T.calm) { // "ghabrao mat": breathe out, shake head no
        const k = io(seg(t, T.calm, T.calm + 0.14)); aL = aR = mix(2.9, 0.42, k); mood = 'shut'; mo = 0; look = 0;
        ry = 0.55 * Math.sin((t - T.calm - 0.1) * 15) * seg(t, T.calm + 0.1, T.calm + 0.2) * (1 - seg(t, 2.72, 2.84)); sq = 1 + 0.07 * Math.sin((t - T.calm) * 7) * (1 - seg(t, 2.8, 2.9));
        if (t > 2.84) { mood = 'happy'; const c = seg(t, 2.86, T.leap); sq = 1 - 0.38 * io(c); aL = aR = mix(0.42, -0.7, io(c)); }
      }
    } else if (t < T.land) { // dive past every line
      const u = seg(t, T.leap, T.land), y0 = LEDGE + TH - 0.45, d = u * (T.land - T.leap);
      x = mix(0, 1.75, out(u)); z = mix(TZ, 0.35, seg(u, 0, 0.35)); y = y0 + 5.2 * d - ((y0 - LEDGE + 5.2 * (T.land - T.leap)) / (T.land - T.leap) ** 2) * d * d;
      sq = 1 + 0.26 * Math.sin(Math.PI * Math.min(1, u * 1.15)); rz = -Math.PI * 2 * io(seg(u, 0.05, 0.85)); aL = aR = 2.8; leg = 0.5 * Math.sin(u * 14); mood = 'open'; mo = 1;
    } else {
      x = 1.75; z = 0.35; y = LEDGE; sq = 1 - 0.46 * ring(t, T.land, 3.2, 7); aL = mix(1.9, 0.5, seg(t, T.land, T.land + 0.2)); aR = aL; ry = -0.5 * seg(t, 3.95, 4.1);
      mood = 'open';
      if (t > 3.95) { aL = mix(0.5, 1.75, back(seg(t, 3.95, 4.12))) + 0.12 * Math.sin(t * 22) * seg(t, 4.1, 4.2); } // points at the line
      if (t > 4.36) { // hop under the card
        const u = seg(t, 4.44, T.grab + 0.18), c = seg(t, 4.36, 4.44); ry = mix(-0.5, 0, u); x = mix(1.75, 0, io(u)); y = LEDGE + 1.0 * Math.sin(Math.PI * u); sq = u <= 0 ? 1 - 0.22 * c : 1 + 0.16 * Math.sin(Math.PI * u); aL = aR = mix(1.4, 2.95, u); mood = 'happy';
        if (u >= 1) sq = 1 - 0.22 * ring(t, T.grab + 0.18, 3.4, 9) * (t < T.hold ? 1 : 0) - 0.34 * ring(t, T.hold, 3.2, 8);
      }
      if (t > T.hold) { mood = t < 5.5 ? 'open' : 'happy'; look = -0.05 * seg(t, T.fix - 0.3, T.fix - 0.15) * (1 - seg(t, T.flip - 0.05, T.flip)); if (t > T.fix - 0.3 && t < T.flip) mood = 'open';
        rz = 0.07 * Math.sin((t - T.hold) * 9) * seg(t, 5.35, 5.5) * (1 - seg(t, 5.85, 5.95));
        const a = T.win, u = seg(t, a, a + 0.42); y += 0.95 * Math.sin(Math.PI * u) ; if (u > 0) sq = u < 1 ? 1 + 0.15 * Math.sin(Math.PI * u) : 1 - 0.32 * ring(t, a + 0.42, 3.2, 7); else sq *= 1 - 0.25 * seg(t, a - 0.12, a);
        if (t > a + 0.75) rz = 0.09 * Math.sin((t - a - 0.75) * 12); mo = t > T.win ? 1 : 0; }
    }
    const xz = 1 / Math.sqrt(sq); hero.position.set(x, y + (ed.position.y) * (t > T.land || t < T.rise ? 1 : 0), z); hero.rotation.set(0, 0, 0);
    // spin around the middle of the body, not the feet
    const mid = 0.75; hero.position.x += Math.sin(rz) * mid * (Math.abs(rz) > 0.3 ? 1 : 0); hero.position.y += (1 - Math.cos(rz)) * mid * (Math.abs(rz) > 0.3 ? 1 : 0); hero.rotation.z = rz;
    const lh = LEG * Math.min(1.25, Math.max(0.35, 1 + (sq - 1) * 1.8)); body.position.y = lh; body.rotation.y = ry; body.scale.set(xz, sq, xz);
    legs.forEach((l, i) => { l.position.y = lh + 0.04; l.scale.set(1, (lh + 0.02) / 0.27, 1); l.rotation.x = (i ? -1 : 1) * leg; });
    arms[0].rotation.z = -aL; arms[1].rotation.z = aR; const reach = t > T.grab + 0.1 ? 1.35 : 1; arms.forEach((a) => a.scale.set(1, reach, 1));
    const blink = [1.05, 4.2, 5.25, 7.2].some((b) => Math.abs(t - b) < 0.045) ? 0.12 : 1;
    eyes.forEach((q, i) => {
      const op = mood === 'open' || mood === 'scared'; q.open.visible = op; q.arc.visible = !op; q.open.scale.set(mood === 'scared' ? 1.3 : 1, blink * (mood === 'scared' ? 1.3 : 1), 1);
      q.arc.rotation.z = mood === 'shut' ? Math.PI : 0; q.e.position.y = 0.6 + look; q.e.rotation.y = (i ? 1 : -1) * 0.36;
    });
    oh.visible = mo > 0; smile.visible = !mo; oh.scale.y = mood === 'scared' ? 1.25 : 0.8;

    // the last line ---------------------------------------
    const up = seg(t, T.grab - 0.06, T.hold), ue = io(up), glow = seg(t, 3.95, 4.08);
    const s = mix(1, 2.12, ue) * (1 + 0.14 * Math.sin(Math.PI * seg(t, 3.93, 4.14)));
    const handY = hero.position.y + body.position.y + 1.16 * sq + 0.62;
    const inTerm = ty - TH / 2 + 0.45 + 0.44;
    card.visible = t > T.rise; card.scale.setScalar(s);
    card.position.set(mix(-1.22, 0, ue) + (up >= 1 ? hero.position.x - Math.sin(rz) * 1.8 : 0), mix(t < T.grab - 0.06 ? inTerm + (t > 4.3 ? cy0 - inTerm : 0) : cy0, handY, ue) + 1.5 * Math.sin(Math.PI * ue) , mix(TZ + 0.24, 0.3, seg(up, 0, 0.4)));
    const fl = io(seg(t, T.flip, T.flip + 0.34)); card.rotation.set(-Math.PI * fl + (1 - ue) * 0 - Math.sin(Math.PI * ue) * 0.7, 0, (up >= 1 ? rz : t < T.grab - 0.1 && t < 3.2 ? term.rotation.z : 0) + (up > 0 && up < 1 ? 0.35 * Math.sin(Math.PI * ue) : 0));
    cardM.color.set('#4A2030').lerp(new THREE.Color('#E5383B'), glow).lerp(grn, seg(t, T.flip + 0.12, T.flip + 0.22));

    // the fix, on the real line of code
    const tf = io(seg(t, T.fix, T.fix + 0.32)), pulse = seg(t, 5.3, 5.36) * (1 - seg(t, 5.85, 5.95));
    tile.rotation.x = -Math.PI * tf; tile.position.z = 0.53 + 0.55 * Math.sin(Math.PI * tf) + 0.12 * pulse; tile.scale.setScalar(1 + 0.45 * Math.sin(Math.PI * tf) + pulse * (0.12 + 0.1 * Math.sin(t * 24)));
    tileM.color.set('#2B3350').lerp(new THREE.Color('#E5383B'), seg(t, 5.3, 5.38)).lerp(grn, seg(t, T.fix + 0.12, T.fix + 0.2));

    // bits
    for (let i = 0; i < N; i++) {
      const b = i < 26 ? [T.press, 0, 1.75, 3.2, 3] : i < 50 ? [T.land, 1.75, 1.6, 3, 3.4] : [T.flip + 0.14, 0, 4.0, 5.2, 6];
      const u = t - b[0] - rnd(i + 5) * 0.05, a = rnd(i) * Math.PI * 2, sp = 0.35 + rnd(i + 77) * 0.75, dr = i < 50 ? 1 : 1.5;
      const e = (1 - Math.exp(-u * dr)) / dr;
      D.position.set(b[1] + Math.cos(a) * b[3] * sp * e, b[2] + (0.5 + rnd(i + 200)) * b[4] * e - (i < 50 ? 6 : 2.2) * u * u * 0.8, 0.5 + Math.sin(a) * 1.4 * sp * e + u * 0.8);
      D.rotation.set(u * 9 * rnd(i + 1), u * 11 * rnd(i + 2), a); D.scale.setScalar(u > 0 && u < 1.6 ? (i < 50 ? 0.7 : 1.25) * (1 - seg(u, i < 50 ? 0.35 : 0.9, i < 50 ? 0.7 : 1.6)) : 0.0001); D.updateMatrix(); bits.setMatrixAt(i, D.matrix);
    }
    bits.instanceMatrix.needsUpdate = true;

    // camera: rides up, falls with the hero, then pushes in
    const dist = keys(t, [[0, 19], [0.5, 20.5], [1.45, 32], [2.1, 32], [2.5, 21], [3.08, 21], [3.4, 28], [3.8, 23.5], [4.6, 23.5], [5.1, 22.5], [7.8, 21]]);
    const cyy = keys(t, [[0, 2.9], [0.5, 3.1], [1.4, 7.1], [2.1, 6.9], [2.5, 9.6], [3.12, 9.6], [3.76, 2.6], [4.6, 2.7], [5.1, 2.75], [7.8, 2.85]]);
    const yaw = keys(t, [[0, -0.3], [0.6, -0.16], [1.5, 0.2], [2.1, 0.24], [2.6, -0.1], [3.1, -0.12], [3.8, 0.24], [4.6, 0.14], [5.2, -0.16], [7.8, 0.14]]);
    const shake = 0.1 * ring(t, T.land, 9, 9) + 0.05 * ring(t, T.press, 9, 10) + 0.05 * ring(t, T.up, 8, 9);
    cam.position.set(Math.sin(yaw) * dist, cyy + dist * 0.07 + shake, Math.cos(yaw) * dist); cam.lookAt(0, cyy + shake, 0);
    sun.target.position.set(0, cyy, 0); sun.position.set(-6, cyy + 13, 15);
  }

  // ---------- render: average SUB moments inside one frame ----------
  const opt = {type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter};
  const one = new THREE.WebGLRenderTarget(1080, 1920, opt), sum = new THREE.WebGLRenderTarget(1080, 1920, {...opt, type: THREE.FloatType, depthBuffer: false});
  const fsq = (m: THREE.Material) => { const s = new THREE.Scene(); const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; s.add(q); return s; };
  const vs = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
  const add = fsq(new THREE.ShaderMaterial({vertexShader: vs, fragmentShader: `uniform sampler2D m; varying vec2 v; void main(){ gl_FragColor=vec4(min(texture2D(m,v).rgb,vec3(6.))/${SUB}.,1.); }`, uniforms: {m: {value: one.texture}}, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false, toneMapped: false}));
  const fin = fsq(new THREE.ShaderMaterial({vertexShader: vs, fragmentShader: `uniform sampler2D m; varying vec2 v; void main(){ vec3 c=texture2D(m,v).rgb; vec2 d=v-vec2(.5,.52); c*=1.-.55*dot(d,d); gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`, uniforms: {m: {value: sum.texture}}, depthTest: false, depthWrite: false}));
  const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const hal = (i: number, b: number) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
  return {
    draw(t) {
      R.setRenderTarget(sum); R.setClearColor(0, 0); R.clear();
      for (let i = 0; i < SUB; i++) {
        update(t + (i / SUB - 0.5) * SHUTTER);
        cam.setViewOffset(1080, 1920, hal(i + 1, 2) - 0.5, hal(i + 1, 3) - 0.5, 1080, 1920);
        const a = i * 2.4, r = Math.sqrt((i + 0.5) / SUB) * 1.1; sun.position.x += Math.cos(a) * r; sun.position.y += Math.sin(a) * r;
        R.setRenderTarget(one); R.setClearColor('#1F55F5', 1); R.clear(); R.render(S, cam);
        R.setRenderTarget(sum); R.render(add, flat);
      }
      R.setRenderTarget(null); R.render(fin, flat);
    },
  };
}
