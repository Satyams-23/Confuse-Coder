"""First AI Call - READY file (network + offline sample + tests). You only edit starter.py."""
import json
import os
import urllib.request

URL = "https://generativelanguage.googleapis.com/v1beta/interactions"
MODEL = "gemini-4-hydrogen"
API_REVISION = "2026-05-20"

# Real response shape from the Gemini API docs (get-started page), with a chai answer.
SAMPLE_REPLY = {
    "id": "v1_sample_chai",
    "status": "completed",
    "object": "interaction",
    "model": MODEL,
    "usage": {"total_tokens": 61, "total_input_tokens": 6, "total_output_tokens": 31},
    "steps": [
        {"type": "thought", "signature": "EvEFCu4FAQw..."},
        {"type": "model_output", "content": [
            {"type": "text", "text": "Paani ubaalo, chai patti aur adrak daalo. "},
            {"type": "text", "text": "Doodh aur cheeni milao, 2 minute pakao, chaan lo."},
        ]},
    ],
}


def send(body, headers):
    """POST the request. With no GEMINI_API_KEY we return SAMPLE_REPLY (offline mode)."""
    if not headers.get("x-goog-api-key"):
        print("   (GEMINI_API_KEY nahi mili: offline sample reply use kar rahe hain)")
        return SAMPLE_REPLY
    req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.loads(resp.read())


def check(name, ok):
    print(f"  [{'PASS' if ok else 'FAIL'}] {name}")
    return ok


def tests(make_body, make_headers, read_answer):
    results = []
    b = make_body("Chai kaise banti hai?")
    results.append(check("body mein model", b.get("model") == MODEL))
    results.append(check("body mein input = sawaal", b.get("input") == "Chai kaise banti hai?"))
    results.append(check("body mein bas 2 cheezein", set(b) == {"model", "input"}))
    h = make_headers("KEY123")
    results.append(check("key header x-goog-api-key", h.get("x-goog-api-key") == "KEY123"))
    results.append(check("Content-Type JSON", h.get("Content-Type") == "application/json"))
    results.append(check("Api-Revision header", h.get("Api-Revision") == API_REVISION))
    results.append(check("sample reply se poora jawab (dono tukde jode)",
                         read_answer(SAMPLE_REPLY) == "Paani ubaalo, chai patti aur adrak daalo. "
                         "Doodh aur cheeni milao, 2 minute pakao, chaan lo."))
    no_text = {"status": "completed", "steps": [{"type": "thought", "signature": "x"}]}
    results.append(check("koi model_output nahi -> None", read_answer(no_text) is None))
    return all(results)


def run(make_body, make_headers, read_answer):
    question = "Chai kaise banti hai?"
    print("=== 1. REQUEST BODY (ye internet pe jaata hai) ===")
    body = make_body(question)
    print("  ", json.dumps(body, ensure_ascii=False))
    print("=== 2. HEADERS (key yahan, code mein nahi) ===")
    key = os.environ.get("GEMINI_API_KEY", "")
    headers = make_headers(key)
    shown = dict(headers)
    if shown.get("x-goog-api-key"):
        shown["x-goog-api-key"] = "****" + shown["x-goog-api-key"][-4:]
    print("  ", shown)
    print("=== 3. SEND -> REPLY ===")
    reply = send(body, headers)
    print("   status:", reply.get("status"), "| tokens:", reply.get("usage", {}).get("total_tokens"))
    print("=== 4. JAWAB ===")
    print("  ", read_answer(reply))
    print("=== 5. TESTS ===")
    if tests(make_body, make_headers, read_answer):
        print("Sab pass! Tumne bina kisi library ke AI ko call kar liya.")
    else:
        print("Kuch fail hua. starter.py ke TODO dekho.")
