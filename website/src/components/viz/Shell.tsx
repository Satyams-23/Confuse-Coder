"use client";

import { useState, type ReactNode } from "react";
import type { BaseStep, Panel } from "@/lib/viz/types";
import { CodePanel, PlayerControls, useStepPlayer } from "./StepPlayer";

/** One frame for every visualizer: input bar, the picture, message, controls, code + state panels. */
export function AlgoShell<S extends BaseStep>({
  label,
  steps,
  code,
  codeTitle,
  top,
  view,
  legend,
  paused,
}: {
  label: string;
  steps: S[];
  code: string[];
  codeTitle: string;
  top?: ReactNode;
  view: (s: S | undefined) => ReactNode;
  legend?: [string, string][];
  /** editing the input: hide the run parts */
  paused?: boolean;
}) {
  const p = useStepPlayer(steps.length, steps);
  const [tab, setTab] = useState<"state" | "code">("state");
  const step = paused ? undefined : steps[p.i];
  return (
    <section className="v-wrap" aria-label={label}>
      {top && <div className="v-top">{top}</div>}
      {/* Wide: picture left (sticky), explanation right. Narrow: picture, message, controls together, then State/Code tabs. */}
      <div className={`v-stage ${step ? "" : "solo"}`}>
        <div className="v-col">
          <div className="v-left">{view(step)}</div>
          {step && (
            <div className={`v-pane v-codepane ${tab === "code" ? "on" : ""}`}>
              <CodePanel lines={code} active={step.line} title={codeTitle} />
            </div>
          )}
        </div>
        {step && (
          <div className="v-right">
            <p className="v-msg" aria-live="polite">
              {step.msg}
            </p>
            <PlayerControls p={p} />
            <div className="v-tabs" role="tablist">
              <button role="tab" aria-selected={tab === "state"} onClick={() => setTab("state")}>
                State
              </button>
              <button role="tab" aria-selected={tab === "code"} onClick={() => setTab("code")}>
                Code · line {step.line || "–"}
              </button>
            </div>
            <div className={`v-pane ${tab === "state" ? "on" : ""}`}>
              <div className="v-panel">
                {step.panels.map((pn, k) => (
                  <PanelView key={k} p={pn} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      {legend && (
        <p className="v-legend">
          {legend.map(([cls, t]) => (
            <span key={cls + t} className="v-leg">
              <span className={`k ${cls}`} /> {t}
            </span>
          ))}
        </p>
      )}
    </section>
  );
}

function PanelView({ p }: { p: Panel }) {
  return (
    <>
      <div className="v-panel-h">
        {p.title} {p.note && <span>{p.note}</span>}
      </div>
      {p.chips && (
        <div className="v-q">
          {p.chips.length ? (
            p.chips.map((c, k) => (
              <span key={k} className={c.cls}>
                {c.t}
              </span>
            ))
          ) : (
            <i>{p.empty ?? "khaali"}</i>
          )}
        </div>
      )}
      {p.table && (
        <div className="v-tbl-wrap">
          <table className="v-tbl">
            {p.table.head && (
              <thead>
                <tr>
                  {p.table.head.map((h, k) => (
                    <th key={k}>{h}</th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {p.table.rows.map((row, r) => (
                <tr key={r} className={r === p.table!.hiRow ? "on" : ""}>
                  {row.map((v, c) => (
                    <td key={c} className={p.table!.cell?.[`${r},${c}`]}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {p.text && <p className="v-text">{p.text}</p>}
    </>
  );
}

/** Segmented two-way switch: fixed code vs the reel's bug. */
export function BugToggle({ bug, setBug, off, on, onIsBug = true }: { bug: boolean; setBug: (b: boolean) => void; off: string; on: string; onIsBug?: boolean }) {
  return (
    <div className="v-seg" role="group">
      <button aria-pressed={!bug} onClick={() => setBug(false)}>
        {off}
      </button>
      <button aria-pressed={bug} onClick={() => setBug(true)}>
        {on} {onIsBug && <em>bug</em>}
      </button>
    </div>
  );
}

export function Pick<T extends string | number>({ label, value, options, onChange }: { label: string; value: T; options: (T | [T, string])[]; onChange: (v: T) => void }) {
  return (
    <label className="v-pick">
      {label}
      <select
        value={String(value)}
        onChange={(e) => {
          const o = options.map((x) => (Array.isArray(x) ? x[0] : x)).find((x) => String(x) === e.target.value);
          if (o !== undefined) onChange(o);
        }}
      >
        {options.map((x) => {
          const [v, t] = Array.isArray(x) ? x : [x, String(x)];
          return (
            <option key={String(v)} value={String(v)}>
              {t}
            </option>
          );
        })}
      </select>
    </label>
  );
}
