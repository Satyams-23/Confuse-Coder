/** Interactive algorithm visualizers. A live entry has a page at /visualize/<slug> and is
 *  embedded in each of its notes (at the `<!-- viz -->` marker, else after the article). */
export type Viz = {
  slug: string;
  title: string;
  blurb: string;
  /** notes slugs this visualizer belongs to (first = main one) */
  notes: string[];
  group: "Recursion" | "Graphs";
  live: boolean;
};

const v = (slug: string, title: string, group: Viz["group"], notes: string[], blurb: string): Viz => ({ slug, title, group, notes, blurb, live: true });

export const VIZ: Viz[] = [
  v("call-stack", "Call Stack (goDown, fact)", "Recursion", ["02_base_case_recursive_call", "03_call_stack", "04_stack_overflow"], "Plates upar chadhti aur utarti dekho. Print pehle vs baad mein, aur fact(0) ka stack overflow."),
  v("fibonacci-memo", "Recursion Tree + Memo", "Recursion", ["05_recursion_tree", "06_memoization"], "fib(n) ka poora tree banta dekho, phir memo on karo aur aadha tree gayab."),
  v("tabulation", "Tabulation (dp table)", "Recursion", ["07_tabulation"], "Bina recursion ke dp table left se right bharti hai. Zero plates."),
  v("subsets", "Subsets (take / skip)", "Recursion", ["08_take_skip_subsets"], "Har item pe do raaste: lo ya chhodo. Apne items do, pop_back bhool ke bhi dekho."),
  v("permutations", "Permutations", "Recursion", ["09_permutations"], "Har seat pe har free dost try. Tick hatana bhoolo toh sirf 1 photo."),
  v("n-queens", "N-Queens (backtracking)", "Recursion", ["10_n_queens"], "Queen rakho, unsafe pe pruning, dead end pe uthao. 4×4 se 6×6 tak."),
  v("sudoku", "Sudoku Solver", "Recursion", ["11_sudoku_solver"], "1 se N try, takraav pe skip, dead end pe mitao. true ka domino dekho."),
  v("merge-sort", "Merge Sort", "Recursion", ["12_merge_sort"], "Todte jao jab tak ek number na bache, phir do ungliyon se merge. Apna array do."),
  v("combination-sum", "Combination Sum", "Recursion", ["13_combination_sum"], "Coins se bill bharo. i = start vs i = 0: combinations vs duplicates."),
  v("word-search", "Word Search", "Recursion", ["14_word_search"], "Grid pe 4 taraf backtracking. Mark/unmark hatao toh ABCB bhi mil jaata hai."),
  v("bfs", "BFS (Breadth First Search)", "Graphs", ["graphs-02_bfs"], "Queue ke saath level by level chalo. Apna graph banao, aur queue ko stack karke reel wala bug khud dekho."),
  v("islands", "DFS: Number of Islands", "Graphs", ["graphs-03_dfs_islands"], "Har nayi zameen se DFS, jhanda lagao. Map badlo, ya Python ka -1 trap chalao."),
  v("cycle-detection", "Cycle Detection (directed)", "Graphs", ["graphs-04_cycle_detection"], "path (gray) + done (black). Sirf ek seen set rakho toh GST bill pe jhootha cycle."),
  v("topological-sort", "Topological Sort", "Graphs", ["graphs-05_topological_sort"], "DFS finish list banti dekho, aur samjho use ulta kyun karna padta hai."),
  v("dijkstra", "Dijkstra", "Graphs", ["graphs-06_dijkstra"], "Sabse chhota distance pehle pakka. Tuple ulta karo toh heap naam se chalta hai."),
  v("union-find", "Union Find (DSU)", "Graphs", ["graphs-07_union_find"], "find se leader tak chalo, leader ko leader ke neeche lagao. parent[a] = b ka bug bhi."),
  v("kruskal", "Kruskal MST", "Graphs", ["graphs-08_kruskal_mst"], "Saste wire pehle, loop banaye toh skip. Ek if hatao aur gol ghera dekho."),
  v("bellman-ford", "Bellman-Ford", "Graphs", ["graphs-09_bellman_ford"], "Negative ticket ke saath n − 1 rounds. Ek round kyun kaafi nahi, khud dekho."),
  v("floyd-warshall", "Floyd-Warshall", "Graphs", ["graphs-10_floyd_warshall"], "Har shahar ki baari beech wala banne ki. Chart live bharta hai, aur k andar ka bug."),
  v("bipartite", "Bipartite Check", "Graphs", ["graphs-11_bipartite_graph"], "Rang ulta karte jao. Same rang ka padosi = odd loop = NAHI."),
  v("bridges", "Bridges (Tarjan)", "Graphs", ["graphs-12_bridges_in_graph"], "disc / low live. low[v] > disc[u] = bridge. Parent skip hatao toh 0 bridge."),
];

export const liveViz = () => VIZ.filter((x) => x.live);
export const vizForNote = (noteSlug: string) => VIZ.find((x) => x.live && x.notes.includes(noteSlug));
