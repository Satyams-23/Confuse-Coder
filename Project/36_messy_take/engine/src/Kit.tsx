import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const FPS = 30;
export type Word = {w: string; s: number; e: number; k?: string};
export const useT = () => useCurrentFrame() / FPS;

/** 0 -> 1 spring that starts at time `at` (seconds) */
export const usePop = (at: number, damping = 14, mass = 0.6) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return spring({frame: frame - Math.round(at * fps), fps, config: {damping, mass}});
};
export const lin = (t: number, a: number, b: number, from = 0, to = 1, ease = Easing.inOut(Easing.cubic)) =>
  interpolate(t, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
