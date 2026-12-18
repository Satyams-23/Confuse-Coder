# Recursion Tree
*@confuse__coder · Recursion EP 05 · Reel: why did fib(50) hang the laptop?*

---

## 1. What is the problem?
Three lines of Fibonacci code. `fib(5)` runs instantly, `fib(40)` takes a few seconds, `fib(50)` just shows loading.
No error, no crash, and the base case is right too. Still no answer.

---

## 2. The concept in simple words
Every recursive call is a **node**. When a function calls itself **twice**, its calls form a **tree**: that's the **recursion tree**.
The problem isn't recursion. The problem is that **the same sub-problem is solved again and again**, because the function doesn't remember that it already worked out that answer.

---

## 3. The code, line by line
```cpp
int fib(int n) {
    if (n <= 1) return n;              // base case: fib(0)=0, fib(1)=1
    return fib(n - 1) + fib(n - 2);    // TWO recursive calls
}
```

| Part | Meaning |
|---|---|
| `n <= 1` | The base case. With `<=`, both 0 and 1 stop here (remember EP 04?) |
| `fib(n - 1)` | Left branch |
| `fib(n - 2)` | Right branch |
| `+` | Adds only after both branches return |

---

<!-- viz -->

## 4. The recursion tree of fib(5)
```
                    fib(5)
                 /          \
            fib(4)            fib(3)  ← repeat
           /      \           /    \
       fib(3)    fib(2)    fib(2)  fib(1)
       /   \     /   \     /   \
   fib(2) fib(1) f(1) f(0) f(1) f(0)
   /   \
 f(1) f(0)
```
- Total calls: **15**
- `fib(3)` → **2 times**, `fib(2)` → **3 times**, `fib(1)` → **5 times**

| n | Total calls (naive) |
|---|---|
| 5 | 15 |
| 20 | 21,891 |
| 30 | 2,692,537 (~2.7 million) |
| 40 | 331,160,281 (~331 million) |
| 50 | ~40.7 billion |

Formula: `calls(n) = 2 · fib(n+1) − 1`

---

## 5. Sneak peek: the fix (next episode)
```cpp
long long memo[100];   // fill everything with -1 at the start

long long fib(int n) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];          // in the diary? return it directly
    return memo[n] = fib(n - 1) + fib(n - 2);   // not? work it out + write it down
}
```
Now each `n` is calculated only **once**: time **O(n)**, and `fib(50) = 12586269025` comes back instantly.
Note: `fib(50)` doesn't fit in an int, so we used `long long`.

---

## 6. Interview gotchas
1. **Time complexity of naive fib?** Usually stated as **O(2ⁿ)**. That's an upper bound. The tight bound is **O(φⁿ) ≈ O(1.618ⁿ)**. Mention both for a plus point.
2. **Space complexity?** O(n), not O(2ⁿ). At any time the stack holds only one path (the tree's depth = n).
3. **When to draw a recursion tree?** Whenever a function calls itself **more than once**. If you see repeated nodes, use **memoization / DP**.
4. **Overflow trap:** beyond `fib(47)` a 32-bit `int` overflows. The code gives a wrong answer with no error at all.
5. **Branching factor rule:** if each call makes `b` calls and the depth is `d`, calls ≈ `b^d`.

---

**One-line:** recursion isn't slow. Doing the same work again and again is slow.
Next episode: **Memoization**, where the function keeps a diary. Follow @confuse__coder 🔁
