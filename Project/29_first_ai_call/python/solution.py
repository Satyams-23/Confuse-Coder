"""First AI Call - ANSWER. Run: python solution.py"""
from feed import run, MODEL, API_REVISION


def make_body(question):
    return {"model": MODEL, "input": question}


def make_headers(key):
    return {
        "Content-Type": "application/json",
        "x-goog-api-key": key,
        "Api-Revision": API_REVISION,
    }


def read_answer(reply):
    for step in reply.get("steps", []):
        if step.get("type") == "model_output":
            return "".join(part["text"] for part in step.get("content", [])
                           if part.get("type") == "text")
    return None


if __name__ == "__main__":
    run(make_body, make_headers, read_answer)
