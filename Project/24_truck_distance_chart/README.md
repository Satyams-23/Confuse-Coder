# Truck Distance Chart (Floyd-Warshall)
*@confuse__coder · Graphs EP 10 (Floyd-Warshall) ka project*

Reel mein mere chart ne Delhi se Mumbai 1,475 km bataya, par Delhi se Ahmedabad "koi raasta nahi". Ab tum woh Floyd-Warshall likho jo poora deewar wala chart sahi bhare.

**Tum sirf ek function likhoge:** `floyd_warshall()` in `starter.py` (ya `starter.cpp`).

---

## Problem
- Input: shaharon ki list, aur sadkein `(se, tak, km)`. Ready file dono taraf wali sadak ko do one-way edges bana deti hai.
- Output: `(d, nxt)`
  - `d[i][j]` = shahar i se j ki sabse chhoti doori (na pahunche toh `INF`)
  - `nxt[i][j]` = i se j jaate waqt agla shahar, taaki poora raasta print ho sake
- Ready file chart print karti hai, raasta dikhati hai, aur reel wala galat order (i, j, k) bhi chalati hai. Galat khaanon pe `X` lagta hai.
- Ek dataset mein cashback wali one-way sadak hai. Wahan kisi shahar ki khud tak doori minus ho jaati hai: paise chhaapne wala loop.

## Reel se connection
| Reel | Code |
|---|---|
| Shuru mein sirf seedhi sadak, baaki infinity | `d` mein edges, baaki `INF` |
| Har shahar ki baari, beech wala banne ki | `for k in range(n)` (sabse bahar) |
| i se k, plus k se j, chhota? update | `d[i][k] + d[k][j] < d[i][j]` |
| Bug: pehle jodi pakdi, phir beech wala | output ki "galat order (i, j, k)" table |
| Khud tak doori minus = loop | `d[i][i] < 0` |

## Files
| Folder | Ready file | Tumhara kaam | Answer |
|---|---|---|---|
| `python/` | `chart.py` | `starter.py` | `solution.py` |
| `cpp/` | `chart.h` | `starter.cpp` | `solution.cpp` |

## Run
```bash
cd python
python starter.py
python test_chart.py starter     # 9 tests
```
```bash
cd cpp
g++ -std=c++17 starter.cpp -o starter && ./starter
```

## Expected output
```
=== Reel ka NH 48 ===
                AHM    AJM    DEL    JAI    MUM    UDA
  Ahmedabad       0    530    945    665    530    260
  Ajmer         530      0    415    135  1,060    270
  Delhi         945    415      0    280  1,475    685
  Jaipur        665    135    280      0  1,195    405
  Mumbai        530  1,060  1,475  1,195      0    790
  Udaipur       260    270    685    405    790      0
  Delhi -> Mumbai: 1,475 km via Delhi > Jaipur > Ajmer > Udaipur > Ahmedabad > Mumbai
  galat order (i, j, k): 2 khaane galat  (X = galat)
                AHM    AJM    DEL    JAI    MUM    UDA
  Ahmedabad       0    530    X--    665    530    260
  Ajmer         530      0    415    135  1,060    270
  Delhi         X--    415      0    280  1,475    685
  Jaipur        665    135    280      0  1,195    405
  Mumbai        530  1,060  1,475  1,195      0    790
  Udaipur       260    270    685    405    790      0

=== West India network ===
                AHM    AJM    DEL    JAI    JOD    MUM    SUR    UDA    VAD
  Ahmedabad       0    530    945    665    450    545    260    260    110
  Ajmer         530      0    415    135    200  1,075    790    270    640
  Delhi         945    415      0    280    615  1,490  1,205    685  1,055
  Jaipur        665    135    280      0    335  1,210    925    405    775
  Jodhpur       450    200    615    335      0    995    710    250    560
  Mumbai        545  1,075  1,490  1,210    995      0    285    805    435
  Surat         260    790  1,205    925    710    285      0    520    150
  Udaipur       260    270    685    405    250    805    520      0    370
  Vadodara      110    640  1,055    775    560    435    150    370      0
  Delhi -> Surat: 1,205 km via Delhi > Jaipur > Ajmer > Udaipur > Ahmedabad > Vadodara > Surat
  galat order (i, j, k): 14 khaane galat  (X = galat)
                AHM    AJM    DEL    JAI    JOD    MUM    SUR    UDA    VAD
  Ahmedabad       0    530    X--    665    450    X--    260    260    110
  Ajmer         530      0    415    135    200    X--    790    270    640
  Delhi         X--    415      0    280    615    X--  1,205    685  1,055
  Jaipur        665    135    280      0    335    X--    925    405    775
  Jodhpur       450    200    615    335      0    X--    710    250    560
  Mumbai        X--    X--    X--    X--    X--      0    285    X--    435
  Surat         260    790  1,205    925    710    285      0    520    150
  Udaipur       260    270    685    405    250    X--    520      0    370
  Vadodara      110    640  1,055    775    560    435    150    370      0

=== Cashback wali one-way sadak ===
  PAISE CHHAAPNE KI MACHINE!
  khud tak doori minus: Ahmedabad, Mumbai  (yeh shahar loop mein hain)
```
Python aur C++ ka output bilkul same hai.

## Hint
- `k` wala loop sabse bahar. Jab `k` ki baari khatam hoti hai, har jodi ka woh raasta pakka ho jaata hai jo sirf pehle `k` shaharon se guzarta hai.
- Raasta chahiye toh update ke saath `nxt[i][j] = nxt[i][k]` likho: i se j jaana ho toh pehla kadam wahi jo i se k ka pehla kadam.
- C++ mein `INF + kuch` overflow karega. Add karne se pehle check karo dono `INF` nahi hain.

## Level up
1. Sirf haan/naa chart banao (Warshall): "kya i se j pahunch sakte hain?" `d` ki jagah `bool` aur `+` ki jagah `and`.
2. Loop wale shahar ke liye "kahin bhi jao, doori minus infinity" wale saare khaane nikaalo (jo i loop shahar tak pahunche aur loop shahar se j tak).
3. LeetCode 1334: har shahar se kitne shahar ek limit ke andar? Sabse kam padosi wala shahar dhoondo.
