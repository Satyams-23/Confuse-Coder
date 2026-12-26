// Glass bangles while the hand moves, ghungroo when the ghoonghat goes up. All made in code.
let ac, out, next = 0;
const ring = (at, f, vol, len) => { for (const [m, v] of [[1, 1], [2.76, .5], [5.4, .25]]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * m; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol * v, at + .002); g.gain.exponentialRampToValueAtTime(.0001, at + len / m ** .4); o.connect(g).connect(out); o.start(at); o.stop(at + len + .05); } };
let air;
const swish = (at, vol) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = air; f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = .6; g.gain.value = vol; s.connect(f).connect(g).connect(out); s.start(at); };
export const sound = {
  ready() {                                                          // built while the page loads: doing this on the first touch froze the veil
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination);
    air = ac.createBuffer(1, ac.sampleRate * 1.1 | 0, ac.sampleRate); const d = air.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(i / d.length * Math.PI) ** 2;
  },
  start() { if (ac?.state === 'suspended') ac.resume(); },
  touch() { if (ac) for (let i = 0; i < 3; i++) ring(ac.currentTime + i * .045, 2300 + Math.random() * 900, .07, .25); },
  drag(v) { if (!ac || v < .03 || ac.currentTime < next) return; next = ac.currentTime + .07 + Math.random() * .12; ring(ac.currentTime, 2100 + Math.random() * 1500, Math.min(.09, .03 + v * .15), .22); },
  open() { if (!ac) return; const n = ac.currentTime; swish(n, .35); for (let i = 0; i < 26; i++) ring(n + .1 + i * .05 + Math.random() * .03, 3200 + Math.random() * 1800, .05 * (1 - i / 34), .16); [523, 659, 784, 1047].forEach((f, i) => ring(n + .75 + i * .13, f, .13, 1.8)); }
};
