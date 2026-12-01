"use client";

import { useMemo, useState } from "react";
import { GRAPH_ALGOS, type GraphAlgoId } from "@/lib/viz/graphAlgos";
import type { Graph } from "@/lib/viz/types";
import { GraphCanvas } from "./GraphCanvas";
import { AlgoShell, BugToggle } from "./Shell";

/** Any graph-season algorithm: reel graph by default, viewer can edit it, toggle the reel's bug. */
export function GraphViz({ id }: { id: GraphAlgoId }) {
  const A = GRAPH_ALGOS[id];
  const [g, setG] = useState<Graph>(A.graph);
  const [start, setStart] = useState(A.start ?? "");
  const [target, setTarget] = useState<string | null>(A.target ?? null);
  const [bug, setBug] = useState(false);
  const [edit, setEdit] = useState(false);

  const all = g.nodes.map((x) => x.id);
  const s = all.includes(start) ? start : (all[0] ?? "");
  const t = target && all.includes(target) && target !== s ? target : null;
  const steps = useMemo(() => (all.length ? A.run(g, { start: s, target: t, bug }) : []), [A, g, s, t, bug, all.length]);

  const top = (
    <>
      {A.toggle && <BugToggle bug={bug} setBug={setBug} off={A.toggle[0]} on={A.toggle[1]} />}
      {A.start !== undefined && (
        <label className="v-pick">
          Start
          <select value={s} onChange={(e) => setStart(e.target.value)}>
            {all.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      )}
      {A.target !== undefined && (
        <label className="v-pick">
          Target
          <select value={t ?? ""} onChange={(e) => setTarget(e.target.value || null)}>
            <option value="">koi nahi</option>
            {all
              .filter((x) => x !== s)
              .map((x) => (
                <option key={x}>{x}</option>
              ))}
          </select>
        </label>
      )}
      <button className={`d-btn v-edit ${edit ? "primary" : ""}`} onClick={() => setEdit(!edit)}>
        {edit ? "✓ Done" : "✎ Graph badlo"}
      </button>
      {edit && (
        <button className="d-btn" onClick={() => (setG(A.graph), setStart(A.start ?? ""), setTarget(A.target ?? null))}>
          Reel wala graph
        </button>
      )}
      {edit && (
        <button className="d-btn" onClick={() => setG({ nodes: [], edges: [] })}>
          Sab clear
        </button>
      )}
    </>
  );

  return (
    <AlgoShell
      label={`${A.title} visualizer`}
      steps={steps}
      code={A.code(bug)}
      codeTitle="Python"
      top={top}
      paused={edit}
      legend={A.legend}
      view={(step) => (
        <GraphCanvas g={g} setG={setG} step={step} directed={A.directed} weighted={A.weighted} editing={edit} start={A.start !== undefined ? s : null} target={t} />
      )}
    />
  );
}
