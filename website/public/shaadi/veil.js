// The ghoonghat: one long cloth that rolls over the head like a belt. Its hem follows the finger 1:1 the whole way, no jumps.
import * as T from 'three';
const NX = 61, NY = 84, N = NX * NY, PLEATS = 5;

// ---- the dupatta print: one drawing, used once for colour and once for "where is it gold metal"
function print(kind) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1440; const g = c.getContext('2d'), W = c.width, H = c.height;
  const metal = kind === 'metal', gold = metal ? 'rgb(0,82,225)' : '#e9b44c', deep = metal ? 'rgb(0,150,0)' : '#5f0411';
  if (metal) { g.fillStyle = 'rgb(0,150,0)'; g.fillRect(0, 0, W, H); }
  else { const l = g.createLinearGradient(0, 0, 0, H); l.addColorStop(0, '#8f0a1a'); l.addColorStop(.7, '#a50f20'); l.addColorStop(1, '#8d0a19'); g.fillStyle = l; g.fillRect(0, 0, W, H); }
  const booti = (x, y, s) => {
    g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = gold;
    for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.ellipse(0, -13, 4.6, 9, 0, 0, 7); g.fill(); }
    g.fillStyle = deep; g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill(); g.fillStyle = gold; g.beginPath(); g.arc(0, 0, 2.6, 0, 7); g.fill(); g.restore();
  };
  const paisley = (x, y, s, f) => {
    g.save(); g.translate(x, y); g.scale(s * f, s); g.fillStyle = gold;
    const p = () => { g.beginPath(); g.moveTo(6, -44); g.bezierCurveTo(-34, -34, -34, 26, 0, 28); g.bezierCurveTo(32, 28, 30, -12, 8, -16); g.bezierCurveTo(-4, -20, -4, -36, 6, -44); };
    p(); g.fill(); g.translate(0, 5); g.scale(.62, .62); g.fillStyle = deep; p(); g.fill(); g.scale(.55, .55); g.translate(0, 8); g.fillStyle = gold; p(); g.fill(); g.restore();
  };
  for (let r = 0; r < 13; r++) for (let i = 0; i < 9; i++) booti(60 + i * 116 + (r % 2) * 58, 50 + r * 84, 1);
  g.fillStyle = gold; for (let r = 0; r < 13; r++) for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(31 + i * 58, 92 + r * 84, 2.6, 0, 7); g.fill(); }
  const y0 = H - 262;                                      // the heavy border at the hem
  g.fillStyle = gold; g.fillRect(0, y0, W, 9); g.fillRect(0, y0 + 18, W, 3);
  g.fillStyle = metal ? 'rgb(0,150,0)' : '#6d0615'; g.fillRect(0, y0 + 30, W, 150);
  for (let i = 0; i < 12; i++) { paisley(43 + i * 85.3, y0 + 113, 1.45, i % 2 ? 1 : -1); booti(i * 85.3, y0 + 62, .62); booti(i * 85.3, y0 + 152, .62); }
  g.fillStyle = gold; g.fillRect(0, y0 + 180, W, 44); g.fillStyle = deep;
  for (let i = 0; i < 43; i++) { g.beginPath(); g.moveTo(i * 24, y0 + 218); g.lineTo(i * 24 + 12, y0 + 188); g.lineTo(i * 24 + 24, y0 + 218); g.fill(); }
  g.fillStyle = gold; for (let i = 0; i < 32; i++) { g.beginPath(); g.arc(16 + i * 32, y0 + 222, 16, 0, Math.PI); g.fill(); }
  if (!metal) {                                             // scalloped edge: everything below the last scallops is cut away
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); g.rect(0, y0 + 222, W, 60);
    for (let i = 0; i < 32; i++) { g.moveTo(32 + i * 32, y0 + 222); g.arc(16 + i * 32, y0 + 222, 16, 0, Math.PI); g.closePath(); } g.fill('evenodd');
  }
  const t = new T.CanvasTexture(c); if (!metal) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
}
function weave() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), d = g.createImageData(128, 128);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const v = 128 + ((x + y) % 4 < 2 ? 26 : -26) + Math.random() * 40 - 20, k = (y * 128 + x) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = v; d.data[k + 3] = 255; }
  g.putImageData(d, 0, 0); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(14, 20); return t;
}

const smooth = e => e <= 0 ? 0 : e >= 1 ? 1 : e * e * (3 - 2 * e);
export function makeVeil(scene, W, H) {
  const crown = H * .335, headA = W * .27, headB = H * .15, hc = crown - headB, hem = -H * .42;
  const px = new Float32Array(NX), py = new Float32Array(NX), len = new Float32Array(NX), c = new Float32Array(NX), v = new Float32Array(NX);   // c: how far each column has rolled, 0 closed, 1 fully behind
  for (let i = 0; i < NX; i++) { const a = (i / (NX - 1) - .5) * Math.PI * 1.08; px[i] = headA * Math.sin(a); py[i] = hc + headB * Math.cos(a); len[i] = py[i] - hem; }
  const LM = crown - hem;
  const geo = new T.PlaneGeometry(1, 1, NX - 1, NY - 1), pos = geo.attributes.position, p = pos.array; pos.setUsage(T.DynamicDrawUsage);
  const mat = new T.MeshStandardMaterial({ map: print('colour'), metalnessMap: print('metal'), roughness: 1, metalness: 1, bumpMap: weave(), bumpScale: .6, side: T.DoubleSide, alphaTest: .5, envMapIntensity: 1.1 });
  mat.roughnessMap = mat.metalnessMap;
  const mesh = new T.Mesh(geo, mat); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; scene.add(mesh);

  let time = 0, goal = 0, gv = 0, main = 0, done = false, grab = null, gx = 0, lean = 0, leanV = 0, leanTo = 0, puff = 0, wave = 0;
  function step(dt) {
    time += dt; const n = Math.max(1, Math.ceil(dt / .006)), h = dt / n;
    for (let k = 0; k < n; k++) {
      if (!grab) { const w = done ? 3.7 : 6.5, to = done ? 1 : 0; gv += ((to - goal) * w * w - gv * 2 * w * (done ? .92 : .8)) * h; goal += gv * h; }     // let go: it keeps the speed of the hand
      for (let i = 0; i < NX; i++) {                                 // the cloth near the finger answers first, the sides follow
        const far = Math.min(1, Math.abs(px[i] - gx * .8) / (headA * 1.9)), w = 34 - 20 * smooth(far);
        const pull = i && i < NX - 1 ? (c[i - 1] + c[i + 1] - 2 * c[i]) * 900 : (c[i ? i - 1 : 1] - c[i]) * 900;
        v[i] += ((goal - c[i]) * w * w + pull - v[i] * 2 * w) * h;
      }
      for (let i = 0; i < NX; i++) c[i] += v[i] * h;
      leanV += ((grab ? leanTo : 0) - lean) * 90 * h - leanV * 13 * h; lean += leanV * h;
    }
    main = c[NX >> 1]; const sp = Math.min(1.6, Math.abs(v[NX >> 1])); puff += (sp - puff) * Math.min(1, dt * 5); wave += dt * (1.4 + puff * 5);
  }
  const nrm = geo.attributes.normal, N3 = nrm.array; nrm.setUsage(T.DynamicDrawUsage);
  function shade() {                                                 // which way each point faces, from its four neighbours
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const l = (j * NX + (i ? i - 1 : 0)) * 3, r = (j * NX + (i < NX - 1 ? i + 1 : i)) * 3, t = ((j ? j - 1 : 0) * NX + i) * 3, b = ((j < NY - 1 ? j + 1 : j) * NX + i) * 3, o = (j * NX + i) * 3;
      const ax = p[r] - p[l], ay = p[r + 1] - p[l + 1], az = p[r + 2] - p[l + 2], bx = p[t] - p[b], by = p[t + 1] - p[b + 1], bz = p[t + 2] - p[b + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, d = Math.sqrt(x * x + y * y + z * z) || 1;
      N3[o] = x / d; N3[o + 1] = y / d; N3[o + 2] = z / d;
    }
    nrm.needsUpdate = true;
  }
  function draw() {
    const breath = Math.sin(time * 1.1) * .035;
    for (let i = 0; i < NX; i++) {
      const L = len[i], q = Math.min(1.02, Math.max(-.03, c[i])), a = L * (1 - q), u0 = i / (NX - 1), side = u0 * 2 - 1;     // a: how deep the fold still hangs in front
      const r = .34 * smooth((L - a) / 1.1) * smooth(a / 1.1), k0 = Math.sqrt(a * a + r * r) - a;
      for (let j = 0; j < NY; j++) {
        const s = j / (NY - 1) * L, m = s - a, root = Math.sqrt(m * m + r * r) || 1e-6, u = -a + root - k0 * (1 - s / L), out = smooth(m / .8);
        const R = .4, dq = Math.sqrt(u * u + R * R), d = dq - R * Math.exp(-u * u * 6), back = (1 + u / dq) / 2, f = Math.min(1, d / L), fs = s / L, g = f * .72 + fs * .28 * smooth(f * 6);
        const half = headA + (W * .475 - headA) * (1 - (1 - Math.min(1, g * 1.05)) ** 3.2), x = side * half * Math.min(1, g * 5) + px[i] * (1 - Math.min(1, g * 5));
        const ph = u0 * PLEATS * 6.2832 + Math.sin(u0 * 9 + 1) * .7, fold = Math.sin(ph + g * .5) * .15 * smooth(g * 1.7) + Math.sin(ph * 1.9 + 2) * .045 * smooth(g * 2);
        const roll = Math.sin(fs * 7 - wave + u0 * 2.4) * (.03 + .12 * Math.min(1, puff)) * smooth(g * 1.6);
        const front = .12 + 1.18 * Math.sqrt(1 - (1 - Math.min(1, d / 1.7)) ** 2) - side * side * .75 * smooth(d) + fold + roll + breath * f + out * (.34 + .5 * Math.min(1, puff) * smooth(f * 3));
        const behind = -.42 + fold * .6 + roll * .5, e = smooth(back);
        const free = smooth(fs) * (1 - e * .8), o = (j * NX + i) * 3;
        p[o] = x + lean * free * (1 - .35 * Math.abs(side)) + roll * .25; p[o + 1] = py[i] - d + (back * (1 - back)) * 1.1 + out * .1 * (1 - e) + (1 - e) * .1 * Math.sin(ph) * smooth(fs * 1.2 - .5) * .5; p[o + 2] = front + (behind - front) * e;
      }
    }
    pos.needsUpdate = true; shade();
  }
  draw(); const gain = up => up / LM * (.5 + .34 * Math.min(1.4, up / LM));    // hand travel -> roll; the hem stays on the finger, then runs a little ahead

  return {
    mesh, step, draw, get progress() { return main; }, get held() { return !!grab; }, get speed() { return Math.abs(v[NX >> 1]); }, get c() { return c; },
    take(x, y) { if (done) return false; gx = x; grab = { x, y, base: goal, t: performance.now() }; gv = 0; return true; },
    move(x, y, now = performance.now()) {
      if (!grab) return; const up = Math.max(0, y - grab.y), to = Math.min(.97, grab.base + gain(up)), dt = Math.max(.004, (now - grab.t) / 1000);
      gv += ((to - goal) / dt - gv) * .4; gv = Math.max(-3, Math.min(3, gv)); goal = to; grab.t = now; leanTo = Math.max(-.9, Math.min(.9, (x - grab.x) * .55)); gx = x;
    },
    drop(now = performance.now()) { if (!grab) return false; if (now - grab.t > 90) gv = 0; grab = null; done = goal + gv * .22 > .3; if (done) gv = Math.max(gv, .35); return done; },
    lift() { grab = null; done = true; gv = .5; },
    reset() { done = false; goal = gv = 0; c.fill(0); v.fill(0); lean = leanV = puff = 0; step(1 / 60); draw(); },
    free() { geo.dispose(); mat.map.dispose(); mat.metalnessMap.dispose(); mat.bumpMap.dispose(); mat.dispose(); scene.remove(mesh); }
  };
}
