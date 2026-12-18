# Bridges in a Graph (Tarjan's Algorithm)
*@confuse__coder · Graphs EP 12 · Reel: the code said no road was critical, the next day the bridge broke*

A bridge is an edge that, if removed, splits the graph into two pieces. One DFS with disc and low numbers finds every bridge, in O(V + E).

---

## 1. Problem (before the flood)
The rains are coming. The municipality wants to know: **which single road, if it breaks, cuts some area off from the city?**

In a graph such a road (edge) is called a **bridge**. On LeetCode it's called *Critical Connections in a Network*.

The reel's city (the code numbers areas **alphabetically**):
```
Bazaar–Hospital, Hospital–Station, Station–Bazaar   (this side of the river)
Station–College                                      (the river bridge)
College–Mandir, Mandir–School, School–College       (the other side of the river)
Mandir–Ghat                                          (the road to the ghat)
```

## 2. The simple way (brute force)
Remove one road, run BFS, can everyone be reached? Then the next road.

A full BFS for every road = O(E · (V + E)). At LeetCode 1192's limits (100,000 areas, 100,000 roads):
**100,000 × 200,000 = 20 billion steps.** A sure time limit.

## 3. The idea: token and low
Run a DFS and write two numbers on every area:
- **disc (token):** the order in which DFS reached it. 1, 2, 3, ...
- **low:** the oldest token you can get back to by **some other path**.

**Rule:** in the DFS you went from `u` to `v`. If `low[v] > disc[u]`, the people below `v` can't reach `u` by any other path. So `u–v` is a **bridge**.

<!-- viz -->

## 4. Dry run (DFS from Bazaar)
| Area | Token (disc) | low | Why |
|---|---|---|---|
| Bazaar | 1 | 1 | start |
| Hospital | 2 | 1 | to Bazaar through Station |
| Station | 3 | 1 | the Station–Bazaar road, Bazaar = 1 |
| College | 4 | 4 | no other path back |
| Mandir | 5 | 4 | to College through School |
| School | 6 | 4 | the School–College road |
| Ghat | 7 | 7 | connected only to Mandir |

- Station → College: College's low is 4, Station's token is 3. **4 > 3 → bridge** (the river bridge).
- Mandir → Ghat: Ghat's low is 7, Mandir's token is 5. **7 > 5 → bridge.**
- The other roads are in some loop, so they're safe.

Check: remove only the river bridge and College, Mandir, School, Ghat are cut off. Remove only the ghat road and Ghat is. Removing any of the other 6 roads cuts nobody off.

## 5. Code
```python
def find_bridges(adj, n):
    disc, low = [0] * n, [0] * n
    timer, bridges = [1], []

    def dfs(u, parent):
        disc[u] = low[u] = timer[0]
        timer[0] += 1
        for v in adj[u]:
            if v == parent:
                continue                 # don't count where you came from
            if disc[v] == 0:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:
                    bridges.append((u, v))
            else:
                low[u] = min(low[u], disc[v])   # another path

    for s in range(n):                   # every separate part
        if disc[s] == 0:
            dfs(s, -1)
    return bridges
```
Output on the reel's city (by name):
```
Station – College, Mandir – Ghat
```

## 6. The reel's bug: no parent skip at all
My code didn't have the `if v == parent: continue` line.

It reached College and looked at the neighbours. Station had already been found, token 3. The code thought "found a way back" and set College's low to 3. **But that way was the very bridge it had just come over.** It counted that same bridge as another path.

Now `3 > 3`? No. So the bridge is "safe". The same happens with Ghat. On every tree edge the child's low drops to the parent's token, so this code says **0 bridges on every graph**. No crash, just quietly wrong.

## 7. Two roads between the same two areas
If there are **two bridges** between Station and College, neither is a bridge. But the `v == parent` skip also skips the second bridge, and the code wrongly calls it a bridge.

Fix: instead of the parent **area**, skip the **road (edge id)** you came by:
```python
for v, rid in adj[u]:         # adj holds (neighbour, road_id)
    if rid == came_by:
        continue
```

## 8. Bonus: articulation points
What if not a road but **an area itself is closed** (like Station)? Such an area is called an articulation point (cut vertex).
- Rule: `low[v] >= disc[u]` (for bridges it was `>`).
- A separate rule for the DFS root: it has 2 or more DFS children.

## 9. Complexity
- Time: **O(V + E)**. Each area once, each road once (from both sides).
- Space: O(V) disc, low + the recursion stack.

**200,000** steps instead of 20 billion. On a very long graph, raise Python's recursion limit (`sys.setrecursionlimit`) or write a DFS with your own stack.

This low-link method is Robert Tarjan's (source: R. E. Tarjan, "A note on finding the bridges of a graph", Information Processing Letters, 1974).

## 10. Where it's used
- Networks: which single cable, if cut, takes half the office offline. Add a second (backup) cable there.
- Road / rail networks: which bridge or track is a single point of failure.
- Power grids, pipelines: is a whole area hanging on one line?

## 11. Practice
- [LeetCode 1192: Critical Connections in a Network](https://leetcode.com/problems/critical-connections-in-a-network/)
- [LeetCode 1568: Minimum Number of Days to Disconnect Island](https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/)
- [CSES 2076: Necessary Roads](https://cses.fi/problemset/task/2076)
- [CSES 2077: Necessary Cities](https://cses.fi/problemset/task/2077)

## 12. Project
[Flood Road Checker](https://www.confuse-coder.site/projects/28_flood_road_checker): give it a city map, find every critical road, and for each one say who gets cut off if it breaks. You write only `find_bridges()`.
