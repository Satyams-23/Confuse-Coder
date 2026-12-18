# Kruskal's Algorithm (Minimum Spanning Tree)
*@confuse__coder · Graphs EP 08 · Reel: the code said everything connected for ₹20 lakh, Bela village stayed dark*

To connect every point at the lowest cost, pick the cheap wires first and skip any wire that makes a loop. That's Kruskal, and Union-Find does the check.

---

## 1. Problem (6 villages, electricity)
6 villages need to be connected to electricity. Wire can be laid in 9 places (cost in ₹ lakh):
```
Rampur–Sitapur 2   Sitapur–Kheda 3   Rampur–Kheda 4
Kheda–Nandgaon 5   Nandgaon–Dhanpur 6   Rampur–Dhanpur 7
Nandgaon–Bela 8    Sitapur–Bela 9    Dhanpur–Bela 11
```
The question: **how do you connect every village at the lowest cost?**

## 2. Spanning tree and MST
- **Spanning tree**: choose wires so that every village is connected and no loop forms.
- n villages → always **n − 1 wires**. 6 villages → 5 wires.
- **MST (Minimum Spanning Tree)**: the cheapest of all spanning trees.

Why not try them all? If every village could connect to every other, the number of ways = n^(n−2) (Cayley's formula). For 10 villages, **10^8 = 100 million**. Our 9-wire map has 75 spanning trees, and only one is the cheapest (₹24 lakh), checked by brute force.

## 3. Kruskal: one rule
1. Sort all the wires **from cheapest to most expensive**.
2. Pick them one by one. The wire joins two **different groups** → lay it.
3. The two villages are **already connected** → skip it (otherwise a loop).
4. Once you have n − 1 wires → stop.

[Union-Find](https://www.confuse-coder.site/notes/dsa/graphs-07_union_find) answers "already connected?": `find(u) == find(v)` means both have the same leader, so they're already connected.

## 4. Code
```python
def kruskal(villages, wires):
    d = DSU(villages)          # find + union from EP 07
    chosen, skipped = [], []
    for a, b, w in sorted(wires, key=lambda x: x[2]):
        if d.find(a) != d.find(b):
            d.union(a, b)
            chosen.append((a, b, w))
            if len(chosen) == len(villages) - 1:
                break
        else:
            skipped.append((a, b, w))
    return chosen, skipped
```
The same in C++: `stable_sort` by weight, then the same `if (find(a) != find(b))`.

<!-- viz -->

## 5. Dry run
| Wire | Cost | Decision | Total |
|---|---|---|---|
| Rampur–Sitapur | 2 | lay it | 2 |
| Sitapur–Kheda | 3 | lay it | 5 |
| Rampur–Kheda | 4 | skip (connected through Sitapur) | 5 |
| Kheda–Nandgaon | 5 | lay it | 10 |
| Nandgaon–Dhanpur | 6 | lay it | 16 |
| Rampur–Dhanpur | 7 | skip (already connected) | 16 |
| Nandgaon–Bela | 8 | lay it | **24** |

5 wires, **₹24 lakh**, all 6 villages lit. No need to even look at Sitapur–Bela (9) and Dhanpur–Bela (11).

## 6. The reel's bug: one `if` missing
My code didn't have `if d.find(a) != d.find(b):` at all; it just stopped at `len == n − 1`. So it took the 5 cheapest wires:
```
2, 3, 4, 5, 6  → total 20
```
- Rampur–Kheda (₹4L) got laid: a **loop** Rampur–Sitapur–Kheda, a wasted wire.
- The 5 wires ran out right there; **no wire reached Bela**.
- A ₹20 lakh bill: cheaper, but wrong. 5 wires don't make a tree unless there's no loop.

Fix: that one line, `if find(u) != find(v):`.

## 7. Complexity
- Sort: **O(E log E)**.
- find/union per wire: almost O(1) (path compression + union by size).
- Total **O(E log E)**. Memory O(V + E).

## 8. Kruskal or Prim?
- **Kruskal**: works from a wire list, great for sparse graphs (few wires). Needs a DSU.
- **Prim**: start from one village, each time take the cheapest wire leaving the network (a heap, like Dijkstra). Great for dense graphs.
- Both give the same total (when all costs are different, there's only one MST).

## 9. Where it's used
- The cheapest network of power, water or internet cables.
- Road networks, circuit wiring.
- Clustering: build the MST, cut the most expensive wires → groups.
- History: in 1926 Otakar Borůvka gave the first MST algorithm, to design an electricity network for Moravia (Czech). Kruskal's paper came in 1956.

## 10. Practice
- [1584. Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/)
- [1135. Connecting Cities With Minimum Cost](https://leetcode.com/problems/connecting-cities-with-minimum-cost/)
- [1168. Optimize Water Distribution in a Village](https://leetcode.com/problems/optimize-water-distribution-in-a-village/)
- [1489. Find Critical and Pseudo-Critical Edges in MST](https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/)

## 11. Project
[Bijli Network](https://www.confuse-coder.site/projects/21_bijli_network): give it villages and wire costs; your `kruskal()` builds the cheapest network, says which wires it skipped and why, and a "no if" mode shows which village was left in the dark.
