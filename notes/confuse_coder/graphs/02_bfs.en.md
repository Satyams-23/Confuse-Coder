# BFS (Breadth First Search)
*@confuse__coder · Graphs EP 02*

---

## 1. The hook's fact
Facebook Research (Feb 2016, ~1.59 billion users): between any two users there are **~3.57 people on average**.
(That's an average, not the max for everyone. The path ≈ 4.57 friendships. Facebook estimated it at a much bigger scale; the idea is the same: the **shortest path** in a friend graph.)

## 2. Problem (the reel's bug)
Friendships: Sam–Dev, Sam–Riya, Riya–Kabir, Kabir–Tara, Tara–Meera, Meera–Aditi, Dev–Aditi.
"How many friendships away is Aditi from Sam?" LinkedIn: **2nd**. My code: **5**.

```
Sam ── Riya ── Kabir ── Tara ── Meera ── Aditi   (5, the wrong path)
 └──── Dev ───────────────────────────── ┘       (2, the right one)
```

---

## 3. BFS = a ripple
A stone in water → first the nearby ripple, then the far one.
- **Level 0:** Sam
- **Level 1:** Riya, Dev  (Sam's friends)
- **Level 2:** Kabir, Aditi  (friends of friends) → **found Aditi = 2** ✅
- Level 3: Tara, Meera

LinkedIn's 1st / 2nd / 3rd = exactly these levels.

<!-- viz -->

## 4. Why a queue? (the whole bug is here)
| | Queue (FIFO) | Stack (LIFO) |
|---|---|---|
| Who comes out first | whoever came first | whoever came last |
| Real life | a ticket line | a pile of plates |
| On a graph | level by level = **BFS** | deep along one path = DFS-like |
| Python | `q.popleft()` | `q.pop()` |
| C++ | `queue<int>` + `front()` | `stack<int>` + `top()` |

With a stack, Sam → Riya → Kabir → Tara → Meera → Aditi got there first and wrote `dist[Aditi] = 5`. Aditi was now visited, so the short path through Dev never came.

## 5. Code
**Python**
```python
from collections import deque

def bfs(adj, start):
    dist = {start: 0}
    q = deque([start])
    while q:
        node = q.popleft()          # pop() = BUG
        for nb in adj[node]:
            if nb not in dist:      # visited
                dist[nb] = dist[node] + 1
                q.append(nb)
    return dist
```
**C++**
```cpp
vector<int> bfs(vector<vector<int>>& adj, int s) {
    vector<int> dist(adj.size(), -1);
    queue<int> q;
    dist[s] = 0; q.push(s);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u])
            if (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); }
    }
    return dist;
}
```

## 6. Rules to remember
1. Mark **visited** when you push, otherwise a node enters the queue twice / goes round and round in a cycle.
2. Where BFS reaches a node **for the first time** is the shortest path, **only in an unweighted** graph (every edge = 1).
3. Different weights (km, minutes) → **Dijkstra** (a later episode).
4. Need the path too? Keep `parent[nb] = node`, then walk back from the target.

## 7. Complexity
- Time **O(V + E)**: each node once, each (undirected) edge twice.
- Space **O(V)**: the queue + dist.

## 8. Dry run (queue state)
```
q=[Sam]            → Sam out: Dev(1), Riya(1)
q=[Dev, Riya]      → Dev out: Aditi(2)
q=[Riya, Aditi]    → Riya out: Kabir(2)
q=[Aditi, Kabir]   → Aditi out: Meera(3)
q=[Kabir, Meera]   → Kabir out: Tara(3)
...                Aditi = 2 ✅
```

---

## Practice (LeetCode)
- **1971** Find if Path Exists in Graph (do it with BFS)
- **994** Rotting Oranges (multi-source BFS)
- **1091** Shortest Path in Binary Matrix (grid = graph)
- **127** Word Ladder (every word = a node)

## Project: Referral Finder
[Referral Finder](https://www.confuse-coder.site/projects/07_referral_finder) · Python + C++ · you write `bfs()` + `get_path()` · 9 tests.

## Pinned quiz
In this same graph, what connection is Aditi for **Kabir**? (Answer in the next reel.)
