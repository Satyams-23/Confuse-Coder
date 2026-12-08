import React from 'react';
import {AbsoluteFill, Easing, interpolate, random} from 'remotion';
import {useT} from './Kit';

/* Scene transitions: cut, smear, smearL, smearUp, zoomThru, flip, tear, rgb, leak, iris, punch, slideUp */
export type TType = 'cut' | 'smear' | 'smearL' | 'smearUp' | 'zoomThru' | 'flip' | 'tear' | 'rgb' | 'leak' | 'iris' | 'punch' | 'slideUp';
export type Focus = {x: number; y: number};
export type Scene = {id: string; from: number; to: number; tIn: TType; focus?: Focus; ring?: string; el: React.ReactNode};

export const PRE = 0.16;
const DURS: Partial<Record<TType, number>> = {smear: 0.4, smearL: 0.4, smearUp: 0.4, zoomThru: 0.55, flip: 0.6, tear: 0.5, rgb: 0.32, leak: 0.7, iris: 0.5, punch: 0.3, slideUp: 0.45};
const dur = (t: TType) => DURS[t] ?? 0.4;
const ease = Easing.bezier(0.75, 0, 0.18, 1);
const prog = (t: number, at: number, type: TType) =>
  interpolate(t, [at - PRE, at - PRE + dur(type)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

/** ghosted render: n copies of a layer with per-copy style (motion blur by sampling) */
const Ghosts: React.FC<{n: number; style: (k: number) => React.CSSProperties; children: React.ReactNode}> = ({n, style, children}) => (
  <>
    {Array.from({length: n}, (_, i) => {
      const k = n === 1 ? 0 : i / (n - 1); // 0 = sharp sample
      return (
        <AbsoluteFill key={i} style={{...style(k), opacity: (style(k).opacity as number ?? 1) * (i === 0 ? 1 : 0.42 / Math.sqrt(i + 0.5))}}>
          {children}
        </AbsoluteFill>
      );
    })}
  </>
);

const tearPath = (p: number, seed: string, enter: boolean) => {
  // diagonal jagged edge moving left→right; returns polygon covering the revealed side
  const pts: string[] = [];
  const N = 18;
  const x0 = interpolate(p, [0, 1], [-35, 135]);
  for (let i = 0; i <= N; i++) {
    const y = (i / N) * 100;
    const j = (random(`${seed}${i}`) - 0.5) * 7;
    pts.push(`${x0 - y * 0.25 + j}% ${y}%`);
  }
  return enter ? `polygon(-50% 0%, ${pts.join(', ')}, -50% 100%)` : `polygon(${pts.join(', ')}, 150% 100%, 150% 0%)`;
};

const RGB_FILTERS = (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <filter id="chR"><feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" /></filter>
    <filter id="chG"><feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" /></filter>
    <filter id="chB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" /></filter>
  </svg>
);

/** RGB split: three channel copies screened together with offsets + horizontal slice jitter */
export const RgbSplit: React.FC<{amt: number; seed: string; children: React.ReactNode}> = ({amt, seed, children}) => {
  if (amt < 0.02) return <AbsoluteFill>{children}</AbsoluteFill>;
  const off = amt * 34;
  const sl = Math.round(random(seed) * 5);
  const slice = (random(seed + 's') - 0.5) * 120 * amt;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {([['chR', -off, 0], ['chG', 0, off * 0.3], ['chB', off, 0]] as const).map(([f, x, y]) => (
        <AbsoluteFill key={f} style={{filter: `url(#${f})`, mixBlendMode: 'screen', transform: `translate(${x}px, ${y}px)`}}>{children}</AbsoluteFill>
      ))}
      {amt > 0.3 && (
        <AbsoluteFill style={{clipPath: `inset(${18 + sl * 12}% 0 ${70 - sl * 10}% 0)`, transform: `translateX(${slice}px)`}}>{children}</AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** warm light leak blobs (screen blend). k = 0..1 strength, t drives drift */
export const Leak: React.FC<{k: number; t: number; hue?: number}> = ({k, t, hue = 0}) => {
  if (k <= 0.01) return null;
  const x = 20 + 60 * ((t * 0.9) % 1);
  return (
    <AbsoluteFill style={{mixBlendMode: 'screen', opacity: k, filter: `hue-rotate(${hue}deg)`, pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 45% at ${x}% 30%, rgba(255,170,60,.95), rgba(255,80,40,.5) 45%, transparent 75%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 60% at ${100 - x}% 75%, rgba(255,220,150,.85), rgba(255,120,60,.35) 50%, transparent 80%)`}} />
      <AbsoluteFill style={{background: `rgba(255,236,210,${Math.max(0, k - 0.6) * 1.6})`}} />
    </AbsoluteFill>
  );
};

/** render one layer in its transition state. role: 'in' (entering, p 0→1) or 'out' (leaving, p 0→1) */
const Layer: React.FC<{type: TType; p: number; role: 'in' | 'out'; f: Focus; ring?: string; id: string; children: React.ReactNode}> = ({type, p, role, f, ring, id, children}) => {
  const IN = role === 'in';
  const plain = (s: React.CSSProperties) => <AbsoluteFill style={s}>{children}</AbsoluteFill>;
  switch (type) {
    case 'smear':
    case 'smearL':
    case 'smearUp': {
      const dir = type === 'smearL' ? -1 : 1;
      const vert = type === 'smearUp';
      const span = vert ? 1920 : 1080;
      const pos = IN ? (1 - p) * span * dir : -p * span * dir;
      const speed = Math.sin(p * Math.PI); // fastest mid-transition
      const trail = speed * 260 * dir;
      return (
        <Ghosts n={speed > 0.08 ? 6 : 1} style={(k) => ({transform: vert ? `translateY(${pos + trail * k}px)` : `translateX(${pos + trail * k}px)`})}>
          {children}
        </Ghosts>
      );
    }
    case 'zoomThru': {
      if (IN) {
        const s = interpolate(p, [0, 1], [0.35, 1]);
        const speed = 1 - p;
        return (
          <Ghosts n={speed > 0.1 ? 5 : 1} style={(k) => ({transform: `scale(${s * (1 - 0.12 * speed * k)})`, transformOrigin: `${f.x}px ${f.y}px`,
            opacity: Math.min(1, p * 2.5), clipPath: `circle(${interpolate(p, [0, 0.7], [60, 2300], {extrapolateRight: 'clamp'})}px at ${f.x}px ${f.y}px)`})}>
            {children}
          </Ghosts>
        );
      }
      const s = interpolate(p, [0, 1], [1, 7], {easing: Easing.in(Easing.cubic)});
      return (
        <Ghosts n={p > 0.05 ? 5 : 1} style={(k) => ({transform: `scale(${s * (1 + 0.18 * p * k)})`, transformOrigin: `${f.x}px ${f.y}px`, opacity: 1 - p * p})}>
          {children}
        </Ghosts>
      );
    }
    case 'flip': {
      // first half: outgoing rotates away; second half: incoming rotates in
      const a = IN ? interpolate(p, [0.5, 1], [90, 0], {extrapolateLeft: 'clamp'}) : interpolate(p, [0, 0.5], [0, -90], {extrapolateRight: 'clamp'});
      const vis = IN ? p >= 0.5 : p < 0.5;
      if (!vis) return null;
      const shade = Math.abs(a) / 90;
      return (
        <AbsoluteFill style={{perspective: 1800}}>
          <AbsoluteFill style={{transform: `rotateY(${a}deg) scale(${1 - shade * 0.12})`, transformOrigin: IN ? '0% 50%' : '100% 50%', backfaceVisibility: 'hidden'}}>
            {children}
            <AbsoluteFill style={{background: '#000', opacity: shade * 0.6}} />
          </AbsoluteFill>
        </AbsoluteFill>
      );
    }
    case 'tear': {
      if (IN) {
        return (
          <>
            {p > 0 && p < 1 && (
              <AbsoluteFill style={{clipPath: tearPath(Math.min(1, p + 0.035), id, true), background: '#fbf6ec', filter: 'drop-shadow(10px 0 14px rgba(0,0,0,.45))'}} />
            )}
            <AbsoluteFill style={{clipPath: tearPath(p, id, true)}}>{children}</AbsoluteFill>
          </>
        );
      }
      return plain({transform: `translateX(${p * 60}px) rotate(${p * 1.5}deg)`});
    }
    case 'rgb': {
      const amt = IN ? 1 - p : p;
      const show = IN ? p > 0.45 : p <= 0.45;
      if (!show) return null;
      return <RgbSplit amt={amt * 1.2} seed={`${id}${Math.round(p * 12)}`}>{children}</RgbSplit>;
    }
    case 'leak':
      return plain({opacity: IN ? interpolate(p, [0.35, 0.75], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1,
        transform: IN ? `scale(${1.06 - 0.06 * p})` : `scale(${1 + 0.05 * p})`});
    case 'iris': {
      if (!IN) return plain({transform: `scale(${1 - 0.06 * p})`, filter: `brightness(${1 - 0.4 * p})`});
      const r = interpolate(p, [0, 1], [0, 2300]);
      return (
        <>
          <AbsoluteFill style={{clipPath: `circle(${r}px at ${f.x}px ${f.y}px)`}}>{children}</AbsoluteFill>
          {p < 1 && (
            <div style={{position: 'absolute', left: f.x - r, top: f.y - r, width: r * 2, height: r * 2, borderRadius: '50%',
              border: `${18 * (1 - p) + 4}px solid ${ring ?? '#FFD43B'}`, boxShadow: `0 0 40px ${ring ?? '#FFD43B'}`}} />
          )}
        </>
      );
    }
    case 'punch':
      return IN ? plain({transform: `scale(${interpolate(p, [0, 1], [1.4, 1])})`, opacity: Math.min(1, p * 3)}) : plain({opacity: 1 - p});
    case 'slideUp':
      return IN ? plain({transform: `translateY(${(1 - p) * 1920}px)`, borderRadius: (1 - p) * 60, overflow: 'hidden'})
        : plain({transform: `translateY(${-p * 420}px) scale(${1 - p * 0.08})`, filter: `brightness(${1 - p * 0.5})`});
    default:
      return IN ? plain({}) : plain({});
  }
};

export const Timeline: React.FC<{scenes: Scene[]}> = ({scenes}) => {
  const t = useT();
  const nodes: React.ReactNode[] = [];
  let flash = 0;
  let leak = 0;
  scenes.forEach((s, i) => {
    const next = scenes[i + 1];
    const start = s.from - PRE;
    const end = next ? next.from - PRE + dur(next.tIn) : s.to + 1;
    if (t < start || t >= end) return;
    const f = s.focus ?? {x: 540, y: 960};
    let el: React.ReactNode = s.el;
    const pIn = i === 0 ? 1 : prog(t, s.from, s.tIn);
    if (pIn < 1) el = <Layer type={s.tIn} p={pIn} role="in" f={f} ring={s.ring} id={s.id}>{el}</Layer>;
    if (next && t >= next.from - PRE) {
      const pOut = prog(t, next.from, next.tIn);
      el = <Layer type={next.tIn} p={pOut} role="out" f={next.focus ?? {x: 540, y: 960}} id={s.id + 'o'}>{el}</Layer>;
    }
    if (i > 0) {
      const d = Math.abs(t - (s.from - PRE + dur(s.tIn) / 2));
      if (s.tIn === 'zoomThru') flash = Math.max(flash, Math.max(0, 1 - d / 0.12) * 0.55);
      if (s.tIn === 'rgb') flash = Math.max(flash, Math.max(0, 1 - d / 0.08) * 0.18);
      if (s.tIn === 'leak') leak = Math.max(leak, Math.max(0, 1 - d / (dur('leak') / 2)));
      if (s.tIn === 'tear' || s.tIn === 'flip') flash = Math.max(flash, Math.max(0, 1 - d / 0.1) * 0.12);
    }
    nodes.push(<AbsoluteFill key={s.id}>{el}</AbsoluteFill>);
  });
  return (
    <AbsoluteFill style={{background: '#05060a'}}>
      {RGB_FILTERS}
      {nodes}
      <Leak k={leak} t={t} />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
    </AbsoluteFill>
  );
};

/** slow camera drift */
export const Drift: React.FC<{from: number; to: number; children: React.ReactNode; z?: number; dx?: number; dy?: number; origin?: string}> = ({
  from, to, children, z = 0.06, dx = 0, dy = -24, origin = '50% 45%',
}) => {
  const t = useT();
  const p = interpolate(t, [from, to], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{transform: `translate(${dx * p}px, ${dy * p}px) scale(${1 + z * p})`, transformOrigin: origin}}>{children}</AbsoluteFill>;
};

/** subtle animated film grain over everything */
export const Grain: React.FC<{o?: number}> = ({o = 0.07}) => {
  const t = useT();
  const seed = Math.floor(t * 12) % 8;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: o, mixBlendMode: 'overlay'}}>
      <svg width="1080" height="1920">
        <filter id={`gr${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" /></filter>
        <rect width="1080" height="1920" filter={`url(#gr${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};
