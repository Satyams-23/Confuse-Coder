# Strongly Connected Components (Kosaraju's Algorithm)
*@confuse__coder · Graphs EP 13 · Reel: the code said 8 friends are one group, but Gita's message never reached Aman*

---

## 1. Idea in one line
In a one-way graph, a group is a set where everyone can reach everyone else and also come back. Two DFS passes find every group in O(V + E).

## 2. Problem
8 college friends. Each one forwards to only some people, **one-way**. `A → B` means A sends to B, but B doesn't have to send to A.

A group = people where, whoever starts a message, it goes round and **reaches every one of them and comes back**. In a graph this is called a **strongly connected component (SCC)**.

The reel's forwards (the code numbers names **alphabetically**):
```text
Aman → Bina, Bina → Chetan, Chetan → Aman      (circle 1)
Chetan → Dev                                     (one-way)
Dev → Esha, Esha → Farhan, Farhan → Dev          (circle 2)
Farhan → Gita                                    (one-way)
Gita → Harsh, Harsh → Gita                       (circle 3)
```
All the arrows go forward. There's no path from Gita back towards Aman. So the answer is **3 groups**, not 1.

In an undirected graph, "whoever one DFS finds is one group" is right. In a one-way graph it's wrong: you can get from Aman to Gita, but not from Gita to Aman.

## 3. The simple way (brute force)
Run a BFS from every friend, see who reaches whom, then match the pairs (u reaches v and v reaches u).

A full BFS from every node = O(V · (V + E)). At CSES 1683's limits (100,000 people, 200,000 forwards):
**100,000 × 300,000 = 30 billion steps.** A sure time limit.

## 4. Kosaraju: two DFS passes
1. **The first DFS** (on the original arrows): from every friend not yet found. When a friend's work **finishes**, push them onto a stack.
2. **Reverse every arrow** (the reversed graph).
3. **The second DFS** (on the reversed arrows): from the top of the stack. Everyone found in one DFS = **one group**.

Why reverse? The top of the stack is a friend in the "highest" group. On the original arrows, their DFS would leak into every group below. On the reversed arrows, they find only those **who can come back to them**, which is just their own group.

<!-- viz -->

## 5. Dry run
The first DFS from Aman: Aman → Bina → Chetan → Dev → Esha → Farhan → Gita → Harsh.

The order in which work finishes (pushed onto the stack):
```text
Harsh, Gita, Farhan, Esha, Dev, Chetan, Bina, Aman   ← top
```
The second DFS, on the reversed arrows:
| From the stack | Found on reversed arrows | Group |
|---|---|---|
| Aman | Aman, Chetan, Bina | 1 |
| Bina, Chetan | already found | – |
| Dev | Dev, Farhan, Esha | 2 |
| Gita | Gita, Harsh | 3 |

**3 groups, 2 DFS passes.**

## 6. Code
```python
def find_groups(n, edges):
    g = [[] for _ in range(n)]
    rg = [[] for _ in range(n)]
    for u, v in edges:
        g[u].append(v)
        rg[v].append(u)              # the reversed graph

    seen, stack = [False] * n, []

    def dfs1(u):
        seen[u] = True
        for v in g[u]:
            if not seen[v]:
                dfs1(v)
        stack.append(u)              # work finished

    for s in range(n):
        if not seen[s]:
            dfs1(s)

    seen, groups = [False] * n, []

    def dfs2(u, grp):
        seen[u] = True
        grp.append(u)
        for v in rg[u]:              # REVERSED arrows
            if not seen[v]:
                dfs2(v, grp)

    for u in reversed(stack):        # from the top of the stack
        if not seen[u]:
            grp = []
            dfs2(u, grp)
            groups.append(grp)
    return groups
```
Output on the reel's group (by name):
```text
['Aman', 'Chetan', 'Bina']
['Dev', 'Farhan', 'Esha']
['Gita', 'Harsh']
```

## 7. The reel's bug: the second DFS on the old arrows
In my code `dfs2` also ran on `g[u]`, not `rg[u]`. The reversed graph was never built.

From the top of the stack it started at Aman: Bina, Chetan, then from Chetan to Dev, from Dev to Esha, Farhan, from Farhan to Gita, Harsh. **All 8 in one DFS**, and the code said "1 group".

But Gita can't reach Aman at all, so how can they be in one group? The top of the stack is always in the highest group, and on the original arrows **every group below it leaks in**. No crash, just quietly wrong.

## 8. Condensation: the graph of groups
Treat each group as one node. In the reel: `[Aman, Bina, Chetan] → [Dev, Esha, Farhan] → [Gita, Harsh]`.

This new graph **never has a circle** (a DAG). If it did, those groups would be one group. So topological sort (EP 05) works here, and many questions (the minimum number of people to send to, 2-SAT) are built on it.

## 9. Tarjan's SCC (in short)
You can also find the groups in a single DFS: EP 12's `disc` and `low` idea, plus a stack. When a node has `low[u] == disc[u]`, everything on the stack down to `u` is one group.

Kosaraju is easier to understand (2 DFS + a reversed graph). Tarjan does it in one pass, with no reversed graph to build. Both are O(V + E).

## 10. Complexity
- Time: **O(V + E)**. Two DFS passes + building the reversed graph, each O(V + E).
- Space: O(V + E) for the reversed graph + the stack.

**600,000** steps instead of 30 billion. On a very long graph, raise Python's recursion limit (`sys.setrecursionlimit`) or write a DFS with your own stack.

This algorithm is S. Rao Kosaraju's (1978), first published by M. Sharir in 1981.

## 11. Where it's used
- Social networks: which people can pass a message to each other (mutual reach circles).
- Web pages: which pages link round and come back to each other.
- Code dependencies: which modules depend on each other circularly.
- 2-SAT problems: make every condition a node, and SCCs give the answer.

## 12. Practice
- [CSES 1682: Flight Routes Check](https://cses.fi/problemset/task/1682)
- [CSES 1683: Planets and Kingdoms](https://cses.fi/problemset/task/1683)
- [LeetCode 1557: Minimum Number of Vertices to Reach All Nodes](https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/)
- [LeetCode 2360: Longest Cycle in a Graph](https://leetcode.com/problems/longest-cycle-in-a-graph/)

## 13. Project
[Forward Circles](https://www.confuse-coder.site/projects/30_forward_circles): give it who forwards to whom, find every group, and say which group feeds which. You write only `find_groups()`.
