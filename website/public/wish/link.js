// The short link: 10 letters after #. The message is locked on this phone, the server keeps only the locked box, the key stays in the link.
const AZ = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';   // no 0/O, 1/l/I
export const CODE = /^[A-HJ-NP-Za-km-z2-9]{10}$/;
const to64 = u => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const from64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
export const pack = o => to64(new TextEncoder().encode(JSON.stringify(['pn', o.to, o.from, '', o.msg])));
export const unpack = s => {
  try {
    const v = JSON.parse(new TextDecoder().decode(from64(s)));
    if (!Array.isArray(v) || v.length !== 5 || v.some(x => typeof x !== 'string') || !v[4].trim()) return null;
    return { to: v[1].slice(0, 24), from: v[2].slice(0, 24), msg: (v[3] + ' ' + v[4]).trim().slice(0, 200) };   // old game links still open here
  } catch { return null; }
};
const newCode = () => { let c = ''; while (c.length < 10) for (const n of crypto.getRandomValues(new Uint8Array(16))) if (n < AZ.length * 4 && c.length < 10) c += AZ[n % AZ.length]; return c; };
async function keys(code) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']);
  const b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode('confuse-coder-wish'), iterations: 100000 }, base, 384));
  return { id: to64(b.slice(0, 16)), key: await crypto.subtle.importKey('raw', b.slice(16), 'AES-GCM', false, ['encrypt', 'decrypt']) };
}
const ask = (q, o) => fetch('/api/wish' + q, { ...o, signal: AbortSignal.timeout(7000) });
export async function saveShort(o) {
  const code = newCode(), { id, key } = await keys(code), iv = crypto.getRandomValues(new Uint8Array(12));
  const box = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(pack(o)))), all = new Uint8Array(12 + box.length); all.set(iv); all.set(box, 12);
  const r = await ask('', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ i: id, d: to64(all) }) }); if (!r.ok) throw new Error('save ' + r.status);
  return code;
}
export async function openShort(code) {              // the message, or null when there is none; throws when the net fails
  const { id, key } = await keys(code), r = await ask('?i=' + id); if (r.status === 404) return null; if (!r.ok) throw new Error('open ' + r.status);
  const all = from64((await r.json()).d); return unpack(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, key, all.slice(12))));
}
