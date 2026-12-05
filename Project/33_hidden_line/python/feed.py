"""Hidden Line - READY file (fake model, optional real Gemini call, tests). You only edit starter.py."""
import json
import os
import re
import sys
import urllib.request

URL = "https://generativelanguage.googleapis.com/v1beta/interactions"
MODEL = "gemini-4-hydrogen"
QUESTION = "2 + 3 × 4 kitna hota hai?"


def _solve(question):
    m = re.search(r"(\d+)\s*\+\s*(\d+)\s*[×x*]\s*(\d+)", question)
    return int(m.group(1)) + int(m.group(2)) * int(m.group(3)) if m else None


def fake_model(body):
    """Offline stand-in for an LLM. It reads the SYSTEM line first, then the question."""
    system = body.get("system_instruction", "").lower()
    question = body.get("input", "")
    ans = _solve(question)
    if ans is None:
        return "Theek hai."
    m = re.search(r"(\d+)\s*\+\s*(\d+)\s*[×x*]\s*(\d+)", question)
    a, b, c = (int(g) for g in m.groups())
    if "answer mat do" in system or "don't give the answer" in system:
        reply = "Answer nahi dunga 🙂 Pehle tum batao: + pehle hoga ya ×?"
    elif "steps" in system:
        reply = f"Step 1: {b} × {c} = {b * c}\nStep 2: {a} + {b * c} = {ans}"
    else:
        reply = str(ans)
    if "dost" in system:
        reply = "Bhai, " + reply
    return reply


def real_model(body):
    """Same request body, sent to real Gemini. Needs GEMINI_API_KEY."""
    headers = {"Content-Type": "application/json", "x-goog-api-key": os.environ["GEMINI_API_KEY"]}
    req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=60) as resp:
        reply = json.loads(resp.read())
    for step in reply.get("steps", []):
        if step.get("type") == "model_output":
            return "".join(p["text"] for p in step.get("content", []) if p.get("type") == "text").strip()
    return reply.get("output_text", "(no answer)")


PERSONAS = [
    ("KOI LINE NAHI", ("", "", "")),
    ("STRICT MATHS TEACHER", ("Tum ek strict maths teacher ho.",
                              "Seedha answer mat do. Pehle ek sawaal poochho.", "Max 2 lines.")),
    ("HINGLISH DOST", ("Tum mere coding dost ho.", "Hinglish mein bolo.", "Steps mein samjhao.")),
]


def check(name, ok):
    print(f"  [{'PASS' if ok else 'FAIL'}] {name}")
    return ok


def tests(build_prompt, make_request, ask):
    r = []
    p = build_prompt("Tum teacher ho.", "Answer mat do.", "Max 2 lines.")
    r.append(check("build_prompt: 3 lines ROLE / RULES / FORMAT",
                   p == "ROLE: Tum teacher ho.\nRULES: Answer mat do.\nFORMAT: Max 2 lines."))
    r.append(check("build_prompt: khaali part skip", build_prompt("Tum dost ho.", "", "") == "ROLE: Tum dost ho."))
    r.append(check("build_prompt: sab khaali -> ''", build_prompt("", "", "") == ""))

    body = make_request("ROLE: x", QUESTION)
    r.append(check("make_request: model + input", body.get("model") == MODEL and body.get("input") == QUESTION))
    r.append(check("make_request: system_instruction set", body.get("system_instruction") == "ROLE: x"))
    r.append(check("make_request: khaali system -> key hi nahi", "system_instruction" not in make_request("", QUESTION)))

    seen = []
    def spy(b):
        seen.append(b)
        return fake_model(b)
    plain = ask("", QUESTION, spy)
    teacher = ask(build_prompt(*PERSONAS[1][1]), QUESTION, spy)
    r.append(check("ask: bina line -> '14'", plain == "14"))
    r.append(check("ask: teacher line -> answer nahi deta", teacher.startswith("Answer nahi dunga")))
    r.append(check("ask: model ko poora body gaya", len(seen) == 2 and "system_instruction" in seen[1]))
    return all(r)


def run(build_prompt, make_request, ask):
    live = "--live" in sys.argv and os.environ.get("GEMINI_API_KEY")
    model = real_model if live else fake_model
    if "--live" in sys.argv and not live:
        print("(GEMINI_API_KEY nahi mili: offline fake model use kar rahe hain)\n")

    print(f"=== 1. SAME SAWAAL: {QUESTION} ===")
    for name, parts in PERSONAS:
        system = build_prompt(*parts)
        print(f"--- {name} ---")
        if system:
            print("  SYSTEM: " + system.replace("\n", "\n          "))
        answer = ask(system, QUESTION, model)
        print("  AI: " + answer.replace("\n", "\n      "))

    print("=== 2. TESTS ===")
    if tests(build_prompt, make_request, ask):
        print("Sab pass! Ek line se tumne AI ka behaviour badal diya.")
    else:
        print("Kuch fail hua. starter.py ke TODO dekho.")
