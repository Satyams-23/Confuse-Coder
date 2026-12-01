"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ek, type GStep, type Graph } from "@/lib/viz/types";

export const GW = 600;
export const GH = 340;
const MAX_NODES = 14;

/** Pill size for a label (viewBox units, before the phone multiplier k). */
const pill = (id: string) => ({ w: Math.max(34, id.length * 7.4 + 18), h: 30 });

/** Draws a graph + one step's colours, and lets the viewer edit it (tap/drag) when `editing`. */
export function GraphCanvas({
  g,
  setG,
  step,
  directed = false,
  weighted = false,
  editing,
  start,
  target,
}: {
  g: Graph;
  setG: (g: Graph) => void;
  step?: GStep;
  directed?: boolean;
  weighted?: boolean;
  editing: boolean;
  start?: string | null;
  target?: string | null;
}) {
  const uid = useId().replace(/:/g, "");
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<{ id: string; moved: boolean } | null>(null);
  const [sel, setSel] = useState<string | null>(null);
  const [w, setW] = useState(5);
  // On a phone the 600-wide graph shrinks a lot, so draw nodes + labels bigger.
  const [k, setK] = useState(1);
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setK(Math.min(1.6, Math.max(1, 440 / e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (!editing) setSel(null);
  }, [editing]);

  const ids = g.nodes.map((n) => n.id);
  const pos = Object.fromEntries(g.nodes.map((n) => [n.id, n]));
  const size = (id: string) => {
    const p = pill(id);
    return { w: p.w * k, h: p.h * k };
  };

  const toSvg = (e: React.PointerEvent) => {
    const m = svg.current!.getScreenCTM()!.inverse();
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
    return { x: Math.max(40, Math.min(GW - 40, pt.x)), y: Math.max(30, Math.min(GH - 24, pt.y)) };
  };
  const nextId = () => "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").find((c) => !ids.includes(c)) ?? `N${ids.length}`;

  const onBgDown = (e: React.PointerEvent) => {
    if (!editing) return;
    if (sel) return setSel(null);
    if (g.nodes.length >= MAX_NODES) return;
    const { x, y } = toSvg(e);
    setG({ ...g, nodes: [...g.nodes, { id: nextId(), x, y }] });
  };
  const onNodeDown = (e: React.PointerEvent, id: string) => {
    if (!editing) return;
    e.stopPropagation();
    (e.target as Element).setPointerCapture(e.pointerId);
    drag.current = { id, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const { x, y } = toSvg(e);
    const n = pos[d.id];
    if (!d.moved && Math.hypot(n.x - x, n.y - y) < 6) return;
    d.moved = true;
    setG({ ...g, nodes: g.nodes.map((n) => (n.id === d.id ? { ...n, x, y } : n)) });
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.moved) return;
    if (!sel) return setSel(d.id);
    if (sel === d.id) return setSel(null);
    const key = ek(sel, d.id, directed);
    const has = g.edges.some(([a, b]) => ek(a, b, directed) === key);
    setG({
      ...g,
      edges: has ? g.edges.filter(([a, b]) => ek(a, b, directed) !== key) : [...g.edges, weighted ? [sel, d.id, w] : [sel, d.id]],
    });
    setSel(null);
  };
  const deleteSel = () => {
    if (!sel) return;
    setG({ nodes: g.nodes.filter((n) => n.id !== sel), edges: g.edges.filter(([a, b]) => a !== sel && b !== sel) });
    setSel(null);
  };

  /** line between two pills, trimmed to the pill edges (ellipse approximation) */
  const seg = (a: string, b: string, arrow: boolean) => {
    const A = pos[a];
    const B = pos[b];
    const dx = B.x - A.x;
    const dy = B.y - A.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const trim = (id: string) => {
      const s = size(id);
      return 1 / Math.sqrt((ux / (s.w / 2)) ** 2 + (uy / (s.h / 2)) ** 2);
    };
    const t0 = trim(a);
    const t1 = trim(b) + (arrow ? 2 : 0);
    return { x1: A.x + ux * t0, y1: A.y + uy * t0, x2: B.x - ux * t1, y2: B.y - uy * t1, mx: (A.x + B.x) / 2, my: (A.y + B.y) / 2 };
  };
  const marker = (cls: string) => `url(#${uid}-${["cur", "path", "pick", "bad", "bridge", "tree", "parent"].includes(cls) ? cls : "base"})`;

  const nodeCls = (id: string) => (editing ? (id === sel ? "sel" : "") : step?.node?.[id] ?? "");

  return (
    <>
      {editing && (
        <div className="v-editbar">
          <p>
            Khaali jagah tap = naya node · ek node tap, phir doosra = {directed ? "arrow (pehle se doosre tak)" : "edge"} jodo/hatao · drag = jagah
            badlo
            {g.nodes.length >= MAX_NODES && ` · max ${MAX_NODES} nodes`}
          </p>
          <div className="d-actions">
            {weighted && (
              <label className="v-pick">
                Naye edge ka weight
                <input type="number" value={w} onChange={(e) => setW(Number(e.target.value) || 0)} className="v-num" />
              </label>
            )}
            <button className="d-btn" onClick={deleteSel} disabled={!sel}>
              {sel ? `${sel} hatao` : "Node select karo"}
            </button>
          </div>
        </div>
      )}
      <svg
        ref={svg}
        className={`v-graph ${editing ? "editing" : ""}`}
        viewBox={`0 0 ${GW} ${GH}`}
        role="img"
        aria-label={`Graph: ${g.nodes.length} nodes, ${g.edges.length} edges`}
        onPointerDown={onBgDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
      >
        <defs>
          {["base", "cur", "path", "pick", "bad", "bridge", "tree", "parent"].map((m) => (
            <marker key={m} id={`${uid}-${m}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth={9 * k} markerHeight={9 * k} markerUnits="userSpaceOnUse" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" className={`v-arrow ${m}`} />
            </marker>
          ))}
        </defs>
        {g.edges.map(([a, b, wt]) => {
          if (!pos[a] || !pos[b]) return null;
          const key = ek(a, b, directed);
          const c = editing ? "" : step?.edge?.[key] ?? "";
          const s = seg(a, b, directed);
          return (
            <g key={key}>
              <line className={`v-e ${c}`} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} markerEnd={directed ? marker(c) : undefined} />
              {weighted && (
                <g transform={`translate(${s.mx},${s.my})`} className={`v-w ${c}`}>
                  <rect x={-((String(wt).length * 7 + 10) * k) / 2} y={-9 * k} width={(String(wt).length * 7 + 10) * k} height={18 * k} rx={5 * k} />
                  <text dy="0.35em" style={{ fontSize: 11 * k }}>
                    {wt}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        {!editing &&
          step?.arrows?.map(({ a, b, cls = "parent" }) => {
            if (!pos[a] || !pos[b]) return null;
            const s = seg(a, b, true);
            return <line key={`${a}>${b}`} className={`v-e ${cls}`} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} markerEnd={marker(cls)} />;
          })}
        {g.nodes.map((n) => {
          const s = size(n.id);
          const b = editing ? undefined : step?.badge?.[n.id];
          const bt = b === undefined ? "" : String(b);
          const bw = Math.max(20, bt.length * 7 + 8) * k;
          return (
            <g
              key={n.id}
              className={`v-n ${nodeCls(n.id)} ${n.id === start ? "start" : ""} ${n.id === target ? "target" : ""}`}
              transform={`translate(${n.x},${n.y})`}
              onPointerDown={(e) => onNodeDown(e, n.id)}
            >
              <rect className="v-hit" x={-s.w / 2 - 8} y={-s.h / 2 - 8} width={s.w + 16} height={s.h + 16} />
              <rect className="v-pill" x={-s.w / 2} y={-s.h / 2} width={s.w} height={s.h} rx={s.h / 2} />
              <text dy="0.35em" style={{ fontSize: 12 * k }}>
                {n.id}
              </text>
              {bt && (
                <g transform={`translate(${s.w / 2 - 4},${-s.h / 2})`}>
                  <rect className="v-badge" x={-bw / 2} y={-10 * k} width={bw} height={20 * k} rx={10 * k} />
                  <text className="v-badge-t" dy="0.35em" style={{ fontSize: 11 * k }}>
                    {bt}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        {!g.nodes.length && (
          <text x={GW / 2} y={GH / 2} className="v-empty" style={{ fontSize: 15 * k }}>
            Khaali hai. Kahin bhi tap karke node banao.
          </text>
        )}
      </svg>
    </>
  );
}
