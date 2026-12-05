# Hidden Line (system prompt)
*@confuse__coder.dev · AI/ML S2 EP 03 (system prompt) ka project*

Same sawaal, same AI. Bas upar ek line badlo, aur jawab badal jaata hai. Tum woh line banaoge (ROLE + RULES + FORMAT) aur use request mein daaloge.

**Tum teen chhote functions likhoge:** `build_prompt()`, `make_request()` aur `ask()` in `starter.py`.

---

## Problem
Sawaal: "2 + 3 × 4 kitna hota hai?"
- Bina system line: AI kehta hai `14`.
- "Tum ek strict maths teacher ho. Seedha answer mat do." upar jodo: AI kehta hai "Answer nahi dunga 🙂 Pehle tum batao: + pehle hoga ya ×?"

Model wahi hai. Sirf request mein `system_instruction` badla.

## Reel se connection
| Reel | Code |
|---|---|
| "Upar ek line jodi" | `make_request()` mein `"system_instruction"` |
| "AI pehle woh padhta hai, phir tumhara sawaal" | `fake_model(body)` in `feed.py`: pehle system line padhta hai |
| "Role, Rules, Format" | `build_prompt(role, rules, fmt)` |
| "Model same, line alag" | 3 personas, same sawaal, 3 alag jawab |

## Files
| Ready file | Your job | Answer |
|---|---|---|
| `python/feed.py` (fake model, real Gemini call, tests) | `python/starter.py`: 3 functions (~8 lines) | `python/solution.py` |

## Run
```bash
cd python
python starter.py
```

Real AI ke saath (free key: Google AI Studio → Get API key):
```bash
export GEMINI_API_KEY="your-key"   # PowerShell: $env:GEMINI_API_KEY="your-key"
python starter.py --live
```
Windows pe emoji error aaye toh pehle: `$env:PYTHONIOENCODING="utf-8"`

## Expected output
Solution, offline:
```
=== 1. SAME SAWAAL: 2 + 3 × 4 kitna hota hai? ===
--- KOI LINE NAHI ---
  AI: 14
--- STRICT MATHS TEACHER ---
  SYSTEM: ROLE: Tum ek strict maths teacher ho.
          RULES: Seedha answer mat do. Pehle ek sawaal poochho.
          FORMAT: Max 2 lines.
  AI: Answer nahi dunga 🙂 Pehle tum batao: + pehle hoga ya ×?
--- HINGLISH DOST ---
  ...
  AI: Bhai, Step 1: 3 × 4 = 12
      Step 2: 2 + 12 = 14
=== 2. TESTS ===
  [PASS] ... (9 tests)
Sab pass! Ek line se tumne AI ka behaviour badal diya.
```
`--live` mein AI ke shabd alag honge (real model hai). Tests hamesha offline fake model pe chalte hain.

## Hint
`build_prompt()`: `[("ROLE", role), ("RULES", rules), ("FORMAT", fmt)]` pe loop chalao, khaali text skip karo, `"\n".join(...)`. `make_request()` mein khaali system ho toh key daalo hi mat.

## Level up
1. Apna persona jodo `PERSONAS` mein (`feed.py`), jaise "Tum ek interview coach ho", aur `--live` pe chalao.
2. Same system line ko user ke sawaal ke andar chipka do (system_instruction hata ke). Jawab kitna badla? Real model mein system line zyada "strong" hoti hai.
3. EP02 ka memory code jodo: `previous_interaction_id` ke saath bhi `system_instruction` har call mein dobara bhejna padta hai. Bhool jao toh teacher wapas normal ho jaata hai.
