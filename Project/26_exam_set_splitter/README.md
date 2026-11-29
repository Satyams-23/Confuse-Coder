# Exam Set Splitter (Bipartite Graph / BFS 2-coloring)
*@confuse__coder · Graphs EP 11 (Bipartite graph) ka project*

Reel mein mere code ne bola 2 paper set kaafi, phir bhi bench-mates Riya aur Sam dono ko Set A mila. Ab tum woh code likho jo sahi NAHI bole, aur saboot bhi de.

**Tum sirf ek function likhoge:** `two_sets()` in `starter.py` (ya `starter.cpp`).

---

## Problem
- Input: bachchon ke naam, aur pairs `(a, b)` jo ek dusre ki copy kar sakte hain.
- Output:
  - 2 set kaafi hain → `(True, {naam: "A" ya "B"})`, har pair alag set mein
  - kaafi nahi → `(False, [odd loop])`, jaise `["Riya", "Kabir", "Sam"]`. Yahi saboot hai ki 2 set kabhi nahi chalenge.
- Ready file 4 class chalati hai: reel ki class, Sam ki seat badalne ke baad, do alag room (Room 2 mein triangle), aur 3x3 bench grid. Har class pe reel wala buggy code bhi chalta hai, jo hamesha HAAN bolta hai.

## Reel se connection
| Reel | Code |
|---|---|
| Pehle bachche ko Set A | `color[s] = 0` |
| Padosi ko ulta set | `color[v] = 1 - color[u]` |
| Riya ki baari, Sam bhi A | `color[v] == color[u]` → NAHI |
| Kabir, Riya, Sam = odd loop | `parent` se loop nikalna |
| Bug: same-set check hi nahi | `buggy_two_sets()` in ready file |

## Files
| Folder | Ready file | Tumhara kaam | Answer |
|---|---|---|---|
| `python/` | `exam.py` | `starter.py` | `solution.py` |
| `cpp/` | `exam.h` | `starter.cpp` | `solution.cpp` |

## Run
```bash
cd python
python starter.py
python test_exam.py starter     # 9 tests
```
```bash
cd cpp
g++ -std=c++17 starter.cpp -o starter && ./starter
```

## Expected output
```
=== Reel ki class ===
  NAHI, odd loop: Riya -> Kabir -> Sam -> Riya
  reel wala buggy code: HAAN -> GALAT (Riya-Sam same set / bina set)

=== Sam ki seat badli ===
  HAAN, 2 set kaafi
  Set A: Aditi, Dev, Riya, Sam, Tara
  Set B: Arjun, Kabir, Meera
  reel wala buggy code: HAAN -> theek

=== Do room (Room 2 mein triangle) ===
  NAHI, odd loop: Farhan -> Esha -> Gita -> Farhan
  reel wala buggy code: HAAN -> GALAT (Esha-Farhan, Farhan-Gita, Gita-Esha same set / bina set)

=== 3x3 bench grid ===
  HAAN, 2 set kaafi
  Set A: S00, S02, S11, S20, S22
  Set B: S01, S10, S12, S21
  reel wala buggy code: HAAN -> theek
```
Python aur C++ ka output bilkul same hai.

## Hint
- Sirf bachcha 0 se BFS mat karo. "Do room" wali class mein Room 2 tak BFS pahunchega hi nahi. Har bachche se shuru karo jiska rang abhi `-1` hai.
- Loop ke liye: BFS mein `parent[v] = u` yaad rakho. Conflict `u–v` pe, dono se parent ke raaste upar chadho. Jahan raaste milte hain, wahan tak ka `u` wala raasta + ulta `v` wala raasta = loop. Dono ka rang same tha, isliye loop ki length odd aati hai.

## Level up
- Teen set (A, B, C) do: graph 3-coloring. Chhoti class pe backtracking se try karo. Bade graph pe yeh NP-complete hai.
- Asli seating plan grid se pairs khud banao (bagal + aage-peeche + diagonal). Diagonal jodte hi grid bipartite kyun nahi rehta?
- DFS version likho aur dono ka loop compare karo.
