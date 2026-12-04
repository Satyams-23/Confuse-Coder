# Forward Circles (Strongly Connected Components / Kosaraju)
*@confuse__coder · Graphs EP 13 (Strongly Connected Components) ka project*

Reel mein mere code ne 8 dost ko ek hi group bol diya, jabki Gita ki baat Aman tak kabhi nahi pahunchti. Ab tum woh code likho jo sahi groups nikaale.

**Tum sirf ek function likhoge:** `find_groups()` in `starter.py` (ya `findGroups()` in `starter.cpp`).

---

## Problem
- Input: dost ke naam, aur forwards `(a, b)` = a, b ko forward karta hai (sirf one-way).
- Output: saare **groups**. Group = aise log jinme koi bhi baat shuru kare, woh ghoom ke har ek tak pahunche aur wapas aaye (strongly connected component).
- Jo kisi circle mein nahi, woh akela apna group hai.
- Ready file 4 datasets chalati hai, har group print karti hai, aur batati hai ki kaunsa group kis group ko forward karta hai. Har dataset pe reel wala buggy code bhi chalta hai.

## Reel se connection
| Reel | Code |
|---|---|
| Pehli DFS, kaam khatam → stack | `dfs1()` + `stack.append(u)` |
| Saare arrows ulte | `rg[v].append(u)` (ready `build()` deta hai) |
| Stack ke top se doosri DFS | `for u in reversed(stack)` |
| Doosri DFS ulte graph pe | `for v in rg[u]` |
| Bug: doosri DFS purane arrows pe | `buggy_groups()` in ready file |

## Files
| Folder | Ready file | Tumhara kaam | Answer |
|---|---|---|---|
| `python/` | `forwards.py` | `starter.py` | `solution.py` |
| `cpp/` | `forwards.h` | `starter.cpp` | `solution.cpp` |

## Run
```bash
cd python
python starter.py
python test_forwards.py starter     # 9 tests
```
```bash
cd cpp
g++ -std=c++17 starter.cpp -o starter && ./starter
```

## Expected output
```
=== Reel ka group ===
  GROUP: Aman, Bina, Chetan
  GROUP: Dev, Esha, Farhan
  GROUP: Gita, Harsh
  [Aman...] -> [Dev...] ko forward karta hai
  [Dev...] -> [Gita...] ko forward karta hai
  reel wala buggy code: 1 group

=== Harsh ne Aman ko bheja ===
  GROUP: Aman, Bina, Chetan, Dev, Esha, Farhan, Gita, Harsh
  reel wala buggy code: 1 group

=== Ek akela ===
  GROUP: Ravi, Sona
  GROUP: Tara
  [Ravi...] -> [Tara...] ko forward karta hai
  reel wala buggy code: 1 group

=== Do alag college ===
  GROUP: X-Asha, X-Babu
  GROUP: Y-Chris
  GROUP: Y-Dolly
  [Y-Chris...] -> [Y-Dolly...] ko forward karta hai
  reel wala buggy code: 2 group
```
Python aur C++ ka output bilkul same hai.

## Hint
- Pehli DFS **har** dost se shuru karo jo abhi tak nahi mila, sirf pehle dost se nahi. "Do alag college" yahi pakadta hai.
- Doosri DFS se pehle `seen` ko wapas `False` karna mat bhoolna.
- "Harsh ne Aman ko bheja" mein buggy code bhi 1 bolta hai, aur woh sahi hai. Par sirf kismat se: "Ek akela" mein woh Tara ko Ravi-Sona ke group mein jod deta hai.

## Level up
- **Tarjan's SCC:** ek hi DFS mein groups nikaalo (EP 12 wala `low` idea). Dono ka output same aana chahiye.
- **Condensation:** har group ko ek node banao. Ab graph mein koi circle nahi (DAG). Uska topological order print karo (EP 05).
- "Kam se kam kitne logon ko message bhejein ki sabko mil jaaye?" = condensation mein jin groups pe koi arrow nahi aata, unki ginti.
