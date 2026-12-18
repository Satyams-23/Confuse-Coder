# Word Search
*@confuse__coder · Recursion EP 14 · Reel: Is 'ABCB' in the grid? My code: yes. The truth: no*

---

## 1. What is the problem?
There's a grid of letters. Find a word. The word's letters must be connected **up / down / left / right**, and **each cell can be used only once**.
```
A B C E
S F C S
A D E E
```
- `ABCCED` → **yes**
- `SEE` → **yes**
- `ABCB` → **no** (there's only **one** B in the whole grid, so how could B appear twice?)

---

## 2. The trick: backtracking on a grid
1. Find the first letter (A). Every such cell is a starting point.
2. From there, look **in all four directions**: up, down, left, right.
3. Found the next letter? Step onto that cell.
4. Not found (or outside the grid)? **Come back** and try another path.

It's the same backtracking we did in N-Queens / Sudoku. Only now we're walking on a grid.

---

## 3. The code: three things
```cpp
bool dfs(vector<vector<char>>& g, string& w, int r, int c, int k) {
    if (k == w.size()) return true;                                   // FOUND
    if (r < 0 || c < 0 || r >= g.size() || c >= g[0].size() || g[r][c] != w[k])
        return false;                                                  // OUT / NO MATCH
    char ch = g[r][c];
    g[r][c] = '#';                                                     // fix line 1: MARK
    bool ok = dfs(g, w, r+1, c, k+1) || dfs(g, w, r-1, c, k+1)        // 4 DIRECTIONS
           || dfs(g, w, r, c+1, k+1) || dfs(g, w, r, c-1, k+1);
    g[r][c] = ch;                                                      // fix line 2: UNMARK
    return ok;
}

bool exist(vector<vector<char>>& g, string w) {
    for (int r = 0; r < g.size(); r++)
        for (int c = 0; c < g[0].size(); c++)
            if (dfs(g, w, r, c, 0)) return true;
    return false;
}
```

**Python**
```python
def dfs(g, w, r, c, k):
    if k == len(w): return True
    if r < 0 or c < 0 or r >= len(g) or c >= len(g[0]) or g[r][c] != w[k]: return False
    ch, g[r][c] = g[r][c], '#'
    ok = dfs(g, w, r+1, c, k+1) or dfs(g, w, r-1, c, k+1) or dfs(g, w, r, c+1, k+1) or dfs(g, w, r, c-1, k+1)
    g[r][c] = ch
    return ok
```

---

<!-- viz -->

## 4. Those two lines (the reel's bug)
Without marking, the code says `ABCB` was **found**:
```
A(0,0) -> B(0,1) -> C(0,2) -> B(0,1)   <- the same B again!
```
The code didn't remember that it had already been on the B.

**Line 1 (mark):** when you step on a cell, `g[r][c] = '#'`. Now no letter matches `#` → you can't come back to it.
**Line 2 (unmark):** on the way back, `g[r][c] = ch`. Otherwise **another path** (another starting point / another direction) can't use that cell at all, and the grid is ruined too.

A separate `visited[][]` array works as well. The `#` trick just saves extra memory.

---

## 5. Complexity
- Time: O(R × C × 4^L) worst case (start from every cell, 4 paths per step, L = word length). Because of marking it's really 3^L (you don't go back where you came from).
- Space: O(L) recursion depth.

---

## 6. Common mistakes
1. No marking → the same cell twice (the reel's bug; `ABCB` comes back true).
2. Marked but forgot to unmark → even a correct path from another starting point gets blocked.
3. Do the bounds check **before the letter check**, otherwise index out of range.
4. Returning `true` early skipped the unmark (restore the grid before an early return, like keeping it in the `ok` variable above).

---

## 7. Recursion season: revision sheet (EP 01–14)
| EP | Topic | Remember |
|---|---|---|
| 01 | Recursion | A big job = the same job, a bit smaller, again and again |
| 02 | Base case | The recursive call heads to the goal; the base case says the goal is reached |
| 03 | Call stack | Work written below the call = on the way back, in reverse order |
| 04 | Stack overflow | The base case must be reachable for every input |
| 05 | Recursion tree | The real villain isn't recursion; it's doing the same work again |
| 06 | Memoization | Give a little memory, save a lot of time |
| 07 | Tabulation | Asking from the top = memo, building from the bottom = tabulation |
| 08 | Take / skip | Take it: add it and move on; skip it: remove it and move on |
| 09 | Permutations | Subsets = 2ⁿ (no order), permutations = n! (order matters) |
| 10 | N-Queens | Choose → explore → unchoose; if it's unsafe, don't explore at all |
| 11 | Sudoku | All answers → print and continue. One answer → return as soon as true comes |
| 12 | Merge sort | Splitting is free; the real work is in merging. log n levels × n = n log n |
| 13 | Combination sum | The same coin again, but the loop starts at start; don't turn back |
| 14 | Word search | Mark the cell when you step on it, unmark it when you go back |

**One template for recursion:** base case → choose → explore (recursion) → un-choose.

---

## 8. Practice questions
1. **LeetCode 79** – Word Search (this reel)
2. **LeetCode 200** – Number of Islands (the same grid DFS, the first graphs question)
3. **LeetCode 733** – Flood Fill
4. **LeetCode 212** – Word Search II (many words → Trie)
5. **LeetCode 695** – Max Area of Island

**Quiz (pinned comment):** is "SEE" in this grid or not? (Answer in the next reel: **yes** → S(1,3) → E(2,3) → E(2,2))

---

## 9. Project: Newspaper Word Puzzle Solver
A letter grid + a word list. Print each word's path highlighted on the grid. You write only `dfs()` (~15 lines). Python + C++, starter + solution + tests.
→ [Newspaper Word Puzzle Solver](https://www.confuse-coder.site/projects/04_word_puzzle_solver)

**Next season: Graphs.** And this Word Search was really a graph **DFS**: every cell a node, its four neighbours its edges.
