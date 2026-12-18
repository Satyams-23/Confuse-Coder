# Permutations
*@confuse__coder · Recursion EP 09 · Reel: 3 friends, 1 photo = how many poses?*

---

## 1. What is the problem?
Three friends: Satyam, Anuj, Vishal. In one photo, who's on the left, who's in the middle, who's on the right: how many different photos?
Last time (subsets) the answer was 8, so people say 8 again. The right answer: **6**.
That's **permutations**: all the items, in every possible **order**.

---

## 2. The concept in simple words
Now the question isn't "take or leave"; it's **who sits where**.
- Seat 1: any of the three → **3** choices
- Seat 2: the remaining two → **2**
- Seat 3: just one → **1**

3 × 2 × 1 = **6** = **3!** (3 factorial). n items → **n!** permutations.

| | Subsets (EP 08) | Permutations (EP 09) |
|---|---|---|
| The question at each step | Take the item or leave it | Who sits in this seat? |
| Branches | Always 2 | As many as are left (n, n-1, …, 1) |
| Total | 2ⁿ | n! |
| Order matters? | No | Yes |

---

## 3. The code, line by line
```cpp
int n = 3;
vector<string> friends = {"Satyam", "Anuj", "Vishal"};
vector<int> cur;            // who is in which seat so far
vector<bool> used(n, false); // tick: who is already seated

void solve() {
    if (cur.size() == n) { print(cur); return; }  // 1. BASE: all seats filled, photo ready
    for (int i = 0; i < n; i++) {                   // 2. TRY: try every friend
        if (used[i]) continue;                      //    already seated? skip
        used[i] = true;  cur.push_back(i);          //    seat them + tick
        solve();                                    //    move to the next seat
        cur.pop_back();  used[i] = false;           // 3. UNDO: stand them up + remove the tick
    }
}
// call: solve();
```

| Part | Meaning |
|---|---|
| `cur.size() == n` | All seats filled → one complete order |
| `for i` | Try every friend for this seat |
| `used[i]` | Tick: this friend is already in some seat |
| `push_back` + `used = true` | Seat them + tick |
| `pop_back` + `used = false` | Stand them up + remove the tick (backtrack) |

---

<!-- viz -->

## 4. Flow: the tree and the output order
```
                     solve()  cur=[]
           S /            A |            \ V
        [S]               [A]             [V]
       A/  \V            S/  \V          S/  \A
   [S,A]  [S,V]      [A,S]  [A,V]    [V,S]  [V,A]
     |      |          |      |        |      |
   SAV    SVA        ASV    AVS      VSA    VAS
```
Branches per level: **3 → 2 → 1**. Output: `SAV SVA ASV AVS VSA VAS` → 6.

---

## 5. Why must the tick be removed? (the most common bug)
`used[]` is shared. If you forget `used[i] = false`, a friend who sat once will always look "seated".
The first photo SAV gets made, then nobody is free → **just 1 photo** instead of 6.
Same rule as EP 08: make a choice → explore → **undo the choice**.

---

## 6. Interview gotchas
1. **Count:** n! grows very fast. 5! = 120, 10! = 3,628,800, 12! ≈ 479 million. For n > 10-11, printing every permutation isn't practical.
2. **Time:** O(n · n!) (n! orders, O(n) to copy/print each). Space: O(n) recursion + used[].
3. **Duplicates (LeetCode 47):** "ABB" doesn't have 3! = 6, only **3** distinct: ABB, BAB, BBA. Sort, and with `if (i > 0 && a[i] == a[i-1] && !used[i-1]) continue;` don't put the same value in the same seat again.
4. **Swap method:** instead of `used[]`, bring each `i >= k` into seat `k` by swapping, recurse, then swap back. Same n!, no extra array.
5. **Next permutation:** C++ `next_permutation(a.begin(), a.end())` gives every order of a sorted array in lexicographic order, without recursion.

---

**One-line:** one question per seat: who sits here? Seat whoever is free, move on, then stand them back up.
Next episode: **N-Queens**, when some paths are blocked in advance. Follow @confuse__coder 🔁
