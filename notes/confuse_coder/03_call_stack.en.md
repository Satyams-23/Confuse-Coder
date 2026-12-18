# Call Stack
*@confuse__coder · Recursion EP 03 · Reel: one line moved down and the output flipped*

---

## 1. What is the problem?
EP 02's `goDown(3)` printed `3 2 1`. We just moved the `print` **below** the recursive call, and the output became `1 2 3`. Reversed! Why?

---

## 2. The concept in simple words
Every call **freezes until** the call inside it **comes back**. The rest of its work waits on a "sticky note".
- Nothing is printed until the base case: everyone is standing frozen in line.
- The one frozen **last** unfreezes **first** → **LIFO** → that's why it's called the **Call Stack**.

---

## 3. The code, line by line
```cpp
void goDown(int n) {
    if (n == 0) return;
    goDown(n - 1);        // go inside first (freeze)
    cout << n << " ";     // runs on the way back
}
```

| Where the code is | When it runs |
|---|---|
| **Above** the call | On the way down (3, 2, 1 order) |
| **Below** the call | On the way back (1, 2, 3 order) |

---

<!-- viz -->

## 4. Dry run: how the stack fills and empties
```
push goDown(3)   [3]
push goDown(2)   [3, 2]
push goDown(1)   [3, 2, 1]
push goDown(0)   [3, 2, 1, 0]  → base case
pop 0            [3, 2, 1]     → print 1
pop 1            [3, 2]        → print 2
pop 2            [3]           → print 3
```
Output: `1 2 3`

---

## 5. Interview gotchas
1. **Space complexity of recursion?** The stack's max depth. `goDown(n)` → **O(n)**.
2. **Print a linked list in reverse** without reversing it? The same trick: print below the call.
3. **The stack has a limit too.** Very deep recursion or a missed base case → Stack Overflow (EP 04).
