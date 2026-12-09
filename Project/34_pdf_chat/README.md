# PDF Chat (RAG)
*@confuse__coder.dev · AI/ML S2 EP 04 (RAG) ka project*

300 page ki rulebook AI mein fit nahi hoti. Tum pehle sahi page dhoondoge, phir sirf wahi page AI ko bhejoge.

**Tum teen chhote functions likhoge:** `closeness()`, `search()` aur `build_prompt()` in `starter.py`.

---

## Problem
Sawaal: "Bahut bunk ho gaya. Paper de sakta hu?"
- Ctrl+F "bunk": 0 results.
- Saare 300 pages ek saath: model ki limit 12 hai, error.
- Meaning se search: page 212, "attendance below 75% shall not appear".

## Reel se connection
| Reel | Code |
|---|---|
| "Ek baar mein lagbhag 12" | `MAX_PAGES = 12` in `feed.py` |
| "Words nahi, meaning match" | `closeness()` |
| "Page 212 nikaalta hai" | `search()` |
| "Sirf is file se jawab do" | `build_prompt()` |

## Files
| Ready file | Your job | Answer |
|---|---|---|
| `python/feed.py` (rulebook, embeddings, fake model, tests) | `python/starter.py`: 3 functions | `python/solution.py` |

Offline embedding ek chhoti topic list hai, taaki bina key ke chale. Real embedding model ye matlab khud seekhta hai.

## Run
```bash
cd python
python starter.py
```

Real Gemini ke saath (Google AI Studio → Get API key):
```bash
export GEMINI_API_KEY="your-key"   # PowerShell: $env:GEMINI_API_KEY="your-key"
python starter.py --live
```

## Expected output
Solution, offline:
```
=== 1. CTRL+F 'bunk' ===
  0 results in 300 pages
=== 2. SAARE 300 PAGES EK SAATH ===
  AI: ERROR: 300 pages bheje, limit 12 hai.
=== 3. PEHLE DHOONDO, PHIR POOCHHO ===
  Q: Bahut bunk ho gaya. Paper de sakta hu?
  pages bheje: [212]
  AI: "Candidates with attendance below 75% shall not appear in the end-semester examination." (page 212)
  Q: Canteen mein momos milte hain?
  pages bheje: []
  AI: NOT FOUND
=== 4. TESTS ===
  [PASS] ... (8 tests)
Sab pass! Tumne RAG bana liya.
```

## Hint
`closeness()` cosine similarity hai: dot product ko dono lengths se divide karo. `search()` mein har page ka score ek dict mein rakho, phir `sorted(scores, key=scores.get, reverse=True)[:k]`.

## Level up
1. `RULES` mein apne college ke 3 rules jodo aur unpe sawaal poochho.
2. Offline "haazri kam hai" chalta hai, par "class nahi gaya" nahi. Kyun? `TOPICS` dekho, phir `--live` mein wahi sawaal try karo.
3. Apni text file padho, 500 characters ke tukde banao, aur unhe pages ki jagah use karo.
