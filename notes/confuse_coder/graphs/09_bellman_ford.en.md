# Bellman-Ford Algorithm (Negative Edges)
*@confuse__coder · Graphs EP 09 · Reel: Dijkstra said ₹5,500, the real cheapest is ₹4,500*

When an edge has a negative weight (like a ticket with cashback), Dijkstra goes wrong. Bellman-Ford checks every edge V − 1 times, and catches negative loops too.

---

## 1. Problem (Delhi to Goa, one-way tickets)
Every ticket is one way. On one train the cashback is more than the ticket price, so that ticket became **negative**:
```
Delhi → Jaipur      1,000  (bus)
Delhi → Mumbai      4,000  (flight)
Jaipur → Ahmedabad  3,200  (flight)
Ahmedabad → Mumbai  −1,200 (train 800, cashback 2,000)
Mumbai → Goa        1,500  (bus)
```
There are only two paths:
- Delhi → Mumbai → Goa = **₹5,500** (2 tickets)
- Delhi → Jaipur → Ahmedabad → Mumbai → Goa = 1,000 + 3,200 − 1,200 + 1,500 = **₹4,500** (4 tickets)

## 2. Why Dijkstra fails here
Dijkstra's rule: whichever city has been reached for the least so far, make it **final** and never touch it again. That's only right when going further can only increase the cost.

Run the EP 06 code:
| Step | Final | What happened |
|---|---|---|
| 1 | Delhi 0 | Jaipur 1,000, Mumbai 4,000 |
| 2 | Jaipur 1,000 | Ahmedabad 4,200 |
| 3 | Mumbai 4,000 | Goa 5,500 |
| 4 | Ahmedabad 4,200 | Mumbai is now 3,000, but Mumbai is already final |
| 5 | Goa 5,500 | nobody ever updated Goa |

Final: it shows Mumbai 3,000, but **Goa 5,500**. The negative ticket broke Dijkstra's assumption.

## 3. Bellman-Ford: one rule
1. `dist[src] = 0`, everything else ∞. Nothing is final.
2. Check every edge in turn: if `dist[u] + w < dist[v]`, update it (this is called **relaxing**).
3. Repeat that whole round **V − 1 times** (cities minus one).
4. Run one more round. Did anything still get cheaper? Then there's a **negative loop**.

**Why V − 1?** The cheapest path (without a loop) has at most V − 1 edges. After each round, the answer becomes right for at least one more edge along the path.

## 4. Code
```python
def bellman_ford(cities, tickets, src):
    dist = {c: INF for c in cities}
    dist[src] = 0
    for _ in range(len(cities) - 1):
        for u, v, w in tickets:
            if dist[u] != INF and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    for u, v, w in tickets:          # one more round
        if dist[u] != INF and dist[u] + w < dist[v]:
            return None              # negative loop
    return dist
```
The same in C++: the same edge loop inside `for (int i = 0; i < n - 1; i++)`.

<!-- viz -->

## 5. Dry run (the list in the order the code reads it)
The tickets are in alphabetical order: Ahmedabad→Mumbai comes first.

| Round | What changed | Goa |
|---|---|---|
| 1 | Jaipur 1,000, Mumbai 4,000, Ahmedabad 4,200, Goa 5,500 | 5,500 |
| 2 | Mumbai 3,000 (now the cashback counted), Goa 4,500 | **4,500** |
| 3 | nothing | 4,500 |
| 4 | nothing | 4,500 |

In round 1 the cashback ticket was checked first, when Ahmedabad was still ∞, so nothing happened. That's why one round isn't enough.

## 6. The reel's bug: the outer loop missing
My code had no `for _ in range(n - 1):` at all. The tickets were checked only once, stopping at round 1:
```
Goa: ₹5,500      # just as wrong as Dijkstra
```
Fix: that one line, `for _ in range(n - 1):`, with the edge loop inside it.

## 7. A negative loop (a money-printing machine)
Now add one more ticket: Mumbai → Ahmedabad ₹1,000.
- Ahmedabad → Mumbai → Ahmedabad = −1,200 + 1,000 = **−200 per round trip**.
- Each round trip saves ₹200, so "the cheapest" never ends. Goa keeps dropping round after round: 5,500 → 4,500 → 4,300 → 4,100.
- In the 5th round (the V-th) something still got cheaper → the loop is caught. Dijkstra can't catch this.

## 8. Complexity
- **O(V · E)**: V − 1 rounds, E edges per round.
- Dijkstra O(E log V): faster, but only for non-negative weights.
- Early stop: stop at the first round where nothing changes.

## 9. Dijkstra or Bellman-Ford?
- All weights ≥ 0 → **Dijkstra**.
- Any negative weight → **Bellman-Ford**.
- The question "is there a negative cycle?" → Bellman-Ford's V-th round.
- "At most K stops" (LeetCode 787) → K + 1 rounds of Bellman-Ford.

## 10. Where it's used
- Currency arbitrage: apply −log to the rates; a negative cycle = a loop of free money.
- RIP routing (old internet routers): a distance-vector protocol based on Bellman-Ford. In it, 16 hops = infinity (source: RFC 2453).
- History: Shimbel 1955, Ford 1956, Moore 1957, Bellman 1958. The names that stuck were Bellman and Ford.

## 11. Practice
- [787. Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/)
- [743. Network Delay Time](https://leetcode.com/problems/network-delay-time/) (try it with Bellman-Ford)
- [GFG: Negative Weight Cycle](https://www.geeksforgeeks.org/problems/negative-weight-cycle3504/1)
- [CSES 1197: Cycle Finding](https://cses.fi/problemset/task/1197)

## 12. Project
[Cashback Trip Planner](https://www.confuse-coder.site/projects/22_cashback_trip): give it tickets and cashback; your `bellman_ford()` gives the cheapest trip and its path, Dijkstra's wrong answer shows side by side, and if there's a cashback loop it prints the loop's cities with "MONEY-PRINTING MACHINE".
