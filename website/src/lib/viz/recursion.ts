// Recursion-season visualizers (EP02-EP09, EP12, EP13). Code is the notes' C++ (merge sort: Python).
import type { ArrStep, Chip, Panel, StackStep, TNode, TreeStep } from "./types";

const MAX_NODES = 160;

/** Helper that builds a recursion tree and snapshots it. */
function treeRec() {
  const nodes: TNode[] = [];
  const steps: TreeStep[] = [];
  const add = (parent: number, label: string, edge?: string) => {
    const id = nodes.length;
    nodes.push({ id, parent, label, edge, cls: "gray" });
    return id;
  };
  const set = (id: number, patch: Partial<TNode>) => Object.assign(nodes[id], patch);
  const snap = (line: number, msg: string, cur: number | undefined, panels: Panel[]) =>
    steps.push({ line, msg, cur, panels, tree: nodes.map((x) => ({ ...x, cls: x.id === cur ? `${x.cls} cur` : x.cls })) });
  return { nodes, steps, add, set, snap };
}

// ───────────── EP02-04 call stack ─────────────
export type StackMode = "pre" | "post" | "factbug" | "factfix";
export const STACK_CODE: Record<StackMode, string[]> = {
  pre: ["void goDown(int n) {", "    if (n == 0) return;   // BASE CASE", '    cout << n << " ";     // print', "    goDown(n - 1);        // RECURSIVE CALL", "}"],
  post: ["void goDown(int n) {", "    if (n == 0) return;", "    goDown(n - 1);        // pehle andar jao", '    cout << n << " ";     // wapas aate waqt', "}"],
  factbug: ["int fact(int n) {", "    if (n == 1) return 1;     // BUG: fact(0) kabhi nahi rukega", "    return n * fact(n - 1);", "}"],
  factfix: ["int fact(int n) {", "    if (n <= 1) return 1;     // fix: 0 aur 1 dono", "    return n * fact(n - 1);", "}"],
};

export function stackSteps(mode: StackMode, n: number): StackStep[] {
  const steps: StackStep[] = [];
  const frames: { label: string; note?: string; cls?: string }[] = [];
  let out = "";
  const isFact = mode.startsWith("fact");
  const LIMIT = 9;
  const snap = (line: number, msg: string, overflow = false) =>
    steps.push({
      line,
      msg,
      overflow,
      frames: frames.map((f, i) => ({ ...f, cls: i === frames.length - 1 ? "cur" : f.cls })),
      panels: [
        { title: isFact ? "Return values" : "Output", text: out || "(abhi kuch nahi)" },
        { title: "Stack mein plates", text: `${frames.length}` },
      ],
    });
  const rec = (k: number): number | "overflow" => {
    const name = isFact ? `fact(${k})` : `goDown(${k})`;
    frames.push({ label: name, note: `n = ${k}` });
    if (frames.length > LIMIT) {
      frames.push({ label: "⋮ hazaaron aur…", cls: "bad" });
      snap(3, `${name} → fact(${k - 1}) → … n kabhi 1 nahi hoga (0, -1, -2, …). Har call ek nayi plate. Memory khatam → STACK OVERFLOW 💥`, true);
      return "overflow";
    }
    snap(1, `${name} call hua → stack pe nayi plate (n = ${k}).`);
    if (isFact) {
      const base = mode === "factbug" ? k === 1 : k <= 1;
      if (base) {
        frames[frames.length - 1].note = "= 1";
        snap(2, `Base case: ${name} = 1. Ab wapas jao.`);
        frames.pop();
        return 1;
      }
      snap(3, mode === "factbug" && k <= 0 ? `n = ${k}, aur n == 1 kabhi true nahi hoga… phir bhi andar jao: fact(${k - 1}).` : `${k} * fact(${k - 1}) chahiye. Pehle fact(${k - 1}) nikaalo, ye plate wait karegi.`);
      const r = rec(k - 1);
      if (r === "overflow") return r;
      const v = k * r;
      frames[frames.length - 1].note = `= ${k} × ${r} = ${v}`;
      out += `${name} = ${v}\n`;
      snap(3, `fact(${k - 1}) = ${r} wapas aaya → ${name} = ${k} × ${r} = ${v}. Plate hatao.`);
      frames.pop();
      return v;
    }
    if (k === 0) {
      snap(2, "n == 0 → BASE CASE. Ruk jao, wapas jao.");
      frames.pop();
      return 0;
    }
    if (mode === "pre") {
      out += `${k} `;
      snap(3, `Pehle print: ${k}. Phir neeche jao.`);
      snap(4, `goDown(${k - 1}) call. Ye plate wahin ruki (freeze).`);
      rec(k - 1);
      snap(5, `goDown(${k - 1}) khatam → ${name} bhi khatam. Plate hatao.`);
    } else {
      snap(3, `Pehle andar: goDown(${k - 1}). Print abhi nahi, plate freeze.`);
      rec(k - 1);
      out += `${k} `;
      snap(4, `Wapas ${name} pe aaye → ab print: ${k}.`);
    }
    frames.pop();
    return 0;
  };
  const r = rec(n);
  if (r !== "overflow") {
    snap(0, isFact ? `Answer: fact(${n}) = ${r}. Stack khaali.` : `Khatam. Output: ${out.trim()}${mode === "post" ? " (ulta! print wapas aate waqt chala)" : ""}. Stack khaali.`);
  }
  return steps;
}

// ───────────── EP05-06 fib tree + memo ─────────────
export const FIB_CODE = (memo: boolean) =>
  memo
    ? ["long long fib(int n) {", "    if (n <= 1) return n;                       // base case", "    if (memo[n] != -1) return memo[n];          // diary check", "    return memo[n] = fib(n - 1) + fib(n - 2);   // nikaalo + likh lo", "}"]
    : ["int fib(int n) {", "    if (n <= 1) return n;              // base case", "    return fib(n - 1) + fib(n - 2);    // DO recursive calls", "}"];

export function fibSteps(n: number, memo: boolean): TreeStep[] {
  const T = treeRec();
  const diary: Record<number, number> = {};
  const count: Record<number, number> = {};
  const stack: number[] = [];
  let calls = 0;
  const panels = (): Panel[] => [
    { title: "Call stack", chips: [...stack].reverse().map((k, i) => ({ t: `fib(${k})`, cls: i === 0 ? "hi" : "" })) },
    { title: "Calls", text: `${calls} call${calls === 1 ? "" : "s"}` },
    memo
      ? { title: "memo (diary)", chips: Object.entries(diary).map(([k, v]) => ({ t: `fib(${k}) = ${v}`, cls: "ok" })), empty: "khaali" }
      : { title: "Kaun kitni baar", table: { rows: Object.entries(count).sort((a, b) => +b[0] - +a[0]).map(([k, c]) => [`fib(${k})`, `${c}×`]) } },
  ];
  const rec = (k: number, parent: number, edge?: string): number => {
    calls++;
    count[k] = (count[k] ?? 0) + 1;
    const id = T.add(parent, `fib(${k})`, edge);
    stack.push(k);
    T.snap(1, `fib(${k}) call.${!memo && count[k] > 1 ? ` Ye ${count[k]}vi baar! Same kaam dobara.` : ""}`, id, panels());
    let v: number;
    if (k <= 1) {
      v = k;
      T.set(id, { sub: String(v), cls: "base" });
      T.snap(2, `Base case: fib(${k}) = ${k}.`, id, panels());
    } else if (memo && k in diary) {
      v = diary[k];
      T.set(id, { sub: String(v), cls: "memo" });
      T.snap(3, `Diary mein fib(${k}) = ${v} likha hai → seedha return. Poora subtree bach gaya!`, id, panels());
    } else {
      const a = rec(k - 1, id);
      const b = rec(k - 2, id);
      v = a + b;
      if (memo) diary[k] = v;
      T.set(id, { sub: String(v), cls: "done" });
      T.snap(memo ? 4 : 3, `fib(${k}) = ${a} + ${b} = ${v}.${memo ? " Diary mein likh lo." : ""}`, id, panels());
    }
    stack.pop();
    return v;
  };
  const v = rec(n, -1);
  T.snap(0, `fib(${n}) = ${v}. Total ${calls} calls.${memo ? "" : ` fib(${Math.max(n - 2, 0)}) akela ${count[Math.max(n - 2, 0)]} baar nikala.`}`, undefined, panels());
  return T.steps;
}

// ───────────── EP07 tabulation ─────────────
export const TAB_CODE = [
  "long long fib(int n) {",
  "    if (n <= 1) return n;",
  "    vector<long long> dp(n + 1);",
  "    dp[0] = 0; dp[1] = 1;                 // base cases",
  "    for (int i = 2; i <= n; i++)          // left se right",
  "        dp[i] = dp[i - 1] + dp[i - 2];    // pichhle do ka jod",
  "    return dp[n];",
  "}",
];

export function tabSteps(n: number): ArrStep[] {
  const dp: (number | null)[] = Array(n + 1).fill(null);
  const steps: ArrStep[] = [];
  const snap = (line: number, msg: string, cls: Record<number, string>) =>
    steps.push({ line, msg, arr: [...dp], cls, panels: [{ title: "Call stack", text: "0 plates. Recursion hai hi nahi, bas ek loop." }, { title: "Kaam", text: `${Math.max(0, n - 1)} additions, har dp[i] ek baar` }] });
  snap(3, `dp array, ${n + 1} khaane.`, {});
  dp[0] = 0;
  if (n >= 1) dp[1] = 1;
  snap(4, "Base cases pata hain: dp[0] = 0, dp[1] = 1.", { 0: "done", 1: "done" });
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1]! + dp[i - 2]!;
    const cls: Record<number, string> = {};
    for (let j = 0; j < i; j++) cls[j] = "done";
    cls[i - 1] = cls[i - 2] = "src";
    cls[i] = "cur";
    snap(6, `dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}`, cls);
  }
  snap(7, `return dp[${n}] = ${dp[n]}. Koi call nahi, koi stack nahi.`, { ...Object.fromEntries(dp.map((_, j) => [j, "done"])), [n]: "ok" });
  return steps;
}

// ───────────── EP08 subsets ─────────────
export const SUBSET_CODE = (bug: boolean) => [
  "void solve(int i) {",
  "    if (i == n) { print(cur); return; }   // BASE: ek pizza ready",
  "    cur.push_back(top[i]);                 // TAKE",
  "    solve(i + 1);",
  bug ? "    // cur.pop_back();   ← BUG: bhool gaye" : "    cur.pop_back();                        // SKIP: wapas nikaalo",
  "    solve(i + 1);",
  "}",
];

const codes = (items: string[]) => {
  const c = items.map((x) => x[0]?.toUpperCase() ?? "?");
  return c.map((x, i) => (c.indexOf(x) !== i || c.lastIndexOf(x) !== i ? items[i].slice(0, 2) : x));
};
const setLabel = (xs: string[]) => `{${xs.join(",")}}`;

export function subsetSteps(items: string[], bug: boolean): TreeStep[] {
  const T = treeRec();
  const code = codes(items);
  const cur: string[] = [];
  const out: string[] = [];
  const panels = (i: number): Panel[] => [
    { title: "cur", chips: cur.map((t) => ({ t, cls: "hi" })), empty: "khaali" },
    { title: "i", text: `${i} / ${items.length}` },
    { title: `Output (${out.length})`, chips: out.map((t) => ({ t, cls: "ok" })) },
  ];
  const rec = (i: number, parent: number, edge?: string) => {
    const id = T.add(parent, setLabel(cur.map((x) => code[items.indexOf(x)])), edge);
    T.snap(1, `solve(${i}), cur = ${setLabel(cur)}.`, id, panels(i));
    if (i === items.length) {
      out.push(setLabel(cur.map((x) => code[items.indexOf(x)])));
      T.set(id, { cls: "ok" });
      T.snap(2, `i == n → ek subset ready: ${setLabel(cur)}. Print.`, id, panels(i));
      return;
    }
    cur.push(items[i]);
    T.snap(3, `TAKE: ${items[i]} daalo.`, id, panels(i));
    rec(i + 1, id, `+${code[i]}`);
    if (!bug) {
      cur.pop();
      T.snap(5, `Wapas aaye. ${items[i]} nikaalo (undo), ab SKIP wala raasta.`, id, panels(i));
    } else T.snap(5, `Wapas aaye, par ${items[i]} nikaala hi nahi! Skip raaste mein bhi chipka rahega.`, id, panels(i));
    rec(i + 1, id, `−${code[i]}`);
    T.set(id, { cls: "done" });
  };
  rec(0, -1);
  T.snap(0, bug ? `${out.length} print hue, par sahi subsets nahi ❌ (khaali {} kabhi nahi aaya). pop_back = choice undo.` : `${out.length} subsets = 2^${items.length} ✅ (khaali {} bhi ek subset hai)`, undefined, panels(items.length));
  return T.steps;
}

// ───────────── EP09 permutations ─────────────
export const PERM_CODE = (bug: boolean) => [
  "void solve() {",
  "    if (cur.size() == n) { print(cur); return; }  // BASE: photo ready",
  "    for (int i = 0; i < n; i++) {                   // TRY har dost",
  "        if (used[i]) continue;                      // baitha hai? skip",
  "        used[i] = true;  cur.push_back(i);          // bithao + tick",
  "        solve();                                    // agli seat",
  bug ? "        cur.pop_back();  // used[i] = false ← BUG" : "        cur.pop_back();  used[i] = false;           // UNDO",
  "    }",
  "}",
];

export function permSteps(items: string[], bug: boolean): TreeStep[] {
  const T = treeRec();
  const code = codes(items);
  const used = items.map(() => false);
  const cur: number[] = [];
  const out: string[] = [];
  const lab = () => (cur.length ? cur.map((i) => code[i]).join(" ") : "seats khaali");
  const panels = (): Panel[] => [
    { title: "used (tick)", chips: items.map((t, i) => ({ t: `${used[i] ? "✓" : "·"} ${t}`, cls: used[i] ? "hi" : "dim" })) },
    { title: "cur (seats)", chips: cur.map((i) => ({ t: items[i] })), empty: "khaali" },
    { title: `Photos (${out.length})`, chips: out.map((t) => ({ t, cls: "ok" })) },
  ];
  const rec = (parent: number, edge?: string) => {
    const id = T.add(parent, lab(), edge);
    T.snap(1, `solve(): ${cur.length} seat bhari.`, id, panels());
    if (cur.length === items.length) {
      out.push(cur.map((i) => code[i]).join(""));
      T.set(id, { cls: "ok" });
      T.snap(2, `Saari seats bhari → photo: ${cur.map((i) => items[i]).join(", ")}.`, id, panels());
      return;
    }
    let tried = false;
    for (let i = 0; i < items.length; i++) {
      if (used[i]) {
        T.snap(4, `${items[i]} pe tick hai (baitha hai). Skip.`, id, panels());
        continue;
      }
      tried = true;
      used[i] = true;
      cur.push(i);
      T.snap(5, `${items[i]} ko seat ${cur.length} pe bithao, tick lagao.`, id, panels());
      rec(id, code[i]);
      cur.pop();
      if (!bug) used[i] = false;
      T.snap(7, bug ? `${items[i]} uthaya, par tick nahi hataya! Ab woh hamesha "baitha hua" dikhega.` : `${items[i]} uthao, tick hatao (undo). Agla try.`, id, panels());
    }
    if (!tried) T.snap(3, "Koi free dost nahi bacha → dead end.", id, panels());
    T.set(id, { cls: tried ? "done" : "bad" });
  };
  rec(-1);
  T.snap(0, bug ? `Sirf ${out.length} photo ❌ Tick kabhi hata hi nahi.` : `${out.length} photos = ${items.length}! ✅`, undefined, panels());
  return T.steps;
}

// ───────────── EP13 combination sum ─────────────
export const COMBO_CODE = (bug: boolean) => [
  "void pay(int amt, int start, vector<int>& coin, vector<int>& path) {",
  "    if (amt == 0) { print(path); return; }       // ZERO -> answer",
  "    if (amt < 0) return;                         // MINUS -> ruko",
  bug ? "    for (int i = 0; i < coin.size(); i++) {      // BUG: 0 se" : "    for (int i = start; i < coin.size(); i++) {  // TRY (start se!)",
  "        path.push_back(coin[i]);                 //   lo",
  "        pay(amt - coin[i], i, coin, path);       //   aage (wahi coin dobara)",
  "        path.pop_back();                         //   hatao",
  "    }",
  "}",
];

export function comboSteps(amt: number, coins: number[], bug: boolean): TreeStep[] {
  const T = treeRec();
  const path: number[] = [];
  const out: string[] = [];
  let cut = false;
  const panels = (): Panel[] => [
    { title: "path", chips: path.map((c) => ({ t: `₹${c}`, cls: "hi" })), empty: "khaali" },
    { title: `Tareeke (${out.length})`, chips: out.map((t) => ({ t, cls: "ok" })) },
  ];
  const rec = (a: number, start: number, parent: number, edge?: string) => {
    if (T.nodes.length >= MAX_NODES) {
      cut = true;
      return;
    }
    const id = T.add(parent, `₹${a}`, edge);
    T.snap(1, `pay(${a}, start=${start}). path = [${path.join(", ")}].`, id, panels());
    if (a === 0) {
      out.push(path.join("+"));
      T.set(id, { cls: "ok" });
      T.snap(2, `Zero! Ek tareeka: ${path.join(" + ")}.`, id, panels());
      return;
    }
    if (a < 0) {
      T.set(id, { cls: "bad" });
      T.snap(3, "Minus mein chale gaye. Ruko, wapas jao.", id, panels());
      return;
    }
    for (let i = bug ? 0 : start; i < coins.length; i++) {
      path.push(coins[i]);
      rec(a - coins[i], i, id, `−${coins[i]}`);
      path.pop();
      if (cut) return;
    }
    T.set(id, { cls: "done" });
  };
  rec(amt, 0, -1);
  const msg = cut
    ? `Tree bahut bada ho gaya (${MAX_NODES}+ calls), yahin roka. Chhota amount try karo.`
    : bug
      ? `${out.length} "tareeke" ❌ ${out.join(" | ")}. Same coins alag order mein dobara gine gaye.`
      : `${out.length} tareeke ✅ ${out.join(" | ")}`;
  T.snap(0, msg, undefined, panels());
  return T.steps;
}

// ───────────── EP12 merge sort ─────────────
export const MERGE_CODE = [
  "def merge_sort(a):",
  "    if len(a) <= 1:",
  "        return a",
  "    m = len(a) // 2",
  "    L, R = merge_sort(a[:m]), merge_sort(a[m:])",
  "    out, i, j = [], 0, 0",
  "    while i < len(L) and j < len(R):",
  "        if R[j] < L[i]: out.append(R[j]); j += 1",
  "        else:           out.append(L[i]); i += 1",
  "    return out + L[i:] + R[j:]",
];

export function mergeSteps(arr: number[]): TreeStep[] {
  const T = treeRec();
  let cmp = 0;
  const ch = (xs: number[], hi = -1, cls = ""): Chip[] => xs.map((t, k) => ({ t: String(t), cls: k === hi ? "hi" : cls }));
  const panels = (L: number[] = [], R: number[] = [], out: number[] = [], i = -1, j = -1): Panel[] => [
    { title: "L", chips: ch(L, i, "dim"), empty: "–" },
    { title: "R", chips: ch(R, j, "dim"), empty: "–" },
    { title: "out", chips: ch(out, -1, "ok"), empty: "–" },
    { title: "Comparisons", text: String(cmp) },
  ];
  const rec = (a: number[], parent: number): number[] => {
    const id = T.add(parent, a.join(" "));
    T.snap(1, `merge_sort([${a.join(", ")}])`, id, panels());
    if (a.length <= 1) {
      T.set(id, { cls: "base" });
      T.snap(3, `Ek hi number → already sorted.`, id, panels());
      return a;
    }
    const m = Math.floor(a.length / 2);
    T.snap(4, `Beech se todo: [${a.slice(0, m).join(", ")}] | [${a.slice(m).join(", ")}]`, id, panels());
    const L = rec(a.slice(0, m), id);
    const R = rec(a.slice(m), id);
    const out: number[] = [];
    let i = 0;
    let j = 0;
    T.set(id, { cls: "gray" });
    T.snap(6, `Dono halves sorted. Ab merge: dono ke shuru pe ek ungli.`, id, panels(L, R, out, i, j));
    while (i < L.length && j < R.length) {
      cmp++;
      if (R[j] < L[i]) {
        out.push(R[j]);
        T.snap(8, `${R[j]} < ${L[i]} → ${R[j]} out mein, R ki ungli aage.`, id, panels(L, R, out, i, ++j));
      } else {
        out.push(L[i]);
        T.snap(9, `${L[i]} ≤ ${R[j]} → ${L[i]} out mein, L ki ungli aage.`, id, panels(L, R, out, ++i, j));
      }
    }
    const res = [...out, ...L.slice(i), ...R.slice(j)];
    T.set(id, { label: res.join(" "), cls: "done" });
    T.snap(10, `Bacha hua seedha jodo → [${res.join(", ")}]`, id, panels(L, R, res, -1, -1));
    return res;
  };
  const res = rec(arr, -1);
  T.snap(0, `Sorted: [${res.join(", ")}] in ${cmp} comparisons. (n log n)`, undefined, panels([], [], res));
  return T.steps;
}
