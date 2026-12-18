# Embeddings: how Instagram knows what you like
*@confuse__coder.dev · AI/ML EP 03 · Reel: Instagram doesn't listen to your conversations*

An embedding gives every item a list of numbers so that similar items end up close together, and your feed = the closest items.

---

## 1. One idea: every item is a point
Imagine a city where every reel is a house. Comedy reels live in one neighbourhood, coding reels in another, cricket reels in a third.
**Similar = close.** Reels that are alike live close to each other.

---

## 2. Address = a list of numbers = an embedding
In the reel, each reel got three numbers (0 to 9):

| Reel | Comedy | Coding | Cricket |
|---|---|---|---|
| Dev meme | 8 | 9 | 0 |
| Python tutorial | 1 | 9 | 0 |
| Coding joke | 7 | 8 | 0 |
| Virat edit | 1 | 0 | 9 |

That list of numbers (`[8, 9, 0]`) is the **embedding**.

---

## 3. Your address and your feed
Your address = the **average** of what you watched.
Watched the dev meme + the Python tutorial → `[4.5, 9, 0]`, so you live in the coding neighbourhood.

```python
import math

def distance(a, b):
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))

you = [4.5, 9, 0]
print(distance(you, [7, 8, 0]))   # coding joke  → 2.7
print(distance(you, [1, 0, 9]))   # virat edit   → 13.2
```
**Feed = the reels closest to you.** The coding joke is ~3 away and the Virat edit ~13 away, so the coding joke comes first.

---

## 4. Two ways to measure closeness
| Method | What it looks at | When |
|---|---|---|
| Distance | The straight-line distance between two points | The simplest way to understand it |
| Cosine similarity | How much the two point in the same direction (1 = same) | What real systems mostly use |

---

## 5. What's different in the real system
- **Nobody writes** names like "comedy" or "coding". Real embeddings have 100+ numbers and the machine learns them itself.
- The rule is simple: **put things people watch together close to each other.**
- In 2019 Instagram itself wrote that for Explore it builds account embeddings with "ig2vec", similar to **word2vec** for words: accounts watched together in one session move close together.

---

## 6. The link to ChatGPT
- The first step of every LLM: each word (token) gets an embedding
- That's why "meaning = position" works. RAG and vector DBs are built on it later
- Next episode: how ChatGPT writes just one word at a time

---

## 7. Words (glossary)
- **Embedding:** giving an item a list of numbers (a point)
- **Vector:** a list of numbers, like `[8, 9, 0]`
- **Distance / cosine similarity:** how alike two points are
- **Nearest neighbours:** the closest points = recommendations

---

## 8. Project
**[Reel Recommender](https://www.confuse-coder.site/projects/25_reel_recommender)**: write `distance()`, `my_address()` and `recommend()`. Your mini Explore feed will show the coding joke first.

## 9. Practice
1. You watched a cricket meme `[8, 0, 7]`. Is your address closer to the dev meme or the Virat edit? (answer: in the pinned comment)
2. Add one more number, "music", to every reel. What has to change in the code?
3. Use cosine similarity instead of distance. Did the feed change?

**Next (EP04, Season 1 finale):** ChatGPT writes only ONE word at a time.
