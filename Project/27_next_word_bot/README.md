# Next Word Bot (Next-word prediction)
*@confuse__coder.dev · AI/ML EP 04 · Reel: ChatGPT ko khud nahi pata wo kya likhega*

ChatGPT ek time pe sirf agla word guess karta hai, use jodta hai, phir agla. Tum wahi loop chhote scale pe banaoge: 12 lines ki "mummy-talk" padh ke bot gin lega ki kis word ke baad kya aata hai, phir "beta" se poora sentence khud likhega.

---

## Reel se connection
| Reel | Code |
|---|---|
| Har word ke baad kya aaya, wahi seekhna | `count_next(words)` → `{"kha": {"lo": 7, "le": 2, "liya": 1}, ...}` |
| "lo" 70%, "le" 20%, "liya" 10% | `chances("kha", table)` |
| Sabse bada chance jeeta | `predict(..., greedy=True)` |
| Jodo, phir agla, phir agla | `generate()` in `feed.py` (already written) |
| Regenerate pe jawab badalta hai | `predict(..., greedy=False)` = chance ke hisaab se random |

## Files (Python)
| Ready file | Your job | Answer |
|---|---|---|
| `python/feed.py` (text, the generate loop, tests) | `python/starter.py`: `count_next()` + `chances()` + `predict()` (~15 lines) | `python/solution.py` |

## Run
```bash
cd python
python starter.py
```

## Expected output (solution)
```
=== 1. "kha" KE BAAD KYA AAYA? (counts) ===
   {'lo': 7, 'le': 2, 'liya': 1}
=== 2. CHANCES: "beta, khana kha ___" ===
  lo       70%
  le       20%
  liya     10%
=== 3. HAMESHA TOP WORD (greedy) ===
   beta khana kha lo .
=== 4. REGENERATE (chance ke hisaab se, 4 baar) ===
   beta phone rakho .
   beta khana kha le .
   beta padhai karo .
   beta garam khana kha lo thanda ho jayega .
=== 5. TESTS ===
  [PASS] ... (8 tests)
Sab pass! Tumhara bot ChatGPT wala loop chala raha hai.
```

## Hint
`zip(words, words[1:])` gives you every (word, next word) pair. Skip a pair when the first word is `"."`, because a new sentence starts there.

## Try these after it passes
1. Add 5 lines of your own to `TEXT` (your mummy's favourite lines). Which sentence does greedy write now?
2. Your bot only looks at ONE previous word. Change the table key to the last TWO words (`("khana", "kha")`). Do the sentences make more sense?
3. Add a "temperature": raise every count to the power `1 / T` before picking. What happens with T = 0.1? With T = 5?
