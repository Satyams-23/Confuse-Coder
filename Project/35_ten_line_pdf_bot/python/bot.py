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
