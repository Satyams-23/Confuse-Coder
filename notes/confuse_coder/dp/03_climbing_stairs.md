# Climbing Stairs
*@confuse__coder · DP EP 03 · Reel: LeetCode 70, Easy. Aur maine pehla hi jawab galat diya.*

---

## 1. Idea in one line
Seedhi `n` pe tum sirf do jagah se aa sakte ho: `n-1` se (1 step) ya `n-2` se (2 step). Dono jagah tak ke **tareeke** jod do.

## 2. Problem
`n` seedhiyan chadhni hain. Ek baar mein 1 ya 2 step. Upar tak kitne alag tareeke?

- Constraints: `1 <= n <= 45`
- Link: [LeetCode 70 · Climbing Stairs](https://leetcode.com/problems/climbing-stairs/)

## 3. Shuru kahan se karein
Code band karo, chhote cases haath se likho.

| n | Tareeke | Kitne |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 1+1, 2 | 2 |
| 3 | 1+1+1, 1+2, 2+1 | 3 |
| 4 | 1+1+1+1, 1+2+1, 2+1+1, 1+1+2, 2+2 | 5 |

Ab n = 4 ko **aakhri kadam** se baanto:

- Aakhri kadam 1: pehle seedhi 3 pe the → 3 tareeke
- Aakhri kadam 2: pehle seedhi 2 pe the → 2 tareeke
- Total: 3 + 2 = **5**

Formula: `ways(n) = ways(n-1) + ways(n-2)`

## 4. Reel ki galti: 4 + 3 = 7
n = 5 ke liye maine 4 + 3 = 7 bola. Maine **seedhi ke number** jod diye. Jodne the un seedhiyon tak ke **tareeke**:

`ways(5) = ways(4) + ways(3) = 5 + 3 = 8`

**Yaad rakho:** `i` batata hai kaunsi seedhi, `dp[i]` batata hai wahan tak kitne tareeke.

## 5. Tareeka 1: recursion, phir memo
Formula ko seedha code karo to ye banta hai:

```cpp
int climbStairs(int n) {
    if (n <= 1) return 1;
    return climbStairs(n - 1) + climbStairs(n - 2);
}
```

Humne submit kiya: **Time Limit Exceeded**, 21/45, `n = 44` pe. Wahan ye 2,269,806,339 calls karta hai, kyunki wahi seedhi baar-baar nikalti hai.

Har jawab save kar lo, to har seedhi ek hi baar:

```cpp
int solve(int n, vector<int>& dp) {
    if (n <= 1) return 1;
    if (dp[n] != 0) return dp[n];
    return dp[n] = solve(n - 1, dp) + solve(n - 2, dp);
}
int climbStairs(int n) {
    vector<int> dp(n + 1, 0);
    return solve(n, dp);
}
```

## 6. Tareeka 2: dp array wala loop
Ye code LeetCode pe **Accepted** hua, 45/45, 0 ms.

```cpp
int climbStairs(int n) {
    vector<int> dp(n + 1, 0);
    dp[0] = 1;
    dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}
```

**`dp[0] = 1` kyun?** 0 seedhi chadhne ka ek hi tareeka hai: kuch mat karo. Agar 0 rakhte, to `dp[2] = 1 + 0 = 1` aata, jabki sahi jawab 2 hai.

Dry run, n = 5:

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| dp[i] | 1 | 1 | 2 | 3 | 5 | **8** |

## 7. Tareeka 3: bina array, sirf 2 variables
Har baar sirf pichhle do jawab chahiye, to poora array kyun rakhein:

```cpp
int climbStairs(int n) {
    int prev2 = 1, prev1 = 1;
    for (int i = 2; i <= n; i++) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}
```

Order zaroori hai: pehle `prev2 = prev1`, phir `prev1 = curr`. Ulta kiya to n = 3 pe 3 ki jagah 4 aata hai.

**Python:**

```python
def climb_stairs(n):
    prev2 = prev1 = 1
    for _ in range(2, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1
```

## 8. Asli test: 3 step bhi allowed
Sawaal wahi hai: aakhri kadam kahan se aaya? Ab teen jagah se.

`ways(n) = ways(n-1) + ways(n-2) + ways(n-3)`

Seedhi 3 tak ab 4 tareeke hain (naya wala: seedha 3 ka step). Isliye `ways(4) = 4 + 2 + 1 = 7`.

## 9. Complexity

| Tareeka | Time | Space |
|---|---|---|
| Seedha recursion | O(2ⁿ) | O(n) |
| Memo | O(n) | O(n) |
| dp array | O(n) | O(n) |
| 2 variables | O(n) | O(1) |

## 10. Practice
- [509 · Fibonacci Number](https://leetcode.com/problems/fibonacci-number/)
- [1137 · N-th Tribonacci Number](https://leetcode.com/problems/n-th-tribonacci-number/) (3 step wala pattern)
- [746 · Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/)
- [198 · House Robber](https://leetcode.com/problems/house-robber/) (EP 01)
- [91 · Decode Ways](https://leetcode.com/problems/decode-ways/) (bonus)

**Quiz:** 1, 2 ya 3 step le sakte ho. 5 seedhiyan, kitne tareeke?
