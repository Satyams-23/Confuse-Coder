/** 3D character sample: "Cutting", a chai glass, acts out how to read a Python traceback. All motion is a pure function of time. */
import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {makeWorld, World} from './world';

const W: [number, number, string, number, 0 | 1][] = [
  // start, end, word, phrase, key?
  [0.05, 0.4, 'Python', 0, 0], [0.4, 0.62, 'mein', 0, 0],
  [0.62, 0.86, 'itna', 1, 0], [0.86, 1.1, 'lamba', 1, 1], [1.1, 1.36, 'error', 6, 0], [1.36, 2.1, 'aaya?', 6, 0],
  [2.18, 2.5, 'Ghabrao', 2, 0], [2.5, 3.08, 'mat.', 2, 0],
  [3.18, 3.5, 'Sirf', 3, 0], [3.5, 3.8, 'last', 3, 1], [3.8, 4.0, 'line', 3, 1], [4.0, 4.6, 'padho.', 3, 0],
  [4.7, 5.0, 'Asli', 4, 0], [5.0, 5.3, 'problem', 4, 1],
  [5.3, 5.68, 'wahin', 5, 0], [5.68, 5.92, 'likhi', 5, 0], [5.92, 6.16, 'hoti', 5, 0], [6.16, 7.0, 'hai.', 5, 0],
];
const Captions: React.FC<{t: number}> = ({t}) => {
  const cur = [...W].reverse().find((w) => t >= w[0]);
  if (!cur || t > cur[1] + 0.05) return null;
  return (
    <div style={{position: 'absolute', top: 236, left: 60, right: 60, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 24px', fontFamily: 'DM Sans', fontWeight: 700, fontSize: 92, letterSpacing: -3, lineHeight: 1.12}}>
      {W.filter((w) => w[3] === cur[3] && t >= w[0]).map((w) => {
        const k = Math.min(1, Math.max(0, (t - w[0] + 0.034) / 0.13));
        const now = w === cur;
        const e = 1 - (1 - k) ** 3;
        return (
          <span key={w[0]} style={{position: 'relative', opacity: k === 0 ? 0 : 1, padding: w[4] ? '0 18px' : 0, color: w[4] ? '#17130A' : now ? '#fff' : 'rgba(255,255,255,.62)', transform: `translateY(${(1 - e) * 26}px)`, filter: k < 1 ? `blur(${(1 - e) * 9}px)` : undefined}}>
            {w[4] ? <i style={{position: 'absolute', inset: '4px 0 0', background: '#FFC629', borderRadius: 14, transformOrigin: 'left', transform: `scaleX(${e})`, zIndex: -1}} /> : null}
            {w[2]}
          </span>
        );
      })}
    </div>
  );
};

export const Lab: React.FC = () => {
  const frame = useCurrentFrame();
  const ref = useRef<HTMLCanvasElement>(null);
  const world = useRef<World | null>(null);
  const [ready, setReady] = useState(false);
  const [hold] = useState(() => delayRender('fonts + world'));
  useEffect(() => {
    const F = (n: string, f: string, w: string) => new FontFace(n, `url(${staticFile('fonts/' + f)})`, {weight: w}).load().then((x) => document.fonts.add(x));
    Promise.all([F('DM Sans', 'dm-sans-latin-700-normal.woff2', '700'), F('JB', 'jetbrains-mono-latin-500-normal.woff2', '500'), F('JB', 'jetbrains-mono-latin-700-normal.woff2', '700')]).then(() => {
      world.current = makeWorld(ref.current!);
      setReady(true);
    });
  }, []);
  useLayoutEffect(() => {
    if (!ready) return;
    world.current!.draw(frame / 30);
    continueRender(hold);
  }, [frame, ready, hold]);
  return (
    <AbsoluteFill style={{background: '#2456F0'}}>
      <canvas ref={ref} width={1080} height={1920} />
      <AbsoluteFill style={{background: 'linear-gradient(#2A5BF6 0, #2A5BF6 330px, rgba(42,91,246,0) 520px)', opacity: Math.min(1, Math.max(0, (frame / 30 - 3.2) / 0.3)) * (1 - Math.min(1, Math.max(0, (frame / 30 - 4.55) / 0.3)))}} />
      <AbsoluteFill style={{zIndex: 1}}>{ready ? <Captions t={frame / 30} /> : null}</AbsoluteFill>
    </AbsoluteFill>
  );
};
