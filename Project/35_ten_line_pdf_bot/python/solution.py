"""Ten Line PDF Bot - ANSWER. Run: python solution.py"""
from langchain_core.vectorstores import InMemoryVectorStore
from feed import run


def build_db(pages, embeddings):
    return InMemoryVectorStore.from_texts(pages, embeddings)


def find(db, question, k):
    return [d.page_content for d in db.similarity_search(question, k=k)]


def answer(llm, found, question):
    return llm.invoke("Answer only from these pages. Quote the line, with the page number. "
                      f"If it's not there, say NOT FOUND.\n{found}\nQuestion: {question}").text


if __name__ == "__main__":
    run(build_db, find, answer)
