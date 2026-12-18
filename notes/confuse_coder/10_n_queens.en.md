# N-Queens (Backtracking)
*@confuse__coder · Recursion EP 10 · Reel: 4 Queens, 1 board = how many ways?*

---

## 1. What is the problem?
Place 4 queens on a 4×4 chessboard so that no queen can attack another:
not in the same **row**, the same **column**, or the same **diagonal**.
Try every way and there are C(16, 4) = **1,820** placements. The right answer: only **2**.
So why check all 1,820?

---

## 2. The concept in simple words
Think of a **maze**. You walk into a wrong lane and hit a wall. You don't restart the whole maze;
you just **go back to the last turn** and take the next path. That's **Backtracking**:
make a choice → explore further → if it fails, **undo the choice** → the next choice.

In N-Queens:
- Only one queen per **row** (otherwise they clash in the row). So the only question is: in this row, **which column** gets the queen?
- Pick a safe column in row 1, move to row 2, ... a row with not a single safe cell? **Dead end** → go back to the previous row and move its queen along.

**Pruning** = cut an unsafe path the moment it starts. The whole tree below that branch is never built.

---

## 3. The code, line by line
```cpp
int n = 4;
vector<string> board(n, string(n, '.'));

bool isSafe(int row, int col) {
    for (int r = 0; r < row; r++) {                      // check only the rows above
        if (board[r][col] == 'Q') return false;          // same column
        int d = row - r;
        if (col - d >= 0 && board[r][col - d] == 'Q') return false;  // left diagonal
        if (col + d < n  && board[r][col + d] == 'Q') return false;  // right diagonal
    }
    return true;
}

void solve(int row) {
    if (row == n) { print(board); return; }   // 1. BASE: all rows filled, one answer
    for (int col = 0; col < n; col++) {       // 2. TRY: every column
        if (!isSafe(row, col)) continue;      //    PRUNING: unsafe? don't go further
        board[row][col] = 'Q';                //    place the queen
        solve(row + 1);                       //    next row
        board[row][col] = '.';                // 3. UNDO: pick the queen up
    }
}
// call: solve(0);
```

| Part | Meaning |
|---|---|
| `row` | Which row's queen we're deciding now |
| `row == n` | All queens placed safely → one solution |
| `if (!isSafe) continue` | Pruning: a clash means skip this column's whole subtree |
| `board = 'Q'` + `solve(row+1)` | Make the choice and move on |
| `board = '.'` | Undo the choice as soon as you come back (backtrack) |

---

<!-- viz -->

## 4. Flow: a dead end and a backtrack on 4×4
```
row 0: Q at col 0                .  safe
row 1: col 0 ✗ col 1 ✗ col 2 ✓   →  Q at (1,2)
row 2: col 0 ✗ col 1 ✗ col 2 ✗ col 3 ✗   → DEAD END
       ↩ back to row 1, Q moves (1,2) → (1,3)
row 2: col 0 ✗ col 1 ✓           →  Q at (2,1)
row 3: all ✗                      → DEAD END → ... back
       ... no answer from (0,0), row 0 queen → col 1
Answer 1:  .Q..   Answer 2:  ..Q.
           ...Q              Q...
           Q...              ...Q
           ..Q.              .Q..
```
Right at the first level: of the 16 (row0, row1) pairs, only **6** are safe. The other 10 branches are cut right there.

---

## 5. How to make isSafe O(1)? (a bonus in the notes)
The `isSafe` above runs an O(n) loop every time. Keep three boolean arrays:
- `colUsed[c]`
- `diag1[r - c + n - 1]`  (on a "\" diagonal, `r - c` stays the same)
- `diag2[r + c]`          (on a "/" diagonal, `r + c` stays the same)

Place a queen → all three `true`; pick it up → all three `false`. Now the check = 3 array lookups = **O(1)**.

---

## 6. Interview gotchas
1. **Count:** 4 → 2, 5 → 10, 6 → 4, 8 → **92**. 2×2 and 3×3 have **0** solutions (n = 1 has 1).
2. **How much work it saves:** on 8×8 there are C(64, 8) = 4,426,165,368 placements. Backtracking explores only ~15,720 queen placements.
3. **Forget the undo** (`board = '.'`) and the old queen stays on the board, later rows look wrongly "unsafe" → you get fewer answers.
4. **Need only the count** (LeetCode 52)? No need to build the board; three arrays + a counter are enough. Need one answer? Once you find the first, `return true` and stop.
5. **Same template, different problems:** Sudoku Solver, Rat in a Maze, Word Search, Combination Sum: all are "choose → explore → unchoose + pruning".

---

**One-line:** put a queen in each row, only where it's safe. Path blocked? One step back, next column.
Next episode: **Sudoku Solver**, the same trick on 9×9. Follow @confuse__coder ♛
