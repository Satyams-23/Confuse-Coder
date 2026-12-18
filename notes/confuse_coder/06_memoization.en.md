# Memoization
*@confuse__coder · Recursion EP 06 · Reel: 40 billion calls → just 99*

---

## 1. What is the problem?
In EP 05, `fib(50)` hung the laptop: about **40.7 billion calls**.
"Buy a new laptop" doesn't help. With naive recursion, `fib(100)` would take about **36,000 years** (at 10⁹ calls/sec). Even on a 1000× faster laptop, **36 years**.
The problem isn't speed. It's **memory**: the function works out the same answer from zero again and again.

---

## 2. The concept in simple words
The teacher asked 7 × 8? The first time you calculated it (56) and wrote it in your notebook. The next time you just read it from the notebook.
**Memoization** = the function keeps a **diary (memo)**:
- Is the answer already in the diary? → **return** it directly
- Not there? → **work it out**, and **write it in the diary** before returning

This is also called **top-down DP** (recursion + cache).

---

## 3. The code, line by line
```cpp
long long memo[100];               // all -1 at the start (memset(memo, -1, sizeof memo))

long long fib(int n) {
    if (n <= 1) return n;                        // base case
    if (memo[n] != -1) return memo[n];           // 1. check the diary: found? return
    return memo[n] = fib(n - 1) + fib(n - 2);    // 2. work it out + write it down
}
```

| Part | Meaning |
|---|---|
| `memo[100]` | The diary. One slot for the answer of each `n` |
| `-1` | The marker for "not worked out yet" (fib is never negative) |
| `memo[n] != -1` | Cache hit: don't do the work again |
| `memo[n] = ...` | An assignment also returns the value, so write + return in one line |

---

<!-- viz -->

## 4. What happened to the tree? fib(5)
```
Naive (15 calls)                     Memo (9 calls)
        fib(5)                       fib(5) ── fib(3)  ← CACHE HIT
       /      \                        |
   fib(4)    fib(3) ← the whole      fib(4) ── fib(2)  ← CACHE HIT
   /    \       subtree again          |
fib(3) fib(2)                        fib(3) ── fib(1)
  ...   ...                            |
                                     fib(2) ── fib(0)
                                       |
                                     fib(1)
```
The tree shrinks into a **straight line**.

| n | Naive calls | Memo calls (2n − 1) |
|---|---|---|
| 5 | 15 | 9 |
| 6 | 25 | 11 |
| 50 | ~40.7 billion | **99** |
| 100 | ~1.15 × 10²¹ | 199 |

Time: **O(2ⁿ) → O(n)**. Each `n` is calculated only once.

---

## 5. The catch: memory
The diary needs room: **O(n) extra memory** (the memo array) + O(n) recursion stack.
This is the classic **time vs space trade-off**: give a little memory, save a lot of time.

---

## 6. Interview gotchas
1. **Spelling:** it's memo-**ization**, not memo**r**ization. "memo" = writing a note.
2. **When does it apply?** When two things hold: **overlapping subproblems** (the same call again and again) + **optimal substructure** (the big answer is built from smaller answers). Merge sort has no overlap, so memo is useless there.
3. **Overflow:** beyond `fib(93)` even `long long` overflows. For fib(100) use big integers (Python int / `__int128` / string addition).
4. **Sentinel mistake:** if 0 can be a valid answer, don't treat `0` as "empty". Use `-1` or a separate `visited[]` array.
5. **Stack limit:** even with memo the depth is `n`. At `n = 10⁶` the stack overflows (remember EP 04?). There **tabulation** (a loop) is better, next episode.
6. **Python shortcut:** the `@functools.lru_cache(None)` or `@cache` decorator. Inside, it's the same diary.

---

**One-line:** don't do the same work twice. Do it once, write it down, read it next time.
Next episode: **Tabulation**, the same magic without recursion. Follow @confuse__coder 🔁
