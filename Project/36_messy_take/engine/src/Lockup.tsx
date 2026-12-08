import React from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {measureText} from '@remotion/layout-utils';
import {FPS, Word} from './Kit';

/* Mixed-font captions: every spoken phrase is a small poster. Written in visuals.<theme>.json as
   lines: [{rows: ["paisa", "KAT_GAYA/tall.red"], pos: "behind"}]      word/font.colour.effect, _ joins words that appear together.
   Rows use the spoken words in order, so a missing or extra word stops the render. */
type Font = {family: string; weight: number; style: string; size: number; track: number; lh: number};
const FONTS: Record<string, Font> = {
  small: {family: 'MT Inter', weight: 800, style: 'normal', size: 84, track: -0.045, lh: 1},
  big: {family: 'MT Inter', weight: 800, style: 'normal', size: 176, track: -0.06, lh: 0.9},
  slant: {family: 'MT Inter', weight: 900, style: 'italic', size: 170, track: -0.05, lh: 0.9},
  serif: {family: 'MT Playfair', weight: 900, style: 'italic', size: 178, track: -0.03, lh: 0.95},
  script: {family: 'MT Dafoe', weight: 400, style: 'normal', size: 190, track: 0, lh: 0.85},
  fancy: {family: 'MT Monsieur', weight: 400, style: 'normal', size: 260, track: 0, lh: 0.7},
  tall: {family: 'MT Anton', weight: 400, style: 'normal', size: 270, track: -0.01, lh: 1.02},
  puffy: {family: 'MT Bagel', weight: 400, style: 'normal', size: 200, track: -0.02, lh: 0.95},
};
const FILES: [string, string, string, string][] = [
  ['MT Inter', 'inter-tight-latin-800-normal', '800', 'normal'], ['MT Inter', 'inter-tight-latin-ext-800-normal', '800', 'normal'], ['MT Inter', 'inter-tight-latin-900-italic', '900', 'italic'], ['MT Playfair', 'playfair-display-latin-900-italic', '900', 'italic'],
  ['MT Dafoe', 'mr-dafoe-latin-400-normal', '400', 'normal'], ['MT Monsieur', 'monsieur-la-doulaise-latin-400-normal', '400', 'normal'], ['MT Anton', 'anton-latin-400-normal', '400', 'normal'], ['MT Bagel', 'bagel-fat-one-latin-400-normal', '400', 'normal'],
];
/* white = normal text, hot = accent, red = bad. A theme can swap them (Look.pal) */
const COL: Record<string, string> = {white: '#FFFFFF', hot: '#D2FF3A', red: '#FF3347', ink: '#15102E', orange: '#FF8A1F', sky: '#7FD8FF'};
const FX = ['strike', 'circle', 'under', 'select', 'tape', 'echo', 'outline'];

export const useCaptionFonts = () => {
  const [ok, set] = React.useState(false);
  const [h] = React.useState(() => delayRender('caption fonts'));
  React.useEffect(() => {
    Promise.all(FILES.map(async ([family, f, weight, style]) => { const x = new FontFace(family, `url(${staticFile(`fonts/captions/${f}.woff2`)})`, {weight, style, ...(f.includes('-ext-') ? {unicodeRange: 'U+20A0-20C0'} : {})}); await x.load(); document.fonts.add(x); }))
      .then(() => { set(true); requestAnimationFrame(() => continueRender(h)); });
  }, [h]);
  return ok;
};

export type Line = {rows: string[]; pos?: 'behind'; all?: boolean; until?: string; note?: string; size?: number; y?: number; align?: string; rot?: number};
export type Look = {k: number; y: number; max: number; pal?: Record<string, string>; tape?: string; flat?: boolean};   // how captions look on this kind of beat
type Tok = {txt: string; s: number; font: string; col: string; fx: string[]};
type Built = Line & {toks: Tok[][]; s: number; e: number};
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]/g, '');

export const build = (lines: Line[], words: Word[], at: (q: string) => number): Built[] => {
  let n = 0;
  const out = lines.map((l) => {
    const first = n;
    const toks = l.rows.map((r) => r.split(/\s+/).map((tk): Tok => {
      const [raw, spec = ''] = tk.split('/'); const parts = spec.split('.').filter(Boolean);
      const s = words[n]?.s ?? 0;
      raw.split('_').forEach((w) => { if (norm(words[n]?.w ?? '') !== norm(w)) throw new Error(`captions: expected "${words[n]?.w}" (word ${n + 1}), got "${w}" in "${r}"`); n++; });
      parts.forEach((p) => { if (!FONTS[p] && !COL[p] && !FX.includes(p)) throw new Error(`captions: unknown style "${p}" in "${tk}"`); });
      return {txt: raw.replace(/_/g, ' '), s: l.all ? -9 : s, font: parts.find((p) => FONTS[p]) ?? 'small', col: parts.find((p) => COL[p]) ?? 'white', fx: parts.filter((p) => FX.includes(p))};
    }));
    return {...l, toks, s: words[first].s, e: words[n - 1].e};
  });
  if (n !== words.length) throw new Error(`captions: ${words.length - n} spoken words have no caption, from "${words[n].w}"`);
  return out.map((l, i) => ({...l, e: l.until ? at(l.until) : Math.min(out[i + 1]?.s ?? l.e + 0.8, l.e + 0.7)}));
};

const GAP = '0.09em';
const ease = Easing.out(Easing.cubic);
const seg = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

/* marks are drawn by hand after the word lands */
const Draw: React.FC<{d: string; p: number; c: string; w: number; box: string; round?: boolean; style: React.CSSProperties}> = ({d, p, c, w, box, round, style}) => (
  <span style={{position: 'absolute', padding: 24, margin: -24, boxSizing: 'content-box', opacity: p > 0.01 ? 1 : 0, ...style,
    maskImage: p >= 1 ? undefined : round ? `conic-gradient(from 20deg, transparent ${(1 - p) * 360}deg, #000 0)` : `linear-gradient(90deg, #000 ${p * 100}%, transparent 0)`}}>
    <svg viewBox={box} preserveAspectRatio="none" style={{display: 'block', width: '100%', height: '100%', overflow: 'visible'}}>
      <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  </span>
);

const W: React.FC<{k: Tok; size: number; behind?: boolean; look: Look}> = ({k, size, behind, look}) => {
  const C = {...COL, ...look.pal}; const kc = C[k.col];
  const f = useCurrentFrame() - Math.round((k.s - 0.04) * FPS); const F0 = FONTS[k.font];
  const pop = spring({frame: f, fps: FPS, config: {damping: k.font === 'puffy' ? 8 : 15, mass: 0.4}});
  const q = seg(f, 0, 5); const m = seg(f, 4, 11); const writes = k.font === 'script' || k.font === 'fancy';
  const tape = k.fx.includes('tape'); const sel = k.fx.includes('select'); const out = k.fx.includes('outline');
  const tr = k.font === 'tall' ? `scale(${1 + (1 - q) * 0.35})` : k.font === 'puffy' ? `scale(${0.4 + 0.6 * pop}) rotate(${(1 - pop) * -8}deg)` : k.font === 'slant' ? `translateX(${(1 - q) * -70}px)` : writes ? 'none' : `translateY(${(1 - pop) * size * 0.45}px)`;
  const c = tape ? COL.ink : kc;
  const text: React.CSSProperties = {
    fontFamily: F0.family, fontWeight: F0.weight, fontStyle: F0.style, fontSize: size, letterSpacing: `${F0.track}em`, lineHeight: F0.lh, wordSpacing: GAP, whiteSpace: 'nowrap', display: 'block',
    color: out ? 'transparent' : c, WebkitTextStroke: out ? `4px ${c}` : writes ? `${size * 0.016}px ${c}` : undefined,
    textShadow: tape || out || look.flat ? 'none' : behind ? '0 6px 30px rgba(10,6,30,.35)' : '0 3px 8px rgba(10,6,30,.55), 0 8px 44px rgba(10,6,30,.6)',
  };
  return (
    <span style={{position: 'relative', display: 'inline-block', opacity: f < 0 ? 0 : writes ? 1 : q, transform: tr, filter: q < 1 && !writes ? `blur(${(1 - q) * 9}px)` : undefined, padding: tape || sel ? '0 .04em' : 0}}>
      {tape && <span style={{position: 'absolute', left: -size * 0.14, right: -size * 0.14, top: '4%', bottom: '2%', background: look.tape ?? kc, transform: `rotate(-1.6deg) scaleX(${q})`, transformOrigin: '0 50%', clipPath: 'polygon(0 6%, 1.5% 30%, 0 55%, 1.2% 78%, 0 100%, 99% 97%, 100% 70%, 98.6% 48%, 100% 22%, 99% 0)'}} />}
      {k.fx.includes('echo') && [2, 1].map((i) => <span key={i} style={{...text, position: 'absolute', left: 0, top: -i * size * 0.3 * seg(f, 3, 9), color: 'transparent', WebkitTextStroke: `3px ${c}`, opacity: 0.75 / i, textShadow: 'none'}}>{k.txt}</span>)}
      <span style={{...text, position: 'relative', clipPath: writes ? `inset(-60% ${100 - 130 * seg(f, 0, 8)}% -60% -30%)` : undefined}}>{k.txt}</span>
      {k.fx.includes('strike') && <Draw box="0 0 100 10" d="M0 7 C 30 4, 65 6, 100 1" p={m} c={C.red} w={size * 0.085} style={{left: '-5%', width: '110%', top: '44%', height: '16%'}} />}
      {k.fx.includes('under') && <Draw box="0 0 100 10" d="M1 5 C 30 0, 70 1, 99 4 C 70 4, 40 6, 22 10" p={m} c={k.col === 'white' ? C.hot : kc} w={size * 0.055} style={{left: '-2%', width: '104%', bottom: '-10%', height: '14%'}} />}
      {k.fx.includes('circle') && <Draw round box="0 0 100 100" d="M62 4 C 20 -4, -3 28, 2 56 C 8 96, 60 104, 86 88 C 112 68, 98 16, 44 6" p={seg(f, 4, 14)} c={C.red} w={9} style={{left: '-9%', width: '118%', top: '-12%', height: '128%'}} />}
      {sel && <span style={{position: 'absolute', inset: `${-size * 0.04}px ${-size * 0.1}px`, border: `4px solid ${COL.sky}`, background: `${COL.sky}33`, zIndex: -1, clipPath: m < 1 ? `inset(-30px ${(1 - m) * 100}% ${(1 - m) * 100}% -30px)` : undefined}}>
        {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y]) => <i key={`${x}${y}`} style={{position: 'absolute', width: 20, height: 20, background: '#fff', border: `4px solid ${COL.sky}`, left: `${x * 100}%`, top: `${y * 100}%`, transform: 'translate(-50%,-50%)'}} />)}
        <svg width="74" height="74" viewBox="0 0 24 24" style={{position: 'absolute', left: '100%', top: '100%', transform: 'translate(2px, 2px)'}}><path d="M3 2 L21 10 L13 13 L10 21 Z" fill="#15102E" stroke="#fff" strokeWidth="1.6" /></svg>
      </span>}
    </span>
  );
};

const Poster: React.FC<{l: Built; look: Look}> = ({l, look}) => {
  const {max, k} = look; const y = l.y ?? (l.pos === 'behind' ? 255 : look.y);
  const frame = useCurrentFrame(); const zoom = 1 + 0.02 * interpolate(frame / FPS, [l.s, l.e], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // every row is measured with its real fonts, then shrunk if it is too wide
  const rows = l.toks.map((r) => {
    const size = r.map((t) => FONTS[t.font].size * k * (l.size ?? 1));
    const w = r.reduce((a, t, i) => { const f = FONTS[t.font]; return a + measureText({text: t.txt, fontFamily: f.family, fontWeight: f.weight, fontSize: size[i], letterSpacing: `${f.track}em`, additionalStyles: {fontStyle: f.style, wordSpacing: GAP}}).width + (i ? 28 : 0); }, 0);
    const s = Math.min(1, max / w); return {r, size: size.map((x) => x * s), w: w * s};
  });
  const wide = Math.max(...rows.map((r) => r.w)); const al = l.align ?? (rows.length === 1 ? 'c' : rows.length === 2 ? 'lr' : 'lcr');
  return (
    <div style={{position: 'absolute', left: 540 - wide / 2, width: wide, top: y, transform: `translateY(-50%) rotate(${l.rot ?? 0}deg) scale(${zoom})`}}>
      {rows.map(({r, size}, i) => { const a = al[Math.min(i, al.length - 1)]; return (
        <div key={i} style={{display: 'flex', gap: 28, alignItems: 'baseline', justifyContent: a === 'l' ? 'flex-start' : a === 'r' ? 'flex-end' : 'center', marginTop: i ? -6 * k : 0, position: 'relative', zIndex: r.some((t) => ['script', 'fancy'].includes(t.font)) ? 2 : 1}}>
          {r.map((t, j) => <W key={j} k={t} size={size[j]} behind={l.pos === 'behind'} look={look} />)}
        </div>); })}
      {l.note && <div style={{fontFamily: 'MT Inter', fontWeight: 800, fontSize: 34, color: '#fff', textAlign: 'center', marginTop: 14, textShadow: '0 2px 8px rgba(0,0,0,.8)'}}>{l.note}</div>}
    </div>
  );
};

export const hits = (lines: Built[]): [number, string, number][] => lines.flatMap((l) => l.toks.flat().flatMap((t): [number, string, number][] => t.s < 0 ? []
  : t.font === 'tall' ? [[t.s, 'impact', 0.2]] : t.font === 'puffy' || t.fx.includes('tape') ? [[t.s, 'pop', 0.18]] : t.fx.includes('select') ? [[t.s + 0.15, 'click', 0.22]] : t.fx.includes('strike') || t.fx.includes('circle') ? [[t.s + 0.1, 'whoosh', 0.14]] : []));

export const FACE: Look = {k: 1, y: 1470, max: 980};
export const Posters: React.FC<{lines: Built[]; layer: 'behind' | 'front'; look?: (t: number) => Look; ready: boolean}> = ({lines, layer, look = () => FACE, ready}) => {
  const t = useCurrentFrame() / FPS;
  if (!ready) return null;
  const on = lines.filter((l) => t >= l.s - 0.04 && t < l.e - 0.04 && (l.pos === 'behind') === (layer === 'behind'));
  // the look is picked where the phrase starts, so it never changes halfway
  return <>{on.map((l) => <Poster key={l.s} l={l} look={look(l.s)} />)}</>;
};

/* head cut-out (tools/head.py) drawn again over the words, only while a "behind" line is on */
export const Head: React.FC<{lines: Built[]; style: React.CSSProperties}> = ({lines, style}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  return lines.some((l) => l.pos === 'behind' && t >= l.s - 0.04 && t < l.e - 0.04) ? <AbsoluteFill><Img src={staticFile(`head/${f}.png`)} style={{width: 1080, height: 1920, ...style}} /></AbsoluteFill> : null;
};
