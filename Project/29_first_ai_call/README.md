# First AI Call (LLM API request)
*@confuse__coder.dev · AI/ML S2 EP 01 · Reel: Your own ChatGPT, in your own code. 4 lines, ₹0*

Library ki 4 lines ke andar asal mein ek hi kaam hota hai: ek JSON request internet pe jaati hai aur ek JSON reply wapas aata hai. Is project mein tum wahi call bina kisi library ke khud banaoge, sirf Python ke `urllib` se. Key nahi hai toh bhi chalega, kyunki ek real-shape sample reply se offline test hota hai.

---

## Reel se connection
| Reel | Code |
|---|---|
| "Which model, and what question" | `make_body(question)` → `{"model": ..., "input": ...}` |
| "This key is your password. Don't put it in your code" | `make_headers(key)`: key env se aati hai, header mein jaati hai |
| "One request goes. One reply comes back" | `send()` in `feed.py` (already written) |
| "Sent it back as text" | `read_answer(reply)`: `steps` → `model_output` → `text` |

## Files (Python)
| Ready file | Your job | Answer |
|---|---|---|
| `python/feed.py` (HTTP send, sample reply, tests) | `python/starter.py`: `make_body()` + `make_headers()` + `read_answer()` (~12 lines) | `python/solution.py` |

## Run
```bash
cd python
python starter.py
```

With a real key (free from Google AI Studio → Get API key):
```bash
export GEMINI_API_KEY="your-key"     # Windows PowerShell: $env:GEMINI_API_KEY="your-key"
python starter.py
```

## Expected output (solution, offline)
```
=== 1. REQUEST BODY (ye internet pe jaata hai) ===
   {"model": "gemini-4-hydrogen", "input": "Chai kaise banti hai?"}
=== 2. HEADERS (key yahan, code mein nahi) ===
   {'Content-Type': 'application/json', 'x-goog-api-key': '', 'Api-Revision': '2026-05-20'}
=== 3. SEND -> REPLY ===
   (GEMINI_API_KEY nahi mili: offline sample reply use kar rahe hain)
   status: completed | tokens: 61
=== 4. JAWAB ===
   Paani ubaalo, chai patti aur adrak daalo. Doodh aur cheeni milao, 2 minute pakao, chaan lo.
=== 5. TESTS ===
  [PASS] ... (8 tests)
Sab pass! Tumne bina kisi library ke AI ko call kar liya.
```

## Hint
The reply has more than one step (a `thought` step comes first). Loop over `reply["steps"]`, stop at the one whose `type` is `"model_output"`, and join the `text` of its content parts with `"".join(...)`.

## Try these after it passes
1. Ask your own question with a real key. Print `reply["usage"]`: how many tokens did your question cost, and how many did the answer?
2. Make a tiny chat loop: `input()` a question, call the API, print the answer, repeat. Then tell it your name and ask it back. Does it remember? (Hint: look up `previous_interaction_id`.)
3. Never print a full key: the ready file shows only the last 4 characters. Why does that matter in screenshots and logs?
