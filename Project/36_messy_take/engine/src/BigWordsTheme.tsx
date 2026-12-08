import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FPS} from './Kit';
import {Drift, Scene, Timeline} from './Transitions';
import {Cards, col, Count, Face, Ledger, Route, Rule, Stage} from './Blocks';
import {build, FACE, Head, hits, Posters, useCaptionFonts} from './Lockup';
import {Beat, finder, Props, Sound} from './shared';

/* Theme 1: full-screen face, giant words, short blocks. Everything comes from words.json + cuts.json + visuals.json */
const FULL = ['route', 'ledger'];

export const BigWordsTheme: React.FC<Props> = ({words, cuts, beats, lines, accent}) => {
  const ready = useCaptionFonts(); const pal = accent ? {hot: accent} : undefined;
  const at = finder(words); const end = cuts.frames / FPS;
  const T = beats.map((b) => at(b.from));
  const L = React.useMemo(() => build(lines, words, finder(words)), [lines, words]);
  const face = <Face starts={cuts.starts} src="face.mp4" behind={(v) => <><Posters lines={L} layer="behind" ready={ready} look={() => ({...FACE, pal})} /><Head lines={L} style={v} /></>} />;
  const el = (b: Beat, t0: number, t1: number) => {
    const full = FULL.includes(b.show);
    const x = b.show === 'cards' ? <Cards items={b.items} at={at} from={t0 || -1} />
      : b.show === 'count' ? <Count to={b.to} unit={b.unit} label={b.label} source={b.source} at0={t0} hit={at(b.hit)} />
      : b.show === 'route' ? <Route items={b.items} at={at} from={t0} token={b.token} stuck={b.stuck} stuckText={b.stuckText} />
      : b.show === 'rule' ? <Rule title={b.title} text={b.text} mark={b.mark} markAt={at(b.markAt)} source={b.source} at0={t0} />
      : b.show === 'ledger' ? <Ledger title={b.title} rows={b.rows} at0={t0} step={b.step ?? 0.4} /> : null;
    return full ? <Stage c={col(b.c)}><Drift from={t0} to={t1} z={0.025} dy={-8}>{x}</Drift></Stage> : <>{face}{x}</>;
  };
  // neighbouring face beats share one continuous shot, so only full-screen blocks get a transition
  const scenes: Scene[] = beats.map((b, i) => ({id: `b${i}`, from: T[i], to: T[i + 1] ?? end, tIn: b.tIn ?? 'cut', el: el(b, T[i], T[i + 1] ?? end)}));
  const now = (t: number) => beats[Math.max(0, T.filter((x) => t >= x - 0.04).length - 1)];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Timeline scenes={scenes} />
      <Posters lines={L} layer="front" ready={ready} look={(t) => (FULL.includes(now(t).show) ? {k: 0.8, y: 1570, max: 920, pal} : {...FACE, pal})} />
      <Sound beats={beats} T={T} at={at} extra={hits(L)} />
    </AbsoluteFill>
  );
};
