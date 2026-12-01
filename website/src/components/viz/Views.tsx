"use client";

import { useEffect, useMemo, useRef } from "react";
import type { ArrStep, GridStep, StackStep, TNode, TreeStep } from "@/lib/viz/types";

// ───────── recursion tree ─────────
/** Tidy tree: leaves left→right in call order, parent centred over its children.
 *  Layout comes from the FULL tree (last step) so nodes never jump while playing. */
export function TreeView({ step, full }: { step?: TreeStep; full: TNode[] }) {
  const box = useRef<HTMLDivElement>(null);
  const L = useMemo(() => {
    const kids: Record<number, number[]> = {};
    let root = 0;
    for (const nd of full) {
      if (nd.parent < 0) root = nd.id;
      else (kids[nd.parent] ??= []).push(nd.id);
    }
    const x: Record<number, number> = {};
    const y: Record<number, number> = {};
    let leaf = 0;
    let depth = 0;
    const place = (id: number, d: number) => {
      y[id] = d;
      depth = Math.max(depth, d);
      const ch = kids[id] ?? [];
      if (!ch.length) x[id] = leaf++;
      else {
        ch.forEach((c) => place(c, d + 1));
        x[id] = (x[ch[0]] + x[ch[ch.length - 1]]) / 2;
      }
    };
    if (full.length) place(root, 0);
    const maxLen = Math.max(4, ...full.map((nd) => nd.label.length));
    const ux = Math.max(46, maxLen * 7.4 + 20);
    const uy = 70;
    return { x, y, ux, uy, w: Math.max(1, leaf) * ux + 20, h: (depth + 1) * uy + 24 };
  }, [full]);

  // keep the running call in view on small screens
  useEffect(() => {
    const el = box.current;
    if (!el || step?.cur === undefined) return;
    const cx = L.x[step.cur] * L.ux + L.ux / 2 + 10;
    el.scrollTo({ left: cx - el.clientWidth / 2, behavior: "smooth" });
  }, [step?.cur, L]);

  const nodes = step?.tree ?? [];
  const P = (id: number) => ({ px: L.x[id] * L.ux + L.ux / 2 + 10, py: L.y[id] * L.uy + 26 });
  return (
    <div className="v-tree" ref={box}>
      <svg width={L.w} height={L.h} viewBox={`0 0 ${L.w} ${L.h}`} role="img" aria-label="Recursion tree">
        {nodes.map((nd) => {
          if (nd.parent < 0) return null;
          const a = P(nd.parent);
          const b = P(nd.id);
          return (
            <g key={`e${nd.id}`}>
              <line className="v-te" x1={a.px} y1={a.py + 13} x2={b.px} y2={b.py - 13} />
              {nd.edge && (
                <text className="v-te-t" x={(a.px + b.px) / 2 + (b.px >= a.px ? 6 : -6)} y={(a.py + b.py) / 2} textAnchor={b.px >= a.px ? "start" : "end"}>
                  {nd.edge}
                </text>
              )}
            </g>
          );
        })}
        {nodes.map((nd) => {
          const { px, py } = P(nd.id);
          const w = Math.max(40, nd.label.length * 7.4 + 16);
          return (
            <g key={nd.id} className={`v-tn ${nd.cls ?? ""}`} transform={`translate(${px},${py})`}>
              <rect x={-w / 2} y={-13} width={w} height={26} rx={13} />
              <text dy="0.35em">{nd.label}</text>
              {nd.sub !== undefined && (
                <text className="v-tn-sub" y={26}>
                  = {nd.sub}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ───────── grid / board ─────────
export function GridView({ step, rows, onCell, box, checker, mono = true }: { step?: GridStep; rows: string[][]; onCell?: (r: number, c: number) => void; box?: number; checker?: boolean; mono?: boolean }) {
  const cells = step?.cells ?? rows;
  const C = cells[0]?.length ?? 0;
  return (
    <div className={`v-board ${checker ? "chess" : ""} ${mono ? "mono" : ""}`} style={{ gridTemplateColumns: `repeat(${C}, minmax(0, 1fr))`, maxWidth: Math.min(560, C * (checker ? 84 : 64)) }}>
      {cells.map((row, r) =>
        row.map((v, c) => {
          const cls = step?.cls[`${r},${c}`] ?? "";
          const edges = box ? `${(c + 1) % box === 0 && c + 1 < C ? " bx-r" : ""}${(r + 1) % box === 0 && r + 1 < cells.length ? " bx-b" : ""}` : "";
          const dark = checker && (r + c) % 2 === 1 ? " dark" : "";
          const Tag = onCell ? "button" : "div";
          return (
            <Tag key={`${r},${c}`} className={`v-cell ${cls}${edges}${dark}`} onClick={onCell ? () => onCell(r, c) : undefined} aria-label={onCell ? `cell ${r},${c}: ${v}` : undefined}>
              {v}
            </Tag>
          );
        }),
      )}
    </div>
  );
}

// ───────── call stack (plates) ─────────
export function StackView({ step }: { step?: StackStep }) {
  const frames = step?.frames ?? [];
  return (
    <div className={`v-stack ${step?.overflow ? "boom" : ""}`}>
      <div className="v-stack-h">Call stack {step?.overflow ? "💥 OVERFLOW" : `(${frames.length})`}</div>
      <div className="v-plates">
        {frames.length ? (
          [...frames].reverse().map((f, i) => (
            <div key={frames.length - i} className={`v-plate ${f.cls ?? ""}`}>
              <b>{f.label}</b>
              {f.note && <span>{f.note}</span>}
            </div>
          ))
        ) : (
          <i>khaali</i>
        )}
      </div>
    </div>
  );
}

// ───────── 1D array (dp table) ─────────
export function ArrayView({ step, n }: { step?: ArrStep; n: number }) {
  const arr = step?.arr ?? Array(n + 1).fill(null);
  return (
    <div className="v-arr">
      {arr.map((v, i) => (
        <div key={i} className={`v-box ${step?.cls[i] ?? ""}`}>
          <span className="v-box-v">{v ?? ""}</span>
          <span className="v-box-i">dp[{i}]</span>
        </div>
      ))}
    </div>
  );
}
