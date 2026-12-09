"""PDF Chat - ANSWER. Run: python solution.py   (real AI: python solution.py --live)"""
import math
from feed import run


def closeness(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    size = math.hypot(*a) * math.hypot(*b)
    return dot / size if size else 0


def search(question_vec, index, k):
    scores = {page: closeness(question_vec, vec) for page, vec in index.items()}
    best = sorted(scores, key=scores.get, reverse=True)[:k]
    return [page for page in best if scores[page] > 0]


def build_prompt(question, hits, pages):
    found = "\n".join(f"[page {n}] {pages[n]}" for n in hits)
    return ("Answer only from these pages. Quote the line and give the page number. "
            f"If it's not there, say NOT FOUND.\n{found}\nQuestion: {question}")


if __name__ == "__main__":
    run(closeness, search, build_prompt)
