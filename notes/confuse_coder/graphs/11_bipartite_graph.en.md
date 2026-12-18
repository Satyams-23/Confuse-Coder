# Bipartite Graph Check (2-Coloring with BFS)
*@confuse__coder · Graphs EP 11 · Reel: the code said 2 sets are enough, yet Riya and Sam both got Set A*

Can you split everyone into two groups so that every pair ends up in different groups? Fill in colours with BFS. If a neighbour has the same colour, the answer is NO.

---

## 1. Problem (an exam hall, two paper sets)
The exam hall has two paper sets: **A** and **B**. One rule: any two students who could copy from each other must get different sets.

Are 2 sets enough? With 30 students there are 2^30 = 1,073,741,824 ways to give each one A or B. Trying them all is pointless.

Build a graph:
- Student = node
- "Could copy" = edge (both ways)

The reel's class (the code numbers students **alphabetically**):
```
Aditi–Arjun, Aditi–Meera, Arjun–Dev, Meera–Tara,
Dev–Kabir, Tara–Kabir, Kabir–Riya, Kabir–Sam,
Riya–Sam   (Riya + Sam on one bench, Kabir in front of both)
```

## 2. The idea: keep flipping the colour
The first student gets Set A. All their neighbours get Set B. Their neighbours get A again. **Flip the colour at every step.**

If you ever find a neighbour that already has a colour, and it's **the same as yours**, 2 sets aren't enough.

A graph like this is called **bipartite**: the nodes split into two groups, and every edge goes from one group to the other.

## 3. Code
```python
from collections import deque

def two_sets(adj, n):
    color = [-1] * n
    for s in range(n):              # every separate part
        if color[s] != -1:
            continue
        color[s] = 0                # Set A
        q = deque([s])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if color[v] == -1:
                    color[v] = 1 - color[u]   # the opposite set
                    q.append(v)
                elif color[v] == color[u]:
                    return False, (u, v)      # NO
    return True, color
```
Output on the reel's class:
```
NO: Riya - Sam same set
```

<!-- viz -->

## 4. Dry run (BFS from Aditi)
| Step | Who gave the colour | Colour |
|---|---|---|
| 1 | start | Aditi A |
| 2 | Aditi | Arjun B, Meera B |
| 3 | Arjun, Meera | Dev A, Tara A |
| 4 | Dev | Kabir B |
| 5 | Kabir | Riya A, Sam A |
| 6 | Riya's turn | neighbour Sam is A too → **NO** |

Two paths reached Kabir (from Dev and from Tara), and both said B. That was a 6-student loop: Aditi, Arjun, Dev, Kabir, Tara, Meera. **An even loop: A, B, A, B, A, B, no clash.**

Kabir, Riya, Sam form a loop of three. Three students and two sets: some two of them must end up in the same set.

## 5. The rule: an odd loop
- The graph has a **loop of odd length** → 2 sets are never enough.
- No odd loop → always enough (bipartite).

Dénes Kőnig wrote this in 1936 in his book *Theorie der endlichen und unendlichen Graphen* (the first graph theory textbook).

## 6. The reel's bug: no conflict check at all
My code had the `if color[v] == -1` part, but the `elif` line wasn't there:
```python
for v in adj[u]:
    if color[v] == -1:
        color[v] = 1 - color[u]
        q.append(v)
    # elif color[v] == color[u]: return False   ← missing
return True
```
On Riya's turn, neighbour Sam already had a colour. The code just moved on; nobody checked that the colour was the same. So this code says **YES on every graph**, never NO.

The other common mistake: BFS only from node 0. If the class sits in two separate rooms (a disconnected graph), the odd loop in the other room is missed. That's why the code above has `for s in range(n)`, just like the DFS from every island in Number of Islands.

## 7. What should the invigilator do?
- Move Sam's seat (the Riya–Sam edge is gone) → now 2 sets work.
- Or give out a third set (Set C). The question with three or more sets is graph colouring, which is a very hard problem.

## 8. Complexity
- Time: **O(V + E)**. Each student enters the queue once, each pair is checked once (from both sides).
- Space: O(V) colour array + queue.

One BFS pass instead of trying 1.07 billion ways.

## 9. Where it's used
- Job matching: people on one side, jobs on the other.
- Doctors and patients, students and courses, users and movies.
- Matching algorithms (like Hopcroft–Karp) run on exactly this two-sided graph.

## 10. Practice
- [LeetCode 785: Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/)
- [LeetCode 886: Possible Bipartition](https://leetcode.com/problems/possible-bipartition/)
- [LeetCode 1042: Flower Planting With No Adjacent](https://leetcode.com/problems/flower-planting-with-no-adjacent/)
- [CSES 1668: Building Teams](https://cses.fi/problemset/task/1668)

## 11. Project
[Exam Set Splitter](https://www.confuse-coder.site/projects/26_exam_set_splitter): give it copy-pairs, print each student's Set A/B, and if 2 sets don't work, show the odd loop (Kabir → Riya → Sam → Kabir). You write only `two_sets()`.
