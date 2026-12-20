# Rattle: code sahi, rule galat
*@confuse__coder.dev · DEV 51 · Reel: Code maths se prove hua, phir bhi 3 bugs nikle*

---

## 1. Idea in one line
Proof ya test sirf ye batata hai ki code tumhare rules follow karta hai. Rule hi galat ho, toh galti phir bhi rahegi.

## 2. Ready prompt: code se pehle 3 rules
Task ki jagah apna kaam likho aur kisi bhi AI coding tool mein paste karo.

```prompt
Task: <your task>
Before writing any code, fill these 3 lines and show them to me.
1. ALLOWED: which inputs are valid (types, ranges, empty, null).
2. MUST: what has to be true about the output for every valid input.
3. NEVER: what must never happen, even with bad input.
List any rule I forgot and ask me about it. Wait for my OK.
Then write the code, plus one test per rule that tries to break it.
```

## 3. Example: discount function
Ye code 10% aur 50% dono par sahi chalta hai. Par kisi ne nahi bola ki discount 100 se upar nahi ja sakta.

```js
function discount(price, pct) {
  return price - (price * pct) / 100;
}
discount(1000, 10);  // 900
discount(1000, 150); // -500
```

Teeno rules likhne ke baad:

- **ALLOWED:** pct 0 se 100, price 0 ya zyada
- **MUST:** result 0 aur original price ke beech
- **NEVER:** price minus mein

```js
function discount(price, pct) {
  if (!(pct >= 0 && pct <= 100))
    throw new RangeError("pct must be 0 to 100");
  if (!(price >= 0))
    throw new RangeError("price must be 0 or more");
  return price - (price * pct) / 100;
}
```

## 4. Rattle kya hai
Rattle Anthropic ki Rust jaisi language hai, December 2026 mein research preview ke roop mein aayi. Function ke saath uske rules likhte ho: `requires` (call karne se pehle kya sach hona chahiye) aur `ensures` (result ke baare mein kya sach hoga). Phir proof check hota hai ki code in rules ko follow karta hai.

Anthropic ka kehna hai ki jab zyada code AI likhega, tab aisi checking zaroori hogi.

**Abhi production mein use mat karo.** README khud kehta hai: research preview, maintained nahi, security audit nahi hua.

## 5. Phir 3 bugs kaise nikle
19 December 2026 ko developer Modestas Valauskas ne Rattle ke verified parser mein 3 bugs bataye. Parser kuch aisi files reject kar deta hai jo valid honi chahiye thi.

Parser apne specification se match karta hai. Specification mein hi thodi galti thi. Ek aur developer ne teeno bugs khud chala ke dekhe. Author ye bhi likhte hain ki inhe bug kehna hai ya nahi, is par behas ho sakti hai.

## 6. Sources
- [Rattle on GitHub](https://github.com/anthropics/rattle)
- [Three bugs in Anthropic's verified Rattle parser](https://modulovalue.com/blog/bugs-in-a-verified-parser/)
