// The short link: 10 letters after #. The card is locked on this phone, the server keeps only the locked box, the key stays in the link.
const AZ = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';   // no 0/O, 1/l/I
export const CODE = /^[A-HJ-NP-Za-km-z2-9]{10}$/;
const to64 = u => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const from64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const S = (v, n) => typeof v === 'string' ? v.trim().slice(0, n) : '';
export const FN = ['Haldi', 'Mehendi', 'Sangeet', 'Shaadi', 'Reception'];
// only a real Google Maps address may sit behind the map button, checked when the card is made and again when it is opened
export const mapLink = s => {
  const m = typeof s === 'string' && s.match(/https:\/\/\S+/); if (!m || m[0].length > 300) return '';
  try { const u = new URL(m[0]), h = u.hostname, g = /^(www\.|maps\.)?google\.(com|co\.in)$/.test(h); return !u.username && !u.port && (h === 'maps.app.goo.gl' || (h === 'goo.gl' && u.pathname.startsWith('/maps/')) || (g && (h.startsWith('maps.') || u.pathname.startsWith('/maps')))) ? u.href : ''; } catch { return ''; }
};
const DAY = /^20\d\d-[01]\d-[0-3]\d$/, TIME = /^[0-2]\d:[0-5]\d$/;
// one card = names, place, WhatsApp number, Ganesh line on or off, functions as [which, day, time] plus [place, map link] when it is somewhere else
export const pack = o => to64(new TextEncoder().encode(JSON.stringify(['sc1', o.a, o.b, o.place, o.phone, o.om ? 1 : 0, o.fn.map(f => [FN.indexOf(f.name), f.day, f.time, ...(f.place ? [f.place, f.map || ''] : [])]), o.map || ''])));
export const unpack = s => {
  try {
    const v = JSON.parse(new TextDecoder().decode(from64(s))); if (!Array.isArray(v) || v[0] !== 'sc1' || !Array.isArray(v[6])) return null;
    const fn = v[6].slice(0, 5).filter(f => Array.isArray(f) && FN[f[0]] && DAY.test(f[1])).map(f => ({ name: FN[f[0]], day: f[1], time: TIME.test(f[2]) ? f[2] : '', place: S(f[3], 90), map: mapLink(f[4]) }));
    const o = { a: S(v[1], 18), b: S(v[2], 18), place: S(v[3], 90), phone: /^\d{10,15}$/.test(v[4]) ? v[4] : '', om: !!v[5], fn, map: mapLink(v[7]) }; return o.a && o.b && fn.some(f => f.name === 'Shaadi') ? o : null;
  } catch { return null; }
};
const newCode = () => { let c = ''; while (c.length < 10) for (const n of crypto.getRandomValues(new Uint8Array(16))) if (n < AZ.length * 4 && c.length < 10) c += AZ[n % AZ.length]; return c; };
async function keys(code) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']);
  const b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode('confuse-coder-shaadi'), iterations: 100000 }, base, 384));
  return { id: to64(b.slice(0, 16)), key: await crypto.subtle.importKey('raw', b.slice(16), 'AES-GCM', false, ['encrypt', 'decrypt']) };
}
const ask = (q, o) => fetch('/api/wish' + q, { ...o, signal: AbortSignal.timeout(7000) });
export async function saveShort(o) {
  const code = newCode(), { id, key } = await keys(code), iv = crypto.getRandomValues(new Uint8Array(12));
  const box = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(pack(o)))), all = new Uint8Array(12 + box.length); all.set(iv); all.set(box, 12);
  const r = await ask('', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ i: id, d: to64(all) }) }); if (!r.ok) throw new Error('save ' + r.status);
  return code;
}
export async function openShort(code) {              // the card, or null when there is none; throws when the net fails
  const { id, key } = await keys(code), r = await ask('?i=' + id); if (r.status === 404) return null; if (!r.ok) throw new Error('open ' + r.status);
  const all = from64((await r.json()).d); return unpack(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, key, all.slice(12))));
}
