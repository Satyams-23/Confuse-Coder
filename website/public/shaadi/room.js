// What waits behind the ghoonghat: a painted haveli arch, the bride's maang tikka, and the two names inside her nath.
import * as T from 'three';
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function archPath(P, a, bottom, spring, top) {                       // a mehrab: straight sides, then small round cuts up to a point
  const pt = (t, s) => { const e = t * Math.PI / 2; return [s * a * Math.pow(Math.cos(e), .82), spring + (top - spring) * Math.pow(Math.sin(e), 1.12)]; }, n = 5;
  P.moveTo(-a, bottom); P.lineTo(-a, spring);
  const lobe = (A, B, s) => { const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1; P.quadraticCurveTo(mx - dy / l * l * .5 * s, my + dx / l * l * .5 * s, B[0], B[1]); };
  for (let i = 0; i < n; i++) lobe(pt(i / n, -1), pt((i + 1) / n, -1), 1);
  for (let i = n; i > 0; i--) lobe(pt(i / n, 1), pt((i - 1) / n, 1), 1);
  P.lineTo(a, bottom); P.lineTo(-a, bottom);
}
function plaster(g, w, h, amt) { for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '255,255,255' : '120,50,30'},${rnd() * amt})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 34, 1 + rnd() * 12, rnd() * 3, 0, 7); g.fill(); } }
export const TINT = ['#f07800', '#ffab00', '#e86400', '#f9b000'];
export function wallArt(W, H) {
  const c = document.createElement('canvas'), s = 1024 / W; c.width = 1024; c.height = Math.round(H * s); const g = c.getContext('2d'); g.fillStyle = '#ec9f86'; g.fillRect(0, 0, c.width, c.height); plaster(g, c.width, c.height, .05);
  const f = (x, y, k) => { g.save(); g.translate(x, y); g.scale(k, k); g.strokeStyle = '#fbe3cf'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 46); g.quadraticCurveTo(-5, 20, 0, 0); g.stroke(); g.fillStyle = '#fbe3cf'; for (const q of [-1, 1]) { g.beginPath(); g.ellipse(q * 13, 30, 13, 5, -q * .6, 0, 7); g.fill(); } for (let i = 0; i < 7; i++) { g.save(); g.rotate(-1.2 + i * .4); g.beginPath(); g.ellipse(0, -17, 5, 13, 0, 0, 7); g.fill(); g.restore(); } g.fillStyle = '#b3202c'; g.beginPath(); g.arc(0, -3, 6, 0, 7); g.fill(); g.restore(); };
  for (let r = 0; r * 104 < c.height; r++) for (let i = -1; i < 11; i++) f(50 + i * 104 + (r % 2) * 52, 40 + r * 104, 1);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / W, 1 / H); t.offset.set(.5, .5); t.anisotropy = 8; return t;
}
function nameArt(o) {                                               // the moon-white disc inside the nath
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'), X = 512; const l = g.createRadialGradient(430, 380, 60, 512, 512, 600); l.addColorStop(0, '#fffaf0'); l.addColorStop(1, '#fbe2c0'); g.fillStyle = l; g.fillRect(0, 0, 1024, 1024); plaster(g, 1024, 1024, .025);
  g.textAlign = 'center'; const fit = (s, size, max, y, col) => { g.font = `${size}px "Rozha One"`; const m = g.measureText(s).width; if (m > max) g.font = `${size * max / m}px "Rozha One"`; g.fillStyle = col; g.fillText(s, X, y); };
  if (o.om !== false) fit('॥ श्री गणेशाय नमः ॥', 64, 600, 232, '#9a6410');   g.lineWidth = 4; g.beginPath(); g.arc(X, X, 470, 0, 7); g.stroke();
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
}
function pen(s, size, col, top, h, R, line) {                        // one line of writing, shown from left to right as if a pen moves
  const c = document.createElement('canvas'); c.width = 1024; c.height = h; const g = c.getContext('2d'); g.textAlign = 'center'; g.font = `${size}px "Rozha One"`; let w = g.measureText(s).width; if (w > 800) { g.font = `${size * 800 / w}px "Rozha One"`; w = 800; } g.fillStyle = col; g.fillText(s, 512, h * .76);
  if (line) { g.strokeStyle = '#b8811f'; g.lineWidth = 5; for (const q of [-1, 1]) { g.beginPath(); g.moveTo(512 + q * 120, h * .58); g.lineTo(512 + q * 290, h * .58); g.stroke(); g.beginPath(); g.arc(512 + q * 303, h * .58, 8, 0, 7); g.stroke(); } w = 630; }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const W = R * 2, m = new T.Mesh(new T.PlaneGeometry(1, W * h / 1024), new T.MeshStandardMaterial({ map: t, transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.position.set(0, R - W * (top + h / 2) / 1024, .012); const x0 = .5 - w / 2048 - .012, x1 = .5 + w / 2048 + .012;
  m.userData.write = e => { const f = x0 + (x1 - x0) * e; m.visible = e > 0; m.scale.x = Math.max(.001, f * W); m.position.x = (f - 1) * W / 2; t.repeat.x = f; }; m.userData.write(0); return m;
}
function jewels(R, crown, o) {
  const grp = new T.Group(), gold = new T.MeshStandardMaterial({ color: '#e0a030', metalness: 1, roughness: .24, envMapIntensity: 1.9 }), pearl = new T.MeshStandardMaterial({ color: '#fff6ea', roughness: .22, metalness: .1, envMapIntensity: 1.4 }), ruby = new T.MeshStandardMaterial({ color: '#c00a2a', roughness: .08, metalness: .25, envMapIntensity: 2.2, emissive: '#50000c' }), green = new T.MeshStandardMaterial({ color: '#0c8a55', roughness: .1, metalness: .25, envMapIntensity: 2, emissive: '#02301c' });
  const ball = new T.SphereGeometry(1, 14, 10), add = (to, m, x, y, z, r, sx = 1, sy = 1, sz = 1) => { const b = new T.Mesh(ball, m); b.position.set(x, y, z); b.scale.set(r * sx, r * sy, r * sz); b.castShadow = true; to.add(b); return b; };
  const flower = (to, x, y, r, mid, rim) => { const d = new T.Mesh(new T.CylinderGeometry(r, r * 1.05, .07, 28), gold); d.rotation.x = Math.PI / 2; d.position.set(x, y, .03); d.castShadow = true; to.add(d); add(to, mid, x, y, .08, r * .42, 1, 1, .5); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; add(to, i % 2 ? green : ruby, x + Math.cos(a) * r * .7, y + Math.sin(a) * r * .7, .07, r * .17, 1, 1, .6); } if (rim) for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; add(to, pearl, x + Math.cos(a) * r * 1.13, y + Math.sin(a) * r * 1.13, .03, r * .12); } };
  const nath = new T.Group(); nath.position.set(0, crown - H0 * .4, .42);
  const disc = new T.Mesh(new T.CircleGeometry(R * .955, 72), new T.MeshStandardMaterial({ map: nameArt(o), roughness: .7 })); disc.receiveShadow = true; nath.add(disc);
  const D = R * .955, ink = [pen(o.a, 236, '#8d0c1d', 252, 270, D), pen('weds', 78, '#9a6410', 500, 100, D, true), pen(o.b, 236, '#8d0c1d', 568, 270, D)]; nath.add(...ink);
  const ring = new T.Mesh(new T.TorusGeometry(R, .062, 14, 120), gold); ring.castShadow = true; nath.add(ring);
  for (let i = 0; i < 27; i++) { const a = Math.PI * (1.12 + .76 * i / 26); if (i % 13 === 0) flower(nath, Math.cos(a) * R, Math.sin(a) * R, i === 13 ? .27 : .19, ruby, i === 13); else { add(nath, i % 2 ? pearl : gold, Math.cos(a) * (R + .13), Math.sin(a) * (R + .13), .02, i % 2 ? .085 : .05); } }
  for (const [x, y] of [[-.2, .42], [0, .5], [.2, .42]]) { add(nath, gold, x, -R - y + .1, .02, .035); add(nath, pearl, x, -R - y, .02, .075, 1, 1.35, 1); }
  const tikka = new T.Group(); tikka.position.set(0, crown + .02, .5); const ty = -(crown - (nath.position.y + R)) + .3;
  for (let y = -.08; y > ty + .3; y -= .1) add(tikka, Math.round(y * 10) % 2 ? gold : pearl, 0, y, .02, .042); flower(tikka, 0, ty + .02, .23, ruby, true); add(tikka, pearl, 0, ty - .32, .05, .06, 1, 1.4, 1);
  for (const s of [-1, 1]) for (let i = 1; i < 17; i++) { const f = i / 16; add(tikka, i % 2 ? pearl : gold, s * f * R * .72, -.1 - f * f * .85, -.08, .042); }
  for (const G of [nath, tikka]) {                                   // all beads of one colour are drawn in one go
    const by = new Map(); for (const b of [...G.children]) if (b.geometry === ball) { by.set(b.material, [...(by.get(b.material) || []), b]); G.remove(b); }
    for (const [mt, list] of by) { const im = new T.InstancedMesh(ball, mt, list.length); list.forEach((b, i) => { b.updateMatrix(); im.setMatrixAt(i, b.matrix); }); im.castShadow = true; im.frustumCulled = false; G.add(im); }
  }
  grp.add(nath, tikka); return { grp, nath, tikka, ink };
}
const H0 = 10;
export function flowerGeo() {                                                // one genda: seven rings of ruffled petals
  const P = [], C = [], I = [], col = new T.Color(), v = new T.Vector3(), m = new T.Matrix4(), e = new T.Euler(); let n = 0;
  for (let l = 0; l < 7; l++) { const cnt = 15 - l * 1.6 | 0, tilt = .12 + l * .2, r = 1 - l * .125;
    for (let i = 0; i < cnt; i++) { e.set(0, 0, (i + (l % 2) * .5) / cnt * Math.PI * 2 + rnd() * .2); m.makeRotationFromEuler(e);
      for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { const f = y / 2, s = (x / 2 - .5) * (.2 + f * .42) * r, d = r * (.12 + f * .88), ru = f * (x % 2 ? .09 : -.09); v.set(s, d * Math.cos(tilt) , d * Math.sin(tilt) + l * .05 + ru - f * f * .14); v.applyMatrix4(m); P.push(v.x, v.y, v.z); col.setScalar(.42 + f * .5 + rnd() * .1); C.push(col.r, col.g * (.8 + f * .2), col.b); }
      for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { const a = n + y * 3 + x; I.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } n += 9; } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}

export function makeRoom(scene, W, H, names) {
  const a = W * .42, spring = H * .2, top = H * .43, bottom = -H * .7, depth = .75, all = new T.Group(); scene.add(all);
  const s = new T.Shape(); s.moveTo(-W, -H); s.lineTo(W, -H); s.lineTo(W, H); s.lineTo(-W, H); s.lineTo(-W, -H); const hole = new T.Path(); archPath(hole, a, bottom, spring, top); s.holes.push(hole);
  const wall = new T.Mesh(new T.ExtrudeGeometry(s, { depth: depth, bevelEnabled: true, bevelThickness: .07, bevelSize: .06, bevelSegments: 3, curveSegments: 10 }), [new T.MeshStandardMaterial({ map: wallArt(W, H), roughness: .9 }), new T.MeshStandardMaterial({ color: '#f7d9c0', roughness: .85 })]);
  wall.position.z = -depth; wall.castShadow = wall.receiveShadow = true; all.add(wall);
  const rim = new T.Shape(), inner = new T.Path(); archPath(rim, a + .17, bottom, spring, top + .24); archPath(inner, a + .1, bottom, spring, top + .14); rim.holes.push(inner);
  const gold = new T.MeshStandardMaterial({ color: '#d99a2b', metalness: .9, roughness: .32 });
  const line = new T.Mesh(new T.ExtrudeGeometry(rim, { depth: .03, bevelEnabled: true, bevelThickness: .02, bevelSize: .015, bevelSegments: 2, curveSegments: 10 }), gold); line.position.z = .07; line.castShadow = true; all.add(line);
  const back = new T.Mesh(new T.PlaneGeometry(a * 2 + .7, H * 1.15), new T.MeshStandardMaterial({ color: '#ffe3bd', roughness: .85 })); back.position.z = -depth; back.receiveShadow = true; all.add(back);

  const J = jewels(W * .295, H * .335, names); all.add(J.grp); let sway = 0, wt = -1; const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };

  const spots = [], tint = ['#f07800', '#ffab00', '#e86400', '#f9b000'];
  for (const q of [-1, 1]) for (let i = 0; i < 17; i++) spots.push({ x: q * (W / 2 - .26), y: H / 2 - .1 - i * .37, z: .25, r: .23, c: tint[(i / 3 | 0) % 2 ? 1 : 0], hang: i });
  for (let i = 0; i < 58; i++) { const u = rnd(), side = Math.pow(Math.abs(u * 2 - 1), 1.1); spots.push({ x: (u - .5) * (W + .5), y: -H / 2 - .1 + rnd() * (.35 + side * 1.25), z: .15 + rnd() * .5, r: .3 + rnd() * .13, c: tint[rnd() * 4 | 0], hang: -1 }); }
  const im = new T.InstancedMesh(flowerGeo(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: T.DoubleSide, envMapIntensity: .12, emissive: '#7a3a00', emissiveIntensity: .45 }), spots.length); im.receiveShadow = true; im.frustumCulled = false;
  const m = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), S = new T.Vector3(), C = new T.Color();
  spots.forEach((f, i) => { f.e = [(rnd() - .5) * 1.1 - .1, (rnd() - .5) * 1.1, rnd() * 6]; im.setColorAt(i, C.set(f.c)); }); all.add(im);

  const n = 44, pg = new T.PlaneGeometry(.2, .28, 2, 3), pp = pg.attributes.position; for (let i = 0; i < pp.count; i++) { const f = pp.getY(i) / .28 + .5; pp.setX(i, pp.getX(i) * (.35 + .75 * Math.sin(Math.PI * Math.min(1, f * .72 + .12)))); pp.setZ(i, pp.getX(i) ** 2 * 5 + pp.getY(i) ** 2 * 1.6); }
  pg.computeVertexNormals(); const fall = new T.InstancedMesh(pg, new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: .7, emissive: '#5a1c00', emissiveIntensity: .3 }), n); fall.castShadow = true; fall.frustumCulled = false; fall.visible = false;
  const drops = Array.from({ length: n }, (_, i) => { fall.setColorAt(i, C.set(i % 5 ? tint[i % 4] : '#c2142c')); return { x: (i % 2 ? 1 : -1) * W * (.31 + rnd() * .19), y: 0, z: .5 + rnd() * 1.4, v: 1.5 + rnd() * 1.3, p: rnd() * 6, r: rnd() * 6, d: rnd() * 3.2 }; }); all.add(fall);
  let ft = -1;
  return {
    swing() { sway = 1; },
    write(on) { wt = on ? 0 : -1; if (!on) J.ink.forEach(m => m.userData.write(0)); },
    warm(on) { fall.visible = on; J.ink.forEach(m => m.userData.write(on ? 1 : 0)); },
    petals(on, y = 0) { fall.position.y = y; ft = on ? 0 : -1; fall.visible = on; },
    update(t, dt) {
      if (wt >= 0 && wt < 3) { wt += dt; [[.25, .85], [1.05, .4], [1.4, .85]].forEach(([a, l], i) => J.ink[i].userData.write(ease((wt - a) / l))); }
      sway *= Math.exp(-dt * .75); J.tikka.rotation.z = Math.sin(t * 3.4) * (.012 + sway * .13); J.nath.rotation.y = Math.sin(t * 2.2) * (.035 + sway * .16);
      spots.forEach((f, i) => { if (f.hang < 0 && f.set) return; f.set = 1; const w = f.hang < 0 ? 0 : Math.sin(t * 1.1 + (f.x > 0 ? 1 : 0)) * .0035 * f.hang * f.hang * .5; V.set(f.x + w, f.y, f.z); E.set(...f.e); Q.setFromEuler(E); S.setScalar(f.r); im.setMatrixAt(i, m.compose(V, Q, S)); }); im.instanceMatrix.needsUpdate = true;
      if (ft >= 0) { ft += dt; drops.forEach((d, i) => { const k = Math.max(0, ft - d.d), y = H / 2 + .6 - k * d.v; V.set(d.x + Math.sin(k * 1.6 + d.p) * .4, y, d.z); E.set(k * 2 + d.r, k * 1.3 + d.p, d.r); Q.setFromEuler(E); S.setScalar(y < -H / 2 - 1 || k <= 0 ? 0 : 1); fall.setMatrixAt(i, m.compose(V, Q, S)); }); fall.instanceMatrix.needsUpdate = true; if (ft > 11) this.petals(false); }
    },
    free() { scene.remove(all); all.traverse(o => { if (!o.isMesh) return; o.geometry.dispose(); for (const M of [].concat(o.material)) { M.map?.dispose(); M.dispose(); } o.dispose?.(); }); }
  };
}
