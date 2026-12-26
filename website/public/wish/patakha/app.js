import * as THREE from 'three';
import { createScene } from './scene.js';
import { SFX } from './sfx.js';
import { Music } from '../music.js';
import { CODE, pack, unpack, saveShort, openShort } from '../link.js';
const $ = id => document.getElementById(id);
const EX = { Dost: 'Bhai, 2027 ki pehli party teri taraf se 😂', Family: 'Aap sab ke bina mera koi saal poora nahi hota ❤️', Partner: 'Phone toot sakta hai, hum nahi ❤️', Boss: 'Sir, naya phone chahiye, isliye increment pakka? 😄' };

/* sound */
let AC = null, tune = null, mute = false, bus = null;
const wake = () => { try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); if (!bus) { bus = AC.createDynamicsCompressor(); bus.connect(AC.destination); } } catch { /* no audio */ } };
const play = k => { (window.__log ||= []).push([k, scene?.state, scene?.t]); if (AC && !mute) SFX[k]?.(AC, bus, AC.currentTime + .005); };

/* 3D */
let scene = null, renderer = null, wish = null, mine = false, link = '';
function onScene(e) {
  play({ lit: 'fuse' }[e] || e);
  if (e === 'lit') { show('fly'); clearTimeout(easyT); }
  if (e === 'hit') { try { navigator.vibrate?.([260, 60, 110, 40, 70]); } catch { /* not allowed */ } document.body.classList.add('shake'); setTimeout(() => document.body.classList.remove('shake'), 500); }
  if (e === 'fall') { show('end'); setTimeout(() => play('wish'), 250); if (AC && !mute) { tune ||= new Music(AC); tune.start('n'); } }
}
try {
  renderer = new THREE.WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' }); renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.2;
} catch { /* very old phone: the message opens without the rocket */ }
const draw = () => renderer.render(scene.scene, scene.camera); draw.canvas = $('view');
const resize = () => { if (!scene) return; renderer.setSize(innerWidth, innerHeight, false); scene.resize(innerWidth / innerHeight); };
let prev = performance.now();
const loop = now => { const dt = Math.min(.05, (now - prev) / 1000); prev = now; if (scene && !window.__manual) scene.update(dt, draw); requestAnimationFrame(loop); };
const at = (e, d) => scene?.point(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2, d);
$('view').addEventListener('pointerdown', e => { wake(); $('view').setPointerCapture?.(e.pointerId); at(e, true); }); $('view').addEventListener('pointermove', e => at(e)); for (const k of ['pointerup', 'pointercancel']) $('view').addEventListener(k, () => scene?.release());

/* screens */
const show = id => { for (const s of ['make', 'share', 'match', 'end']) $(s).hidden = s !== id; $('sound').hidden = id === 'make' || id === 'share'; $('shade').className = id; scrollTo(0, 0); };
let easyT = 0;
function gift(o) {
  wish = o; tune?.stop(); $('darr').textContent = mine ? 'Bas aisa hi hoga 😂' : `Darr gaye${o.to ? ', ' + o.to : ''}? 😂`; $('wish').textContent = o.msg; $('wish').classList.toggle('long', o.msg.length > 80); $('by').textContent = o.from ? '— ' + o.from : '';
  $('own').textContent = mine ? 'Wapas jao aur link bhejo' : 'Ab kisi aur ki screen todo 🧨'; $('reply').hidden = mine;
  if (!scene) return show('end');
  $('mT').textContent = `${o.from || 'Kisi dost'} ne ${o.to ? o.to + ' ke liye' : 'tumhare liye'} patakha bheja hai`; $('mS').textContent = 'Maachis kheencho, batti jalao'; $('easy').hidden = true; scene.reset('match'); show('match'); easyT = setTimeout(() => { $('easy').hidden = false; }, 7000);
}
$('easy').onclick = () => { wake(); scene.light(); };
$('sound').onclick = () => { mute = !mute; if (tune) tune.mute = mute; $('sound').textContent = mute ? '🔇' : '🔊'; $('sound').setAttribute('aria-label', mute ? 'Awaaz chalu karo' : 'Awaaz band karo'); };

/* maker */
const NEW = new Date(2027, 0, 1), two = n => String(n).padStart(2, '0');
const tick = () => { const s = Math.floor((NEW - Date.now()) / 1000); $('count').textContent = s > 0 ? `2027 aane mein ${Math.floor(s / 86400)} din ${two(Math.floor(s / 3600) % 24)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}` : '🎆 2027 aa gaya'; }; tick(); setInterval(tick, 1000);
for (const k of Object.keys(EX)) { const b = document.createElement('button'); b.type = 'button'; b.textContent = k; b.setAttribute('aria-pressed', 'false'); b.onclick = () => { $('msg').value = EX[k]; for (const c of $('chips').children) c.setAttribute('aria-pressed', c === b); }; $('chips').append(b); }
$('msg').placeholder = EX.Dost;
$('form').onsubmit = e => {
  e.preventDefault(); const v = i => $(i).value.trim(), o = { to: v('to'), from: v('from'), msg: v('msg') }, miss = !o.from ? ['from', 'Apna naam likho'] : !o.msg ? ['msg', 'Message likho'] : null;
  $('err').textContent = miss ? miss[1] : ''; if (miss) return $(miss[0]).focus(); wish = o; makeLink(o); show('share');
};
let making = 0;
async function makeLink(o) {
  const me = ++making; $('wa').disabled = $('copy').disabled = true; $('copy').textContent = 'Link ban raha hai...'; $('link').value = '';
  let end; try { end = await saveShort(o); } catch { end = pack(o); } if (me !== making) return;
  link = location.href.split('#')[0] + '#' + end; $('keep').hidden = !CODE.test(end); $('link').value = link; $('wa').disabled = $('copy').disabled = false; $('copy').textContent = 'Link copy karo';
}
const wa = t => open('https://wa.me/?text=' + encodeURIComponent(t), '_blank', 'noopener');
$('wa').onclick = () => wa(`${wish.to ? wish.to + ', t' : 'T'}umhare liye New Year ka patakha 🧨\nMaachis lo aur jala ke dekho:\n${link}`);
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(link); } catch { $('link').select(); document.execCommand('copy'); } $('copy').textContent = 'Copy ho gaya'; };
$('try').onclick = () => { wake(); mine = true; gift(wish); }; $('edit').onclick = () => show('make');
$('reply').onclick = () => wa('Tumhare patakhe ne meri screen tod di 😭😂 Happy New Year 2027!');
const fresh = () => { history.replaceState(null, '', location.pathname); mine = false; tune?.stop(); scene?.reset(); show('make'); };
$('own').onclick = () => { if (!mine) return fresh(); mine = false; tune?.stop(); scene?.reset(); show('share'); };

function note(t, s, b, f) { show('match'); $('mT').textContent = t; $('mS').textContent = s; $('easy').hidden = !b; $('easy').textContent = b; $('easy').onclick = f; }
async function route() {
  const h = location.hash.slice(1), o = h && unpack(h); mine = false; if (o) return gift(o); if (!CODE.test(h)) return fresh();
  scene?.reset(); note('Patakha aa raha hai...', '', '', null);
  try { const w = await openShort(h); if (location.hash.slice(1) !== h) return; if (w) { $('easy').textContent = 'Maachis nahi chal rahi? Yahan dabao'; $('easy').onclick = () => { wake(); scene.light(); }; gift(w); } else note('Yeh link nahi khula', 'Link adhoora hai ya purana ho gaya.', 'Apna patakha banao', fresh); }
  catch { if (location.hash.slice(1) === h) note('Internet nahi mila', 'Network check karo.', 'Dobara try karo', route); }
}
document.addEventListener('visibilitychange', () => { if (AC) document.hidden ? AC.suspend() : AC.resume(); });
addEventListener('hashchange', route); addEventListener('resize', resize);
document.fonts.load('800 46px "Baloo 2"').finally(() => { if (renderer) { scene = createScene($('glass'), onScene); resize(); } if (location.hostname === 'localhost') window.__t = { scene, draw, gift, SFX }; route(); requestAnimationFrame(loop); });
