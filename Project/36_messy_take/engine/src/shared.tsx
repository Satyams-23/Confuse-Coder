import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {FPS, Word} from './Kit';
import {TType} from './Transitions';
import {At} from './Blocks';
import {Line} from './Lockup';

/* Used by all three themes: finding a spoken phrase, and the sound track. */
/* eslint-disable @typescript-eslint/no-explicit-any */
export type Beat = {from: string; show: string; tIn?: TType; [k: string]: any};
export type Props = {words: Word[]; cuts: {starts: number[]; frames: number}; beats: Beat[]; lines: Line[]; world?: any; accent?: string};
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9ऀ-ॿ]/g, '');
/* "status check" = when that phrase starts, "gaya#2" = its second time */
export const finder = (words: Word[]): At => (q) => {
  if (q === 'start') return 0;
  const [phrase, nth] = q.split('#');
  const ps = phrase.split(/\s+/).map(norm);
  let hit = 0;
  for (let i = 0; i + ps.length <= words.length; i++) if (ps.every((p, j) => norm(words[i + j].w) === p) && ++hit === Number(nth ?? 1)) return words[i].s;
  throw new Error(`visuals: phrase not found: "${q}"`);
};

const SFX: Partial<Record<TType, [string, number]>> = {
  smear: ['whoosh', 0.25], smearL: ['whoosh', 0.25], smearUp: ['whoosh', 0.22], zoomThru: ['whoosh', 0.28], punch: ['impact', 0.18], flip: ['whoosh', 0.2], tear: ['whoosh', 0.22], iris: ['whoosh', 0.2],
};
export type Hit = [number, string, number];
export const Sound: React.FC<{beats: Beat[]; T: number[]; at: At; extra?: Hit[]}> = ({beats, T, at, extra = []}) => {
  const sfx: Hit[] = [[0, 'impact', 0.2], ...extra];
  beats.forEach((b, i) => {
    const s = b.tIn && SFX[b.tIn];
    if (s) sfx.push([T[i] - 0.16, ...s]);
    [...(b.items ?? []), ...(b.strips ?? [])].forEach((it: any) => it.on && sfx.push([at(it.on), 'pop', 0.16]));
    if (b.stuck) sfx.push([at(b.stuck), 'error', 0.2]);
    if (b.stampAt) sfx.push([at(b.stampAt), 'impact', 0.28]);
    if (b.markAt) sfx.push([at(b.markAt), 'click', 0.2]);
    if (b.hit) sfx.push([at(b.hit) + 0.25, 'ding', 0.18]);
    if (b.show === 'ledger') b.rows.forEach((_: any, k: number) => sfx.push([T[i] + 0.1 + k * (b.step ?? 0.4), 'click', 0.2]));
  });
  return (
    <>
      <Audio src={staticFile('voice.wav')} />
      {sfx.map(([t, s, v], i) => <Sequence key={i} from={Math.max(0, Math.round(t * FPS))} durationInFrames={45} layout="none"><Audio src={staticFile(`sfx/${s}.wav`)} volume={v} /></Sequence>)}
    </>
  );
};
