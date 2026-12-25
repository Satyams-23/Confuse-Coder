# Coin Change
*@confuse__coder · DP EP 04 · Reel: ₹6 dene hain, coins 1, 3, 4. Kam se kam kitne coins?*

---

## 1. Idea in one line
Poocho: **pehla coin kaunsa diya?** Us coin ko ghatao, baaki rupayon ka jawab list se dekho, aur 1 jodo. Sab coins mein se sabse kam rakho.

## 2. Problem
Kuch coins diye hain, har coin jitni baar chaho use karo. `amount` banane ke liye kam se kam kitne coins? Na bane to `-1`.

- Constraints: `1 <= coins.length <= 12`, `0 <= amount <= 10^4`
- Link: [LeetCode 322 · Coin Change](https://leetcode.com/problems/coin-change/)

## 3. Bada coin pehle kyun fail hota hai
Coins 1, 3, 4 aur ₹6:

- Bada pehle: 4 + 1 + 1 = 3 coins ❌
- Sahi: 3 + 3 = **2 coins** ✅

Ye tareeka (greedy) LeetCode ke teeno examples pass kar deta hai. Isliye lagta hai sahi hai. Submit kiya to **Wrong Answer**, 51/189: `coins = [186,419,83,408]`, `amount = 6249` pe `-1` aaya, sahi jawab 20 tha.

## 4. Teen raaste, ₹6 ke liye

| Pehla coin | Baaki | Baaki ke coins | Total |
|---|---|---|---|
| 1 | 5 | 2 (4 + 1) | 3 |
| 3 | 3 | 1 (3) | **2** |
| 4 | 2 | 2 (1 + 1) | 3 |

Formula: `dp[i] = min(dp[i], 1 + dp[i - c])`

- `i` = kitne rupaye, `c` = kaunsa coin
- `1` = jo coin abhi diya
- `dp[i - c]` = baaki rupayon ka jawab, jo pehle nikal chuka hai

## 5. Code
Ye code LeetCode pe **Accepted** hua, 191/191.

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

## 6. Shuru mein `amount + 1` kyun
Sabse chhota coin 1 ka ho sakta hai. ₹6 mein tab bhi zyada se zyada 6 coins lagenge. Isliye 7 kabhi asli jawab nahi ho sakta. Uska matlab hai: **abhi bana nahi**.

- 0 likhte: `min(0, 2) = 0`. Asli jawab kabhi aata hi nahi.
- 7 likha: `min(7, 2) = 2`. Sahi.

`dp[0] = 0` alag baat hai. ₹0 dene ke liye sach mein 0 coins chahiye.

## 7. Dry run
Coins 1, 3, 4:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| dp[i] | 0 | 1 | 2 | 1 | 1 | 2 | **2** |

`dp[6]` ek-ek coin ke saath:

- Coin 1: `min(7, 1 + dp[5]) = min(7, 3) = 3`
- Coin 3: `min(3, 1 + dp[3]) = min(3, 2) = 2`
- Coin 4: `min(2, 1 + dp[2]) = min(2, 3) = 2`

**Yaad rakho:** `min` ka pehla number wahi hai jo abhi box mein likha hai, purana wala nahi.

## 8. `-1` kab aata hai
Coins `[2]`, amount 3. Shuru mein `dp[3] = 4`.

Coin 2 diya, baaki ₹1. `dp[1]` bhi 4 hi hai, kyunki ₹1 ban nahi sakta. `min(4, 1 + 4) = 4`.

Ant mein 4 hi bacha, jo 3 se bada hai. Matlab ₹3 bana hi nahi, to `-1`.

## 9. Recursion + memo wala tareeka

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

| Tareeka | Time | Space |
|---|---|---|
| Memo | O(amount × coins) | O(amount) |
| dp list | O(amount × coins) | O(amount) |

## 11. Practice
- [279 · Perfect Squares](https://leetcode.com/problems/perfect-squares/) (coins ki jagah 1, 4, 9, 16...)
- [518 · Coin Change II](https://leetcode.com/problems/coin-change-ii/) (kam se kam nahi, kitne tareeke)
- [983 · Minimum Cost For Tickets](https://leetcode.com/problems/minimum-cost-for-tickets/)
- [70 · Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) (EP 03)

**Quiz:** coins 1, 5, 6 aur ₹10. Kam se kam kitne coins?
