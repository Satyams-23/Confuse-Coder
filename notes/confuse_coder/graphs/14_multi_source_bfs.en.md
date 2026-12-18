# Multi-source BFS (Rotting Oranges)
*@confuse__coder · Graphs EP 14 · Reel: the code said the crate would rot in 7 days, it rotted in 4*

---

## 1. Idea in one line
When something spreads from many places at once, put all the starting points in the queue together and run a single BFS.

## 2. Problem
They say one rotten mango rots the whole crate. Every day, each rotten mango rots the fresh mangoes **in front of, behind, above and below** it (not diagonally).

The question: **how many days until the whole crate rots?** If some mango can never rot, the answer is `-1`. This is the interview question LeetCode 994, Rotting Oranges. We're using mangoes.

The reel's crate (`R` = rotten, `f` = fresh, the code counts rows/cols from 0):
```text
R f f f f f
f f f f f f
f f f f f f
f f f f f R
```
4 rows, 6 columns, 24 mangoes. Two are rotten: the top-left corner `(0,0)` and the bottom-right corner `(3,5)`. The right answer is **4 days**.

## 3. The simple way (brute force)
Every day, look at the whole crate: which fresh mangoes are next to a rotten one? Rot them. If nothing new rots, stop.

Scanning the whole grid every day = O(days · R · C). Think of a cold store, 1000 rows × 1000 columns = **1 million mangoes**, with the rotten one in a corner. It takes 1,998 days to spread:
**1,998 × 1,000,000 ≈ 2 billion steps.** (In CSES 1194 Monsters the grid is just as big: n, m ≤ 1000.)

## 4. Multi-source BFS
Remember BFS (EP 02)? Put things in a queue and spread out one layer at a time. Here **each layer = one day**.

The only difference is at the start:
1. Go over the whole crate once. Put **all** the rotten mangoes in the queue `(r, c, day=0)`. Count the fresh ones.
2. BFS: take one out, mark each fresh neighbour rotten right away, and add it to the queue with `day + 1`.
3. Any fresh left? `-1`. Otherwise the largest day = the answer.

Why does it work? The queue first holds all the day-0 mangoes, then all the day-1 ones, then day-2. The wave from **the nearest** rotten mango reaches each mango first, in a single BFS.

<!-- viz -->

## 5. Dry run
Both corners go into the queue together. How many new mangoes rot each day:

| Day | Newly rotten | Which |
|---|---|---|
| 1 | 4 | 2 neighbours of each corner |
| 2 | 6 | the waves move inward |
| 3 | 8 | near the middle |
| 4 | 4 | the last 4, the waves meet in the middle |

4 + 6 + 8 + 4 = 22 = all the fresh mangoes. The answer is **4 days**.

## 6. Code
```python
from collections import deque

def rot_days(crate):
    g = [list(row) for row in crate]
    R, C = len(g), len(g[0])
    q, fresh = deque(), 0
    for r in range(R):
        for c in range(C):
            if g[r][c] == "R":
                q.append((r, c, 0))      # all at once
            elif g[r][c] == "f":
                fresh += 1
    days = 0
    while q:
        r, c, d = q.popleft()
        days = max(days, d)
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == "f":
                g[nr][nc] = "R"
                fresh -= 1
                q.append((nr, nc, d + 1))
    return -1 if fresh else days

print(rot_days(["Rfffff", "ffffff", "ffffff", "fffffR"]))  # 4
```

```cpp
int rotDays(vector<string> g) {
    int R = g.size(), C = g[0].size(), fresh = 0, days = 0;
    deque<tuple<int, int, int>> q;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            if (g[r][c] == 'R') q.push_back({r, c, 0});
            else if (g[r][c] == 'f') fresh++;
        }
    int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
    while (!q.empty()) {
        auto [r, c, d] = q.front(); q.pop_front();
        days = max(days, d);
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
            if (g[nr][nc] != 'f') continue;
            g[nr][nc] = 'R'; fresh--;
            q.push_back({nr, nc, d + 1});
        }
    }
    return fresh ? -1 : days;
}
```

## 7. The reel's bug: BFS as soon as the first rotten mango is found
My code went over the crate and, as soon as it found the **first** rotten mango, ran the whole BFS from there:
```python
for r in range(R):
    for c in range(C):
        if g[r][c] == "R":
            q = deque([(r, c, 0)])   # just this one!
            days = max(days, bfs(q, g))
```
The top mango rotted the whole crate on its own. When the bottom one's turn came, there was nothing left to rot. The farthest mango, `(3,4)`, is 7 steps from the top corner. The code said **7 days**.

But in the real crate the bottom mango is rotting from day one too, at the same time. The fix is one line: put **all** the rotten mangoes in the queue before running BFS, then run one BFS.

No crash; the answer just comes out quietly too big. The more rotten mangoes there are, far apart, the more wrong it gets.

## 8. Edge cases
- **A mango surrounded by empty cells:** it never rots. If the fresh count is left over, `-1`.
- **No fresh mango from the start:** the answer is `0`.
- **Fresh mangoes but no rotten one:** the queue is empty, fresh is left over, `-1`.
- Mark a neighbour as soon as you add it to the queue, not when you take it out. Otherwise one mango can enter the queue twice.

## 9. Complexity
- Time: **O(R · C)**. Each mango enters the queue once, and each mango's 4 neighbours are checked.
- Space: O(R · C) for the queue.

On 1000 × 1000, **1 million** mangoes, each once, instead of 2 billion steps.

## 10. Where it's used
- **The nearest fire station / hospital:** all the stations in the queue together, one BFS gives every house its nearest station.
- **01 Matrix, Walls and Gates:** how far each cell is from its nearest target.
- **Fire, floods, virus spread:** when and where something spreading from many places at once will arrive.
- Games: all the enemies (monsters) moving together; where is the player safe (CSES Monsters).

## 11. Practice
- [LeetCode 994: Rotting Oranges](https://leetcode.com/problems/rotting-oranges/)
- [LeetCode 542: 01 Matrix](https://leetcode.com/problems/01-matrix/)
- [LeetCode 1162: As Far from Land as Possible](https://leetcode.com/problems/as-far-from-land-as-possible/)
- [LeetCode 286: Walls and Gates](https://leetcode.com/problems/walls-and-gates/)
- [CSES 1194: Monsters](https://cses.fi/problemset/task/1194)

## 12. Project
[Mandi Peti Timer](https://www.confuse-coder.site/projects/31_mandi_peti_timer): give it the crate's grid, see the crate day by day, and find how many days until it rots. You write only `rot_days()`.
