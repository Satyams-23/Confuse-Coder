# LangChain: a PDF bot in 10 lines
*@confuse__coder.dev · AI/ML S2 EP 05 · Reel: PDF bot, 10 lines*

---

## 1. Idea in one line
LangChain isn't an AI. It's a box of ready-made parts that you join together to build an AI app.

## 2. Setup
```bash
pip install langchain langchain-google-genai pypdf numpy
```
Get a free key from Google AI Studio and set it:
```bash
export GEMINI_API_KEY="your-key"   # PowerShell: $env:GEMINI_API_KEY="your-key"
```

## 3. The whole bot
Put your PDF in this folder as `my.pdf`.
```python
from pypdf import PdfReader
from langchain.chat_models import init_chat_model
from langchain.embeddings import init_embeddings
from langchain_core.vectorstores import InMemoryVectorStore
pages = [f"[page {n}] {p.extract_text()}" for n, p in enumerate(PdfReader("my.pdf").pages, 1)]
db = InMemoryVectorStore.from_texts(pages, init_embeddings("google_genai:gemini-embedding-2"))
llm = init_chat_model("google_genai:gemini-4-hydrogen")
question = input("Ask: ")
found = [d.page_content for d in db.similarity_search(question, k=3)]
print(llm.invoke(f"Answer only from these pages. Quote the line, with the page number. If it's not there, say NOT FOUND.\n{found}\nQuestion: {question}").text)
```

## 4. What each line does
| Line | Job |
|---|---|
| 1-4 | Import the parts |
| 5 | Read the PDF's pages |
| 6 | Store the pages with their meaning |
| 7 | Pick the AI |
| 8-9 | Take the question, find the 3 closest pages |
| 10 | Send those pages and the question to the AI |

This is the same RAG: find first, then ask.

## 5. Line 7: switch the AI
```python
llm = init_chat_model("anthropic:claude-sonnet-5-5")
```
This needs `pip install langchain-anthropic` and an `ANTHROPIC_API_KEY` (paid). **The other 9 lines stay the same.** The search in line 6 keeps running on Gemini.

In production, too, the model name is kept in one place (config) so it's easy to change. After switching, test the answers again; every model writes a little differently.

## 6. Common mistakes
- **An old tutorial:** if the code imports from `langchain_community`, stop. That package is being shut down (source: LangChain, GitHub issue 674, May 2026).
- **A `numpy` error:** run `pip install numpy`; the search needs it.
- **Rate limit (429):** the free tier has a limit. Start with a small PDF.
- **A scanned PDF:** it holds photos, not text. It needs OCR first.
- **A private PDF:** Google may use free-tier data to improve its products. Don't upload Aadhaar, bank or office files.

## 7. This bot's limits
The store lives only in memory, so the index is gone when the program stops. A real app also needs a vector database, smaller chunks and a login. For learning, 10 lines are enough.

## 8. When you don't need LangChain
Just sending one question to an AI? The provider's own library is enough. LangChain helps when you have to join many parts.

## 9. Project
[Ten Line PDF Bot](https://www.confuse-coder.site/projects/35_ten_line_pdf_bot): join the three parts yourself, test without an API key, then run it on your own PDF.
