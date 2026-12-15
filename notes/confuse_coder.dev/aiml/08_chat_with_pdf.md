# RAG: apni PDF se chat kaise hoti hai
*@confuse__coder.dev · AI/ML S2 EP 04 · Reel: 300 page diye, ChatGPT 12 padhta hai*

---

## 1. Idea in one line
RAG ka matlab: pehle sahi page dhoondo, phir AI se sirf us page ke basis pe jawab maango.

RAG = Retrieval-Augmented Generation. Retrieval = dhoondna, generation = jawab likhna.

## 2. Problem: book fit nahi hoti
AI ek baar mein limited text padh sakta hai. ChatGPT ke GPT Instant ka input maximum:

| Plan | Ek baar mein |
|---|---|
| Free | ~12 pages |
| Go, Plus | ~40 pages |
| Pro | ~250 pages |

(source: ChatGPT pricing page, checked 7 Dec 2026)

File isse badi upload ho sakti hai. Limit is baat ki hai ki model ek baar mein kitna text dekhta hai.

## 3. Ctrl+F kyun fail hota hai
Sawaal: "Bahut bunk ho gaya. Paper de sakta hu?"

Rulebook, page 212: "Candidates with attendance below 75% shall not appear in the end-semester examination."

Rulebook mein "bunk" likha hi nahi hai, isliye Ctrl+F ko 0 results milte hain. **Words alag hain, matlab same hai.**

## 4. Meaning se search: embeddings
Embedding model har text ko numbers ki list bana deta hai. Milte-julte matlab wale texts ke numbers paas hote hain. "Bunk" wala sawaal "attendance" wale page ke paas aata hai.

## 5. RAG ke 4 steps
1. **Todo**: PDF ko chhote tukdon (chunks) mein baanto.
2. **Index**: har tukde ka embedding banao aur save karo.
3. **Dhoondo**: sawaal ka embedding banao, sabse paas wale tukde nikaalo.
4. **Poochho**: wahi tukde aur sawaal AI ko bhejo.

Step 1 aur 2 ek baar hote hain. Step 3 aur 4 har sawaal pe.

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
Vector database yahi `search()` lakhon tukdon pe tezi se karta hai.

## 7. Prompt jo save karna hai
```text
Answer only from this file.
Quote the line, with the page number.
If it's not there, say NOT FOUND.
```
Isse galat jawab pakadna aasaan hota hai, par guarantee nahi hai. Page khol ke line khud check karo. Badi PDF mein ek specific sawaal poochho, ya chapter by chapter chalo.

## 8. Production mein
Company ke document bots aam taur pe isi pattern pe bante hain. Wahan keyword search aur meaning search dono saath chalte hain, ek se zyada tukde bheje jaate hain, aur jawab ke saath source dikhaya jaata hai.

## 9. Common mistakes
- Galat page mila toh jawab bhi galat hoga. Pehle search check karo, phir prompt.
- "Poori book ka summary do" RAG ke liye mushkil hai, kyunki jawab kisi ek page pe nahi hai.
- Scanned PDF mein text nahi, photo hoti hai. Pehle OCR chahiye.

## 10. Project
[PDF Chat](https://www.confuse-coder.site/projects/34_pdf_chat): tum `closeness()`, `search()` aur `build_prompt()` likhoge, aur 300 page ki rulebook se page 212 nikaaloge.
