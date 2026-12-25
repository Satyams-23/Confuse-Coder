// Screens, the link, and switching between the two games.
import * as THREE from 'three';
import { sound } from './common.js';
import { createCricket } from './cricket.js';
import { createGifts } from './gifts.js';

const $ = id => document.getElementById(id);
const GAMES = {
  c: { create: createCricket, how: n => `${n} chhakke maaro, tabhi khulega.`, start: 'Bat uthao', win: n => `${n} ball mein message khola`, share: 'Chhakke maaro, tabhi khulega', reply: n => `Maine ${n} ball mein chhakke maar kar tumhara message khol diya 🏏 ${wish.x === 'x' ? 'Merry Christmas' : 'Happy New Year'}!` },
  g: { create: createGifts, how: n => `${n * 5} gifts pakdo, tabhi khulega.`, start: 'Tokri uthao', win: n => `${n} gifts pakad kar message khola`, share: 'Gifts pakdo, tabhi khulega', reply: n => `Maine ${n} gifts pakad kar tumhara message khol diya 🎁 ${wish.x === 'x' ? 'Merry Christmas' : 'Happy New Year'}!` },
};

/* ---------- message <-> long link. The whole message sits after #: still opens old links, and is the backup when the short one can't be made ---------- */
const pack = o => {
  let s = ''; new TextEncoder().encode(JSON.stringify([o.g + o.x, o.to, o.from, o.a, o.b])).forEach(c => s += String.fromCharCode(c));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const unpack = s => {
  try {
    const raw = atob(s.replace(/-/g, '+').replace(/_/g, '/')), v = JSON.parse(new TextDecoder().decode(Uint8Array.from(raw, c => c.charCodeAt(0))));
    if (!Array.isArray(v) || v.length !== 5 || v.some(x => typeof x !== 'string') || !v[4].trim()) return null;
    return { g: v[0][0] === 'g' ? 'g' : 'c', x: v[0][1] === 'x' ? 'x' : 'n', to: v[1].slice(0, 24), from: v[2].slice(0, 24), a: v[3].slice(0, 110), b: v[4].slice(0, 80) };
  } catch { return null; }
};
/* ---------- short link: 10 letters after #. The message is locked here, the server keeps only the locked box, the key stays in the link ---------- */
const AZ = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789', CODE = /^[A-HJ-NP-Za-km-z2-9]{10}$/;   // no 0/O, 1/l/I
const to64 = u => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), from64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const newCode = () => { let c = ''; while (c.length < 10) for (const n of crypto.getRandomValues(new Uint8Array(16))) if (n < AZ.length * 4 && c.length < 10) c += AZ[n % AZ.length]; return c; };
async function keys(code) {                          // one slow step from the code gives both the shelf number and the key
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']);
  const b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode('confuse-coder-wish'), iterations: 100000 }, base, 384));
  return { id: to64(b.slice(0, 16)), key: await crypto.subtle.importKey('raw', b.slice(16), 'AES-GCM', false, ['encrypt', 'decrypt']) };
}
const ask = (q, o) => fetch('/api/wish' + q, { ...o, signal: AbortSignal.timeout(7000) });
async function saveShort(o) {
  const code = newCode(), { id, key } = await keys(code), iv = crypto.getRandomValues(new Uint8Array(12));
  const box = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(pack(o)))), all = new Uint8Array(12 + box.length); all.set(iv); all.set(box, 12);
  const r = await ask('', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ i: id, d: to64(all) }) }); if (!r.ok) throw new Error('save ' + r.status);
  return code;
}
async function openShort(code) {                     // the message, or null when there is none; throws when the net fails
  const { id, key } = await keys(code), r = await ask('?i=' + id); if (r.status === 404) return null; if (!r.ok) throw new Error('open ' + r.status);
  const all = from64((await r.json()).d); return unpack(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, key, all.slice(12))));
}
/* two parts from the opening line, and the real line always comes last */
const split = o => {
  const w = o.a.trim().split(/\s+/).filter(Boolean), n = Math.min(2, w.length), out = [];
  for (let i = 0; i < n; i++) out.push(w.slice(Math.round(i * w.length / n), Math.round((i + 1) * w.length / n)).join(' '));
  return [...out, o.b.trim()];
};

/* ---------- what the games can say on screen ---------- */
let opened = 0;
const ui = {
  status: t => { $('status').textContent = t; },
  hint: (t, loud) => { $('hint').textContent = t; $('hint').classList.toggle('loud', !!loud); },
  big(t, kind) { const b = $('big'); b.textContent = t; b.className = ''; void b.offsetWidth; b.className = 'go ' + kind; },
  sides(bad) { const e = $('sides'); e.hidden = !bad; [...e.children].forEach((b, i) => { const c = (i ? 1 : -1) === bad; b.className = c ? 'no' : 'yes'; b.textContent = c ? 'Catcher' : 'Yahan maaro'; }); },
  piece() { const s = $('msg').children[opened++]; if (s) { s.classList.remove('off'); s.removeAttribute('aria-hidden'); } },
  win(n) { while (opened < $('msg').children.length) ui.piece(); $('status').textContent = GAMES[wish.g].win(n); ui.hint(''); $('end').hidden = false; $('play').classList.add('won'); },
};

/* ---------- 3D ---------- */
let renderer = null, game = null; const made = {};
try {
  renderer = new THREE.WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
} catch { /* very old phone: the message still opens, see play() */ }
function resize() { if (!renderer) return; renderer.setSize(innerWidth, innerHeight, false); game?.resize(innerWidth / innerHeight); }
function use(k, x) { $('greet').textContent = x === 'x' ? 'Merry Christmas' : 'Happy New Year 2027'; if (!renderer) return; const g = made[k + x] ||= GAMES[k].create(ui, x === 'x'); if (g !== game) { game = g; g.menu(); } resize(); }
let prev = performance.now();
function loop(now) { const dt = Math.min(.05, (now - prev) / 1000); prev = now; if (game && !window.__manual) { game.update(dt); renderer.render(game.scene, game.camera); } if (!window.__manual) flakes(dt); requestAnimationFrame(loop); }

const view = $('view');
const steer = e => game?.move?.((e.clientX / innerWidth) * 2 - 1);
view.addEventListener('pointerdown', e => { game?.tap((e.clientX / innerWidth) * 2 - 1); steer(e); }); view.addEventListener('pointermove', steer);
addEventListener('keydown', e => {
  if ($('play').hidden || e.target.tagName === 'BUTTON') return;
  if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) game?.tap(); }
  if (e.code === 'ArrowLeft') game?.nudge?.(-.7); if (e.code === 'ArrowRight') game?.nudge?.(.7);
});

/* ---------- snow in front of the Christmas page ---------- */
const snowC = $('flakes'), sx = snowC.getContext('2d'); let bits = [];
function flakes(dt) {
  const xm = document.documentElement.dataset.fest === 'x', INK = ['#ffc93c', '#ff4d8d', '#5ad1ff', '#9d6bff', '#45d483'];
  const on = $('play').hidden, w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2);
  if (snowC.width !== Math.round(w * d) || snowC.height !== Math.round(h * d)) { snowC.width = Math.round(w * d); snowC.height = Math.round(h * d); sx.setTransform(d, 0, 0, d, 0, 0); bits = Array.from({ length: 70 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 1.2 + Math.random() * 2.8, p: Math.random() * 6 })); }
  sx.clearRect(0, 0, w, h); if (!on) return; sx.fillStyle = '#fff';
  for (const b of bits) { b.y += dt * (22 + b.r * 20); b.p += dt; b.x += Math.sin(b.p) * dt * 14; if (b.y > h + 5) { b.y = -5; b.x = Math.random() * w; } sx.globalAlpha = .45 + b.r * .13; if (!xm) { const q = b.r * 2.6, k = Math.cos(b.p * 3); sx.fillStyle = INK[(b.r * 97 | 0) % 5]; sx.save(); sx.translate(b.x, b.y); sx.rotate(b.p); sx.fillRect(-q / 2, -q * k / 2, q, q * k * .7); sx.restore(); continue; } sx.beginPath(); sx.arc(b.x, b.y, b.r, 0, 7); sx.fill(); }
}

/* ---------- screens ---------- */
let wish = null, mine = false, link = '';
const show = id => { for (const s of ['make', 'share', 'intro', 'play']) $(s).hidden = s !== id; $('sound').hidden = id !== 'play'; $('shade').className = id; scrollTo(0, 0); if (id !== 'play') { game?.menu(); sound.hush(); } };
function openIntro(o) {
  wish = o; use(o.g, o.x); const G = GAMES[o.g];
  $('introT').textContent = o.to ? `${o.to}, tumhare liye ek message hai` : 'Tumhare liye ek message hai';
  $('introS').textContent = `${o.from ? o.from + ' ne bheja hai. ' : ''}${G.how(split(o).length)}`; $('start').textContent = G.start; show('intro');
}
function play() {
  sound.wake(); const parts = split(wish), m = $('msg'); m.textContent = ''; opened = 0;
  parts.forEach((p, i) => { const s = document.createElement('span'); s.textContent = p; s.className = 'off' + (i === parts.length - 1 ? ' last' : ''); s.setAttribute('aria-hidden', 'true'); m.append(s, ' '); });
  m.classList.toggle('long', (wish.a + wish.b).length > 70); $('end').hidden = true; $('play').classList.remove('won'); $('big').className = '';
  $('own').textContent = mine ? 'Wapas jao aur link bhejo' : 'Apna message banao, free hai'; $('reply').hidden = mine;
  show('play'); sound.play(wish.x); if (game) game.start(parts.length, wish.from); else ui.win(0);
}
let retry = null; $('start').onclick = () => { if (retry) { const f = retry; retry = null; f(); } else play(); };
$('sound').onclick = () => { sound.setMute(!sound.mute); $('sound').textContent = sound.mute ? '🔇' : '🔊'; $('sound').setAttribute('aria-label', sound.mute ? 'Awaaz chalu karo' : 'Awaaz band karo'); };

/* maker */
let pick = 'c';
const fest = document.documentElement.dataset.fest || 'n';
const NEW = new Date(2027, 0, 1), two = n => String(n).padStart(2, '0');
const greetTop = () => {                                 // the New Year page counts down for real
  const s = Math.floor((NEW - Date.now()) / 1000);
  if (fest === 'x' || s <= 0) { $('fest').textContent = fest === 'x' ? '🎄 Merry Christmas' : '🎆 Happy New Year 2027'; return; }
  const parts = [[Math.floor(s / 86400), 'din'], [Math.floor(s / 3600) % 24, 'ghante'], [Math.floor(s / 60) % 60, 'minute'], [s % 60, 'second']];
  if (!$('fest').children.length) $('fest').innerHTML = '<span class="cdT">2027 aane mein</span>' + parts.map(([, n]) => `<span class="cd"><b></b><small>${n}</small></span>`).join('');
  $('fest').querySelectorAll('.cd b').forEach((e, i) => { e.textContent = two(parts[i][0]); });
};
greetTop(); setInterval(greetTop, 1000);
const choose = k => { pick = k; for (const b of $('games').children) b.setAttribute('aria-pressed', b.dataset.g === k); use(k, fest); };
for (const b of $('games').children) b.onclick = () => choose(b.dataset.g);
const EX = {
  Dost: ['Bhai, bas ek hi wish hai, mere 500 rupaye', 'wapas kar dena 😂'],
  Family: ['Poore saal aap sabne mera itna khayal rakha, isliye', 'is baar party meri taraf se ❤️'],
  Partner: ['Is saal ki sabse achhi cheez na phone thi, na trip,', 'tum the ❤️'],
  Boss: ['Sir, aapko mile khushi, sehat, aur', 'meri chhutti ki application 😄'],
};
Object.keys(EX).forEach(k => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = k; b.setAttribute('aria-pressed', 'false');
  b.onclick = () => { [$('a').value, $('b').value] = EX[k]; if (k !== 'Dost' && k !== 'Partner') $('to').value = k; else if (EX[$('to').value]) $('to').value = ''; for (const c of $('chips').children) c.setAttribute('aria-pressed', c === b); };
  $('chips').append(b);
});
[$('a').placeholder, $('b').placeholder] = EX.Dost;
$('form').onsubmit = e => {
  e.preventDefault(); const val = i => $(i).value.trim(), o = { g: pick, x: fest, to: val('to'), from: val('from'), a: val('a'), b: val('b') };
  const miss = !o.from ? ['from', 'Apna naam likho'] : !o.a ? ['a', 'Message ki shuruaat likho'] : !o.b ? ['b', 'Asli baat likho'] : null;
  $('err').textContent = miss ? miss[1] : ''; if (miss) return $(miss[0]).focus();
  wish = o; makeLink(o); $('shareSub').textContent = GAMES[o.g].how(split(o).length).replace('maaro', 'maarne honge').replace('pakdo', 'pakadne honge'); show('share');
};
let making = 0;
async function makeLink(o) {
  const me = ++making, page = location.href.split('#')[0]; $('wa').disabled = $('copy').disabled = true; $('copy').textContent = 'Link ban raha hai...'; $('link').value = '';
  let end; try { end = await saveShort(o); } catch { end = pack(o); } if (me !== making) return;
  link = page + '#' + end; $('keep').hidden = !CODE.test(end); $('link').value = link; $('wa').disabled = $('copy').disabled = false; $('copy').textContent = 'Link copy karo';
}
const wa = t => open('https://wa.me/?text=' + encodeURIComponent(t), '_blank', 'noopener');
$('wa').onclick = () => wa(`${wish.to ? wish.to + ', t' : 'T'}umhare liye ek message hai 🎆\n${GAMES[wish.g].share}:\n${link}`);
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(link); } catch { $('link').select(); document.execCommand('copy'); } $('copy').textContent = 'Copy ho gaya'; };
$('try').onclick = () => { mine = true; openIntro(wish); }; $('edit').onclick = () => show('make');
$('reply').onclick = () => wa(GAMES[wish.g].reply(game?.score() ?? 0));
$('own').onclick = () => { if (mine) { mine = false; show('share'); } else { history.replaceState(null, '', location.pathname); choose(pick); show('make'); } };

const fresh = () => { history.replaceState(null, '', location.pathname); choose(pick); show('make'); };
function note(title, text, button, f) { $('introT').textContent = title; $('introS').textContent = text; $('start').hidden = !button; $('start').textContent = button; retry = f; show('intro'); }
async function route() {
  const h = location.hash.slice(1), o = h && unpack(h); mine = false; retry = null; $('start').hidden = false;
  if (o) return openIntro(o);
  if (!CODE.test(h)) { choose(pick); return show('make'); }
  note('Message aa raha hai...', '', '', null);
  try { const w = await openShort(h); if (location.hash.slice(1) !== h) return; $('start').hidden = false; w ? openIntro(w) : note('Yeh link nahi khula', 'Link adhoora hai ya purana ho gaya. Bhejne wale se dobara mango.', 'Apna message banao', fresh); }
  catch { if (location.hash.slice(1) === h) note('Internet nahi mila', 'Network check karke dobara try karo.', 'Dobara try karo', route); }
}
document.addEventListener('visibilitychange', () => sound.sleep(document.hidden));
addEventListener('hashchange', route); addEventListener('resize', resize);
if (location.hostname === 'localhost') window.__t = { flakes, get game() { return game; }, step(s) { for (let i = 0; i < s * 60; i++) game.update(1 / 60); renderer.render(game.scene, game.camera); } };
document.fonts.load('800 46px "Baloo 2"').finally(() => { route(); requestAnimationFrame(loop); });
