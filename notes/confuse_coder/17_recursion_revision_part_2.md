# Recursion Revision Part 2: Subsets se Pruning tak
*@confuse__coder · Recursion Revision Part 2 · Video: 20 answers aaye, sahi sirf 5*

---

## 1. Idea in one line
Call se pehle jo badla, call ke baad wahi wapas karo. Isi undo se chaar LeetCode problems ek hi template se solve hoti hain.

Is page pe video ki chaaron problems ka code aur saari galtiyan hain. Part 1 nahi dekha? [Pehle ye padho](https://www.confuse-coder.site/notes/dsa/16_recursion_revision_part_1).

## 2. Card, is baar undo ke saath

**Subsets**
- Rukna kab? `i == size`
- Choices kya? chhodo ya lo
- Undo kya? `pop_back`

**Permutations**
- Rukna kab? saari kursiyan bhar gayi
- Choices kya? jo abhi khada hai
- Undo kya? `pop_back`, aur register se tick hatao

**Combination Sum**
- Rukna kab? `rem == 0`, `rem < 0`, ya number khatam
- Choices kya? lo (usi index pe ruko) ya chhodo
- Undo kya? `pop_back`

**Generate Parentheses**
- Rukna kab? `2 * n` bracket lag gaye
- Choices kya? open ya close
- Undo kya? `pop_back`

Template har baar yahi hai:

```text
rukna hai? likho, wapas jao
har choice ke liye:
    badlo
    call karo
    wahi wapas karo
```

## 3. Function mein kaunse variables?
Socho ki kaam beech mein kisi dost ko dena hai. Wo kya poochega?

- **Kis number pe ho?** `i`
- **Ab tak kya chuna?** `cur`

Jo har step pe badle, wahi asli variable hai. `nums` aur `ans` bas saamaan hain, jo saath chalte hain.

## 4. LeetCode 78: Subsets

**Accepted.** Har number ke do raaste hain: chhodo ya lo. 3 number, toh 2 × 2 × 2 = 8 subsets. Time O(n × 2ⁿ).

```cpp
class Solution {
public:
    void solve(int i, vector<int>& nums, vector<int>& cur,
               vector<vector<int>>& ans) {
        if (i == nums.size()) {
            ans.push_back(cur);
            return;
        }
        solve(i + 1, nums, cur, ans);
        cur.push_back(nums[i]);
        solve(i + 1, nums, cur, ans);
        cur.pop_back();
    }
    vector<vector<int>> subsets(vector<int>& nums) {
        vector<vector<int>> ans;
        vector<int> cur;
        solve(0, nums, cur, ans);
        return ans;
    }
};
```

`nums = [1, 2]` pe answers is order mein aate hain: `[]`, `[2]`, `[1]`, `[1,2]`.

## 5. LeetCode 46: Permutations

**Accepted.** Ab order bhi matter karta hai. Sawaal badal jaata hai: is kursi pe kaun baithega? Option kai hain, isliye loop. Time O(n × n!).

```cpp
class Solution {
public:
    void solve(vector<int>& nums, vector<int>& cur,
               vector<bool>& used, vector<vector<int>>& ans) {
        if (cur.size() == nums.size()) {
            ans.push_back(cur);
            return;
        }
        for (int j = 0; j < nums.size(); j++) {
            if (used[j]) continue;
            cur.push_back(nums[j]);
            used[j] = true;
            solve(nums, cur, used, ans);
            cur.pop_back();
            used[j] = false;
        }
    }
    vector<vector<int>> permute(vector<int>& nums) {
        vector<vector<int>> ans;
        vector<int> cur;
        vector<bool> used(nums.size(), false);
        solve(nums, cur, used, ans);
        return ans;
    }
};
```

- `used` register hai: kaun baith chuka hai.
- `i` nahi chahiye, kyunki `cur.size()` hi bata deta hai ki kaunsi kursi bhar rahi hai.
- Do cheezein badli, toh dono wapas.

## 6. LeetCode 39: Combination Sum

**Accepted.** Ye Subsets hi hai, ek twist ke saath: lene ke baad usi index pe ruko, kyunki wahi number phir le sakte ho.

```cpp
class Solution {
public:
    void solve(int i, int rem, vector<int>& c, vector<int>& cur,
               vector<vector<int>>& ans) {
        if (rem == 0) {
            ans.push_back(cur);
            return;
        }
        if (rem < 0 || i == c.size()) return;
        cur.push_back(c[i]);
        solve(i, rem - c[i], c, cur, ans);
        cur.pop_back();
        solve(i + 1, rem, c, cur, ans);
    }
    vector<vector<int>> combinationSum(vector<int>& candidates,
                                       int target) {
        vector<vector<int>> ans;
        vector<int> cur;
        solve(0, target, candidates, cur, ans);
        return ans;
    }
};
```

- **`rem`** matlab kitna baaki hai. Zero: mil gaya. Minus: zyada ho gaya, wapas.
- `[2,3,5]` se 8 ke teen answers: `[2,2,2,2]`, `[2,3,3]`, `[3,5]`.
- `[3,2,3]` nahi aata, kyunki 2 ko chhod kar aage gaye toh peeche nahi mudte.

### Logic pata hai, par code nahi likha jaata?
Pehle apni baat comments mein likho, phir har comment ke neeche ek line code.

```cpp
// target poora: answer mein daalo
// zyada ho gaya ya number khatam: wapas
// lo, usi index pe chalo
// nikaalo, agle index pe chalo
```

## 7. LeetCode 22: Generate Parentheses

Teen pair se saare sahi bracket banao. Har jagah do choice: open ya close.

### Pehli koshish: 20 answers
**Wrong Answer.** 20 mein se sirf 5 sahi the, kyunki `close < n` ye nahi dekhta ki band karne ke liye koi open hai bhi ya nahi.

```cpp
if (close < n) {      // galat
if (close < open) {   // sahi: ek word badla
```

### Sahi code
**Accepted.** `n = 3` pe seedha 5 answers.

```cpp
class Solution {
public:
    void solve(int open, int close, int n, string& cur,
               vector<string>& ans) {
        if (cur.size() == 2 * n) {
            ans.push_back(cur);
            return;
        }
        if (open < n) {
            cur.push_back('(');
            solve(open + 1, close, n, cur, ans);
            cur.pop_back();
        }
        if (close < open) {
            cur.push_back(')');
            solve(open, close + 1, n, cur, ans);
            cur.pop_back();
        }
    }
    vector<string> generateParenthesis(int n) {
        vector<string> ans;
        string cur;
        solve(0, 0, n, cur, ans);
        return ans;
    }
};
```

**Pruning:** galat answer bana kar mat hatao, us raaste par jao hi mat. `())` yahin ruk jaata hai, toh uske neeche ke saare galat answers bante hi nahi.

## 8. Bug Court: do line ki galtiyan

### Subsets mein `pop_back` bhool gaye
`cur` ek hi thaali hai. Jo daala aur nikaala nahi, wo agle answer mein bhi aata hai.

| | `nums = [1, 2]` ka output |
|---|---|
| `pop_back` ke saath | `[]`, `[2]`, `[1]`, `[1,2]` |
| `pop_back` ke bina | `[]`, `[2]`, `[2,1]`, `[2,1,2]` |

### Permutations mein tick hatana bhool gaye
`used[j] = false` hata do, toh `[1,2,3]` pe 6 ki jagah **sirf 1** answer aata hai. Kursiyan khaali ho gayi, par register bolta hai ki sab baithe hain.

## 9. Practice
1. [Subsets](https://leetcode.com/problems/subsets/), [Permutations](https://leetcode.com/problems/permutations/), [Combination Sum](https://leetcode.com/problems/combination-sum/), [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/): video wale chaaron, bina dekhe likho.
2. Homework: 4 pair pe kitne sahi bracket banenge? Pehle socho, phir code chala kar dekho.
3. [Subsets II](https://leetcode.com/problems/subsets-ii/): number repeat hote hain. Duplicate subset kaise rokoge?
4. [Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/): pehle card bharo, loop kispe chalega?

## 10. Ek ek topic detail mein
- [Take / skip aur subsets](https://www.confuse-coder.site/notes/dsa/08_take_skip_subsets)
- [Permutations](https://www.confuse-coder.site/notes/dsa/09_permutations)
- [Combination sum](https://www.confuse-coder.site/notes/dsa/13_combination_sum)
