import React from 'react';
import {AbsoluteFill, Img, interpolate, OffthreadVideo, random, spring, staticFile, useCurrentFrame} from 'remotion';
import {FPS, lin, usePop, useT} from './Kit';
import {Scene, Timeline} from './Transitions';
import {At, HD, Item, Mark, TALL} from './Blocks';
import {build, Head, hits, Look, Posters, useCaptionFonts} from './Lockup';
import {Beat, finder, Props, Sound} from './shared';

/* Theme 2: an evidence desk. Paper, marker, stamp.
   Real pages are crops of real captures. Quotes are typed out and say where they are from: never a made-up screenshot. */
const INK = '#1B1814', PAPER = '#FFFDF6', DESK = '#E4D9C2', RED = '#D7263D', YEL = '#FFE14A', GREEN = '#1E9E5A';

const torn = (seed: string, n = 26) => {
  const e = (i: number, s: string) => random(seed + s + i) * 1.6;
  const top = [...Array(n + 1)].map((_, i) => `${(i / n) * 100}% ${e(i, 't')}%`);
  const bottom = [...Array(n + 1)].map((_, i) => `${100 - (i / n) * 100}% ${100 - e(i, 'b') * 1.4}%`);
  return `polygon(${[...top, ...bottom].join(',')})`;
};
const Paper: React.FC<{at: number; seed: string; rot?: number; tape?: boolean; y?: number; pad?: string; children: React.ReactNode}> = ({at, seed, rot = -1.5, tape, y = 0, pad = '40px 44px 46px', children}) => {
  const p = usePop(at - 0.06, 14, 0.5);
  return (
    <div style={{position: 'relative', marginTop: y, opacity: Math.min(1, p * 2.5), transform: `translateY(${(1 - p) * -260}px) rotate(${rot * p + (1 - p) * 7}deg)`, filter: 'drop-shadow(0 16px 18px rgba(60,40,10,.38))'}}>
      <div style={{background: PAPER, clipPath: torn(seed), padding: pad}}>{children}</div>
      {tape && <div style={{position: 'absolute', top: -22, left: '50%', width: 190, height: 52, marginLeft: -95, background: 'rgba(240,205,110,.82)', transform: 'rotate(-2deg)'}} />}
    </div>
  );
};
const Src: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{fontFamily: 'MT Inter', fontWeight: 700, fontSize: 31, color: '#6A5F4B', marginTop: 18}}>{children}</div>;

/* ---------- crops of a real page capture: crop and hl are in image pixels ---------- */
type Strip = {img: string; size: [number, number]; crop: number[]; hl?: number[]; on?: string; w?: number};
const StripView: React.FC<{s: Strip; at: number; i: number; source?: string}> = ({s, at, i, source}) => {
  const t = useT();
  const W = s.w ?? 900, k = W / s.crop[2];
  const h = lin(t, at + 0.25, at + 0.6);
  return (
    <div style={{width: W + 60}}><Paper at={at} seed={s.img + i} rot={i ? 1.4 : -1.4} tape={!i} y={i ? 22 : 0} pad="34px 30px 36px">
      <div style={{position: 'relative', width: W, height: s.crop[3] * k, overflow: 'hidden', background: '#fff'}}>
        <Img src={staticFile(`shots/${s.img}`)} style={{position: 'absolute', width: s.size[0] * k, left: -s.crop[0] * k, top: -s.crop[1] * k}} />
        {s.hl && <div style={{position: 'absolute', left: (s.hl[0] - s.crop[0] - 4) * k, top: (s.hl[1] - s.crop[1]) * k, width: (s.hl[2] + 8) * k * h, height: s.hl[3] * k, background: YEL, mixBlendMode: 'multiply'}} />}
      </div>
      {source && <Src>{source}</Src>}
    </Paper></div>
  );
};

/* ---------- exact words of a document ---------- */
const Quote: React.FC<{head: string; text: string; mark: string; markAt: number; source: string; t0: number}> = ({head, text, mark, markAt, source, t0}) => {
  const t = useT();
  const h = lin(t, markAt, markAt + 0.35) * 100;
  const [a, b] = text.split(mark);
  return (
    <Paper at={t0} seed={text} tape>
      <div style={{...HD, fontSize: 40, color: RED, letterSpacing: 1}}>{head}</div>
      <div style={{fontFamily: 'MT Inter', fontWeight: 700, fontSize: 56, lineHeight: 1.28, color: INK, marginTop: 14, letterSpacing: -1.5}}>
        “{a}<span style={{background: `linear-gradient(90deg, ${YEL} ${h}%, transparent ${h}%)`, padding: '0 6px'}}>{mark}</span>{b}”
      </div>
      <Src>{source}</Src>
    </Paper>
  );
};

/* ---------- plain slip + rubber stamp ---------- */
const Slip: React.FC<{rows: [string, string][]; stamp: string; stampAt: number; note?: string; t0: number}> = ({rows, stamp, stampAt, note, t0}) => {
  const t = useT();
  const p = usePop(stampAt, 12, 0.35);
  return (
    <Paper at={t0} seed={stamp} tape>
      {rows.map(([a, b], i) => <div key={i} style={{display: 'flex', justifyContent: 'space-between', ...HD, fontSize: 66, color: INK, padding: '22px 0', borderBottom: '5px dashed #CFC5AE'}}><span>{a}</span><span>{b}</span></div>)}
      {note && <Src>{note}</Src>}
      {t >= stampAt - 0.02 && (
        <div style={{position: 'absolute', left: 170, top: 110, transform: `rotate(-11deg) scale(${interpolate(p, [0, 1], [2.2, 1])})`, opacity: Math.min(1, p * 3), border: `14px solid ${RED}`, borderRadius: 22, color: RED,
          background: 'rgba(255,253,246,.82)', ...TALL, fontSize: 170, lineHeight: 1.1, padding: '4px 40px 10px'}}>{stamp}</div>
      )}
    </Paper>
  );
};

/* ---------- notes on a string, red pen crosses the last one ---------- */
const Chain: React.FC<{items: Item[]; at: At; t0: number; stuck?: string; token: string}> = ({items, at, t0, stuck, token}) => {
  const t = useT();
  const n = items.length, H = 180, G = 56;
  const tm = items.map((it) => (it.on ? at(it.on) : t0));
  const sAt = stuck ? at(stuck) : 1e9;
  const y = (i: number) => i * (H + G) + H / 2;
  let py = y(0);
  for (let i = 1; i < n; i++) py += ((stuck && i === n - 1 ? y(i) - 118 : y(i)) - y(i - 1)) * lin(t, tm[i] - 0.2, tm[i] + 0.3);
  const x = lin(t, sAt, sAt + 0.3);
  return (
    <div style={{position: 'relative', height: n * H + (n - 1) * G}}>
      <div style={{position: 'absolute', left: 797, top: H / 2, width: 8, height: (n - 1) * (H + G), background: RED, opacity: 0.75}} />
      {items.map((it, i) => {
        const ok = t >= tm[i] && !(stuck && i === n - 1);
        return (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: i * (H + G), height: H, boxSizing: 'border-box', background: PAPER, display: 'flex', alignItems: 'center', paddingLeft: 44, transform: `rotate(${i % 2 ? 0.8 : -0.8}deg)`,
            boxShadow: '0 12px 20px rgba(60,40,10,.3)', borderLeft: `18px solid ${ok ? GREEN : t >= sAt ? RED : '#CFC5AE'}`}}>
            <div style={{...HD, fontSize: 70, color: INK}}>{it.text}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 801 - 62, top: py - 62, width: 124, height: 124, boxSizing: 'border-box', borderRadius: 62, background: t >= sAt ? RED : YEL, border: `7px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'MT Inter', fontWeight: 700, fontSize: 76, color: INK}}>{token}</div>
      {x > 0 && (
        <svg width="640" height={H} viewBox={`0 0 640 ${H}`} style={{position: 'absolute', left: 20, top: (n - 1) * (H + G)}}>
          <path d={`M10 ${H - 24} C180 ${H - 60}, 420 70, 620 22 M22 26 C220 60, 400 ${H - 60}, 610 ${H - 18}`} stroke={RED} strokeWidth="15" fill="none" strokeLinecap="round" strokeDasharray="700" strokeDashoffset={700 * (1 - x)} />
        </svg>
      )}
    </div>
  );
};

const List: React.FC<{items: Item[]; at: At; t0: number}> = ({items, at, t0}) => (
  <div>
    {items.map((it, i) => (
      <Paper key={i} at={it.on ? at(it.on) : t0} seed={it.text} rot={i ? 1 : -1.2} y={i ? 14 : 0} pad="34px 40px 38px">
        <div style={{display: 'flex', alignItems: 'center', gap: 28}}><Mark ok={it.mark !== 'no'} size={92} /><div style={{...HD, fontSize: 76, color: INK, whiteSpace: 'nowrap'}}>{it.text}</div></div>
      </Paper>
    ))}
  </div>
);

/* ---------- desk + printed photo of the speaker (small under the evidence, big when alone) ---------- */
const GRADE = 'brightness(1.14) contrast(1.06) saturate(1.04)';
const Desk: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: DESK}}>
    <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(120,90,40,.10) 0 2px, transparent 2px 60px), repeating-linear-gradient(90deg, rgba(120,90,40,.10) 0 2px, transparent 2px 60px)'}} />
    {children}
  </AbsoluteFill>
);
const Print: React.FC<{big: boolean; small?: number; children?: React.ReactNode}> = ({big, small = 700, children}) => {
  const w = big ? 940 : small, h = big ? 1400 : small, k = w / 1080;
  return (
    <div style={{position: 'absolute', left: (1080 - w) / 2 - 20, top: big ? 120 : 1710 - small, background: '#fff', padding: '20px 20px 26px', transform: `rotate(${big ? -0.8 : 1}deg)`, boxShadow: '0 26px 44px rgba(60,40,10,.45)'}}>
      <div style={{width: w, height: h, overflow: 'hidden', position: 'relative'}}>
        <OffthreadVideo src={staticFile('face.mp4')} muted style={{position: 'absolute', left: 0, top: (big ? -110 : -235) * k, width: w, height: 1920 * k, filter: GRADE}} />
        {big && <div style={{position: 'absolute', left: 0, top: -110 * k, width: 1080, height: 1920, transform: `scale(${k})`, transformOrigin: '0 0'}}>{children}</div>}
      </div>
    </div>
  );
};

/* ink and marker on the desk, white and marker yellow on the photo */
const ON_PHOTO: Look = {k: 0.88, y: 1330, max: 840, pal: {hot: YEL, red: '#FF3347'}}, ON_DESK: Look = {k: 0.68, y: 950, max: 900, flat: true, tape: YEL, pal: {white: INK, hot: RED, red: RED}};
export const ProofTheme: React.FC<Props> = ({words, cuts, beats, lines}) => {
  const ready = useCaptionFonts();
  const L = React.useMemo(() => build(lines, words, finder(words)), [lines, words]);
  const t = useT();
  const at = finder(words);
  const end = cuts.frames / FPS;
  const T = beats.map((b) => at(b.from));
  const block = (b: Beat, s: number) => {
    switch (b.show) {
      case 'shot': return <div>{b.strips.map((q: Strip, i: number) => <StripView key={i} s={q} i={i} at={q.on ? at(q.on) : s} source={i === b.strips.length - 1 ? b.source : undefined} />)}</div>;
      case 'quote': return <Quote head={b.head} text={b.text} mark={b.mark} markAt={at(b.markAt)} source={b.source} t0={s} />;
      case 'slip': return <Slip rows={b.rows} stamp={b.stamp} stampAt={at(b.stampAt)} note={b.note} t0={s} />;
      case 'route': return <Chain items={b.items} at={at} t0={s} stuck={b.stuck} token={b.token} />;
      case 'cards': return <List items={b.items} at={at} t0={s} />;
      default: return null;
    }
  };
  const scenes: Scene[] = beats.map((b, i) => {
    const x = block(b, T[i] || -1);
    return {id: `b${i}`, from: T[i], to: T[i + 1] ?? end, tIn: b.tIn ?? 'cut', el: (
      <Desk>
        <Print big={!x} small={600}><Posters lines={L} layer="behind" ready={ready} look={() => ON_PHOTO} /><Head lines={L} style={{filter: GRADE}} /></Print>
        {x && <div style={{position: 'absolute', left: 60, right: 60, top: 100, height: 740, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>{x}</div>}
      </Desk>
    )};
  });
  const show = (q: number) => beats[Math.max(0, T.filter((x) => q >= x - 0.04).length - 1)].show;
  return (
    <AbsoluteFill>
      <Timeline scenes={scenes} />
      <Posters lines={L} layer="front" ready={ready} look={(q) => (show(q) === 'face' ? ON_PHOTO : ON_DESK)} />
      <Sound beats={beats} T={T} at={at} extra={hits(L)} />
    </AbsoluteFill>
  );
};
