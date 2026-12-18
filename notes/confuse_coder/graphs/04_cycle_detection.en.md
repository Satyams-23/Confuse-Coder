# Cycle Detection (Directed Graph)
*@confuse__coder · Graphs EP 04*

---

## 1. The hook's fact
One Excel sheet = **1,048,576 rows × 16,384 columns** = 17,179,869,184 cells ≈ **17.2 billion** (Microsoft: "Excel specifications and limits").
Wherever formulas form a loop, the spreadsheet tells you: Excel "Circular Reference", Google Sheets `#REF!` "Circular dependency detected".
(The reel doesn't claim what their internal algorithm is. The idea is the same: a cycle in a directed graph.)

## 2. Problem (the reel's GST bill)
| Cell | Formula | Value |
|---|---|---|
| Items | 240 + 120 + 140 | |
| Subtotal (B6) | `=SUM(B2:B4)` | 500 |
| GST (B7) | `=B6*18%` | 90 |
| Total (B8) | `=B6+B7` | 590 |

Arrow = "I need this cell":
```
        Total
       ↙     ↘
 Subtotal ←── GST
     ↓
   Items
```
The sheet made the bill (590). **My code said: CYCLE FOUND!** Wrong.

## 3. The bug: just one visited list
```python
seen = set()
def has_cycle(node):
    if node in seen:
        return True          # "cycle!"
    seen.add(node)
    for nxt in needs[node]:
        if has_cycle(nxt):
            return True
    return False
```
Total → Subtotal (visited) → Items. Back. Total → GST → **found Subtotal again** → "cycle!".
But this is a **diamond**: two different paths meeting at the same cell. Not a loop.

## 4. The thread (the current path)
- Move forward → the thread unwinds. Come back → wind the thread up.
- Ahead you find **your own open thread** → you're going round in a circle = **cycle**.
- You find a place you visited before but whose thread is **already wound up** → an old path, not a cycle.

The 3-colour name (say this in the interview):
| Colour | Meaning | Thread |
|---|---|---|
| White | not visited yet | — |
| Gray | on the current path (recursion stack) | open |
| Black | fully done | wound up |
Reaching gray = cycle. Reaching black = fine.

## 5. The fix
**The one-line fix** (reel): `path.remove(node)` on the way back. Now `path` is only the current path. The answer is right, but on a big graph one node may be checked again and again.

**The full fix** (O(V + E)): a `path` + `done` set.
```python
def find_cycle(needs):
    path, done = set(), set()
    def dfs(node):
        if node in path: return True     # gray: your own open thread
        if node in done: return False    # black: an old path
        path.add(node)
        for nxt in needs[node]:
            if dfs(nxt): return True
        path.remove(node)                # wind the thread up
        done.add(node)
        return False
    return any(dfs(n) for n in needs)    # from every node (the graph may be disconnected)
```
**C++**
```cpp
// 0 = white, 1 = gray (on the path), 2 = black (done)
bool dfs(int u, vector<vector<int>>& adj, vector<int>& color) {
    color[u] = 1;
    for (int v : adj[u]) {
        if (color[v] == 1) return true;              // cycle
        if (color[v] == 0 && dfs(v, adj, color)) return true;
    }
    color[u] = 2;                                    // wind the thread up
    return false;
}
bool hasCycle(vector<vector<int>>& adj) {
    vector<int> color(adj.size(), 0);
    for (int u = 0; u < (int)adj.size(); u++)
        if (color[u] == 0 && dfs(u, adj, color)) return true;
    return false;
}
```

## 6. A real cycle
Subtotal's formula: `=Total − GST`. Now Total needs Subtotal, and Subtotal needs Total.
Total → Subtotal → **Total** (found the open thread) = cycle ✅. Google Sheets: `#REF!` Circular dependency detected.

## 7. Undirected vs Directed
- **Undirected:** visited + "don't count going back where you came from (the parent)" is enough. A visited node that isn't the parent → cycle.
- **Directed:** visited is **not** enough (the diamond gives a false alarm). You need the current path (gray).

## 8. Where it's used
- A loop in course prerequisites (DSA → OS → DBMS → DSA = you never graduate): LeetCode 207.
- Spreadsheet circular references, build tools / package dependencies, deadlocks in programs.

## 9. Complexity
Time **O(V + E)** (with path + done, each node turns black once). Space O(V).

<!-- viz -->

## 10. Dry run (fixed, GST bill)
```
dfs(Total)  path={Total}
  dfs(Subtotal)  path={Total, Subtotal}
    dfs(Items)  path={Total, Subtotal, Items} → back, done={Items}
  back, done={Items, Subtotal}
  dfs(GST)  path={Total, GST}
    dfs(Subtotal) → in done → an old path, no cycle
  back, done={.., GST}
back → no cycle ✅
```

---

## Practice (LeetCode)
- **207** Course Schedule
- **802** Find Eventual Safe States (black = safe)
- **210** Course Schedule II (you need the order too → topo sort)
- **684** Redundant Connection (undirected cycle)

## Project: Formula Sheet
[Formula Sheet](https://www.confuse-coder.site/projects/14_formula_sheet) · Python (a full mini spreadsheet) + C++ (the graph) · you write only `find_cycle()` · it prints the loop's whole path, like `B6 → B8 → B6`.

## Pinned quiz
A→B, A→C, B→D, C→D, D→E. Will the reel's buggy code (only visited) say CYCLE here or not? What's the right answer? (Answer in the next reel.)
