# House Robber II
*@confuse__coder · DP EP 02 · Reel: Gali gol ho gayi. Kal ka Accepted code, aaj Wrong Answer.*

---

## 1. Idea in one line
Gol gali mein ghar 1 aur aakhri ghar dono ek saath nahi aa sakte. To 198 wala code **do baar** chalao: ek baar aakhri ghar hata ke, ek baar pehla ghar hata ke. Jo bada, wahi answer.

LeetCode 213: 3.1M submissions, accepted 1,438,155 (acceptance 45.9%, LeetCode page, 17 Dec 2026). 198 se bhi kam.

## 2. Problem
198 jaisa hi: har ghar mein paisa (`nums[i]`), bagal-bagal wale do ghar ek raat mein nahi. Bas ab ghar **gol** mein hain: pehla ghar aur aakhri ghar bhi padosi.

- Constraints: `1 <= nums.length <= 100`, `0 <= nums[i] <= 1000`
- Link: [LeetCode 213 · House Robber II](https://leetcode.com/problems/house-robber-ii/)

Reel ki gali (EP 01 wali, ₹ hazaar mein): `[8, 9, 8, 1, 1, 7, 8, 5]`. Gol gali mein sahi jawab **25** (ghar 1, 3, 5, 7).

## 3. Kal ka code kyun fail hota hai
198 ka code har ghar pe ek hi line chalata hai:

```cpp
int cur = max(prev1, prev2 + nums[i]);
```

- `prev1` = ye ghar **chhoda** → pichhle ghar tak ka best
- `prev2 + nums[i]` = ye ghar **loota** → do ghar pehle tak ka best + is ghar ka paisa

Dikkat loop mein hai: `i = 0` se `i < n`, yaani poori gali. Loop ko pata hi nahi ki gali gol hai. Humari gali pe ye 28 deta hai (ghar 1, 3, 6, 8), aur ghar 1 aur 8 gol gali mein padosi hain.

Humne ye code LeetCode pe submit kiya: **Wrong Answer**, 41/75, input `[2,3,2]`, output 4, expected 3.

## 4. Fix: loop mat badlo, range badlo
Ghar 1 aur aakhri ghar dono ek saath nahi aa sakte, matlab **ek to bahar hoga hi**. Isliye:

1. Aakhri ghar bahar: ghar `0 … n-2` pe 198 chalao → **25**
2. Pehla ghar bahar: ghar `1 … n-1` pe 198 chalao → **22**
3. `max(25, 22)` = **25**

Dono hatane ki zaroorat nahi: jis plan mein dono hi nahi hain, woh dono runs mein gina jaata hai.

## 5. Dry run (dono runs)

| Ghar | Paisa | Run 1 (ghar 8 bahar) | Run 2 (ghar 1 bahar) |
|---|---|---|---|
| 1 | 8 | 8 | — |
| 2 | 9 | 9 | 9 |
| 3 | 8 | 16 | 9 |
| 4 | 1 | 16 | 10 |
| 5 | 1 | 17 | 10 |
| 6 | 7 | 23 | 17 |
| 7 | 8 | **25** | 18 |
| 8 | 5 | — | **22** |

## 6. Reel ka bug: ek ghar
Do-run wala code submit kiya: **Wrong Answer**, 73/75, input `[1]`, output 0, expected 1.

`n = 1` pe pehli call `robLine(0, -1)` aur doosri `robLine(1, 0)`. Dono range khaali, loop chala hi nahi, dono 0. Constraints mein likha hai `1 <= nums.length`, to ek ghar wali gali bhi aa sakti hai.

Fix, sabse upar ek line: `if (n == 1) return nums[0];`

## 7. Code (jo Accepted hua)
LeetCode pe **Accepted**, 75/75, 0 ms (beats 100%).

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

## 8. Teen tareeke
1. **Recursion + memo:** `best(i, last)` jahan `last` batata hai aakhri ghar allowed hai ya nahi; ya do baar memo wala 198.
2. **Table:** do `dp` arrays, ek `0 … n-2` ke liye, ek `1 … n-1` ke liye.
3. **Sirf 2 variables:** upar wala code, O(1) space.

## 9. Complexity
- Time: O(n), gali do baar
- Space: O(1)

## 10. Practice
- [198 · House Robber](https://leetcode.com/problems/house-robber/) (EP 01)
- [213 · House Robber II](https://leetcode.com/problems/house-robber-ii/)
- [740 · Delete and Earn](https://leetcode.com/problems/delete-and-earn/)
- [2320 · Count Number of Ways to Place Houses](https://leetcode.com/problems/count-number-of-ways-to-place-houses/)
- [337 · House Robber III](https://leetcode.com/problems/house-robber-iii/)
- [2560 · House Robber IV](https://leetcode.com/problems/house-robber-iv/) (hard, bonus)

**Quiz (next episode, LeetCode 70):** seedhiyan chadh rahe ho, ek baar mein 1 ya 2 step. 5 seedhiyan, kitne tareeke?
