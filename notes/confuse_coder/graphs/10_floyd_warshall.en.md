# Floyd-Warshall Algorithm (All-Pairs Shortest Path)
*@confuse__coder · Graphs EP 10 · Reel: Delhi to Mumbai 1,475 km, but no route from Delhi to Ahmedabad*

The shortest distance from every city to every city, in one chart. Three loops, one rule, and the order of the loops is the whole algorithm.

---

## 1. Problem (the NH 48 wall chart)
A transport company's trucks run only on NH 48. They want one chart: from every city to every city, how many km.
```
Delhi – Jaipur      280
Jaipur – Ajmer      135
Ajmer – Udaipur     270
Udaipur – Ahmedabad 260
Ahmedabad – Mumbai  530
```
Roads run both ways. 6 cities = 36 cells. The code numbers the cities **alphabetically**: Ahmedabad 0, Ajmer 1, Delhi 2, Jaipur 3, Mumbai 4, Udaipur 5.

A separate Dijkstra from every city would also work. Floyd-Warshall does the same job in 4 lines, and isn't afraid of a negative road either.

## 2. The idea: every city gets a turn as the middle stop
At the start the chart holds only the direct roads. Everything else is infinity.

Then each city `k` gets a turn. One question: **is going through k shorter?**
```
d[i][k] + d[k][j] < d[i][j]  →  d[i][j] = d[i][k] + d[k][j]
```
`k` = the middle city. On its turn, every pair (i, j) is checked.

## 3. Code
```python
INF = float("inf")

def floyd_warshall(n, edges):
    d = [[0 if i == j else INF for j in range(n)]
         for i in range(n)]
    for u, v, w in edges:
        d[u][v] = min(d[u][v], w)
    for k in range(n):          # the middle city: OUTERMOST
        for i in range(n):
            for j in range(n):
                if d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
    return d
```
```cpp
for (int k = 0; k < n; k++)
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (d[i][k] < INF && d[k][j] < INF
                && d[i][k] + d[k][j] < d[i][j])
                d[i][j] = d[i][k] + d[k][j];
```

<!-- viz -->

## 4. Dry run (k in alphabetical order)
| Middle city (k) | New cells |
|---|---|
| Ahmedabad | Udaipur – Mumbai = 260 + 530 = 790 |
| Ajmer | Jaipur – Udaipur = 135 + 270 = 405 |
| Delhi | nothing |
| Jaipur | Delhi – Ajmer = 415, Delhi – Udaipur = 280 + 405 = 685 |
| Mumbai | nothing |
| Udaipur | Delhi – Ahmedabad = 945, Delhi – Mumbai = 685 + 790 = 1,475, and the rest |

Notice: on Jaipur's turn the 405 cell was used, which was filled on **Ajmer's turn**. Every turn builds on the work of the earlier turns.

The final Delhi row: Jaipur 280, Ajmer 415, Udaipur 685, Ahmedabad 945, Mumbai 1,475.

## 5. The reel's bug: the order of the loops
My code: the same three loops, the same rule, just a different order. `k` innermost.
```python
for i in range(n):
    for j in range(n):
        for k in range(n):      # wrong: k inside
            ...
```
Meaning: first pick a pair, then look for a middle city for it. The chart was filled row by row.
- Ahmedabad's row was filled first, while the rest of the chart was empty.
- Ahmedabad to Delhi? Its neighbours are Udaipur and Mumbai, and neither knows about Delhi yet. It wrote: **no route**.
- That cell was never opened again.
- Delhi to Mumbai came later. By then Ajmer's row was ready: 415 + 1,060 = **1,475**, correct.

That's why one chart shows a route to Mumbai but not to Ahmedabad, which lies in between. On this graph only Delhi ↔ Ahmedabad is wrong; the other 34 cells are right. The mistake looks small, which is what makes it hard to catch.

**Fix:** move `for k` to the top.

## 6. Why k outside is right
When the turns of cities 0 to k are done, the chart holds, for every pair (i, j), the shortest path that uses only cities 0..k in between.

The next turn (k + 1) only has to ask one question: is going through k + 1 better? Both halves (i → k+1, k+1 → j) are already right. After the last turn every city has been a middle stop, so the whole chart is right.

With `k` inside, that guarantee breaks: a pair is decided before its halves have even been filled.

## 7. Negative roads and loops
- A negative edge (EP 09's cashback) is fine, as long as there's no negative cycle.
- After the run, if some city's **distance to itself is negative** (`d[i][i] < 0`), that city is in a negative loop: a money-printing machine.

## 8. Complexity and when to use it
- Time **O(V³)**, space O(V²). 6 cities = 216 checks. 750 cities = 750³ ≈ 422 million checks, a few seconds in C++.
- Small/dense graphs (V up to ~400-500) when you need every pair: Floyd-Warshall.
- One source on a big sparse graph: Dijkstra (Bellman-Ford if there's a negative edge).

| Algorithm | What it gives | Time |
|---|---|---|
| Dijkstra | one source, non-negative | O(E log V) |
| Bellman-Ford | one source, negative OK | O(V·E) |
| Floyd-Warshall | every pair, negative OK | O(V³) |

## 9. History
- Robert Floyd, "Algorithm 97: Shortest Path", Communications of the ACM, 1962.
- Stephen Warshall, "A Theorem on Boolean Matrices", Journal of the ACM, 1962: the same trick, just for yes/no (is there a path or not). That's called the transitive closure.

## 10. Practice
- [LeetCode 1334: Find the City With the Smallest Number of Neighbors at a Threshold Distance](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/)
- [LeetCode 1462: Course Schedule IV](https://leetcode.com/problems/course-schedule-iv/) (Warshall, yes/no)
- [LeetCode 2976: Minimum Cost to Convert String I](https://leetcode.com/problems/minimum-cost-to-convert-string-i/)
- [CSES 1672: Shortest Routes II](https://cses.fi/problemset/task/1672)

## 11. Project
[Truck Distance Chart](https://www.confuse-coder.site/projects/24_truck_distance_chart): give it roads, print the whole wall chart, show the route between any two cities, the wrong-order chart side by side, and catch a cashback loop. You write only `floyd_warshall()`.
