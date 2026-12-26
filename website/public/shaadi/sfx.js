// Glass bangles while the hand moves, ghungroo when the ghoonghat goes up. All made in code.
let ac, out, next = 0;
const ring = (at, f, vol, len) => { for (const [m, v] of [[1, 1], [2.76, .5], [5.4, .25]]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * m; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol * v, at + .002); g.gain.exponentialRampToValueAtTime(.0001, at + len / m ** .4); o.connect(g).connect(out); o.start(at); o.stop(at + len + .05); } };
let air, rubT = 0;
const swish = (at, vol) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = air; f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = .6; g.gain.value = vol; s.connect(f).connect(g).connect(out); s.start(at); };
export const sound = {
  ready() {                                                          // built while the page loads: doing this on the first touch froze the veil
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination);
    air = ac.createBuffer(1, ac.sampleRate * 1.1 | 0, ac.sampleRate); const d = air.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(i / d.length * Math.PI) ** 2;
  },
  start() { if (ac?.state === 'suspended') ac.resume(); },
  touch() { if (ac) for (let i = 0; i < 3; i++) ring(ac.currentTime + i * .045, 2300 + Math.random() * 900, .07, .25); },
  drag(v) { if (!ac || v < .03 || ac.currentTime < next) return; next = ac.currentTime + .07 + Math.random() * .12; ring(ac.currentTime, 2100 + Math.random() * 1500, Math.min(.09, .03 + v * .15), .22); },
  rub(v) { if (!ac || v < .02 || ac.currentTime < rubT) return; rubT = ac.currentTime + .09; const n = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = air; f.type = 'lowpass'; f.frequency.value = 500 + Math.random() * 500; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(Math.min(.5, .15 + v), n + .04); g.gain.linearRampToValueAtTime(0, n + .15); s.connect(f).connect(g).connect(out); s.start(n, .3 + Math.random() * .3, .16); },
  dhol(low) {                                                        // the deep side and the sharp side
    if (!ac) return; const n = ac.currentTime, tone = (a, b, len, v) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(a, n); o.frequency.exponentialRampToValueAtTime(b, n + len * .5); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + len); o.connect(g).connect(out); o.start(n); o.stop(n + len + .02); };
    tone(low ? 165 : 210, low ? 66 : 120, low ? .55 : .3, 1.1); tone(low ? 330 : 480, low ? 190 : 390, .16, .45); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = air; f.type = 'bandpass'; f.frequency.value = low ? 900 : 2100; g.gain.setValueAtTime(1.1, n); g.gain.exponentialRampToValueAtTime(.001, n + .06); s.connect(f).connect(g).connect(out); s.start(n, .5, .07);
  },
  chime() { if (ac) [523, 659, 784, 1047].forEach((f, i) => ring(ac.currentTime + .1 + i * .11, f, .13, 1.6)); },
  open() { if (!ac) return; const n = ac.currentTime; swish(n, .35); for (let i = 0; i < 26; i++) ring(n + .1 + i * .05 + Math.random() * .03, 3200 + Math.random() * 1800, .05 * (1 - i / 34), .16); [523, 659, 784, 1047].forEach((f, i) => ring(n + .75 + i * .13, f, .13, 1.8)); }
};
