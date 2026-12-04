# Multi-source BFS (Rotting Oranges)
*@confuse__coder · Graphs EP 14 · Reel: code bola peti 7 din mein sadegi, peti 4 din mein sad gayi*

---

## 1. Idea in one line
Jab cheez ek saath kai jagah se phailti hai, toh saare shuruaati points ek saath queue mein daalo aur ek hi BFS chalao.

## 2. Problem
Kehte hain, ek sada aam poori peti sada deta hai. Har din, har sada aam apne **aage, peeche, upar, neeche** wale fresh aam ko sada deta hai (diagonal nahi).

Sawaal: **poori peti sadne mein kitne din?** Koi aam kabhi nahi sad sakta toh jawab `-1`. Interview mein yahi sawaal hai: LeetCode 994, Rotting Oranges. Hum aam le rahe hain.

Reel ki peti (`R` = sada, `f` = fresh, code rows/cols 0 se ginta hai):
```text
R f f f f f
f f f f f f
f f f f f f
f f f f f R
```
4 line, 6 khaane, 24 aam. Do sade: upar-left kona `(0,0)` aur neeche-right kona `(3,5)`. Sahi jawab **4 din**.

## 3. Seedha tareeka (brute force)
Har din poori peti dekho: kaun sa fresh aam kisi sade aam ke bagal mein hai? Unhe sada do. Koi naya nahi sada toh ruk jao.

Har din poori grid scan = O(din · R · C). Cold storage socho, 1000 line × 1000 khaane = **10 lakh aam**, sada aam ek kone mein. Phailne mein 1,998 din lagte hain:
**1,998 × 10,00,000 ≈ 200 crore kadam.** (CSES 1194 Monsters mein grid itna hi bada hota hai: n, m ≤ 1000.)

## 4. Multi-source BFS
BFS (EP 02) yaad hai? Queue mein daalo, ek ek layer bahar phailo. Yahan **har layer = ek din**.

Farak sirf shuruaat mein hai:
1. Poori peti ek baar ghoomo. **Saare** sade aam queue mein daalo `(r, c, din=0)`. Fresh aam gin lo.
2. BFS: queue se nikaalo, har fresh padosi ko turant sada mark karo, queue mein `din + 1` ke saath daalo.
3. Fresh bacha? `-1`. Warna sabse bada din = jawab.

Kyun kaam karta hai? Queue mein pehle saare din-0 wale hain, phir saare din-1 wale, phir din-2. Har aam tak **sabse paas wale** sade aam ki lehar pehle pahunchti hai, ek hi BFS mein.

<!-- viz -->

## 5. Dry run
Dono kone queue mein ek saath. Har din kitne naye aam sade:

| Din | Naye sade | Kaun |
|---|---|---|
| 1 | 4 | dono kone ke 2-2 padosi |
| 2 | 6 | lehrein andar badhi |
| 3 | 8 | beech ke paas |
| 4 | 4 | aakhri 4, lehrein beech mein mili |

4 + 6 + 8 + 4 = 22 = saare fresh aam. Jawab **4 din**.

## 6. Code
```python
from collections import deque

def rot_days(peti):
    g = [list(row) for row in peti]
    R, C = len(g), len(g[0])
    q, fresh = deque(), 0
    for r in range(R):
        for c in range(C):
            if g[r][c] == "R":
                q.append((r, c, 0))      # sab ek saath
            elif g[r][c] == "f":
                fresh += 1
    days = 0
    while q:
        r, c, d = q.popleft()
        days = max(days, d)
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == "f":
                g[nr][nc] = "R"
                fresh -= 1
                q.append((nr, nc, d + 1))
    return -1 if fresh else days

print(rot_days(["Rfffff", "ffffff", "ffffff", "fffffR"]))  # 4
```

```cpp
int rotDays(vector<string> g) {
    int R = g.size(), C = g[0].size(), fresh = 0, days = 0;
    deque<tuple<int, int, int>> q;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            if (g[r][c] == 'R') q.push_back({r, c, 0});
            else if (g[r][c] == 'f') fresh++;
        }
    int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
    while (!q.empty()) {
        auto [r, c, d] = q.front(); q.pop_front();
        days = max(days, d);
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
            if (g[nr][nc] != 'f') continue;
            g[nr][nc] = 'R'; fresh--;
            q.push_back({nr, nc, d + 1});
        }
    }
    return fresh ? -1 : days;
}
```

## 7. Reel ka bug: pehla sada aam milte hi BFS
Mera code peti ghoom raha tha, aur **pehla** sada aam milte hi wahin se poora BFS chala diya:
```python
for r in range(R):
    for c in range(C):
        if g[r][c] == "R":
            q = deque([(r, c, 0)])   # sirf yeh ek!
            days = max(days, bfs(q, g))
```
Upar wale aam ne akele hi poori peti sada di. Neeche wale ki baari aayi, toh sadane ko kuch bacha hi nahi. Sabse door wala aam `(3,4)`, upar wale kone se 7 kadam door. Code bola **7 din**.

Par asli peti mein neeche wala aam bhi pehle din se sada raha hai, saath saath. Fix ek line ka hai: BFS chalane se pehle **saare** sade aam queue mein daalo, phir ek BFS.

Crash nahi hota, bas jawab chupke se bada aata hai. Jitne zyada sade aam door door, utna galat.

## 8. Edge cases
- **Khaali khaanon se ghira aam:** woh kabhi nahi sadega. Fresh count bacha toh `-1`.
- **Shuru se koi fresh nahi:** jawab `0`.
- **Fresh hai par koi sada nahi:** queue khaali, fresh bacha, `-1`.
- Padosi ko queue mein daalte hi mark karo, nikaalte waqt nahi. Warna ek aam do baar queue mein jaa sakta hai.

## 9. Complexity
- Time: **O(R · C)**. Har aam ek baar queue mein, har aam ke 4 padosi check.
- Space: O(R · C) queue ke liye.

1000 × 1000 pe 200 crore kadam ki jagah **10 lakh** aam, har ek ek baar.

## 10. Kahan use hota hai
- **Nearest fire station / hospital:** saare stations ek saath queue mein, ek BFS se har ghar ka sabse paas wala station.
- **01 Matrix, Walls and Gates:** har khaane se sabse paas ka target kitna door.
- **Aag, flood, virus spread:** kai jagah se ek saath phailti cheez kab kahan pahunchegi.
- Games: saare dushman (monsters) ek saath chal rahe hain, player kahan safe hai (CSES Monsters).

## 11. Practice
- [LeetCode 994: Rotting Oranges](https://leetcode.com/problems/rotting-oranges/)
- [LeetCode 542: 01 Matrix](https://leetcode.com/problems/01-matrix/)
- [LeetCode 1162: As Far from Land as Possible](https://leetcode.com/problems/as-far-from-land-as-possible/)
- [LeetCode 286: Walls and Gates](https://leetcode.com/problems/walls-and-gates/)
- [CSES 1194: Monsters](https://cses.fi/problemset/task/1194)

## 12. Project
[Mandi Peti Timer](https://www.confuse-coder.site/projects/31_mandi_peti_timer): peti ka grid do, din-by-din peti dekho, aur batao kitne din mein sadegi. Tum sirf `rot_days()` likhoge.
