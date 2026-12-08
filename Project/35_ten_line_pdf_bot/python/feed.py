"""Ten Line PDF Bot - READY file (PDF, offline embeddings, fake model, tests). You only edit starter.py."""
import re
from pathlib import Path

from langchain_core.embeddings import Embeddings
from langchain_core.messages import AIMessage
from langchain_core.runnables import RunnableLambda
from pypdf import PdfReader

PDF = Path(__file__).with_name("rulebook.pdf")   # 300 pages, made-up college
QUESTION = "I bunked too much. Can I sit the exam?"

# toy "meaning" map. A real embedding model LEARNS this.
TOPICS = [
    {"attendance", "bunk", "bunked", "absent"},
    {"examination", "exam", "paper"},
    {"fees", "fee", "fine", "paid"},
    {"hostel", "warden", "gates"},
    {"library", "books"},
    {"annexure", "blank"},
]


class OfflineEmbeddings(Embeddings):
    """Same two methods every LangChain embedding model has."""

    def embed_query(self, text):
        words = re.findall(r"[a-z]+", text.lower())
        return [float(sum(w in topic for w in words)) for topic in TOPICS] + [0.01]

    def embed_documents(self, texts):
        return [self.embed_query(t) for t in texts]


def fake_llm(name):
    """Offline stand-in for an LLM: quotes the first page it finds in the prompt."""
    def reply(prompt):
        hit = re.search(r"\[page (\d+)\] ([^\[\]'\"\n]+)", str(prompt))
        return AIMessage(f'{name}: "{hit[2].strip()}" (page {hit[1]})' if hit else f"{name}: NOT FOUND")
    return RunnableLambda(reply)


def run(build_db, find, answer):
    pages = [f"[page {n}] {p.extract_text().strip()}" for n, p in enumerate(PdfReader(PDF).pages, 1)]
    print(f"=== 1. PDF ===\n  {len(pages)} pages")
    db = build_db(pages, OfflineEmbeddings())
    found = find(db, QUESTION, 3) if db else []

    print(f"=== 2. SAME BOT, 2 AI ===\n  Q: {QUESTION}")
    for name in ("AI-1", "AI-2"):
        print(" ", answer(fake_llm(name), found, QUESTION))

    print("=== 3. TESTS ===")
    seen = []
    spy = RunnableLambda(lambda p: seen.append(str(p)) or AIMessage("ok"))
    reply = answer(spy, ["[page 7] hello"], "Q?")
    prompt = seen[0] if seen else ""
    tests = {
        "build_db: 300 pages store mein": db is not None and len(db.store) == 300,
        "find: 3 pages, text ki list": len(found) == 3 and all(isinstance(t, str) for t in found),
        "find: page 212 sabse upar": bool(found) and str(found[0]).startswith("[page 212]"),
        "answer: page aur sawaal prompt mein": "[page 7] hello" in prompt and "Q?" in prompt,
        "answer: NOT FOUND rule": "NOT FOUND" in prompt,
        "answer: sirf text return": reply == "ok",
    }
    for name, ok in tests.items():
        print(f"  [{'PASS' if ok else 'FAIL'}] {name}")
    print("Sab pass! Ab bot.py apni PDF pe chalao." if all(tests.values()) else "Kuch fail hua. starter.py ke TODO dekho.")
