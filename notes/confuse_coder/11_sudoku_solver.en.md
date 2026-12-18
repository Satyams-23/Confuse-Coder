# Sudoku Solver (Backtracking)
*@confuse__coder · Recursion EP 11 · Reel: The world's hardest Sudoku = 1 second?*

---

## 1. What is the problem?
The "World's hardest Sudoku" (Arto Inkala, 2012) gives only **21** numbers; **60** cells are empty.
9 options per cell → trying them all is 9⁶⁰ ≈ 1.8 × 10⁵⁷ (a 1 followed by 57 zeros).
Backtracking solves it in under a second.

---

## 2. The concept in simple words
1. Take the first **empty cell**.
2. Try every number from 1 to 9.
3. Place a number **only** when it's **safe**: not in its row, its column, or its 3×3 box.
4. Placed → move to the next empty cell (recursion).
5. Not a single number fits a cell? **Dead end** → erase the previous number, try the next one.

The difference from N-Queens: there we printed **all** answers. In Sudoku **one** answer is enough, so once found, **stop**.

---

## 3. The code, line by line
```cpp
int grid[9][9];   // 0 = empty

bool isSafe(int r, int c, int d) {
    for (int i = 0; i < 9; i++) {
        if (grid[r][i] == d) return false;                   // row
        if (grid[i][c] == d) return false;                   // column
        if (grid[3*(r/3) + i/3][3*(c/3) + i%3] == d) return false;  // 3x3 box
    }
    return true;
}

bool solve() {
    for (int r = 0; r < 9; r++)
        for (int c = 0; c < 9; c++)
            if (grid[r][c] == 0) {                       // the first empty cell
                for (int d = 1; d <= 9; d++) {           // 2. TRY 1..9
                    if (!isSafe(r, c, d)) continue;      //    pruning
                    grid[r][c] = d;                      //    place it
                    if (solve()) return true;            //    TWIST: true from below? stop right away
                    grid[r][c] = 0;                      // 3. UNDO: erase it
                }
                return false;                            // no number fits → dead end
            }
    return true;                                         // 1. BASE: nothing empty → solved
}
```

| Part | Meaning |
|---|---|
| `grid[r][c] == 0` | Found an empty cell; decide on this one |
| `isSafe(r, c, d)` | Is d already in the row + column + box? |
| `if (solve()) return true;` | **Twist**: true from below means the whole grid is filled. Stop trying and pass true all the way up |
| `grid[r][c] = 0` | Erase the number as soon as you come back (backtrack) |
| the last `return true` | Not a single empty cell left = solved |

---

<!-- viz -->

## 4. Flow: the "true" domino
```
solve()  (0,1)=1
 └ solve()  (0,2)=2
    └ solve()  (0,3)=7
       └ ...
          └ solve()  nothing empty → return true
       ← true   ← true   ← true   (every level returns right away, nothing new tried)
```
Without `return true`, the loop keeps running after the solution is found and `grid = 0` erases the answer!

---

## 5. Bonus: the same trick, a college timetable
| Sudoku | Timetable |
|---|---|
| An empty cell | A lecture that needs a place |
| Digits 1–9 | (slot, room) options |
| Row / column / box rule | Teacher / room / section rule |
| No digit fits → go back | No slot fits → go back |

The starter project ([College Timetable Generator](https://www.confuse-coder.site/projects/01_college_timetable)) has the input, table printing and tests ready. You only write `solve()` (~15 lines). Output:
```
 9-10  | CSE-A Maths (Rahul)    | CSE-B Chem (Priya)
10-11  | CSE-A Physics (Amit)   | CSE-B Maths (Rahul)
11-12  | CSE-A Chem (Priya)     | CSE-B Physics (Amit)
```

---

## 6. Interview gotchas
1. **Safe check = 20 cells:** 8 in the row + 8 in the column + the 4 remaining in the box (not already in the row/column).
2. **Box index:** `3*(r/3) + i/3`, `3*(c/3) + i%3` checks the row, column and box in one loop.
3. **Forget `return true`** and `grid = 0` runs even after the answer is found, emptying the grid again.
4. **Speed trick (MRV):** instead of the first empty cell, take the cell with **the fewest options**. Dead ends are caught much sooner.
5. **O(1) safe check:** keep `rowUsed[9][10]`, `colUsed[9][10]`, `boxUsed[9][10]` boolean arrays (the N-Queens trick).
6. LeetCode: **37. Sudoku Solver** (solve), **36. Valid Sudoku** (just check).

---

## Practice ladder (do them in order)
1. LeetCode 78 – Subsets (take / skip)
2. LeetCode 46 – Permutations (used[] + undo)
3. LeetCode 51 – N-Queens (pruning)
4. LeetCode 37 – Sudoku Solver (stop at one answer)
5. LeetCode 79 – Word Search (grid backtracking)

---

**One-line:** take an empty cell, place a safe number from 1–9, move on; if true comes back, stop; if it fails, erase it.
Follow @confuse__coder 🧩
