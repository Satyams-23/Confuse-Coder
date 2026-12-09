"""PDF Chat - READY file (300-page rulebook, embeddings, fake model, tests). You only edit starter.py."""
import json
import os
import re
import sys
import urllib.request

API = "https://generativelanguage.googleapis.com/v1beta/"
MODEL = "gemini-4-hydrogen"
EMBED_MODEL = "models/gemini-embedding-2"
MAX_PAGES = 12          # our fake model refuses more than this in one prompt
QUESTION = "Bahut bunk ho gaya. Paper de sakta hu?"
MISSING = "Canteen mein momos milte hain?"

# a made-up college rulebook: 6 useful pages, the rest is filler
RULES = {
    18: "Tuition fees must be paid by the 10th. A late fine of Rs 50 per day applies.",
    64: "Hostel gates close at 10 PM. Late entry needs written permission from the warden.",
    97: "Library books are issued for 14 days. A fine applies after the due date.",
    140: "Students must wear an identity card inside the campus.",
    212: "Candidates with attendance below 75% shall not appear in the end-semester examination.",
    251: "Applications for re-evaluation of an answer script close 7 days after results.",
}
PAGES = {n: RULES.get(n, f"Annexure {n}. This page is intentionally left blank.") for n in range(1, 301)}

# toy "meaning" map: each word points to a topic. A real embedding model LEARNS this.
TOPICS = [
    {"attendance", "bunk", "bunked", "haazri", "absent"},
    {"examination", "exam", "paper", "appear"},
    {"fees", "fee", "fine", "paid", "paisa"},
    {"hostel", "warden", "gates", "room"},
    {"library", "books", "kitab"},
    {"identity", "card", "campus"},
    {"re-evaluation", "script", "results", "recheck"},
    {"canteen", "momos", "food", "khana"},
]


def fake_embed(text):
    words = re.findall(r"[a-z-]+", text.lower())
    return [sum(w in topic for w in words) for topic in TOPICS]


def fake_model(prompt):
    """Offline stand-in for an LLM: can only use the pages that are inside the prompt."""
    pages = re.findall(r"\[page (\d+)\] (.+)", prompt)
    if len(pages) > MAX_PAGES:
        return f"ERROR: {len(pages)} pages bheje, limit {MAX_PAGES} hai."
    if not pages:
        return "NOT FOUND"
    number, text = pages[0]
    return f'"{text}" (page {number})'


def _post(path, body):
    headers = {"Content-Type": "application/json", "x-goog-api-key": os.environ["GEMINI_API_KEY"]}
    req = urllib.request.Request(API + path, data=json.dumps(body).encode(), headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.loads(resp.read())


def real_embed(texts):
    reqs = [{"model": EMBED_MODEL, "content": {"parts": [{"text": t}]}} for t in texts]
    return [e["values"] for e in _post(EMBED_MODEL + ":batchEmbedContents", {"requests": reqs})["embeddings"]]


def real_model(prompt):
    for step in _post("interactions", {"model": MODEL, "input": prompt}).get("steps", []):
        if step.get("type") == "model_output":
            return "".join(p["text"] for p in step.get("content", []) if p.get("type") == "text").strip()
    return "(no answer)"


def run(closeness, search, build_prompt):
    index = {n: fake_embed(t) for n, t in PAGES.items()}

    print("=== 1. CTRL+F 'bunk' ===")
    print(f"  {sum('bunk' in t.lower() for t in PAGES.values())} results in {len(PAGES)} pages")

    print("=== 2. SAARE 300 PAGES EK SAATH ===")
    print("  AI:", fake_model("\n".join(f"[page {n}] {t}" for n, t in PAGES.items())))

    print("=== 3. PEHLE DHOONDO, PHIR POOCHHO ===")
    for q in (QUESTION, MISSING):
        hits = search(fake_embed(q), index, 1)
        print(f"  Q: {q}\n  pages bheje: {hits}")
        print("  AI:", fake_model(build_prompt(q, hits, PAGES)))

    print("=== 4. TESTS ===")
    ok = []

    def check(name, cond):
        ok.append(bool(cond))
        print(f"  [{'PASS' if cond else 'FAIL'}] {name}")

    check("closeness: same direction = 1", abs(closeness([1, 2], [2, 4]) - 1) < 1e-9)
    check("closeness: alag topic = 0", closeness([1, 0], [0, 1]) == 0 and closeness([1, 1], [1, 0]) > 0.7)
    check("closeness: khaali vector pe crash nahi", closeness([0, 0], [1, 1]) == 0 and closeness([1, 1], [1, 1]) > 0.99)
    check("search: bunk wala sawaal -> page 212", search(fake_embed(QUESTION), index, 1) == [212])
    check("search: fees + late -> page 18 pehle", search(fake_embed("fees kab tak?"), index, 2)[:1] == [18])
    check("search: momos -> kuch nahi mila", search(fake_embed(MISSING), index, 3) == [] and search([1, 1] + [0] * 6, index, 1))
    p = build_prompt("Q?", [18, 212], PAGES)
    check("build_prompt: pages + sawaal", f"[page 18] {PAGES[18]}" in p and f"[page 212] {PAGES[212]}" in p and "Q?" in p)
    check("build_prompt: NOT FOUND rule", "NOT FOUND" in p)
    print("Sab pass! Tumne RAG bana liya." if all(ok) else "Kuch fail hua. starter.py ke TODO dekho.")

    if "--live" in sys.argv:
        if not os.environ.get("GEMINI_API_KEY"):
            print("(GEMINI_API_KEY nahi mili: live part skip)")
            return
        print("=== 5. REAL GEMINI (6 rule pages) ===")
        vecs = real_embed([f"task: search result | query: {QUESTION}"]
                          + [f"title: none | text: {t}" for t in RULES.values()])
        hits = search(vecs[0], dict(zip(RULES, vecs[1:])), 2)
        print(f"  pages bheje: {hits}\n  AI:", real_model(build_prompt(QUESTION, hits, PAGES)))
