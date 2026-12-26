// Every sound is made in code. f(ctx, out, when) so the same sounds can also be written to a file.
function noise(c, out, t, len, type, f0, f1, vol, attack = 0, q = .8) {
  const b = c.createBuffer(1, Math.ceil(c.sampleRate * len), c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) { const k = i / d.length; d[i] = (Math.random() * 2 - 1) * (k < attack ? k / attack : ((1 - k) / (1 - attack)) ** 1.8); }
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.value = vol; s.connect(f).connect(g).connect(out); s.start(t);
}
function tone(c, out, t, f0, f1, len, vol, type = 'sine', attack = .004) {
  const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len);
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .02);
}
const R = (a, b) => a + Math.random() * (b - a);
const pings = (c, out, t, n, spread, vol) => { for (let i = 0; i < n; i++) { const f = R(2300, 7800); tone(c, out, t + Math.random() ** 1.6 * spread, f, f * .985, R(.05, .28), vol * R(.3, 1), 'sine', .001); } };
export const SFX = {
  fuse(c, o, t) { noise(c, o, t, 1.35, 'highpass', 3200, 5200, .2, .1); for (let i = 0; i < 26; i++) noise(c, o, t + i * .05 + R(0, .03), .02, 'bandpass', R(2500, 6000), 3000, .35); },
  launch(c, o, t) { noise(c, o, t, 1.3, 'bandpass', 500, 3600, .8, .08, .6); tone(c, o, t, 420, 2500, 1.25, .11, 'triangle', .1); },
  turn(c, o, t) { tone(c, o, t, 2500, 1500, .35, .08, 'triangle', .04); },
  dive(c, o, t) { noise(c, o, t, .85, 'bandpass', 900, 4200, 1, .92, .6); tone(c, o, t, 900, 3300, .82, .16, 'sawtooth', .7); },
  hit(c, o, t) { noise(c, o, t, 1.2, 'lowpass', 2400, 90, 1.5); tone(c, o, t, 150, 30, .7, 1); noise(c, o, t, .16, 'highpass', 3000, 6500, 1); pings(c, o, t + .015, 34, .5, .13); },
  creak(c, o, t) { for (let i = 0; i < 7; i++) noise(c, o, t + i * .028 + R(0, .012), .035, 'highpass', 2600, 4800, .55); pings(c, o, t, 10, .2, .07); },
  die(c, o, t) { tone(c, o, t, 1300, 45, .3, .16, 'square'); },
  fall(c, o, t) { noise(c, o, t, .35, 'highpass', 4200, 7000, .5); pings(c, o, t, 70, 1.1, .1); },
  wish(c, o, t) { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(c, o, t + i * .085, f, f, .7, .15)); },
  pop(c, o, t) { noise(c, o, t, .7, 'lowpass', 1500, 200, .3); for (let i = 0; i < 9; i++) noise(c, o, t + .25 + R(0, .5), .03, 'highpass', 4000, 5000, .08); },
};
