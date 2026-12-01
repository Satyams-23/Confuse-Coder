import type { ComponentType } from "react";
import type { GraphAlgoId } from "@/lib/viz/graphAlgos";
import { GraphViz } from "./GraphViz";
import { IslandsViz, QueensViz, SudokuViz, WordViz } from "./GridViz";
import { CallStackViz, ComboViz, FibViz, MergeViz, PermsViz, SubsetsViz, TabViz } from "./RecursionViz";

type VizProps = { note?: string };
const graph = (id: GraphAlgoId) => {
  const G = () => <GraphViz id={id} />;
  G.displayName = `GraphViz(${id})`;
  return G;
};

/** slug (lib/viz/registry) → component. `note` = the notes page it is embedded in, if any. */
export const VIZ_COMPONENTS: Record<string, ComponentType<VizProps>> = {
  "call-stack": CallStackViz,
  "fibonacci-memo": FibViz,
  tabulation: TabViz,
  subsets: SubsetsViz,
  permutations: PermsViz,
  "n-queens": QueensViz,
  sudoku: SudokuViz,
  "merge-sort": MergeViz,
  "combination-sum": ComboViz,
  "word-search": WordViz,
  bfs: graph("bfs"),
  islands: IslandsViz,
  "cycle-detection": graph("cycle-detection"),
  "topological-sort": graph("topological-sort"),
  dijkstra: graph("dijkstra"),
  "union-find": graph("union-find"),
  kruskal: graph("kruskal"),
  "bellman-ford": graph("bellman-ford"),
  "floyd-warshall": graph("floyd-warshall"),
  bipartite: graph("bipartite"),
  bridges: graph("bridges"),
};
