"""PDF Chat - YOUR FILE. Run: python starter.py   (real AI: python starter.py --live)

300 pages won't fit in one prompt. So: find the closest page first, then ask the AI.
"""
from feed import run


def closeness(a, b):
    # TODO: cosine similarity = dot(a, b) / (length of a * length of b)
    #       if either length is 0, return 0   (math.hypot(*a) gives the length)
    return 0


def search(question_vec, index, k):
    # index = {page_number: vector}
    # TODO: return the k page numbers with the highest closeness, best first.
    #       Drop pages whose closeness is 0.
    return []


def build_prompt(question, hits, pages):
    # TODO: one string with
    #   1. the rule: answer only from these pages, quote the line + page number, else say NOT FOUND
    #   2. one line per hit, exactly: [page 212] text of that page
    #   3. the question
    return ""


if __name__ == "__main__":
    run(closeness, search, build_prompt)
