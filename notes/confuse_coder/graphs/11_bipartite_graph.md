# Bipartite Graph Check (2-Coloring with BFS)
*@confuse__coder · Graphs EP 11 · Reel: code bola 2 set kaafi, phir bhi Riya aur Sam dono ko Set A*

Kya sabko do group mein baant sakte ho, taaki har jodi alag group mein ho? BFS se rang bharo. Padosi ka rang same mila, toh jawab NAHI.

---

## 1. Problem (exam hall, do paper set)
Exam hall mein do paper set hain: **A** aur **B**. Rule ek: jo do bachche ek dusre ki copy kar sakte hain, unka set alag hona chahiye.

Kya 2 set kaafi hain? 30 bachche hon toh har ek ko A ya B dene ke 2^30 = 1,07,37,41,824 tareeke. Sab try karna bekaar hai.

Graph banao:
- Bachcha = node
- "Copy kar sakte" = edge (dono taraf)

Reel ki class (code bachchon ko **alphabetical** number deta hai):
```
Aditi–Arjun, Aditi–Meera, Arjun–Dev, Meera–Tara,
Dev–Kabir, Tara–Kabir, Kabir–Riya, Kabir–Sam,
Riya–Sam   (Riya + Sam ek hi bench, Kabir dono ke aage)
```

## 2. Idea: rang ulta karte jao
Pehle bachche ko Set A. Uske saare padosi Set B. Unke padosi phir A. **Har kadam pe rang ulta.**

Agar kabhi koi padosi pehle se rang wala mile, aur uska rang **tumhare jaisa** ho, toh 2 set kaafi nahi.

Is tarah ke graph ko **bipartite** kehte hain: nodes do group mein bant jaate hain, aur har edge ek group se dusre group jaati hai.

## 3. Code
```python
from collections import deque

def two_sets(adj, n):
    color = [-1] * n
    for s in range(n):              # har alag hissa
        if color[s] != -1:
            continue
        color[s] = 0                # Set A
        q = deque([s])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if color[v] == -1:
                    color[v] = 1 - color[u]   # ulta set
                    q.append(v)
                elif color[v] == color[u]:
                    return False, (u, v)      # NAHI
    return True, color
```
Reel ki class pe output:
```
NAHI: Riya - Sam same set
```

<!-- viz -->

## 4. Dry run (BFS Aditi se)
| Kadam | Kisne rang diya | Rang |
|---|---|---|
| 1 | shuru | Aditi A |
| 2 | Aditi | Arjun B, Meera B |
| 3 | Arjun, Meera | Dev A, Tara A |
| 4 | Dev | Kabir B |
| 5 | Kabir | Riya A, Sam A |
| 6 | Riya ki baari | padosi Sam bhi A → **NAHI** |

Kabir tak do raaste aaye (Dev se aur Tara se), aur dono ne B hi bola. Woh 6 bachchon ka gol loop tha: Aditi, Arjun, Dev, Kabir, Tara, Meera. **Even loop: A, B, A, B, A, B, koi jhagda nahi.**

Kabir, Riya, Sam teen ka loop hai. Teen bachche aur do set: koi na koi do, same set mein aayenge hi.

## 5. Rule: odd loop
- Graph mein **odd length ka loop** hai → 2 set kabhi kaafi nahi.
- Koi odd loop nahi → hamesha kaafi (bipartite).

Yeh baat Dénes Kőnig ne 1936 mein apni kitaab *Theorie der endlichen und unendlichen Graphen* (pehli graph theory textbook) mein likhi.

## 6. Reel ka bug: conflict check hi nahi
Mere code mein `if color[v] == -1` wala hissa tha, par `elif` wali line thi hi nahi:
```python
for v in adj[u]:
    if color[v] == -1:
        color[v] = 1 - color[u]
        q.append(v)
    # elif color[v] == color[u]: return False   ← missing
return True
```
Riya ki baari aayi, padosi Sam pehle se rang wala tha. Code ne bas aage badh liya, kisi ne dekha hi nahi ki rang same hai. Isliye yeh code **har graph pe HAAN** bolta hai, kabhi NAHI nahi.

Doosri common galti: sirf node 0 se BFS. Agar class do alag room mein hai (graph disconnected), toh dusre room ka odd loop chhoot jaata hai. Isliye upar wale code mein `for s in range(n)` hai, jaise Number of Islands mein har island se DFS.

## 7. Invigilator kya kare?
- Sam ki seat badlo (Riya–Sam edge hat gayi) → ab 2 set chal jaate hain.
- Ya teesra set do (Set C). Teen ya zyada set wala sawaal graph coloring hai, jo bahut mushkil problem hai.

## 8. Complexity
- Time: **O(V + E)**. Har bachcha ek baar queue mein, har jodi ek baar (dono taraf se) check.
- Space: O(V) color array + queue.

107 crore tareeke try karne ki jagah, ek BFS chakkar.

## 9. Kahan use hota hai
- Job matching: log ek taraf, jobs dusri taraf.
- Doctor aur patient, students aur courses, users aur movies.
- Matching algorithms (jaise Hopcroft–Karp) isi do-taraf wale graph pe chalte hain.

## 10. Practice
- [LeetCode 785: Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/)
- [LeetCode 886: Possible Bipartition](https://leetcode.com/problems/possible-bipartition/)
- [LeetCode 1042: Flower Planting With No Adjacent](https://leetcode.com/problems/flower-planting-with-no-adjacent/)
- [CSES 1668: Building Teams](https://cses.fi/problemset/task/1668)

## 11. Project
[Exam Set Splitter](https://www.confuse-coder.site/projects/26_exam_set_splitter): copy-pairs do, har bachche ka Set A/B print karo, aur 2 set na chalein toh woh odd loop dikhao (Kabir → Riya → Sam → Kabir). Tum sirf `two_sets()` likhoge.
