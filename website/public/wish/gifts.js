// Gift Catch. Move the basket: catch gifts, chocolates, roses and teddies, stay away from the bombs. It keeps getting faster.
import * as THREE from 'three';
import { Sparks, PARTY, sound, mat, canvasTex, skyTex, glow, add, rnd, clamp, santaHat, xmasTree, snowfall, goldSign, balloons, sleigh, clockFace, danceFloor, hotAirBalloon } from './common.js';

const PER_PIECE = 5, BASKET_Y = -2.75, TOP = 5.6;

export function createGifts(ui, xmas) {
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(48, 1, .1, 200);
  scene.background = xmas ? skyTex('#07122e', '#12305c', '#2f6a8c', '#9cc7d6') : skyTex('#0b0a2a', '#2b1a55', '#7a2f6b', '#e0707a');
  scene.add(new THREE.HemisphereLight('#ffeaf4', '#6a4a80', 1.9));
  const key = new THREE.DirectionalLight('#fff1dc', 2.8); key.position.set(4, 9, 9); scene.add(key);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.002; Object.assign(key.shadow.camera, { left: -7, right: 7, top: 8, bottom: -7, near: 1, far: 30 });

  /* rooftop with fairy lights and a soft city behind */
  const tiles = canvasTex(512, 512, (x, w, h) => {
    x.fillStyle = xmas ? '#c3d6e8' : '#8d5c62'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = xmas ? `hsl(${rnd(205, 215)} ${rnd(35, 45)}% ${rnd(80, 90)}%)` : `hsl(${rnd(345, 358)} ${rnd(20, 28)}% ${rnd(42, 50)}%)`; x.fillRect(i * 128 + 3, j * 128 + 3, 122, 122); }
  });
  tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(9, 5);
  const disco = xmas ? null : danceFloor(24, 12, .9);
  const floor = add(scene, new THREE.PlaneGeometry(36, 18), xmas ? mat('#fff', .75, { map: tiles }) : new THREE.MeshStandardMaterial({ map: disco, roughness: .4, emissive: '#fff', emissiveMap: disco, emissiveIntensity: .3 }), 0, -4.3, -3); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  const wall = add(scene, new THREE.BoxGeometry(36, 1.7, .5), mat(xmas ? '#8f3a3f' : '#a9707a', .9), 0, -3.4, -8); wall.receiveShadow = true; add(scene, new THREE.BoxGeometry(36, .18, .8), mat(xmas ? '#ffffff' : '#d9a3a0', .8), 0, -2.5, -8);
  const city = canvasTex(2048, 512, (x, w, h) => {
    x.clearRect(0, 0, w, h);
    for (const [c, hh, lit] of xmas ? [['#234a70', .8, .2], ['#13274a', .55, .4]] : [['#5b2c62', .8, .2], ['#2c1a45', .55, .4]]) for (let px = 0; px < w;) {
      const bw = rnd(50, 130), bh = h * hh * rnd(.5, 1); x.fillStyle = c; x.fillRect(px, h - bh, bw + 1, bh);
      for (let wy = h - bh + 14; wy < h; wy += 22) for (let wx = px + 9; wx < px + bw - 12; wx += 18) if (Math.random() < lit) { x.fillStyle = Math.random() < .8 ? '#ffd08a' : '#ffe9f3'; x.fillRect(wx, wy, 8, 11); }
      px += bw;
    }
  });
  add(scene, new THREE.PlaneGeometry(70, 16), new THREE.MeshBasicMaterial({ map: city, transparent: true }), 0, 1.5, -26).castShadow = false;
  const bulbs = [];
  for (const [y, z, sag] of [[5.1, -4, 1.1], [4.3, -7, 1.3]]) for (let i = 0; i <= 28; i++) {
    const x = (i - 14) * .62, u = (((x + 60) % 4.4) / 4.4) * 2 - 1, g = glow(PARTY[i % 5], .75); g.position.set(x, y - sag * (1 - u * u) * .5, z); g.ph = i; scene.add(g); bulbs.push(g);
    add(scene, new THREE.SphereGeometry(.06, 8, 8), new THREE.MeshBasicMaterial({ color: '#fff6dd' }), x, g.position.y, z).castShadow = false;
  }

  /* basket */
  const weave = canvasTex(256, 128, (x, w, h) => {
    x.fillStyle = '#7d4a20'; x.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 16; c++) { const g = x.createLinearGradient(0, r * 16, 0, r * 16 + 16); g.addColorStop(0, '#a8662d'); g.addColorStop(.45, '#eebb72'); g.addColorStop(1, '#8f5423'); x.fillStyle = g; x.fillRect(c * 32 + (r % 2 ? -16 : 0) + 1, r * 16 + 1, 29, 14); }
  });
  weave.wrapS = THREE.RepeatWrapping; weave.repeat.x = 2;
  const basket = new THREE.Group(); scene.add(basket);
  add(basket, new THREE.LatheGeometry([[.6, -.5], [.72, -.2], [.84, .15], [.9, .42]].map(p => new THREE.Vector2(...p)), 40), mat('#fff', .8, { map: weave, side: THREE.DoubleSide }));
  add(basket, new THREE.CylinderGeometry(.6, .6, .06, 30), mat('#7d4a20'), 0, -.48, 0);
  const rim = add(basket, new THREE.TorusGeometry(.9, .075, 10, 44), mat('#d8964b', .6), 0, .43, 0); rim.rotation.x = Math.PI / 2;
  const ribbon = mat(xmas ? '#1f8a45' : '#e8286b', .35), heartS = new THREE.Shape(); heartS.moveTo(0, -.5); heartS.bezierCurveTo(-.9, .1, -.45, .75, 0, .32); heartS.bezierCurveTo(.45, .75, .9, .1, 0, -.5);
  const band = add(basket, new THREE.CylinderGeometry(.835, .765, .16, 40, 1, true), ribbon, 0, .02, 0); band.scale.set(1.02, 1, 1.02);
  const heartG = new THREE.ExtrudeGeometry(heartS, { depth: .16, bevelSize: .07, bevelThickness: .07, bevelSegments: 4, curveSegments: 16 });
  add(basket, heartG, mat('#ff4d8d', .25), 0, .02, .82).scale.setScalar(.34);

  if (xmas) {
    const sn = mat('#f4faff', 1);
    for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, q = add(basket, new THREE.SphereGeometry(rnd(.09, .15), 10, 8), sn, Math.cos(a) * .9, .5, Math.sin(a) * .9); q.scale.y = .65; }
    for (let i = 0; i < 30; i++) { const q = add(scene, new THREE.SphereGeometry(rnd(.35, .75), 12, 8), sn, (i - 15) * .5, -2.42, -7.8 + rnd(-.1, .15)); q.scale.y = .45; }
    for (const [x, z, r] of [[-3, -3.4, 1.1], [3.1, -3.8, 1.2], [-1.4, -6.6, 1], [.8, -7, 1.3], [2.2, -1.6, .5], [-2.4, -.8, .5]]) { const q = add(scene, new THREE.SphereGeometry(r, 18, 12), sn, x, -4.35, z); q.scale.y = .45; q.receiveShadow = true; }
    const h = santaHat(basket, 1.5); h.position.set(-.8, .62, .35); h.rotation.set(.1, .4, .45);
    xmasTree(scene, -2.5, -4.3, -5.2, 1.45, 1.1); xmasTree(scene, 2.7, -4.3, -6, 1.25, 1.1);
  }
  if (!xmas) { add(scene, new THREE.BoxGeometry(2.5, 6.5, 1), mat('#3a2a78', .8), 0, -.9, -9.2); add(scene, new THREE.ConeGeometry(2, 1.5, 4), mat('#ffc93c', .4), 0, 3.1, -9.2).rotation.y = Math.PI / 4; balloons(scene, -2.6, -4.3, -5.4, 1.35); balloons(scene, 2.75, -4.3, -5.8, 1.25); }
  const snow = snowfall(scene, { w: 7, y0: -5, y1: 7, z0: -10, z1: 2.5, size: xmas ? .16 : .1, n: xmas ? 620 : 150, color: xmas ? '#ffffff' : '#ffd35c' });

  const clock3 = xmas ? null : clockFace(scene, 0, 1.15, -8.6, 2.3), oldY = xmas ? null : goldSign(scene, '2026', 0, -1.3, -7.5, 3), newY = xmas ? null : goldSign(scene, '2027', 0, -1.3, -7.5, 3);
  const setClock = min => { if (!clock3) return; clock3.set(min); oldY.visible = min > 0; newY.visible = min === 0; };
  const sled = xmas ? sleigh(scene) : hotAirBalloon(scene); { sled.scale.setScalar(.82); sled.position.set(0, 3.0, -.6); }

  /* things that fall */
  const wrap = (a, b) => canvasTex(128, 128, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.arc(i * 32 + (j % 2 ? 24 : 8), j * 32 + 16, 5.5, 0, 7); x.fill(); } });
  const papers = [wrap('#ff6fae', '#fff'), wrap('#7b61ff', '#ffe27a'), wrap('#22b8a6', '#fff')].map(m => mat('#fff', .5, { map: m }));
  const gold = mat('#f2bf4a', .25, { metalness: .55 }), choco = mat('#5a2d18', .35), rose = mat('#e01e44', .5), leaf = mat('#2f8f46', .7), fur = mat('#b87a48', .95), fur2 = mat('#ecc99b', .95), black = mat('#1a1420', .3);
  const stripes = canvasTex(256, 64, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#e01e2e'; for (let i = -1; i < 9; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32 + 16, 0); x.lineTo(i * 32 + 48, h); x.lineTo(i * 32 + 32, h); x.fill(); } });
  const make = {
    gift(g) {
      const p = papers[Math.random() * 3 | 0]; add(g, new THREE.BoxGeometry(.8, .62, .8), p); add(g, new THREE.BoxGeometry(.88, .16, .88), p, 0, .34, 0);
      add(g, new THREE.BoxGeometry(.17, .82, .9), gold, 0, .02, 0); add(g, new THREE.BoxGeometry(.9, .82, .17), gold, 0, .02, 0);
      for (const s of [-1, 1]) { const b = add(g, new THREE.TorusGeometry(.14, .05, 8, 18), gold, s * .15, .55, 0); b.rotation.z = s * .5; b.scale.y = .75; }
    },
    chocolate(g) {
      add(g, new THREE.BoxGeometry(.66, .95, .13), choco); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) add(g, new THREE.BoxGeometry(.27, .2, .08), choco, i * .3 - .15, .33 - j * .24, .08);
      add(g, new THREE.BoxGeometry(.72, .52, .19), mat('#6d2fa0', .35), 0, -.24, 0); add(g, new THREE.BoxGeometry(.73, .07, .2), gold, 0, .05, 0); add(g, heartG, gold, 0, -.24, .1).scale.setScalar(.24);
    },
    rose(g) {
      add(g, new THREE.SphereGeometry(.17, 14, 12), rose, 0, .42, 0);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) { const a = i * 1.257 + r * .6, d = .1 + r * .08, p = add(g, new THREE.SphereGeometry(.17 + r * .025, 12, 10), rose, Math.cos(a) * d, .42 - r * .055, Math.sin(a) * d); p.scale.set(1, 1.05, .32); p.rotation.y = -a + Math.PI / 2; p.rotation.order = 'YXZ'; p.rotation.x = .25 + r * .25; }
      add(g, new THREE.CylinderGeometry(.03, .03, .85, 8), leaf, 0, -.15, 0); for (const s of [-1, 1]) { const l = add(g, new THREE.SphereGeometry(.16, 12, 8), leaf, s * .17, -.15 + s * .07, 0); l.scale.set(1, .4, .2); l.rotation.z = s * .5; }
    },
    candy(g) {
      const pts = [...Array(9)].map((_, i) => new THREE.Vector3(0, -.6 + i * .11, 0)).concat([...Array(9)].map((_, i) => { const a = Math.PI - i / 8 * Math.PI; return new THREE.Vector3(.2 + Math.cos(a) * .2, .32 + Math.sin(a) * .2, 0); }));
      add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, .085, 12), mat('#fff', .3, { map: stripes }));
    },
    popper(g) {
      const c = add(g, new THREE.ConeGeometry(.3, .85, 22), papers[1], 0, -.1, 0); c.rotation.z = Math.PI; add(g, new THREE.TorusGeometry(.3, .04, 8, 24), gold, 0, .32, 0).rotation.x = Math.PI / 2;
      for (let i = 0; i < 9; i++) { const b = add(g, i % 2 ? new THREE.SphereGeometry(.06, 8, 8) : new THREE.BoxGeometry(.11, .11, .03), mat(PARTY[i % 5], .4), rnd(-.38, .38), rnd(.45, .85), rnd(-.2, .2)); b.rotation.set(rnd(0, 3), rnd(0, 3), 0); }
    },
    star(g) {
      const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .26 : .54; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
      add(g, new THREE.ExtrudeGeometry(s, { depth: .12, bevelSize: .06, bevelThickness: .08, bevelSegments: 4 }), gold, 0, 0, -.06);
    },
    teddy(g) {
      const b = (r, m, x, y, z) => add(g, new THREE.SphereGeometry(r, 18, 14), m, x, y, z);
      b(.34, fur, 0, -.2, 0); b(.22, fur2, 0, -.2, .17); b(.28, fur, 0, .3, .03); b(.12, fur2, 0, .23, .26); b(.045, black, 0, .28, .37);
      for (const s of [-1, 1]) { b(.1, fur, s * .22, .52, 0); b(.055, fur2, s * .22, .52, .07); b(.035, black, s * .1, .37, .28); b(.12, fur, s * .33, -.08, .1); b(.14, fur, s * .2, -.48, .13); b(.07, fur2, s * .2, -.48, .25); }
      add(g, heartG, ribbon, 0, -.12, .36).scale.setScalar(.2);
    },
    bomb(g) {
      add(g, new THREE.SphereGeometry(.42, 24, 18), black); add(g, new THREE.CylinderGeometry(.13, .15, .14, 14), mat('#5b5566', .4), 0, .43, 0);
      add(g, new THREE.CylinderGeometry(.028, .028, .26, 8), mat('#e8d3a4'), .04, .6, 0).rotation.z = -.3;
      const r = add(g, new THREE.TorusGeometry(.43, .045, 8, 34), mat('#ff3b30', .4, { emissive: '#ff2414', emissiveIntensity: .9 })); r.rotation.x = Math.PI / 2;
    },
  };
  const GOOD = ['gift', 'chocolate', ...(xmas ? ['candy'] : ['popper', 'star']), 'teddy'], pool = {};
  const sparks = new Sparks(scene, .16, 5), sky = new Sparks(scene, .5, 1.6, 1200);
  const take = k => { const g = (pool[k] ||= []).pop() || (() => { const n = new THREE.Group(); make[k](n); n.kind = k; return n; })(); scene.add(g); return g; };
  const free = g => { scene.remove(g); pool[g.kind].push(g); };

  /* ---------- play ---------- */
  let G = null, items = [], st = 'menu', t = 0, next = 0, want = 0, half = 2, clock = 0, shake = 0;
  const speed = () => Math.min(14, 7.2 + G.caught * .45) * (G.soft ? .72 : 1) * .8;
  const status = () => ui.status(`Catch ${G.got}/${PER_PIECE} · ${'❤️'.repeat(G.life)}${'🖤'.repeat(3 - G.life)}`);
  function spawn() {
    const bomb = G.caught > 1 && Math.random() < Math.min(.42, .28 + G.caught * .014) && G.lastBomb < 2; G.lastBomb = bomb ? G.lastBomb + 1 : 0;
    const g = take(bomb ? 'bomb' : GOOD[Math.random() * 4 | 0]); let x; const pickX = () => { do { x = rnd(-half, half); } while (Math.abs(x - G.lastX) < half * .35); G.lastX = x; }; pickX();
    if (sled) { x = sled.position.x; sled.to = G.lastX; }          // Santa drops it from the sleigh, then flies to the next spot
    g.position.set(x, sled ? 2.55 : TOP, 0); g.rotation.set(rnd(-.2, .2), rnd(-.5, .5), rnd(-.35, .35)); g.v = speed() * rnd(.9, 1.12); g.w = rnd(-1.6, 1.6); g.vx = G.caught > 2 ? rnd(-2.2, 2.2) * (G.soft ? .5 : 1) : 0; g.born = clock; items.push(g);   // later ones are thrown sideways
  }
  function catchIt(g) {
    const p = g.position;
    if (g.kind === 'bomb') {
      G.life--; shake = .5; sound.boom(); sparks.burst(p.x, p.y, .5, 6, 90, '#ff7a2e', .9); navigator.userActivation?.hasBeenActive && navigator.vibrate?.(120);
      ui.big('DHADAAM!', 'out'); ui.hint(G.life ? 'Bomb se bacho!' : ''); status();
      if (!G.life) { st = 'over'; t = 0; items.forEach(free); items = []; ui.hint(`Tokri gayi! ${G.from || 'Bhejne wale'} ki hansi nahi ruk rahi 😂`); }
      return;
    }
    G.caught++; G.total++; G.got++; sound.pop(G.got); sparks.burst(p.x, p.y + .2, .6, 3.6, 34, PARTY[G.total % 5], .7); basket.sq = 1; ui.hint('');
    if (G.got >= PER_PIECE) {
      G.got = 0; G.piece++; setClock(G.need - G.piece); ui.piece(); sound.chime(G.piece);
      if (G.piece >= G.need) { st = 'won'; t = 0; items.forEach(free); items = []; ui.big('KHUL GAYA!', 'six'); }
      else ui.big('HISSA KHULA!', 'run');
    }
    if (st === 'play') status();
  }

  const api = {
    scene, camera, tap() {},
    move(nx) { want = nx * (half + .5); }, nudge(d) { want = clamp(want + d, -half, half); },
    start(need, sender) { items.forEach(free); items = []; G = { need, piece: 0, got: 0, caught: 0, total: 0, life: 3, from: sender, lastX: 9, lastBomb: 0 }; st = 'play'; setClock(need); t = 0; next = .7; status(); ui.hint('Ungli se tokri chalao. Gifts pakdo, bomb se bacho'); },
    menu() { items.forEach(free); items = []; G = null; st = 'menu'; next = 0; setClock(3); },
    score: () => G ? G.total : 0,
    resize(asp) { camera.aspect = asp; camera.updateProjectionMatrix(); half = Math.min(3.4, Math.tan(24 * Math.PI / 180) * 11 * asp - .55); },
    debug: () => ({ st, G, half, want, items: items.map(g => ({ k: g.kind, x: g.position.x, y: g.position.y, v: g.v, vx: g.vx || 0, age: clock - g.born, id: g.id })) }),
    update(dt) {
      clock += dt; t += dt; sparks.update(dt); sky.update(dt); snow?.(dt);
      if (sled) {
        const d = (sled.to ?? 0) - sled.position.x, v = clamp(d * 7, -9, 9); sled.position.x += v * dt; sled.position.y = 3.0 + Math.sin(clock * 3) * .1;
        if (Math.abs(d) > .15) sled.dir = d > 0 ? 0 : Math.PI; if (xmas) sled.rotation.y += ((sled.dir ?? 0) - sled.rotation.y) * Math.min(1, dt * 9); else sled.flame.scale.setScalar(.7 + Math.random() * .4); sled.rotation.z = Math.cos(sled.rotation.y) * Math.sin(clock * 3) * .06;
        sled.legs.forEach((l, i) => { l.rotation.z = Math.sin(clock * 12 + (i % 2) * 3.1) * .6; });
        if (Math.random() < dt * 40) sparks.emit(sled.position.x - Math.cos(sled.rotation.y) * .8, sled.position.y - .2 + rnd(-.1, .2), -.6, rnd(-.4, .4), rnd(-.6, 0), 0, .8, Math.random() < .5 ? '#ffe27a' : '#fff');
      }
      disco?.tick(dt);
      for (const b of bulbs) b.material.opacity = .55 + .45 * Math.sin(clock * 2.6 + b.ph * 1.7);
      if (st === 'menu') want = Math.sin(clock * .9) * half * .7;
      const dx = want - basket.position.x; basket.position.x += dx * Math.min(1, dt * 22); basket.rotation.z = clamp(-dx * .25, -.3, .3);
      basket.sq = Math.max(0, (basket.sq || 0) - dt * 5); basket.scale.set(1 + basket.sq * .1, 1 - basket.sq * .14, 1 + basket.sq * .1); basket.position.y = BASKET_Y; basket.rotation.x = .16;

      if (st === 'play' && (next -= dt) <= 0) { spawn(); next = Math.max(.33, .7 - G.caught * .026) * (G.soft ? 1.25 : 1); }
      if (st === 'menu' && (next -= dt) <= 0) { next = .9; G = { caught: 0, lastX: 9, lastBomb: 5 }; spawn(); items.at(-1).v = 2.6; G = null; }
      for (const g of [...items]) {
        const y0 = g.position.y; g.v += dt * 1.6; g.position.y -= g.v * dt; g.position.x += (g.vx || 0) * dt; if (Math.abs(g.position.x) > half) { g.position.x = Math.sign(g.position.x) * half; g.vx *= -1; } g.rotation.y += g.w * dt; g.rotation.z += g.w * .3 * dt;
        if (g.kind === 'bomb') sparks.emit(g.position.x + .08, g.position.y + .75, .1, rnd(-1.5, 1.5), rnd(.5, 3), rnd(0, 1), .3, Math.random() < .5 ? '#ffd35c' : '#ff8a2e');
        const line = BASKET_Y + .55;
        if (y0 > line && g.position.y <= line && Math.abs(g.position.x - basket.position.x) < (g.kind === 'bomb' ? .78 : .9)) {
          items.splice(items.indexOf(g), 1); free(g); if (st === 'menu') basket.sq = 1; else catchIt(g); if (st !== 'play' && st !== 'menu') break;
        } else if (g.position.y < -5) {
          items.splice(items.indexOf(g), 1); free(g);
          if (st === 'play' && g.kind !== 'bomb' && G.got > 0) { G.got--; status(); sound.sad(); ui.hint('Gift gir gaya! Ek kam'); }   // dropping one costs one
        }
      }
      if (st === 'over' && t > 2.4) { G.life = 3; G.got = 0; G.caught = Math.max(0, G.caught - 6); G.soft = true; st = 'play'; next = .4; status(); ui.hint('Chalo, phir se!'); }
      if (st === 'won') {
        if (!G.told && t > 1.4) { G.told = true; ui.win(G.total); }
        if (Math.random() < dt * 3.4) { sky.burst(rnd(-7, 7), rnd(1, 8), -14, rnd(5, 8), 110, PARTY[Math.random() * 5 | 0], 1.7); if (t < 7) sound.boom(); }
      } else if (Math.random() < dt * (xmas ? .35 : 1)) sky.burst(rnd(-9, 9), rnd(4, 8), -20, 5, 70, PARTY[Math.random() * 5 | 0], 1.5);
      shake = Math.max(0, shake - dt); camera.position.set(rnd(-1, 1) * shake * .4, .35 + rnd(-1, 1) * shake * .4, 11); camera.lookAt(0, .1, 0);
    },
  };
  api.menu(); return api;
}
