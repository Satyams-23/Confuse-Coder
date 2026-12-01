"use client";

import { useMemo, useState } from "react";
import {
  COMBO_CODE,
  FIB_CODE,
  MERGE_CODE,
  PERM_CODE,
  STACK_CODE,
  SUBSET_CODE,
  TAB_CODE,
  comboSteps,
  fibSteps,
  mergeSteps,
  permSteps,
  stackSteps,
  subsetSteps,
  tabSteps,
  type StackMode,
} from "@/lib/viz/recursion";
import type { TreeStep } from "@/lib/viz/types";
import { AlgoShell, BugToggle, Pick } from "./Shell";
import { ArrayView, StackView, TreeView } from "./Views";

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const TREE_LEGEND: [string, string][] = [
  ["cur", "abhi chal raha"],
  ["gray", "stack pe (wait)"],
  ["done", "return ho gaya"],
  ["ok", "answer"],
];

/** Comma list input that only commits clean values. */
function ListInput({ label, value, onChange, max, numeric }: { label: string; value: string; onChange: (v: string) => void; max: number; numeric?: boolean }) {
  return (
    <label className="v-pick">
      {label}
      <input
        className="v-text-in"
        defaultValue={value}
        onBlur={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onChange((e.target as HTMLInputElement).value)}
        aria-label={`${label} (comma se alag, max ${max}${numeric ? ", sirf numbers" : ""})`}
      />
    </label>
  );
}
const parseList = (s: string, max: number) =>
  s
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean)
    .slice(0, max);

function TreeShell({ label, steps, code, top, legend = TREE_LEGEND, title = "C++" }: { label: string; steps: TreeStep[]; code: string[]; top: React.ReactNode; legend?: [string, string][]; title?: string }) {
  const full = steps[steps.length - 1]?.tree ?? [];
  return <AlgoShell label={label} steps={steps} code={code} codeTitle={title} top={top} legend={legend} view={(s) => <TreeView step={s} full={full} />} />;
}

// EP02-04: one call-stack visualizer, the note picks the starting mode
export function CallStackViz({ note }: { note?: string }) {
  const init: StackMode = note?.includes("03_") ? "post" : note?.includes("04_") ? "factbug" : "pre";
  const [mode, setMode] = useState<StackMode>(init);
  const [n, setN] = useState(init === "factbug" ? 0 : 3);
  const steps = useMemo(() => stackSteps(mode, n), [mode, n]);
  const top = (
    <>
      <Pick
        label="Code"
        value={mode}
        onChange={(m) => (setMode(m), m === "factbug" && setN(0), m !== "factbug" && n === 0 && setN(3))}
        options={[
          ["pre", "EP02 goDown: print pehle"],
          ["post", "EP03 goDown: print baad mein"],
          ["factbug", "EP04 fact: bug (n == 1)"],
          ["factfix", "EP04 fact: fix (n <= 1)"],
        ]}
      />
      <Pick label="n" value={n} options={range(0, 6)} onChange={setN} />
    </>
  );
  return (
    <AlgoShell
      label="Call stack visualizer"
      steps={steps}
      code={STACK_CODE[mode]}
      codeTitle="C++"
      top={top}
      legend={[
        ["cur", "upar wali plate = abhi chal rahi"],
        ["gray", "neeche wali = freeze, wait kar rahi"],
      ]}
      view={(s) => <StackView step={s} />}
    />
  );
}

export function FibViz({ note }: { note?: string }) {
  const [memo, setMemo] = useState(!!note?.includes("06_"));
  const [n, setN] = useState(5);
  const steps = useMemo(() => fibSteps(n, memo), [n, memo]);
  return (
    <TreeShell
      label="Fibonacci recursion tree"
      steps={steps}
      code={FIB_CODE(memo)}
      legend={[...TREE_LEGEND.slice(0, 3), ["base", "base case"], ["memo", "diary se (memo)"]]}
      top={
        <>
          <BugToggle bug={memo} setBug={setMemo} off="Bina memo (EP05)" on="Memo ke saath (EP06)" onIsBug={false} />
          <Pick label="n" value={n} options={range(1, 7)} onChange={setN} />
        </>
      }
    />
  );
}

export function TabViz() {
  const [n, setN] = useState(10);
  const steps = useMemo(() => tabSteps(n), [n]);
  return (
    <AlgoShell
      label="Tabulation visualizer"
      steps={steps}
      code={TAB_CODE}
      codeTitle="C++"
      top={<Pick label="n" value={n} options={range(2, 20)} onChange={setN} />}
      legend={[
        ["src", "pichhle do"],
        ["cur", "abhi bhar raha"],
        ["done", "bhar gaya"],
      ]}
      view={(s) => <ArrayView step={s} n={n} />}
    />
  );
}

export function SubsetsViz() {
  const [raw, setRaw] = useState("cheese, olives, paneer");
  const [bug, setBug] = useState(false);
  const items = parseList(raw, 4);
  const key = items.join("|");
  const steps = useMemo(() => subsetSteps(key ? key.split("|") : ["cheese"], bug), [key, bug]);
  return (
    <TreeShell
      label="Subsets take/skip tree"
      steps={steps}
      code={SUBSET_CODE(bug)}
      top={
        <>
          <BugToggle bug={bug} setBug={setBug} off="pop_back hai" on="pop_back bhool gaye" />
          <ListInput label="Items (max 4)" value={raw} onChange={setRaw} max={4} />
        </>
      }
    />
  );
}

export function PermsViz() {
  const [raw, setRaw] = useState("Satyam, Anuj, Vishal");
  const [bug, setBug] = useState(false);
  const items = parseList(raw, 4);
  const key = items.join("|");
  const steps = useMemo(() => permSteps(key ? key.split("|") : ["A"], bug), [key, bug]);
  return (
    <TreeShell
      label="Permutations tree"
      steps={steps}
      code={PERM_CODE(bug)}
      top={
        <>
          <BugToggle bug={bug} setBug={setBug} off="tick hatao" on="tick nahi hataya" />
          <ListInput label="Dost (max 4)" value={raw} onChange={setRaw} max={4} />
        </>
      }
    />
  );
}

export function ComboViz() {
  const [amt, setAmt] = useState(8);
  const [raw, setRaw] = useState("2, 3, 5");
  const [bug, setBug] = useState(false);
  const coins = [...new Set(parseList(raw, 4).map(Number).filter((x) => x > 0 && x <= 20))].sort((a, b) => a - b);
  const key = coins.join(",");
  const steps = useMemo(() => comboSteps(amt, key ? key.split(",").map(Number) : [2], bug), [amt, key, bug]);
  return (
    <TreeShell
      label="Combination sum tree"
      steps={steps}
      code={COMBO_CODE(bug)}
      legend={[...TREE_LEGEND, ["bad", "minus, ruk gaye"]]}
      top={
        <>
          <BugToggle bug={bug} setBug={setBug} off="i = start" on="i = 0" />
          <Pick label="Bill ₹" value={amt} options={range(1, 12)} onChange={setAmt} />
          <ListInput label="Coins" value={raw} onChange={setRaw} max={4} numeric />
        </>
      }
    />
  );
}

export function MergeViz() {
  const [raw, setRaw] = useState("38, 27, 43, 3, 9, 82, 10, 15");
  const arr = parseList(raw, 8)
    .map(Number)
    .filter((x) => Number.isFinite(x));
  const key = arr.join(",");
  const steps = useMemo(() => mergeSteps(key ? key.split(",").map(Number) : [3, 1, 2]), [key]);
  return (
    <TreeShell
      label="Merge sort tree"
      steps={steps}
      code={MERGE_CODE}
      title="Python"
      legend={[
        ["cur", "abhi chal raha"],
        ["gray", "wait / merge"],
        ["base", "ek number"],
        ["done", "sorted"],
      ]}
      top={<ListInput label="Numbers (max 8)" value={raw} onChange={setRaw} max={8} numeric />}
    />
  );
}
