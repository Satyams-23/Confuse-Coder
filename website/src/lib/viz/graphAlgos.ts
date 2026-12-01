// Graph-season visualizers (EP02, EP04-EP12). Each algo = default graph from the reel,
// code (fixed + the reel's bug), and a generator that turns a run into GStep snapshots.
import { adjOf, ek, fmt, type GStep, type Graph, type Panel } from "./types";

export type GraphAlgo = {
  title: string;
  graph: Graph;
  directed?: boolean;
  weighted?: boolean;
  /** default start node; omit = algo has no start picker */
  start?: string;
  /** default target; omit = no target picker */
  target?: string;
  /** [fixed label, bug label] */
  toggle?: [string, string];
  code: (bug: boolean) => string[];
  run: (g: Graph, o: { start: string; target: string | null; bug: boolean }) => GStep[];
  legend: [string, string][];
};

const n = (id: string, x: number, y: number) => ({ id, x, y });
const ids = (g: Graph) => g.nodes.map((x) => x.id);
const sortedIds = (g: Graph) => [...ids(g)].sort((a, b) => a.localeCompare(b));

function pathTo(parent: Record<string, string>, start: string, target: string | null): string[] {
  if (!target) return [];
  const p = [target];
  let cur = target;
  while (cur !== start) {
    cur = parent[cur];
    if (!cur || p.length > 50) return [];
    p.push(cur);
  }
  return p.reverse();
}
const pathEdges = (p: string[], directed = false) => p.slice(1).map((v, i) => ek(p[i], v, directed));

// ───────────────────────── EP02 BFS ─────────────────────────
const bfs: GraphAlgo = {
  title: "BFS",
  graph: {
    nodes: [n("Sam", 70, 190), n("Riya", 160, 105), n("Kabir", 280, 70), n("Tara", 400, 70), n("Meera", 510, 118), n("Aditi", 540, 240), n("Dev", 300, 290)],
    edges: [
      ["Sam", "Dev"],
      ["Sam", "Riya"],
      ["Riya", "Kabir"],
      ["Kabir", "Tara"],
      ["Tara", "Meera"],
      ["Meera", "Aditi"],
      ["Dev", "Aditi"],
    ],
  },
  start: "Sam",
  target: "Aditi",
  toggle: ["Queue · popleft()", "Stack · pop()"],
  code: (bug) => [
    "def bfs(adj, start):",
    "    dist = {start: 0}",
    "    q = deque([start])",
    "    while q:",
    bug ? "        node = q.pop()  # BUG" : "        node = q.popleft()",
    "        for nb in adj[node]:",
    "            if nb not in dist:",
    "                dist[nb] = dist[node] + 1",
    "                q.append(nb)",
    "    return dist",
  ],
  legend: [
    ["cur", "abhi nikla"],
    ["nb", "dost check"],
    ["queued", "queue mein"],
    ["done", "ho gaya"],
  ],
  run(g, { start, target, bug }) {
    const adj = adjOf(g);
    const all = ids(g);
    const steps: GStep[] = [];
    const dist: Record<string, number> = { [start]: 0 };
    const parent: Record<string, string> = {};
    const q = [start];
    const done: string[] = [];
    let found = target === start;
    const snap = (line: number, msg: string, node?: string, nb?: string) => {
      const path = found ? pathTo(parent, start, target) : [];
      const edge: Record<string, string> = {};
      for (const [c, p] of Object.entries(parent)) edge[ek(c, p)] = "tree";
      if (node && nb) edge[ek(node, nb)] = "cur";
      for (const k of pathEdges(path)) edge[k] = "path";
      const cls: Record<string, string> = {};
      for (const id of done) cls[id] = "done";
      for (const id of q) cls[id] = "queued";
      if (node) cls[node] = "cur";
      if (nb) cls[nb] = "nb";
      const chips = (bug ? [...q].reverse() : q).map((t, i) => ({ t, cls: i === 0 ? "hi" : "" }));
      const panels: Panel[] = [
        { title: bug ? "Stack" : "Queue", note: bug ? "top yahan (last in, first out)" : "front yahan se nikalta hai", chips },
        { title: "dist", table: { rows: all.map((id) => [id, dist[id] ?? "–", parent[id] ? `via ${parent[id]}` : id === start ? "start" : ""]), hiRow: nb ? all.indexOf(nb) : undefined } },
      ];
      if (path.length) panels.push({ title: "Raasta", text: path.join(" → ") });
      steps.push({ line, msg, node: cls, badge: { ...dist }, edge, panels });
    };
    snap(3, `${start} ko dist 0 do aur queue mein daalo. Level 0 = sirf ${start}.`);
    while (q.length) {
      const node = bug ? q.pop()! : q.shift()!;
      done.push(node);
      snap(5, bug ? `pop(): jo LAST aaya tha woh nikla → ${node}. Queue ki jagah stack chal raha hai.` : `popleft(): jo PEHLE aaya tha woh nikla → ${node} (level ${dist[node]}).`, node);
      if (!adj[node].length) snap(6, `${node} ka koi dost nahi. Aage badho.`, node);
      for (const { to: nb } of adj[node]) {
        if (nb in dist) {
          snap(7, `${nb} pehle se visited hai (dist ${dist[nb]}). Skip.`, node, nb);
          continue;
        }
        dist[nb] = dist[node] + 1;
        parent[nb] = node;
        q.push(nb);
        const hit = nb === target && !found;
        if (hit) found = true;
        snap(
          9,
          hit
            ? `${nb} mil gayi! dist = ${dist[nb]}. ${bug ? "Par ye shortest nahi hai, ye gehre raaste se aaya." : "BFS jahan pehli baar pahunche, wahi shortest."}`
            : `${nb} naya hai → dist[${nb}] = ${dist[node]} + 1 = ${dist[nb]}, queue mein daalo.`,
          node,
          nb,
        );
      }
    }
    const unreached = all.length - Object.keys(dist).length;
    snap(
      10,
      (target && target in dist ? `Khatam. ${start} → ${target} = ${dist[target]}. ` : target ? `Khatam. ${target} tak raasta hi nahi hai. ` : "Khatam. ") +
        (unreached ? `${unreached} node(s) tak pahunch nahi paaye (alag hisse mein).` : `Saare ${all.length} nodes visit ho gaye.`),
    );
    return steps;
  },
};

// ───────────────────────── EP04 Cycle detection ─────────────────────────
const cycle: GraphAlgo = {
  title: "Cycle detection",
  graph: {
    nodes: [n("Total", 300, 50), n("Subtotal", 140, 190), n("GST", 460, 190), n("Items", 140, 300)],
    edges: [
      ["Total", "Subtotal"],
      ["Total", "GST"],
      ["GST", "Subtotal"],
      ["Subtotal", "Items"],
    ],
  },
  directed: true,
  toggle: ["path + done", "sirf ek seen"],
  code: (bug) =>
    bug
      ? [
          "seen = set()",
          "def has_cycle(node):",
          "    if node in seen:",
          '        return True          # "cycle!"',
          "    seen.add(node)",
          "    for nxt in needs[node]:",
          "        if has_cycle(nxt):",
          "            return True",
          "    return False",
          "any(has_cycle(n) for n in needs)",
        ]
      : [
          "def find_cycle(needs):",
          "    path, done = set(), set()",
          "    def dfs(node):",
          "        if node in path: return True   # gray",
          "        if node in done: return False  # black",
          "        path.add(node)",
          "        for nxt in needs[node]:",
          "            if dfs(nxt): return True",
          "        path.remove(node)    # dhaaga lapeto",
          "        done.add(node)",
          "        return False",
          "    return any(dfs(n) for n in needs)",
        ],
  legend: [
    ["cur", "abhi yahan"],
    ["gray", "current path (dhaaga)"],
    ["done", "done (black)"],
    ["bad", "cycle wala edge"],
  ],
  run(g, { bug }) {
    const adj = adjOf(g, true);
    const steps: GStep[] = [];
    const path = new Set<string>();
    const done = new Set<string>();
    const stack: string[] = [];
    const tree: string[] = [];
    let curEdge = "";
    let bad: string[] = [];
    const snap = (line: number, msg: string) => {
      const node: Record<string, string> = {};
      for (const id of done) node[id] = "done";
      for (const id of path) node[id] = "gray";
      if (stack.length) node[stack[stack.length - 1]] = "cur";
      const edge: Record<string, string> = {};
      for (const k of tree) edge[k] = "tree";
      if (curEdge) edge[curEdge] = "cur";
      for (const k of bad) edge[k] = "bad";
      steps.push({
        line,
        msg,
        node,
        edge,
        panels: [
          { title: "Call stack", note: "upar = abhi chal raha", chips: [...stack].reverse().map((t, i) => ({ t: bug ? `has_cycle(${t})` : `dfs(${t})`, cls: i === 0 ? "hi" : "" })) },
          { title: bug ? "seen" : "path (gray)", chips: [...path].map((t) => ({ t, cls: "gray" })) },
          ...(bug ? [] : [{ title: "done (black)", chips: [...done].map((t) => ({ t, cls: "done" })) }]),
        ],
      });
    };
    let found = false;
    const dfs = (node: string, from: string | null): boolean => {
      stack.push(node);
      if (from) tree.push(ek(from, node, true));
      if (path.has(node)) {
        const i = stack.indexOf(node);
        bad = bug && from ? [ek(from, node, true)] : stack.slice(i).map((v, j, a) => ek(v, a[j + 1] ?? node, true));
        if (bug) snap(4, `${node} seen mein pehle se hai → "CYCLE!" Par ye bas doosra raasta hai jo ${node} tak aaya, loop nahi.`);
        else snap(4, `${node} abhi ke dhaage (path) pe hai → asli CYCLE: ${stack.slice(i).join(" → ")}`);
        found = true;
        return true;
      }
      if (!bug && done.has(node)) {
        snap(5, `${node} pehle se done (black). Wahan se koi cycle nahi milta, wapas jao.`);
        stack.pop();
        if (from) tree.pop();
        return false;
      }
      path.add(node);
      snap(bug ? 5 : 6, bug ? `${node} ko seen mein daalo.` : `${node} ko path pe daalo (gray). Dhaaga yahan tak khula hai.`);
      for (const { to } of adj[node]) {
        curEdge = ek(node, to, true);
        snap(bug ? 6 : 7, `${node} → ${to} dekho.`);
        curEdge = "";
        if (dfs(to, node)) return true;
      }
      if (!bug) {
        path.delete(node);
        done.add(node);
        snap(9, `${node} ke saare raaste khatam. Dhaaga lapeto: path se hatao, done mein daalo.`);
      } else snap(9, `${node} ke saare raaste khatam, return False. (seen se kabhi hatta nahi!)`);
      stack.pop();
      if (from) tree.pop();
      return false;
    };
    for (const s of ids(g)) {
      if (!bug && done.has(s)) continue;
      snap(bug ? 10 : 12, bug ? `has_cycle(${s}) se shuru.` : `${s} se dfs shuru.`);
      if (dfs(s, null)) break;
    }
    curEdge = "";
    if (bug) snap(10, found ? `Result: CYCLE MILA ❌ Galat! Sheet ne bill bana diya tha. seen kabhi khaali nahi hota, isliye doosra raasta bhi "cycle" lagta hai.` : "Koi cycle nahi.");
    else snap(12, found ? "Result: CYCLE hai. Laal edges loop banate hain." : "Result: koi cycle nahi ✅ Har raasta kahin na kahin khatam hota hai.");
    return steps;
  },
};

// ───────────────────────── EP05 Topological sort ─────────────────────────
const topo: GraphAlgo = {
  title: "Topological sort",
  graph: {
    nodes: [n("Shirt", 100, 70), n("Pant", 300, 70), n("Mozey", 500, 70), n("Belt", 220, 270), n("Tie", 70, 270), n("Joote", 450, 270)],
    edges: [
      ["Shirt", "Tie"],
      ["Shirt", "Belt"],
      ["Pant", "Belt"],
      ["Pant", "Joote"],
      ["Mozey", "Joote"],
    ],
  },
  directed: true,
  toggle: ["order[::-1]", "print(order)"],
  code: (bug) => [
    "order, seen = [], set()",
    "def dfs(x):",
    "    seen.add(x)",
    "    for nxt in after[x]:",
    "        if nxt not in seen:",
    "            dfs(nxt)",
    "    order.append(x)      # khatam",
    "for x in clothes:",
    "    if x not in seen:",
    "        dfs(x)",
    bug ? "print(order)             # BUG" : "print(order[::-1])       # ulta karo",
  ],
  legend: [
    ["cur", "abhi yahan"],
    ["gray", "chal raha"],
    ["done", "khatam"],
    ["path", "sahi arrow"],
    ["bad", "ulta arrow"],
  ],
  run(g, { bug }) {
    const adj = adjOf(g, true);
    const steps: GStep[] = [];
    const seen = new Set<string>();
    const order: string[] = [];
    const stack: string[] = [];
    let curEdge = "";
    const snap = (line: number, msg: string, extra: Partial<GStep> = {}) => {
      const node: Record<string, string> = {};
      for (const id of seen) node[id] = "gray";
      for (const id of order) node[id] = "done";
      if (stack.length) node[stack[stack.length - 1]] = "cur";
      const edge: Record<string, string> = curEdge ? { [curEdge]: "cur" } : {};
      steps.push({
        line,
        msg,
        node,
        edge,
        badge: Object.fromEntries(order.map((id, i) => [id, `f${i + 1}`])),
        panels: [
          { title: "Call stack", chips: [...stack].reverse().map((t, i) => ({ t: `dfs(${t})`, cls: i === 0 ? "hi" : "" })) },
          { title: "order (finish list)", chips: order.map((t) => ({ t, cls: "done" })) },
        ],
        ...extra,
      });
    };
    const dfs = (x: string) => {
      stack.push(x);
      seen.add(x);
      snap(3, `dfs(${x}): seen mein daalo.`);
      for (const { to } of adj[x]) {
        curEdge = ek(x, to, true);
        if (seen.has(to)) {
          snap(5, `${x} → ${to}: ${to} pehle se seen. Skip.`);
          continue;
        }
        snap(5, `${x} → ${to}: naya hai, andar jao.`);
        curEdge = "";
        dfs(to);
      }
      curEdge = "";
      order.push(x);
      snap(7, `${x} ke saare "baad wale" khatam → ${x} khatam. order mein ${order.length} number pe.`);
      stack.pop();
    };
    for (const x of ids(g)) {
      if (seen.has(x)) continue;
      snap(9, `${x} abhi tak seen nahi → dfs(${x}).`);
      dfs(x);
    }
    const out = bug ? order : [...order].reverse();
    const pos = Object.fromEntries(out.map((id, i) => [id, i]));
    const edge: Record<string, string> = {};
    let wrong = 0;
    for (const [a, b] of g.edges) {
      const ok = pos[a] < pos[b];
      if (!ok) wrong++;
      edge[ek(a, b, true)] = ok ? "path" : "bad";
    }
    snap(11, bug ? `Output: ${out.join(", ")}. ${wrong} arrow ulte ❌ (Tie shirt se pehle!). Finish list asli order ka ULTA hota hai.` : `Output: ${out.join(", ")} ✅ Har arrow aage ki taraf.`, {
      edge,
      badge: Object.fromEntries(out.map((id, i) => [id, i + 1])),
      panels: [
        { title: "Finish list", chips: order.map((t) => ({ t, cls: "done" })) },
        { title: bug ? "Print hua (seedha)" : "Print hua (ulta kiya)", chips: out.map((t) => ({ t, cls: bug ? "bad" : "ok" })) },
      ],
    });
    return steps;
  },
};

// ───────────────────────── EP06 Dijkstra ─────────────────────────
const dijkstra: GraphAlgo = {
  title: "Dijkstra",
  graph: {
    nodes: [n("Ghar", 60, 170), n("Flyover", 250, 55), n("Market", 180, 195), n("Station", 320, 225), n("Mall", 470, 225), n("College", 545, 110), n("Chowk", 300, 315)],
    edges: [
      ["Ghar", "Flyover", 5],
      ["Ghar", "Market", 2],
      ["Market", "Flyover", 2],
      ["Flyover", "College", 25],
      ["Market", "Station", 4],
      ["Station", "Mall", 3],
      ["Mall", "College", 4],
      ["Ghar", "Chowk", 6],
      ["Chowk", "Mall", 9],
    ],
  },
  weighted: true,
  start: "Ghar",
  target: "College",
  toggle: ["(d, v)", "(v, d) ulta"],
  code: (bug) => [
    "def dijkstra(adj, src):",
    "    dist = {src: 0}",
    bug ? "    pq = [(src, 0)]          # BUG: naam pehle" : "    pq = [(0, src)]          # distance pehle",
    "    done = set()",
    "    while pq:",
    bug ? "        v, d = heapq.heappop(pq)" : "        d, v = heapq.heappop(pq)",
    "        if v in done: continue",
    "        done.add(v)              # pakka",
    "        for nxt, w in adj[v]:",
    "            if d + w < dist.get(nxt, inf):",
    "                dist[nxt] = d + w",
    bug ? "                heapq.heappush(pq, (nxt, d + w))" : "                heapq.heappush(pq, (d + w, nxt))",
    "    return dist",
  ],
  legend: [
    ["cur", "abhi nikla"],
    ["nb", "padosi check"],
    ["queued", "pq mein"],
    ["done", "pakka"],
    ["path", "shortest raasta"],
  ],
  run(g, { start, target, bug }) {
    const adj = adjOf(g);
    const all = ids(g);
    const steps: GStep[] = [];
    const dist: Record<string, number> = { [start]: 0 };
    const parent: Record<string, string> = {};
    const done = new Set<string>();
    const pq: [number, string][] = [[0, start]];
    const order = (a: [number, string], b: [number, string]) => (bug ? a[1].localeCompare(b[1]) || a[0] - b[0] : a[0] - b[0] || a[1].localeCompare(b[1]));
    const snap = (line: number, msg: string, v?: string, nb?: string) => {
      const showPath = done.has(target ?? "") || line === 13;
      const path = showPath ? pathTo(parent, start, target) : [];
      const edge: Record<string, string> = {};
      for (const [c, p] of Object.entries(parent)) edge[ek(c, p)] = "tree";
      if (v && nb) edge[ek(v, nb)] = "cur";
      for (const k of pathEdges(path)) edge[k] = "path";
      const node: Record<string, string> = {};
      for (const [, id] of pq) node[id] = "queued";
      for (const id of done) node[id] = "done";
      if (v) node[v] = "cur";
      if (nb) node[nb] = "nb";
      const panels: Panel[] = [
        { title: "pq (heap)", note: bug ? "naam se sort ho raha!" : "sabse chhota distance pehle", chips: [...pq].sort(order).map(([d, id], i) => ({ t: bug ? `(${id}, ${d})` : `(${d}, ${id})`, cls: i === 0 ? "hi" : "" })) },
        { title: "dist", table: { rows: all.map((id) => [id, id in dist ? dist[id] : "∞", done.has(id) ? "pakka" : parent[id] ? `via ${parent[id]}` : ""]), hiRow: nb ? all.indexOf(nb) : undefined } },
      ];
      if (path.length) panels.push({ title: "Raasta", text: `${path.join(" → ")} = ${dist[target!]}` });
      steps.push({ line, msg, node, edge, badge: { ...dist }, panels });
    };
    snap(3, `${start} = 0. pq mein ${bug ? `(${start}, 0)` : `(0, ${start})`} daalo.`);
    let guard = 0;
    while (pq.length && guard++ < 400) {
      pq.sort(order);
      const [d, v] = pq.shift()!;
      if (done.has(v)) {
        snap(7, `${v} (${d}) nikla, par ${v} pehle se pakka hai → purani entry, skip.`, v);
        continue;
      }
      done.add(v);
      snap(8, bug ? `heap ne naam se sabse chhota diya → ${v} (${d}). Pakka! (distance dekha hi nahi)` : `Sabse chhota distance → ${v} = ${d}. Ab ye pakka, kabhi nahi badlega.`, v);
      for (const { to, w } of adj[v]) {
        if (done.has(to)) continue;
        const old = dist[to] ?? Infinity;
        if (d + w < old) {
          dist[to] = d + w;
          parent[to] = v;
          pq.push([d + w, to]);
          snap(12, `${v} → ${to}: ${d} + ${w} = ${d + w} < ${fmt(old)} → update, pq mein daalo.`, v, to);
        } else snap(10, `${v} → ${to}: ${d} + ${w} = ${d + w}, jo ${fmt(old)} se chhota nahi. Skip.`, v, to);
      }
    }
    const t = target && target in dist ? dist[target] : null;
    snap(13, t === null ? "Khatam." : bug ? `Khatam. ${start} → ${target} = ${t} ❌ Heap naam se chala, isliye ${target} galat time pe pakka ho gaya.` : `Khatam. ${start} → ${target} = ${t} min ✅`);
    return steps;
  },
};

// ───────────────────────── EP07 Union Find ─────────────────────────
const dsu: GraphAlgo = {
  title: "Union Find",
  graph: {
    nodes: [n("Riya", 80, 70), n("Kabir", 220, 70), n("Sam", 370, 70), n("Tara", 510, 150), n("Aditi", 160, 185), n("Meera", 250, 295), n("Dev", 400, 295), n("Arjun", 535, 295)],
    edges: [
      ["Riya", "Kabir"],
      ["Sam", "Tara"],
      ["Kabir", "Sam"],
      ["Meera", "Dev"],
      ["Riya", "Aditi"],
      ["Arjun", "Dev"],
    ],
  },
  toggle: ["leader → leader", "parent[a] = b"],
  code: (bug) =>
    bug
      ? ["parent = {g: g for g in guests}", "def find(x):", "    while parent[x] != x:", "        x = parent[x]", "    return x", "for a, b in pairs:", "    parent[a] = b      # BUG: seedha", "", "", "families = sum(parent[g] == g for g in guests)"]
      : [
          "parent = {g: g for g in guests}",
          "def find(x):",
          "    while parent[x] != x:",
          "        x = parent[x]",
          "    return x",
          "for a, b in pairs:",
          "    ra, rb = find(a), find(b)",
          "    if ra != rb:",
          "        parent[ra] = rb    # leader → leader",
          "families = sum(parent[g] == g for g in guests)",
        ],
  legend: [
    ["root", "leader"],
    ["nb", "find ka raasta"],
    ["parent", "parent arrow"],
  ],
  run(g, { bug }) {
    const all = ids(g);
    const parent: Record<string, string> = Object.fromEntries(all.map((x) => [x, x]));
    const steps: GStep[] = [];
    const chain = (x: string) => {
      const c = [x];
      while (parent[x] !== x && c.length < 30) c.push((x = parent[x]));
      return c;
    };
    const snap = (line: number, msg: string, i: number, hi: string[] = [], newArrow?: string) => {
      const node: Record<string, string> = {};
      for (const id of all) if (parent[id] === id) node[id] = "root";
      for (const id of hi) node[id] = parent[id] === id ? "root cur" : "nb";
      const edge: Record<string, string> = {};
      g.edges.forEach(([a, b], j) => (edge[ek(a, b)] = j === i ? "cur" : "dim"));
      steps.push({
        line,
        msg,
        node,
        edge,
        arrows: all.filter((id) => parent[id] !== id).map((id) => ({ a: id, b: parent[id], cls: id === newArrow ? "pick" : "parent" })),
        panels: [
          { title: "pairs", table: { rows: g.edges.map(([a, b]) => [`${a} – ${b}`]), hiRow: i >= 0 ? i : undefined } },
          { title: "parent", table: { rows: all.map((id) => [id, parent[id] === id ? "khud (leader)" : `→ ${parent[id]}`]) } },
        ],
      });
    };
    snap(1, "Shuru: har mehmaan apna khud ka leader (parent[x] = x).", -1);
    g.edges.forEach(([a, b], i) => {
      if (bug) {
        const old = parent[a];
        parent[a] = b;
        snap(7, old !== a ? `parent[${a}] = ${b}. ${a} ka purana link (→ ${old}) toot gaya! Uske peeche wale ab alag family lagenge.` : `parent[${a}] = ${b}.`, i, [a, b], a);
        return;
      }
      const ca = chain(a);
      const cb = chain(b);
      const ra = ca[ca.length - 1];
      const rb = cb[cb.length - 1];
      snap(7, `find(${a}) = ${ca.join(" → ")} → leader ${ra}. find(${b}) = ${cb.join(" → ")} → leader ${rb}.`, i, [...ca, ...cb]);
      if (ra === rb) snap(8, `Dono ka leader ${ra}. Pehle se ek family, kuch mat karo.`, i, [...ca, ...cb]);
      else {
        parent[ra] = rb;
        snap(9, `Leader ${ra} ko leader ${rb} ke neeche lagao. Poori family saath aayi.`, i, [ra, rb], ra);
      }
    });
    const roots = all.filter((id) => parent[id] === id);
    const fam = roots.map((r) => all.filter((x) => chain(x).at(-1) === r));
    snap(10, `Leaders: ${roots.join(", ")} → ${roots.length} families. ${fam.map((f) => `{${f.join(", ")}}`).join(" ")}${bug ? " ❌ Ek family toot gayi." : ""}`, -1, roots);
    return steps;
  },
};

// ───────────────────────── EP08 Kruskal ─────────────────────────
const kruskal: GraphAlgo = {
  title: "Kruskal MST",
  graph: {
    nodes: [n("Rampur", 80, 180), n("Sitapur", 230, 60), n("Kheda", 250, 190), n("Nandgaon", 390, 200), n("Dhanpur", 420, 305), n("Bela", 530, 95)],
    edges: [
      ["Rampur", "Sitapur", 2],
      ["Sitapur", "Kheda", 3],
      ["Rampur", "Kheda", 4],
      ["Kheda", "Nandgaon", 5],
      ["Nandgaon", "Dhanpur", 6],
      ["Rampur", "Dhanpur", 7],
      ["Nandgaon", "Bela", 8],
      ["Sitapur", "Bela", 9],
      ["Dhanpur", "Bela", 11],
    ],
  },
  weighted: true,
  toggle: ["if find != find", "if gayab"],
  code: (bug) => [
    "def kruskal(gaon, wires):",
    "    d = DSU(gaon)",
    "    chosen = []",
    "    for a, b, w in sorted(wires, key=lambda x: x[2]):",
    bug ? "        # if d.find(a) != d.find(b):   ← BUG: gayab" : "        if d.find(a) != d.find(b):",
    "            d.union(a, b)",
    "            chosen.append((a, b, w))",
    "            if len(chosen) == len(gaon) - 1:",
    "                break",
    bug ? "" : "        # else: loop banta, skip",
    "    return chosen",
  ],
  legend: [
    ["cur", "abhi check"],
    ["pick", "chuna"],
    ["skip", "skip (loop)"],
    ["c0", "rang = ek group"],
  ],
  run(g, { bug }) {
    const all = ids(g);
    const parent: Record<string, string> = Object.fromEntries(all.map((x) => [x, x]));
    const find = (x: string): string => (parent[x] === x ? x : find(parent[x]));
    const wires = g.edges.map(([a, b, w = 1]) => ({ a, b, w })).sort((x, y) => x.w - y.w);
    const status: string[] = wires.map(() => "");
    const steps: GStep[] = [];
    let total = 0;
    let picked = 0;
    const snap = (line: number, msg: string, i = -1) => {
      const node: Record<string, string> = {};
      for (const id of all) node[id] = `c${all.indexOf(find(id)) % 6}`;
      const edge: Record<string, string> = {};
      wires.forEach((x, j) => {
        const k = ek(x.a, x.b);
        edge[k] = j === i ? "cur" : status[j] === "chuna" ? "pick" : status[j] === "loop!" ? "bad" : status[j] === "skip" ? "skip" : "";
      });
      steps.push({
        line,
        msg,
        node,
        edge,
        panels: [
          { title: "Wires (saste pehle)", table: { head: ["wire", "₹L", ""], rows: wires.map((x, j) => [`${x.a}–${x.b}`, x.w, status[j]]), hiRow: i >= 0 ? i : undefined } },
          { title: "Kharcha", text: `${picked} wire, ₹${total} lakh` },
        ],
      });
    };
    snap(4, "Saare wires sasta → mehenga sort karo. Har gaon abhi apne rang (group) mein.");
    for (let i = 0; i < wires.length; i++) {
      const { a, b, w } = wires[i];
      const same = find(a) === find(b);
      snap(5, bug ? `${a}–${b} (₹${w}L): bina check ke utha lo.` : `${a}–${b} (₹${w}L): ${a} ka group ${find(a)}, ${b} ka group ${find(b)}.`, i);
      if (!bug && same) {
        status[i] = "skip";
        snap(10, `Dono pehle se ek group mein → ye wire loop banayega. Skip.`, i);
        continue;
      }
      parent[find(a)] = find(b);
      status[i] = same ? "loop!" : "chuna";
      total += w;
      picked++;
      snap(7, same ? `Chuna, par ${a} aur ${b} pehle se jude the → GOL GHERA, bekaar wire ❌` : `Alag groups the → wire chuno, dono group ek rang.`, i);
      if (picked === all.length - 1) {
        snap(9, `${picked} wire = n − 1. Ruk jao.`);
        break;
      }
    }
    const groups = new Set(all.map(find)).size;
    snap(11, bug ? `Total ₹${total} lakh, ${groups > 1 ? `par ${groups} alag hisse, kuch gaon tak bijli nahi` : "sab jude"} ❌ Sasta, par galat.` : `MST: ${picked} wire, ₹${total} lakh ✅ Saare gaon jude, koi loop nahi.`);
    return steps;
  },
};

// ───────────────────────── EP09 Bellman-Ford ─────────────────────────
const bellman: GraphAlgo = {
  title: "Bellman-Ford",
  graph: {
    nodes: [n("Delhi", 70, 180), n("Jaipur", 220, 60), n("Ahmedabad", 440, 60), n("Mumbai", 330, 260), n("Goa", 530, 260)],
    edges: [
      ["Ahmedabad", "Mumbai", -1200],
      ["Delhi", "Jaipur", 1000],
      ["Delhi", "Mumbai", 4000],
      ["Jaipur", "Ahmedabad", 3200],
      ["Mumbai", "Goa", 1500],
    ],
  },
  directed: true,
  weighted: true,
  start: "Delhi",
  target: "Goa",
  toggle: ["n − 1 rounds", "bahar ka loop gayab"],
  code: (bug) =>
    bug
      ? [
          "def bellman_ford(cities, tickets, src):",
          "    dist = {c: INF for c in cities}",
          "    dist[src] = 0",
          "    # for _ in range(len(cities) - 1):  ← BUG",
          "    for u, v, w in tickets:",
          "        if dist[u] != INF and dist[u] + w < dist[v]:",
          "            dist[v] = dist[u] + w",
          "    return dist",
        ]
      : [
          "def bellman_ford(cities, tickets, src):",
          "    dist = {c: INF for c in cities}",
          "    dist[src] = 0",
          "    for _ in range(len(cities) - 1):",
          "        for u, v, w in tickets:",
          "            if dist[u] != INF and dist[u] + w < dist[v]:",
          "                dist[v] = dist[u] + w",
          "    for u, v, w in tickets:      # ek round aur",
          "        if dist[u] != INF and dist[u] + w < dist[v]:",
          "            return None          # negative loop",
          "    return dist",
        ],
  legend: [
    ["cur", "ticket check"],
    ["path", "sasta raasta"],
    ["done", "pahunch gaye"],
  ],
  run(g, { start, target, bug }) {
    const all = ids(g);
    const dist: Record<string, number> = Object.fromEntries(all.map((x) => [x, Infinity]));
    const parent: Record<string, string> = {};
    dist[start] = 0;
    const steps: GStep[] = [];
    const E = g.edges.map(([u, v, w = 1]) => ({ u, v, w }));
    let round = 0;
    const snap = (line: number, msg: string, i = -1, extra: Partial<GStep> = {}) => {
      const node: Record<string, string> = {};
      for (const id of all) if (dist[id] < Infinity) node[id] = "done";
      const edge: Record<string, string> = {};
      for (const [c, p] of Object.entries(parent)) edge[ek(p, c, true)] = "tree";
      if (i >= 0) {
        edge[ek(E[i].u, E[i].v, true)] = "cur";
        node[E[i].u] = "cur";
        node[E[i].v] = "nb";
      }
      steps.push({
        line,
        msg,
        node,
        edge,
        badge: Object.fromEntries(all.map((id) => [id, fmt(dist[id])])),
        panels: [
          { title: "Round", text: bug ? "sirf 1 (loop gayab)" : `${round} / ${all.length - 1}` },
          { title: "Tickets (isi order mein)", table: { rows: E.map((e) => [`${e.u} → ${e.v}`, fmt(e.w)]), hiRow: i >= 0 ? i : undefined } },
          { title: "dist", table: { rows: all.map((id) => [id, fmt(dist[id])]) } },
        ],
        ...extra,
      });
    };
    snap(3, `${start} = 0, baaki sab ∞.`);
    const pass = (lineCheck: number, lineSet: number) => {
      let changed = false;
      E.forEach((e, i) => {
        const nd = dist[e.u] + e.w;
        if (dist[e.u] === Infinity) snap(lineCheck, `${e.u} → ${e.v}: ${e.u} abhi ∞ hai, kuch nahi kar sakte.`, i);
        else if (nd < dist[e.v]) {
          const old = dist[e.v];
          dist[e.v] = nd;
          parent[e.v] = e.u;
          changed = true;
          snap(lineSet, `${e.u} → ${e.v}: ${fmt(dist[e.u] - 0)} + (${fmt(e.w)}) = ${fmt(nd)} < ${fmt(old)} → update.`, i);
        } else snap(lineCheck, `${e.u} → ${e.v}: ${fmt(nd)}, sasta nahi. Skip.`, i);
      });
      return changed;
    };
    if (bug) {
      round = 1;
      pass(6, 7);
    } else {
      for (round = 1; round <= all.length - 1; round++) {
        snap(4, `Round ${round}: saare tickets ek baar check karo.`);
        const ch = pass(6, 7);
        if (!ch) snap(4, `Round ${round} mein kuch nahi badla.`);
      }
      round = all.length - 1;
      let neg = false;
      E.forEach((e, i) => {
        if (neg) return;
        if (dist[e.u] !== Infinity && dist[e.u] + e.w < dist[e.v]) {
          neg = true;
          snap(10, `${e.u} → ${e.v} abhi bhi sasta ho raha → NEGATIVE LOOP. Answer nahi hai.`, i);
        }
      });
      if (neg) return steps;
      snap(8, "Ek round aur check kiya: kuch nahi badla → koi negative loop nahi.");
    }
    const path = pathTo(parent, start, target);
    const edge: Record<string, string> = {};
    for (const k of pathEdges(path, true)) edge[k] = "path";
    const t = target ? dist[target] : Infinity;
    snap(
      bug ? 8 : 11,
      target ? `${start} → ${target} = ₹${fmt(t)} ${bug ? "❌ Ek round mein cashback wala ticket tab check hua jab Ahmedabad ∞ tha." : "✅"}` : "Khatam.",
      -1,
      { edge: { ...steps.at(-1)!.edge, ...edge } },
    );
    return steps;
  },
};

// ───────────────────────── EP10 Floyd-Warshall ─────────────────────────
const floyd: GraphAlgo = {
  title: "Floyd-Warshall",
  graph: {
    nodes: [n("Delhi", 500, 45), n("Jaipur", 420, 125), n("Ajmer", 320, 160), n("Udaipur", 225, 220), n("Ahmedabad", 120, 280), n("Mumbai", 330, 305)],
    edges: [
      ["Delhi", "Jaipur", 280],
      ["Jaipur", "Ajmer", 135],
      ["Ajmer", "Udaipur", 270],
      ["Udaipur", "Ahmedabad", 260],
      ["Ahmedabad", "Mumbai", 530],
    ],
  },
  weighted: true,
  toggle: ["k bahar", "k andar"],
  code: (bug) => [
    "def floyd_warshall(n, edges):",
    "    d = [[0 if i == j else INF for j in range(n)] for i in range(n)]",
    "    for u, v, w in edges:",
    "        d[u][v] = min(d[u][v], w)",
    bug ? "    for i in range(n):" : "    for k in range(n):          # beech wala: SABSE BAHAR",
    bug ? "        for j in range(n):" : "        for i in range(n):",
    bug ? "            for k in range(n):  # BUG: k andar" : "            for j in range(n):",
    "                if d[i][k] + d[k][j] < d[i][j]:",
    "                    d[i][j] = d[i][k] + d[k][j]",
    "    return d",
  ],
  legend: [
    ["cur", "k (beech wala)"],
    ["nb", "i, j (jodi)"],
  ],
  run(g, { bug }) {
    const V = sortedIds(g);
    const N = V.length;
    const ix = Object.fromEntries(V.map((v, i) => [v, i]));
    const abbr = V.map((v) => v.slice(0, 3));
    const init = () => {
      const d = V.map((_, i) => V.map((__, j) => (i === j ? 0 : Infinity)));
      for (const [a, b, w = 1] of g.edges) {
        d[ix[a]][ix[b]] = Math.min(d[ix[a]][ix[b]], w);
        d[ix[b]][ix[a]] = Math.min(d[ix[b]][ix[a]], w);
      }
      return d;
    };
    // correct answer, to mark wrong cells in bug mode
    const right = init();
    for (let k = 0; k < N; k++) for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (right[i][k] + right[k][j] < right[i][j]) right[i][j] = right[i][k] + right[k][j];
    const d = init();
    const steps: GStep[] = [];
    const snap = (line: number, msg: string, k = -1, i = -1, j = -1, final = false) => {
      const cell: Record<string, string> = {};
      if (i >= 0 && j >= 0) cell[`${i},${j + 1}`] = "upd";
      if (k >= 0 && i >= 0) cell[`${i},${k + 1}`] = "src";
      if (k >= 0 && j >= 0) cell[`${k},${j + 1}`] = "src";
      if (final) for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) if (d[a][b] !== right[a][b]) cell[`${a},${b + 1}`] = "bad";
      const node: Record<string, string> = {};
      if (i >= 0) node[V[i]] = "nb";
      if (j >= 0) node[V[j]] = "nb";
      if (k >= 0) node[V[k]] = "cur";
      steps.push({
        line,
        msg,
        node,
        panels: [{ title: "Chart (km)", note: "row = se, column = tak", table: { head: ["", ...abbr], rows: d.map((row, r) => [abbr[r], ...row.map(fmt)]), cell } }],
      });
    };
    snap(4, `Shuru: sirf seedhi sadkein, baaki ∞. Number alphabetical: ${V.map((v, i) => `${i} ${v}`).join(", ")}.`);
    const relax = (k: number, i: number, j: number) => {
      if (d[i][k] + d[k][j] < d[i][j]) {
        const old = d[i][j];
        d[i][j] = d[i][k] + d[k][j];
        if (i < j) snap(9, `${V[i]} → ${V[j]} via ${V[k]}: ${fmt(d[i][k])} + ${fmt(d[k][j])} = ${fmt(d[i][j])} < ${fmt(old)}. Likh do.`, k, i, j);
      }
    };
    if (!bug) {
      for (let k = 0; k < N; k++) {
        snap(5, `${V[k]} ki baari: kya ${V[k]} se hokar koi jodi chhoti padegi?`, k);
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) relax(k, i, j);
      }
    } else {
      for (let i = 0; i < N; i++) {
        snap(5, `Row ${V[i]}: pehle jodi pakdo, phir uske liye beech wala dhoondo.`, -1, i);
        for (let j = 0; j < N; j++) for (let k = 0; k < N; k++) {
          if (d[i][k] + d[k][j] < d[i][j]) {
            const old = d[i][j];
            d[i][j] = d[i][k] + d[k][j];
            snap(9, `${V[i]} → ${V[j]} via ${V[k]}: ${fmt(d[i][j])} (pehle ${fmt(old)}).`, k, i, j);
          }
        }
      }
    }
    const wrong = d.flat().filter((x, z) => x !== right[Math.floor(z / N)][z % N]).length;
    snap(10, bug ? `Khatam. ${wrong} khaane galat (laal) ❌ Woh row pehle bhari jab baaki chart khaali tha, aur dobara kabhi nahi khuli.` : "Khatam ✅ Har khaane mein shortest distance.", -1, -1, -1, true);
    return steps;
  },
};

// ───────────────────────── EP11 Bipartite ─────────────────────────
const bipartite: GraphAlgo = {
  title: "Bipartite check",
  graph: {
    nodes: [n("Aditi", 70, 170), n("Arjun", 200, 70), n("Meera", 200, 270), n("Dev", 340, 70), n("Tara", 340, 270), n("Kabir", 440, 170), n("Riya", 550, 85), n("Sam", 550, 255)],
    edges: [
      ["Aditi", "Arjun"],
      ["Aditi", "Meera"],
      ["Arjun", "Dev"],
      ["Meera", "Tara"],
      ["Dev", "Kabir"],
      ["Tara", "Kabir"],
      ["Kabir", "Riya"],
      ["Kabir", "Sam"],
      ["Riya", "Sam"],
    ],
  },
  toggle: ["conflict check", "check gayab"],
  code: (bug) => [
    "def two_sets(adj, n):",
    "    color = [-1] * n",
    "    for s in range(n):              # har alag hissa",
    "        if color[s] != -1: continue",
    "        color[s] = 0                # Set A",
    "        q = deque([s])",
    "        while q:",
    "            u = q.popleft()",
    "            for v in adj[u]:",
    "                if color[v] == -1:",
    "                    color[v] = 1 - color[u]   # ulta set",
    "                    q.append(v)",
    bug ? "                # elif ...  ← BUG: gayab" : "                elif color[v] == color[u]:",
    bug ? "" : "                    return False, (u, v)  # NAHI",
    "    return True, color",
  ],
  legend: [
    ["A", "Set A"],
    ["B", "Set B"],
    ["ring", "abhi nikla"],
    ["bad", "same set, jhagda"],
  ],
  run(g, { bug }) {
    const V = sortedIds(g);
    const adj = adjOf(g);
    const color: Record<string, number> = {};
    const steps: GStep[] = [];
    let q: string[] = [];
    let bad = "";
    const snap = (line: number, msg: string, u?: string, v?: string) => {
      const node: Record<string, string> = {};
      for (const id of V) if (id in color) node[id] = color[id] ? "B" : "A";
      if (u) node[u] = (node[u] ?? "") + " ring";
      if (v) node[v] = (node[v] ?? "") + " ring2";
      const edge: Record<string, string> = {};
      if (u && v) edge[ek(u, v)] = "cur";
      if (bad) edge[bad] = "bad";
      steps.push({
        line,
        msg,
        node,
        edge,
        badge: Object.fromEntries(Object.entries(color).map(([id, c]) => [id, c ? "B" : "A"])),
        panels: [
          { title: "Queue", chips: q.map((t, i) => ({ t, cls: i === 0 ? "hi" : "" })) },
          { title: "Set A", chips: V.filter((id) => color[id] === 0).map((t) => ({ t, cls: "A" })) },
          { title: "Set B", chips: V.filter((id) => color[id] === 1).map((t) => ({ t, cls: "B" })) },
        ],
      });
    };
    for (const s of V) {
      if (s in color) continue;
      color[s] = 0;
      q = [s];
      snap(5, `${s} ko Set A do (alphabetical mein pehla bina rang wala).`, s);
      while (q.length) {
        const u = q.shift()!;
        snap(8, `${u} nikla (Set ${color[u] ? "B" : "A"}). Padosi dekho.`, u);
        for (const { to: v } of adj[u]) {
          if (!(v in color)) {
            color[v] = 1 - color[u];
            q.push(v);
            snap(11, `${v} bina rang → ulta set: ${color[v] ? "B" : "A"}.`, u, v);
          } else if (color[v] === color[u]) {
            if (bug) {
              snap(13, `${v} pehle se Set ${color[v] ? "B" : "A"} mein, ${u} bhi! Par check hi nahi hai, code aage badh gaya.`, u, v);
            } else {
              bad = ek(u, v);
              snap(14, `${u} aur ${v} dono Set ${color[v] ? "B" : "A"} mein, aur copy kar sakte hain → 2 set kaafi NAHI ❌ (odd loop).`, u, v);
              return steps;
            }
          } else snap(13, `${v} pehle se ulta set mein. Theek hai.`, u, v);
        }
      }
    }
    snap(15, bug ? "Result: HAAN ❌ Galat! Riya aur Sam ek hi set mein baithe hain. Ye code har graph pe haan bolega." : "Result: HAAN ✅ Har edge Set A se Set B jaati hai.");
    return steps;
  },
};

// ───────────────────────── EP12 Bridges ─────────────────────────
const bridges: GraphAlgo = {
  title: "Bridges",
  graph: {
    nodes: [n("Bazaar", 75, 80), n("Hospital", 75, 270), n("Station", 205, 175), n("College", 360, 175), n("Mandir", 470, 75), n("School", 470, 280), n("Ghat", 555, 175)],
    edges: [
      ["Bazaar", "Hospital"],
      ["Hospital", "Station"],
      ["Station", "Bazaar"],
      ["Station", "College"],
      ["College", "Mandir"],
      ["Mandir", "School"],
      ["School", "College"],
      ["Mandir", "Ghat"],
    ],
  },
  toggle: ["parent skip", "skip gayab"],
  code: (bug) => [
    "def dfs(u, parent):",
    "    disc[u] = low[u] = timer; timer += 1",
    "    for v in adj[u]:",
    bug ? "        # if v == parent: continue  ← BUG" : "        if v == parent:",
    bug ? "" : "            continue         # jis se aaye, woh gino mat",
    "        if disc[v] == 0:",
    "            dfs(v, u)",
    "            low[u] = min(low[u], low[v])",
    "            if low[v] > disc[u]:",
    "                bridges.append((u, v))",
    "        else:",
    "            low[u] = min(low[u], disc[v])  # doosra raasta",
  ],
  legend: [
    ["cur", "abhi yahan"],
    ["gray", "DFS mein"],
    ["tree", "DFS edge"],
    ["bridge", "bridge"],
  ],
  run(g, { bug }) {
    const V = sortedIds(g);
    const adj = adjOf(g);
    const disc: Record<string, number> = {};
    const low: Record<string, number> = {};
    const steps: GStep[] = [];
    const stack: string[] = [];
    const tree = new Set<string>();
    const back = new Set<string>();
    const br: { k: string; t: string }[] = [];
    let timer = 1;
    let curE = "";
    const snap = (line: number, msg: string) => {
      const node: Record<string, string> = {};
      for (const id of V) if (id in disc) node[id] = "done";
      for (const id of stack) node[id] = "gray";
      if (stack.length) node[stack.at(-1)!] = "cur";
      const edge: Record<string, string> = {};
      for (const k of tree) edge[k] = "tree";
      for (const k of back) edge[k] = "back";
      for (const b of br) edge[b.k] = "bridge";
      if (curE) edge[curE] = "cur";
      steps.push({
        line,
        msg,
        node,
        edge,
        badge: Object.fromEntries(Object.keys(disc).map((id) => [id, `${disc[id]}/${low[id]}`])),
        panels: [
          { title: "Call stack", chips: [...stack].reverse().map((t, i) => ({ t: `dfs(${t})`, cls: i === 0 ? "hi" : "" })) },
          { title: "token / low", note: "badge = disc/low", table: { head: ["area", "disc", "low"], rows: V.map((id) => [id, disc[id] ?? "–", low[id] ?? "–"]) } },
          { title: "Bridges", chips: br.map((b) => ({ t: b.t, cls: "bad" })), empty: "abhi koi nahi" },
        ],
      });
    };
    const dfs = (u: string, parent: string | null) => {
      stack.push(u);
      disc[u] = low[u] = timer++;
      snap(2, `${u} pe pahunche: token (disc) = low = ${disc[u]}.`);
      for (const { to: v } of adj[u]) {
        curE = ek(u, v);
        if (v === parent && !bug) {
          snap(5, `${v} se toh aaye hain. Usi sadak ko "doosra raasta" mat gino. Skip.`);
          continue;
        }
        if (!(v in disc)) {
          tree.add(ek(u, v));
          snap(7, `${u} → ${v}: naya area, andar jao.`);
          curE = "";
          dfs(v, u);
          curE = ek(u, v);
          low[u] = Math.min(low[u], low[v]);
          if (low[v] > disc[u]) {
            br.push({ k: ek(u, v), t: `${u} – ${v}` });
            snap(10, `low[${v}] = ${low[v]} > disc[${u}] = ${disc[u]} → ${v} ke paas peeche ka koi raasta nahi. ${u}–${v} BRIDGE hai!`);
          } else snap(8, `Wapas ${u}: low[${u}] = min(.., low[${v}]) = ${low[u]}. ${low[v]} > ${disc[u]}? Nahi → bridge nahi.`);
        } else {
          const old = low[u];
          low[u] = Math.min(low[u], disc[v]);
          if (!tree.has(ek(u, v))) back.add(ek(u, v));
          snap(12, v === parent ? `${v} = parent, par skip nahi kiya! low[${u}] = ${low[u]}. Usi pul ko doosra raasta maan liya ❌` : `${v} pehle se mila (token ${disc[v]}) → doosra raasta! low[${u}] = min(${old}, ${disc[v]}) = ${low[u]}.`);
        }
      }
      curE = "";
      stack.pop();
    };
    for (const s of V) if (!(s in disc)) dfs(s, null);
    snap(0, br.length ? `Bridges: ${br.map((b) => b.t).join(", ")}. Inme se koi tooti toh shehar kat jaayega.` : bug ? "0 bridge ❌ Har child ka low parent ke token tak gir gaya, isliye kuch bhi bridge nahi laga." : "Koi bridge nahi: har sadak kisi loop mein hai.");
    return steps;
  },
};

export const GRAPH_ALGOS = { bfs, "cycle-detection": cycle, "topological-sort": topo, dijkstra, "union-find": dsu, kruskal, "bellman-ford": bellman, "floyd-warshall": floyd, bipartite, bridges } satisfies Record<string, GraphAlgo>;
export type GraphAlgoId = keyof typeof GRAPH_ALGOS;
