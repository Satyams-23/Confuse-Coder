# Bridges in a Graph (Tarjan's Algorithm)
*@confuse__coder · Graphs EP 12 · Reel: code bola koi sadak critical nahi, agle din pul toota*

Bridge woh edge hai jo hata do, toh graph do tukde ho jaaye. Ek DFS mein disc aur low numbers se saare bridge milte hain, O(V + E) mein.

---

## 1. Problem (flood se pehle)
Baarish aane wali hai. Municipality ko jaanna hai: **kaunsi ek sadak tooti, toh koi area shehar se kat jaayega?**

Graph mein aisi sadak (edge) ko **bridge** kehte hain. LeetCode pe isi ka naam hai *Critical Connections in a Network*.

Reel ka shehar (code areas ko **alphabetical** number deta hai):
```
Bazaar–Hospital, Hospital–Station, Station–Bazaar   (nadi ke is taraf)
Station–College                                      (nadi ka pul)
College–Mandir, Mandir–School, School–College       (nadi ke us taraf)
Mandir–Ghat                                          (ghat ki sadak)
```

## 2. Seedha tareeka (brute force)
Ek sadak hatao, BFS chalao, sab pahunche? Phir agli sadak.

Har sadak pe poora BFS = O(E · (V + E)). LeetCode 1192 ki limit pe (1 lakh area, 1 lakh sadak):
**1,00,000 × 2,00,000 = 2,000 crore kadam.** Time limit pakka.

## 3. Idea: token aur low
DFS chalao, aur har area pe do number likho:
- **disc (token):** DFS mein pahunchne ka number. 1, 2, 3, ...
- **low:** kisi **doosre raaste** se, sabse purana token jahan tak wapas pahunch sakte ho.

**Rule:** DFS mein `u` se `v` gaye. Agar `low[v] > disc[u]`, toh `v` ke neeche wale log `u` tak kisi aur raaste se nahi pahunch sakte. Matlab `u–v` **bridge** hai.

<!-- viz -->

## 4. Dry run (DFS Bazaar se)
| Area | Token (disc) | low | Kyun |
|---|---|---|---|
| Bazaar | 1 | 1 | shuru |
| Hospital | 2 | 1 | Station ke through Bazaar |
| Station | 3 | 1 | Station–Bazaar sadak, Bazaar = 1 |
| College | 4 | 4 | peeche koi doosra raasta nahi |
| Mandir | 5 | 4 | School ke through College |
| School | 6 | 4 | School–College sadak |
| Ghat | 7 | 7 | sirf Mandir se judi |

- Station → College: College ka low 4, Station ka token 3. **4 > 3 → bridge** (nadi ka pul).
- Mandir → Ghat: Ghat ka low 7, Mandir ka token 5. **7 > 5 → bridge.**
- Baaki sadkein kisi loop mein hain, isliye safe.

Check: sirf pul hataoge toh College, Mandir, School, Ghat kat jaate hain. Sirf ghat ki sadak hataoge toh Ghat. Baaki 6 sadkein hatane se koi nahi katta.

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
                continue                 # jis se aaye, woh gino mat
            if disc[v] == 0:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:
                    bridges.append((u, v))
            else:
                low[u] = min(low[u], disc[v])   # doosra raasta

    for s in range(n):                   # har alag hissa
        if disc[s] == 0:
            dfs(s, -1)
    return bridges
```
Reel ke shehar pe output (naam mein):
```
Station – College, Mandir – Ghat
```

## 6. Reel ka bug: parent skip hi nahi
Mere code mein `if v == parent: continue` line thi hi nahi.

College pe pahuncha, padosi dekhe. Station pehle se mila hua tha, token 3. Code ne socha "wapas jaane ka raasta mil gaya", aur College ka low 3 kar diya. **Par woh raasta wahi pul tha jis se abhi aaye.** Usi pul ko doosra raasta maan liya.

Ab `3 > 3`? Nahi. Toh pul "safe". Ghat ke saath bhi yahi. Har tree edge pe child ka low parent ke token tak gir jaata hai, isliye yeh code **har graph pe 0 bridge** bolta hai. Crash nahi, bas chupke se galat.

## 7. Do sadkein, same do area
Agar Station aur College ke beech **do pul** hon, toh dono mein se koi bridge nahi. Par `v == parent` wala skip doosre pul ko bhi skip kar dega, aur code galti se use bridge bolega.

Fix: parent **area** ki jagah, jis **sadak (edge id)** se aaye usko skip karo:
```python
for v, rid in adj[u]:         # adj mein (padosi, road_id)
    if rid == came_by:
        continue
```

## 8. Bonus: articulation point
Sadak nahi, **area hi band** ho jaaye (jaise Station) toh? Aisa area articulation point (cut vertex) kehlata hai.
- Rule: `low[v] >= disc[u]` (bridge mein `>` tha).
- DFS ki root ke liye alag rule: uske 2 ya zyada DFS bachche hon.

## 9. Complexity
- Time: **O(V + E)**. Har area ek baar, har sadak ek baar (dono taraf se).
- Space: O(V) disc, low + recursion stack.

2,000 crore kadam ki jagah **2 lakh**. Bahut lambe graph pe Python ka recursion limit badhao (`sys.setrecursionlimit`) ya apna stack wala DFS likho.

Yeh low-link wala tareeka Robert Tarjan ka hai (source: R. E. Tarjan, "A note on finding the bridges of a graph", Information Processing Letters, 1974).

## 10. Kahan use hota hai
- Network: kaunsa ek cable kata toh aadha office offline. Wahan doosra (backup) cable lagao.
- Sadak / rail network: kaunsa pul ya track single point of failure hai.
- Bijli grid, pipelines: ek line pe poora area latka hai kya?

## 11. Practice
- [LeetCode 1192: Critical Connections in a Network](https://leetcode.com/problems/critical-connections-in-a-network/)
- [LeetCode 1568: Minimum Number of Days to Disconnect Island](https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/)
- [CSES 2076: Necessary Roads](https://cses.fi/problemset/task/2076)
- [CSES 2077: Necessary Cities](https://cses.fi/problemset/task/2077)

## 12. Project
[Flood Road Checker](https://www.confuse-coder.site/projects/28_flood_road_checker): shehar ka naqsha do, saari critical sadkein nikalo, aur har ek ke liye batao ki tooti toh kaun kate. Tum sirf `find_bridges()` likhoge.
