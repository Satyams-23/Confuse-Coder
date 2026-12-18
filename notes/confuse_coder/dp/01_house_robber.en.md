# House Robber
*@confuse__coder · DP EP 01 · Reel: 7.4 million submissions, almost half fail*

---

## 1. Idea in one line
At every house there is one question: rob it or skip it? Write down whichever is bigger. That is DP.

LeetCode 198 has 7.4M submissions and only 4,003,396 accepted (53.8% acceptance, LeetCode page, 13 Dec 2026). **Almost half fail.**

## 2. Problem
A street has houses, and each house has some money (`nums[i]`). You can't rob two neighbouring houses in one night. What is the most you can rob?

- Constraints: `1 <= nums.length <= 100`, `0 <= nums[i] <= 400`
- Link: [LeetCode 198 · House Robber](https://leetcode.com/problems/house-robber/)

The reel's street (in ₹ thousands): `[8, 9, 8, 1, 1, 7, 8, 5]`. The right answer is **28** (houses 1, 3, 6, 8).

## 3. Why the first idea fails
**Richest house first (greedy):** take 9, and both neighbours are gone. Then 8 (house 7), then 1 (house 4). Total 18. The right answer is 28.

We submitted this on LeetCode: **Wrong Answer** on `[2,3,2]`. Greedy takes 3; the right answer is 4 (2 + 2).

**Every other house?** Odd houses = 25, even houses = 22. Both wrong. The right plan skips **two houses** (4, 5) after house 3. There is no simple pattern.

## 4. Try every plan? Check the constraints first
Even 8 houses have 55 valid plans. 100 houses have F(102) = 927,372,692,193,078,999,176 plans, which is **more than 10²⁰**.

At about 10⁸ steps per second, that's roughly 300,000 years. We submitted plain recursion: **Time Limit Exceeded** (55/70 tests; it got stuck at 48 houses).

This is where the constraints → algorithm rule helps: n = 100 means 2ⁿ won't work.

## 5. DP: one question at every door
At house `i`, the robber asks: rob it or skip it?

- **Skip** → the best up to the previous house: `dp[i-1]`
- **Rob** → this house + the best up to two houses back: `dp[i-2] + nums[i]`

```text
dp[i] = max(dp[i-1], dp[i-2] + nums[i])
```

Each house once. 100 houses = 100 steps.

## 6. Dry run (the robber's diary)

| House | Money | Best so far |
|---|---|---|
| 1 | 8 | 8 |
| 2 | 9 | 9 |
| 3 | 8 | 16 (8 + 8) |
| 4 | 1 | 16 |
| 5 | 1 | 17 |
| 6 | 7 | 23 (16 + 7) |
| 7 | 8 | 25 |
| 8 | 5 | **28** (23 + 5) |

## 7. Code (3 ways)
**1. Recursion + memo** (the memo from Recursion EP 06): `best(i) = max(best(i-1), best(i-2) + nums[i])`, and cache the answer for each `i`.

**2. Table** (the tabulation from Recursion EP 07):

```python
def rob(h):
    n = len(h)
    dp = [0] * (n + 1)
    dp[1] = h[0]
    for i in range(2, n + 1):
        dp[i] = max(dp[i-1], dp[i-2] + h[i-1])
    return dp[n]
```

**3. Just 2 variables**, O(1) space. This is the one we submitted on LeetCode: **Accepted**, 70/70, 0 ms.

```cpp
int rob(vector<int>& nums) {
    int twoBack = 0, prev = 0;
    for (int house : nums) {
        int best = max(prev, twoBack + house);
        twoBack = prev;
        prev = best;
    }
    return prev;
}
```

## 8. The reel's bug
In the rob case, `dp[i-1]` was written instead of `dp[i-2]`:

```python
dp[i] = max(dp[i-1], dp[i-1] + h[i-1])   # bug
```

Now every house gets added: 8+9+8+1+1+7+8+5 = **47** = the whole street, neighbours included. The fix: **`i-2`, not `i-1`**.

## 9. Complexity
- Time: O(n), each house once
- Space: O(n) for the table, O(1) with 2 variables

## 10. Practice
- [70 · Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) (warm-up, the same `i-1`, `i-2` idea)
- [198 · House Robber](https://leetcode.com/problems/house-robber/)
- [213 · House Robber II](https://leetcode.com/problems/house-robber-ii/) (the street becomes a circle, next episode)
- [740 · Delete and Earn](https://leetcode.com/problems/delete-and-earn/)
- [337 · House Robber III](https://leetcode.com/problems/house-robber-iii/)
- [2560 · House Robber IV](https://leetcode.com/problems/house-robber-iv/) (hard, bonus)

**Quiz:** make this street a circle, so house 1 and house 8 are neighbours too. What is the maximum now?
