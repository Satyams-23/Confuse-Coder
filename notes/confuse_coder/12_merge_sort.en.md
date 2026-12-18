# Merge Sort (Divide & Conquer)
*@confuse__coder · Recursion EP 12 · Reel: 10 million numbers: 14 hours vs 1 second?*

---

## 1. What is the problem?
Sort 10 million (10⁷) numbers.
- **The simple way** (bubble / selection sort): compare each number with all the others → n²/2 ≈ **50 trillion** comparisons (5 × 10¹³). Even in fast C++, **hours/days** of work.
- **Merge Sort**: n × log₂n ≈ 10 million × 23 ≈ **230 million** comparisons. **~1 second**.
- The difference: ~200,000 times.

---

## 2. The concept in simple words
So far in recursion we **chose** (take/skip, permutations, N-Queens). In merge sort we **break** (divide & conquer):

1. **BREAK:** split the array in the middle. Split both halves again. Keep going until **one number** is left.
2. **BASE CASE:** one number? It's already sorted.
3. **MERGE (the real magic):** two *sorted* lists. One finger at the start of each. Whichever is smaller goes to the output first, and its finger moves on. Whatever list is left over, append the rest directly.

Dry run `[38, 27, 43, 3, 9, 82, 10, 15]`:
```
            [38 27 43 3 | 9 82 10 15]
        [38 27 | 43 3]      [9 82 | 10 15]
      [38|27]  [43|3]      [9|82]  [10|15]       <- keep breaking
      [27 38]  [3 43]      [9 82]  [10 15]       <- merge
        [3 27 38 43]          [9 10 15 82]
            [3 9 10 15 27 38 43 82]              <- merge
```
The last merge: 3<9 → 3 | 27>9 → 9 | 27>10 → 10 | 27>15 → 15 | 27 → 38 → 43 (left done) → 82.

---

<!-- viz -->

## 3. The code (C++), line by line
```cpp
void merge(int a[], int l, int m, int r) {
    vector<int> out;
    int i = l, j = m + 1;                 // two fingers
    while (i <= m && j <= r) {
        if (a[j] < a[i]) out.push_back(a[j++]);   // the smaller one first
        else             out.push_back(a[i++]);   // equal? left first (stable)
    }
    while (i <= m) out.push_back(a[i++]);   // leftover left
    while (j <= r) out.push_back(a[j++]);   // leftover right
    for (int k = 0; k < (int)out.size(); k++) a[l + k] = out[k];
}

void mergeSort(int a[], int l, int r) {
    if (l >= r) return;          // BASE: 1 number = sorted
    int m = (l + r) / 2;         // split in the middle
    mergeSort(a, l, m);          // 1. LEFT   (trust it)
    mergeSort(a, m + 1, r);      // 2. RIGHT  (trust it)
    merge(a, l, m, r);           // 3. MERGE
}
```

**Python**
```python
def merge_sort(a):
    if len(a) <= 1:
        return a
    m = len(a) // 2
    L, R = merge_sort(a[:m]), merge_sort(a[m:])
    out, i, j = [], 0, 0
    while i < len(L) and j < len(R):
        if R[j] < L[i]: out.append(R[j]); j += 1
        else:           out.append(L[i]); i += 1
    return out + L[i:] + R[j:]
```

---

## 4. The secret of 23 (time complexity)
- 10 million → 5 million → 2.5 million → ... halved every time. After **23 halvings** 1 is left (2²³ ≈ 8.4 million, 2²⁴ ≈ 16.7 million). That's **log₂ n**.
- On each level all n numbers are merged once → **n work** per level.
- Total = n × log n = **O(n log n)**. Best, average, worst: all three the same.
- Extra space: **O(n)** (a temp array for merging). Recursion depth: O(log n).

| | Bubble sort | Merge sort |
|---|---|---|
| Time | O(n²) | O(n log n) |
| Comparisons for 10 million | ~50 trillion | ~230 million |
| Extra space | O(1) | O(n) |
| Stable? | Yes | Yes (left first on ties) |

---

## 5. Common mistakes
1. Forgetting to append the **leftover numbers** after merging → the output comes out shorter.
2. Writing `if (a[j] <= a[i])` → the order of equal values changes (no longer stable).
3. `m = (l + r) / 2` can overflow for big indexes → `m = l + (r - l) / 2` is safe.
4. Writing the base case as `l > r` → infinite recursion when `l == r`.

---

## 6. Practice questions
1. **LeetCode 912** – Sort an Array (your own merge sort)
2. **LeetCode 88** – Merge Sorted Array (just the merge part)
3. **LeetCode 21** – Merge Two Sorted Lists (the same finger trick on a linked list)
4. **LeetCode 148** – Sort List (merge sort on a linked list)
5. **Count Inversions** (GFG) – count while merging
6. **LeetCode 315** – Count of Smaller Numbers After Self (hard, same idea)

**Quiz (pinned comment):** how many levels for 20 million numbers? (Answer in the next reel: **24**)

---

## 7. Project: Leaderboard Merge
Join the sorted leaderboards of two game servers, write your own merge sort, and race it against bubble sort (comparisons are counted). Python + C++, starter + solution + tests.
→ [Leaderboard Merge](https://www.confuse-coder.site/projects/02_leaderboard_merge)

**Next:** Combination Sum / duplicates in backtracking → then Word Search (the doorway to graphs).
