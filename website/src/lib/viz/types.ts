// Shared step shape for every visualizer. A generator returns a list of these
// snapshots and the player just walks through them.

export type Chip = { t: string; cls?: string };
export type Table = {
  head?: string[];
  rows: (string | number)[][];
  /** row index to highlight */
  hiRow?: number;
  /** "r,c" -> class, for single cells (Floyd-Warshall matrix) */
  cell?: Record<string, string>;
};
export type Panel = { title: string; note?: string; chips?: Chip[]; table?: Table; text?: string; empty?: string };

export type BaseStep = {
  /** 1-based line in the code panel that is "running" (0 = none) */
  line: number;
  msg: string;
  panels: Panel[];
};

// ---- graph ----
export type GNode = { id: string; x: number; y: number };
export type GEdge = [string, string, number?];
export type Graph = { nodes: GNode[]; edges: GEdge[] };

export type GStep = BaseStep & {
  /** node id -> class (cur, nb, queued, done, gray, A, B, root, c0..c5, bad) */
  node?: Record<string, string>;
  badge?: Record<string, string | number>;
  /** edge key (ek) -> class (cur, tree, path, pick, skip, bad, bridge, back, dim) */
  edge?: Record<string, string>;
  /** extra arrows drawn on top (Union Find parent links) */
  arrows?: { a: string; b: string; cls?: string }[];
};

/** Edge key: "a>b" for directed graphs, sorted "a|b" for undirected. */
export const ek = (a: string, b: string, directed = false) => (directed ? `${a}>${b}` : [a, b].sort().join("|"));

export function adjOf(g: Graph, directed = false): Record<string, { to: string; w: number }[]> {
  const adj: Record<string, { to: string; w: number }[]> = {};
  for (const n of g.nodes) adj[n.id] = [];
  for (const [a, b, w = 1] of g.edges) {
    adj[a]?.push({ to: b, w });
    if (!directed) adj[b]?.push({ to: a, w });
  }
  return adj;
}

// ---- recursion tree ----
export type TNode = { id: number; parent: number; label: string; sub?: string; cls?: string; edge?: string };
export type TreeStep = BaseStep & { tree: TNode[]; cur?: number };

// ---- grid ----
export type GridStep = BaseStep & {
  cells: string[][];
  /** "r,c" -> class */
  cls: Record<string, string>;
};

// ---- call stack ----
export type StackStep = BaseStep & { frames: { label: string; note?: string; cls?: string }[]; overflow?: boolean };

// ---- array ----
export type ArrStep = BaseStep & { arr: (number | string | null)[]; cls: Record<number, string> };

export const fmt = (n: number) => (n === Infinity ? "∞" : n.toLocaleString("en-IN"));
