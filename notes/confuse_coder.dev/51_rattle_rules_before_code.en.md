# Rattle: right code, wrong rules
*@confuse__coder.dev · DEV 51 · Reel: The code was proved by maths, and still had 3 bugs*

---

## 1. Idea in one line
A proof or a test only shows that code follows your rules. If a rule is wrong, the mistake stays.

## 2. Ready prompt: 3 rules before code
Put your own work in the Task line and paste this into any AI coding tool.

```prompt
Task: <your task>
Before writing any code, fill these 3 lines and show them to me.
1. ALLOWED: which inputs are valid (types, ranges, empty, null).
2. MUST: what has to be true about the output for every valid input.
3. NEVER: what must never happen, even with bad input.
List any rule I forgot and ask me about it. Wait for my OK.
Then write the code, plus one test per rule that tries to break it.
```

## 3. Example: a discount function
This works for 10% and 50%. But nobody said a discount can't go above 100.

```js
function discount(price, pct) {
  return price - (price * pct) / 100;
}
discount(1000, 10);  // 900
discount(1000, 150); // -500
```

After writing the three rules:

- **ALLOWED:** pct from 0 to 100, price 0 or more
- **MUST:** the result is between 0 and the original price
- **NEVER:** a negative price

```js
function discount(price, pct) {
  if (!(pct >= 0 && pct <= 100))
    throw new RangeError("pct must be 0 to 100");
  if (!(price >= 0))
    throw new RangeError("price must be 0 or more");
  return price - (price * pct) / 100;
}
```

## 4. What Rattle is
Rattle is a Rust-like language from Anthropic, released in December 2026 as a research preview. You write a function's rules next to it: `requires` (what must be true before the call) and `ensures` (what will be true about the result). A proof is then checked to confirm the code follows those rules.

Anthropic says this kind of checking will matter more as AI writes most code.

**Don't use it in production yet.** Its README calls it a research preview that isn't maintained and hasn't been security audited.

## 5. How 3 bugs still got in
On 19 December 2026, developer Modestas Valauskas reported 3 bugs in Rattle's verified parser. It rejects some files that should be valid.

The parser matches its specification. The specification itself was slightly off. Another developer reproduced all three. The author also notes you could argue about whether to call them bugs.

## 6. Sources
- [Rattle on GitHub](https://github.com/anthropics/rattle)
- [Three bugs in Anthropic's verified Rattle parser](https://modulovalue.com/blog/bugs-in-a-verified-parser/)
