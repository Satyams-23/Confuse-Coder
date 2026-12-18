# Recursion revision sheet (EP 01–14)
*@confuse__coder · Recursion EP 15*

---

## 1. One line per episode
| EP | Topic | Remember |
|---|---|---|
| 01 | Recursion | A big job = the same job, a bit smaller, again and again |
| 02 | Base case | Reached the goal? Stop. Every call must head towards the goal |
| 03 | Call stack | Work written below the call = on the way back, in reverse order |
| 04 | Stack overflow | Never reaching the base case → crash. Keep it reachable for every input |
| 05 | Recursion tree | The villain isn't recursion; it's doing the same work again |
| 06 | Memoization | Remember the answer; don't work it out again |
| 07 | Tabulation | Don't ask from the top; build from the bottom (no recursion, no overflow) |
| 08 | Take / skip | 2 paths per item → 2ⁿ subsets |
| 09 | Permutations | Order matters → n! |
| 10 | N-Queens | Choose → explore → unchoose. If it's unsafe, don't explore at all |
| 11 | Sudoku | Need one answer? `return true` as soon as you find it |
| 12 | Merge sort | Splitting is free; the real work is in merging. log n levels × n = n log n |
| 13 | Combination sum | The same coin again, but the loop starts at `start`; don't turn back |
| 14 | Word search | Mark the cell when you step on it, unmark it when you go back |

**The whole season in one line:** base case → choose → explore → unchoose.

---

## 2. Short code for each pattern (Python)

**Base case + a smaller job (EP 01–04)**
```python
def fact(n):
    if n <= 1: return 1          # base case
    return n * fact(n - 1)       # the same job, a bit smaller
```

**Memo vs tabulation (EP 05–07)**
```python
from functools import cache
@cache
def fib(n): return n if n < 2 else fib(n-1) + fib(n-2)   # memo: from the top

def fib_tab(n):                                          # tabulation: from the bottom
    a, b = 0, 1
    for _ in range(n): a, b = b, a + b
    return a
```

**Take / skip (EP 08)**
```python
def subsets(i, cur, nums, out):
    if i == len(nums): out.append(cur[:]); return
    cur.append(nums[i]); subsets(i+1, cur, nums, out); cur.pop()   # take
    subsets(i+1, cur, nums, out)                                   # skip
```

**Choose → explore → unchoose (EP 09–11, 13, 14)**
```python
def backtrack(state):
    if done(state): record(state); return      # Sudoku: return True here
    for choice in choices(state):
        if not safe(state, choice): continue   # N-Queens pruning
        make(state, choice)                    # choose  (Word Search: mark)
        backtrack(state)                       # explore
        undo(state, choice)                    # unchoose (Word Search: unmark)
```
Combination Sum: `for i in range(start, len(coins))` and recurse with `i` (the same coin again, never going back).

**Divide & conquer (EP 12)**
```python
def merge_sort(a):
    if len(a) <= 1: return a
    m = len(a) // 2
    return merge(merge_sort(a[:m]), merge_sort(a[m:]))   # the real work is in merge
```

---

## 3. The hidden episode: EP 14 = Graph
In Word Search every cell was a **node**, and its up / down / left / right neighbours were its **edges**. Mark/unmark = `visited`. That's a graph **DFS**. Next season: **Graphs**.

---

## 4. The season's projects
1. College Timetable (EP 11) → [College Timetable Generator](https://www.confuse-coder.site/projects/01_college_timetable)
2. Leaderboard Merge (EP 12) → [Leaderboard Merge](https://www.confuse-coder.site/projects/02_leaderboard_merge)
3. UPI Change Maker (EP 13) → [UPI Change Maker](https://www.confuse-coder.site/projects/03_upi_change_maker)
4. Newspaper Word Puzzle Solver (EP 14) → [Newspaper Word Puzzle Solver](https://www.confuse-coder.site/projects/04_word_puzzle_solver)

---

## 5. Practice (one question from the season for each pattern)
509 Fibonacci · 70 Climbing Stairs · 78 Subsets · 46 Permutations · 51 N-Queens · 37 Sudoku Solver · 39 Combination Sum · 79 Word Search

**Quiz (pinned comment):** run fib(5) without memo. How many times is fib(2) called? (Answer: **3 times**. That's why memoization.)
