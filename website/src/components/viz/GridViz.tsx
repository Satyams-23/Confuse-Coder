"use client";

import { useMemo, useState } from "react";
import { ISLAND_CODE, ISLAND_GRID, QUEENS_CODE, SUDOKU_CODE, SUDOKU_PRESETS, WORD_BOARD, WORD_CODE, islandSteps, queenSteps, sudokuSteps, wordSteps } from "@/lib/viz/grid";
import { AlgoShell, BugToggle, Pick } from "./Shell";
import { GridView } from "./Views";

export function IslandsViz() {
  const [rows, setRows] = useState(ISLAND_GRID);
  const [bug, setBug] = useState(false);
  const steps = useMemo(() => islandSteps(rows, bug), [rows, bug]);
  const toggle = (r: number, c: number) => setRows(rows.map((row, i) => (i !== r ? row : row.slice(0, c) + (row[c] === "1" ? "0" : "1") + row.slice(c + 1))));
  return (
    <AlgoShell
      label="Number of islands visualizer"
      steps={steps}
      code={ISLAND_CODE(bug)}
      codeTitle="Python"
      top={
        <>
          <BugToggle bug={bug} setBug={setBug} off="r < 0, c < 0 check" on="-1 trap" />
          <button className="d-btn" onClick={() => setRows(ISLAND_GRID)}>
            Reel wala map
          </button>
          <span className="v-hint">Map pe tap = zameen/paani badlo</span>
        </>
      }
      legend={[
        ["land", "zameen (1)"],
        ["i0", "jhanda (#), ek rang = ek island"],
        ["wrap", "-1 se ulti taraf pahunche"],
      ]}
      view={(s) => <GridView step={s} rows={rows.map((r) => r.split(""))} onCell={toggle} />}
    />
  );
}

export function QueensViz() {
  const [n, setN] = useState(4);
  const [first, setFirst] = useState(false);
  const steps = useMemo(() => queenSteps(n, first), [n, first]);
  return (
    <AlgoShell
      label="N-Queens visualizer"
      steps={steps}
      code={QUEENS_CODE}
      codeTitle="C++"
      top={
        <>
          <Pick label="Board" value={n} options={[4, 5, 6].map((x) => [x, `${x}×${x}`] as [number, string])} onChange={setN} />
          <BugToggle bug={first} setBug={setFirst} off="Saare answers" on="Pehle pe ruko" onIsBug={false} />
        </>
      }
      legend={[
        ["queen", "queen"],
        ["try", "try kiya, unsafe"],
        ["attack", "maarne wali queen"],
        ["undo", "uthayi (backtrack)"],
      ]}
      view={(s) => <GridView step={s} rows={Array.from({ length: n }, () => Array(n).fill(""))} checker mono={false} />}
    />
  );
}

export function SudokuViz() {
  const names = Object.keys(SUDOKU_PRESETS);
  const [p, setP] = useState(names[0]);
  const rows = SUDOKU_PRESETS[p];
  const steps = useMemo(() => sudokuSteps(rows), [rows]);
  const N = rows.length;
  return (
    <AlgoShell
      label="Sudoku backtracking visualizer"
      steps={steps}
      code={SUDOKU_CODE}
      codeTitle="C++"
      top={<Pick label="Puzzle" value={p} options={names} onChange={setP} />}
      legend={[
        ["given", "diya hua"],
        ["cur", "abhi rakha"],
        ["try", "fit nahi"],
        ["attack", "takraav"],
      ]}
      view={(s) => <GridView step={s} rows={rows.map((r) => r.split("").map((v) => (v === "0" ? "" : v)))} box={Math.round(Math.sqrt(N))} />}
    />
  );
}

export function WordViz() {
  const [word, setWord] = useState("ABCCED");
  const [bug, setBug] = useState(false);
  const steps = useMemo(() => wordSteps(WORD_BOARD, word || "A", bug), [word, bug]);
  return (
    <AlgoShell
      label="Word search visualizer"
      steps={steps}
      code={WORD_CODE(bug)}
      codeTitle="C++"
      top={
        <>
          <BugToggle bug={bug} setBug={setBug} off="mark + unmark" on="mark gayab" />
          <Pick label="Word" value={["ABCCED", "SEE", "ABCB"].includes(word) ? word : "custom"} options={["ABCCED", "SEE", "ABCB", "custom"]} onChange={(w) => w !== "custom" && setWord(w)} />
          <label className="v-pick">
            Apna
            <input
              className="v-text-in"
              maxLength={8}
              value={word}
              onChange={(e) =>
                setWord(
                  e.target.value
                    .toUpperCase()
                    .replace(/[^A-Z]/g, "")
                    .slice(0, 8),
                )
              }
            />
          </label>
        </>
      }
      legend={[
        ["path", "raasta (#)"],
        ["bad", "letter match nahi"],
        ["wrap", "dobara use (bug)"],
      ]}
      view={(s) => <GridView step={s} rows={WORD_BOARD.map((r) => r.split(""))} />}
    />
  );
}
