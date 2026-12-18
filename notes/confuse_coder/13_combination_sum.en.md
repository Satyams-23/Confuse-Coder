# Combination Sum
*@confuse__coder · Recursion EP 13 · Reel: An ₹8 bill: my code found 6 ways, the right answer is 3*

---

## 1. What is the problem?
The bill is ₹8. You have coins **2, 3, 5**, and you can use each coin **any number of times**.
In how many different ways can you pay?

The right answer: **3**
```
2 + 2 + 2 + 2
2 + 3 + 3
3 + 5
```
`2 3 3`, `3 2 3`, `3 3 2` = **one** way (only the order differs). In a combination, order doesn't matter.

---

## 2. The trick: the same old take / skip, with one difference
In Subsets (EP 08) you could take each item once. Here, **after taking a coin you can take the same coin again**.

Dry run (bill 8):
```
take 2  -> 6 left
take 2  -> 4 left
take 2  -> 2 left
take 2  -> 0 left   ✅ ANSWER 1: 2 2 2 2
...
2, 2, 2 (2 left) -> take 3 -> -1 left  ❌ more than the bill -> BACKTRACK (remove the 3)
```

---

## 3. The code: three things
```cpp
void pay(int amt, int start, vector<int>& coin, vector<int>& path) {
    if (amt == 0) { print(path); return; }       // ZERO  -> found an answer
    if (amt < 0) return;                         // MINUS -> stop, go back
    for (int i = start; i < coin.size(); i++) {  // TRY   -> every coin (from start!)
        path.push_back(coin[i]);                 //   take it
        pay(amt - coin[i], i, coin, path);       //   go on (i, not i+1: the same coin again)
        path.pop_back();                         //   remove it
    }
}
// call: pay(8, 0, coins, path);
```

**Python**
```python
def pay(amt, start, coins, path, out):
    if amt == 0: out.append(path[:]); return
    if amt < 0: return
    for i in range(start, len(coins)):
        path.append(coins[i])
        pay(amt - coins[i], i, coins, path, out)
        path.pop()
```

---

<!-- viz -->

## 4. That one line (the reel's bug)
My first code: `for (int i = 0; ...)`. The output was **6**:
```
2 2 2 2 | 2 3 3 | 3 2 3 | 3 3 2 | 3 5 | 5 3
```
`2 3 3` came three times! Because in every call the loop started from **the first coin (2)**.
Even after picking a 3, the code **turned back to 2** → making `3 2 3`.

**Fix:** `i = 0` → `i = start`. Once you've reached 3, **don't turn back**.
Every answer is now always built in order from smaller to bigger coins (`2 3 3`), so each combination appears only once.

| Where `i` starts | What it counts | ₹8, {2,3,5} |
|---|---|---|
| From `0` | permutations (order matters) | 6 |
| From `start` | combinations (order doesn't matter) | **3** |

Whether you pass `i` into the recursion (the same coin again) or `i + 1` (each coin once, LeetCode 40) is a separate decision.

---

## 5. The version with duplicates (LeetCode 40)
If the coins are `[2, 3, 3, 5]` and each coin can be used **only once**:
1. `sort` first.
2. Pass `i + 1` into the recursion.
3. **Skip the same number on the same level:** `if (i > start && c[i] == c[i-1]) continue;`

---

## 6. Complexity
- Time: exponential (worst case roughly O(n^(target/min_coin))). Copying each answer costs extra.
- Space: recursion depth = target / the smallest coin (₹8 / 2 = 4 levels).
- If you only need the **count**, DP (Coin Change II) does it in O(n × target).

---

## 7. Common mistakes
1. Running the loop from `0` → duplicate answers (the reel's bug).
2. In Python, `out.append(path)` instead of a copy → all answers end up empty later (a reference to the same list). Copy with `path[:]`.
3. Forgetting `pop` → old coins stay hanging in the path.
4. No `amt < 0` check → infinite / wrong recursion (or sort the coins and `break` in the loop).

---

## 8. Practice questions
1. **LeetCode 39** – Combination Sum (this reel)
2. **LeetCode 40** – Combination Sum II (duplicates, each number once)
3. **LeetCode 216** – Combination Sum III (k numbers, 1-9)
4. **LeetCode 518** – Coin Change II (count only → DP)
5. **LeetCode 377** – Combination Sum IV (here order matters! a loop from 0 is right)

**Quiz (pinned comment):** coins 1 and 2, a ₹4 bill. How many ways? (Answer in the next reel: **3** → 1111, 112, 22)

---

## 9. Project: UPI Change Maker
Given a bill and coins, print every way + the shopkeeper's favourite (the fewest coins). You write only `backtrack()` (~10 lines). Python + C++, starter + solution + tests.
→ [UPI Change Maker](https://www.confuse-coder.site/projects/03_upi_change_maker)

**Next:** Word Search: backtracking on a grid (the last episode of the Recursion season).
