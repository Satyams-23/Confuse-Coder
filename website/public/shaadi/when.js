// Dates and times in simple Hinglish.
const DAYS = ['Ravivar', 'Somvar', 'Mangalvar', 'Budhvar', 'Guruvar', 'Shukravar', 'Shanivar'], MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const parts = d => { const [y, m, k] = d.split('-').map(Number), t = new Date(y, m - 1, k); return { y, m, k, mon: MON[m - 1], week: DAYS[t.getDay()], t }; };
export const clock = t => { if (!t) return ''; const [h, m] = t.split(':').map(Number); return `${h < 4 ? 'raat' : h < 12 ? 'subah' : h < 16 ? 'dopahar' : h < 19 ? 'shaam' : 'raat'} ${h % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''} baje`; };
