// The form, the link to send, and what the guest reads after the names.
import { CODE, FN, mapLink, pack, unpack, saveShort, openShort } from './link.js';
import { parts, clock } from './when.js';
const $ = i => document.getElementById(i);
const DEMO = { a: 'Aditi', b: 'Kabir', place: 'Raj Mahal Garden, Jaipur', phone: '', om: true, fn: [{ name: 'Haldi', day: '2027-02-12', time: '10:00' }, { name: 'Sangeet', day: '2027-02-13', time: '19:00' }, { name: 'Shaadi', day: '2027-02-14', time: '20:00' }] };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

export function makePages(api) {
  let card = null, end = '', mine = false, job = 0;
  const base = () => location.href.split(/[?#]/)[0];
  const show = id => { for (const s of ['make', 'share', 'stage', 'note']) $(s).hidden = s !== id; $('more').classList.remove('on'); $('more').inert = true; if (id !== 'stage') api.close(); scrollTo(0, 0); };

  /* ---- form ---- */
  for (const n of FN) {
    const row = el('div', 'fn'), id = 'f' + n, must = n === 'Shaadi', head = el('label', 'fhead'), box = el('input'); box.type = 'checkbox'; box.id = id; box.checked = must; box.disabled = must; head.append(box, el('span', '', n));
    const when = el('div', 'when'), day = el('input'), time = el('input'); day.type = 'date'; time.type = 'time'; day.id = id + 'd'; time.id = id + 't'; day.min = '2026-12-01'; day.max = '2030-12-31'; day.setAttribute('aria-label', n + ' ki tareekh'); time.setAttribute('aria-label', n + ' ka samay'); when.append(day, time); const more = el('div'); more.append(when); more.hidden = !must;
    if (!must) { const at = el('input', 'at'); at.id = id + 'p'; at.maxLength = 600; at.autocomplete = 'off'; at.placeholder = 'Jagah alag hai toh likho (chaho toh)'; at.setAttribute('aria-label', n + ' ki jagah, agar alag hai'); more.append(at); }
    box.onchange = () => { more.hidden = !box.checked; if (box.checked && !day.value) day.value = $('fShaadid').value; }; row.append(head, more); $('fns').append(row);
  }
  const phone = v => { let d = v.replace(/\D/g, ''); if (d.length === 11 && d[0] === '0') d = d.slice(1); return d.length === 10 ? '91' + d : d; };
  // a function's own place: a name, or the text that Google Maps shares (name + link)
  const where = n => { const v = $('f' + n + 'p')?.value.trim() || '', name = v.replace(/https?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim().slice(0, 90); return { place: name, map: mapLink(v), bare: !!v && !name }; };
  const read = () => ({ a: $('a').value.trim(), b: $('b').value.trim(), place: $('place').value.trim(), phone: phone($('phone').value), om: $('om').checked, map: mapLink($('mapurl').value), fn: FN.filter(n => $('f' + n).checked).map(n => ({ name: n, day: $('f' + n + 'd').value, time: $('f' + n + 't').value, ...where(n) })) });
  $('form').onsubmit = e => {
    e.preventDefault(); const o = read(), late = o.fn.find(f => !f.day), bare = o.fn.find(f => f.bare);
    const miss = !o.a ? ['a', 'Pehla naam likho'] : !o.b ? ['b', 'Doosra naam likho'] : late ? ['f' + late.name + 'd', late.name + ' ki tareekh daalo'] : bare ? ['f' + bare.name + 'p', bare.name + ' ki jagah ka naam bhi likho'] : !o.place ? ['place', 'Shaadi ki jagah ka naam likho'] : $('mapurl').value.trim() && !o.map ? ['mapurl', 'Google Maps mein jagah kholo, Share dabao, wahi link yahan daalo'] : $('phone').value.trim() && !/^\d{12,15}$/.test(o.phone) ? ['phone', 'WhatsApp number 10 ank ka likho'] : null;
    $('err').textContent = miss ? miss[1] : ''; if (miss) return $(miss[0]).focus();
    o.fn.sort((x, y) => (x.day + x.time).localeCompare(y.day + y.time)); card = o; save(); show('share');
  };

  /* ---- link ---- */
  const link = () => { const g = $('guest').value.trim().slice(0, 24); return base() + '#' + end + (g ? '~' + encodeURIComponent(g) : ''); };
  const paint = () => { $('link').value = end ? link() : ''; $('copy').textContent = end ? 'Link copy karo' : 'Link ban raha hai...'; };
  async function save() { const me = ++job; end = ''; $('wa').disabled = $('copy').disabled = true; paint(); let x; try { x = await saveShort(card); } catch { x = pack(card); } if (me !== job) return; end = x; $('keep').hidden = !CODE.test(x); $('wa').disabled = $('copy').disabled = false; paint(); }
  $('guest').oninput = paint;
  const wa = (t, to = '') => open(`https://wa.me/${to}?text=${encodeURIComponent(t)}`, '_blank', 'noopener');
  $('wa').onclick = () => { const g = $('guest').value.trim(); wa(`${g ? g + ', a' : 'A'}apke liye shaadi ka card aaya hai.\nGhoonghat uthao aur dekho:\n${link()}`); };
  $('copy').onclick = async () => { try { await navigator.clipboard.writeText(link()); } catch { $('link').select(); document.execCommand('copy'); } $('copy').textContent = 'Copy ho gaya'; };
  $('edit').onclick = () => show('make'); $('try').onclick = () => { api.wake(); mine = true; guest(card, $('guest').value.trim()); };

  /* ---- what the guest sees ---- */
  function guest(o, to) {
    reply(o, to);
    card = o; $('forwho').textContent = to ? to + ', aapke liye' : ''; const w = o.fn.find(f => f.name === 'Shaadi'), d = parts(w.day);
    $('mNames').textContent = `${o.a} aur ${o.b}`; $('mWeek').textContent = d.week; $('mDay').textContent = d.k; $('mMon').textContent = `${d.mon} ${d.y}`;
    const left = Math.round((d.t - new Date().setHours(0, 0, 0, 0)) / 864e5); $('mLeft').textContent = left > 1 ? `Bas ${left} din baaki` : left === 1 ? 'Kal hai' : left === 0 ? 'Aaj hai' : '';
    const go = (p, m) => m || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p), many = o.fn.some(f => f.place);
    $('mFns').replaceChildren(...o.fn.map(f => { const p = parts(f.day), li = el('li'), r = el('div'); r.append(el('b', '', f.name), el('span', '', clock(f.time))); if (many) { r.append(el('span', 'at', f.place || o.place)); if (f.place) { const a = el('a', '', 'Raasta dekho'); a.href = go(f.place, f.map); a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', f.name + ' ka raasta dekho'); r.append(a); } } li.append(el('time', '', `${p.k} ${p.mon.slice(0, 3)}`), r); return li; }));
    $('mPlace').textContent = o.place; $('map').href = go(o.place, o.map); $('map').textContent = many ? 'Shaadi ka raasta dekho' : 'Raasta dekho';
    const z = n => String(n).padStart(2, '0'), day = x => `${x.getFullYear()}${z(x.getMonth() + 1)}${z(x.getDate())}`, [h, m] = (w.time || '0:0').split(':').map(Number), a = new Date(d.t), b = new Date(d.t); if (w.time) { a.setHours(h, m); b.setHours(h + 4, m); } else b.setDate(b.getDate() + 1);
    const full = x => w.time ? `${day(x)}T${z(x.getHours())}${z(x.getMinutes())}00` : day(x);
    $('cal').href = `https://calendar.google.com/calendar/render?action=TEMPLATE&ctz=Asia/Kolkata&dates=${full(a)}/${full(b)}&text=${encodeURIComponent(`${o.a} aur ${o.b} ki shaadi`)}&location=${encodeURIComponent(o.place)}`;
        $('own').textContent = mine ? 'Wapas jao aur link bhejo' : 'Apna card free mein banao'; show('stage'); if (api.plain) return more(true); api.openCard(o);
  }

  /* ---- kitne log aa rahe hain ---- */
  let people = 2, sent = null;
  const step = n => { people = Math.max(1, Math.min(20, n)); $('num').textContent = people; $('minus').disabled = people === 1; $('plus').disabled = people === 20; $('yes').textContent = people === 1 ? 'Haan, main aa raha/rahi hoon' : `Haan, hum ${people} log aa rahe hain`; };
  function reply(o, to) { sent = null; $('rName').value = to; step(2); $('rErr').textContent = ''; $('rsvp').hidden = !o.phone; face(); }
  const face = () => { $('ask').hidden = !!sent; $('done').hidden = !sent; };
  function answer(count) {
    const name = $('rName').value.trim().slice(0, 24); if (!name) { $('rErr').textContent = 'Apna naam likho'; return $('rName').focus(); }
    $('rErr').textContent = ''; if (mine) { $('rErr').textContent = 'Ye sirf preview hai. Guest dabayega toh tumhe WhatsApp aayega.'; return; }
    sent = { name, count }; face(); hello(name, count);
  }
  const hello = (n, c) => wa(c ? `${n}: ${c} log aa rahe hain.\nBadhai ho ${card.a} aur ${card.b}!` : `${n}: nahi aa paayenge.\nBadhai ho ${card.a} aur ${card.b}!`, card.phone);
  $('minus').onclick = () => step(people - 1); $('plus').onclick = () => step(people + 1); $('yes').onclick = () => answer(people); $('no').onclick = () => answer(0);
  $('change').onclick = () => { sent = null; face(); }; $('dWa').onclick = () => hello(sent.name, sent.count);

  const fresh = () => { history.replaceState(null, '', location.pathname); show('make'); };
  const more = on => { $('more').inert = !on; $('more').classList.toggle('on', on); if (on) $('more').scrollTop = 0; };
  const onward = () => { if (!api.forward()) more(true); }; $('next').onclick = onward; $('again').onclick = () => { more(false); api.again(); };
  let y0 = null; $('view').addEventListener('pointerdown', e => { y0 = $('next').hidden ? null : e.clientY; }); $('view').addEventListener('pointermove', e => { if (y0 !== null && y0 - e.clientY > 45) { y0 = null; onward(); } }); $('view').addEventListener('wheel', e => { if (!$('next').hidden && e.deltaY > 10) onward(); }, { passive: true });
  $('own').onclick = () => { if (mine) { mine = false; return show('share'); } fresh(); };

  /* ---- which page to open ---- */
  const note = (t, b, f) => { $('nT').textContent = t; $('nB').hidden = !b; $('nB').textContent = b || ''; $('nB').onclick = f; show('note'); };
  async function route() {
    mine = false; if (new URLSearchParams(location.search).has('demo')) return guest(DEMO, new URLSearchParams(location.search).get('to') || '');
    const [h, g = ''] = location.hash.slice(1).split('~'); let to = ''; try { to = decodeURIComponent(g).trim().slice(0, 24); } catch { /* broken name */ }
    if (!h) return show('make'); const long = unpack(h); if (long) return guest(long, to);
    if (!CODE.test(h)) return note('Ye link adhoora hai. Bhejne wale se poora link phir se maango.', 'Apna card banao', fresh);
    note('Card aa raha hai...'); try { const o = await openShort(h); o ? guest(o, to) : note('Ye card nahi mila. Link galat ho sakta hai ya purana ho gaya hai.', 'Apna card banao', fresh); } catch { note('Internet nahi chal raha. Ek baar phir try karo.', 'Phir try karo', route); }
  }
  addEventListener('hashchange', route); route();
}
