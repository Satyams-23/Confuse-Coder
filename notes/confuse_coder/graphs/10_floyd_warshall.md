# Floyd-Warshall Algorithm (All-Pairs Shortest Path)
*@confuse__coder · Graphs EP 10 · Reel: Delhi se Mumbai 1,475 km, par Delhi se Ahmedabad koi raasta nahi*

Har shahar se har shahar ki sabse chhoti doori, ek hi chart mein. Teen loop, ek rule, aur loops ka order hi poora algorithm hai.

---

## 1. Problem (NH 48 ka deewar wala chart)
Ek transport company ke truck sirf NH 48 pe chalte hain. Unhe ek chart chahiye: har shahar se har shahar, kitne km.
```
Delhi – Jaipur      280
Jaipur – Ajmer      135
Ajmer – Udaipur     270
Udaipur – Ahmedabad 260
Ahmedabad – Mumbai  530
```
Sadkein dono taraf chalti hain. 6 shahar = 36 khaane. Code shaharon ko **alphabetical** number deta hai: Ahmedabad 0, Ajmer 1, Delhi 2, Jaipur 3, Mumbai 4, Udaipur 5.

Har shahar se alag Dijkstra bhi chalega. Floyd-Warshall wahi kaam 4 line mein karta hai, aur negative sadak se bhi nahi darta.

## 2. Idea: har shahar ki baari, beech wala banne ki
Shuru mein chart mein sirf seedhi sadak. Baaki sab infinity.

Phir har shahar `k` ki ek baari aati hai. Sawaal ek: **kya k se hokar jaana chhota padega?**
```
d[i][k] + d[k][j] < d[i][j]  →  d[i][j] = d[i][k] + d[k][j]
```
`k` = beech wala shahar. Uski baari mein saari jodiyan (i, j) check hoti hain.

## 3. Code
```python
INF = float("inf")

def floyd_warshall(n, edges):
    d = [[0 if i == j else INF for j in range(n)]
         for i in range(n)]
    for u, v, w in edges:
        d[u][v] = min(d[u][v], w)
    for k in range(n):          # beech wala: SABSE BAHAR
        for i in range(n):
            for j in range(n):
                if d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
    return d
```
```cpp
for (int k = 0; k < n; k++)
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (d[i][k] < INF && d[k][j] < INF
                && d[i][k] + d[k][j] < d[i][j])
                d[i][j] = d[i][k] + d[k][j];
```

<!-- viz -->

## 4. Dry run (k alphabetical order mein)
| Beech wala (k) | Naye khaane |
|---|---|
| Ahmedabad | Udaipur – Mumbai = 260 + 530 = 790 |
| Ajmer | Jaipur – Udaipur = 135 + 270 = 405 |
| Delhi | kuch nahi |
| Jaipur | Delhi – Ajmer = 415, Delhi – Udaipur = 280 + 405 = 685 |
| Mumbai | kuch nahi |
| Udaipur | Delhi – Ahmedabad = 945, Delhi – Mumbai = 685 + 790 = 1,475, aur baaki |

Dhyan do: Jaipur ki baari mein 405 wala khaana kaam aaya, jo **Ajmer ki baari** mein bhara tha. Har baari pichhli baari ka kaam use karti hai.

Final Delhi row: Jaipur 280, Ajmer 415, Udaipur 685, Ahmedabad 945, Mumbai 1,475.

## 5. Reel ka bug: loops ka order
Mera code: teen loop wahi, rule wahi, bas order alag. `k` sabse andar.
```python
for i in range(n):
    for j in range(n):
        for k in range(n):      # galat: k andar
            ...
```
Matlab: pehle jodi pakdi, phir uske liye beech wala dhoondha. Chart row by row bhara gaya.
- Ahmedabad ki row sabse pehle bhari, jab baaki chart khaali tha.
- Ahmedabad se Delhi? Padosi Udaipur aur Mumbai, dono ko abhi Delhi ka pata hi nahi. Likh diya: **koi raasta nahi**.
- Woh khaana dobara kabhi khula hi nahi.
- Delhi se Mumbai baad mein aaya. Tab tak Ajmer ki row taiyaar thi: 415 + 1,060 = **1,475**, sahi.

Isliye ek hi chart mein Mumbai tak raasta hai, par beech wale Ahmedabad tak nahi. Is graph pe sirf Delhi ↔ Ahmedabad galat hai, baaki 34 khaane sahi. Galti chhoti dikhti hai, isliye pakadna mushkil hai.

**Fix:** `for k` ko sabse upar le jao.

## 6. k bahar kyun sahi hai
Jab shahar 0 se k tak ki baariyan khatam hoti hain, har jodi (i, j) ka woh sabse chhota raasta chart mein hai jo beech mein sirf shahar 0..k use karta hai.

Agli baari (k + 1) ko bas ek sawaal poochna hai: kya k + 1 se hokar jaana behtar hai? Dono hisse (i → k+1, k+1 → j) pehle se sahi hain. Aakhri baari ke baad saare shahar beech wale ban chuke, toh chart poora sahi.

`k` andar ho toh yeh guarantee toot jaati hai: kisi jodi ka faisla tab ho jaata hai jab uske hisse abhi bhare hi nahi.

## 7. Negative sadak aur loop
- Negative edge (EP 09 wala cashback) chalega, bas negative cycle nahi honi chahiye.
- Run ke baad agar kisi shahar ki **khud tak doori minus** ho (`d[i][i] < 0`), toh woh shahar ek negative loop mein hai: paise chhaapne wali machine.

## 8. Complexity aur kab use karein
- Time **O(V³)**, space O(V²). 6 shahar = 216 check. 750 shahar = 750³ ≈ 42 crore check, C++ mein kuch second.
- Chhote/dense graph (V ~ 400-500 tak) aur saari jodiyan chahiye: Floyd-Warshall.
- Ek source, bada sparse graph: Dijkstra (negative edge ho toh Bellman-Ford).

| Algorithm | Kya deta hai | Time |
|---|---|---|
| Dijkstra | ek source, non-negative | O(E log V) |
| Bellman-Ford | ek source, negative OK | O(V·E) |
| Floyd-Warshall | saari jodiyan, negative OK | O(V³) |

## 9. History
- Robert Floyd, "Algorithm 97: Shortest Path", Communications of the ACM, 1962.
- Stephen Warshall, "A Theorem on Boolean Matrices", Journal of the ACM, 1962: wahi trick, sirf haan/naa ke liye (raasta hai ya nahi). Isse transitive closure kehte hain.

## 10. Practice
- [LeetCode 1334: Find the City With the Smallest Number of Neighbors at a Threshold Distance](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/)
- [LeetCode 1462: Course Schedule IV](https://leetcode.com/problems/course-schedule-iv/) (Warshall, haan/naa)
- [LeetCode 2976: Minimum Cost to Convert String I](https://leetcode.com/problems/minimum-cost-to-convert-string-i/)
- [CSES 1672: Shortest Routes II](https://cses.fi/problemset/task/1672)

## 11. Project
[Truck Distance Chart](https://www.confuse-coder.site/projects/24_truck_distance_chart): sadkein do, poora deewar wala chart print karo, kisi bhi do shahar ka raasta dikhao, galat order wala chart side by side, aur cashback loop pakdo. Tum sirf `floyd_warshall()` likhoge.
