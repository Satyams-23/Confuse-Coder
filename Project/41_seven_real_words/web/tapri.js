// One chai tapri in the rain. Same models, same camera. Each word switches on ONE thing.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export const WORDS = ['textures', 'normal map', 'roughness', 'golden hour', 'soft shadows', 'fog', 'bloom'];
const [TEXTURES, NORMAL, ROUGH, GOLDEN, SHADOWS, FOG, BLOOM] = [1, 2, 3, 4, 5, 6, 7];

// ---------- small helpers ----------
function rng(seed) { return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
const N = 512;
function noise(seed, cells) { // tileable value noise, 0..1
  const r = rng(seed), g = Array.from({ length: cells * cells }, r);
  return (u, v) => {
    const x = u * cells, y = v * cells, x0 = Math.floor(x), y0 = Math.floor(y);
    const s = (t) => t * t * (3 - 2 * t), fx = s(x - x0), fy = s(y - y0);
    const at = (i, j) => g[(((j % cells) + cells) % cells) * cells + (((i % cells) + cells) % cells)];
    return (at(x0, y0) * (1 - fx) + at(x0 + 1, y0) * fx) * (1 - fy) + (at(x0, y0 + 1) * (1 - fx) + at(x0 + 1, y0 + 1) * fx) * fy;
  };
}
function fbm(seed, cells, oct = 5) {
  const n = Array.from({ length: oct }, (_, i) => noise(seed + i * 77, cells * 2 ** i));
  return (u, v) => { let a = 0.5, s = 0, w = 0; for (const f of n) { s += f(u, v) * a; w += a; a *= 0.5; } return s / w; };
}
const mix = (a, b, t) => a + (b - a) * t;
const sat = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

// fn(u,v) -> { c:[r,g,b] 0..255, h:height 0..1, r:roughness 0..1 }
function surface(fn, bump) {
  const col = new Uint8Array(N * N * 4), nor = new Uint8Array(N * N * 4), rou = new Uint8Array(N * N * 4), H = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x, s = fn(x / N, y / N);
    col.set([s.c[0], s.c[1], s.c[2], 255], i * 4); H[i] = s.h;
    const r = sat(s.r) * 255; rou.set([r, r, r, 255], i * 4);
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const a = (i, j) => H[((j + N) % N) * N + ((i + N) % N)];
    const dx = (a(x - 1, y) - a(x + 1, y)) * bump, dy = (a(x, y - 1) - a(x, y + 1)) * bump, l = Math.hypot(dx, dy, 1);
    nor.set([(dx / l * 0.5 + 0.5) * 255, (dy / l * 0.5 + 0.5) * 255, (1 / l * 0.5 + 0.5) * 255, 255], (y * N + x) * 4);
  }
  const tex = (d, srgb) => {
    const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
  };
  return { map: tex(col, true), normalMap: tex(nor), roughnessMap: tex(rou) };
}

function makeSurfaces() {
  const f1 = fbm(11, 4), f2 = fbm(23, 8), f3 = fbm(37, 3), fine = fbm(51, 48, 3), streak = noise(71, 64);
  const brickTone = rng(5), tones = Array.from({ length: 256 }, brickTone);
  return {
    wall: surface((u, v) => { // old plaster, broken away to show brick
      const rows = 10, cols = 5, ry = v * rows, row = Math.floor(ry), rx = u * cols + (row % 2) * 0.5, c = Math.floor(rx);
      const ex = Math.min(rx - c, 1 - rx + c) * 2.1, ey = Math.min(ry - row, 1 - ry + row);
      const br = smooth(0.05, 0.14, Math.min(ex, ey) + (f2(u, v) - 0.5) * 0.08), tone = tones[(row * 7 + (((c % cols) + cols) % cols) * 13) % 256];
      const hole = smooth(0.56, 0.58, f3(u, v) + (f2(u, v) - 0.5) * 0.3);
      const crack = 1 - smooth(0.0, 0.012, Math.abs(f1(u, v) - 0.47));
      const brick = mix3([98, 84, 74], mix3([128, 52, 34], [172, 84, 54], tone), br).map((x) => x * mix(0.72, 1.12, fine(u, v)));
      const pl = mix3([64, 120, 122], [116, 164, 156], f2(u, v)).map((x) => x * mix(0.72, 1.1, f1(u, v)) * (1 - crack * 0.12));
      return { c: mix3(pl, brick, hole), h: mix(0.85 - crack * 0.42 + f2(u, v) * 0.12 + fine(u, v) * 0.05, br * 0.42 + fine(u, v) * 0.1, hole), r: mix(0.82, 0.95, hole) };
    }, 9),
    wood: surface((u, v) => {
      const planks = 4, p = Math.floor(v * planks), e = Math.min(v * planks - p, 1 - v * planks + p);
      const warp = f1(u, v) * 0.06, g = streak((u * 0.06 + p * 0.31) % 1, (v + warp) % 1) * 0.6 + fine((u * 0.2) % 1, v) * 0.4;
      const gap = smooth(0.0, 0.035, e), worn = smooth(0.5, 0.75, f2(u, v));
      const c = mix3(mix3([58, 34, 19], [146, 94, 52], g), [160, 128, 96], worn * 0.4).map((x) => x * mix(0.16, 1, gap) * (0.86 + tones[p + 9] * 0.28));
      return { c, h: gap * 0.7 + g * 0.3, r: 0.62 + g * 0.3 };
    }, 5),
    ground: surface((u, v) => { // wet road, puddles are almost mirror smooth
      const n = f3(u, v), wet = 1 - smooth(0.40, 0.53, n), grit = fine(u, v);
      const c = mix3([92, 84, 76], [128, 118, 106], f2(u, v)).map((x) => x * mix(0.6, 1.15, grit) * mix(1, 0.42, wet));
      return { c, h: mix(0.5 + grit * 0.5, 0.45, wet), r: mix(0.72 + grit * 0.2, 0.05, wet) };
    }, 4),
    tin: surface((u, v) => {
      const rust = smooth(0.46, 0.64, f2(u, v) + (streak(u, (v * 0.05) % 1) - 0.5) * 0.2);
      return { c: mix3([134, 144, 150], mix3([92, 44, 22], [164, 86, 38], fine(u, v)), rust), h: 0.5 + rust * fine(u, v) * 0.4, r: mix(0.34, 0.92, rust) };
    }, 3),
    steel: surface((u, v) => {
      const b = streak((u * 0.05) % 1, v), d = smooth(0.55, 0.8, f1(u, v));
      const c = mix3([196, 198, 200], [120, 108, 94], d * 0.55); return { c, h: 0.5 + b * 0.12 + f3(u, v) * 0.5, r: 0.16 + b * 0.08 + d * 0.3 };
    }, 2),
    cloth: surface((u, v) => {
      const w = Math.sin(u * Math.PI * 128) * Math.sin(v * Math.PI * 128) * 0.5 + 0.5, stripe = Math.floor(u * 8) % 2;
      return { c: mix3([150, 34, 30], [206, 178, 134], stripe).map((x) => x * mix(0.72, 1.05, w) * mix(0.75, 1.1, f2(u, v))), h: w, r: 0.95 };
    }, 2),
  };
}

function skyTexture(golden) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
  const l = g.createLinearGradient(0, 0, 0, 512);
  (golden ? [[0, '#36425e'], [0.3, '#6d6b82'], [0.42, '#c98a62'], [0.5, '#ffc47c'], [0.505, '#5a4436'], [1, '#2c2320']]
    : [[0, '#a9bccb'], [0.5, '#dfe6ea'], [0.505, '#a8a8a6'], [1, '#8f8f8d']]).forEach(([s, k]) => l.addColorStop(s, k));
  g.fillStyle = l; g.fillRect(0, 0, 1024, 512);
  if (golden) {
    const f = fbm(91, 4), d = g.getImageData(0, 0, 1024, 256);
    for (let y = 0; y < 256; y++) for (let x = 0; x < 1024; x++) {
      const k = smooth(0.48, 0.72, f(x / 1024, y / 160)) * 0.55, i = (y * 1024 + x) * 4, low = y / 256;
      const t = [mix(74, 255, low * low), mix(74, 176, low * low), mix(92, 118, low * low)];
      for (let q = 0; q < 3; q++) d.data[i + q] = mix(d.data[i + q], t[q], k);
    }
    g.putImageData(d, 0, 0);
  }
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function textTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const softDot = (stops) => textTexture(128, 128, (g) => {
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); stops.forEach(([s, c]) => r.addColorStop(s, c)); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
});

export function createTapri(canvas, { width, height, pixelRatio = 1 }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(pixelRatio); renderer.setSize(width, height, false);
  canvas.style.width = '100%'; canvas.style.height = '100%';
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(47, width / height, 0.1, 200);
  const S = makeSurfaces(), R = rng(42), rr = (a, b) => a + (b - a) * R();

  // ---------- materials: `plastic` is the look before the words, the rest is the real look ----------
  const mats = [];
  function mat(o) {
    const m = new THREE.MeshPhysicalMaterial({ color: o.plastic }); if (o.side) m.side = o.side;
    m.userData = { rough: 1, metal: 0, nScale: 1, ...o }; mats.push(m); return m;
  }
  const M = {
    wall: mat({ plastic: '#5fb7b3', s: S.wall, nScale: 2 }),
    wood: mat({ plastic: '#a8683a', s: S.wood, nScale: 1.8 }),
    ground: mat({ plastic: '#9b9b98', s: S.ground, nScale: 1 }),
    tin: mat({ plastic: '#8fa3ad', s: S.tin, metal: 0.75, side: THREE.DoubleSide }),
    steel: mat({ plastic: '#c3c8cc', s: S.steel, metal: 1 }),
    cloth: mat({ plastic: '#d3473c', s: S.cloth, side: THREE.DoubleSide }),
    chai: mat({ plastic: '#b8692e', rough: 0.12 }),
    glass: mat({ plastic: '#dfeef0', rough: 0.04, glass: true }),
    jarlid: mat({ plastic: '#d8342b', rough: 0.45 }),
    biscuit: mat({ plastic: '#d79a4e', rough: 0.9 }),
    toast: mat({ plastic: '#b06a2c', rough: 0.9 }),
    leaf: mat({ plastic: '#4f8a3a', rough: 0.55 }),
    marigold: mat({ plastic: '#f59a1b', rough: 0.85 }),
    black: mat({ plastic: '#33302e', rough: 0.6 }),
    far: mat({ plastic: '#8c97a0', rough: 0.95 }), far2: mat({ plastic: '#a79a8c', rough: 0.95 }),
    packA: mat({ plastic: '#e23a3a', rough: 0.28 }), packB: mat({ plastic: '#2f7fd6', rough: 0.28 }), packC: mat({ plastic: '#f2c230', rough: 0.28 }),
  };
  const add = (geo, m, x = 0, y = 0, z = 0, cast = true, parent = scene) => {
    const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; parent.add(o); return o;
  };
  function boxGeo(w, h, d, tile = 1.4) { // uv follows real size, so grain never stretches
    const g = new THREE.BoxGeometry(w, h, d), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, off = R();
    const wide = Math.max(w, h, d);
    for (let i = 0; i < p.count; i++) {
      const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
      let a, b; if (az >= ax && az >= ay) [a, b] = [p.getX(i), p.getY(i)]; else if (ay >= ax) [a, b] = [p.getX(i), p.getZ(i)]; else [a, b] = [p.getZ(i), p.getY(i)];
      if (h === wide && ay < 0.7) [a, b] = [b, a];
      uv.setXY(i, a / tile + off, b / tile + off);
    }
    return g;
  }
  const box = (w, h, d, m, x, y, z, tile, cast) => add(boxGeo(w, h, d, tile), m, x, y, z, cast);

  // ---------- road ----------
  const roadGeo = new THREE.PlaneGeometry(60, 60); roadGeo.rotateX(-Math.PI / 2);
  { const p = roadGeo.attributes.position, u = roadGeo.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 3.4 + 0.17, p.getZ(i) / 3.4 + 0.36); }
  const road = add(roadGeo, M.ground, 0, 0, 0, false);
  const mirrorRT = new THREE.WebGLRenderTarget(Math.round(width * 0.6), Math.round(height * 0.6), { type: THREE.HalfFloatType, samples: 4 });
  const mirrorCam = new THREE.PerspectiveCamera(), mirrorU = { tMirror: { value: mirrorRT.texture }, uMirrorM: { value: new THREE.Matrix4() }, uMirror: { value: 0 } };
  M.ground.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, mirrorU);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uMirrorM; varying vec4 vMir;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvMir = uMirrorM * modelMatrix * vec4(transformed,1.);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tMirror; uniform float uMirror; varying vec4 vMir;')
      .replace('#include <opaque_fragment>', `
        if (uMirror > 0.) {
          vec2 q = vMir.xy / vMir.w + normal.xz * .012; float rg = roughnessFactor; vec3 acc = vec3(0.);
          for (int i = 0; i < 9; i++) { float k = float(i) - 4.; acc += texture2D(tMirror, q + vec2(k * .0012, k * .006) * (rg * 5. + .15)).rgb; }
          float fr = mix(.12, 1., pow(1. - clamp(dot(normalize(vViewPosition), normal), 0., 1.), 2.6));
          outgoingLight = mix(outgoingLight, acc / 9., uMirror * fr * (1. - smoothstep(.06, .85, rg)));
        }
        outgoingLight = min(outgoingLight, vec3(1.6));
        #include <opaque_fragment>`);
  };

  // ---------- the stall ----------
  box(3.5, 2.75, 0.14, M.wall, -0.35, 1.375, -1.15, 1.9);
  box(0.14, 2.75, 1.5, M.wall, -2.05, 1.375, -0.45, 1.9);
  box(2.75, 0.07, 0.8, M.wood, -0.45, 0.98, 0.32, 1.1);
  for (let i = 0; i < 5; i++) box(2.66, 0.17, 0.045, M.wood, -0.45, 0.13 + i * 0.185, 0.66 + (i % 2) * 0.006, 1.3);
  for (const x of [-1.76, 0.86]) for (const z of [0.0, 0.62]) box(0.075, 0.95, 0.075, M.wood, x, 0.475, z, 1.2);
  for (const [x, z, h] of [[-1.93, 0.86, 2.42], [1.18, 0.86, 2.42], [1.18, -1.0, 2.8]]) box(0.085, h, 0.085, M.wood, x, h / 2, z, 1.3);
  box(3.25, 0.075, 0.075, M.wood, -0.37, 2.4, 0.86, 1.3);
  { // corrugated tin roof
    const g = new THREE.PlaneGeometry(3.75, 2.5, 220, 6), p = g.attributes.position, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { p.setZ(i, Math.sin(p.getX(i) * 42) * 0.022); u.setXY(i, p.getX(i) / 1.6, p.getY(i) / 1.6); }
    g.computeVertexNormals(); const o = add(g, M.tin, -0.37, 2.62, 0.05); o.rotation.x = -Math.PI / 2 + 0.2;
  }
  box(2.5, 0.045, 0.26, M.wood, -0.55, 1.78, -0.94, 1.1); box(2.5, 0.045, 0.26, M.wood, -0.55, 1.38, -0.94, 1.1);
  const cyl = (a, b, h, s = 40, open = false) => new THREE.CylinderGeometry(a, b, h, s, 1, open);
  function jar(x, y, z, fill, s = 1) {
    add(cyl(0.1 * s, 0.1 * s, 0.24 * s), M.glass, x, y + 0.12 * s, z, false); add(cyl(0.106 * s, 0.106 * s, 0.05 * s), M.jarlid, x, y + 0.265 * s, z);
    for (let i = 0; i < 22; i++) { const o = add(cyl(0.032 * s, 0.032 * s, 0.013 * s, 16), fill, x + rr(-0.052, 0.052) * s, y + (0.02 + i * 0.0088) * s, z + rr(-0.052, 0.052) * s, false); o.rotation.set(rr(-0.5, 0.5), 0, rr(-0.5, 0.5)); }
  }
  [-1.55, -1.25, -0.95, -0.62].forEach((x, i) => jar(x, 1.802, -0.94, i % 2 ? M.toast : M.biscuit, 0.7));
  jar(0.42, 1.015, 0.44, M.biscuit, 1.12); jar(0.72, 1.015, 0.36, M.toast, 1.12);
  for (let i = 0; i < 9; i++) box(0.15, 0.2, 0.09, [M.packA, M.packB, M.packC][i % 3], -1.6 + i * 0.19, 1.505, -0.93, 1);
  for (let i = 0; i < 4; i++) add(cyl(0.085, 0.07, 0.17), M.steel, 0.02 + i * 0.2, 1.89, -0.94);
  const lathe = (pts, s = 64) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), s);

  // stove, kettle, pan
  box(0.95, 0.09, 0.44, M.black, -1.1, 1.06, 0.26, 1);
  const flame = new THREE.MeshBasicMaterial({ color: '#4aa0ff', transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
  for (const x of [-1.33, -0.86]) for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; const o = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.05, 6), flame); o.position.set(x + Math.cos(a) * 0.085, 1.13, 0.26 + Math.sin(a) * 0.085); scene.add(o); }
  for (const x of [-1.33, -0.86]) for (let i = 0; i < 4; i++) { const a = i * 1.5708 + 0.78; const o = box(0.15, 0.018, 0.018, M.black, x + Math.cos(a) * 0.09, 1.152, 0.26 + Math.sin(a) * 0.09, 1); o.rotation.y = -a; }
  const kettle = new THREE.Group(); kettle.position.set(-1.33, 1.16, 0.26); scene.add(kettle);
  add(lathe([[0, 0], [0.17, 0], [0.2, 0.03], [0.21, 0.09], [0.19, 0.17], [0.13, 0.235], [0.105, 0.25], [0.105, 0.262], [0.09, 0.28], [0.03, 0.3], [0.018, 0.305], [0.018, 0.32], [0.03, 0.335], [0.02, 0.352], [0, 0.355]]), M.steel, 0, 0, 0, true, kettle);
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.17, 0.08], [0.26, 0.13], [0.3, 0.22], [0.35, 0.25]].map(([x, y]) => new THREE.Vector3(x, y, 0))), 30, 0.026, 16), M.steel, 0, 0, 0, true, kettle);
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.15, 0.2], [-0.15, 0.36], [0, 0.45], [0.15, 0.36], [0.15, 0.2]].map(([x, y]) => new THREE.Vector3(x, y, 0))), 40, 0.012, 12), M.black, 0, 0, 0, true, kettle);
  add(lathe([[0, 0], [0.16, 0], [0.18, 0.02], [0.185, 0.15], [0.195, 0.155], [0.18, 0.155], [0.172, 0.03], [0, 0.02]]), M.steel, -0.86, 1.16, 0.26);
  add(new THREE.CircleGeometry(0.174, 40).rotateX(-Math.PI / 2), M.chai, -0.86, 1.285, 0.26, false);
  const handle = add(cyl(0.013, 0.013, 0.26, 12), M.black, -0.6, 1.3, 0.34); handle.rotation.set(0, -0.3, Math.PI / 2 - 0.1);

  // tray with six cutting chai
  add(lathe([[0, 0], [0.3, 0], [0.33, 0.03], [0.336, 0.03], [0.305, -0.008], [0, -0.008]]), M.steel, -0.13, 1.03, 0.42);
  const ribs = lathe([[0, 0], [0.04, 0], [0.043, 0.012], [0.052, 0.13], [0.049, 0.13], [0.04, 0.016], [0, 0.014]], 20); ribs.computeVertexNormals();
  const cups = [[-0.29, 0.38], [-0.13, 0.3], [0.03, 0.38], [-0.21, 0.54], [-0.04, 0.54]];
  for (const [x, z] of cups) { add(ribs, M.glass, x, 1.034, z, false); add(cyl(0.0455, 0.039, 0.082, 24), M.chai, x, 1.091, z); }

  // sign, bulb, garland, towel, packets
  const signTex = textTexture(1024, 256, (g) => {
    g.fillStyle = '#b3261e'; g.fillRect(0, 0, 1024, 256); g.strokeStyle = '#ffd34d'; g.lineWidth = 12; g.strokeRect(18, 18, 988, 220);
    g.fillStyle = '#fff3d0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 142px "Nirmala UI", "Noto Sans Devanagari", sans-serif'; g.fillText('गरम चाय ₹10', 512, 140);
  });
  const sign = mat({ plastic: '#ffffff', rough: 0.5, always: signTex }); M.sign = sign;
  add(new THREE.BoxGeometry(1.75, 0.42, 0.04), [M.wood, M.wood, M.wood, M.wood, sign, M.wood], -0.45, 2.17, 0.92);
  const bulbM = new THREE.MeshBasicMaterial({ color: '#fff' });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 24, 18), bulbM); bulb.position.set(-0.5, 1.83, 0.28); scene.add(bulb);
  add(cyl(0.024, 0.024, 0.06), M.black, -0.5, 1.895, 0.28, false); add(cyl(0.004, 0.004, 0.62, 6), M.black, -0.5, 2.22, 0.28, false);
  for (let i = 0; i <= 46; i++) { const k = i / 46, x = mix(-1.9, 1.15, k), sag = Math.abs(Math.sin(k * Math.PI * 4)) * 0.07; const o = add(new THREE.IcosahedronGeometry(0.03, 1), i % 5 === 4 ? M.leaf : M.marigold, x, 2.47 - sag, 0.95); o.rotation.set(R() * 6, R() * 6, 0); }
  { const g = new THREE.PlaneGeometry(0.36, 0.56, 30, 24), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 34) * 0.018 * (1.2 - (p.getY(i) + 0.28))); g.computeVertexNormals(); add(g, M.cloth, 0.62, 0.72, 0.725); }
  for (let s = 0; s < 3; s++) for (let i = 0; i < 6; i++) { const o = box(0.1, 0.125, 0.014, [M.packC, M.packA, M.packB][s], 0.62 + s * 0.15, 2.2 - i * 0.132, 0.7, 1); o.rotation.set(rr(-0.12, 0.12), rr(-0.35, 0.35), 0); }

  // bench and a small stool in front
  box(1.35, 0.055, 0.32, M.wood, 0.75, 0.47, 1.72, 1.1); for (const x of [0.2, 1.3]) for (const z of [1.6, 1.84]) box(0.055, 0.45, 0.055, M.wood, x, 0.225, z, 1);
  add(ribs, M.glass, 0.52, 0.5, 1.72, false); add(cyl(0.0445, 0.039, 0.06, 24), M.chai, 0.52, 0.546, 1.72);
  add(lathe([[0, 0], [0.15, 0], [0.2, 0.3], [0.21, 0.31], [0.19, 0.3], [0.14, 0.02], [0, 0.02]]), M.steel, -1.5, 0, 1.25);

  // street behind
  for (let i = 0; i < 13; i++) { const z = -5 - i * 3.1, h = i < 2 ? rr(4, 6) : rr(1.2, 2.8), w = rr(2.4, 3.6); box(w, h, 2.8, i % 2 ? M.far : M.far2, 7.6 + rr(-0.5, 0.7), h / 2, z, 3); const h2 = rr(3, 6.4); box(w, h2, 2.8, i % 2 ? M.far2 : M.far, -3.6 + rr(-0.6, 0.6), h2 / 2, z, 3); }
  const wire = [];
  for (let i = 0; i < 6; i++) { const z = -3 - i * 6; add(cyl(0.06, 0.08, 5.4, 12), M.black, 4.6, 2.7, z); box(1.1, 0.07, 0.07, M.black, 4.6, 5, z, 1); wire.push(z); }
  for (const dx of [-0.45, 0, 0.45]) for (let i = 0; i < 5; i++) { const c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(4.6 + dx, 5.05, wire[i]), new THREE.Vector3(4.6 + dx, 4.35, wire[i] - 3), new THREE.Vector3(4.6 + dx, 5.05, wire[i + 1])); add(new THREE.TubeGeometry(c, 16, 0.012, 5), M.black, 0, 0, 0, false); }
  { // tree: many small leaf cards
    add(cyl(0.12, 0.2, 3.4, 14), M.wood, 3.4, 1.7, -4.2); const g = new THREE.CircleGeometry(0.075, 6); g.scale(0.6, 1.2, 1); M.leaf.side = THREE.DoubleSide;
    const n = 7000, im = new THREE.InstancedMesh(g, M.leaf, n), d = new THREE.Object3D();
    for (let i = 0; i < n; i++) { const k = i % 7, a = k * 0.9, rad = 1.05 * Math.cbrt(R()), t = R() * 6.283, p = Math.acos(rr(-1, 1)); d.position.set(3.4 + Math.cos(a) * 0.95 + rad * Math.sin(p) * Math.cos(t), 4 + (k % 3) * 0.5 + rad * Math.cos(p) * 0.75, -4.2 + Math.sin(a) * 0.95 + rad * Math.sin(p) * Math.sin(t)); d.rotation.set(R() * 6, R() * 6, R() * 6); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }
    im.castShadow = im.receiveShadow = true; scene.add(im);
  }

  // ---------- rain, splashes, steam, sun shafts ----------
  const drops = 2200, rainMat = new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.2, depthWrite: false, fog: false });
  const rain = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.0045, 0.3), rainMat, drops), rd = Array.from({ length: drops }, () => {
    let x, z; do { x = rr(-5, 6.5); z = rr(-10, 3.6); } while (x > -2.3 && x < 1.55 && z > -1.25 && z < 1.3); return [x, R() * 7, z, rr(8, 10.5)]; });
  rain.frustumCulled = false; scene.add(rain);
  const drip = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.009, 0.1), rainMat, 60), dd = Array.from({ length: 60 }, (_, i) => [-2.2 + i * 0.0625, R(), rr(0.9, 1.3)]); drip.frustumCulled = false; scene.add(drip);
  const ringMat = new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.22, depthWrite: false });
  const rings = new THREE.InstancedMesh(new THREE.RingGeometry(0.9, 1, 28).rotateX(-Math.PI / 2), ringMat, 130), rg = Array.from({ length: 130 }, () => [rr(-3.4, 4), rr(1.35, 4.6), R(), rr(1.4, 2.4)]); scene.add(rings);
  const steamTex = softDot([[0, 'rgba(255,255,255,.55)'], [0.4, 'rgba(255,255,255,.2)'], [1, 'rgba(255,255,255,0)']]);
  const steam = []; const puff = (x, y, z, n, size, rise) => { for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, transparent: true, depthWrite: false })); s.userData = { x, y, z, p: i / n, size, rise, k: R() * 6 }; steam.push(s); scene.add(s); } };
  puff(-0.98, 1.42, 0.26, 9, 0.2, 0.75); puff(-0.86, 1.31, 0.26, 12, 0.3, 0.75); cups.forEach(([x, z]) => puff(x, 1.17, z, 5, 0.085, 0.26)); puff(0.52, 0.64, 1.72, 6, 0.1, 0.34);
  const sunDir = new THREE.Vector3(0.285, 0.105, -1).normalize();
  const glowTex = softDot([[0, 'rgba(255,236,196,1)'], [0.12, 'rgba(255,205,130,.75)'], [0.4, 'rgba(255,160,80,.2)'], [1, 'rgba(255,140,60,0)']]);
  const sunS = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); sunS.position.copy(sunDir).multiplyScalar(90); sunS.scale.setScalar(30); scene.add(sunS);
  const mistTex = softDot([[0, 'rgba(255,206,150,.34)'], [0.5, 'rgba(255,196,140,.12)'], [1, 'rgba(255,190,130,0)']]);
  const mist = Array.from({ length: 16 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: mistTex, transparent: true, depthWrite: false, fog: false })); s.userData = { x: rr(0, 6), y: rr(0.2, 1.3), z: -2.5 - i * 1.5 }; s.scale.set(rr(5, 9), rr(1.8, 3.4), 1); scene.add(s); return s; });

  // ---------- light ----------
  const pm = new THREE.PMREMGenerator(renderer), dayT = skyTexture(false), goldT = skyTexture(true), dayEnv = pm.fromEquirectangular(dayT).texture, goldEnv = pm.fromEquirectangular(goldT).texture;
  const flat = new THREE.DirectionalLight('#ffffff', 2.2); flat.position.set(-7, 4.5, 3); scene.add(flat);
  const sun = new THREE.DirectionalLight('#ffa552', 7); sun.position.copy(sunDir).multiplyScalar(16); sun.target.position.set(0, 0.8, 0); scene.add(sun, sun.target);
  sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -5, near: 1, far: 34 }); sun.shadow.radius = 5; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  const lamp = new THREE.PointLight('#ffb45e', 6, 7, 2); lamp.position.copy(bulb.position); lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.radius = 6; lamp.shadow.bias = -0.002; lamp.shadow.normalBias = 0.02; scene.add(lamp);
  // a soft bounce from the road, so the shop front is readable against the sun
  const bounce = new THREE.DirectionalLight('#ffd9b8', 1.5); bounce.position.set(-2, 1.6, 6); scene.add(bounce);
  const fog = new THREE.FogExp2('#e2a673', 0.03);

  const rt = new THREE.WebGLRenderTarget(width * pixelRatio, height * pixelRatio, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, rt); composer.setPixelRatio(pixelRatio); composer.setSize(width, height);
  composer.addPass(new RenderPass(scene, camera)); const bloom = new UnrealBloomPass(new THREE.Vector2(width, height), 0.34, 0.6, 0.95); composer.addPass(bloom); composer.addPass(new OutputPass());

  let last = -1;
  function apply(step) {
    if (step === last) return; last = step; const on = (w) => step >= w;
    for (const m of mats) {
      const d = m.userData, s = d.s;
      m.map = d.always || (on(TEXTURES) && s ? s.map : null); m.color.set(m.map ? '#fff' : d.plastic);
      m.normalMap = on(NORMAL) && s ? s.normalMap : null; m.normalScale.setScalar(d.nScale);
      m.roughnessMap = on(ROUGH) && s ? s.roughnessMap : null; m.roughness = on(ROUGH) ? (s ? 1 : d.rough) : 0.38; m.metalness = on(ROUGH) ? d.metal : 0;
      m.clearcoat = on(ROUGH) ? 0 : 0.5; m.clearcoatRoughness = 0.25;
      m.transparent = !!d.glass; m.opacity = d.glass ? (on(ROUGH) ? 0.24 : 0.42) : 1; m.depthWrite = !d.glass; m.envMapIntensity = on(GOLDEN) ? 0.62 : 0.85; m.needsUpdate = true;
    }
    mirrorU.uMirror.value = on(ROUGH) ? 0.92 : 0;
    const g = on(GOLDEN);
    scene.background = g ? goldT : dayT; scene.environment = g ? goldEnv : dayEnv; scene.backgroundIntensity = 1; renderer.toneMappingExposure = g ? 0.98 : 0.9;
    flat.visible = !g; sun.visible = lamp.visible = bounce.visible = sunS.visible = g; sunS.material.color.setScalar(on(BLOOM) ? 2.6 : 1.3); bulbM.color.set(g ? '#ffd9a0' : '#f4f4f0').multiplyScalar(g ? 5 : 1);
    sun.castShadow = lamp.castShadow = on(SHADOWS);
    scene.fog = on(FOG) ? fog : null; mist.forEach((m) => { m.visible = on(FOG); });
    bloom.enabled = on(BLOOM); rainMat.color.set(g ? '#ffe2bd' : '#ffffff'); rainMat.opacity = g ? 0.3 : 0.34;
  }

  const d = new THREE.Object3D(), look = new THREE.Vector3();
  function animate(t) {
    const a = Math.sin(t * 0.25) * 0.1; camera.position.set(-0.55 + a, 1.5, 7.7 - 0.15 * Math.sin(t * 0.2)); look.set(0, 1.5, 0); camera.lookAt(look); camera.updateMatrixWorld();
    rd.forEach(([x, y, z, v], i) => { d.position.set(x, 7 - ((y + t * v) % 7), z); d.rotation.set(0, Math.atan2(camera.position.x - x, camera.position.z - z), 0.03); d.scale.setScalar(1); d.updateMatrix(); rain.setMatrixAt(i, d.matrix); }); rain.instanceMatrix.needsUpdate = true;
    dd.forEach(([x, p, s], i) => { const k = (p + t * s) % 1; d.position.set(x, 2.36 - 2.36 * k * k, 1.29); d.rotation.set(0, 0, 0); d.scale.set(1, 0.3 + k * 1.8, 1); d.updateMatrix(); drip.setMatrixAt(i, d.matrix); }); drip.instanceMatrix.needsUpdate = true;
    rg.forEach(([x, z, p, s], i) => { const k = (p + t * s) % 1, r = k < 0.75 ? 0.012 + k * 0.1 : 0.0001; d.position.set(x, 0.006, z); d.rotation.set(0, 0, 0); d.scale.set(r, 1, r); d.updateMatrix(); rings.setMatrixAt(i, d.matrix); }); rings.instanceMatrix.needsUpdate = true;
    steam.forEach((s) => { const u = s.userData, k = (u.p + t * 0.34) % 1; s.position.set(u.x + Math.sin(k * 5 + u.k + t * 0.5) * 0.05 * k * (u.rise * 1.6), u.y + k * u.rise, u.z); s.scale.setScalar(u.size * (0.4 + k * 1.3)); s.material.opacity = 0.5 * Math.sin(k * Math.PI); s.material.color.set(last >= GOLDEN ? '#ffdcae' : '#ffffff'); });
    mist.forEach((m, i) => m.position.set(m.userData.x + Math.sin(t * 0.12 + i) * 0.5, m.userData.y, m.userData.z));
    lamp.intensity = 6 + Math.sin(t * 13) * 0.12 + Math.sin(t * 31) * 0.08;
  }
  function mirror() {
    if (!mirrorU.uMirror.value) return;
    mirrorCam.position.copy(camera.position).setY(-camera.position.y); mirrorCam.up.set(0, -1, 0); mirrorCam.lookAt(look.x, -look.y, look.z); mirrorCam.updateMatrixWorld(); mirrorCam.projectionMatrix.copy(camera.projectionMatrix); mirrorCam.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    mirrorU.uMirrorM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(mirrorCam.projectionMatrix).multiply(mirrorCam.matrixWorldInverse);
    road.visible = rings.visible = false; const tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping; renderer.setRenderTarget(mirrorRT); renderer.clear(); renderer.render(scene, mirrorCam); renderer.setRenderTarget(null); renderer.toneMapping = tm; road.visible = rings.visible = true;
  }
  return {
    render(step, t) { apply(step); animate(t); mirror(); composer.render(); },
    resize(w, h) { renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); },
  };
}
