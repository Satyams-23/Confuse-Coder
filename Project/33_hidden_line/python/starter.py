"""Hidden Line - YOUR FILE. Run: python starter.py   (real AI: python starter.py --live)

Same question, same model. Only the SYSTEM line changes, and the answer changes.
Build that line (ROLE + RULES + FORMAT) and put it in the request.
"""
from feed import MODEL, run


def build_prompt(role, rules, fmt):
    # TODO: make lines "ROLE: ...", "RULES: ...", "FORMAT: ..." (skip any part that is "")
    #       and join them with "\n"
    return ""


def make_request(system, question):
    # TODO: return a dict with "model" (use MODEL from feed) and "input" (the question).
    #       Add "system_instruction": system ONLY if system is not empty.
    return {}


def ask(system, question, model):
    # TODO: build the request with make_request(...), send it with model(...), return the reply
    return ""


if __name__ == "__main__":
    run(build_prompt, make_request, ask)
