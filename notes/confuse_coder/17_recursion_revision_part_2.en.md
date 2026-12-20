# Recursion Revision Part 2: Subsets to Pruning
*@confuse__coder · Recursion Revision Part 2 · Video: 20 answers came out, only 5 were right*

---

## 1. Idea in one line
Whatever you change before a call, change it back after the call. That one undo step solves four LeetCode problems with one template.

This page has the code for all four problems in the video, and every mistake. Missed Part 1? [Read this first](https://www.confuse-coder.site/notes/dsa/16_recursion_revision_part_1).

## 2. The card, now with undo

**Subsets**
- When do I stop? `i == size`
- What are the choices? skip or take
- What do I undo? `pop_back`

**Permutations**
- When do I stop? every seat is full
- What are the choices? anyone still standing
- What do I undo? `pop_back`, and untick the register

**Combination Sum**
- When do I stop? `rem == 0`, `rem < 0`, or no numbers left
- What are the choices? take (stay on the same index) or skip
- What do I undo? `pop_back`

**Generate Parentheses**
- When do I stop? `2 * n` brackets placed
- What are the choices? open or close
- What do I undo? `pop_back`

The template never changes:

```text
time to stop? save, go back
for each choice:
    change
    call
    change it back
```

## 3. Which variables does the function need?
Imagine handing the half-done work to a friend. What would they ask?

- **Which number are you on?** `i`
- **What have you picked so far?** `cur`

The real variables are the ones that change at each step. `nums` and `ans` are just luggage you carry along.

## 4. LeetCode 78: Subsets

**Accepted.** Each number has two paths: skip it or take it. With 3 numbers that is 2 × 2 × 2 = 8 subsets. Time O(n × 2ⁿ).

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

For `nums = [1, 2]` the answers come in this order: `[]`, `[2]`, `[1]`, `[1,2]`.

## 5. LeetCode 46: Permutations

**Accepted.** Now the order matters too, so the question changes: who sits in this seat? There are many options, so we use a loop. Time O(n × n!).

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

- `used` is the register of who is already sitting.
- No `i` needed: `cur.size()` already tells you which seat is being filled.
- Two things change, so both are changed back.

## 6. LeetCode 39: Combination Sum

**Accepted.** This is Subsets with one twist: after taking a number, stay on the same index, because you may take it again.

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

- **`rem`** is how much is left. Zero means found; negative means too much, go back.
- For `[2,3,5]` and target 8 there are three answers: `[2,2,2,2]`, `[2,3,3]`, `[3,5]`.
- `[3,2,3]` never appears, because once you skip 2 you never turn back to it.

### You know the logic but cannot write the code?
Write your thoughts as comments first, then one line of code under each.

```cpp
// target reached: save the answer
// too much, or no numbers left: go back
// take it, stay on this index
// remove it, move to the next index
```

## 7. LeetCode 22: Generate Parentheses

Make every valid string from three pairs. Each spot has two choices: open or close.

### First try: 20 answers
**Wrong Answer.** Only 5 of the 20 were valid, because `close < n` never checks that there is an open bracket to close.

```cpp
if (close < n) {      // wrong
if (close < open) {   // right: one word changed
```

### The correct code
**Accepted.** Exactly 5 answers for `n = 3`.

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

**Pruning:** do not build wrong answers and throw them away; never walk down that path. `())` is stopped right there, so none of the wrong answers below it are ever built.

## 8. Bug Court: two missing lines

### Forgetting `pop_back` in Subsets
`cur` is a single shared plate. Anything you put in and never take out shows up in the next answer.

| | `nums = [1, 2]` output |
|---|---|
| With `pop_back` | `[]`, `[2]`, `[1]`, `[1,2]` |
| Without `pop_back` | `[]`, `[2]`, `[2,1]`, `[2,1,2]` |

### Forgetting to untick in Permutations
Remove `used[j] = false` and `[1,2,3]` gives **only 1** answer instead of 6. The seats are empty, but the register says everyone is still sitting.

## 9. Practice
1. [Subsets](https://leetcode.com/problems/subsets/), [Permutations](https://leetcode.com/problems/permutations/), [Combination Sum](https://leetcode.com/problems/combination-sum/), [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/): the four from the video, written without looking.
2. Homework: how many valid strings do 4 pairs make? Guess first, then run the code.
3. [Subsets II](https://leetcode.com/problems/subsets-ii/): numbers repeat. How will you stop duplicate subsets?
4. [Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/): fill in the card first. What does the loop run over?

## 10. Each topic in detail
- [Take / skip and subsets](https://www.confuse-coder.site/notes/dsa/08_take_skip_subsets)
- [Permutations](https://www.confuse-coder.site/notes/dsa/09_permutations)
- [Combination sum](https://www.confuse-coder.site/notes/dsa/13_combination_sum)
