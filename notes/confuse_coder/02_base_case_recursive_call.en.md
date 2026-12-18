# Base Case + Recursive Call
*@confuse__coder · Recursion EP 02 · Reel: recursion has only 2 parts*

---

## 1. What is the problem?
You're on the 5th floor and want to reach the ground floor. Each time you go down only one floor.
The function needs to know two things: **keep going** and **when to stop**.

---

## 2. The concept in simple words
Every recursion has only **2 parts**:
- **Recursive Call** = the same work on a smaller input ("one floor down, keep going").
- **Base Case** = when to stop ("ground floor reached, done").

No base case → the function keeps calling itself → **crash** (Stack Overflow, EP 04).

---

## 3. The code, line by line
```cpp
void goDown(int n) {
    if (n == 0) return;   // BASE CASE: ground floor, stop
    cout << n << " ";     // print the current floor
    goDown(n - 1);        // RECURSIVE CALL: one floor down
}
```

| Part | Meaning |
|---|---|
| `if (n == 0) return;` | The base case. Always write it at the top |
| `cout << n` | Work done **before** the call runs on the way down |
| `goDown(n - 1)` | The input is shrinking, towards the goal |

---

<!-- viz -->

## 4. Dry run: goDown(3)
```
goDown(3) → print 3 → goDown(2)
goDown(2) → print 2 → goDown(1)
goDown(1) → print 1 → goDown(0)
goDown(0) → base case, return
```
Output: `3 2 1`

---

## 5. Interview gotchas
1. **Why the base case first?** If you write the recursive call first, you'll never reach the check.
2. **Every recursive call must move towards the base case.** Write `goDown(n + 1)` and you'll never hit 0.
3. **Twist (EP 03):** move the print **below** the call and the output flips. Why? The Call Stack.
