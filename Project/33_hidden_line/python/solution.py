"""Hidden Line - ANSWER. Run: python solution.py   (real AI: python solution.py --live)"""
from feed import MODEL, run


def build_prompt(role, rules, fmt):
    parts = [("ROLE", role), ("RULES", rules), ("FORMAT", fmt)]
    return "\n".join(f"{name}: {text}" for name, text in parts if text)


def make_request(system, question):
    body = {"model": MODEL, "input": question}
    if system:
        body["system_instruction"] = system
    return body


def ask(system, question, model):
    return model(make_request(system, question))


if __name__ == "__main__":
    run(build_prompt, make_request, ask)
