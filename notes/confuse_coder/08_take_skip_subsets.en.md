# Subsets (Take / Skip)
*@confuse__coder · Recursion EP 08 · Reel: 3 toppings = how many pizzas?*

---

## 1. What is the problem?
3 toppings for a pizza: cheese, olives, paneer. How many different pizzas can you make?
Most people say 3 or 6. The right answer: **8** (if you count the plain pizza too).
That's the **subsets** question: all possible groups of n items.

---

## 2. The concept in simple words
For each topping there are only **two choices**: **Take** it or **Skip** it.
- Cheese: 2 paths
- Olives on each path: 2 × 2 = 4
- Paneer on each path: 2 × 2 × 2 = **8**

n items → **2ⁿ subsets**. These decisions form a binary **recursion tree**; each **leaf = one subset**.

---

## 3. The code, line by line
```cpp
vector<string> top = {"cheese", "olives", "paneer"};
vector<string> cur;
int n = 3;

void solve(int i) {
    if (i == n) { print(cur); return; }   // 1. BASE: toppings done, one pizza ready
    cur.push_back(top[i]);                 // 2. TAKE: add the topping
    solve(i + 1);                          //    move to the next topping
    cur.pop_back();                        // 3. SKIP: take the topping back out
    solve(i + 1);                          //    and then move to the next
}
// call: solve(0);
```

| Part | Meaning |
|---|---|
| `i` | Which topping we're deciding on now |
| `i == n` | All decisions made → one complete subset |
| `push_back` + `solve(i+1)` | The Take branch |
| `pop_back` + `solve(i+1)` | The Skip branch (first undo the effect of Take) |

---

<!-- viz -->

## 4. Flow: the tree and the output order
```
                    solve(0)  cur={}
            TAKE C /            \ SKIP C
        solve(1) {C}            solve(1) {}
       /        \               /        \
   {C,O}        {C}          {O}         {}
   /   \       /   \        /   \       /   \
{C,O,P}{C,O} {C,P} {C}   {O,P} {O}   {P}  { }
```
Output order (take first): `{C,O,P} {C,O} {C,P} {C} {O,P} {O} {P} {}` → 8 subsets.

---

## 5. Why is pop_back needed? (the most common bug)
`cur` is one shared vector. The Take branch added olives; if you don't take them out, the olives **stay stuck** in the Skip branch too.
You want `{C}` and get `{C,O}`. This is what **backtracking** means: make a choice → explore → **undo the choice**.

---

## 6. Interview gotchas
1. **Count:** n items → 2ⁿ subsets, the empty set `{}` included. 4 toppings = 16 (15 without the empty one).
2. **Time:** O(n · 2ⁿ) (2ⁿ subsets, O(n) to print/copy each). n = 20 → 1,048,576 subsets is fine; n = 40 → won't work.
3. **Duplicates:** with input `[1,2,2]` the same subset gets made twice. Sort, and when skipping, skip all items with the same value together (LeetCode 90).
4. **Bitmask alternative:** `for mask in 0..2ⁿ-1`, bit j set = item j taken. The same 2ⁿ, no recursion.
5. **It's a pattern, not just one question:** Combination Sum, Target Sum, Partition, and 0/1 Knapsack in DP all run on Take / Skip. Knapsack = Take/Skip + memo.

---

**One-line:** one question per item, take it or leave it. Take it: add it and move on; leave it: remove it and move on.
Next episode: **Permutations**, when order matters too. Follow @confuse__coder 🔁
