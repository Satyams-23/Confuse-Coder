# What is recursion?
*@confuse__coder · Recursion EP 01 · Reel: a function that calls itself*

---

## 1. What is the problem?
You're standing somewhere in the middle of a movie hall queue and want to know your number. You can't count; it's dark.
So you ask the person in front: "what's your number?" They ask the person in front of them... and it goes on.

---

## 2. The concept in simple words
**Recursion** = a function that **calls itself**, each time with a **slightly smaller input**.
- The question **goes forward**: each person asks the one in front.
- The person at the very front says: "I'm number 1" (here the answer is obvious).
- The answer **comes back**: 1 → 2 → 3 → ... up to you.

A big problem = **the same problem, a little smaller**, until the answer becomes obvious.

---

## 3. The code, line by line
```cpp
int position(int n) {          // n = how many people are in front of me
    if (n == 0) return 1;      // at the very front: I'm number 1
    return position(n - 1) + 1; // the number in front of me + 1
}
```

| Part | Meaning |
|---|---|
| `position(n - 1)` | Ask the person in front (a smaller input) |
| `+ 1` | Once their answer comes, work out your own number |
| `n == 0` | The answer is obvious; stop here |

---

## 4. Dry run: position(3)
```
position(3) → position(2) + 1     the question goes forward ↓
  position(2) → position(1) + 1
    position(1) → position(0) + 1
      position(0) = 1              ← the very front
    position(1) = 2                the answer comes back ↑
  position(2) = 3
position(3) = 4
```

---

## 5. Interview gotchas
1. **Recursion = a loop?** You can write any recursion as a loop, but where the problem itself breaks into smaller copies of itself (trees, subsets), recursion is cleaner.
2. **Calling itself isn't enough.** The input must get smaller every time, otherwise it never stops.
3. **How does the function know when to stop?** That's EP 02's topic: the Base Case.
