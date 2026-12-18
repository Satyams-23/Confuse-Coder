# DFS + Number of Islands
*@confuse__coder · Graphs EP 03*

---

## 1. The hook's fact
Even official sources give different counts for Indonesia's islands:
- **16,056**: names verified with the UN (2017)
- **17,024**: named islands (BIG, Indonesia's geospatial agency)
- **17,380**: officially registered (BIG, 2024)
- **17,508**: an old figure (from a 1996 law)

(These come from surveys / mapping, not DFS. The reel's point: counting is hard, and even a tiny bug makes you count wrong.)

## 2. Problem (the reel's map)
```
1 1 0 0 0 0 0 1 1        A A . . . . . B B
1 0 0 1 1 0 0 0 1        A . . C C . . . B
0 0 0 1 0 0 0 0 0   →    . . . C . . . . .
0 0 0 0 0 0 1 0 0        . . . . . . D . .
1 0 0 0 0 1 1 0 0        E . . . . D D . .
1 1 0 0 0 0 0 0 1        E E . . . . . . F
```
`1` = land, `0` = water. Joined up / down / left / right = one island. **The right answer is 6.** My code: **3**.

## 3. Mistake #1: every land cell = an island?
There are 16 land cells. Doing count++ on every `1` gives **16**, wrong.
Fix: when you find land, **explore the whole island in one go**, and mark the cells you explored.

## 4. DFS = an explorer
1. Pick a path and keep going while there's land (**depth first**).
2. Water or the map's edge → **come back** (recursion returns) and try another direction.
3. Plant a **flag** on every cell (visited), never to come back.
4. The explorer stops → one island done → `count += 1`.
5. Find the next land cell **without a flag** → a new island.

| | BFS (EP 02) | DFS (EP 03) |
|---|---|---|
| How it spreads | a ripple: near to far, level by level | one path: all the way, then back |
| Tool | a queue | recursion (call stack) / your own stack |
| When | shortest path (unweighted) | connected parts, islands, flood fill, cycles, whether a path exists |

Both work for counting islands; DFS is the shortest to write.

## 5. Code
**Python**
```python
def dfs(g, r, c):
    if r < 0 or c < 0 or r >= len(g) or c >= len(g[0]) or g[r][c] != '1':
        return
    g[r][c] = '#'          # flag (visited)
    dfs(g, r + 1, c)       # down
    dfs(g, r - 1, c)       # up
    dfs(g, r, c + 1)       # right
    dfs(g, r, c - 1)       # left

def num_islands(g):
    count = 0
    for r in range(len(g)):
        for c in range(len(g[0])):
            if g[r][c] == '1':
                count += 1
                dfs(g, r, c)
    return count
```
**C++**
```cpp
void dfs(vector<vector<char>>& g, int r, int c) {
    if (r < 0 || c < 0 || r >= (int)g.size() || c >= (int)g[0].size() || g[r][c] != '1') return;
    g[r][c] = '#';
    dfs(g, r + 1, c); dfs(g, r - 1, c); dfs(g, r, c + 1); dfs(g, r, c - 1);
}
int numIslands(vector<vector<char>>& g) {
    int count = 0;
    for (int r = 0; r < (int)g.size(); r++)
        for (int c = 0; c < (int)g[0].size(); c++)
            if (g[r][c] == '1') { count++; dfs(g, r, c); }
    return count;
}
```

## 6. The reel's bug: Python's -1 trap (the donut)
My check was: `if r >= R or c >= C or g[r][c] != '1': return` → **`r < 0` and `c < 0` were missing**.
- Going up from row 0 → `r = -1`. In Python `g[-1]` = **the last row**, no error.
- So the top edge joined the bottom and the left joined the right → the map became a **donut (torus)**.
- The islands in all four corners (A, B, E, F) merged into one → **3 instead of 6**.
- Forget only `r < 0` and you get **4** (A+E, B+F). Forget only `c < 0` and you also get **4** (A+B, E+F).
- With a `-1` index in C++ / Java: Java throws `ArrayIndexOutOfBoundsException`, C++ has undefined behaviour (a crash or garbage). Python quietly gives a wrong answer, which makes this the most dangerous bug.

**Fix:** bounds first, then the value: `r < 0 or c < 0 or r >= R or c >= C or g[r][c] != '1'`.

## 7. Grid = Graph
- Every cell = a **node**, its up/down/left/right neighbour = an **edge**.
- Islands = the graph's **connected components**. Number of Islands = counting connected components.

## 8. Complexity
- Time **O(R × C)**: each cell is painted at most once (+ 4 checks from each cell).
- Space **O(R × C)** worst-case recursion depth (if the whole map is one island). Python's default recursion limit is 1000; on a big map use `sys.setrecursionlimit` or an iterative DFS (your own stack) / BFS.

<!-- viz -->

## 9. Dry run (island A, order: down, up, right, left)
```
dfs(0,0) flag
 ├ down dfs(1,0) flag
 │   ├ down (2,0) water → back
 │   ├ up (0,0) has a flag → back
 │   ├ right (1,1) water → back
 │   └ left (1,-1) outside → back
 ├ up (-1,0) outside → back          ← this is the check that was missing!
 ├ right dfs(0,1) flag
 │   └ ... all water / outside / flagged → back
 └ left (0,-1) outside → back
Island A = 3 cells, count = 1
```

---

## Practice (LeetCode)
- **200** Number of Islands (the reel's problem)
- **695** Max Area of Island (return the size from dfs)
- **463** Island Perimeter
- **1254** Number of Closed Islands (don't count islands touching the edge)
- **733** Flood Fill (the paint bucket tool = DFS)

## Project: Island Counter
[Island Counter](https://www.confuse-coder.site/projects/13_island_counter) · Python + C++ · you write only `dfs()` · 9 tests (2 tests catch the donut bug) · bonus: count the islands in your own satellite photo (`--image`).

## Pinned quiz
On this same map, forget only `r < 0` (the `c < 0` check is there). How many islands will the code report? (Answer in the next reel.)
