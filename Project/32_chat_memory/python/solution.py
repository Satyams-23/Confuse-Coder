"""Chat Memory - ANSWER. Run: python solution.py   (real AI: python solution.py --live)"""
from feed import run


def add_turn(history, role, text):
    history.append(f"{role}: {text}")


def build_input(history):
    return "\n".join(history)


def chat(history, question, model):
    add_turn(history, "User", question)
    answer = model(build_input(history))
    add_turn(history, "AI", answer)
    return answer


if __name__ == "__main__":
    run(add_turn, build_input, chat)
