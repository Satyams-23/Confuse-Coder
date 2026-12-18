# What is a graph + Adjacency List
*@confuse__coder · Graphs EP 01*

---

## 1. Problem (the reel's bug)
Friendships: Riya–Kabir, Riya–Sam, Kabir–Tara.
"Who are Kabir's friends?" My code said **only Tara**. The right answer: **Riya and Tara**.

---

## 2. Graph = nodes + edges
- **Node:** one thing (a person, a city, a page). In the reel, each person.
- **Edge:** a connection between two nodes. In the reel, a friendship.
- **Graph:** just a set of nodes and edges.

Real life: Instagram (people + follows), Google Maps (places + roads), Ola/Uber (the best route), LinkedIn ("2nd connection").

---

## 3. How to store it in code: an Adjacency List
One list per node, holding all its neighbours.
```
Riya  -> Kabir, Sam
Kabir -> Riya, Tara
Sam   -> Riya
Tara  -> Kabir
```

**C++**
```cpp
int n = 4;                                   // 0 Riya, 1 Kabir, 2 Sam, 3 Tara
vector<vector<int>> adj(n);
void addEdge(int u, int v) {
    adj[u].push_back(v);
    adj[v].push_back(u);                     // <- the one line from the reel
}
```
**Python**
```python
from collections import defaultdict
adj = defaultdict(list)
def add_edge(u, v):
    adj[u].append(v)
    adj[v].append(u)                         # <- the one line from the reel
```
Space: O(V + E). All the neighbours of a node: O(degree).

---

## 4. That one line (the bug)
Without the second line:
```
add_edge(Riya, Kabir)  ->  adj[Riya] = [Kabir]   adj[Kabir] = [ ]   <- Riya is missing!
```
A friendship goes **both ways**, so the edge must be stored both ways too: `adj[v].push_back(u)`.

---

## 5. Undirected vs Directed
| | Undirected | Directed |
|---|---|---|
| Example | Friendship, a road (two-way) | An Instagram follow, a one-way road |
| Edge | u — v (both ways) | u → v (one way only) |
| Code | `adj[u].push_back(v); adj[v].push_back(u);` | only `adj[u].push_back(v);` |

If you follow someone, they don't have to follow you back. That's why Instagram = a **directed graph**.

---

## 6. Common mistakes
1. Adding the edge only one way in an undirected graph (the reel's bug).
2. Adding both ways in a directed graph → a "follow back" that never happened.
3. If the same edge appears twice in the input, you get duplicate neighbours (use a `set` if needed).
4. Nodes are numbered from 1 but the array size is `n` → out of range. Use size `n + 1`.

---

## 7. Practice
1. **LeetCode 1791** – Find Center of Star Graph (degree)
2. **LeetCode 997** – Find the Town Judge (directed: in/out degree)
3. **LeetCode 1971** – Find if Path Exists in Graph
4. **LeetCode 841** – Keys and Rooms

**Quiz (pinned comment):** 5 friends, all friends with each other. How many edges? (Answer in the next reel: **10** = 5×4/2)

---

## 8. Project: Mutual Friends Finder
Build an adjacency list from friend pairs, and print mutual friends and "Suggested for you" (friends of friends). You write only `add_edge()` and `suggest()`. Python + C++, starter + solution + tests.
→ [Mutual Friends Finder](https://www.confuse-coder.site/projects/06_mutual_friends_finder)

**Next:** BFS: how many friendships away is Neel from Kabir?
