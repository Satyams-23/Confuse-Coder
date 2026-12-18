# Topological Sort
*@confuse__coder · Graphs EP 05 · Reel: 6 clothes, 720 orders, only 61 right*

---

## 1. The hook's number
There are **6! = 720** ways to put on 6 pieces of clothing. Of those, only **61** are right (every "before → after" is followed). (All 720 checked with Python.)

## 2. Problem (interview day)
Arrow = "before → after":
```
Shirt → Tie        Shirt → Belt
Pants → Belt       Pants → Shoes
Socks → Shoes
```
**Topological order** = an order in which every arrow points forward (only for a directed graph without a cycle = a DAG).

## 3. The reel's bug: printing the DFS finish list directly
```python
order, seen = [], set()
def dfs(x):
    seen.add(x)
    for nxt in after[x]:
        if nxt not in seen:
            dfs(nxt)
    order.append(x)          # finished
for x in clothes:            # Shirt, Pants, Belt, Tie, Socks, Shoes
    if x not in seen:
        dfs(x)
print(order)                 # BUG
```
Dry run:
```
dfs(Shirt) → dfs(Tie): nothing → Tie finished
           → dfs(Belt): nothing → Belt finished
           Shirt finished
dfs(Pants) → dfs(Shoes) → Shoes finished ; Pants finished
dfs(Socks) → Shoes seen ; Socks finished
order = [Tie, Belt, Shirt, Shoes, Pants, Socks]   ← tie before shirt, shoes before socks ❌
```

<!-- viz -->

## 4. Why reversed? (the most important line)
In DFS a node finishes only when **everything that comes after it** has already finished.
So whatever should come last (Tie, Shoes) enters the finish list **first**.
→ The finish list = the real order **reversed**. Fix: `order[::-1]`
```
Socks, Pants, Shoes, Shirt, Belt, Tie   ✅ (every arrow forward)
```
C++: `reverse(order.begin(), order.end());`

## 5. Kahn's algorithm (the other way, BFS-like)
"Pick up first whatever has nothing before it."
```python
from collections import deque
def kahn(nodes, after):
    indeg = {x: 0 for x in nodes}
    for x in nodes:
        for y in after[x]:
            indeg[y] += 1
    q = deque(x for x in nodes if indeg[x] == 0)
    order = []
    while q:
        x = q.popleft()
        order.append(x)
        for y in after[x]:
            indeg[y] -= 1
            if indeg[y] == 0:
                q.append(y)
    return order if len(order) == len(nodes) else None   # None = cycle
```
On the clothes: indegree Shirt 0, Pants 0, Socks 0, Tie 1, Belt 2, Shoes 2 → order Shirt, Pants, Socks, Tie, Belt, Shoes ✅ (also right, one of the 61).

| | DFS + reverse | Kahn |
|---|---|---|
| Idea | reverse the finish list | indegree 0 first |
| How a cycle shows up | EP 04's gray check | `len(order) < V` |
| Bonus | — | gives you "days / levels" (parallel work) |

## 6. What if there's a cycle?
A topological order exists **only** when the graph has no cycle. EP 04's Total ⇄ Subtotal: no order. Check for a cycle first, then the order.

## 7. Where it's used
Course schedules (prerequisites), build systems (compile dependencies first), spreadsheet calculation order (EP 04's bill), package install order, task scheduling.

## 8. Complexity
Time **O(V + E)** (both ways), Space O(V).

## 9. More than one right answer
A topo order isn't unique. Here there are 61 right orders. In interviews / LeetCode any valid order works (unless the problem asks for the "smallest").

---

## Practice (LeetCode)
- **210** Course Schedule II (return the order)
- **207** Course Schedule (revision: is an order possible?)
- **1136** Parallel Courses (Kahn levels = semesters)
- **269** Alien Dictionary (the order of letters)

## Project: Shaadi Planner
[Shaadi Planner](https://www.confuse-coder.site/projects/15_shaadi_planner) · Python + C++ · you write only `topo_days()` (Kahn) · the tasks for each day + the tasks stuck in a loop.

## Pinned quiz
A→C, B→C, C→D. How many valid topological orders are there? (Answer in the next reel.)
