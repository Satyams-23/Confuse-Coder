# Next-word prediction: ChatGPT ek time pe ek hi word kyun likhta hai
*@confuse__coder.dev · AI/ML EP 04 (Season 1 finale) · Reel: ChatGPT ko khud nahi pata wo kya likhega*

ChatGPT poora jawab pehle se soch ke nahi likhta. Har step pe woh sirf agla word guess karta hai, use jodta hai, aur phir agle ka guess karta hai.

---

## 1. Ek idea: sirf AGLA word
ChatGPT ka jawab dhyaan se dekho: woh ek ek word karke aata hai. Ye sirf animation nahi hai, model sach mein aise hi kaam karta hai.
**Har step pe ek hi sawaal: "is text ke baad agla word kya hoga?"**

Tumhare phone ka keyboard bhi yahi karta hai. "Good" likho, upar "morning" aata hai. ChatGPT wahi keyboard hai, bas bahut bada wala.

---

## 2. Har word ka ek chance
Model ke andar har possible agle word ka ek **chance (probability)** hota hai.

"Beta, khana kha ___" ke baad:

| Word | Kitni baar aaya (project ka text) | Chance |
|---|---|---|
| lo | 7 | 70% |
| le | 2 | 20% |
| liya | 1 | 10% |

Chance = count / total. Sabse bada chance jeeta: **lo**.

---

## 3. Loop: jodo, phir agla
```python
sentence = ["beta"]
while sentence[-1] != ".":
    agla = predict(sentence)   # sabse accha agla word
    sentence.append(agla)      # jodo
print(" ".join(sentence))      # beta khana kha lo .
```
Lamba jawab matlab yahi ek sawaal, sau baar. Jitne words, utne loop.

---

## 4. Regenerate pe jawab kyun badalta hai
| Tareeka | Kya karta hai | Natija |
|---|---|---|
| Greedy | Hamesha sabse bada chance wala word | Har baar same jawab |
| Sampling | Chance ke hisaab se random (70% baar "lo", 20% "le") | Har baar thoda alag jawab |
| Temperature | Randomness ka knob | Kam = safe/same, zyada = creative/random |

ChatGPT sampling karta hai, isliye **Regenerate** dabao toh kabhi "lo" aata hai, kabhi "le".

---

## 5. Chance aaye kahan se?
- Model ne internet jitna text padha. GPT-3 ne hi ~300 billion tokens padhe, jo ek insaan 8 ghante roz padhe toh bhi ~5,000 saal lagenge.
- Training mein har line pe ek hi game: agla word guess karo, galat hua toh weights thode adjust. Yahi **EP01 wala loop** hai (guess → galti → adjust).
- OpenAI ki GPT-4 report khud kehti hai: model "pre-trained to predict the next token in a document".
- Model poora sentence ek saath dekhta hai (isko **attention** kehte hain), isliye context samajhta hai.

---

## 6. Asli mein "word" nahi, "token"
Model words ke tukde padhta aur likhta hai, jinhe **token** kehte hain. English mein ek token lagbhag ¾ word hota hai. Har token ko pehle ek embedding milti hai (EP03 wala "address").

---

## 7. Season 1 ka poora map
| EP | Idea |
|---|---|
| 01 | Seekhna = guess → galti naapo → thoda adjust → repeat |
| 02 | Neuron = weighted vote; neurons ki layers milke bade decision lete hain |
| 03 | Embedding = har cheez ka address; milti-julti cheezein paas |
| 04 | LLM = words ke address → layers → agle word ke chances → loop |

---

## 8. Words (glossary)
- **LLM:** bahut bada language model (ChatGPT, Gemini, Claude)
- **Token:** word ka tukda jo model padhta/likhta hai
- **Next-token prediction:** har step pe sirf agla token guess karna
- **Greedy / sampling:** top word chunna / chance ke hisaab se random chunna
- **Temperature:** randomness ka knob
- **Attention:** har word baaki words ko dekhta hai, isliye context

---

## 9. Project
**[Next Word Bot](https://www.confuse-coder.site/projects/27_next_word_bot)**: `count_next()`, `chances()` aur `predict()` likho. Tumhara bot 12 lines padh ke "beta khana kha lo ." khud likhega, aur Regenerate pe naya sentence banayega.

## 10. Practice
1. Agar ChatGPT HAMESHA sabse bada chance wala word chune, toh Regenerate dabane pe jawab badlega? (answer: pinned comment mein)
2. Project ke text mein apni mummy ki 5 lines jodo. Ab greedy kya likhta hai?
3. Bot sirf pichhla EK word dekhta hai. Pichhle DO words dekhe toh sentences zyada sense banayenge?

**Next: Season 2 "AI ke saath build karo"** shuru: code se LLM ko call karna.
