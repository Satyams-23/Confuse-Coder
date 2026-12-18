# RAG: how chatting with your own PDF works
*@confuse__coder.dev · AI/ML S2 EP 04 · Reel: You gave it 300 pages, ChatGPT reads 12*

---

## 1. Idea in one line
RAG means: first find the right page, then ask the AI to answer only from that page.

RAG = Retrieval-Augmented Generation. Retrieval = finding, generation = writing the answer.

## 2. Problem: the book doesn't fit
AI can read only a limited amount of text at once. The maximum input for ChatGPT's GPT Instant:

| Plan | At once |
|---|---|
| Free | ~12 pages |
| Go, Plus | ~40 pages |
| Pro | ~250 pages |

(source: ChatGPT pricing page, checked 7 Dec 2026)

You can upload a bigger file. The limit is how much text the model looks at in one go.

## 3. Why Ctrl+F fails
Question: "I've bunked a lot. Can I still write the exam?"

Rulebook, page 212: "Candidates with attendance below 75% shall not appear in the end-semester examination."

The word "bunk" isn't in the rulebook, so Ctrl+F finds 0 results. **The words are different; the meaning is the same.**

## 4. Searching by meaning: embeddings
An embedding model turns every piece of text into a list of numbers. Texts with similar meanings get numbers that are close together. The "bunk" question lands close to the "attendance" page.

## 5. The 4 steps of RAG
1. **Split**: cut the PDF into small pieces (chunks).
2. **Index**: make an embedding for each piece and save it.
3. **Find**: make an embedding for the question and pull out the closest pieces.
4. **Ask**: send those pieces and the question to the AI.

Steps 1 and 2 happen once. Steps 3 and 4 happen for every question.

## 6. Code
```python
def closeness(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    size = math.hypot(*a) * math.hypot(*b)
    return dot / size if size else 0

def search(question_vec, index, k):
    scores = {page: closeness(question_vec, vec)
              for page, vec in index.items()}
    best = sorted(scores, key=scores.get, reverse=True)[:k]
    return [page for page in best if scores[page] > 0]
```
A vector database does this same `search()` quickly over millions of pieces.

## 7. A prompt worth saving
```text
Answer only from this file.
Quote the line, with the page number.
If it's not there, say NOT FOUND.
```
This makes wrong answers easier to catch, but it's not a guarantee. Open the page and check the line yourself. With a big PDF, ask one specific question, or go chapter by chapter.

## 8. In production
Company document bots are usually built on this pattern. There, keyword search and meaning search run together, more than one piece is sent, and the source is shown with the answer.

## 9. Common mistakes
- If the wrong page is found, the answer will be wrong too. Check the search first, then the prompt.
- "Summarise the whole book" is hard for RAG, because the answer isn't on any single page.
- A scanned PDF holds photos, not text. It needs OCR first.

## 10. Project
[PDF Chat](https://www.confuse-coder.site/projects/34_pdf_chat): you write `closeness()`, `search()` and `build_prompt()`, and pull page 212 out of a 300-page rulebook.
