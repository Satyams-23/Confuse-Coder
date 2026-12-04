"""Chat Memory - YOUR FILE. Run: python starter.py   (real AI: python starter.py --live)

The model remembers NOTHING between calls. Give it memory:
keep every line of the chat in a list, and send the whole list every call.
"""
from feed import run


def add_turn(history, role, text):
    # TODO: add one line like "User: mera naam Rahul hai" to the end of history
    pass


def build_input(history):
    # TODO: join all lines into ONE text, one line per message (use "\n")
    return ""


def chat(history, question, model):
    # TODO 1: add the question to history (role "User")
    # TODO 2: call model(...) with the WHOLE history as one text
    # TODO 3: add the answer to history (role "AI") and return it
    return ""


if __name__ == "__main__":
    run(add_turn, build_input, chat)
