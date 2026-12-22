import type { Buy, Level } from "@/lib/courses";

/** Same rules as RECURSION_BUY in lib/courses.ts. Sold on its own, no bundle. */
export const GRAPHS_BUY: Buy = {
  url: "https://topmate.io/confuse_coder/2474152",
  price: 99,
  next: { price: 199, after: 50 },
};

/** Same names as kits/graphs-course/outline.json (the PDF is built from that file). */
export const GRAPH_LEVELS: Level[] = [
  {
    hi: "Samajh", en: "The idea",
    gain: { hi: "Cheezein aur unke connections", en: "Things and the links between them" },
    lessons: [
      { hi: "Graph kya hai", en: "What a graph is" },
      { hi: "Graph ko code mein rakhna", en: "Storing a graph" },
      { hi: "BFS: paas wale pehle", en: "BFS: nearest first" },
      { hi: "DFS: ek raasta ant tak", en: "DFS: one path to the end" },
      { hi: "Alag alag groups", en: "Connected groups" },
    ],
    boss: { hi: "Clone Graph", en: "Clone Graph" },
  },
  {
    hi: "Grid bhi graph hai", en: "Grids are graphs",
    gain: { hi: "Maps aur mazes wale sawaal", en: "Questions with maps and mazes" },
    lessons: [
      { hi: "Grid par chalna", en: "Walking on a grid" },
      { hi: "Islands ginna", en: "Counting islands" },
      { hi: "Sabse chhota raasta", en: "Shortest way out" },
      { hi: "Kai jagah se ek saath", en: "Many starts at once" },
    ],
    boss: { hi: "Pacific Atlantic Water Flow", en: "Pacific Atlantic Water Flow" },
  },
  {
    hi: "Order aur cycle", en: "Order and cycles",
    gain: { hi: "Kya pehle, kya baad mein", en: "What comes first, what comes next" },
    lessons: [
      { hi: "Cycle, bina arrow", en: "Cycles without arrows" },
      { hi: "Cycle, arrow ke saath", en: "Cycles with arrows" },
      { hi: "Topological sort", en: "Topological sort" },
      { hi: "Do team mein baantna", en: "Splitting into two teams" },
    ],
    boss: { hi: "Parallel Courses III", en: "Parallel Courses III" },
  },
  {
    hi: "Sabse sasta raasta", en: "Cheapest path",
    gain: { hi: "Jab har raaste ka kharcha alag ho", en: "When every road has its own cost" },
    lessons: [
      { hi: "Dijkstra", en: "Dijkstra" },
      { hi: "0-1 BFS", en: "0-1 BFS" },
      { hi: "Bellman-Ford", en: "Bellman-Ford" },
      { hi: "Floyd-Warshall", en: "Floyd-Warshall" },
    ],
    boss: { hi: "Number of Ways to Arrive at Destination", en: "Number of Ways to Arrive at Destination" },
  },
  {
    hi: "Sabko jodna", en: "Joining everything",
    gain: { hi: "Groups milao, kam kharche mein jodo", en: "Merge groups, connect for less" },
    lessons: [
      { hi: "Union-Find", en: "Union-Find" },
      { hi: "Union-Find ko fast karna", en: "Making Union-Find fast" },
      { hi: "Kruskal", en: "Kruskal" },
      { hi: "Prim", en: "Prim" },
    ],
    boss: { hi: "Accounts Merge", en: "Accounts Merge" },
  },
  {
    hi: "Mushkil wale", en: "The hard ones",
    gain: { hi: "Kamzor kadiyan aur chhupe hue graph", en: "Weak links and hidden graphs" },
    lessons: [
      { hi: "Bridges", en: "Bridges" },
      { hi: "Articulation points", en: "Articulation points" },
      { hi: "Strongly connected groups", en: "Strongly connected groups" },
      { hi: "Chhupe hue graph", en: "Hidden graphs" },
    ],
    boss: { hi: "Word Ladder", en: "Word Ladder" },
  },
];

export const GRAPH_LESSONS = GRAPH_LEVELS.reduce((n, l) => n + l.lessons.length, 0);
