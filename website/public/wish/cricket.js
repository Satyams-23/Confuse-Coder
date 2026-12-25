// Cricket. Tap when the ball reaches the bat, on the side with no catcher: six = one part of the message.
// Every ball is a different delivery, every six a different shot, camera and landing place.
import * as THREE from 'three';
import { Sparks, PARTY, sound, mat, canvasTex, skyTex, glow, add, rnd, clamp, calm, santaHat, xmasTree, snowfall, goldSign, partyHat, snowman, candyTex, yearGuy, clockFace, danceFloor } from './common.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const SWING_TO_BALL = .09;                       // seconds from tap to bat meeting ball
const HIT_Z = -.62, STUMP_Z = .9, BOWL_Z = -18.2;
const UP = V(0, 1, 0), tmp = V(0, 0, 0);

function limb(parent, r, m) { const x = new THREE.Mesh(new THREE.CapsuleGeometry(r, 1, 4, 10), m); x.castShadow = true; x.r = r; parent.add(x); return x; }
function span(m, a, b) {                         // stretch a limb between two joints
  tmp.subVectors(b, a); const d = tmp.length();
  m.position.addVectors(a, b).multiplyScalar(.5); m.scale.y = (d + m.r) / (1 + 2 * m.r); m.quaternion.setFromUnitVectors(UP, tmp.divideScalar(d));
}

export function createCricket(ui, xmas) {
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(56, 1, .1, 300);
  scene.background = skyTex('#040817', '#0c1840', '#24407e'); scene.fog = new THREE.Fog('#1b2f63', 60, 190);
  scene.add(new THREE.HemisphereLight('#cfe0ff', '#3c6a35', 1.5));
  const sun = new THREE.DirectionalLight('#fff6e0', 2.6); sun.position.set(7, 16, 7); sun.target.position.set(0, 0, -3); scene.add(sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0015;
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 9, bottom: -9, near: 1, far: 40 });

  /* ground */
  const grass = canvasTex(1024, 1024, (x, w, h) => {
    for (let i = 0; i < 20; i++) { x.fillStyle = xmas ? (i % 2 ? '#c3d8ea' : '#b2cbe1') : i % 2 ? '#3a3192' : '#2f2780'; x.fillRect(0, i * h / 20, w, h / 20 + 1); }
    for (let i = 0; i < 26000; i++) { x.fillStyle = xmas ? (Math.random() < .5 ? 'rgba(110,150,190,.16)' : 'rgba(255,255,255,.35)') : Math.random() < .5 ? 'rgba(10,8,50,.16)' : 'rgba(255,214,120,.16)'; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
  });
  const ground = add(scene, new THREE.CircleGeometry(66, 72), mat('#fff', 1, { map: grass }), 0, 0, -9); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.castShadow = false;
  const clay = canvasTex(256, 1024, (x, w, h) => {
    x.fillStyle = xmas ? '#4f93c4' : '#c9a873'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) { x.fillStyle = xmas ? (Math.random() < .5 ? 'rgba(30,90,150,.1)' : 'rgba(225,245,255,.13)') : Math.random() < .5 ? 'rgba(110,78,40,.13)' : 'rgba(255,240,205,.15)'; x.fillRect(Math.random() * w, Math.random() * h, rnd(1, 4), rnd(2, 16)); }
    x.strokeStyle = xmas ? 'rgba(230,248,255,.55)' : 'rgba(95,65,35,.4)'; for (let i = 0; i < 26; i++) { let a = Math.random() * w, b = Math.random() * h; x.beginPath(); x.moveTo(a, b); for (let k = 0; k < 5; k++) x.lineTo(a += rnd(-14, 14), b += rnd(-9, 9)); x.stroke(); }
  });
  const disco = xmas ? null : danceFloor(6, 48, .85);
  const pitch = add(scene, new THREE.PlaneGeometry(3.05, 25), xmas ? mat('#fff', .25, { map: clay }) : new THREE.MeshStandardMaterial({ map: disco, roughness: .35, emissive: '#ffffff', emissiveMap: disco, emissiveIntensity: .35 }), 0, .012, -9.4); pitch.rotation.x = -Math.PI / 2; pitch.receiveShadow = true; pitch.castShadow = false;
  const white = new THREE.MeshBasicMaterial({ color: '#f6f6f0' });
  const line = (w, d, x, z) => { add(scene, new THREE.BoxGeometry(w, .006, d), white, x, .02, z).castShadow = false; };
  for (const [a, b] of [[STUMP_Z, -.32], [-19.2, -18]]) { line(2.64, .05, 0, a); line(3.3, .05, 0, b); line(.05, 1.7, -1.32, (a + b) / 2); line(.05, 1.7, 1.32, (a + b) / 2); }
  const rope = add(scene, new THREE.TorusGeometry(62, xmas ? .3 : .16, 6, 120), xmas ? mat('#e01e2e') : new THREE.MeshBasicMaterial({ color: '#ffc93c' }), 0, .15, -9); rope.rotation.x = Math.PI / 2; rope.castShadow = false;

  /* stands: rows of people, LED boards, roof, floodlights */
  const ledTex = canvasTex(2048, 64, (x, w, h) => {
    x.fillStyle = '#0a1c66'; x.fillRect(0, 0, w, h); x.font = '800 46px "Baloo 2",sans-serif'; x.textBaseline = 'middle';
    for (let i = 0; i < 3; i++) { x.fillStyle = '#ffd35c'; x.fillText(xmas ? 'MERRY CHRISTMAS 2026' : 'HAPPY NEW YEAR 2027', i * w / 3 + 40, h / 2 + 4); }
  });
  ledTex.wrapS = THREE.RepeatWrapping; ledTex.repeat.x = -9;
  add(scene, new THREE.CylinderGeometry(65.5, 65.5, 1.7, 90, 1, true), new THREE.MeshBasicMaterial({ map: ledTex, side: THREE.BackSide, fog: false }), 0, .85, -9).castShadow = false;
  const crowdTex = canvasTex(1024, 512, (x, w, h) => {
    x.fillStyle = '#141b36'; x.fillRect(0, 0, w, h);
    const shirts = ['#2f6bff', '#2f6bff', '#ff8a1f', '#f2f2f2', '#e23b4e', '#ffc93c', '#29a35a', '#8d5bd6'], skin = ['#8d5a3b', '#a9714b', '#c58c61', '#70452c'];
    for (let r = 0; r < 15; r++) for (let i = 0; i < 52; i++) {
      if (Math.random() < .07) continue;
      const px = (i + .5) * w / 52 + rnd(-3, 3), py = r * h / 15 + 13 + rnd(-3, 3);
      x.fillStyle = shirts[Math.random() * 8 | 0]; x.beginPath(); x.ellipse(px, py + 17, 8, 11, 0, 0, 7); x.fill();
      if (Math.random() < .18) { x.fillRect(px - 9, py - 8, 3, 20); x.fillRect(px + 6, py - 8, 3, 20); }
      x.fillStyle = skin[Math.random() * 4 | 0]; x.beginPath(); x.arc(px, py + 2, 5.5, 0, 7); x.fill();
    }
  });
  crowdTex.wrapS = crowdTex.wrapT = THREE.RepeatWrapping; crowdTex.repeat.set(13, 1);
  const stand = pts => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 90);
  add(scene, stand([[66, 1.8], [80, 11]]), new THREE.MeshBasicMaterial({ map: crowdTex, side: THREE.DoubleSide, color: '#d5d8ea' }), 0, 0, -9).castShadow = false;
  add(scene, stand([[80, 11], [81, 13], [89, 20]]), new THREE.MeshBasicMaterial({ map: crowdTex, side: THREE.DoubleSide, color: '#8f97bd' }), 0, 0, -9).castShadow = false;
  add(scene, stand([[91, 24.5], [77, 25.5], [77, 26.3], [92, 26]]), new THREE.MeshBasicMaterial({ color: '#1d2852', side: THREE.DoubleSide }), 0, 0, -9).castShadow = false;
  const lamps = []; for (let i = 0; i < 30; i++) { const a = i / 30 * 6.283, g = glow('#fff3cf', 5); g.position.set(Math.cos(a) * 77, 25.6, Math.sin(a) * 77 - 9); scene.add(g); lamps.push(g); }

  if (xmas) {                                      // snow on the roof edge and drifts along the boundary
    const sn = mat('#eef6ff', 1);
    add(scene, stand([[76.6, 25.2], [76.4, 26.6], [78, 27.2], [92, 27]]), new THREE.MeshBasicMaterial({ color: '#dcebfa', side: THREE.DoubleSide }), 0, 0, -9).castShadow = false;
    for (let i = 0; i < 46; i++) { const a = rnd(3.5, 5.9), d = add(scene, new THREE.SphereGeometry(rnd(1.6, 3.6), 12, 8), sn, Math.cos(a) * 63.5, -.3, Math.sin(a) * 63.5 - 9); d.scale.y = .42; d.castShadow = false; }
    for (const [x, z, r] of [[-3.1, -4, .8], [-3.9, -7, 1.2], [3.2, -8, .9], [3, -3.4, .6], [-3.4, -12, 1], [3.8, -14, 1.3]]) { const d = add(scene, new THREE.SphereGeometry(r, 16, 10), sn, x, -.1, z); d.scale.y = .38; d.receiveShadow = true; }
  }

  /* players */
  const skin = mat('#a9714b'), blue = mat(xmas ? '#d3202e' : '#1f5fe0', .65), red = mat(xmas ? '#1d8a4a' : '#d8323f', .65), padM = mat('#f4f4ee', .8), dark = mat('#141a2e', .5);
  function fielder(shirt) {
    const g = new THREE.Group(), part = {};
    const leg = s => { const p = new THREE.Group(); p.position.set(s * .11, .92, 0); add(p, new THREE.CapsuleGeometry(.085, .7, 4, 8), shirt, 0, -.42, 0); add(p, new THREE.BoxGeometry(.13, .09, .28), padM, 0, -.87, .05); g.add(p); return p; };
    const arm = s => { const p = new THREE.Group(); p.position.set(s * .25, 1.45, 0); add(p, new THREE.CapsuleGeometry(.062, .2, 4, 8), shirt, 0, -.13, 0); add(p, new THREE.CapsuleGeometry(.047, .34, 4, 8), skin, 0, -.44, 0); g.add(p); return p; };
    part.l1 = leg(-1); part.l2 = leg(1); part.a1 = arm(-1); part.a2 = arm(1);
    const t = add(g, new THREE.CapsuleGeometry(.2, .36, 4, 12), shirt, 0, 1.2, 0); t.scale.z = .68;
    add(g, new THREE.SphereGeometry(.125, 14, 12), skin, 0, 1.7, 0); const cap = add(g, new THREE.SphereGeometry(.135, 14, 8, 0, 6.3, 0, 1.5), shirt, 0, 1.72, 0); add(g, new THREE.BoxGeometry(.16, .02, .13), shirt, 0, 1.74, .16); cap.castShadow = false;
    scene.add(g); return Object.assign(g, part);
  }
  const bowler = xmas ? snowman(scene, '#e01e2e') : yearGuy(scene, '2026'); bowler.scale.setScalar(1.15); const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'], TINT = ['#c0453f', '#2f7fb8', '#3a9a5b', '#c78a1c', '#8a4fc0', '#c0457f'];
  let mi = 0;
  for (const [x, z] of [[-13, -24], [12, -27], [-24, -40], [23, -44], [5, -50], [-7, -56]]) { const f = xmas ? snowman(scene, x > 0 ? '#1d8a4a' : '#e01e2e') : yearGuy(scene, MONTHS[mi], TINT[mi++]); f.position.set(x, 0, z); if (xmas) { f.scale.setScalar(1.3); f.a1.rotation.z = -2.3; f.a2.rotation.z = 2.3; continue; } f.scale.setScalar(1.35); f.a1.rotation.z = -.5; f.a2.rotation.z = .5; }

  // the catcher: hit to the side where he stands and he takes it
  const catcher = xmas ? snowman(scene, '#ff7a1f') : yearGuy(scene, 'DEC', '#e8481f'); catcher.scale.setScalar(xmas ? 1.75 : 1.6);
  const spot = add(scene, new THREE.RingGeometry(1.5, 2.1, 40), new THREE.MeshBasicMaterial({ color: '#ff3b2e', transparent: true, opacity: .9, side: THREE.DoubleSide }), 0, .06, 0); spot.rotation.x = -Math.PI / 2; spot.castShadow = false;

  // batter: right-handed, seen from behind the stumps
  const bt = new THREE.Group(); scene.add(bt);
  for (const z of [-.62, -.08]) {
    const l = limb(bt, .095, blue); span(l, V(-.5, .95, -.35 + (z + .35) * .4), V(-.47, .3, z));
    const p = add(bt, new THREE.CapsuleGeometry(.115, .42, 4, 10), padM, -.44, .36, z); p.scale.z = .85; add(bt, new THREE.BoxGeometry(.3, .1, .13), padM, -.4, .05, z);
    for (let i = 0; i < 3; i++) add(bt, new THREE.BoxGeometry(.03, .5, .012), mat('#d9d9d2'), -.325, .37, z - .05 + i * .05);
  }
  const torso = limb(bt, .19, blue); span(torso, V(-.5, .98, -.35), V(-.44, 1.38, -.35));
  span(limb(bt, .075, skin), V(-.43, 1.42, -.36), V(-.38, 1.6, -.38));
  const head = new THREE.Group(); head.position.set(-.37, 1.66, -.38); head.rotation.y = .75; bt.add(head);
  add(head, new THREE.SphereGeometry(.12, 16, 12), skin, 0, -.02, -.02); add(head, new THREE.SphereGeometry(.155, 20, 14, 0, 6.3, 0, 1.75), mat(xmas ? '#a3121f' : '#17409f', .25), 0, .01, .01);
  add(head, new THREE.BoxGeometry(.2, .018, .12), mat(xmas ? '#a3121f' : '#17409f', .25), 0, .03, -.18);
  for (let i = 0; i < 3; i++) { const b = add(head, new THREE.TorusGeometry(.14, .007, 5, 14, Math.PI), mat('#c8ccd6', .3), 0, -.03 - i * .04, -.03); b.rotation.x = -Math.PI / 2; }
  let hat; const trees = {};
  if (xmas) { for (const [bx, by, bz, r] of [[0, -.13, -.1, .1], [-.07, -.08, -.08, .075], [.07, -.08, -.08, .075], [0, -.22, -.07, .07]]) add(head, new THREE.SphereGeometry(r, 12, 10), mat('#fff', 1), bx, by, bz); hat = santaHat(head, 1.12); hat.position.set(0, .13, .02); hat.rotation.set(0, -.9, 0); for (const s of [-1, 1]) { trees[s] = xmasTree(scene, s * 15, 0, -58, 3.1, 1.5); xmasTree(scene, s * 7.5, 0, -64, 2.3, 1.5); } }
  if (!xmas) { hat = partyHat(head); hat.position.set(0, .15, .02); }
  const hatY = hat.position.y;
  const clock3 = xmas ? null : clockFace(scene, -10, 6.4, -60, 10.5), oldY = xmas ? null : goldSign(scene, '2026', 8.5, 5.6, -60, 11), newY = xmas ? null : goldSign(scene, '2027', 8.5, 5.6, -60, 11);
  const setClock = min => { if (!clock3) return; clock3.set(min); oldY.visible = min > 0; newY.visible = min === 0; };       // each six is one minute closer to midnight
  const snow = snowfall(scene, { w: 9, y0: 0, y1: 13, z0: -26, z1: 1, size: xmas ? .14 : .09, n: xmas ? 950 : 200, color: xmas ? '#ffffff' : '#ffd35c' });
  const arms = [-.17, .17].map(z => ({ s: V(-.42, 1.4, -.35 + z), up: limb(bt, .072, blue), low: limb(bt, .055, skin), z }));

  const bat = new THREE.Group(); scene.add(bat);
  const wood = canvasTex(64, 256, (x, w, h) => {
    x.fillStyle = '#e8c88f'; x.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) { x.fillStyle = 'rgba(150,100,45,.25)'; x.fillRect(i * 5.6 + 1, 0, 1.4, h); }
    x.fillStyle = '#e2323f'; x.fillRect(0, 28, w, 74); x.fillStyle = '#fff'; x.font = '800 25px sans-serif'; x.textAlign = 'center'; x.fillText(xmas ? 'HOHO' : '2027', w / 2, 74);
  });
  add(bat, new THREE.BoxGeometry(.125, .58, .045), mat('#fff', .55, { map: wood }), 0, -.5, 0); add(bat, new THREE.CylinderGeometry(.018, .02, .36, 10), dark, 0, -.06, 0);
  const gloves = [.05, -.07].map(y => { const g = add(bat, new THREE.SphereGeometry(.068, 12, 10), padM, 0, y, 0); g.scale.set(1, .85, 1.1); return g; });

  const stumps = [], led = mat('#fff', .3, { emissive: '#ff2a1a', emissiveIntensity: 0, map: xmas ? candyTex(.9) : canvasTex(64, 256, (c, w, h) => { c.fillStyle = '#ffc93c'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8286b'; c.fillRect(0, 60, w, 34); c.fillRect(0, 160, w, 34); c.fillStyle = '#6a2bd9'; c.fillRect(0, 100, w, 54); }) }), R = xmas ? .032 : .036;
  for (let i = -1; i <= 1; i++) stumps.push({ m: add(scene, new THREE.CylinderGeometry(R, R, .72, 12), led), h: V(i * .13, .36, STUMP_Z) });
  if (xmas) for (const s of stumps) { const k = add(s.m, new THREE.TorusGeometry(.06, R, 10, 16, Math.PI), led, .06, .36, 0); k.castShadow = true; }
  else for (const s of stumps) add(s.m, new THREE.ConeGeometry(.058, .13, 14), mat('#e8286b', .4), 0, .42, 0);   // stumps are rockets: get out and they take off
  for (const x of []) { const m = add(scene, new THREE.CapsuleGeometry(.011, .08, 3, 6), led); stumps.push({ m, h: V(x, .735, STUMP_Z), flat: true }); }
  for (let i = -1; i <= 1; i++) add(scene, new THREE.CylinderGeometry(R, R, .72, 8), led, i * .1, .36, -19.2);
  const setStumps = () => { led.emissiveIntensity = 0; for (const s of stumps) { s.m.visible = true; s.m.position.copy(s.h); s.m.rotation.set(0, 0, s.flat ? Math.PI / 2 : 0); s.v = null; } };

  const ball = add(scene, new THREE.SphereGeometry(.09, 18, 14), mat(xmas ? '#fdfdf5' : '#fff0b0', .35, { emissive: xmas ? '#ffffff' : '#ffcf4a', emissiveIntensity: xmas ? .35 : .8 }));
  const sparks = new Sparks(scene, 1.5, 7), dust = new Sparks(scene, .1, 5, 700);

  /* bat poses: hands, then the bat's turn forward (x), sideways (z) and around (y) */
  const P = (x, y, z, a, r, b = 0) => [V(x, y, z), a, r, b];
  const IDLE = P(-.12, .93, -.38, -.12, 0), BACK = P(-.22, 1.17, .02, -2.1, .35);
  const SHOT = {                                   // [ready, hit, end, follow-through seconds]
    loft: [BACK, P(-.06, 1.0, -.58, .12, 0), P(-.32, 1.6, -.5, 2.75, -.5), .24],
    heli: [BACK, P(-.06, .92, -.62, .2, 0), P(-.3, 1.86, -.4, 9.2, -.35), .62],
    pull: [P(-.2, 1.2, -.1, 0, 1.4, -1.5), P(-.3, 1.16, -.5, 0, 1.5, .5), P(-.55, 1.35, -.3, .25, 1.7, 3.7), .3],
    cover: [BACK, P(-.1, 1.02, -.56, .1, .42), P(.05, 1.62, -.6, .9, 2.5, -.3), .28],
    upper: [P(-.2, 1.4, .05, -1.7, .5), P(-.2, 1.42, -.5, .35, 1.15, .2), P(-.2, 1.85, -.35, 1.3, 2.7, 0), .3],
  };
  let shot = SHOT.loft; const off = V(0, 0, 0), offTo = V(0, 0, 0);
  const cur = { h: IDLE[0].clone(), a: IDLE[1], r: 0, b: 0 };
  const mixPose = (p, q, k) => { cur.h.lerpVectors(p[0], q[0], k); cur.a = p[1] + (q[1] - p[1]) * k; cur.r = p[2] + (q[2] - p[2]) * k; cur.b = p[3] + (q[3] - p[3]) * k; };
  const g1 = V(0, 0, 0), el = V(0, 0, 0), sh = V(0, 0, 0);
  function poseBat() {
    bt.position.copy(off); bat.position.copy(cur.h).add(off); bat.rotation.set(cur.a, cur.b, cur.r); bat.updateMatrixWorld();
    arms.forEach((a, i) => { sh.copy(a.s).add(off); gloves[i].getWorldPosition(g1); el.addVectors(sh, g1).multiplyScalar(.5); el.x -= .05; el.y -= .1; el.z += a.z * .5; span(a.up, sh, el); span(a.low, el, g1); });
  }

  /* ---------- one ball at a time ---------- */
  let G = null, st = 'menu', t = 0, T = 1.4, swing = -1, verdict = null, vel = V(0, 0, 0), lineX = 0, frozen = false, clock = 0, fired = false, look = V(0, 1.1, -8), cheer = 0, del, bad = 0, moved = false, fly = null, rt = 9, slow = 1, shake = 0, view = '', last = '', bag = [], hatV = 0;
  const from = V(.3, 2.15, BOWL_Z), bounce = V(0, .06, -5.2), hitAt = V(0, .56, HIT_Z), aim = V(0, 0, 0), ctrl = V(0, 0, 0), dir = V(0, 0, 0), eye = V(0, 0, 0);
  // t = pace, z = where it bounces, y = height at the bat, a1/a2 = arcs, curve = turn in the air
  const BALLS = {
    seedhi: { t: 1, z: -5.2, y: .56, a1: 1.5, a2: .42, trail: '#9fb6ff' },
    tez: { t: .8, z: -2.6, y: .42, a1: .5, a2: .12, trail: '#ff7a1f', name: '🔥 Tez ball' },
    bouncer: { t: 1, z: -8.4, y: 1.3, a1: .9, a2: .75, trail: '#ff5da0', name: '⬆️ Bouncer' },
    ghoomti: { t: 1.16, z: -6, y: .6, a1: 1.9, a2: .5, curve: 1.15, trail: '#59e0a0', name: '🌀 Ghoomti ball' },
    dheemi: { t: 1.42, z: -1.6, y: .7, a1: 4.6, a2: .1, trail: '#ffd35c', name: '🐢 Dheemi ball' },
  };
  const ring = add(scene, new THREE.RingGeometry(.8, 1, 40), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }), 0, 0, 0); ring.castShadow = false;
  const place = side => { bad = side; catcher.visible = spot.visible = !!side; ui.sides(side); };

  function runUp() {
    st = 'run'; t = 0; swing = -1; verdict = null; frozen = false; fired = false; moved = false; fly = null; slow = 1; rt = 9; setStumps(); ball.visible = false; hat.position.y = hatY; hat.rotation.z = 0; hat.visible = true; offTo.set(0, 0, 0);
    if (!bag.length) bag = ['tez', 'bouncer', 'ghoomti', 'dheemi'].sort(() => Math.random() - .5);
    if (G.balls && bag[0] === last) bag.push(bag.shift());                            // never the same ball twice in a row
    last = G.balls ? bag.shift() : 'seedhi'; del = BALLS[last];
    lineX = rnd(-.05, .05); bounce.set(rnd(-.25, .3), .06, del.z); hitAt.set(lineX, del.y, HIT_Z);
    T = G.balls ? clamp((1.14 - G.six * .05 + G.out * .1 + rnd(-.08, .08)) * del.t, .8, 1.9) : 1.35;   // getting out makes the next ball kinder
    shot = SHOT.loft; if (G.balls) { place(Math.random() < .5 ? -1 : 1); catcher.position.set(bad * 7.4, 0, -24); } else place(0);
    ui.status(`Chhakke ${G.six}/${G.need} · Ball ${G.balls + 1}`);
    ui.hint(!G.balls ? 'Ball bat tak aaye, tab tap karo' : G.balls === 1 ? 'Catcher se bacho, khaali side par tap karo' : del.name);
  }
  function flight(s) {                            // s = 0 at release, 1 when it reaches the bat
    const k = (BOWL_Z - bounce.z) / (BOWL_Z - HIT_Z);
    if (s < k) { const u = s / k; ball.position.lerpVectors(from, bounce, u); ball.position.y += del.a1 * 4 * u * (1 - u) * (del.a1 > 3 ? 1 : .25); if (del.curve) ball.position.x += Math.sin(u * Math.PI) * del.curve; }
    else { const u = (s - k) / (1 - k); ball.position.lerpVectors(bounce, hitAt, u); ball.position.y += del.a2 * u * (1 - u); if (del.curve) ball.position.x -= Math.sin(u * Math.PI) * del.curve * .45; }
  }
  function tap(nx) {
    if (st !== 'ball' || swing >= 0) return;
    const side = nx == null ? -bad || 1 : nx < 0 ? -1 : 1;                            // no position (keyboard) = the free side
    if (frozen) { frozen = false; ui.hint(''); swing = 0; verdict = { k: 'six', side }; }
    else if (!G.balls) { ui.hint('Ruko, ball ko paas aane do'); return; }             // first ball teaches, it can't be lost
    else {
      const err = t + SWING_TO_BALL - T, a = Math.abs(err), w = Math.min(.15, .065 + G.out * .022);
      swing = 0; verdict = { k: a <= w ? (side === bad ? 'catch' : 'six') : a <= w + .065 ? 'run' : 'miss', err, side, sweet: a < .032 };
    }
    ui.sides(0); shot = del === BALLS.bouncer ? (side < 0 ? SHOT.pull : SHOT.upper) : del === BALLS.tez ? SHOT.heli : side < 0 ? SHOT.pull : G.balls % 2 ? SHOT.cover : SHOT.loft;
    if (del !== BALLS.bouncer && shot === SHOT.pull && del.y < .5) shot = SHOT.heli;
    offTo.set(0, del === BALLS.bouncer ? .16 : 0, del === BALLS.dheemi ? -.34 : 0);    // hop to a bouncer, step out to a slow one
  }
  const NAME = () => shot === SHOT.heli ? 'HELICOPTER!' : shot === SHOT.pull ? 'PULL SHOT!' : shot === SHOT.upper ? 'UPPER CUT!' : shot === SHOT.cover ? 'COVER SHOT!' : 'CHHAKKA!';
  function launch(to, high, secs, k) { fly = { p: ball.position.clone(), to, d: secs, k }; aim.copy(to); ctrl.addVectors(fly.p, to).multiplyScalar(.5); ctrl.y = Math.max(to.y, 0) + high; dir.subVectors(to, fly.p).setY(0).normalize(); }
  function contact() {
    fired = true; G.balls++; t = 0; rt = 0; navigator.userActivation?.hasBeenActive && navigator.vibrate?.(35); const x = verdict.side;
    sound.crack(); dust.burst(ball.position.x, ball.position.y, ball.position.z, xmas ? 3.6 : 2.5, xmas ? 90 : 60, xmas ? '#ffffff' : '#ffe9a8', .8);
    ring.position.copy(ball.position); shake = calm ? 0 : .13; ui.sides(0); ui.hint('');
    if (verdict.k === 'six') {
      st = 'six'; G.six++; setClock(G.need - G.six); cheer = 1; slow = calm ? 1 : .16; sound.crowd(.8); ui.big(NAME(), 'six'); if (verdict.sweet) ui.hint('Perfect timing!');
      const k = G.six >= G.need ? 'bahar' : ['nishana', 'light', 'crowd'][(G.six - 1) % 3], lamp = lamps.filter(l => l.visible && l.position.z < -70 && l.position.x * x > 8)[0];
      if (k === 'bahar') launch(V(x * 12, 40, -104), 34, 2, k);
      else if (k === 'light' && lamp) { launch(lamp.position.clone(), 20, 1.55, k); fly.lamp = lamp; }
      else if (k === 'nishana') launch(xmas ? V(x * 15, 8.6, -57) : x < 0 ? V(-10, 7, -59) : V(8.5, 6, -59), 24, 1.6, k);
      else launch(V(x * 19, 8, -72), 25, 1.6, 'crowd');
      ui.status(`Chhakke ${G.six}/${G.need} · Ball ${G.balls}`);
    } else if (verdict.k === 'catch') { st = 'catch'; launch(V(catcher.position.x, 4.1, catcher.position.z), 9, 1.25, 'catch'); sound.crowd(.25); }
    else {
      const early = verdict.err < 0, runs = Math.random() < .35 ? 4 : 2; st = 'runs';
      vel.set(x * rnd(9, 13), 2.2, -11); if (runs === 4) vel.multiplyScalar(1.7); sound.crowd(.25);
      ui.big(`${runs} RUN`, 'run'); ui.hint(`${early ? 'Thoda jaldi' : 'Thoda der se'}. Message ke liye chhakka chahiye`);
    }
  }
  function landed() {
    const p = fly.to, k = fly.k; ball.visible = false; shake = calm ? 0 : .5; ui.piece(); sound.chime(G.six); sound.boom(); cheer = 1;
    if (k === 'light') { fly.lamp.visible = false; sound.noise(.5, 5200, .5, 'highpass'); for (let i = 0; i < 160; i++) sparks.emit(p.x, p.y, p.z, rnd(-17, 17), rnd(-8, 14), rnd(0, 14), rnd(.7, 1.9), i % 3 ? '#fff3cf' : '#ffb347'); sparks.burst(p.x, p.y, p.z, 13, 80, '#ffd35c', 1.2); ui.big('LIGHT TOD DI!', 'six'); }
    else if (k === 'nishana') { sparks.burst(p.x, p.y, p.z + 2, 11, 130, PARTY[G.six % 5], 1.3); if (xmas) for (let i = 0; i < 60; i++) sparks.emit(p.x + rnd(-3, 3), p.y + rnd(-5, 2), p.z + 2, rnd(-4, 4), rnd(0, 6), rnd(1, 7), 1.4, '#ffffff'); ui.big(xmas ? 'TREE PAR LAGI!' : aim.x < 0 ? 'GHADI PAR LAGI!' : '2026 PAR LAGI!', 'six'); }
    else if (k === 'crowd') { for (let i = 0; i < 3; i++) sparks.burst(p.x + rnd(-6, 6), p.y + rnd(1, 6), p.z + 2, 10, 90, PARTY[i], 1.3); ui.big('CROWD MEIN GAYI!', 'six'); }
    else { for (let i = 0; i < 6; i++) sparks.burst(p.x * .35 + rnd(-17, 17), rnd(27, 40), -84, rnd(12, 19), 130, PARTY[i % 5], 1.8); ui.big('STADIUM KE BAHAR!', 'six'); }
  }
  function dodge() {                               // a missed bouncer takes the cap, not the wicket
    st = 'dodge'; t = 0; G.balls++; hatV = 5; ui.sides(0); sound.pop(3); sound.crowd(.2); ui.big('TOPI UD GAYI!', 'run'); ui.hint('Bouncer tha. Thoda aur dhyaan se');
  }
  function bowled() {
    st = 'out'; t = 0; G.balls++; G.out++; ui.sides(0); led.emissiveIntensity = 2.2; sound.noise(.18, 3200, .8, 'bandpass'); sound.tone(700, 240, .16, .3, 0, 'square'); sound.sad();
    stumps.forEach(s => { s.v = V(rnd(-1.4, 1.4), rnd(1.6, 4), rnd(.6, 2.2)); s.w = V(rnd(-9, 9), rnd(-3, 3), rnd(-9, 9)); if (!xmas) { s.v.set(rnd(-1, 1), rnd(4, 6), rnd(-5, -3)); s.w.multiplyScalar(.06); } });
    ui.big('OUT!', 'out'); ui.hint(`${!verdict ? 'Tap hi nahi kiya' : verdict.err < 0 ? 'Bahut jaldi maara' : 'Der ho gayi'}. ${G.from || 'Bhejne wale'} ki hansi nahi ruk rahi 😂`);
  }

  const api = {
    scene, camera, tap, nudge: d => tap(d), deck: d => { bag = d; },
    start(need, sender) { G = { need, six: 0, out: 0, balls: 0, from: sender }; setClock(need); bag = []; lamps.forEach(l => { l.visible = true; }); runUp(); },
    menu() { G = null; st = 'menu'; setClock(3); t = 0; setStumps(); ball.visible = false; place(0); fly = null; slow = 1; rt = 9; hat.position.y = hatY; hat.visible = true; offTo.set(0, 0, 0); shot = SHOT.loft; mixPose(IDLE, BACK, 0); bowler.position.set(-.55, 0, -27); },
    score: () => G ? G.balls : 0,
    resize(asp) { camera.aspect = asp; camera.baseFov = asp < .8 ? 56 : 42; camera.fov = camera.baseFov; camera.updateProjectionMatrix(); },
    debug: () => ({ st, t, T, frozen, G, swing, bad, ball: last }),
    update(dt) {
      const real = dt; rt += real; if (slow < 1 && rt > .42) slow = 1; dt *= slow;                                          // slow motion on the hit
      clock += dt; if (!frozen) t += dt; off.lerp(offTo, Math.min(1, dt * 12));
      ring.visible = rt < .35; if (ring.visible) { ring.quaternion.copy(camera.quaternion); ring.scale.setScalar(.1 + rt * 2.6); ring.material.opacity = .6 * (1 - rt / .35); }
      if (st === 'dodge') { hatV -= 9 * dt; hat.position.y += hatV * dt; hat.rotation.z += dt * 9; if (t > 2) runUp(); }
      for (const k in trees) trees[k].rotation.z = fly?.k === 'nishana' && t > fly.d && aim.x * k > 0 ? Math.sin((t - fly.d) * 17) * .16 * Math.exp(-(t - fly.d) * 2.6) : 0;
      if (clock3) { const hit = fly?.k === 'nishana' && t > fly.d ? Math.sin((t - fly.d) * 19) * .2 * Math.exp(-(t - fly.d) * 2.6) : 0; clock3.rotation.z = aim.x < 0 ? hit : 0; oldY.rotation.z = newY.rotation.z = aim.x > 0 ? hit : 0; }
      if (bad) {                                    // the catcher waits, and from ball 3 he may run to the other side
        if (st === 'ball' && !moved && swing < 0 && G.balls > 1 && G.out < 2 && t > T * .16) { moved = true; if (Math.random() < .55) { place(-bad); ui.hint('Catcher bhaga! Side badlo'); sound.pop(5); } }
        const cx = bad * 7.4, dx = cx - catcher.position.x, go = Math.min(1, Math.abs(dx)); catcher.position.x += clamp(dx, -dt * 30, dt * 30); spot.position.set(cx, .06, -24); spot.scale.setScalar(1 + .12 * Math.sin(clock * 9));
        const up = st === 'catch' && fly ? clamp((t - fly.d + .4) / .4, 0, 1) : 0; catcher.position.y = Math.abs(Math.sin(clock * (go > .1 ? 20 : 7))) * (go > .1 ? .5 : .14) + (t < 3 ? Math.sin(up * Math.PI * .5) * .9 : 0); catcher.a1.rotation.z = -.5 - 2 * Math.max(up, go); catcher.a2.rotation.z = .5 + 2 * Math.max(up, go);
      }
      sparks.update(dt); dust.update(dt); snow?.(dt);
      if (!xmas && st !== 'won' && Math.random() < dt * .9) sparks.burst(rnd(-26, 26), rnd(24, 36), -80, rnd(9, 13), 90, PARTY[Math.random() * 5 | 0], 1.6);
      disco?.tick(dt);
      cheer = Math.max(0, cheer - dt * .35); crowdTex.offset.y = Math.sin(clock * 17) * .009 * Math.min(1, cheer * 2); ledTex.offset.x = -clock * .02;
      if (Math.random() < dt * (cheer ? 26 : 3)) { const a = rnd(3.6, 5.8), r = rnd(68, 86); sparks.emit(Math.cos(a) * r, 2.5 + (r - 66) * .75, Math.sin(a) * r - 9, 0, 1, 0, .16, '#fff'); }

      /* bowler */
      const stride = bowler.position.z < -19 ? Math.sin(clock * 13) : 0; let armA = stride * .8;
      if (st === 'run') {
        const u = Math.min(1, t / 1.5); bowler.position.set(-.55, Math.abs(Math.sin(clock * 13)) * .06, -27.5 + u * 8.6); armA = u > .72 ? -(u - .72) / .28 * 3.3 : stride * .9;
        if (u === 1) { st = 'ball'; t = 0; ball.visible = true; ball.scale.setScalar(1); }
      } else if (st === 'ball') { bowler.position.z = Math.min(-17.4, -18.9 + t * 1.6); armA = -3.3 - Math.min(1, t * 3) * 2.4; }
      if (xmas) { bowler.rotation.z = stride * .13; if (st === 'run') bowler.position.y *= 2.6; }
      bowler.l1.rotation.x = stride * .8; bowler.l2.rotation.x = -stride * .8; bowler.a2.rotation.x = armA; bowler.a1.rotation.x = -stride * .8;

      /* ball */
      if (st === 'ball') {
        if (!G.balls && !frozen && swing < 0 && t >= T - SWING_TO_BALL) { frozen = true; ui.hint('AB TAP KARO!', true); }
        if (t < T) flight(t / T);
        else if (verdict && verdict.k !== 'miss' && swing >= SWING_TO_BALL * .6) contact();
        else { const s = (t - T) * (HIT_Z - BOWL_Z) / T, b = del === BALLS.bouncer; ball.position.set(lineX - (b ? s * .3 : 0), del.y + s * (b ? .28 : .02), HIT_Z + s); if (b && s > .3) dodge(); else if (ball.position.z >= STUMP_Z) bowled(); }
        if (st === 'ball' && !frozen) for (let i = 0; i < (del === BALLS.tez ? 4 : 1); i++) dust.emit(ball.position.x + rnd(-.04, .04), ball.position.y + rnd(-.04, .04), ball.position.z - rnd(0, .3), 0, .3, 0, del === BALLS.tez ? .38 : .26, del.trail);
      } else if (st === 'dodge') { ball.position.z += dt * 13; ball.position.y += dt * 2.5;
      } else if (st === 'six' || st === 'catch') {
        const u = Math.min(1, t / fly.d), v = 1 - u; if (t < fly.d) { ball.position.set(v * v * fly.p.x + 2 * v * u * ctrl.x + u * u * aim.x, v * v * fly.p.y + 2 * v * u * ctrl.y + u * u * aim.y, v * v * fly.p.z + 2 * v * u * ctrl.z + u * u * aim.z); const far = camera.position.distanceTo(ball.position); ball.scale.setScalar(clamp(far * .13, 1, 9)); if (far > 26) sparks.emit(ball.position.x, ball.position.y, ball.position.z, 0, 0, 0, .5, '#ffd35c'); else for (let i = 0; i < 3; i++) dust.emit(ball.position.x + rnd(-.07, .07), ball.position.y + rnd(-.07, .07), ball.position.z, 0, 0, 0, .5, i ? '#ffd35c' : '#ff7a1f'); }
        else if (st === 'catch') {
          ball.position.set(catcher.position.x, catcher.position.y + 3.6, catcher.position.z + .5); ball.scale.setScalar(2.6);
          if (!verdict.land) { verdict.land = true; G.out++; sound.sad(); ui.big('CATCH OUT!', 'out'); ui.hint(`Usi side maar diya jahan catcher tha 😂`); ui.status(`Chhakke ${G.six}/${G.need} · Ball ${G.balls}`); }
          if (t > fly.d + 1.7) runUp();
        } else {
          if (!verdict.land) { verdict.land = true; landed(); }
          if (t > fly.d + 1.35) { if (G.six >= G.need) { st = 'won'; t = 0; ui.win(G.balls); } else runUp(); }
        }
      } else if (st === 'runs') {
        vel.y -= 14 * dt; ball.position.addScaledVector(vel, dt);
        if (ball.position.y < .06) { ball.position.y = .06; vel.y *= -.4; vel.multiplyScalar(.985); }
        ball.scale.setScalar(1 + Math.max(0, -ball.position.z * .04)); if (t > 1.9) runUp();
      } else if (st === 'out') {
        ball.position.z += dt * 5; ball.position.y = Math.max(.06, ball.position.y - dt);
        if (!xmas && t > .95 && !verdict?.sky) { (verdict ||= { k: 'none' }).sky = true; stumps.forEach((s, i) => { s.m.visible = false; dust.burst(s.m.position.x, s.m.position.y, s.m.position.z, 5, 60, PARTY[i], .9); }); sound.boom(); }
        if (!xmas) for (const s of stumps) if (s.m.visible) dust.emit(s.m.position.x, s.m.position.y - .4, s.m.position.z, rnd(-.5, .5), -2, 0, .4, '#ffb347');
        for (const s of stumps) { s.v.y += (xmas ? -9.8 : 5) * dt; s.m.position.addScaledVector(s.v, dt); s.m.rotation.x += s.w.x * dt; s.m.rotation.z += s.w.z * dt; if (s.m.position.y < .03) { s.m.position.y = .03; s.v.multiplyScalar(.5); s.v.y = 0; s.w.multiplyScalar(.6); } }
        if (t > 2.5) runUp();
      } else if (st === 'won') { cheer = Math.max(cheer, .6); if (Math.random() < dt * 3.2) { sparks.burst(rnd(-24, 24), rnd(18, 42), -70, rnd(11, 18), 120, PARTY[Math.random() * 5 | 0], 1.8); if (t < 7) sound.boom(); } }

      /* bat */
      if (swing >= 0) {
        swing += dt;
        if (swing < SWING_TO_BALL) mixPose(shot[0], shot[1], (swing / SWING_TO_BALL) ** 1.4);
        else { const u = Math.min(1, (swing - SWING_TO_BALL) / shot[3]); mixPose(shot[1], shot[2], 1 - (1 - u) ** 2); }
      } else if (st === 'run') mixPose(IDLE, BACK, THREE.MathUtils.smoothstep(t, .95, 1.5));
      else if (st === 'menu') { mixPose(IDLE, BACK, .04 + .04 * Math.sin(clock * 5)); }
      if (st === 'won') { offTo.y = Math.abs(Math.sin(clock * 6)) * .22; mixPose(IDLE, SHOT.loft[2], .9 + .1 * Math.sin(clock * 6)); }
      poseBat(); head.rotation.y = .75 + (st === 'six' ? -.5 : 0);

      /* cameras: behind the stumps to play; a six cuts to the batter's front, then rides with the ball or waits where it lands */
      let now = 'play', fov = camera.baseFov;
      if ((st === 'six' || st === 'catch') && !calm) {
        const x = verdict.side; now = rt < .62 && st === 'six' ? 'hero' : fly.k === 'bahar' ? 'bahar' : (fly.k === 'light' || fly.k === 'crowd') && t > fly.d * .5 ? 'land' : 'chase';
        if (now === 'hero') { eye.set(x < 0 ? 1.9 : -2.5, .62, -3.1); tmp.set(-.3, 1.25, -.35); fov = camera.baseFov * .98; }
        else if (now === 'bahar') { eye.set(aim.x * .25, 5.5, -10); tmp.set(aim.x * .35, clamp(ball.position.y * .75, 9, 23), -80); }
        else if (now === 'land') { eye.set(aim.x * .72, aim.y - 1.5, aim.z + 25); tmp.lerpVectors(ball.position, aim, .55); if (t > fly.d) tmp.copy(aim); }
        else { const back = st === 'catch' ? 8.5 : 7; if (t < fly.d) eye.copy(ball.position).addScaledVector(dir, -back); else eye.copy(camera.position); eye.y = Math.max(1.4, t < fly.d ? ball.position.y + 1.5 : eye.y); eye.z = Math.max(eye.z, aim.z + (st === 'catch' ? 9 : 19)); tmp.lerpVectors(ball.position, aim, clamp(t / fly.d, .25, 1)); if (t > fly.d) tmp.copy(aim); }
      } else { eye.set(.5, 2.45, 5); if (st === 'menu') eye.x += Math.sin(clock * .25) * .7; if (st === 'won') tmp.set(0, 7, -40); else tmp.set(-.05, 1, -6); if (st === 'runs') tmp.set(ball.position.x * .5, 1, -8); }
      if (now !== view) { camera.position.copy(eye); look.copy(tmp); camera.fov = fov; camera.updateProjectionMatrix(); view = now; }                       // a real cut
      else { camera.position.lerp(eye, Math.min(1, real * (now === 'play' ? 4 : 14))); look.lerp(tmp, Math.min(1, real * (now === 'play' ? 4 : 12))); }
      if (now === 'hero') camera.position.x += real * .5 * verdict.side;
      shake *= Math.exp(-real * 7); if (shake > .004) camera.position.add(dir.clone().set(rnd(-1, 1), rnd(-1, 1), 0).multiplyScalar(shake * .35));
      camera.lookAt(look); if (Math.abs(camera.fov - fov) > .05) { camera.fov += (fov - camera.fov) * Math.min(1, real * 4); camera.updateProjectionMatrix(); }
    },
  };
  camera.position.set(.5, 2.45, 5); setStumps(); api.menu(); return api;
}
