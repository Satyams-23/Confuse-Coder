// Grid visualizers: Islands (Graphs EP03), N-Queens (EP10), Sudoku (EP11), Word Search (EP14).
import type { GridStep } from "./types";

const MAX_STEPS = 1500;
const key = (r: number, c: number) => `${r},${c}`;

// ───────────── Graphs EP03 islands ─────────────
export const ISLAND_GRID = ["110000011", "100110001", "000100000", "000000100", "100001100", "110000001"];

export const ISLAND_CODE = (bug: boolean) => [
  "def dfs(g, r, c):",
  bug ? "    if r >= len(g) or c >= len(g[0]) or g[r][c] != '1':  # BUG" : "    if r < 0 or c < 0 or r >= len(g) or c >= len(g[0]) or g[r][c] != '1':",
  "        return",
  "    g[r][c] = '#'          # jhanda (visited)",
  "    dfs(g, r + 1, c)       # neeche",
  "    dfs(g, r - 1, c)       # upar",
  "    dfs(g, r, c + 1)       # right",
  "    dfs(g, r, c - 1)       # left",
  "",
  "def num_islands(g):",
  "    count = 0",
  "    for r in range(len(g)):",
  "        for c in range(len(g[0])):",
  "            if g[r][c] == '1':",
  "                count += 1",
  "                dfs(g, r, c)",
  "    return count",
];

export function islandSteps(rows: string[], bug: boolean): GridStep[] {
  const g = rows.map((r) => r.split(""));
  const R = g.length;
  const C = g[0]?.length ?? 0;
  const owner: Record<string, number> = {};
  const steps: GridStep[] = [];
  const stack: string[] = [];
  let count = 0;
  const snap = (line: number, msg: string, extra: Record<string, string> = {}) => {
    const cls: Record<string, string> = {};
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (g[r][c] === "1") cls[key(r, c)] = "land";
    for (const [k, i] of Object.entries(owner)) cls[k] = `i${i % 6}`;
    if (stack.length) cls[stack.at(-1)!] += " cur";
    Object.assign(cls, extra);
    steps.push({
      line,
      msg,
      cells: g.map((r) => [...r]),
      cls,
      panels: [
        { title: "Islands", text: String(count) },
        { title: "Call stack", note: "(r, c)", chips: [...stack].reverse().slice(0, 8).map((t, i) => ({ t: `dfs(${t})`, cls: i === 0 ? "hi" : "" })) },
      ],
    });
  };
  const dfs = (r: number, c: number, from: string) => {
    if (bug) {
      if (r >= R || c >= C) return;
      const rr = r < 0 ? R + r : r;
      const cc = c < 0 ? C + c : c;
      if (g[rr][cc] !== "1") return;
      if (rr !== r || cc !== c) {
        snap(2, `${from} se ${r < 0 ? "upar" : "left"} gaye → (${r}, ${c}). Python mein g[-1] = AAKHRI ${r < 0 ? "row" : "column"}! Error nahi aaya, seedha (${rr}, ${cc}) pe pahunch gaye.`, { [key(rr, cc)]: "wrap" });
      }
      r = rr;
      c = cc;
    } else if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] !== "1") return;
    g[r][c] = "#";
    owner[key(r, c)] = count - 1;
    stack.push(key(r, c));
    snap(4, `(${r}, ${c}) zameen hai → jhanda lagao (#), island ${count} ka hissa.`);
    dfs(r + 1, c, key(r, c));
    dfs(r - 1, c, key(r, c));
    dfs(r, c + 1, key(r, c));
    dfs(r, c - 1, key(r, c));
    stack.pop();
    if (steps.length > MAX_STEPS) return;
  };
  snap(11, "Har khaana upar-left se scan karo. 1 = zameen, 0 = paani.");
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++)
      if (g[r][c] === "1") {
        count++;
        snap(15, `(${r}, ${c}) pe nayi zameen (bina jhande ki) → island #${count}. Ab DFS se poora island jhande se bhar do.`, { [key(r, c)]: "land cur" });
        dfs(r, c, key(r, c));
      }
  snap(17, bug ? `Answer ${count} ❌ Kinaare jud gaye (map donut ban gaya). Fix: pehle r < 0, c < 0 check.` : `Answer: ${count} islands ✅`);
  return steps;
}

// ───────────── EP10 N-Queens ─────────────
export const QUEENS_CODE = [
  "bool isSafe(int row, int col) {",
  "    for (int r = 0; r < row; r++) {           // sirf upar wali rows",
  "        if (board[r][col] == 'Q') return false;          // column",
  "        int d = row - r;",
  "        if (col-d >= 0 && board[r][col-d] == 'Q') return false; // left diag",
  "        if (col+d < n  && board[r][col+d] == 'Q') return false; // right diag",
  "    }",
  "    return true;",
  "}",
  "void solve(int row) {",
  "    if (row == n) { print(board); return; }   // BASE: ek answer",
  "    for (int col = 0; col < n; col++) {       // TRY har column",
  "        if (!isSafe(row, col)) continue;      // PRUNING",
  "        board[row][col] = 'Q';                // queen rakho",
  "        solve(row + 1);                       // agli row",
  "        board[row][col] = '.';                // UNDO",
  "    }",
  "}",
];

export function queenSteps(n: number, firstOnly: boolean): GridStep[] {
  const board = Array.from({ length: n }, () => Array(n).fill(""));
  const steps: GridStep[] = [];
  const sols: string[] = [];
  let stop = false;
  const snap = (line: number, msg: string, extra: Record<string, string> = {}) => {
    if (steps.length > MAX_STEPS) {
      stop = true;
      return;
    }
    const cls: Record<string, string> = {};
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (board[r][c]) cls[key(r, c)] = "queen";
    Object.assign(cls, extra);
    steps.push({
      line,
      msg,
      cells: board.map((r) => r.map((x) => (x ? "♛" : ""))),
      cls,
      panels: [
        { title: `Answers (${sols.length})`, chips: sols.map((t) => ({ t, cls: "ok" })), empty: "abhi nahi" },
        { title: "Ek answer = har row ka column", text: "jaise 1 3 0 2" },
      ],
    });
  };
  const attacker = (row: number, col: number): [number, number, number] | null => {
    for (let r = 0; r < row; r++) {
      if (board[r][col]) return [r, col, 3];
      const d = row - r;
      if (col - d >= 0 && board[r][col - d]) return [r, col - d, 5];
      if (col + d < n && board[r][col + d]) return [r, col + d, 6];
    }
    return null;
  };
  const solve = (row: number) => {
    if (stop) return;
    if (row === n) {
      sols.push(board.map((r) => r.indexOf("Q")).join(" "));
      snap(11, `Saari ${n} rows bhar gayi → answer #${sols.length}!`, Object.fromEntries(board.flatMap((r, i) => [[key(i, r.indexOf("Q")), "queen ok"]])));
      if (firstOnly) stop = true;
      return;
    }
    for (let col = 0; col < n && !stop; col++) {
      const a = attacker(row, col);
      if (a) {
        const why = a[2] === 3 ? "same column" : "diagonal";
        snap(a[2], `Row ${row}, col ${col}? (${a[0]}, ${a[1]}) wali queen ${why} se maar degi. Skip (pruning).`, { [key(row, col)]: "try bad", [key(a[0], a[1])]: "queen attack" });
        continue;
      }
      board[row][col] = "Q";
      snap(14, `Row ${row}, col ${col} safe → queen rakho. Agli row.`, { [key(row, col)]: "queen cur" });
      solve(row + 1);
      if (stop) return;
      board[row][col] = "";
      snap(16, `Row ${row}, col ${col} se aage raasta nahi bana (ya answer mil gaya). Queen uthao (undo), agla column.`, { [key(row, col)]: "undo" });
    }
  };
  snap(10, `${n}×${n} board, row 0 se shuru.`);
  solve(0);
  if (steps.length > MAX_STEPS) steps.length = MAX_STEPS;
  const last = steps.length > MAX_STEPS - 1 ? `Bahut steps, yahin roka. Ab tak ${sols.length} answer.` : firstOnly ? `Pehla answer: ${sols[0] ?? "nahi mila"}.` : `Saare answers: ${sols.length} ✅`;
  stop = false;
  steps.push({ ...steps[steps.length - 1], line: 0, msg: last, panels: [{ title: `Answers (${sols.length})`, chips: sols.map((t) => ({ t, cls: "ok" })) }] });
  return steps;
}

// ───────────── EP11 Sudoku ─────────────
export const SUDOKU_PRESETS: Record<string, string[]> = {
  "4×4 mini": ["0004", "0400", "0030", "2000"],
  "9×9 (12 khaali)": [
    "530078912",
    "602195348",
    "098342567",
    "859701423",
    "026853791",
    "713924850",
    "961537084",
    "287019635",
    "045286109",
  ],
};

export const SUDOKU_CODE = [
  "bool solve() {",
  "    for (int r = 0; r < N; r++)",
  "        for (int c = 0; c < N; c++)",
  "            if (grid[r][c] == 0) {                 // pehla khaali",
  "                for (int d = 1; d <= N; d++) {     // TRY",
  "                    if (!isSafe(r, c, d)) continue; // pruning",
  "                    grid[r][c] = d;                 // rakho",
  "                    if (solve()) return true;       // aage se true? ruk jao",
  "                    grid[r][c] = 0;                 // UNDO",
  "                }",
  "                return false;                       // dead end",
  "            }",
  "    return true;                                    // BASE: solved",
  "}",
];

export function sudokuSteps(rows: string[]): GridStep[] {
  const N = rows.length;
  const B = Math.round(Math.sqrt(N));
  const grid = rows.map((r) => r.split("").map(Number));
  const given = new Set<string>();
  grid.forEach((row, r) => row.forEach((v, c) => v && given.add(key(r, c))));
  const steps: GridStep[] = [];
  let tries = 0;
  let stop = false;
  const snap = (line: number, msg: string, extra: Record<string, string> = {}) => {
    if (steps.length > MAX_STEPS) {
      stop = true;
      return;
    }
    const cls: Record<string, string> = {};
    for (const k of given) cls[k] = "given";
    Object.assign(cls, extra);
    steps.push({ line, msg, cells: grid.map((r) => r.map((v) => (v ? String(v) : ""))), cls, panels: [{ title: "Tries", text: String(tries) }, { title: "Khaali bache", text: String(grid.flat().filter((v) => !v).length) }] });
  };
  const conflict = (r: number, c: number, d: number): [number, number, string] | null => {
    for (let i = 0; i < N; i++) {
      if (grid[r][i] === d) return [r, i, "row"];
      if (grid[i][c] === d) return [i, c, "column"];
      const br = B * Math.floor(r / B) + Math.floor(i / B);
      const bc = B * Math.floor(c / B) + (i % B);
      if (grid[br][bc] === d) return [br, bc, "box"];
    }
    return null;
  };
  const solve = (): boolean => {
    for (let r = 0; r < N; r++)
      for (let c = 0; c < N; c++)
        if (!grid[r][c]) {
          for (let d = 1; d <= N && !stop; d++) {
            tries++;
            const x = conflict(r, c, d);
            if (x) {
              snap(6, `(${r}, ${c}) mein ${d}? ${x[2]} mein pehle se ${d} hai. Skip.`, { [key(r, c)]: "try bad", [key(x[0], x[1])]: "attack" });
              continue;
            }
            grid[r][c] = d;
            snap(7, `(${r}, ${c}) = ${d} fit hai, rakho. Aage badho.`, { [key(r, c)]: "cur" });
            if (solve()) return true;
            if (stop) return false;
            grid[r][c] = 0;
            snap(9, `${d} se aage dead end aaya → (${r}, ${c}) mitao (undo), agla number.`, { [key(r, c)]: "undo" });
          }
          snap(11, `(${r}, ${c}) mein koi number fit nahi → false. Pichhla khaana badlo.`, { [key(r, c)]: "try bad" });
          return false;
        }
    snap(13, "Koi khaali nahi → SOLVED. true upar tak domino ki tarah jaata hai, sab ruk jaate hain.");
    return true;
  };
  snap(2, `${N}×${N} sudoku. Grey = diye hue numbers. Pehla khaali khaana dhoondo.`);
  const ok = solve();
  if (stop) steps.push({ ...steps[steps.length - 1], line: 0, msg: "Bahut steps, yahin roka." });
  else steps.push({ ...steps[steps.length - 1], line: 0, msg: ok ? `Solved ✅ ${tries} tries mein.` : "Is sudoku ka koi solution nahi." });
  return steps;
}

// ───────────── EP14 Word Search ─────────────
export const WORD_BOARD = ["ABCE", "SFCS", "ADEE"];
export const WORD_CODE = (bug: boolean) => [
  "bool dfs(g, w, int r, int c, int k) {",
  "    if (k == w.size()) return true;                     // FOUND",
  "    if (r<0 || c<0 || r>=R || c>=C || g[r][c] != w[k])",
  "        return false;                                   // OUT / NO MATCH",
  "    char ch = g[r][c];",
  bug ? "    // g[r][c] = '#';   ← BUG: mark gayab" : "    g[r][c] = '#';                                      // MARK",
  "    bool ok = dfs(r+1,c,k+1) || dfs(r-1,c,k+1)          // 4 directions",
  "           || dfs(r,c+1,k+1) || dfs(r,c-1,k+1);",
  bug ? "    // g[r][c] = ch;    ← BUG: unmark gayab" : "    g[r][c] = ch;                                       // UNMARK",
  "    return ok;",
  "}",
  "bool exist(g, w) {",
  "    for (r, c) if (dfs(g, w, r, c, 0)) return true;",
  "    return false;",
  "}",
];

export function wordSteps(board: string[], word: string, bug: boolean): GridStep[] {
  const g = board.map((r) => r.split(""));
  const R = g.length;
  const C = g[0].length;
  const steps: GridStep[] = [];
  const path: string[] = [];
  let stop = false;
  const snap = (line: number, msg: string, k: number, extra: Record<string, string> = {}) => {
    if (steps.length > MAX_STEPS) {
      stop = true;
      return;
    }
    const cls: Record<string, string> = {};
    path.forEach((p, i) => (cls[p] = i === path.length - 1 ? "path cur" : "path"));
    Object.assign(cls, extra);
    steps.push({
      line,
      msg,
      cells: g.map((r) => [...r]),
      cls,
      panels: [
        { title: "Word", chips: word.split("").map((t, i) => ({ t, cls: i < k ? "ok" : i === k ? "hi" : "dim" })) },
        { title: "Raasta", chips: path.map((p) => ({ t: `(${p})` })), empty: "khaali" },
      ],
    });
  };
  const dfs = (r: number, c: number, k: number): boolean => {
    if (stop) return false;
    if (k === word.length) {
      snap(2, `k == ${word.length} → poora "${word}" mil gaya!`, k);
      return true;
    }
    if (r < 0 || c < 0 || r >= R || c >= C) return false;
    if (g[r][c] !== word[k]) {
      snap(4, `(${r}, ${c}) = '${g[r][c]}', chahiye '${word[k]}'. Nahi → false.`, k, { [key(r, c)]: "bad" });
      return false;
    }
    const ch = g[r][c];
    path.push(key(r, c));
    if (!bug) g[r][c] = "#";
    const reused = bug && path.slice(0, -1).includes(key(r, c));
    snap(6, reused ? `(${r}, ${c}) = '${ch}' match… par ye khaana pehle hi use ho chuka hai! Mark nahi tha, code ko yaad nahi.` : `(${r}, ${c}) = '${ch}' = word[${k}] ✓ ${bug ? "" : "Mark karo (#), "}agla letter '${word[k + 1] ?? "–"}' 4 taraf dhoondo.`, k + 1, reused ? { [key(r, c)]: "path wrap" } : {});
    const ok = dfs(r + 1, c, k + 1) || dfs(r - 1, c, k + 1) || dfs(r, c + 1, k + 1) || dfs(r, c - 1, k + 1);
    if (!bug) g[r][c] = ch;
    if (!ok && !stop) {
      path.pop();
      snap(9, `(${r}, ${c}) se aage raasta nahi. ${bug ? "Wapas jao." : "Unmark karo (wapas '" + ch + "'), wapas jao."}`, k);
    }
    return ok;
  };
  snap(13, `"${word}" dhoondo. Har khaane se shuru karke try karo.`, 0);
  let found = false;
  outer: for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      if (dfs(r, c, 0)) {
        found = true;
        break outer;
      }
      if (stop) break outer;
    }
  if (stop) snap(0, "Bahut steps, yahin roka.", 0);
  else snap(found ? 13 : 14, found ? (bug && new Set(path).size < path.length ? `"${word}" mil gaya?! ❌ Galat: ek khaana do baar use hua. Mark + unmark chahiye.` : `"${word}" mil gaya ✅`) : `"${word}" nahi mila.`, found ? word.length : 0);
  return steps;
}
