import React from 'react';
import {AbsoluteFill, interpolate, OffthreadVideo, random, staticFile} from 'remotion';
import {lin, usePop, useT} from './Kit';

/* Messy Take: ready-made blocks. All text comes from visuals.json, nothing here is tied to one topic. */
export const K = {bg: '#120E2A', card: '#1E1842', line: '#3B3273', gold: '#FFC93C', red: '#FF4D6D', green: '#4BF2A7', cyan: '#5CE1FF', dim: '#A9A2D6'};
export const col = (k?: string) => (({y: K.gold, r: K.red, g: K.green, c: K.cyan}) as Record<string, string>)[k ?? 'y'] ?? k ?? K.gold;
/* heading font of all blocks, the same family as the captions */
export const HD: React.CSSProperties = {fontFamily: 'MT Inter, Archivo Black, sans-serif', fontWeight: 800, letterSpacing: '-0.035em', wordSpacing: '0.14em'};
export const TALL: React.CSSProperties = {fontFamily: 'MT Anton, sans-serif', fontWeight: 400, letterSpacing: 0};
export const PUFF: React.CSSProperties = {fontFamily: 'MT Bagel, sans-serif', fontWeight: 400, letterSpacing: '-0.02em'};
/* "EVERY DAY LATE" -> last word in the serif */
export const Mix: React.FC<{text: string; c?: string}> = ({text, c = K.gold}) => {
  const w = text.split(' '); const last = w.pop()!;
  return <>{w.join(' ')} <span style={{fontFamily: 'MT Playfair, serif', fontWeight: 900, fontStyle: 'italic', letterSpacing: '-0.02em', fontSize: '1.15em', color: c, textTransform: 'lowercase'}}>{last}</span></>;
};
export type At = (phrase: string) => number;
export type Item = {text: string; on?: string; c?: string; mark?: 'yes' | 'no'};

const GRADE = 'brightness(1.12) contrast(1.07) saturate(1.06)';
export const Face: React.FC<{starts: number[]; src: string; behind?: (video: React.CSSProperties) => React.ReactNode}> = ({starts, src, behind}) => {
  const t = useT();
  const s = starts.filter((x) => t >= x - 0.001).length % 2 ? 1 : 1.03;   // wide, no punch-ins
  const look = {filter: GRADE, transform: `scale(${s})`, transformOrigin: '50% 45%'};
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <OffthreadVideo src={staticFile(src)} muted style={{width: 1080, height: 1920, ...look}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,6,30,.35) 0%, transparent 22%, transparent 62%, rgba(10,6,30,.7) 100%)'}} />
      {behind?.(look)}
    </AbsoluteFill>
  );
};

export const Stage: React.FC<{c?: string; children: React.ReactNode}> = ({c = K.gold, children}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 55% at 50% 38%, ${c}22, transparent 70%), ${K.bg}`}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,.09) 2px, transparent 2.5px)', backgroundSize: '54px 54px'}} />
    {children}
  </AbsoluteFill>
);

export const Mark: React.FC<{ok?: boolean; size?: number}> = ({ok, size = 84}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{flex: 'none'}}>
    <circle cx="50" cy="50" r="48" fill={ok ? K.green : K.red} />
    <path d={ok ? 'M27 52 L44 69 L74 35' : 'M32 32 L68 68 M68 32 L32 68'} stroke="#0b0b12" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* cards that drop in one by one, with a tick or cross */
export const Cards: React.FC<{items: Item[]; at: At; from: number; y?: number}> = ({items, at, from, y = 110}) => (
  <div style={{position: 'absolute', top: y, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 22}}>
    {items.map((it, i) => <Card key={i} it={it} t0={it.on ? at(it.on) : from} />)}
  </div>
);
const Card: React.FC<{it: Item; t0: number}> = ({it, t0}) => {
  const p = usePop(t0 - 0.05, 12, 0.5);
  const size = Math.min(92, 1400 / it.text.length);
  return (
    <div style={{opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * -90}px) scale(${0.85 + 0.15 * p})`, display: 'flex', alignItems: 'center', gap: 28, background: '#fff', borderRadius: 34, padding: '24px 34px',
      boxShadow: `0 14px 0 ${it.mark === 'no' ? K.red : K.green}, 0 34px 60px rgba(0,0,0,.45)`}}>
      <Mark ok={it.mark !== 'no'} />
      <div style={{...HD, fontSize: size, color: '#15102e', whiteSpace: 'nowrap', letterSpacing: -1}}>{it.text}</div>
    </div>
  );
};

/* number that counts up */
export const Count: React.FC<{to: number; unit: string; label: string; source?: string; at0: number; hit: number}> = ({to, unit, label, source, at0, hit}) => {
  const p = usePop(at0, 13, 0.5); const t = useT();
  const n = Math.round(lin(t, at0, hit + 0.25, 0, to)); const b = usePop(hit + 0.25, 8, 0.4);
  return (
    <div style={{position: 'absolute', top: 90, left: 50, right: 50, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * -200}px)`, background: K.bg, border: `6px solid ${K.gold}`, borderRadius: 44, padding: '20px 20px 28px', textAlign: 'center', boxShadow: '0 30px 70px rgba(0,0,0,.5)'}}>
      <div style={{...HD, fontSize: 148, lineHeight: 1.05, color: K.gold, whiteSpace: 'nowrap', letterSpacing: -3, transform: `scale(${t >= hit + 0.25 ? interpolate(b, [0, 1], [1.14, 1]) : 1})`}}>{n} {unit}</div>
      <div style={{...HD, fontSize: 50, color: '#fff'}}>{label}</div>
      {source && <div style={{fontFamily: 'MT Inter', fontWeight: 700, fontSize: 30, color: K.dim, marginTop: 10}}>{source}</div>}
    </div>
  );
};

/* something travels through stops and gets stuck (or arrives) */
export const Route: React.FC<{items: Item[]; at: At; from: number; token: string; stuck?: string; stuckText?: string}> = ({items, at, from, token, stuck, stuckText}) => {
  const t = useT();
  const H = 235, GAP = 190, Y0 = 170, X = 120;
  const tm = items.map((it) => (it.on ? at(it.on) : from));
  const sAt = stuck ? at(stuck) : 1e9;
  const last = items.length - 1;
  const cy = (i: number) => Y0 + i * (H + GAP) + H / 2;
  let y = cy(0);
  for (let i = 1; i <= last; i++) {
    const end = stuck && i === last ? cy(i) - H / 2 - 70 : cy(i);
    y += (end - cy(i - 1)) * lin(t, tm[i] - 0.25, tm[i] + 0.35);
  }
  const bad = t >= sAt; const sh = bad ? Math.sin((t - sAt) * 60) * 16 * Math.max(0, 1 - (t - sAt) / 0.45) : 0;
  const pb = usePop(sAt, 9, 0.5); const pc = usePop(from + 0.12, 11, 0.5);
  return (
    <>
      {items.slice(1).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: 840 - 7, top: cy(i), width: 14, height: H + GAP, borderRadius: 7,
          backgroundImage: `repeating-linear-gradient(180deg, ${bad && i + 1 === last ? K.red : K.line} 0 26px, transparent 26px 46px)`, backgroundPositionY: (t * 90) % 46}} />
      ))}
      {items.map((it, i) => {
        const on = t >= tm[i] && !(stuck && i === last); const dead = bad && i === last; const c = dead ? K.red : on ? col(it.c) : K.line;
        return (
          <div key={i} style={{position: 'absolute', left: X - 60, right: 60, top: Y0 + i * (H + GAP), height: H, boxSizing: 'border-box', borderRadius: 40, background: K.card, border: `7px solid ${c}`, display: 'flex', alignItems: 'center', paddingLeft: 48, boxShadow: on || dead ? `0 0 60px ${c}44` : 'none'}}>
            <div style={{...HD, fontSize: Math.min(98, 1050 / it.text.length), color: on || dead ? '#fff' : K.dim, whiteSpace: 'nowrap'}}>{it.text}</div>
          </div>
        );
      })}
      {bad && <div style={{position: 'absolute', left: 60, width: 660, top: cy(last) - H / 2 - 168, display: 'flex', justifyContent: 'center', transform: `scale(${pb}) rotate(-3deg)`}}>
        <div style={{...TALL, fontSize: 112, lineHeight: 1.1, color: '#fff', background: K.red, borderRadius: 22, padding: '6px 34px 12px', boxShadow: '0 12px 0 rgba(0,0,0,.45)'}}>{stuckText}</div></div>}
      <div style={{position: 'absolute', left: 840 - 80 + sh, top: y - 80, width: 160, height: 160, borderRadius: 80, boxSizing: 'border-box', background: bad ? K.red : K.gold, border: `10px solid ${bad ? '#ffb3c1' : '#FFE9A6'}`, transform: `scale(${pc})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'MT Inter', fontWeight: 700, fontSize: 96, color: '#15102e', boxShadow: `0 0 70px ${bad ? K.red : K.gold}88, 0 16px 30px rgba(0,0,0,.5)`}}>{token}</div>
    </>
  );
};

/* a rule in plain words with its source. Deliberately NOT styled like a screenshot */
export const Rule: React.FC<{title: string; text: string; mark: string; markAt: number; source: string; at0: number}> = ({title, text, mark, markAt, source, at0}) => {
  const p = usePop(at0 - 0.05, 12, 0.5); const t = useT(); const h = lin(t, markAt, markAt + 0.35) * 100;
  const [a, b] = text.split(mark);
  return (
    <div style={{position: 'absolute', top: 80, left: 50, right: 50, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * -220}px) rotate(${-1.2 * p}deg)`, background: '#FFFDF5', borderRadius: 34, padding: '26px 40px 30px', boxShadow: `0 14px 0 ${K.gold}, 0 34px 70px rgba(0,0,0,.5)`}}>
      <div style={{...HD, fontSize: 44, color: '#6a5b00'}}>{title}</div>
      <div style={{...HD, fontSize: 68, lineHeight: 1.14, color: '#15102e', margin: '8px 0 14px'}}>{a}<span style={{background: `linear-gradient(90deg, #FFE046 ${h}%, transparent ${h}%)`, borderRadius: 8, padding: '0 8px', whiteSpace: 'nowrap'}}>{mark}</span>{b}</div>
      <div style={{fontFamily: 'MT Inter', fontWeight: 700, fontSize: 30, color: '#6b6785'}}>{source}</div>
    </div>
  );
};

/* rows that add up */
export const Ledger: React.FC<{title: string; rows: [string, string][]; at0: number; step: number}> = ({title, rows, at0, step}) => {
  const p = usePop(at0, 13, 0.5);
  return (
    <div style={{position: 'absolute', top: 210, left: 60, right: 60}}>
      <div style={{...HD, fontSize: 84, lineHeight: 1.05, color: '#fff', textAlign: 'center', marginBottom: 50, transform: `scale(${0.8 + 0.2 * p})`}}><Mix text={title} /></div>
      {rows.map(([a, b], i) => <Row key={i} a={a} b={b} at={at0 + 0.1 + i * step} big={i === rows.length - 1} />)}
    </div>
  );
};
const Row: React.FC<{a: string; b: string; at: number; big: boolean}> = ({a, b, at, big}) => {
  const p = usePop(at, 11, 0.5);
  return (
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 210, boxSizing: 'border-box', padding: '0 44px', marginBottom: 30, borderRadius: 38, background: big ? K.gold : K.card, border: `6px solid ${big ? '#FFE9A6' : K.line}`,
      opacity: Math.min(1, p * 2), transform: `translateX(${(1 - p) * (random(a) > 0.5 ? 600 : -600)}px)`, color: big ? '#15102e' : '#fff'}}>
      <div style={{...HD, fontSize: 74}}>{a}</div>
      <div style={{...HD, fontSize: 140, color: big ? '#15102e' : K.gold}}>{b}</div>
    </div>
  );
};
