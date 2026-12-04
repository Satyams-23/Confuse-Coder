# DSA in 5 Days: Interview Crash Plan
*@confuse__coder.dev · DEV 31 · Reel: Interview in 5 days, aur DSA nahi aata*

---

## 1. Idea in one line
Paanch din mein poora DSA nahi hota, par interview mein wahi 8 patterns baar-baar aate hain. Bas wahi karo, aur jo karo use pakka karo.

Ye plan ek short deadline ke liye hai. Agar time zyada hai toh poora syllabus aaram se karo. Ye replacement nahi, **emergency plan** hai.

## 2. The 5 days

Har din ke 3-4 problems. Easy se shuru, ek medium tak.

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
- Phir 2 mock interviews: 45 minute, 2 problems each, timer ON.

## 3. Abhi skip karo
Segment tree, Fenwick tree, tries, hard DP (knapsack variants, interval DP), bit tricks.

Ye important hain, par 5 din mein inka return kam hai. Interview ke baad seekhna.

## 4. The 20-minute rule
Ek problem pe 20 minute atke ho? Ruk jao.

1. Solution padho, samjho kyun kaam karta hai.
2. Solution band karo.
3. Khud se, yaad se, poora code likho.

Code karte waqt bolo bhi. Interviewer sirf answer nahi, **tum sochte kaise ho** woh check karta hai.

## 5. Example: Two Sum (Day 1 ka pehla problem)
Har number ke liye pucho: "iska jodi wala number pehle dekha hai?" Dictionary mein rakho.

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

Time O(n), space O(n). Brute force (har pair check) O(n²) hota.

## 6. The 1 rule (sabse important)
Har subah, kuch naya shuru karne se pehle, **kal ke problems dobara solve karo, bina help ke.**

Nahi hua? Matlab abhi seekha nahi tha, sirf padha tha. Use aaj phir karo. Isse 5 din ka kaam 5 din tak yaad rehta hai.

## 7. Daily routine (ek din ka)
| Time | Kaam |
|---|---|
| Subah 45 min | Kal ke problems, bina help |
| 2-3 ghante | Aaj ke pattern ke 3-4 problems |
| 20 min | Har problem ka 1-line idea notebook mein |
| Raat 15 min | Ek problem bolke explain karo (record karo) |
