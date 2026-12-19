# Climbing Stairs
*@confuse__coder · DP EP 03 · Reel: LeetCode 70 says Easy. My very first answer was wrong.*

---

## 1. Idea in one line
You can reach step `n` from only two places: `n-1` (1 step) or `n-2` (2 steps). Add the number of **ways** to reach each of them.

## 2. Problem
You climb `n` stairs, taking 1 or 2 steps at a time. How many distinct ways are there to reach the top?

- Constraints: `1 <= n <= 45`
- Link: [LeetCode 70 · Climbing Stairs](https://leetcode.com/problems/climbing-stairs/)

## 3. Where to start
Close the editor and write the small cases by hand.

| n | Ways | Count |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 1+1, 2 | 2 |
| 3 | 1+1+1, 1+2, 2+1 | 3 |
| 4 | 1+1+1+1, 1+2+1, 2+1+1, 1+1+2, 2+2 | 5 |

Now split n = 4 by its **last move**:

- Last move was 1: you were on step 3 → 3 ways
- Last move was 2: you were on step 2 → 2 ways
- Total: 3 + 2 = **5**

Formula: `ways(n) = ways(n-1) + ways(n-2)`

## 4. The reel's mistake: 4 + 3 = 7
For n = 5 I said 4 + 3 = 7. I added the **step numbers**. I should have added the **ways** to reach those steps:

`ways(5) = ways(4) + ways(3) = 5 + 3 = 8`

**Remember:** `i` is which step, `dp[i]` is how many ways there are to reach it.

## 5. Way 1: recursion, then memo
Coding the formula directly gives this:

```cpp
int climbStairs(int n) {
    if (n <= 1) return 1;
    return climbStairs(n - 1) + climbStairs(n - 2);
}
```

We submitted it: **Time Limit Exceeded**, 21/45, at `n = 44`. It makes 2,269,806,339 calls there, because the same step is worked out again and again.

Save each answer, and every step is worked out only once:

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

## 6. Way 2: a loop with a dp array
This code was **Accepted** on LeetCode, 45/45, 0 ms.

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

**Why `dp[0] = 1`?** There is exactly one way to climb 0 stairs: do nothing. With 0 instead, `dp[2]` would be 1 + 0 = 1, but the right answer is 2.

Dry run, n = 5:

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| dp[i] | 1 | 1 | 2 | 3 | 5 | **8** |

## 7. Way 3: no array, just 2 variables
Each step needs only the last two answers, so there is no need to keep the whole array:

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

The order matters: first `prev2 = prev1`, then `prev1 = curr`. Swap them and n = 3 gives 4 instead of 3.

**Python:**

```python
def climb_stairs(n):
    prev2 = prev1 = 1
    for _ in range(2, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1
```

## 8. The real test: 3 steps allowed too
Ask the same question: where did the last move come from? Now there are three places.

`ways(n) = ways(n-1) + ways(n-2) + ways(n-3)`

Step 3 now has 4 ways (the new one is a single jump of 3). So `ways(4) = 4 + 2 + 1 = 7`.

## 9. Complexity

| Way | Time | Space |
|---|---|---|
| Plain recursion | O(2ⁿ) | O(n) |
| Memo | O(n) | O(n) |
| dp array | O(n) | O(n) |
| 2 variables | O(n) | O(1) |

## 10. Practice
- [509 · Fibonacci Number](https://leetcode.com/problems/fibonacci-number/)
- [1137 · N-th Tribonacci Number](https://leetcode.com/problems/n-th-tribonacci-number/) (the 3-step pattern)
- [746 · Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/)
- [198 · House Robber](https://leetcode.com/problems/house-robber/) (EP 01)
- [91 · Decode Ways](https://leetcode.com/problems/decode-ways/) (bonus)

**Quiz:** you can take 1, 2 or 3 steps. 5 stairs, how many ways?
