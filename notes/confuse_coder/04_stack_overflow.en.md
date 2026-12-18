# Stack Overflow
*@confuse__coder · Recursion EP 04 · Reel: a one-character mistake, the whole program crashes*

---

## 1. What is the problem?
The factorial code passes every test: `fact(5) = 120`, `fact(3) = 6`. Then someone calls `fact(0)` and the program **crashes**.

---

## 2. The concept in simple words
Every function call = one **plate** in memory. The pile of plates = the **Call Stack** (EP 03).
If calls keep coming and never return → the pile crosses its limit → **Stack Overflow**.
Writing a base case isn't enough: it must be **reachable for every input**.

---

## 3. The code: bug and fix
```cpp
int fact(int n) {
    if (n == 1) return 1;        // BUG: fact(0) will never stop here
    return n * fact(n - 1);
}
```
```cpp
int fact(int n) {
    if (n <= 1) return 1;        // FIX: just one character, == to <=
    return n * fact(n - 1);
}
```

---

<!-- viz -->

## 4. Dry run: fact(0) in the buggy version
```
fact(0)  → 0 == 1? no → fact(-1)
fact(-1) → fact(-2)
fact(-2) → fact(-3)
...  1 never comes, the plates keep piling up → CRASH
```
After the fix: `fact(0)` → `0 <= 1` → return 1. (In maths too, 0! = 1.)

---

## 5. Interview gotchas
1. **Tests pass ≠ the code is right.** Think about edge inputs: 0, negative, empty, one element.
2. **A very big n** (like 1 million) can overflow even with a correct base case: stack depth is limited. Then think of a loop or tail recursion.
3. In **Python** this shows up as `RecursionError: maximum recursion depth exceeded` (default limit ~1000).
