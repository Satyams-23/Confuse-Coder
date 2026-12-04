# Chat Memory (chat history)
*@confuse__coder.dev · AI/ML S2 EP 02 (AI memory) ka project*

AI model ko pichli call yaad nahi rehti. Tum woh chhota sa code likho jo poori chat har call ke saath bheje, taaki AI ko tumhara naam yaad rahe.

**Tum teen chhote functions likhoge:** `add_turn()`, `build_input()` aur `chat()` in `starter.py`.

---

## Problem
Pehli call: "mera naam Satyam hai". Doosri call: "mera naam kya hai?". AI kehta hai "Mujhe nahi pata", kyunki har call bilkul nayi hoti hai.

Fix: ek `history` list rakho. Har sawaal aur har jawab usme jodo, aur har call mein **poori list ek text bana kar** bhejo.

## Reel se connection
| Reel | Code |
|---|---|
| "Har call bilkul nayi hoti hai" | `fake_model(text)` in `feed.py`: sirf `text` dekhta hai |
| "Ek list. Har sawaal aur jawab usme jodo" | `add_turn(history, role, text)` |
| "Har call mein poori list bhejo" | `build_input(history)` → `chat()` |
| "Pachaasva message, saare unchas dobara" | run ke end mein "AI ne N lines padhi" |

## Files
| Ready file | Your job | Answer |
|---|---|---|
| `python/feed.py` (fake model, real Gemini call, tests) | `python/starter.py`: 3 functions (~6 lines) | `python/solution.py` |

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
`--forget` sirf "bina memory" wala hissa chalata hai.

## Expected output
Solution, offline:
```
=== 1. BINA MEMORY (har call akeli) ===
  > mera naam Satyam hai
    AI: Hi Satyam! 👋
  > mera naam kya hai?
    AI: Mujhe nahi pata.
=== 2. MEMORY KE SAATH (poori chat har baar) ===
  > mera naam Satyam hai
    AI: Hi Satyam! 👋
  > mera naam kya hai?
    AI: Tumhara naam Satyam hai.
   (aakhri call mein AI ne 3 lines padhi, tumne likhi sirf 1)
=== 3. TESTS ===
  [PASS] ... (8 tests)
Sab pass! Tumne AI ko memory de di.
```
`--live` mein AI ke jawab ke shabd alag ho sakte hain. Tests hamesha offline fake model pe chalte hain.

## Hint
`chat()` mein order important hai: pehle sawaal history mein jodo, phir `model(build_input(history))` call karo, phir jawab jodo. Line ka format hai `f"{role}: {text}"`.

## Level up
1. 10 sawaal poochho aur har call se pehle `len(build_input(history))` print karo. Chat jitni lambi, input utna bada. Isi wajah se lambi chat slow aur mehngi hoti hai.
2. History ko last 6 lines tak kaat do (`history[-6:]`). Ab bahut pehle bataya naam yaad rehta hai?
3. Gemini ka shortcut try karo: `previous_interaction_id=pichli_call.id`. Server purani chat khud jod deta hai. Dhyan do: `system_instruction` har call mein dobara dena padta hai.
