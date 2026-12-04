# Strongly Connected Components (Kosaraju's Algorithm)
*@confuse__coder · Graphs EP 13 · Reel: code bola 8 dost ek group, par Gita ki baat Aman tak kabhi nahi pahunchi*

---

## 1. Idea in one line
One-way graph mein group woh hai jisme har koi har kisi tak jaa bhi sake aur wapas bhi aa sake. Do DFS se saare groups O(V + E) mein milte hain.

## 2. Problem
College ke 8 dost. Har koi sirf kuch logon ko forward karta hai, **one-way**. `A → B` matlab A, B ko bhejta hai, par B zaroori nahi A ko bheje.

Group = aise log jinme koi bhi baat shuru kare, woh ghoom ke **har ek tak pahunche aur wapas aaye**. Graph mein isko **strongly connected component (SCC)** kehte hain.

Reel ke forwards (code naam ko **alphabetical** number deta hai):
```text
Aman → Bina, Bina → Chetan, Chetan → Aman      (circle 1)
Chetan → Dev                                     (one-way)
Dev → Esha, Esha → Farhan, Farhan → Dev          (circle 2)
Farhan → Gita                                    (one-way)
Gita → Harsh, Harsh → Gita                       (circle 3)
```
Saare arrows aage hi jaate hain. Gita se peeche Aman ki taraf koi raasta nahi. Isliye jawab **3 group** hai, 1 nahi.

Undirected graph mein "jo DFS mein mile woh ek group" sahi hai. One-way mein yeh galat hai: Aman se Gita tak pahunch sakte ho, par Gita se Aman tak nahi.

## 3. Seedha tareeka (brute force)
Har dost se BFS chalao, dekho kaun kis tak pahunchta hai, phir jodi milao (u se v aur v se u dono).

Har node se poora BFS = O(V · (V + E)). CSES 1683 ki limit pe (1 lakh log, 2 lakh forward):
**1,00,000 × 3,00,000 = 3,000 crore kadam.** Time limit pakka.

## 4. Kosaraju: do DFS
1. **Pehli DFS** (original arrows pe): har dost se, jo abhi nahi mila. Jiska kaam **khatam** ho, use stack mein daalo.
2. **Saare arrows ulte karo** (reversed graph).
3. **Doosri DFS** (ulte arrows pe): stack ke top se. Ek DFS mein jitne mile = **ek group**.

Ulta kyun? Stack ke top pe woh dost hai jo sabse "upar" wale group mein hai. Original arrows pe uski DFS neeche ke har group mein leak ho jaati. Ulte arrows pe use sirf wahi milte hain **jo usse tak wapas aa sakte hain**, yaani sirf uska apna group.

<!-- viz -->

## 5. Dry run
Pehli DFS Aman se: Aman → Bina → Chetan → Dev → Esha → Farhan → Gita → Harsh.

Kaam khatam hone ka order (stack mein jaane ka):
```text
Harsh, Gita, Farhan, Esha, Dev, Chetan, Bina, Aman   ← top
```
Doosri DFS, ulte arrows pe:
| Stack se | Ulte arrows pe mile | Group |
|---|---|---|
| Aman | Aman, Chetan, Bina | 1 |
| Bina, Chetan | pehle mil chuke | – |
| Dev | Dev, Farhan, Esha | 2 |
| Gita | Gita, Harsh | 3 |

**3 group, 2 DFS.**

## 6. Code
```python
def find_groups(n, edges):
    g = [[] for _ in range(n)]
    rg = [[] for _ in range(n)]
    for u, v in edges:
        g[u].append(v)
        rg[v].append(u)              # ulta graph

    seen, stack = [False] * n, []

    def dfs1(u):
        seen[u] = True
        for v in g[u]:
            if not seen[v]:
                dfs1(v)
        stack.append(u)              # kaam khatam

    for s in range(n):
        if not seen[s]:
            dfs1(s)

    seen, groups = [False] * n, []

    def dfs2(u, grp):
        seen[u] = True
        grp.append(u)
        for v in rg[u]:              # ULTE arrows
            if not seen[v]:
                dfs2(v, grp)

    for u in reversed(stack):        # stack ke top se
        if not seen[u]:
            grp = []
            dfs2(u, grp)
            groups.append(grp)
    return groups
```
Reel ke group pe output (naam mein):
```text
['Aman', 'Chetan', 'Bina']
['Dev', 'Farhan', 'Esha']
['Gita', 'Harsh']
```

## 7. Reel ka bug: doosri DFS purane arrows pe
Mere code mein `dfs2` bhi `g[u]` pe chal raha tha, `rg[u]` pe nahi. Ulta graph bana hi nahi.

Stack ke top se, Aman se chala: Bina, Chetan, phir Chetan se Dev, Dev se Esha, Farhan, Farhan se Gita, Harsh. **Saare 8 ek hi DFS mein**, code bola "1 group".

Par Gita, Aman tak pahunch hi nahi sakti, toh dono ek group mein kaise? Stack ka top hamesha sabse upar wale group mein hota hai, aur original arrows pe usse **neeche ka har group leak** ho jaata hai. Crash nahi, bas chupke se galat.

## 8. Condensation: groups ka graph
Har group ko ek node maan lo. Reel mein: `[Aman, Bina, Chetan] → [Dev, Esha, Farhan] → [Gita, Harsh]`.

Is naye graph mein **kabhi circle nahi hota** (DAG). Circle hota toh woh groups ek hi group hote. Isliye yahan topological sort (EP 05) lagta hai, aur bahut saare sawaal (minimum kitne logon ko bhejo, 2-SAT) isi pe bante hain.

## 9. Tarjan's SCC (short)
Ek hi DFS mein bhi groups nikal sakte hain: EP 12 wala `disc` aur `low` idea, saath mein ek stack. Jab kisi node pe `low[u] == disc[u]` ho, stack se `u` tak sab ek group.

Kosaraju samajhna aasan hai (2 DFS + ulta graph). Tarjan ek pass mein, ulta graph banane ki zaroorat nahi. Dono O(V + E).

## 10. Complexity
- Time: **O(V + E)**. Do DFS + ulta graph banana, har ek O(V + E).
- Space: O(V + E) ulte graph ke liye + stack.

3,000 crore kadam ki jagah **6 lakh**. Bahut lambe graph pe Python ka recursion limit badhao (`sys.setrecursionlimit`) ya apna stack wala DFS likho.

Yeh algorithm S. Rao Kosaraju ka hai (1978), pehli baar M. Sharir ne 1981 mein publish kiya.

## 11. Kahan use hota hai
- Social network: kaun log ek doosre tak baat pahuncha sakte hain (mutual reach circles).
- Web pages: kaun se pages link karke ghoom ke ek doosre pe wapas aate hain.
- Code dependencies: kaun se modules ek doosre pe circular depend karte hain.
- 2-SAT problems: har condition ko node banao, SCC se jawab.

## 12. Practice
- [CSES 1682: Flight Routes Check](https://cses.fi/problemset/task/1682)
- [CSES 1683: Planets and Kingdoms](https://cses.fi/problemset/task/1683)
- [LeetCode 1557: Minimum Number of Vertices to Reach All Nodes](https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/)
- [LeetCode 2360: Longest Cycle in a Graph](https://leetcode.com/problems/longest-cycle-in-a-graph/)

## 13. Project
[Forward Circles](https://www.confuse-coder.site/projects/30_forward_circles): kaun kisko forward karta hai do, saare groups nikalo, aur batao kaunsa group kis group ko feed karta hai. Tum sirf `find_groups()` likhoge.
