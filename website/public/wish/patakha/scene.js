// The terrace, the rocket in its bottle, the match, the flight. update(dt) moves everything, nothing here waits on real time.
import * as THREE from 'three';
import { rnd, clamp, mat, canvasTex, skyTex, glow, add, Sparks, PARTY } from '../common.js';
import { Glass } from './glass.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);
export const T = { launch: 1.15, turn: 2.05, dive: 2.75, hit: 3.5 }, DEAD = 1.15, FALL = 2.7;   // seconds after lighting; DEAD and FALL count from the hit
const HOME = V(0, 1.75, 5.1), FUSE = V(.33, 1.0, .12), START = V(0, 1.72, 0);

export function createScene(glassCanvas, on) {
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, .56, .05, 200), glass = new Glass(glassCanvas);
  S.background = skyTex('#050719', '#0c1240', '#2a2468', '#7a3f74', '#d97a55'); S.fog = new THREE.Fog('#2c2560', 16, 75);
  S.add(new THREE.HemisphereLight('#8ea2ff', '#3a2440', 1.15)); const moon = new THREE.DirectionalLight('#c8d4ff', 1.5); moon.position.set(-5, 9, 6); moon.castShadow = true; moon.shadow.mapSize.set(1024, 1024); Object.assign(moon.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); S.add(moon);
  const warm = new THREE.PointLight('#ff9a3c', 0, 9, 1.6); S.add(warm);

  /* terrace */
  const tiles = canvasTex(512, 512, (x, w) => { x.fillStyle = '#8a5a4a'; x.fillRect(0, 0, w, w); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = `hsl(${rnd(10, 20)} 32% ${rnd(33, 42)}%)`; x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } }); tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(3, 3);
  const floor = add(S, new THREE.PlaneGeometry(16, 12), new THREE.MeshStandardMaterial({ map: tiles, roughness: .85 }), 0, 0, 1); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  const wall = mat('#b98f86', .95); for (const [w, d, x, z] of [[16, .3, 0, -4], [.3, 9, -5, 0], [.3, 9, 5, 0]]) { const m = add(S, new THREE.BoxGeometry(w, 1, d), wall, x, .5, z); m.receiveShadow = true; add(S, new THREE.BoxGeometry(w + .12, .1, d + .12), mat('#d9b6a8', .9), x, 1.04, z); }
  const tank = new THREE.Group(); tank.position.set(-2.7, 0, -2.9); S.add(tank); const blk = mat('#1b1c24', .5); add(tank, new THREE.CylinderGeometry(.82, .86, 1.5, 28), blk, 0, 1.15, 0); for (let i = 0; i < 4; i++) add(tank, new THREE.TorusGeometry(.85, .035, 8, 32), blk, 0, .6 + i * .36, 0).rotation.x = Math.PI / 2; add(tank, new THREE.CylinderGeometry(.3, .8, .26, 28), blk, 0, 2.02, 0); add(tank, new THREE.BoxGeometry(1.8, .4, 1.8), mat('#9c7a70', .95), 0, .2, 0);
  const bulbs = []; for (let i = 0; i < 26; i++) { const k = i / 25, x = -5 + k * 10, y = 3.05 - Math.sin(((k * 2) % 1) * Math.PI) * .5, b = glow(['#ffd27a', '#ffb347'][i % 2], .42); b.position.set(x, y, -3.7); S.add(b); add(S, new THREE.SphereGeometry(.045, 8, 8), new THREE.MeshBasicMaterial({ color: '#fff0c2' }), x, y, -3.7); bulbs.push(b); }
  for (const x of [-5, 0, 5]) add(S, new THREE.CylinderGeometry(.025, .025, 2.2, 6), blk, x, 2, -3.7);

  /* city */
  const win = canvasTex(128, 256, (x, w, h) => { x.fillStyle = '#141338'; x.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) for (let j = 0; j < 14; j++) if (Math.random() < .5) { x.fillStyle = ['#ffd98a', '#ffb765', '#cfe0ff', '#8a78c9'][Math.random() * 4 | 0]; x.globalAlpha = rnd(.45, 1); x.fillRect(7 + i * 20, 8 + j * 18, 11, 10); } x.globalAlpha = 1; });
  const towers = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ map: win }), 70), M = new THREE.Matrix4(); for (let i = 0; i < 70; i++) { const a = -1.25 + i / 69 * 2.5, r = rnd(24, 44), h = rnd(4, 13); M.makeScale(rnd(2.4, 4), h, 3); M.setPosition(Math.sin(a) * r, h / 2 - 5, -Math.cos(a) * r); towers.setMatrixAt(i, M); } S.add(towers);
  const stars = new Float32Array(900); for (let i = 0; i < 300; i++) stars.set([rnd(-60, 60), rnd(12, 70), rnd(-70, -50)], i * 3); const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(stars, 3)); S.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#dfe6ff', size: .22, fog: false, transparent: true, opacity: .85 })));

  /* bottle */
  const pts = [[0, 0], [.2, 0], [.215, .03], [.215, .52], [.19, .62], [.085, .8], [.075, .98], [.09, 1], [.09, 1.05], [.07, 1.05]].map(p => new THREE.Vector2(...p));
  const bottle = add(S, new THREE.LatheGeometry(pts, 40), new THREE.MeshPhysicalMaterial({ color: '#2e9c57', roughness: .08, transparent: true, opacity: .62, side: THREE.DoubleSide, clearcoat: 1, emissive: '#0d4a26', emissiveIntensity: .5 }));

  /* rocket, nose along +y, 0 = middle of the body */
  const rocket = new THREE.Group(); S.add(rocket);
  const paper = canvasTex(1024, 512, (x, w, h) => { x.fillStyle = '#d81f2f'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffc93c'; for (const y of [0, h - 52]) x.fillRect(0, y, w, 52); x.fillStyle = '#7a0f1e'; for (const y of [58, h - 66]) x.fillRect(0, y, w, 8); for (let i = 0; i < 2; i++) { x.save(); x.translate(w * (i * .5 + .25), h / 2); x.rotate(-Math.PI / 2); x.fillStyle = '#ffd84d'; x.strokeStyle = '#5e0a16'; x.lineWidth = 22; x.lineJoin = 'round'; x.font = '800 148px "Baloo 2",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.strokeText('2027', 0, 12); x.fillText('2027', 0, 12); x.restore(); } });
  const tube = add(rocket, new THREE.CylinderGeometry(.17, .17, .86, 40, 1), [new THREE.MeshStandardMaterial({ map: paper, roughness: .45 }), mat('#ffc93c'), mat('#5b3a22')]); tube.rotation.y = Math.PI / 2;
  const swirl = canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#ffc93c'; x.fillRect(0, 0, w, h); x.fillStyle = '#d81f2f'; for (let i = 0; i < 6; i++) { const a = i * w / 6; for (const o of [0, -w]) { x.beginPath(); x.moveTo(a + o, h); x.lineTo(a + o + w / 12, h); x.lineTo(a + o + w / 12 + w / 3, 0); x.lineTo(a + o + w / 3, 0); x.fill(); } } });
  add(rocket, new THREE.ConeGeometry(.225, .42, 40), new THREE.MeshStandardMaterial({ map: swirl, roughness: .4, emissive: '#5a2a08', emissiveIntensity: .5 }), 0, .63, 0); add(rocket, new THREE.TorusGeometry(.175, .022, 8, 40), mat('#7a0f1e'), 0, .43, 0).rotation.x = Math.PI / 2;
  add(rocket, new THREE.CylinderGeometry(.021, .021, 2, 8), mat('#d3a566', .8), .0, -.85, -.17);
  const fusePath = new THREE.CatmullRomCurve3([V(0, -.42, .06), V(.1, -.54, .14), V(.22, -.56, .15), FUSE.clone().sub(START)]), fuse = add(rocket, new THREE.TubeGeometry(fusePath, 24, .016, 8), mat('#e9e2cf', .9));
  const ring = glow('#ffd35c', .5); S.add(ring); ring.position.copy(FUSE);

  /* match */
  const match = new THREE.Group(); S.add(match); add(match, new THREE.BoxGeometry(.045, .8, .045), mat('#e8c48c', .85), 0, -.42, 0); add(match, new THREE.SphereGeometry(.052, 14, 12), mat('#3a1712', .9)).scale.y = 1.35;
  const flame = [glow('#ff7a1a', .62), glow('#ffc23d', .36), glow('#ffffff', .15)]; flame.forEach((f, i) => { f.position.y = .13 - i * .035; match.add(f); });

  const sp = new Sparks(S, .13, 3.2), big = new Sparks(S, 1.1, 3, 2200), fire = [glow('#ff8a2a', 1.5), glow('#fff2c0', .7)]; fire.forEach(f => { f.visible = false; S.add(f); });
  /* flight: up, over, a look at you, and down */
  const path = new THREE.CatmullRomCurve3([START, V(0, 4.2, -.6), V(.25, 7.6, -3.2), V(1.15, 9.7, -6.4), V(.35, 10.5, -8.4), V(-1.5, 9.2, -8), V(-2.1, 5.6, -4.6), V(-.75, 2.6, 1.9), V(.06, 1.9, 4.4)], false, 'centripetal');
  const KEY = [[T.launch, 0], [1.45, .055], [T.turn, .43], [2.45, .53], [T.dive, .62], [T.hit, 1]];
  const along = t => { if (t <= KEY[0][0]) return 0; for (let i = 1; i < KEY.length; i++) if (t < KEY[i][0]) { const [a, u] = KEY[i - 1], [b, v] = KEY[i], k = (t - a) / (b - a); return u + (v - u) * (i === 1 ? k * k : i === 5 ? k ** 1.7 : k); } return 1; };
  const look = V(0, 1.35, 0), aim = V(0, 1.35, 0), pos = V(0, 0, 0), dir = V(0, 1, 0), q = new THREE.Quaternion(), hand = V(1, .35, .35), want = V(1, .35, .35);
  let st = 'idle', t = 0, time = 0, held = false, burst = 0, said = {}, party = false;
  const once = (k, f) => { if (!said[k]) { said[k] = 1; f(); } };
  function reset(s = 'idle') { st = s; t = 0; said = {}; held = false; party = false; glass.clear(); rocket.visible = bottle.visible = fuse.visible = true; rocket.position.copy(START); rocket.quaternion.identity(); fuse.geometry.setDrawRange(0, Infinity); fire.forEach(f => f.visible = false); warm.intensity = 0; look.set(0, 1.35, 0); aim.copy(look); cam.position.copy(HOME); want.set(.98, .42, .35); hand.copy(want); }
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(V(0, 0, 1), -.2);
  const api = {
    scene: S, camera: cam, glass, reset, get state() { return st; }, get t() { return t; },
    resize(a) { cam.aspect = a; cam.fov = a < .62 ? 50 : 42; cam.updateProjectionMatrix(); },
    // x, y from -1 to 1. The match sits a little above the finger so the flame stays visible.
    point(x, y, down) { if (st !== 'match') return; if (down) held = true; if (!held) return; ray.setFromCamera({ x, y }, cam); const p = ray.ray.intersectPlane(plane, V(0, 0, 0)); if (p) want.set(clamp(p.x, -1.5, 1.5), clamp(p.y + .3, .1, 3), .2); },
    release() { held = false; }, light() { if (st === 'match') { st = 'fly'; t = 0; on('lit'); } },
    fuseAt() { const p = FUSE.clone().project(cam); return [(p.x + 1) / 2, (1 - p.y) / 2]; },
    // draws the 3D picture, then the broken screen above it
    update(dt, render) {
      time += dt; bulbs.forEach((b, i) => { b.material.opacity = .62 + .3 * Math.sin(time * 2.2 + i * 1.7); });
      const m = st === 'match'; match.visible = m || (st === 'fly' && t < .5); ring.visible = m; ring.scale.setScalar(.34 + .16 * Math.sin(time * 6)); 
      if (m) { hand.lerp(want, 1 - Math.exp(-16 * dt)); match.position.copy(hand); if (!held) match.position.y += Math.sin(time * 2.6) * .035; match.rotation.z = -.5; if (hand.distanceTo(FUSE) < .24) api.light(); }
      if (st === 'fly' && t < .5) { match.position.x += dt * 2.2; match.position.y -= dt * 1.4; }
      flame.forEach((f, i) => { const k = 1 + .13 * Math.sin(time * 31 + i * 2) + .08 * Math.sin(time * 47); f.scale.set([.55, .3, .13][i] * k, [.78, .46, .2][i] * k, 1); });
      if (st === 'match' || match.visible) { warm.position.copy(match.position).add(V(0, .2, .5)); warm.intensity = 5 + Math.sin(time * 30) * .8; }
      if (st === 'fly' || st === 'broken') t += dt;
      if (st === 'fly') {
        if (t < T.launch) { const k = t / T.launch; fusePath.getPoint(1 - k, pos).add(START); fuse.geometry.setDrawRange(0, Math.floor(24 * (1 - k)) * 48); for (let i = 0; i < 5; i++) sp.emit(pos.x, pos.y, pos.z, rnd(-1.3, 1.3), rnd(-.4, 2), rnd(-.6, 1.3), rnd(.15, .5), ['#ffd35c', '#fff', '#ff9a3c'][i % 3]); fire[1].visible = true; fire[1].position.copy(pos); fire[1].scale.setScalar(rnd(.3, .5)); warm.position.copy(pos).add(V(0, 0, .5)); warm.intensity = rnd(5, 9); const j = k ** 3 * .02; rocket.position.set(rnd(-j, j), START.y + rnd(-j, j), 0); cam.position.z = HOME.z - k * .75; }
        else {
          once('launch', () => { on('launch'); fuse.visible = false; }); const u = along(t); path.getPointAt(u, pos); path.getTangentAt(Math.min(u, .999), dir); rocket.position.copy(pos); q.setFromUnitVectors(UP, dir); rocket.quaternion.slerp(q, u < .02 ? 1 : 1 - Math.exp(-22 * dt));
          const tail = pos.clone().addScaledVector(dir, -.55); fire.forEach((f, i) => { f.visible = true; f.position.copy(tail); f.scale.setScalar([1.7, .8][i] * rnd(.8, 1.15)); }); warm.position.copy(tail); warm.intensity = 26;
          for (let i = 0; i < 16; i++) { const v = -rnd(1.5, 5); sp.emit(tail.x + rnd(-.06, .06), tail.y + rnd(-.06, .06), tail.z + rnd(-.06, .06), dir.x * v + rnd(-.9, .9), dir.y * v + rnd(-.9, .9), dir.z * v + rnd(-.9, .9), rnd(.3, 1), ['#ffd35c', '#ff8a2a', '#ff4d2a', '#fff2c0'][i % 4]); }
          if (t > T.turn) once('turn', () => on('turn')); if (t > T.dive - .1) once('dive', () => on('dive'));
          cam.position.z = 4.35 + clamp((t - T.launch) / .6, 0, 1) * .75; aim.copy(pos); if (t > T.dive) aim.lerp(V(0, 1.9, 0), clamp((t - T.dive) / .6, 0, 1)); look.lerp(aim, 1 - Math.exp(-(t > T.dive ? 9 : 7.5) * dt));
          const s = clamp((t - T.dive) / .7, 0, 1) * .05; cam.position.x = rnd(-s, s); cam.position.y = HOME.y + rnd(-s, s);
        }
      }
      cam.lookAt(look); sp.update(dt);
      if (party) { burst -= dt; if (burst <= 0) { burst = rnd(.28, .7); const c = PARTY[Math.random() * 5 | 0]; big.burst(rnd(-7, 7), rnd(23, 32), rnd(-26, -20), rnd(8, 13), 130, c, 1.9); on('pop'); } } big.update(dt);
      render();
      if (st === 'fly' && t >= T.hit) { st = 'broken'; t = 0; rocket.visible = false; fire.forEach(f => f.visible = false); render(); glass.hit(render.canvas, .52, .42); on('hit'); rocket.visible = bottle.visible = false; fire.forEach(f => f.visible = false); warm.intensity = 0; }
      if (st === 'broken' || st === 'done') {
        if (t > .5) once('creak', () => on('creak')); if (t > DEAD) once('die', () => on('die'));
        if (t > FALL - .7 && !party) { party = true; burst = 0; cam.position.set(0, 1.75, 5.1); look.set(0, 9.5, -9); }
        if (t > FALL) once('fall', () => on('fall')); if (st === 'broken' && glass.draw(t, DEAD, FALL)) { st = 'done'; on('done'); }
      }
    },
  };
  reset(); return api;
}
