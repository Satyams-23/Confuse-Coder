# House Robber
*@confuse__coder · DP EP 01 · Reel: 74 lakh submissions, lagbhag aadhe fail*

---

## 1. Idea in one line
Har ghar pe ek hi sawaal: loot loon ya chhod doon? Jo bada, wahi likho. Yahi DP hai.

LeetCode 198 pe 7.4M submissions hain, accepted sirf 4,003,396 (acceptance 53.8%, LeetCode page, 13 Dec 2026). **Lagbhag aadhe fail.**

## 2. Problem
Ek gali mein ghar hain, har ghar mein kuch paisa (`nums[i]`). Bagal-bagal wale do ghar ek raat mein nahi loot sakte. Maximum kitna loot sakte ho?

- Constraints: `1 <= nums.length <= 100`, `0 <= nums[i] <= 400`
- Link: [LeetCode 198 · House Robber](https://leetcode.com/problems/house-robber/)

Reel ki gali (₹ hazaar mein): `[8, 9, 8, 1, 1, 7, 8, 5]`. Sahi jawab **28** (ghar 1, 3, 6, 8).

## 3. Pehla idea kyun fail hota hai
**Sabse mehenga ghar pehle (greedy):** 9 liya, dono padosi gaye. Phir 8 (ghar 7), phir 1 (ghar 4). Total 18. Sahi 28.

Humne ye LeetCode pe submit kiya: **Wrong Answer** on `[2,3,2]`. Greedy 3 leta hai, sahi 4 hai (2 + 2).

**Ek chhod ek?** Odd ghar = 25, even ghar = 22. Dono galat. Sahi plan mein ghar 3 ke baad **do ghar** chhode (4, 5). Koi simple pattern nahi.

## 4. Har plan try karo? Pehle constraints dekho
8 ghar mein bhi 55 valid plans hain. 100 ghar mein plans ki ginti F(102) = 927,372,692,193,078,999,176, yaani **10²⁰ se zyada**.

1 second mein ~10⁸ steps ke hisaab se, ye lagbhag 3 lakh saal. Humara plain recursion submit kiya: **Time Limit Exceeded** (55/70 tests, 48 ghar pe hi atak gaya).

Constraints → algorithm wala rule yahan kaam aata hai: n = 100 matlab 2ⁿ nahi chalega.

## 5. DP: har darwaze pe ek sawaal
Chor ghar `i` pe poochta hai: loot loon ya chhod doon?

- **Chhoda** → pichhle ghar tak ka best: `dp[i-1]`
- **Loota** → ye ghar + do ghar pehle tak ka best: `dp[i-2] + nums[i]`

```text
dp[i] = max(dp[i-1], dp[i-2] + nums[i])
```

Har ghar ek baar. 100 ghar = 100 kadam.

## 6. Dry run (chor ki diary)

| Ghar | Paisa | Best ab tak |
|---|---|---|
| 1 | 8 | 8 |
| 2 | 9 | 9 |
| 3 | 8 | 16 (8 + 8) |
| 4 | 1 | 16 |
| 5 | 1 | 17 |
| 6 | 7 | 23 (16 + 7) |
| 7 | 8 | 25 |
| 8 | 5 | **28** (23 + 5) |

## 7. Code (3 tareeke)
**1. Recursion + memo** (Recursion EP 06 wala memo): `best(i) = max(best(i-1), best(i-2) + nums[i])`, har `i` ka answer cache karo.

**2. Table** (Recursion EP 07 wala tabulation):

```python
def rob(h):
    n = len(h)
    dp = [0] * (n + 1)
    dp[1] = h[0]
    for i in range(2, n + 1):
        dp[i] = max(dp[i-1], dp[i-2] + h[i-1])
    return dp[n]
```

**3. Sirf 2 variables**, O(1) space. Ye wala humne LeetCode pe submit kiya: **Accepted**, 70/70, 0 ms.

```cpp
int rob(vector<int>& nums) {
    int doPehle = 0, pichhla = 0;
    for (int ghar : nums) {
        int best = max(pichhla, doPehle + ghar);
        doPehle = pichhla;
        pichhla = best;
    }
    return pichhla;
}
```

## 8. Reel ka bug
Loot wale case mein `dp[i-2]` ki jagah `dp[i-1]` likh diya:

```python
dp[i] = max(dp[i-1], dp[i-1] + h[i-1])   # bug
```

Ab har ghar jud jaata hai: 8+9+8+1+1+7+8+5 = **47** = poori gali, bagal wale ghar bhi. Fix: **`i-1` nahi, `i-2`**.

## 9. Complexity
- Time: O(n), har ghar ek baar
- Space: table O(n), 2 variables O(1)

## 10. Practice
- [70 · Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) (warm-up, same `i-1`, `i-2` idea)
- [198 · House Robber](https://leetcode.com/problems/house-robber/)
- [213 · House Robber II](https://leetcode.com/problems/house-robber-ii/) (gali gol, next episode)
- [740 · Delete and Earn](https://leetcode.com/problems/delete-and-earn/)
- [337 · House Robber III](https://leetcode.com/problems/house-robber-iii/)
- [2560 · House Robber IV](https://leetcode.com/problems/house-robber-iv/) (hard, bonus)

**Quiz:** isi gali ko gol kar do, ghar 1 aur ghar 8 bhi padosi. Ab maximum kitna?
