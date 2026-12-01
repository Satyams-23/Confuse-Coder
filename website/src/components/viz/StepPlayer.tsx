"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SPEEDS = [0.5, 1, 2, 4];

/** Shared playback state for every visualizer: current step, play/pause, speed. */
export function useStepPlayer(count: number, input?: unknown) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const last = Math.max(0, count - 1);

  // New input (graph edited, start changed) → back to step 0.
  useEffect(() => {
    setI(0);
    setPlaying(false);
  }, [count, input]);

  useEffect(() => {
    if (!playing) return;
    if (i >= last) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setI((v) => Math.min(v + 1, last)), 1100 / speed);
    return () => clearTimeout(t);
  }, [playing, i, last, speed]);

  const go = useCallback((n: number) => setI(Math.max(0, Math.min(n, last))), [last]);
  const toggle = useCallback(() => {
    if (i >= last) {
      setI(0);
      setPlaying(true);
    } else setPlaying((p) => !p);
  }, [i, last]);

  return { i, last, playing, speed, setSpeed, go, toggle, reset: () => (setPlaying(false), setI(0)) };
}

export type Player = ReturnType<typeof useStepPlayer>;

export function PlayerControls({ p }: { p: Player }) {
  const ref = useRef<HTMLDivElement>(null);
  const onKey = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).tagName === "SELECT") return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      p.go(p.i + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      p.go(p.i - 1);
    } else if (e.key === " " && (e.target as HTMLElement).tagName !== "BUTTON") {
      e.preventDefault();
      p.toggle();
    }
  };
  return (
    <div className="v-ctrl" ref={ref} onKeyDown={onKey}>
      <div className="v-btns">
        <button className="d-btn" onClick={p.reset} disabled={p.i === 0} aria-label="Shuru se">
          ⏮
        </button>
        <button className="d-btn" onClick={() => p.go(p.i - 1)} disabled={p.i === 0} aria-label="Pichla step">
          ◀
        </button>
        <button className="d-btn primary v-play" onClick={p.toggle} aria-label={p.playing ? "Pause" : "Play"}>
          {p.playing ? "⏸ Pause" : p.i >= p.last ? "↻ Replay" : "▶ Play"}
        </button>
        <button className="d-btn" onClick={() => p.go(p.i + 1)} disabled={p.i >= p.last} aria-label="Agla step">
          ▶
        </button>
        <button className="d-btn" onClick={() => p.go(p.last)} disabled={p.i >= p.last} aria-label="Last step">
          ⏭
        </button>
        <label className="v-speed">
          <span className="sr-only">Speed</span>
          <select value={p.speed} onChange={(e) => p.setSpeed(+e.target.value)}>
            {SPEEDS.map((s) => (
              <option key={s} value={s}>
                {s}x
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="v-scrub">
        <input
          type="range"
          min={0}
          max={p.last}
          value={p.i}
          onChange={(e) => p.go(+e.target.value)}
          aria-label="Step"
        />
        <span>
          {p.i + 1}/{p.last + 1}
        </span>
      </div>
    </div>
  );
}

/** Code with the running line highlighted. */
export function CodePanel({ lines, active, title }: { lines: string[]; active: number; title: string }) {
  return (
    <div className="v-panel">
      <div className="v-panel-h">{title}</div>
      <pre className="v-code">
        {lines.map((l, k) => (
          <div key={k} className={k + 1 === active ? "on" : ""}>
            <span className="v-ln">{k + 1}</span>
            {l || " "}
          </div>
        ))}
      </pre>
    </div>
  );
}
