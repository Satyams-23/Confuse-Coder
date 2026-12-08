import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, random} from 'remotion';
import {FPS, lin, usePop, useT} from './Kit';
import {Scene, Timeline} from './Transitions';
import {At, Cards, Face, HD, K, Mix, PUFF, TALL} from './Blocks';
import {build, FACE, Head, hits, Look, Posters, useCaptionFonts} from './Lockup';
import {Beat, finder, Hit, Props, Sound} from './shared';

/* Theme 3: face to open and close, one continuous little world in between.
   A van carries something along a road with named stops, gets stuck, waits, drives back.
   All names and moments come from "world" in visuals.explainer.json */
/* eslint-disable @typescript-eslint/no-explicit-any */
const GAP = 1150, ROAD = 1270, VX = 330;   // stop spacing, road height, van position on screen

const Van: React.FC<{token: string; c?: string; roll: number; lights?: boolean; s?: number; flip?: boolean}> = ({token, c = K.gold, roll, lights = true, s = 1, flip}) => (
  <svg width={430 * s} height={250 * s} viewBox="0 0 430 250" style={{overflow: 'visible', display: 'block'}}>
    <defs><linearGradient id="beam" x1="0" x2="1"><stop offset="0" stopColor="#FFF3B8" stopOpacity=".65" /><stop offset="1" stopColor="#FFF3B8" stopOpacity="0" /></linearGradient></defs>
    <g transform={flip ? 'translate(430 0) scale(-1 1)' : undefined}>
      {lights && <polygon points="405,150 760,110 760,225 405,185" fill="url(#beam)" />}
      <rect x="8" y="10" width="270" height="186" rx="20" fill={c} /><rect x="8" y="164" width="270" height="32" fill="rgba(0,0,0,.18)" />
      <path d="M284 62 h66 q18 0 27 16 l28 50 q6 10 6 22 v30 q0 16 -16 16 h-111 z" fill="#F3F0FF" /><path d="M304 80 h42 q10 0 15 9 l21 38 h-78 z" fill="#2B2556" />
      <rect x="394" y="148" width="18" height="24" rx="6" fill="#FFE27A" />
      <circle cx="143" cy="96" r="62" fill="#15102e" />
      {[90, 330].map((x) => <g key={x} transform={`translate(${x} 200) rotate(${roll})`}><circle r="40" fill="#0c0920" /><circle r="20" fill="#A9A2D6" /><rect x="-4" y="-20" width="8" height="40" fill="#0c0920" /></g>)}
    </g>
    <text x={flip ? 287 : 143} y="126" textAnchor="middle" fontFamily="Space Grotesk" fontWeight="700" fontSize="88" fill={c}>{token}</text>
  </svg>
);

const Sky: React.FC<{cam: number; day: number}> = ({cam, day}) => {
  const mix = (a: string, b: string) => interpolateColors(day, [0, 1], [a, b]);
  return (
    <>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${mix('#0B0824', '#4A8FE0')} 0%, ${mix('#3A1B63', '#FFC79A')} 62%, ${mix('#B23A7E', '#FFE9BF')} 70%)`}} />
      {[...Array(46)].map((_, i) => <div key={i} style={{position: 'absolute', left: random(`sx${i}`) * 1080, top: random(`sy${i}`) * 700, width: 5, height: 5, borderRadius: 3, background: '#fff', opacity: (1 - day) * (0.25 + 0.6 * random(`so${i}`))}} />)}
      <div style={{position: 'absolute', left: 50, top: 330 + day * 1000, width: 130, height: 130, borderRadius: 65, background: '#F4EFFF', boxShadow: '0 0 80px #cdbcff88', opacity: 1 - day}} />
      <div style={{position: 'absolute', left: 130, top: 1250 - day * 720, width: 180, height: 180, borderRadius: 90, background: '#FFF1B0', boxShadow: '0 0 160px 50px #ffe27a99', opacity: day}} />
      {[0, 1].map((L) => {
        const W = L ? 190 : 150, off = cam * (L ? 0.45 : 0.2), i0 = Math.floor(off / W) - 1;
        const c = L ? mix('#1D1445', '#7C8FC4') : mix('#33205F', '#B9B7DA');
        return [...Array(11)].map((_, q) => {
          const i = i0 + q, h = (L ? 250 : 400) + random(`h${L}${i}`) * (L ? 260 : 330);
          return (
            <div key={`${L}_${i}`} style={{position: 'absolute', left: i * W - off, top: ROAD - h, width: W - 14, height: h, background: c, borderRadius: '10px 10px 0 0', overflow: 'hidden'}}>
              {L === 1 && [...Array(12)].map((__, w) => random(`w${i}_${w}`) > 0.45 && <div key={w} style={{position: 'absolute', left: 26 + (w % 3) * 46, top: 30 + Math.floor(w / 3) * 66, width: 24, height: 34, borderRadius: 4, background: '#FFD97A', opacity: 0.75 * (1 - day) + 0.15}} />)}
            </div>
          );
        });
      })}
    </>
  );
};
const Road: React.FC<{cam: number; day: number}> = ({cam, day}) => (
  <>
    <div style={{position: 'absolute', left: 0, right: 0, top: ROAD, height: 700, background: interpolateColors(day, [0, 1], ['#151031', '#4B4A63'])}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: ROAD, height: 12, background: interpolateColors(day, [0, 1], ['#FF5FB0', '#F3F0FF'])}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: ROAD + 150, height: 12, backgroundImage: 'linear-gradient(90deg, #FFE27A 0 90px, transparent 90px 170px)', backgroundSize: '170px 12px', backgroundPositionX: -cam}} />
  </>
);

/* first and last stop = a bank-like building, stops in between = a gate over the road */
const Stop: React.FC<{x: number; text: string; c: string; gate: boolean}> = ({x, text, c, gate}) => (
  <div style={{position: 'absolute', left: x, top: ROAD - 610, width: 640, height: 610}}>
    {gate ? (
      <>
        {[40, 560].map((l) => <div key={l} style={{position: 'absolute', left: l, top: 140, width: 40, bottom: 0, background: '#3D3570'}} />)}
        {[170, 290, 410].map((l) => <div key={l} style={{position: 'absolute', left: l, top: 190, width: 60, height: 60, borderRadius: 30, background: c, boxShadow: `0 0 40px ${c}`}} />)}
      </>
    ) : (
      <>
        <svg width="640" height="110" style={{position: 'absolute', top: 160}}><polygon points="320,0 630,110 10,110" fill="#D9D3FA" /></svg>
        <div style={{position: 'absolute', left: 30, right: 30, top: 270, bottom: 0, background: '#8D84C4'}} />
        {[60, 180, 420, 540].map((l) => <div key={l} style={{position: 'absolute', left: l, top: 280, width: 44, bottom: 0, background: '#EDE9FF', borderRadius: 6}} />)}
        <div style={{position: 'absolute', left: 256, top: 370, width: 130, bottom: 0, background: '#2B2556', borderRadius: '60px 60px 0 0'}} />
      </>
    )}
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 150, borderRadius: 26, background: '#15102e', border: `8px solid ${c}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...HD, fontSize: Math.min(104, 900 / text.length), color: '#fff', boxShadow: `0 0 50px ${c}77`, whiteSpace: 'nowrap'}}>{text}</div>
  </div>
);

/* many vans + a counter in the sky */
const Traffic: React.FC<{w: any; at: At}> = ({w, at}) => {
  const t = useT();
  const t0 = at(w.traffic.from), d = t - t0, cam = d * 500;
  const num = Math.round(lin(t, t0, at(w.traffic.hit) + 0.25, 0, w.traffic.to));
  return (
    <AbsoluteFill>
      <Sky cam={cam + 2000} day={0} /><Road cam={cam} day={0} />
      {[...Array(9)].map((_, i) => {
        const lane = i % 3, px = (((Math.floor(i / 3) * 620 + lane * 210 + (d + 1) * (380 + lane * 130)) % 1860) + 1860) % 1860 - 400;
        return <div key={i} style={{position: 'absolute', left: px, top: ROAD - 120 + lane * 72, zIndex: lane}}><Van token={w.token} s={0.66} roll={d * 900} lights={false} c={[K.gold, K.cyan, K.green][(Math.floor(i / 3) + lane) % 3]} /></div>;
      })}
      <div style={{position: 'absolute', top: 190, left: 0, right: 0, textAlign: 'center', ...HD, color: '#fff'}}>
        <div style={{...PUFF, fontSize: 340, lineHeight: 0.95, color: K.gold}}>{num}</div>
        <div style={{fontSize: 120, lineHeight: 1.1}}>{w.traffic.unit}</div>
        <div style={{fontSize: 68, marginTop: 8}}><Mix text={w.traffic.label} /></div>
        <div style={{fontFamily: 'MT Inter', fontWeight: 700, fontSize: 32, color: '#E6E0FF', marginTop: 14}}>{w.traffic.source}</div>
      </div>
    </AbsoluteFill>
  );
};

/* sign, back and late are optional: without them the van simply stays stuck */
const NEVER = 1e6;
const opt = (at: At, q?: string) => (q ? at(q) : NEVER);
const Journey: React.FC<{w: any; at: At}> = ({w, at}) => {
  const t = useT();
  const n = w.stops.length, go = at(w.go), stuck = at(w.stuck), back = opt(at, w.back), again = opt(at, w.late?.from), sign = opt(at, w.sign?.at);
  const ease = Easing.inOut(Easing.cubic);
  const end = (n - 1) * GAP - 120;                     // the barrier stands just before the last stop
  let x = 0;
  for (let i = 1; i < n; i++) {
    const s = at(w.stops[i].on), len = i === n - 1 ? end - (i - 1) * GAP : GAP;
    x += len * (i === 1 ? lin(t, go + 0.3, s + 0.25, 0, 1, ease) : lin(t, s - 0.3, stuck, 0, 1, ease));
  }
  const ret = lin(t, back, again - 0.15, 0, 1, ease);
  const waiting = t >= again;                          // "and if it does not come back?": still at the barrier, at night
  x = waiting ? end : x * (1 - ret);
  const pan = waiting ? 260 : 260 * lin(t, at(w.stops[n - 1].on) - 0.1, stuck, 0, 1, ease) * (1 - lin(t, back, back + 0.6));   // look ahead so the last stop fits on screen
  const cam = x + pan;
  const day = waiting ? 0 : lin(t, back - 0.35, back + 0.35);
  const flip = !waiting && t >= back;
  const jam = t >= stuck && !flip;
  const sh = jam ? Math.sin((t - stuck) * 55) * 14 * Math.max(0, 1 - (t - stuck) / 0.4) : 0;
  const ps = usePop(stuck, 9, 0.5), pr = usePop(sign, 12, 0.5), pl = usePop(again, 12, 0.5);
  const bar = flip ? 0 : lin(t, stuck - 0.22, stuck);
  return (
    <AbsoluteFill>
      <Sky cam={cam} day={day} />
      {w.stops.map((s: any, i: number) => <Stop key={i} gate={i > 0 && i < n - 1} x={i * GAP + (i === n - 1 ? 560 : 220) - cam} text={s.text} c={i === n - 1 ? (t >= stuck ? K.red : K.green) : i ? K.cyan : K.gold} />)}
      <Road cam={cam} day={day} />
      <div style={{position: 'absolute', left: VX - 40 - pan + sh, top: ROAD - 120}}><Van token={w.token} flip={flip} roll={x * 1.4} c={jam ? K.red : K.gold} lights={day < 0.5 && !jam} /></div>
      <div style={{position: 'absolute', left: end + VX + 410 - cam, top: ROAD - 250, width: 36, height: 380, borderRadius: 10, transformOrigin: '50% 100%', transform: `rotate(${interpolate(bar, [0, 1], [88, 0])}deg)`, background: 'repeating-linear-gradient(0deg, #FF4D6D 0 48px, #fff 48px 96px)', boxShadow: '0 10px 20px rgba(0,0,0,.4)'}} />
      {jam && t < sign && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 260, display: 'flex', justifyContent: 'center', transform: `scale(${ps}) rotate(-4deg)`}}>
          <div style={{...TALL, fontSize: 220, lineHeight: 1.1, color: '#fff', background: K.red, borderRadius: 34, padding: '10px 50px 22px', boxShadow: '0 18px 0 rgba(0,0,0,.4)'}}>{w.stuckText}</div>
        </div>
      )}
      {w.sign && t >= sign && !waiting && (
        <div style={{position: 'absolute', left: 70, right: 70, top: 130, transform: `translateY(${(1 - pr) * -600}px)`, background: '#0F7A4A', border: '10px solid #fff', borderRadius: 34, padding: '24px 30px 28px', textAlign: 'center', color: '#fff', boxShadow: '0 24px 50px rgba(0,0,0,.4)'}}>
          <div style={{...HD, fontSize: 58}}>{w.sign.title}</div>
          <div style={{...HD, fontSize: 84, lineHeight: 1.1}}>{w.sign.text}</div>
          <div style={{fontFamily: 'MT Inter', fontWeight: 700, fontSize: 31, opacity: 0.9, marginTop: 10}}>{w.sign.source}</div>
        </div>
      )}
      {waiting && <Late l={w.late} at={at} p={pl} />}
    </AbsoluteFill>
  );
};

/* still waiting: a calendar flips and coins pile up */
const Late: React.FC<{l: any; at: At; p: number}> = ({l, at, p}) => {
  const t = useT();
  const s = at(l.count), d = t < s ? 0 : Math.min(l.rows.length, 1 + Math.floor((t - s) / l.step));
  const fl = d ? lin(t, s + (d - 1) * l.step, s + (d - 1) * l.step + 0.16) : 1;
  const r = l.rows[Math.max(0, d - 1)];
  return (
    <div style={{position: 'absolute', top: 130, left: 70, right: 70, display: 'flex', gap: 40, transform: `scale(${p})`}}>
      <div style={{width: 440, height: 440, borderRadius: 36, background: '#fff', overflow: 'hidden', boxShadow: '0 24px 50px rgba(0,0,0,.45)', textAlign: 'center', ...HD, transform: `perspective(900px) rotateX(${(1 - fl) * -70}deg)`, transformOrigin: '50% 0'}}>
        <div style={{background: K.red, color: '#fff', fontSize: 60, padding: '14px 0 18px', whiteSpace: 'nowrap'}}>{l.title}</div>
        <div style={{...PUFF, fontSize: 270, lineHeight: '320px', color: '#15102e'}}>{d ? r[0] : '?'}</div>
      </div>
      <div style={{flex: 1, position: 'relative', height: 440}}>
        {[...Array(d)].map((_, i) => <Coin key={i} at={s + i * l.step} y={150 - i * 56} />)}
        {d > 0 && <div style={{position: 'absolute', left: -20, right: -20, top: 300, textAlign: 'center', ...HD, fontSize: 160, lineHeight: 1, color: K.gold, textShadow: '0 8px 0 #15102e'}}>{r[1]}</div>}
      </div>
    </div>
  );
};
const Coin: React.FC<{at: number; y: number}> = ({at, y}) => {
  const p = usePop(at, 12, 0.4);
  return (
    <svg width="300" height="130" viewBox="0 0 300 130" style={{position: 'absolute', left: '50%', marginLeft: -150, top: y, transform: `translateY(${(1 - p) * -500}px)`}}>
      <ellipse cx="150" cy="80" rx="140" ry="44" fill="#B67E00" /><rect x="10" y="50" width="280" height="30" fill="#B67E00" /><ellipse cx="150" cy="50" rx="140" ry="44" fill="#FFC93C" /><ellipse cx="150" cy="50" rx="104" ry="30" fill="none" stroke="#B67E00" strokeWidth="7" />
    </svg>
  );
};

const GOLD = {hot: K.gold};
const ON_FACE: Look = {...FACE, pal: GOLD}, ON_ROAD: Look = {k: 0.8, y: 1595, max: 920, pal: GOLD};
export const ExplainerTheme: React.FC<Props> = ({words, cuts, beats, lines, world: w}) => {
  const ready = useCaptionFonts();
  const L = React.useMemo(() => build(lines, words, finder(words)), [lines, words]);
  const t = useT();
  const at = finder(words);
  const end = cuts.frames / FPS;
  const T = beats.map((b) => at(b.from));
  const el = (b: Beat, t0: number) => {
    if (b.show === 'traffic') return <Traffic w={w} at={at} />;
    if (b.show === 'journey') return <Journey w={w} at={at} />;
    return <><Face starts={cuts.starts} src="face.mp4" behind={(v) => <><Posters lines={L} layer="behind" ready={ready} look={() => ON_FACE} /><Head lines={L} style={v} /></>} />{b.show === 'cards' && <Cards items={b.items} at={at} from={t0 || -1} />}</>;
  };
  const scenes: Scene[] = beats.map((b, i) => ({id: `b${i}`, from: T[i], to: T[i + 1] ?? end, tIn: b.tIn ?? 'cut', ring: K.gold, el: el(b, T[i])}));
  const world = (q: number) => ['traffic', 'journey'].includes(beats[Math.max(0, T.filter((x) => q >= x - 0.04).length - 1)].show);
    const extra: Hit[] = [...(w?.traffic ? [[at(w.traffic.hit) + 0.25, 'ding', 0.18] as Hit] : []), ...(w?.go ? [[at(w.go) + 0.3, 'whoosh', 0.16], [at(w.stuck), 'error', 0.2], [at(w.stuck), 'impact', 0.25]] as Hit[] : []), ...(w?.back ? [[at(w.back), 'whoosh', 0.2] as Hit] : []),
    ...(w?.late?.rows ?? []).map((_: any, i: number): Hit => [at(w.late.count) + i * w.late.step + 0.1, 'ding', 0.16])];
  return (
    <AbsoluteFill>
      <Timeline scenes={scenes} />
      <Posters lines={L} layer="front" ready={ready} look={(q) => (world(q) ? ON_ROAD : ON_FACE)} />
      <Sound beats={beats} T={T} at={at} extra={[...extra, ...hits(L)]} />
    </AbsoluteFill>
  );
};
