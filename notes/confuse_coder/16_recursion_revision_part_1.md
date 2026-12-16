# Recursion Revision Part 1: Base Case to Merge Sort
*@confuse__coder · Recursion Revision Part 1 · Video: Code sahi tha, phir bhi Time Limit Exceeded*

---

## 1. Idea in one line
Recursion ka code likhne se pehle teen sawaal poochho: Rukna kab? Choices kya? Undo kya?

Is page pe video ke teeno LeetCode problems ka code, saare bugs aur ye card hai.

## 2. Teen sawaal wala card

| Sawaal | Matlab |
|---|---|
| **Rukna kab?** | Sabse chhota case, jiska answer seedha pata hai. Yahi base case hai. |
| **Choices kya?** | Is step pe kaun kaun se chhote call karne hain? |
| **Undo kya?** | Wapas aate waqt kya hatana hai? (Part 2 ka topic) |

Pehla sawaal bhare bina code mat likho. Part 1 ki problems pe card aise bharta hai:

| Problem | Rukna kab? | Choices kya? |
|---|---|---|
| `goDown(n)` | `n == 0` | `goDown(n - 1)` |
| Fibonacci | `n <= 1`, return `n` | `fib(n-1)` aur `fib(n-2)` |
| Climbing Stairs | `n <= 1`, return `1` | aakhri kadam 1 ya 2 |
| Merge Sort | 1 number bacha | dono halves |

In chaaron mein undo kuch nahi hai.

## 3. Call stack: print upar ya neeche?

```cpp
void goDown(int n) {
    if (n == 0) return;
    goDown(n - 1);
    cout << n << " ";
}
```

- **Print call ke baad** (upar wala code): `goDown(3)` deta hai `1 2 3`. Sabse last wala call sabse pehle khatam hota hai.
- **Print call se pehle:** `3 2 1`.

## 4. LeetCode 509: Fibonacci Number

**Accepted**, kyunki yahan `n` sirf 30 tak jaata hai. Time O(2ⁿ).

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

### Seedha recursion
**Time Limit Exceeded**, 21/45 test cases, `n = 44` pe. Code galat nahi hai, bas same kaam dobara karta hai.

```cpp
class Solution {
public:
    int climbStairs(int n) {
        if (n <= 1) return 1;
        return climbStairs(n - 1) + climbStairs(n - 2);
    }
};
```

### Memoization: jo nikala, likh lo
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

`n = 44` pe calls: seedha recursion 2,26,98,06,339 (lagbhag 227 crore), memo ke saath sirf 87.

### Tabulation: neeche se banao
**Accepted**, 45/45. Time O(n), memory O(1). Recursion hi nahi, toh stack overflow bhi nahi.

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
**Restrictions Failed.** LeetCode ne O(n²) loops pakad liye, use O(n log n) chahiye.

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
**Accepted**, 21/21. Time O(n log n), memory O(n). Beech se todo, dono halves sort karo, phir jodo.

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

## 7. Bug Court: teen common bugs

### Base case recursive call ke neeche
Function rukne se pehle hi aage nikal jaata hai, isliye stack overflow.

```cpp
goDown(n - 1);          // galat: pehle call
if (n == 0) return;     // yahan tak kabhi pahunche hi nahi
```

**Fix:** base case hamesha sabse upar.

### Memo padha, par likha kabhi nahi
Diary hamesha khaali rehti hai, isliye code utna hi slow.

```cpp
if (memo[n]) return memo[n];
return climbStairs(n - 1) + climbStairs(n - 2);   // galat
```

**Fix:** `return memo[n] = ...` likho.

### Base case hai, par har input wahan pahunchta nahi
`fact(0)` ne 1 ko miss kiya, phir 0, -1, -2 aur stack overflow.

```cpp
if (n == 1) return 1;   // galat
if (n <= 1) return 1;   // sahi
```

## 8. Kab kya lagana hai

| Dikkat | Fix | Farak |
|---|---|---|
| Same kaam baar baar | Memoization | `fib(50)`: lagbhag 4,000 crore calls se 99 |
| `n` bada, stack overflow ka darr | Tabulation | call stack hi nahi |
| Problem do hisson mein toot sakti hai | Divide and conquer | O(n²) se O(n log n) |

## 9. Practice
1. [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/), [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) aur [Sort an Array](https://leetcode.com/problems/sort-an-array/): video wale teeno, bina dekhe likho.
2. [Reverse String](https://leetcode.com/problems/reverse-string/): recursion se likho, pehle card bharo.
3. [Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/): pehle memo, phir do variables.
4. [Pow(x, n)](https://leetcode.com/problems/powx-n/): `n` ko aadha karte jao. Kitne calls lage?

## 10. Ek ek topic detail mein
- [Base case](https://www.confuse-coder.site/notes/dsa/02_base_case_recursive_call)
- [Call stack](https://www.confuse-coder.site/notes/dsa/03_call_stack)
- [Memoization](https://www.confuse-coder.site/notes/dsa/06_memoization)
- [Tabulation](https://www.confuse-coder.site/notes/dsa/07_tabulation)
- [Merge sort](https://www.confuse-coder.site/notes/dsa/12_merge_sort)
