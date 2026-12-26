import * as T from 'three';
import { makeVeil } from './veil.js';
import { makeRoom } from './room.js';
import { sound } from './sfx.js';
import { makePages } from './pages.js';

const $ = i => document.getElementById(i), cv = $('view'), stage = $('stage'), H = 10, FOV = 34;
let names = { a: 'Aditi', b: 'Kabir', om: true }, live = false;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let gl; try { gl = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch (e) { makePages({ plain: true, openCard() {}, close() {}, again() {}, wake() {} }); throw e; }   // very old phone: names and details open without the veil
gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; gl.toneMapping = T.NeutralToneMapping; gl.toneMappingExposure = 1.05;
const scene = new T.Scene(); scene.background = new T.Color('#4d0710');
const D = H / 2 / Math.tan(FOV * Math.PI / 360), cam = new T.PerspectiveCamera(FOV, .5, 1, 60);
{ // soft window light all around, so the zari has something to shine with
  const e = new T.Scene(), box = (x, y, z, w, h, c, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
  e.background = new T.Color('#5b3a30'); box(-6, 5, 6, 5, 7, '#fff0d8', 7); box(7, 2, 5, 3, 8, '#ffd9b0', 4); box(0, 9, 1, 9, 4, '#ffffff', 3); box(0, -7, 5, 9, 3, '#ff9a4a', 1.2);
  const pm = new T.PMREMGenerator(gl); scene.environment = pm.fromScene(e, .03).texture; scene.environmentIntensity = .55; pm.dispose();
}
const sun = new T.DirectionalLight('#fff1dc', 2.7); sun.position.set(-4.5, 7, 11); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 7, bottom: -7, near: 2, far: 26 }); scene.add(sun, new T.HemisphereLight('#fff3e4', '#b05a3c', .75));

let W = 0, veil, room, t = 0, done = false;
function size(force) {
  const w = stage.clientWidth, h = stage.clientHeight; gl.setPixelRatio(dpr); gl.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  const nw = H * w / h; if (!force && Math.abs(nw - W) / W < .12) return;       // the address bar sliding away must not rebuild the cloth
  W = nw; veil?.free(); room?.free(); room = makeRoom(scene, W, H, names); veil = makeVeil(scene, W, H); done = false; ui();
  room.warm(true); room.update(0, 0); gl.compile(scene, cam); gl.render(scene, cam); room.warm(false);     // prepare everything now, so nothing stops in the middle of the lift
}
const ui = () => { $('hint').classList.toggle('off', done); $('hint').disabled = done; $('next').hidden = true; };
const ray = new T.Raycaster(), plane = new T.Plane(new T.Vector3(0, 0, 1), -1.2), hit = new T.Vector3();
const world = e => { const r = cv.getBoundingClientRect(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam); ray.ray.intersectPlane(plane, hit); return hit; };
let shown = false;
function opened() { done = true; ui(); sound.open(); navigator.vibrate?.(20); }
cv.addEventListener('pointerdown', e => { sound.start(); const w = world(e); if (veil.take(w.x, w.y)) { cv.setPointerCapture(e.pointerId); $('hint').classList.add('off'); sound.touch(); } });
cv.addEventListener('pointermove', e => { if (!veil.held) return; const w = world(e); veil.move(w.x, w.y, e.timeStamp); sound.drag(veil.speed * .3); });
const end = e => { if (!veil.held) return; if (veil.drop(e.timeStamp)) opened(); else $('hint').classList.remove('off'); };
cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
$('hint').onclick = () => { if (done) return; sound.start(); veil.lift(); opened(); };
const again = () => { clearTimeout(nextT); done = shown = false; room.petals(false); room.write(false); veil.reset(); ui(); };
let nextT = 0;
let last = 0, slow = 16, late = 0, dpr = Math.min(devicePixelRatio, 2), push = 0;
function tick(dt) {
  t += dt; veil.step(dt); veil.draw(); room.update(t, dt);
  if (!shown && done && veil.progress > .72) { shown = true; room.petals(!calm); room.swing(); room.write(true); nextT = setTimeout(() => { $('next').hidden = !done; }, 2600); }
  const s = calm ? 0 : 1, p = Math.max(0, Math.min(1, veil.progress)); push += (p - push) * Math.min(1, dt * 3);
  cam.position.set(Math.sin(t * .45) * .45 * s, Math.sin(t * .33) * .2 * s, D * (1.03 - .05 * push * s)); cam.lookAt(0, 0, 0); gl.render(scene, cam);
}
function pace(ms) {                                                  // a slow phone gets fewer pixels, never a jerky veil
  slow += (ms - slow) * .04; if (slow > 18.6 && ++late > 12 && dpr > 1.3) { dpr = Math.max(1.3, dpr - .35); size(false); late = 0; slow = 16; }
}
const fonts = Promise.race([Promise.all(['Aditi', 'श्री'].map(s => document.fonts.load('60px "Rozha One"', s))), new Promise(r => setTimeout(r, 3000))]);
let made = '';
async function openCard(o) {                                          // called for a guest, and for "Khud dekho"
  await fonts; const key = o.a + '|' + o.b + '|' + o.om; names = o; live = true; last = 0;
  if (!W || key !== made) { if (!W) sound.ready(); made = key; size(true); } else again();
}
addEventListener('resize', () => { if (live) size(false); });
window.__card = { tick, get ready() { return live && !!W; }, get dpr() { return dpr; }, get veil() { return veil; }, gl };
makePages({ openCard, close() { live = false; clearTimeout(nextT); }, again, wake: () => sound.start() });
requestAnimationFrame(function loop(n) { if (live && W && !window.__manual) { const ms = last ? n - last : 16; if (ms < 200) pace(ms); tick(Math.min(.05, ms / 1000)); last = n; } requestAnimationFrame(loop); });
