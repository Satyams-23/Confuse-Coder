# Flood Road Checker (Bridges in a Graph / Tarjan)
*@confuse__coder · Graphs EP 12 (Bridges in a graph) ka project*

Reel mein mere code ne bola koi sadak critical nahi, aur agle din pul toota. Ab tum woh code likho jo flood se pehle sahi sadkein pakde.

**Tum sirf ek function likhoge:** `find_bridges()` in `starter.py` (ya `findBridges()` in `starter.cpp`).

---

## Problem
- Input: shehar ke areas, aur sadkein `(a, b)` (dono taraf chalti hain).
- Output: saari **bridge** sadkein. Bridge = woh sadak jo tooti, toh koi area baaki shehar se kat jaayega.
- Har bridge ek sorted tuple: `("College", "Station")`, chhota naam pehle (`roads_key()` ready hai).
- Ready file 4 naqshe chalati hai, aur har bridge ke liye batati hai ki toota toh kaun kate. Har naqshe pe reel wala buggy code bhi chalta hai, jo hamesha 0 bolta hai.

## Reel se connection
| Reel | Code |
|---|---|
| Pahunchte hi token do | `disc[u] = timer` |
| Doosre raaste se sabse purana token | `low[u]` |
| low neeche wale ka > token upar wale ka | `low[v] > disc[u]` → bridge |
| Jis sadak se aaye, woh gino mat | `if rid == came_by: continue` |
| Bug: parent skip hi nahi | `buggy_bridges()` in ready file |

## Files
| Folder | Ready file | Tumhara kaam | Answer |
|---|---|---|---|
| `python/` | `roads.py` | `starter.py` | `solution.py` |
| `cpp/` | `roads.h` | `starter.cpp` | `solution.cpp` |

## Run
```bash
cd python
python starter.py
python test_roads.py starter     # 9 tests
```
```bash
cd cpp
g++ -std=c++17 starter.cpp -o starter && ./starter
```

## Expected output
```
=== Reel ka shehar ===
  BRIDGE College - Station  -> toota toh kate: College, Ghat, Mandir, School
  BRIDGE Ghat - Mandir  -> toota toh kate: Ghat
  reel wala buggy code: 0 bridge

=== Ghat-School nayi sadak ===
  BRIDGE College - Station  -> toota toh kate: College, Ghat, Mandir, School
  reel wala buggy code: 0 bridge

=== Nadi pe do pul ===
  BRIDGE Ghat - Mandir  -> toota toh kate: Ghat
  reel wala buggy code: 0 bridge

=== Do alag shehar ===
  BRIDGE Rampur-1 - Rampur-2  -> toota toh kate: Rampur-2, Rampur-3
  BRIDGE Rampur-2 - Rampur-3  -> toota toh kate: Rampur-3
  reel wala buggy code: 0 bridge
```
Python aur C++ ka output bilkul same hai.

## Hint
- "Nadi pe do pul" wale naqshe mein Station aur College ke beech **do** sadkein hain. Agar tum parent **area** skip karoge, toh doosra pul bhi skip ho jaayega aur code galti se use bridge bolega. Isliye parent area nahi, **jis sadak se aaye uska id** skip karo. `build_adj()` har padosi ke saath `road_id` deta hai.
- "Do alag shehar" ke liye sirf area 0 se DFS mat karo. Har area se shuru karo jiska `disc` abhi 0 hai.

## Level up
- **Articulation point** (area hi band ho jaaye, jaise Station): rule `low[v] >= disc[u]`, aur root ke liye "2 ya zyada DFS bachche". `find_cut_areas()` likho.
- Recursion ke bina (apna stack) DFS likho, taaki 1 lakh area ki seedhi line pe bhi na gire.
- Har bridge ke liye "kitne log kate" gino (har area ki aabadi do) aur sabse khatarnak pul pehle print karo.
