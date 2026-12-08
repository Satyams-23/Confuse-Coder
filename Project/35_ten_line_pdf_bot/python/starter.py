"""Ten Line PDF Bot - YOUR FILE. Run: python starter.py   (no API key needed)"""
from langchain_core.vectorstores import InMemoryVectorStore
from feed import run


def build_db(pages, embeddings):
    # TODO: put all pages in an InMemoryVectorStore (hint: from_texts)
    return None


def find(db, question, k):
    # TODO: similarity_search gives k Documents. Return a list of their page_content.
    return []


def answer(llm, found, question):
    # TODO: one prompt = rule (answer only from these pages, else say NOT FOUND) + found + question
    #       send it with llm.invoke(prompt) and return only the .text
    return ""


if __name__ == "__main__":
    run(build_db, find, answer)
