"""First AI Call - YOUR part. Run: python starter.py   (key optional: works offline too)"""
from feed import run, MODEL, API_REVISION


def make_body(question):
    """
    Request body banao: bas 2 cheezein, kaunsa model aur kya sawaal.
    Return: {"model": MODEL, "input": question}
    """
    # TODO: 1 line
    return {}


def make_headers(key):
    """
    3 headers ka dict:
      "Content-Type": "application/json"
      "x-goog-api-key": key
      "Api-Revision": API_REVISION
    """
    # TODO: ~5 lines
    return {}


def read_answer(reply):
    """
    Reply JSON se jawab ka text nikalo.
    reply["steps"] ek list hai. Jis step ka "type" == "model_output" hai,
    uske "content" list ke har item ka "text" jodo (sirf type == "text" wale).
    Koi model_output step nahi mila -> None.
    """
    # TODO: ~6 lines
    return None


if __name__ == "__main__":
    run(make_body, make_headers, read_answer)
