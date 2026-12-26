// Further down the same wall: a brass thali with haldi over the date, then a dhol that gives out the functions.
import * as T from 'three';
import { flowerGeo, wallArt, TINT } from './room.js';
import { parts, clock } from './when.js';
let seed = 21; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const smooth = e => e <= 0 ? 0 : e >= 1 ? 1 : e * e * (3 - 2 * e);
const paper = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.textAlign = 'center'; f(g); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
const fit = (g, s, size, max, x, y, col, font = '"Rozha One"') => { g.font = `${size}px ${font}`; const m = g.measureText(s).width; if (m > max) g.font = `${size * max / m}px ${font}`; g.fillStyle = col; g.fillText(s, x, y); };

function backdrop(W, H) {                                            // wall, side strings and a heap of genda
  const g = new T.Group(), map = wallArt(W, H); map.repeat.set(1.3, 2); map.offset.set(-.15, .5); const wall = new T.Mesh(new T.PlaneGeometry(W * 1.3, H * 2), new T.MeshStandardMaterial({ map, roughness: .9 })); wall.receiveShadow = true; g.add(wall);
  const spots = []; for (const q of [-1, 1]) for (let i = 0; i < 29; i++) spots.push([q * (W / 2 - .2), H - .2 - i * .37 - 3.6, .22, .22, TINT[(i / 3 | 0) % 2]]);
  for (let i = 0; i < 46; i++) { const u = rnd(), side = Math.abs(u * 2 - 1); spots.push([(u - .5) * (W + .5), -H / 2 - .15 + rnd() * (.25 + side * 1), .15 + rnd() * .5, .3 + rnd() * .13, TINT[rnd() * 4 | 0]]); }
  const im = new T.InstancedMesh(flowerGeo(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: T.DoubleSide, envMapIntensity: .12, emissive: '#7a3a00', emissiveIntensity: .45 }), spots.length), m = new T.Matrix4(), Q = new T.Quaternion(), V = new T.Vector3(), S = new T.Vector3(), C = new T.Color();
  spots.forEach(([x, y, z, r, c], i) => { Q.setFromEuler(new T.Euler((rnd() - .5) * 1.1, (rnd() - .5) * 1.1, rnd() * 6)); im.setMatrixAt(i, m.compose(V.set(x, y, z), Q, S.setScalar(r))); im.setColorAt(i, C.set(c)); }); im.receiveShadow = true; im.frustumCulled = false; g.add(im); return g;
}

/* ---------------- haldi ---------------- */
function leafGeo(L, B) {                                             // a banana leaf, folded a little along the middle
  const g = new T.PlaneGeometry(1, 1, 14, 40), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) * 2, v = p.getY(i) + .5, w = Math.pow(Math.max(0, Math.sin(Math.PI * v)), .62) * (1 - v * .25); p.setXYZ(i, u * B * w, (v - .5) * L, .1 + Math.abs(u) * .16 + Math.sin(v * 26 + u * 3) * .025 * Math.abs(u)); } g.computeVertexNormals(); return g;
}
function makeHaldi(W, H, o) {
  const grp = backdrop(W, H), R = Math.min(W * .43, 2.5), P = R * .86, w = o.fn.find(f => f.name === 'Shaadi'), d = parts(w.day), cy = .15;
  const leafMap = paper(256, 512, g => { const l = g.createLinearGradient(0, 0, 256, 0); l.addColorStop(0, '#2c7a35'); l.addColorStop(.5, '#4f9f3c'); l.addColorStop(1, '#256b30'); g.fillStyle = l; g.fillRect(0, 0, 256, 512); g.strokeStyle = 'rgba(190,225,120,.45)'; g.lineWidth = 1.5; for (let y = -60; y < 560; y += 9) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(128, y + 40); g.quadraticCurveTo(128 + s * 60, y + 20, 128 + s * 130, y - 12); g.stroke(); } g.fillStyle = '#c4dd84'; g.fillRect(123, 0, 10, 512); });
  const lm = new T.MeshStandardMaterial({ map: leafMap, roughness: .5, side: T.DoubleSide, envMapIntensity: .6 }); for (const [r, x, y] of [[.5, .15, .2], [-.55, -.1, .1]]) { const l = new T.Mesh(leafGeo(H * .8, W * .23), lm); l.rotation.z = r; l.position.set(x, cy + y, r > 0 ? .02 : .1); l.castShadow = l.receiveShadow = true; grp.add(l); }
  const plate = new T.Group(); plate.position.set(0, cy, .62); grp.add(plate);
  const brass = new T.MeshStandardMaterial({ color: '#f0b440', metalness: .5, roughness: .3, envMapIntensity: 1.2, emissive: '#6b3d00', emissiveIntensity: .35, side: T.DoubleSide }), prof = [[0, 0], [.86, 0], [.885, .012], [.9, .05], [.915, .1], [.935, .118], [.985, .125], [1, .115], [1, .095], [.94, .085], [.9, -.03], [0, -.04]].map(([a, b]) => new T.Vector2(a * R, b * R));
  const pan = new T.Mesh(new T.LatheGeometry(prof, 72), brass); pan.rotation.x = Math.PI / 2; pan.castShadow = pan.receiveShadow = true; plate.add(pan);
  const beads = new T.InstancedMesh(new T.SphereGeometry(R * .02, 10, 8), brass, 60), m = new T.Matrix4(); for (let i = 0; i < 60; i++) beads.setMatrixAt(i, m.makeTranslation(Math.cos(i / 60 * 6.2832) * R * .96, Math.sin(i / 60 * 6.2832) * R * .96, R * .125)); beads.castShadow = true; plate.add(beads);
  const face = new T.Mesh(new T.CircleGeometry(P, 72), new T.MeshStandardMaterial({ map: paper(1024, 1024, g => { const l = g.createRadialGradient(420, 380, 40, 512, 512, 600); l.addColorStop(0, '#fff3cf'); l.addColorStop(1, '#f0c873'); g.fillStyle = l; g.fillRect(0, 0, 1024, 1024); g.strokeStyle = '#a8701a'; g.lineWidth = 5; g.beginPath(); g.arc(512, 512, 455, 0, 7); g.stroke(); fit(g, d.week, 92, 520, 512, 262, '#7a4c08'); fit(g, String(d.k), 480, 700, 512, 640, '#8d0c1d'); fit(g, `${d.mon} ${d.y}`, 118, 700, 512, 806, '#8d0c1d'); }), roughness: .5, metalness: .15 })); face.position.z = .008; face.receiveShadow = true; plate.add(face);

  // the paste: a grid of heights. The finger pushes it down and to the sides, bare spots show the date
  const N = 116, h = new Float32Array(N * N), geo = new T.PlaneGeometry(P * 2, P * 2, N - 1, N - 1), pos = geo.attributes.position.array, nrm = geo.attributes.normal.array, col = new Float32Array(N * N * 4), cell = P * 2 / (N - 1); geo.setAttribute('color', new T.BufferAttribute(col, 4)); for (const a of ['position', 'normal', 'color']) geo.attributes[a].setUsage(T.DynamicDrawUsage);
  const start = new Float32Array(N * N), inside = [], writing = []; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, x = pos[k * 3], y = pos[k * 3 + 1], r = Math.hypot(x, y) / P, a = Math.atan2(y, x), swirl = Math.sin(r * 21 - a * 2 + Math.sin(a * 3) * .6) * .5 + Math.sin(r * 9 + a * 3) * .3, edge = smooth((.975 + Math.sin(a * 7) * .012 + Math.sin(a * 13 + 1) * .009 - r) / .09); start[k] = Math.max(0, edge * (.15 + swirl * .034 + Math.sin(x * 9 + y * 4) * .008 + (rnd() - .5) * .006)); if (r < .66) inside.push(k); if (r < .89 + Math.sin(a * 5) * .015) writing.push(k); }
  const c0 = new T.Color('#c98a00'), c1 = new T.Color('#f2b705'); let dirty = true, melt = -1;
  const paint = () => { for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, v = h[k], dx = h[k + (i < N - 1 ? 1 : 0)] - h[k - (i ? 1 : 0)], dy = h[k - (j ? N : 0)] - h[k + (j < N - 1 ? N : 0)], nx = -dx / cell / 2, ny = -dy / cell / 2, l = 1 / Math.sqrt(nx * nx + ny * ny + 1), q = Math.min(1, v / .19), n = k * 4; pos[k * 3 + 2] = v; nrm[k * 3] = nx * l; nrm[k * 3 + 1] = ny * l; nrm[k * 3 + 2] = l; col[n] = c0.r + (c1.r - c0.r) * q; col[n + 1] = c0.g + (c1.g - c0.g) * q; col[n + 2] = c0.b + (c1.b - c0.b) * q; col[n + 3] = Math.min(1, v / .035); } for (const a of ['position', 'normal', 'color']) geo.attributes[a].needsUpdate = true; dirty = false; };
  const grain = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), im = g.createImageData(128, 128); for (let i = 0; i < 16384; i++) { const v = 110 + Math.random() * 90; im.data.set([v, v, v, 255], i * 4); } g.putImageData(im, 0, 0); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(5, 5); return t; })();
  const paste = new T.Mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, transparent: true, roughness: .5, bumpMap: grain, bumpScale: .9, envMapIntensity: .7 })); paste.position.z = .02; paste.receiveShadow = true; paste.frustumCulled = false; plate.add(paste);
  let lx = 0, ly = 0, down = false; const v3 = new T.Vector3();
  const rub = (x, y) => {                                            // one step of the finger, in plate units
    const r = R * .2, r2 = r * 1.5, i0 = Math.max(0, (x - r2 + P) / cell | 0), i1 = Math.min(N - 1, (x + r2 + P) / cell + 1 | 0), j0 = Math.max(0, (P - y - r2) / cell | 0), j1 = Math.min(N - 1, (P - y + r2) / cell + 1 | 0); let took = 0, all = 0; const ring = [];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const k = j * N + i, D = Math.hypot(pos[k * 3] - x, pos[k * 3 + 1] - y); if (D < r) { const cut = h[k] * .42 * (1 - (D / r) ** 4); h[k] -= cut; took += cut; if (h[k] < .012) h[k] = 0; } else if (D < r2 && h[k] > .02) { const q = Math.sin(Math.PI * (D - r) / (r2 - r)); ring.push(k, q); all += q; } }
    for (let n = 0; n < ring.length; n += 2) h[ring[n]] = Math.min(.25, h[ring[n]] + took * ring[n + 1] / all * .45);
    for (let j = Math.max(1, j0); j <= Math.min(N - 2, j1); j++) for (let i = Math.max(1, i0); i <= Math.min(N - 2, i1); i++) { const k = j * N + i; if (h[k]) h[k] += ((h[k - 1] + h[k + 1] + h[k - N] + h[k + N]) / 4 - h[k]) * .16; } dirty = true;     // soft, like paste
  };
  const reset = () => { h.set(start); melt = -1; down = false; paint(); }; reset();
  return {
    grp, get done() { return melt >= 0; }, reset, clean() { if (melt < 0) melt = 0; },
    down(p) { v3.copy(p); plate.worldToLocal(v3); lx = v3.x; ly = v3.y; if (Math.hypot(lx, ly) > R) return false; down = true; rub(lx, ly); return true; }, up() { down = false; }, get held() { return down; },
    move(p) { if (!down) return 0; v3.copy(p); plate.worldToLocal(v3); const L = Math.hypot(v3.x - lx, v3.y - ly), n = Math.min(24, Math.ceil(L / (R * .07))); for (let i = 1; i <= n; i++) rub(lx + (v3.x - lx) * i / n, ly + (v3.y - ly) * i / n); lx = v3.x; ly = v3.y; return L; },
    update(t, dt) {
      if (dirty && melt < 0) { let bare = 0; for (const k of inside) if (h[k] < .02) bare++; if (bare / inside.length > .6) { melt = 0; } }
      if (melt >= 0 && melt < 1.6) { melt += dt; const e = Math.exp(-dt * 5); for (const k of writing) { h[k] *= e; if (h[k] < .01) h[k] = 0; } dirty = true; }
      if (dirty) paint(); plate.rotation.set(-.1 + Math.sin(t * .8) * .02, Math.sin(t * .6) * .035, 0);
    }
  };
}

/* ---------------- dhol ---------------- */
function makeDhol(W, H, o) {
  const grp = backdrop(W, H), L = Math.min(W * .74, 4.1), rE = L * .215, rM = L * .29, cy = -2.35, body = new T.Group(), hub = new T.Group(); hub.position.set(0, cy, 1.5); hub.rotation.set(.22, -.5, 0); hub.add(body); grp.add(hub);
  const rad = u => rE + (rM - rE) * Math.cos(u * Math.PI / 2) ** .8, gold = new T.MeshStandardMaterial({ color: '#f0b440', metalness: .5, roughness: .3, envMapIntensity: 1.2, emissive: '#6b3d00', emissiveIntensity: .35 });
  const skin = paper(1024, 512, g => { g.fillStyle = '#8f1222'; g.fillRect(0, 0, 1024, 512); const fl = (x, y, s) => { g.save(); g.translate(x, y); g.fillStyle = '#f0b64a'; for (let i = 0; i < 10; i++) { g.rotate(Math.PI / 5); g.beginPath(); g.ellipse(0, -s * .62, s * .17, s * .36, 0, 0, 7); g.fill(); } g.fillStyle = '#fff0d9'; g.beginPath(); g.arc(0, 0, s * .22, 0, 7); g.fill(); g.restore(); }; for (let i = 0; i < 10; i++) { fl(51 + i * 102.4, 256, 46); fl(i * 102.4, 150, 22); fl(i * 102.4, 362, 22); } g.fillStyle = '#0f6b4c'; g.fillRect(0, 52, 1024, 34); g.fillRect(0, 426, 1024, 34); g.fillStyle = '#f0b64a'; for (const y of [44, 88, 418, 462]) g.fillRect(0, y, 1024, 6); });
  const barrel = new T.Mesh(new T.LatheGeometry(Array.from({ length: 25 }, (_, i) => { const u = i / 12 - 1; return new T.Vector2(rad(u), u * L / 2); }), 56), new T.MeshStandardMaterial({ map: skin, roughness: .38, envMapIntensity: .9 })); barrel.castShadow = barrel.receiveShadow = true; body.add(barrel);
  const pts = [], K = 13; for (let i = 0; i < K; i++) for (const [q, s] of [[0, -1], [.5, 1]]) { const a0 = (i + q) / K * 6.2832, a1 = (i + q + .5) / K * 6.2832; for (let k = 0; k < 5; k++) { const f = k / 5, u = s * (.96 - 1.92 * f), a = a0 + (a1 - a0) * f, r = rad(u) + .045; pts.push(new T.Vector3(Math.cos(a) * r, u * L / 2, Math.sin(a) * r)); } }
  const rope = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts, true, 'centripetal'), 520, .03, 6, true), new T.MeshStandardMaterial({ color: '#fff0d2', roughness: .85 })); rope.castShadow = true; body.add(rope);
  const heads = []; for (const s of [-1, 1]) {
    const hoop = new T.Mesh(new T.TorusGeometry(rE + .035, .075, 12, 56), gold); hoop.rotation.x = Math.PI / 2; hoop.position.y = s * L / 2 * .985; hoop.castShadow = true; body.add(hoop);
    const hd = new T.Mesh(new T.CircleGeometry(rE, 48), new T.MeshStandardMaterial({ map: paper(256, 256, g => { const l = g.createRadialGradient(128, 128, 10, 128, 128, 128); l.addColorStop(0, '#f7e3bd'); l.addColorStop(1, '#dcb880'); g.fillStyle = l; g.fillRect(0, 0, 256, 256); g.fillStyle = '#3a2016'; g.beginPath(); g.arc(128, 128, 46, 0, 7); g.fill(); g.strokeStyle = '#b98f55'; g.lineWidth = 3; g.beginPath(); g.arc(128, 128, 96, 0, 7); g.stroke(); }), roughness: .6 })); hd.rotation.x = -s * Math.PI / 2; hd.position.y = s * (L / 2 + .015); body.add(hd); heads.push(hd);
  }
  body.rotation.z = -Math.PI / 2;
  const tass = new T.Group(); hub.add(tass); for (const x of [-.36, 0, .36]) { const g = new T.Group(); g.position.set(x * L, -rad(x * 2) + .02, .1); const b = new T.Mesh(new T.SphereGeometry(.09, 14, 10), gold), c = new T.Mesh(new T.ConeGeometry(.12, .46, 16, 1, true), new T.MeshStandardMaterial({ color: '#f0a500', roughness: .8, side: T.DoubleSide })); b.position.y = -.05; c.position.y = -.33; b.castShadow = c.castShadow = true; g.add(b, c); tass.add(g); }

  // one ivory plate for each function, it flies out of the dhol to its place on the wall
  const n = o.fn.length, pw = W * .74, ph = n > 4 ? .8 : .92, gap = ph + (n > 4 ? .1 : .16), y0 = 1.95 + (n - 1) * gap / 2 - (n < 3 ? .1 : 0);
  const cards = o.fn.map((f, i) => {
    const d = parts(f.day), k = 1000 / pw, ch = Math.round(ph * k), s = new T.Shape(), r = .16, x = pw / 2, y = ph / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x - r, -y + r, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x - r, y - r, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x + r, y - r, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x + r, -y + r, -x + r, -y);
    const g = new T.Group(), slab = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelThickness: .03, bevelSize: .035, bevelSegments: 2 }), gold), face = new T.Mesh(new T.PlaneGeometry(pw - .1, ph - .02), new T.MeshStandardMaterial({ transparent: true, roughness: .7, map: paper(1000, ch, c => { const q = r * k; c.fillStyle = '#fff3de'; c.beginPath(); c.moveTo(q, 4); c.lineTo(1000 - q, 4); c.quadraticCurveTo(1000 - q, q, 996, q); c.lineTo(996, ch - q); c.quadraticCurveTo(1000 - q, ch - q, 1000 - q, ch - 4); c.lineTo(q, ch - 4); c.quadraticCurveTo(q, ch - q, 4, ch - q); c.lineTo(4, q); c.quadraticCurveTo(q, q, q, 4); c.fill(); c.textAlign = 'left'; fit(c, f.name, 108, 400, 74, ch / 2 + 40, '#8d0c1d'); c.textAlign = 'right'; const time = clock(f.time); fit(c, `${d.k} ${d.mon}`, 72, 370, 930, ch / 2 + (time ? -4 : 26), '#8d0c1d'); if (time) fit(c, time, 54, 400, 930, ch / 2 + 60, '#5f3a10', 'Hind'); }) }));
    face.position.z = .085; slab.castShadow = true; g.add(slab, face); g.visible = false; grp.add(g); return { g, y: y0 - i * gap, e: -1 };
  });
  let out = 0, kick = 0, kv = 0, tilt = 0, side = 1;
  return {
    grp, get done() { return out >= n; }, get left() { return n - out; }, warm(on) { for (const c of cards) { c.g.visible = on; c.g.position.set(0, c.y, .3); } }, reset() { out = 0; kick = kv = 0; for (const c of cards) { c.e = -1; c.g.visible = false; } },
    near(p) { return Math.hypot(p.x / (L * .62), (p.y - grp.position.y - cy) / (rM * 1.7)) < 1; },
    hit(p) { side = p && p.x < 0 ? -1 : 1; kv = -5.2; tilt = side; const first = out < n; if (first) { const c = cards[out++]; c.e = 0; c.g.visible = true; } return first; },
    update(t, dt) {
      const s = Math.min(dt, .034); kv += (-kick * 260 - kv * 11) * s; kick += kv * s; tilt *= Math.exp(-dt * 6); hub.scale.set(1 - kick * .22, 1 + kick * .55, 1 - kick * .2); hub.position.y = cy + kick * .35; hub.rotation.z = Math.sin(t * .9) * .015 + tilt * Math.sin(t * 30) * .03; heads.forEach(q => q.scale.setScalar(1 + kick * .3)); tass.children.forEach((c, i) => { c.rotation.z = Math.sin(t * 2 + i) * .06 + kick * (i - 1 || .6) * 2; });
      for (const c of cards) if (c.e >= 0) { c.e += dt; const u = Math.min(1, c.e / .75), e = 1 - (1 - u) ** 3, b = 1 + Math.sin(u * Math.PI) * .12; c.g.position.set(Math.sin(u * Math.PI) * .15 * side, cy + (c.y - cy) * e + Math.sin(u * Math.PI) * .7, .3 + (1 - e) * 1 + Math.sin(u * Math.PI) * 1.5); c.g.scale.setScalar(Math.max(.05, e) * b); c.g.rotation.set((1 - e) * 1.4, 0, (1 - e) * .5 * side + Math.sin(t * 1.2 + c.y) * .006); }
    }
  };
}

export function makeStations(scene, W, H, o) {
  seed = 21; const haldi = makeHaldi(W, H, o), dhol = makeDhol(W, H, o); haldi.grp.position.y = -H * 2; dhol.grp.position.y = -H * 4; scene.add(haldi.grp, dhol.grp);
  return { haldi, dhol, free() { for (const g of [haldi.grp, dhol.grp]) { scene.remove(g); g.traverse(q => { if (!q.isMesh) return; q.geometry.dispose(); for (const M of [].concat(q.material)) { M.map?.dispose(); M.bumpMap?.dispose(); M.dispose(); } q.dispose?.(); }); } } };
}
