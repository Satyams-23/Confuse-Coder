"use client";

import { useState } from "react";

/* ───────── Playground: the memoization reel, playable ───────── */
const fibN = (n: number) => {
  let a = 0,
    b = 1;
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
};
const naiveCalls = (n: number) => 2 * fibN(n + 1) - 1;
const memoCalls = (n: number) => Math.max(1, 2 * n - 1);

function human(n: number) {
  if (n >= 1e7) return `${(n / 1e7).toLocaleString("en-IN", { maximumFractionDigits: 1 })} crore`;
  if (n >= 1e5) return `${(n / 1e5).toLocaleString("en-IN", { maximumFractionDigits: 1 })} lakh`;
  return n.toLocaleString("en-IN");
}
function timeAt1e9(calls: number) {
  const s = calls / 1e9;
  if (s < 1e-3) return "pal bhar mein";
  if (s < 1) return `${(s * 1000).toFixed(0)} ms`;
  if (s < 3600) return `${s.toFixed(1)} sec`;
  if (s < 86400 * 365) return `${(s / 86400).toFixed(1)} din`;
  return `${Math.round(s / (86400 * 365)).toLocaleString("en-IN")} saal`;
}

const DOT_CAP = 900;

export function Playground() {
  const [n, setN] = useState(20);
  const [memo, setMemo] = useState(false);
  const calls = memo ? memoCalls(n) : naiveCalls(n);
  const dots = Math.min(calls, DOT_CAP);

  return (
    <section id="playground" className="d-group">
      <h2 className="d-group-h">
        Playground <span>memoization</span>
      </h2>
      <p className="play-sub">
        Reel mein <code>fib(50)</code> ne laptop hang kar diya tha. Slider khiskao, phir memo on karo. Har dot = ek function call.
      </p>
      <div className="play-box">
          <div className="controls">
            <label className="mono">
              fib(<b>{n}</b>)
              <input type="range" min={3} max={60} value={n} onChange={(e) => setN(+e.target.value)} aria-label="n" />
            </label>
            <button className={`toggle ${memo ? "on" : ""}`} onClick={() => setMemo(!memo)} aria-pressed={memo}>
              <span className="knob" />
              memo {memo ? "ON" : "OFF"}
            </button>
          </div>

          <div className="readout">
            <div>
              <div className="mono lbl">function calls</div>
              <div className="big">{human(calls)}</div>
            </div>
            <div>
              <div className="mono lbl">10⁹ calls/sec pe time</div>
              <div className="big">{timeAt1e9(calls)}</div>
            </div>
          </div>

          <div className="dots" aria-hidden>
            {Array.from({ length: dots }, (_, i) => (
              <i key={i} className={memo ? "m" : ""} />
            ))}
          </div>
          <p className="verdict">
            {calls > DOT_CAP && `Yahan sirf ${DOT_CAP} dots dikh rahe hain, asli calls ${human(calls)}. `}
            {memo
              ? `Diary (memo) mein likh liya, isliye har fib(k) sirf ek baar nikla. ${human(naiveCalls(n))} → ${memoCalls(n)}.`
              : n >= 40
                ? "Ye wahi hai jahan laptop ka pankha udne lagta hai. Ab memo ON karo."
                : "Same fib(k) baar baar zero se nikal raha hai. n badhao, dekho kya hota hai."}
          </p>
        </div>
      <style>{`
        .play-sub{color:var(--muted);font-size:15px;line-height:1.6;margin:0 0 14px}
        .play-box{border:1px solid var(--d-line);border-radius:12px;background:var(--d-soft);padding:20px}
        .controls{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
        .controls label{display:flex;align-items:center;gap:14px;font-size:16px;flex:1;min-width:220px}
        .controls b{color:var(--accent);min-width:2ch;display:inline-block}
        .controls input[type=range]{flex:1;min-width:0;accent-color:var(--accent)}
        .toggle{all:unset;cursor:pointer;display:flex;align-items:center;gap:10px;padding:8px 14px 8px 8px;border-radius:8px;border:1px solid var(--d-line);font:600 13.5px var(--font-mono)}
        .toggle .knob{width:36px;height:20px;border-radius:999px;background:var(--d-line);position:relative;transition:background .2s}
        .toggle .knob::after{content:"";position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:#fff;transition:transform .2s}
        .toggle.on .knob{background:var(--accent)}.toggle.on .knob::after{transform:translateX(16px)}
        .toggle:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
        .readout{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:20px 0 14px}
        .lbl{font-size:12px;color:var(--muted)}
        .readout .big{font-weight:700;font-size:clamp(22px,4vw,32px);letter-spacing:-.02em;line-height:1.15;margin-top:4px}
        .dots{display:flex;flex-wrap:wrap;gap:3px;max-height:150px;overflow:hidden;align-content:flex-start}
        .dots i{width:6px;height:6px;border-radius:2px;background:var(--accent)}
        .dots i.m{background:#22b07d}
        .verdict{font-size:13.5px;color:var(--muted);margin:14px 0 0;line-height:1.6}
      `}</style>
    </section>
  );
}
