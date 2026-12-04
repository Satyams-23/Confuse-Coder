# Mandi Peti Timer (Multi-source BFS / Rotting Oranges)
*@confuse__coder · Graphs EP 14 (Multi-source BFS) ka project*

Reel mein mera code bola peti 7 din mein sadegi, jabki woh 4 din mein sad gayi. Ab tum woh BFS likho jo sahi din gine.

**Tum sirf ek function likhoge:** `rot_days()` in `starter.py` (ya `rotDays()` in `starter.cpp`).

---

## Problem
- Input: peti ka grid. `R` = sada aam, `f` = fresh aam, `.` = khaali khaana.
- Har din, har sada aam apne aage, peeche, upar, neeche wale fresh aam ko sada deta hai (diagonal nahi).
- Output: kitne din mein **poori peti** sadegi. Koi aam kabhi nahi sadega toh `-1`.
- Ready file 5 petiyan chalati hai, har din ki peti print karti hai (seedha tareeka, har din scan), tumhara jawab, aur reel wala buggy code ka jawab.

## Reel se connection
| Reel | Code |
|---|---|
| Dono sade aam ek saath queue mein | `q.append((r, c, 0))` har `R` ke liye, BFS se pehle |
| Har layer = ek din | `(r, c, din)` tuple, padosi ko `din + 1` |
| Har aam sirf ek baar queue mein | padosi ko turant `'R'` mark karo |
| Khaali khaanon se ghira aam | fresh count bacha toh `-1` |
| Bug: pehla sada aam milte hi BFS | `buggy_days()` in ready file |

## Files
| Folder | Ready file | Tumhara kaam | Answer |
|---|---|---|---|
| `python/` | `peti.py` | `starter.py` | `solution.py` |
| `cpp/` | `peti.h` | `starter.cpp` | `solution.cpp` |

## Run
```bash
cd python
python starter.py
python test_peti.py starter     # 10 tests
```
```bash
cd cpp
g++ -std=c++17 starter.cpp -o starter && ./starter
```

## Expected output
```
=== Reel ki peti ===
  din 0: Rfffff  ffffff  ffffff  fffffR
  din 1: RRffff  Rfffff  fffffR  ffffRR
  din 2: RRRfff  RRfffR  RfffRR  fffRRR
  din 3: RRRRfR  RRRfRR  RRfRRR  RfRRRR
  din 4: RRRRRR  RRRRRR  RRRRRR  RRRRRR
  tumhara jawab: 4 din
  reel wala buggy code: 7 din

=== Pinned sawaal ===
  din 0: Rfff.f  fffff.  ffffff  fffffR
  din 1: RRff.f  Rffff.  fffffR  ffffRR
  din 2: RRRf.f  RRfff.  RfffRR  fffRRR
  din 3: RRRR.f  RRRfR.  RRfRRR  RfRRRR
  din 4: RRRR.f  RRRRR.  RRRRRR  RRRRRR
  tumhara jawab: -1 din
  reel wala buggy code: -1 din

=== Ek hi sada aam ===
  din 0: Rfffff  ffffff  ffffff  ffffff
  din 1: RRffff  Rfffff  ffffff  ffffff
  din 2: RRRfff  RRffff  Rfffff  ffffff
  din 3: RRRRff  RRRfff  RRffff  Rfffff
  din 4: RRRRRf  RRRRff  RRRfff  RRffff
  din 5: RRRRRR  RRRRRf  RRRRff  RRRfff
  din 6: RRRRRR  RRRRRR  RRRRRf  RRRRff
  din 7: RRRRRR  RRRRRR  RRRRRR  RRRRRf
  din 8: RRRRRR  RRRRRR  RRRRRR  RRRRRR
  tumhara jawab: 8 din
  reel wala buggy code: 8 din

=== Mandi ki lambi line ===
  din 0: RffffRffffR
  din 1: RRffRRRffRR
  din 2: RRRRRRRRRRR
  tumhara jawab: 2 din
  reel wala buggy code: 4 din

=== Koi sada nahi ===
  din 0: fff  fff
  tumhara jawab: -1 din
  reel wala buggy code: -1 din
```
Python aur C++ ka output bilkul same hai.

## Hint
- BFS shuru karne se **pehle** poori peti ek baar ghoomo: saare `R` queue mein, saare `f` gin lo.
- Padosi ko queue mein daalte hi `'R'` kar do, nikaalte waqt nahi. Warna ek aam do baar queue mein jaa sakta hai.
- "Pinned sawaal" mein buggy code bhi `-1` bolta hai, aur woh sahi hai. Bug sirf din ginne mein hai: "Mandi ki lambi line" mein woh 4 bolta hai, sahi 2.

## Level up
- **Din-by-din khud print karo:** apne BFS se har din kaunse aam sade, woh list banao. Ready file ke brute force se match karo.
- **01 Matrix (LeetCode 542):** har khaane se sabse paas ka `0` kitna door? Saare `0` ek saath queue mein, same trick.
- **Nearest fire station:** city grid mein kuch `F` (station) do. Har ghar ko uske sabse paas wale station ka number do.
