# LangChain: 10 line mein PDF bot
*@confuse__coder.dev · AI/ML S2 EP 05 · Reel: PDF bot, 10 lines*

---

## 1. Idea in one line
LangChain koi AI nahi hai. Ye ready-made parts ka dabba hai, jinhe jodkar tum AI app banate ho.

## 2. Setup
```bash
pip install langchain langchain-google-genai pypdf numpy
```
Google AI Studio se free key lo aur set karo:
```bash
export GEMINI_API_KEY="your-key"   # PowerShell: $env:GEMINI_API_KEY="your-key"
```

## 3. Poora bot
PDF ko `my.pdf` naam se isi folder mein rakho.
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

## 4. Kaunsi line kya karti hai
| Line | Kaam |
|---|---|
| 1-4 | Parts import karo |
| 5 | PDF ke pages padho |
| 6 | Pages ko meaning ke saath store karo |
| 7 | AI chuno |
| 8-9 | Sawaal lo, 3 sabse paas wale pages dhoondo |
| 10 | Wahi pages aur sawaal AI ko bhejo |

Ye wahi RAG hai: pehle dhoondo, phir poochho.

## 5. Line 7: AI badlo
```python
llm = init_chat_model("anthropic:claude-sonnet-5-5")
```
Iske liye `pip install langchain-anthropic` aur `ANTHROPIC_API_KEY` chahiye (paid). **Baaki 9 line same rehti hain.** Line 6 ka search Gemini pe hi chalta rahega.

Production mein bhi model ka naam ek jagah (config) mein rakhte hain, taaki badalna aasaan ho. Badalne ke baad jawab dobara test karo, har model thoda alag likhta hai.

## 6. Common mistakes
- **Purana tutorial:** `langchain_community` se import karne wala code mile toh ruko. Ye package band kiya ja raha hai (source: LangChain, GitHub issue 674, May 2026).
- **`numpy` error:** `pip install numpy` karo, search ko chahiye.
- **Rate limit (429):** free tier ki limit hai. Chhoti PDF se shuru karo.
- **Scanned PDF:** usme text nahi, photo hoti hai. Pehle OCR chahiye.
- **Private PDF:** free tier ka data Google apne products improve karne mein use kar sakta hai. Aadhaar, bank ya office ki file mat daalo.

## 7. Is bot ki limits
Store sirf memory mein hai, program band toh index khatam. Asli app mein vector database, chhote chunks aur login bhi chahiye. Seekhne ke liye 10 line kaafi hain.

## 8. LangChain kab nahi chahiye
Sirf ek sawaal AI ko bhejna hai? Provider ki apni library kaafi hai. LangChain tab kaam aata hai jab kai parts jodne hon.

## 9. Project
[Ten Line PDF Bot](https://www.confuse-coder.site/projects/35_ten_line_pdf_bot): teen parts khud jodo, bina API key ke test karo, phir apni PDF pe chalao.
