"""Next Word Bot - answer. Run: python solution.py"""
from feed import run


def count_next(words):
    table = {}
    for a, b in zip(words, words[1:]):
        if a == ".":
            continue
        table.setdefault(a, {})
        table[a][b] = table[a].get(b, 0) + 1
    return table


def chances(word, table):
    counts = table.get(word, {})
    total = sum(counts.values())
    return {w: c / total for w, c in counts.items()}


def predict(word, table, greedy, rng):
    counts = table.get(word)
    if not counts:
        return None
    if greedy:
        return max(counts, key=counts.get)
    words = list(counts)
    return rng.choices(words, weights=[counts[w] for w in words])[0]


if __name__ == "__main__":
    run(count_next, chances, predict)
