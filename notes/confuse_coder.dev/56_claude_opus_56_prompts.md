# Claude Opus 5.6 prompts: 3 chhoti lines
*@confuse__coder.dev · DEV 56 · Reel: Do websites, farak sirf 4 words ka*

---

## 1. Idea in one line
Purane prompts mat feko. Jahan Claude galti kare, sirf wahan ek line jodo.

Ye Anthropic ki official Opus 5.6 prompt guide se hai (23 December 2026 ko padhi). Neeche ki lines chat ke liye thodi badli hui hain.

## 2. Claude bina bataye kaam shuru kar de
Lambe kaam mein use karo, jaise poster, PPT ya report. Plan galat ho, toh kaam se pehle hi theek kar doge.

```prompt
Before you start, tell me in a sentence or two what you plan to do.
```

## 3. Chhote sawaal ke liye bahut zyada padhe
Badi PDF, files ya web research mein use karo.

```prompt
Keep each tool output small. Use narrow search terms.
Read only the section you need. Look wider only if you don't find it.
Tell me anything important you found, even if it didn't fit the answer.
```

- Anthropic ke test mein guide wali poori prompt se research aur document tasks ka kharcha 10-33% kam hua.
- Web research ka score thoda gira bhi. Isliye answer check karo.
- **Coding mein ye line mat daalo.** Guide khud mana karti hai.

## 4. Website ya design bahut simple aaye
```prompt
Make visuals look better.
```

Guide ke hisaab se zyada tar visuals behtar hue. Badle mein 15-40% zyada output tokens lage, aur time bhi kaafi zyada.

## 5. Khud test karo
Do nayi chats kholo. Pehli mein ye bhejo, doosri mein yahi prompt aur end mein "Make visuals look better." Phir dono compare karo.

```prompt
Build a one-page website for my chai shop, Sharma Chai Point. Phone size first.
```

Reel ki dono websites demo hain, idea dikhane ke liye. Tumhara result alag ho sakta hai.

## 6. Do aur kaam ki lines
Number galat aa raha ho:

```prompt
Work the calculation out step by step before you give me the number.
```

Report mein details chhoot rahi hon:

```prompt
Keep each point tight, but don't leave any point out to make it shorter.
```

## 7. Claude Code use karte ho?
Tab in lines ki zaroorat nahi. Guide un apps ke liye likhi gayi hai jo Claude API use karti hain. Claude Code apne prompts khud banata hai.

## 8. Source
- [Prompting Claude Opus 5.6 (Anthropic)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6)
