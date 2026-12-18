# DSA in 5 Days: Interview Crash Plan
*@confuse__coder.dev · DEV 31 · Reel: Interview in 5 days, and you don't know DSA*

---

## 1. Idea in one line
You can't do all of DSA in five days, but interviews keep asking the same 8 patterns. Do just those, and make sure what you do really sticks.

This plan is for a short deadline. If you have more time, do the full syllabus calmly. It's not a replacement; it's an **emergency plan**.

## 2. The 5 days

3-4 problems a day. Start easy, go up to one medium.

**Day 1 · Arrays, hashing, two pointers**
- [Two Sum](https://leetcode.com/problems/two-sum/)
- [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/)
- [Valid Anagram](https://leetcode.com/problems/valid-anagram/)
- [Two Sum II (sorted, two pointers)](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/)

**Day 2 · Sliding window, binary search**
- [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/)
- [Maximum Average Subarray I (fixed window)](https://leetcode.com/problems/maximum-average-subarray-i/)
- [Binary Search](https://leetcode.com/problems/binary-search/)
- [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/)

**Day 3 · Linked list, stack**
- [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/)
- [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/)
- [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/)
- [Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/)

**Day 4 · Trees, BFS / DFS**
- [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/)
- [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/)
- [Number of Islands](https://leetcode.com/problems/number-of-islands/)

**Day 5 · Recursion, easy DP, 2 mocks**
- [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/)
- [House Robber](https://leetcode.com/problems/house-robber/)
- [Subsets](https://leetcode.com/problems/subsets/)
- Then 2 mock interviews: 45 minutes, 2 problems each, timer ON.

## 3. Skip for now
Segment trees, Fenwick trees, tries, hard DP (knapsack variants, interval DP), bit tricks.

They matter, but in 5 days the return on them is low. Learn them after the interview.

## 4. The 20-minute rule
Stuck on a problem for 20 minutes? Stop.

1. Read the solution and understand why it works.
2. Close the solution.
3. Write the whole code yourself, from memory.

Talk while you code, too. The interviewer checks not just the answer but **how you think**.

## 5. Example: Two Sum (Day 1's first problem)
For every number, ask: "have I already seen its partner?" Keep them in a dictionary.

```python
def two_sum(nums, target):
    seen = {}                     # number -> index
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []

print(two_sum([2, 7, 11, 15], 9))   # [0, 1]
print(two_sum([3, 2, 4], 6))        # [1, 2]
```

Time O(n), space O(n). Brute force (checking every pair) would be O(n²).

## 6. The 1 rule (the most important)
Every morning, before starting anything new, **solve yesterday's problems again, without help.**

Couldn't do it? Then you hadn't learned it yet; you'd only read it. Do it again today. That way the 5 days of work stay with you for the 5 days.

## 7. Daily routine (one day)
| Time | Task |
|---|---|
| Morning, 45 min | Yesterday's problems, no help |
| 2-3 hours | 3-4 problems on today's pattern |
| 20 min | A 1-line idea for each problem in your notebook |
| Night, 15 min | Explain one problem out loud (record it) |
