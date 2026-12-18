# Tabulation
*@confuse__coder · Recursion EP 07 · Reel: Memo crashed too?*

---

## 1. What is the problem?
In EP 06, memoization solved `fib(50)` instantly. But run `fib(1 million)` and you get a **Stack Overflow**.
The diary (memo) is there, but **the recursion is still alive**: `fib(1000000)` → `fib(999999)` → … a million calls, a million plates stacked on each other. The stack's limit (usually 1–8 MB) runs out and the program crashes.

---

## 2. The concept in simple words
Think of a building. The fifth floor isn't built in the air. First the ground floor, then the first, then the second.
**Tabulation** = small answers first, big ones later. Fill a **table (dp array)** **from the bottom up**, with a simple loop.
This is called **bottom-up DP**. No recursion, no function calls, no stack.

---

## 3. The code, line by line
```cpp
long long fib(int n) {
    if (n <= 1) return n;
    vector<long long> dp(n + 1);
    dp[0] = 0; dp[1] = 1;                 // base cases: known
    for (int i = 2; i <= n; i++)          // left to right
        dp[i] = dp[i - 1] + dp[i - 2];    // the sum of the previous two
    return dp[n];
}
```

| Part | Meaning |
|---|---|
| `dp(n + 1)` | The table. `dp[i]` = the answer for fib(i) |
| `dp[0], dp[1]` | The base cases we already know |
| `for i = 2..n` | From small to big, just once |
| `dp[i-1] + dp[i-2]` | Each new cell is made only from the previous two |

---

<!-- viz -->

## 4. Flow: how the table fills
```
i:     0   1   2   3   4   5   6
dp:    0   1   1   2   3   5   8
               ↑   ↑   ↑   ↑   ↑
             1+0 1+1 2+1 3+2 5+3
```
One loop, left → right. A straight line instead of a recursion tree.

---

## 5. Space trick: just 2 variables
To make a new cell you only need **the previous two**. So why keep the whole table?
```cpp
long long fib(int n) {
    if (n <= 1) return n;
    long long a = 0, b = 1;          // dp[i-2], dp[i-1]
    for (int i = 2; i <= n; i++) {
        long long c = a + b;
        a = b;
        b = c;
    }
    return b;
}
```

| | Naive recursion | Memo (top-down) | Tabulation | Tab + 2 vars |
|---|---|---|---|---|
| Time | O(2ⁿ) | O(n) | O(n) | O(n) |
| Extra memory | O(n) stack | O(n) memo + O(n) stack | O(n) table | **O(1)** |
| Big n (10⁶) | hangs | **stack overflow** | ✅ | ✅ |

---

## 6. Interview gotchas
1. **Memo vs Tabulation: both are DP.** Memo = top-down (recursion + cache). Tabulation = bottom-up (loop + table). In the interview, name both and say the difference.
2. **Order matters.** In tabulation, fill the table in an order where each cell's "dependencies" are ready first. Wrong order = wrong answer.
3. **Overflow.** `long long` overflows after `fib(93)`. With a big n like fib(1 million), the question usually asks for `% 1e9+7`: `dp[i] = (dp[i-1] + dp[i-2]) % MOD`.
4. **When is memo better?** When you don't need every subproblem (only some states are visited), memo works out only the needed states. Tabulation fills everything.
5. **Optimise space only** when `dp[i]` depends on just the last k values. If you need to reconstruct the full path/answer later, keep the table.

---

**One-line:** don't break it down from the top; build it from the bottom: table + loop = no recursion, no crash.
Next episode: **Take or Skip**, recursion's most powerful pattern (subsets). Follow @confuse__coder 🔁
