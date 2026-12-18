# Dijkstra's Algorithm
*@confuse__coder · Graphs EP 06 · Reel: 2 stops = 30 min, 4 stops = 13 min*

The path with the smallest total weight (minutes, km, cost) in a weighted graph. Why BFS fails, Dijkstra's one rule, the min heap, and the reel's tuple bug.

---

## 1. Problem (home to college)
```
Ghar–Flyover 5    Ghar–Market 2     Market–Flyover 2
Flyover–College 25 (jam)            Market–Station 4
Station–Mall 3    Mall–College 4    Ghar–Chowk 6    Chowk–Mall 9
```
(Ghar = home.) There are 6 simple paths from Ghar to College: 13, 18, 19, 29, 30, 49 minutes. The fastest = **13**.

## 2. Why BFS fails
BFS (EP 02) **counts edges, not weight**. It gives `Ghar → Flyover → College`: 2 stops, but **30 min**.
BFS = the shortest path only when every edge has the same weight.

## 3. Dijkstra's rule
> Take the place with the smallest distance so far (not yet final) and make it **final**. Then update (relax) its neighbours.

Relax: `if dist[v] + w < dist[nxt]: dist[nxt] = dist[v] + w`

<!-- viz -->

## 4. Dry run
| Final | dist (Ghar, Market, Flyover, Chowk, Station, Mall, College) |
|---|---|
| Ghar 0 | 0, 2, 5, 6, ∞, ∞, ∞ |
| Market 2 | 0, 2, **4**, 6, 6, ∞, ∞  (flyover 5 → 4) |
| Flyover 4 | ..., College 29 |
| Chowk 6 / Station 6 | Mall 15 → **9** |
| Mall 9 | College 29 → **13** |
| College 13 | done |

The path (from parents): Ghar → Market → Station → Mall → College = **13 min**.

## 5. Code (Python)
```python
import heapq
def dijkstra(adj, src):
    dist = {src: 0}
    pq = [(0, src)]                  # (d, v): distance FIRST
    done = set()
    while pq:
        d, v = heapq.heappop(pq)
        if v in done: continue       # a stale entry
        done.add(v)                  # final
        for nxt, w in adj[v]:
            if d + w < dist.get(nxt, float('inf')):
                dist[nxt] = d + w
                heapq.heappush(pq, (d + w, nxt))
    return dist
```

## 6. The reel's bug: the tuple the wrong way round
I wrote `heappush(pq, (nxt, d + w))`. Python compares tuples by their **first element**, so the heap sorted by **name (A→Z)**.
After Ghar came Chowk, then Flyover put College at 30, and "College" comes before Flyover/Market alphabetically, so College was **finalised at 30** before Market (2) was processed. Answer 30, wrong exactly like BFS.
Fix: `(d + w, nxt)`. In C++, `priority_queue<pair<int,string>, vector<...>, greater<>>`, with the int first.

## 7. The condition: no negative edges
After a node is final, no cheaper path should arrive. With negative weights that guarantee breaks → use **Bellman-Ford**.

## 8. Complexity
With a binary heap **O((V + E) log V)**, usually written **O(E log V)**. Space O(V + E).

## 9. Where it's used
The fastest route in maps / cab ETAs, network routing (OSPF). Real systems run faster versions of it (A*, contraction hierarchies), but the idea is this.

## Practice
- LeetCode 743 Network Delay Time
- 1514 Path with Maximum Probability
- 1631 Path With Minimum Effort
- 787 Cheapest Flights Within K Stops (twist: K stops)

**Project:** Auto Route Finder (write only `dijkstra()`, BFS vs Dijkstra side by side, close a road).
