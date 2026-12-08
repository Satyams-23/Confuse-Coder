import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {BigWordsTheme} from './BigWordsTheme';
import {ExplainerTheme} from './ExplainerTheme';
import {ProofTheme} from './ProofTheme';
import {Props} from './shared';
// Messy Take themes. Rendered by tools/render.mjs, which passes words, cuts and beats as props.
const THEMES: Record<string, React.FC<Props>> = {'big-words': BigWordsTheme, proof: ProofTheme, explainer: ExplainerTheme};
const Root: React.FC = () => React.createElement(React.Fragment, null, ...Object.entries(THEMES).map(([id, component]) =>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  React.createElement(Composition as React.FC<any>, {key: id, id, component, fps: 30, width: 1080, height: 1920, durationInFrames: 30,
    defaultProps: {words: [], cuts: {starts: [], frames: 30}, beats: [], lines: []}, calculateMetadata: ({props}: {props: Props}) => ({durationInFrames: props.cuts.frames})})));
registerRoot(Root);
