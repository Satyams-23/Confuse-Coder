# Ten Line PDF Bot (LangChain)
*@confuse__coder.dev · AI/ML S2 EP 05 (LangChain) ka project*

Apni PDF se chat karne wala bot, 10 line Python mein. Pehle uske teen parts khud jodo, phir apni PDF pe chalao.

**Tum teen chhote functions likhoge:** `build_db()`, `find()` aur `answer()` in `starter.py`.

---

## Problem
300 page ki rulebook hai aur sawaal hai: "I bunked too much. Can I sit the exam?"
LangChain ke ready-made parts se page 212 dhoondo aur AI se jawab lo.

## Reel se connection
| Reel | Code |
|---|---|
| "Ek part pages store karta hai" | `build_db()` |
| "Ek sahi page dhoondta hai" | `find()` |
| "Ek AI se poochhta hai" | `answer()` |
| "Line 7: AI ka naam badlo" | `llm` parameter, aur `bot.py` ki line 7 |

## Files
| Ready file | Your job | Answer |
|---|---|---|
| `python/feed.py` (offline AI, tests), `python/rulebook.pdf` | `python/starter.py`: 3 functions | `python/solution.py` |

`python/bot.py` reel wala 10-line bot hai. Ye real Gemini use karta hai.

## Run
Practice, bina API key ke:
```bash
cd python
pip install -r requirements.txt
python starter.py
```

Apni PDF ke saath (Google AI Studio → Get API key). PDF ko `python` folder mein `my.pdf` naam se rakho:
```bash
export GEMINI_API_KEY="your-key"   # PowerShell: $env:GEMINI_API_KEY="your-key"
python bot.py
```
Chhoti PDF se shuru karo, free tier pe rate limit hoti hai. Private PDF mat daalo: free tier ka data Google apne products improve karne mein use kar sakta hai.

## Expected output
Solution, offline:
```
=== 1. PDF ===
  300 pages
=== 2. SAME BOT, 2 AI ===
  Q: I bunked too much. Can I sit the exam?
  AI-1: "Candidates with attendance below 75% shall not appear in the end-semester examination." (page 212)
  AI-2: "Candidates with attendance below 75% shall not appear in the end-semester examination." (page 212)
=== 3. TESTS ===
  [PASS] ... (6 tests)
Sab pass! Ab bot.py apni PDF pe chalao.
```

## Hint
`InMemoryVectorStore.from_texts(pages, embeddings)` store banata hai. `db.similarity_search(question, k=k)` documents deta hai, text unke `.page_content` mein hota hai.

## Level up
1. `bot.py` ki line 8 se 10 ko `while True:` mein daalo, taaki baar-baar sawaal poochh sako.
2. Do PDF ek saath padho, aur har page ke aage file ka naam bhi jodo.
3. Line 7 mein doosra AI lagao, jaise `"anthropic:claude-sonnet-5-5"`. Uska package (`langchain-anthropic`) aur key chahiye.
