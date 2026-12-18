# Recursion Revision Part 1: Base Case to Merge Sort
*@confuse__coder · Recursion Revision Part 1 · Video: The code was right, and it still got Time Limit Exceeded*

---

## 1. Idea in one line
Before you write recursive code, ask three questions: When do I stop? What are the choices? What do I undo?

This page has the code for all three LeetCode problems in the video, every bug, and the card below.

## 2. The three-question card

| Question | Meaning |
|---|---|
| **When do I stop?** | The smallest case, whose answer you already know. This is the base case. |
| **What are the choices?** | Which smaller calls do you make at this step? |
| **What do I undo?** | What do you remove on the way back? (Part 2's topic) |

Don't write code until the first question is filled in. Here is the card for the Part 1 problems:

| Problem | When do I stop? | What are the choices? |
|---|---|---|
| `goDown(n)` | `n == 0` | `goDown(n - 1)` |
| Fibonacci | `n <= 1`, return `n` | `fib(n-1)` and `fib(n-2)` |
| Climbing Stairs | `n <= 1`, return `1` | the last step is 1 or 2 |
| Merge Sort | 1 number left | both halves |

None of these four has anything to undo.

## 3. Call stack: print before or after?

```cpp
void goDown(int n) {
    if (n == 0) return;
    goDown(n - 1);
    cout << n << " ";
}
```

- **Print after the call** (the code above): `goDown(3)` prints `1 2 3`. The last call finishes first.
- **Print before the call:** `3 2 1`.

## 4. LeetCode 509: Fibonacci Number

**Accepted**, because `n` only goes up to 30 here. Time O(2ⁿ).

```cpp
class Solution {
public:
    int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }
};
```

## 5. LeetCode 70: Climbing Stairs

### Plain recursion
**Time Limit Exceeded**, 21/45 test cases, at `n = 44`. The code isn't wrong; it just does the same work again and again.

```cpp
class Solution {
public:
    int climbStairs(int n) {
        if (n <= 1) return 1;
        return climbStairs(n - 1) + climbStairs(n - 2);
    }
};
```

### Memoization: write down what you've worked out
**Accepted**, 45/45. Time O(n), memory O(n).

```cpp
class Solution {
public:
    int memo[46] = {};
    int climbStairs(int n) {
        if (n <= 1) return 1;
        if (memo[n]) return memo[n];
        return memo[n] = climbStairs(n - 1)
                       + climbStairs(n - 2);
    }
};
```

Calls at `n = 44`: plain recursion makes 2,269,806,339 (about 2.27 billion); with memo, only 87.

### Tabulation: build from the bottom
**Accepted**, 45/45. Time O(n), memory O(1). No recursion, so no stack overflow either.

```cpp
class Solution {
public:
    int climbStairs(int n) {
        int a = 1, b = 1;
        for (int i = 2; i <= n; i++) {
            int next = a + b;
            a = b;
            b = next;
        }
        return b;
    }
};
```

## 6. LeetCode 912: Sort an Array

### Bubble sort
**Restrictions Failed.** LeetCode caught the O(n²) loops; it wants O(n log n).

```cpp
class Solution {
public:
    vector<int> sortArray(vector<int>& nums) {
        int n = nums.size();
        for (int i = 0; i < n; i++)
            for (int j = 0; j + 1 < n - i; j++)
                if (nums[j] > nums[j + 1])
                    swap(nums[j], nums[j + 1]);
        return nums;
    }
};
```

### Merge sort
**Accepted**, 21/21. Time O(n log n), memory O(n). Split in the middle, sort both halves, then merge them.

```cpp
class Solution {
public:
    void merge(vector<int>& a, int l, int mid, int r) {
        vector<int> out;
        int i = l, j = mid + 1;
        while (i <= mid && j <= r) {
            if (a[i] <= a[j]) out.push_back(a[i++]);
            else out.push_back(a[j++]);
        }
        while (i <= mid) out.push_back(a[i++]);
        while (j <= r) out.push_back(a[j++]);
        for (int k = 0; k < out.size(); k++)
            a[l + k] = out[k];
    }

    void mergeSort(vector<int>& a, int l, int r) {
        if (l >= r) return;
        int mid = (l + r) / 2;
        mergeSort(a, l, mid);
        mergeSort(a, mid + 1, r);
        merge(a, l, mid, r);
    }

    vector<int> sortArray(vector<int>& nums) {
        mergeSort(nums, 0, nums.size() - 1);
        return nums;
    }
};
```

## 7. Bug Court: three common bugs

### Base case below the recursive call
The function moves on before it can stop, so the stack overflows.

```cpp
goDown(n - 1);          // wrong: calls first
if (n == 0) return;     // never reached
```

**Fix:** the base case always goes at the top.

### Reading the memo but never writing it
The diary stays empty forever, so the code is just as slow.

```cpp
if (memo[n]) return memo[n];
return climbStairs(n - 1) + climbStairs(n - 2);   // wrong
```

**Fix:** write `return memo[n] = ...`.

### A base case that not every input reaches
`fact(0)` skips past 1, then goes to 0, -1, -2 and the stack overflows.

```cpp
if (n == 1) return 1;   // wrong
if (n <= 1) return 1;   // right
```

## 8. What to use when

| Problem | Fix | Difference |
|---|---|---|
| The same work again and again | Memoization | `fib(50)`: about 40 billion calls down to 99 |
| Large `n`, risk of stack overflow | Tabulation | no call stack at all |
| The problem splits into two halves | Divide and conquer | O(n²) down to O(n log n) |

## 9. Practice
1. [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/), [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) and [Sort an Array](https://leetcode.com/problems/sort-an-array/): the three from the video, written without looking.
2. [Reverse String](https://leetcode.com/problems/reverse-string/): write it with recursion, and fill in the card first.
3. [Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/): memo first, then two variables.
4. [Pow(x, n)](https://leetcode.com/problems/powx-n/): keep halving `n`. How many calls did it take?

## 10. Each topic in detail
- [Base case](https://www.confuse-coder.site/notes/dsa/02_base_case_recursive_call)
- [Call stack](https://www.confuse-coder.site/notes/dsa/03_call_stack)
- [Memoization](https://www.confuse-coder.site/notes/dsa/06_memoization)
- [Tabulation](https://www.confuse-coder.site/notes/dsa/07_tabulation)
- [Merge sort](https://www.confuse-coder.site/notes/dsa/12_merge_sort)
