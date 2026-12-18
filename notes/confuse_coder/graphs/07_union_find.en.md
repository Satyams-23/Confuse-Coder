# Union-Find (Disjoint Set Union)
*@confuse__coder · Graphs EP 07 · Reel: 2 families, the code said 3 tables*

When you're asked again and again who is in which group, and new links keep being added, don't run DFS every time. DSU: one leader per group, `find` and `union`, the reel's 2-word bug, and path compression.

---

## 1. Problem (wedding seating)
8 guests; a pair = one family:
```
Riya–Kabir, Sam–Tara, Kabir–Sam, Meera–Dev, Riya–Aditi, Arjun–Dev
```
The right answer: **2 families** → {Riya, Kabir, Sam, Tara, Aditi}, {Meera, Dev, Arjun} → 2 tables.

## 2. The idea
- `parent[x]`: at the start `parent[x] = x` (everyone is their own leader).
- **find(x)**: the parent's parent's... until `parent[x] == x` (the leader).
- **union(a, b)**: put one family's **leader** under the other family's **leader**.
- Groups = the number of leaders.

<!-- viz -->

## 3. Dry run
| Pair | What happened |
|---|---|
| Riya–Kabir | Riya → Kabir |
| Sam–Tara | Sam → Tara |
| Kabir–Sam | find(Kabir) = Kabir, find(Sam) = Tara → Kabir → Tara |
| Meera–Dev | Meera → Dev |
| Riya–Aditi | find(Riya) = Tara → Tara → Aditi |
| Arjun–Dev | Arjun → Dev |

Leaders: Aditi, Dev → **2**.

## 4. The reel's bug: `parent[a] = b`
```python
for a, b in pairs:
    parent[a] = b        # BUG: changed the parent directly
```
Riya's parent was Kabir. Then Riya–Aditi came → Riya's parent became Aditi. **The thread to Kabir was cut.**
Groups: {Riya, Aditi}, {Kabir, Sam, Tara}, {Meera, Dev, Arjun} → **3 tables**.
The fix (2 words): `parent[find(a)] = find(b)`.
(The bug hides when no "a" appears twice; for example on 1–2, 3–4, 2–3, 5–6 both versions say 2.)

## 5. Code (Python)
```python
parent = {g: g for g in guests}
size = {g: 1 for g in guests}

def find(x):
    root = x
    while parent[root] != root:
        root = parent[root]
    while parent[x] != root:          # path compression
        parent[x], x = root, parent[x]
    return root

def union(a, b):
    ra, rb = find(a), find(b)
    if ra == rb:
        return False                  # already one family (an undirected cycle!)
    if size[ra] < size[rb]:
        ra, rb = rb, ra
    parent[rb] = ra                   # smaller → under the bigger
    size[ra] += size[rb]
    return True
```

## 6. Path compression + union by rank
- Without compression: 100,000 people in one line → `find` = **99,999 steps**.
- Compression: everyone on find's path goes straight under the leader → **1 step** next time.
- Union by rank/size: the smaller family goes under the bigger one, so the tree doesn't get deep.
- Both together: each operation is amortized **O(α(n))**, and α(n) ≤ 4 in practice → almost O(1).

## 7. Where it's used
- Kruskal's MST (will this edge make a cycle? `union` returns False)
- Network connectivity: "are these two computers connected?"
- Number of Provinces, Accounts Merge, Redundant Connection

## Practice
- LeetCode 547 Number of Provinces
- 684 Redundant Connection
- 721 Accounts Merge
- 1319 Number of Operations to Make Network Connected

**Project:** Shaadi Seating (write only `find()` and `union()`; tables + "one family?" + the step count for a 100,000-person chain).
