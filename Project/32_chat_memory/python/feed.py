"""Chat Memory - READY file (fake model, optional real Gemini call, tests). You only edit starter.py."""
import json
import os
import re
import sys
import urllib.request

URL = "https://generativelanguage.googleapis.com/v1beta/interactions"
MODEL = "gemini-4-hydrogen"
API_REVISION = "2026-05-20"


def fake_model(text):
    """Offline stand-in for an LLM. Like a real model it is STATELESS:
    it only sees `text` (this call's input). Nothing is kept between calls."""
    asks_name = re.search(r"naam kya hai\??\s*$", text.strip(), re.I)
    if asks_name:
        found = [n for n in re.findall(r"mera naam (\w+) hai", text, re.I) if n.lower() != "kya"]
        return f"Tumhara naam {found[-1]} hai." if found else "Mujhe nahi pata."
    m = re.search(r"mera naam (\w+) hai\s*$", text.strip(), re.I)
    if m:
        return f"Hi {m.group(1)}! 👋"
    return "Theek hai."


def real_model(text):
    """Same idea, real Gemini call (EP01 style). Needs GEMINI_API_KEY."""
    body = {"model": MODEL, "input": text}
    headers = {"Content-Type": "application/json",
               "x-goog-api-key": os.environ["GEMINI_API_KEY"],
               "Api-Revision": API_REVISION}
    req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=60) as resp:
        reply = json.loads(resp.read())
    for step in reply.get("steps", []):
        if step.get("type") == "model_output":
            return "".join(p["text"] for p in step.get("content", []) if p.get("type") == "text").strip()
    return "(no answer)"


def check(name, ok):
    print(f"  [{'PASS' if ok else 'FAIL'}] {name}")
    return ok


def tests(add_turn, build_input, chat):
    r = []
    h = []
    add_turn(h, "User", "mera naam Satyam hai")
    r.append(check("add_turn -> 'User: ...' line", h == ["User: mera naam Satyam hai"]))
    add_turn(h, "AI", "Hi Satyam!")
    r.append(check("add_turn order kept", h == ["User: mera naam Satyam hai", "AI: Hi Satyam!"]))
    r.append(check("build_input = saari lines, newline se judi",
                   build_input(h) == "User: mera naam Satyam hai\nAI: Hi Satyam!"))
    r.append(check("build_input empty -> ''", build_input([]) == ""))

    seen = []
    def spy(text):
        seen.append(text)
        return fake_model(text)
    h2 = []
    a1 = chat(h2, "mera naam Satyam hai", spy)
    a2 = chat(h2, "mera naam kya hai?", spy)
    r.append(check("chat: AI ko naam yaad (poori history gayi)", a2 == "Tumhara naam Satyam hai."))
    r.append(check("chat: doosri call mein pehli line bhi bheji", len(seen) == 2 and "mera naam Satyam hai" in seen[1]))
    r.append(check("chat: history mein 4 lines (2 sawaal + 2 jawab)", len(h2) == 4))
    r.append(check("chat: jawab history mein 'AI: ' ke saath", len(h2) == 4 and h2[1] == f"AI: {a1}" and h2[3] == f"AI: {a2}"))
    return all(r)


def run(add_turn, build_input, chat):
    live = "--live" in sys.argv and os.environ.get("GEMINI_API_KEY")
    model = real_model if live else fake_model
    if "--live" in sys.argv and not live:
        print("(GEMINI_API_KEY nahi mili: offline fake model use kar rahe hain)\n")
    questions = ["mera naam Satyam hai", "mera naam kya hai?"]

    print("=== 1. BINA MEMORY (har call akeli) ===")
    for q in questions:
        print(f"  > {q}\n    AI: {model(q)}")

    if "--forget" not in sys.argv:
        print("=== 2. MEMORY KE SAATH (poori chat har baar) ===")
        h = []
        for q in questions:
            a = chat(h, q, model)
            print(f"  > {q}\n    AI: {a}")
        print(f"   (aakhri call mein AI ne {max(len(h) - 1, 0)} lines padhi, tumne likhi sirf 1)")

    print("=== 3. TESTS ===")
    if tests(add_turn, build_input, chat):
        print("Sab pass! Tumne AI ko memory de di.")
    else:
        print("Kuch fail hua. starter.py ke TODO dekho.")
