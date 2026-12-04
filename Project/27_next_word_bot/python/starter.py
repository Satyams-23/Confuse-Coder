"""Next Word Bot - YOUR part. Run: python starter.py"""
from feed import run


def count_next(words):
    """
    Har word ke baad kaunsa word kitni baar aaya, gino.
    Return: {"kha": {"lo": 7, "le": 2, "liya": 1}, "beta": {...}, ...}
    "." ke baad wala word mat gino (wahan naya sentence shuru hota hai).
    Hint: zip(words, words[1:]) se (word, agla_word) pairs milte hain.
    """
    # TODO: ~6 lines
    return {}


def chances(word, table):
    """Counts ko chance mein badlo: har count / total.  {"lo": 0.7, "le": 0.2, "liya": 0.1}"""
    # TODO: ~3 lines
    return {}


def predict(word, table, greedy, rng):
    """
    Agla word chuno.
    - word table mein nahi -> None
    - greedy=True  -> sabse bada count wala word
    - greedy=False -> chance ke hisaab se random: rng.choices(list_of_words, weights=list_of_counts)[0]
    """
    # TODO: ~6 lines
    return None


if __name__ == "__main__":
    run(count_next, chances, predict)
