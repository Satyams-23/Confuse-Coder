# Coin Change
*@confuse__coder · DP EP 04 · Reel: pay ₹6 with coins 1, 3 and 4. What is the fewest coins?*

---

## 1. Idea in one line
Ask: **which coin do I give first?** Subtract it, look up the answer for the money that is left, and add 1. Keep the smallest result over all coins.

## 2. Problem
You get some coins and can use each one as often as you like. What is the fewest coins that make `amount`? Return `-1` if it cannot be made.

- Constraints: `1 <= coins.length <= 12`, `0 <= amount <= 10^4`
- Link: [LeetCode 322 · Coin Change](https://leetcode.com/problems/coin-change/)

## 3. Why "biggest coin first" fails
Coins 1, 3, 4 and ₹6:

- Biggest first: 4 + 1 + 1 = 3 coins ❌
- Best: 3 + 3 = **2 coins** ✅

This greedy method passes all three LeetCode examples, so it looks right. When submitted it got **Wrong Answer**, 51/189: for `coins = [186,419,83,408]`, `amount = 6249` it returned `-1`, and the answer was 20.

## 4. Three choices for ₹6

| First coin | Left | Coins for the rest | Total |
|---|---|---|---|
| 1 | 5 | 2 (4 + 1) | 3 |
| 3 | 3 | 1 (3) | **2** |
| 4 | 2 | 2 (1 + 1) | 3 |

Formula: `dp[i] = min(dp[i], 1 + dp[i - c])`

- `i` = the money to pay, `c` = the coin
- `1` = the coin you just gave
- `dp[i - c]` = the answer for the money left, already worked out

## 5. Code
This code was **Accepted** on LeetCode, 191/191.

```cpp
int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int i = 1; i <= amount; i++) {
        for (int c : coins) {
            if (c <= i) {
                dp[i] = min(dp[i], 1 + dp[i - c]);
            }
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}
```

**Python:**

```python
def coin_change(coins, amount):
    dp = [0] + [amount + 1] * amount
    for i in range(1, amount + 1):
        for c in coins:
            if c <= i:
                dp[i] = min(dp[i], 1 + dp[i - c])
    return -1 if dp[amount] > amount else dp[amount]
```

## 6. Why start with `amount + 1`
The smallest possible coin is 1, so ₹6 never needs more than 6 coins. That means 7 can never be a real answer. It simply says **not made yet**.

- Start with 0: `min(0, 2) = 0`. The real answer never gets in.
- Start with 7: `min(7, 2) = 2`. Correct.

`dp[0] = 0` is different. Paying ₹0 really does take 0 coins.

## 7. Dry run
Coins 1, 3, 4:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| dp[i] | 0 | 1 | 2 | 1 | 1 | 2 | **2** |

`dp[6]`, one coin at a time:

- Coin 1: `min(7, 1 + dp[5]) = min(7, 3) = 3`
- Coin 3: `min(3, 1 + dp[3]) = min(3, 2) = 2`
- Coin 4: `min(2, 1 + dp[2]) = min(2, 3) = 2`

**Remember:** the first number in `min` is what the box holds right now, not an older value.

## 8. When the answer is `-1`
Coins `[2]`, amount 3. At the start `dp[3] = 4`.

Give the 2 and ₹1 is left. `dp[1]` is also still 4, because ₹1 cannot be made. `min(4, 1 + 4) = 4`.

The box still holds 4, which is more than 3. So ₹3 was never made, and the answer is `-1`.

## 9. Recursion + memo

```cpp
int solve(int i, vector<int>& coins, vector<int>& memo) {
    if (i == 0) return 0;
    if (memo[i] != -1) return memo[i];
    int best = 1e9;
    for (int c : coins)
        if (c <= i) best = min(best, 1 + solve(i - c, coins, memo));
    return memo[i] = best;
}
int coinChange(vector<int>& coins, int amount) {
    vector<int> memo(amount + 1, -1);
    int ans = solve(amount, coins, memo);
    return ans >= 1e9 ? -1 : ans;
}
```

## 10. Complexity

| Method | Time | Space |
|---|---|---|
| Memo | O(amount × coins) | O(amount) |
| dp list | O(amount × coins) | O(amount) |

## 11. Practice
- [279 · Perfect Squares](https://leetcode.com/problems/perfect-squares/) (the coins are 1, 4, 9, 16...)
- [518 · Coin Change II](https://leetcode.com/problems/coin-change-ii/) (count the ways, not the fewest)
- [983 · Minimum Cost For Tickets](https://leetcode.com/problems/minimum-cost-for-tickets/)
- [70 · Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) (EP 03)

**Quiz:** coins 1, 5, 6 and ₹10. What is the fewest coins?
