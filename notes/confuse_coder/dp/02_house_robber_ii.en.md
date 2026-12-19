# House Robber II
*@confuse__coder · DP EP 02 · Reel: The street became a circle. Yesterday's Accepted code is now Wrong Answer.*

---

## 1. Idea in one line
On a circular street, house 1 and the last house can't both be robbed. So run the 198 code **twice**: once without the last house, once without the first house. The bigger result is the answer.

LeetCode 213: 3.1M submissions, 1,438,155 accepted (45.9% acceptance, LeetCode page, 17 Dec 2026). Even lower than 198.

## 2. Problem
Same as 198: every house has some money (`nums[i]`), and you can't rob two neighbouring houses in one night. The only change: the houses are in a **circle**, so the first and last houses are neighbours too.

- Constraints: `1 <= nums.length <= 100`, `0 <= nums[i] <= 1000`
- Link: [LeetCode 213 · House Robber II](https://leetcode.com/problems/house-robber-ii/)

The reel's street (from EP 01, in ₹ thousands): `[8, 9, 8, 1, 1, 7, 8, 5]`. On the circular street the right answer is **25** (houses 1, 3, 5, 7).

## 3. Why yesterday's code fails
The 198 code runs one line at every house:

```cpp
int cur = max(prev1, prev2 + nums[i]);
```

- `prev1` = **skip** this house → the best up to the previous house
- `prev2 + nums[i]` = **rob** this house → the best up to two houses back + this house's money

The problem is the loop: `i = 0` to `i < n`, the whole street. The loop has no idea the street is a circle. On our street it gives 28 (houses 1, 3, 6, 8), but houses 1 and 8 are neighbours on a circle.

We submitted this code on LeetCode: **Wrong Answer**, 41/75, input `[2,3,2]`, output 4, expected 3.

## 4. The fix: change the range, not the loop
House 1 and the last house can't both be robbed, so **one of them is always left out**. So:

1. Leave out the last house: run 198 on houses `0 … n-2` → **25**
2. Leave out the first house: run 198 on houses `1 … n-1` → **22**
3. `max(25, 22)` = **25**

You never need to remove both: a plan that uses neither is counted in both runs.

## 5. Dry run (both runs)

| House | Money | Run 1 (house 8 out) | Run 2 (house 1 out) |
|---|---|---|---|
| 1 | 8 | 8 | — |
| 2 | 9 | 9 | 9 |
| 3 | 8 | 16 | 9 |
| 4 | 1 | 16 | 10 |
| 5 | 1 | 17 | 10 |
| 6 | 7 | 23 | 17 |
| 7 | 8 | **25** | 18 |
| 8 | 5 | — | **22** |

## 6. The reel's bug: a single house
We submitted the two-run code: **Wrong Answer**, 73/75, input `[1]`, output 0, expected 1.

With `n = 1`, the first call is `robLine(0, -1)` and the second is `robLine(1, 0)`. Both ranges are empty, the loop never runs, and both return 0. The constraints say `1 <= nums.length`, so a street with one house can come.

The fix is one line at the top: `if (n == 1) return nums[0];`

## 7. Code (the Accepted one)
**Accepted** on LeetCode, 75/75, 0 ms (beats 100%).

```cpp
class Solution {
public:
    int robLine(vector<int>& nums, int l, int r) {
        int prev2 = 0, prev1 = 0;
        for (int i = l; i <= r; i++) {
            int cur = max(prev1, prev2 + nums[i]);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
    int rob(vector<int>& nums) {
        int n = nums.size();
        if (n == 1) return nums[0];
        return max(robLine(nums, 0, n - 2),
                   robLine(nums, 1, n - 1));
    }
};
```

**Python:**

```python
def rob(nums):
    def line(a):
        prev2 = prev1 = 0
        for x in a:
            prev2, prev1 = prev1, max(prev1, prev2 + x)
        return prev1
    if len(nums) == 1:
        return nums[0]
    return max(line(nums[:-1]), line(nums[1:]))
```

## 8. Three ways
1. **Recursion + memo:** `best(i, last)`, where `last` says whether the last house is allowed; or the memo version of 198, twice.
2. **Table:** two `dp` arrays, one for `0 … n-2` and one for `1 … n-1`.
3. **Just 2 variables:** the code above, O(1) space.

## 9. Complexity
- Time: O(n), the street twice
- Space: O(1)

## 10. Practice
- [198 · House Robber](https://leetcode.com/problems/house-robber/) (EP 01)
- [213 · House Robber II](https://leetcode.com/problems/house-robber-ii/)
- [740 · Delete and Earn](https://leetcode.com/problems/delete-and-earn/)
- [2320 · Count Number of Ways to Place Houses](https://leetcode.com/problems/count-number-of-ways-to-place-houses/)
- [337 · House Robber III](https://leetcode.com/problems/house-robber-iii/)
- [2560 · House Robber IV](https://leetcode.com/problems/house-robber-iv/) (hard, bonus)

**Quiz (next episode, LeetCode 70):** you climb stairs 1 or 2 steps at a time. How many ways are there to climb 5 stairs?
