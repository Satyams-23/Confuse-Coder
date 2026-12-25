// Background tunes played live in code. Both melodies are old public-domain songs:
// Jingle Bells (1857) for Christmas, Auld Lang Syne (1788) as a party beat for New Year.
const N = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const hz = n => 523.25 * 2 ** ((N[n[0]] + 12 * (Number(n.slice(1)) || 0)) / 12);      // "C" = C5, "G-1" = G4
const read = s => s.trim().split(/\s+/).map(x => x.split(':')).map(([n, b]) => [n, Number(b)]);

const TUNES = {
  x: {
    beat: .29, bell: true, chords: 'C C C C F C G G C C C C F C G C', bar: 4,
    notes: read(`E:1 E:1 E:2 E:1 E:1 E:2 E:1 G:1 C:1.5 D:.5 E:4 F:1 F:1 F:1.5 F:.5 F:1 E:1 E:1 E:.5 E:.5 E:1 D:1 D:1 E:1 D:2 G:2
                 E:1 E:1 E:2 E:1 E:1 E:2 E:1 G:1 C:1.5 D:.5 E:4 F:1 F:1 F:1.5 F:.5 F:1 E:1 E:1 E:.5 E:.5 G:1 G:1 F:1 D:1 C:4`),
  },
  n: {
    beat: .24, bell: false, chords: 'C G C F C G F C', bar: 8, pick: 1,
    notes: read(`G-1:2 C:3 C:1 C:2 E:2 D:3 C:1 D:2 E:2 C:3 C:1 E:2 G:2 A:6 A:2 G:3 E:1 E:2 C:2 D:3 C:1 D:2 E:2 C:3 A-1:1 A-1:2 G-1:2 C:6`),
  },
};

export class Music {
  constructor(ac) { this.ac = ac; this.out = ac.createGain(); this.out.gain.value = .5; this.out.connect(ac.destination); this.hiss = ac.createBuffer(1, ac.sampleRate * .12, ac.sampleRate); const d = this.hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2; }
  set mute(m) { this.out.gain.setTargetAtTime(m ? 0 : .5, this.ac.currentTime, .02); }
  tone(f, t, len, vol, type = 'sine') {
    const o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0008, t + len);
    o.connect(g).connect(this.out); o.start(t); o.stop(t + len + .02);
  }
  tick(t, vol, freq) { const s = this.ac.createBufferSource(), f = this.ac.createBiquadFilter(), g = this.ac.createGain(); s.buffer = this.hiss; f.type = 'highpass'; f.frequency.value = freq; g.gain.value = vol; s.connect(f).connect(g).connect(this.out); s.start(t); }
  kick(t) { const o = this.ac.createOscillator(), g = this.ac.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + .13); g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g).connect(this.out); o.start(t); o.stop(t + .22); }
  build(k) {                                          // one loop as a list of [time, play(t)]
    const T = TUNES[k], ev = [], b = T.beat, lead = T.pick ? 2 : 0; let at = 0;
    for (const [n, d] of T.notes) { const f = hz(n), len = d * b; ev.push([at, t => { this.tone(f, t, Math.max(.35, len * 1.3), .26, T.bell ? 'sine' : 'triangle'); this.tone(f * 2.76, t, .22, T.bell ? .07 : .02); this.tone(f * 2, t, .4, .07); }]); at += len; }
    this.len = at;
    T.chords.split(' ').forEach((c, i) => {
      const r = hz(c) / 4, s = (lead + i * T.bar) * b;
      for (let q = 0; q < T.bar; q++) {
        const time = s + q * b; if (time >= at) break;
        if (T.bell) { ev.push([time, t => { this.tone(q % 2 ? r * 1.5 : r, t, .3, .2, 'triangle'); this.tick(t, .16, 7000); }]); ev.push([time + b / 2, t => this.tick(t, .08, 8000)]); }
        else ev.push([time, t => { if (q % 2 === 0) this.kick(t); else { this.tick(t, .13, 7500); for (const m of [2, c === 'F' || c === 'C' || c === 'G' ? 2.52 : 2.4, 3]) this.tone(r * m, t, .16, .06, 'square'); } if (q % 4 === 2) this.tick(t, .3, 1800); this.tone(r, t, .2, .16, 'triangle'); }]);
      }
    });
    return ev.sort((p, q) => p[0] - q[0]);
  }
  start(k) {
    this.stop(); const ev = this.build(k); let base = this.ac.currentTime + .15, i = 0;
    const run = () => { if (this.ac.state !== 'running') return; const now = this.ac.currentTime; while (base + ev[i][0] < now + .35) { const t = base + ev[i][0]; if (t > now - .05) ev[i][1](Math.max(t, now)); if (++i === ev.length) { i = 0; base += this.len; } } };
    run(); this.timer = setInterval(run, 100);
  }
  stop() { clearInterval(this.timer); }
}
