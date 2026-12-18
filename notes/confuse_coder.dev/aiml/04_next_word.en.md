# Next-word prediction: why ChatGPT writes one word at a time
*@confuse__coder.dev · AI/ML EP 04 (Season 1 finale) · Reel: ChatGPT itself doesn't know what it will write*

ChatGPT doesn't plan the whole answer and then write it. At each step it only guesses the next word, adds it, and then guesses the one after.

---

## 1. One idea: only the NEXT word
Watch a ChatGPT answer closely: it arrives one word at a time. That's not just an animation; the model really works this way.
**At every step there's one question: "what is the next word after this text?"**

Your phone keyboard does the same. Type "Good" and "morning" pops up above. ChatGPT is that keyboard, just a much bigger one.

---

## 2. Every word has a chance
Inside the model, every possible next word has a **chance (probability)**.

After "Beta, khana kha ___" ("Son, eat your ___"):

| Word | How often it appeared (project text) | Chance |
|---|---|---|
| lo | 7 | 70% |
| le | 2 | 20% |
| liya | 1 | 10% |

Chance = count / total. The biggest chance wins: **lo**.

---

## 3. The loop: add it, then the next
```python
sentence = ["beta"]
while sentence[-1] != ".":
    next_word = predict(sentence)   # the best next word
    sentence.append(next_word)      # add it
print(" ".join(sentence))           # beta khana kha lo .
```
A long answer is this same question asked a hundred times. As many words, as many loops.

---

## 4. Why the answer changes on Regenerate
| Method | What it does | Result |
|---|---|---|
| Greedy | Always the word with the biggest chance | The same answer every time |
| Sampling | Random, weighted by chance ("lo" 70% of the time, "le" 20%) | A slightly different answer each time |
| Temperature | The randomness knob | Low = safe/same, high = creative/random |

ChatGPT samples, so when you press **Regenerate** you sometimes get "lo" and sometimes "le".

---

## 5. Where do the chances come from?
- The model read about as much text as the internet. GPT-3 alone read ~300 billion tokens; a person reading 8 hours a day would need ~5,000 years.
- Training plays one game on every line: guess the next word; if wrong, adjust the weights a little. That's **the EP01 loop** (guess → error → adjust).
- OpenAI's GPT-4 report itself says the model is "pre-trained to predict the next token in a document".
- The model looks at the whole sentence at once (this is called **attention**), so it understands context.

---

## 6. Really it's "tokens", not "words"
The model reads and writes pieces of words called **tokens**. In English one token is about ¾ of a word. Each token first gets an embedding (the "address" from EP03).

---

## 7. The full map of Season 1
| EP | Idea |
|---|---|
| 01 | Learning = guess → measure the error → adjust a little → repeat |
| 02 | Neuron = a weighted vote; layers of neurons make big decisions together |
| 03 | Embedding = an address for everything; similar things sit close |
| 04 | LLM = word addresses → layers → chances for the next word → loop |

---

## 8. Words (glossary)
- **LLM:** a very large language model (ChatGPT, Gemini, Claude)
- **Token:** a piece of a word that the model reads/writes
- **Next-token prediction:** guessing only the next token at each step
- **Greedy / sampling:** picking the top word / picking at random by chance
- **Temperature:** the randomness knob
- **Attention:** each word looks at the other words, which gives context

---

## 9. Project
**[Next Word Bot](https://www.confuse-coder.site/projects/27_next_word_bot)**: write `count_next()`, `chances()` and `predict()`. Your bot reads 12 lines and writes "beta khana kha lo ." by itself, and makes a new sentence on Regenerate.

## 10. Practice
1. If ChatGPT ALWAYS picked the word with the biggest chance, would the answer change when you press Regenerate? (answer: in the pinned comment)
2. Add 5 of your mum's lines to the project text. What does greedy write now?
3. The bot only looks at the previous ONE word. If it looked at the previous TWO, would the sentences make more sense?

**Next: Season 2 "Build with AI"** begins: calling an LLM from code.
