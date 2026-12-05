# System prompt: ek line jo AI ka behaviour badal deti hai
*@confuse__coder.dev · AI/ML S2 EP 03 · Reel: Ek line, aur AI ne answer dene se mana kar diya*

---

## 1. Idea in one line
System prompt ek instruction hai jo tumhare sawaal ke **upar** jaati hai. AI pehle use padhta hai, phir tumhara sawaal, aur woh har message pe lagti hai.

## 2. Same sawaal, do jawab
Sawaal: "2 + 3 × 4 kitna hota hai?"

| System line | Jawab |
|---|---|
| (kuch nahi) | `14` |
| "Tum ek strict maths teacher ho. Seedha answer mat do." | "Answer nahi dunga 🙂 Pehle tum batao: + pehle hoga ya ×?" |

Model same hai. Sirf upar wali line badli.

## 3. Recipe: ROLE + RULES + FORMAT
```
ROLE:   Tum ek interview coach ho.
RULES:  Seedha answer mat do. Pehle ek sawaal poochho, phir hint.
FORMAT: Max 5 lines. End mein ek practice question.
```
- **Role**: AI kaun hai.
- **Rules**: kya karna hai, kya nahi.
- **Format**: jawab kaisa dikhe (lines, bullets, language).

Google ki prompting guide bhi role (persona), constraints aur output format ko System Instruction mein ya prompt ke shuru mein rakhne ko kehti hai (source: Google AI Studio, "Prompt design strategies", checked 6 Dec 2026).

## 4. ChatGPT mein (bina code)
Settings → Personalization → Custom instructions (mobile: Settings → Customize ChatGPT). Sab plans pe milta hai. Free aur Go pe 1,500 characters, paid plans pe 5,000 (source: OpenAI Help Center, "ChatGPT Custom Instructions", checked 6 Dec 2026). Ye tumhari saari chats pe lagta hai.

## 5. Code mein (Gemini)
```python
r = client.interactions.create(
    model="gemini-4-hydrogen",
    system_instruction="Tum ek strict maths teacher ho. Seedha answer mat do.",
    input="2 + 3 × 4 kitna hota hai?")
print(r.output_text)
```
REST body mein `system_instruction` ek simple string hai, `model` aur `input` ke saath.

Dhyan do: `previous_interaction_id` (EP02 wala shortcut) sirf chat history aage le jaata hai. `system_instruction` har call mein dobara dena padta hai.

## 6. Ye line itni strong kyun hai?
OpenAI ke API docs kehte hain ki developer ki instructions user ke messages se **upar priority** leti hain (source: OpenAI, "Text generation" guide, checked 6 Dec 2026). Isliye support bot, padhai wala bot aur coding bot same model pe bhi alag behave karte hain.

## 7. Production mein
System prompt server pe rehta hai, user ke phone pe nahi. Use code ki tarah version karte hain (v1, v2...) aur badalne se pehle test karte hain ki purane sawaalon ke jawab kharab toh nahi hue.

## 8. Project
[Hidden Line](https://www.confuse-coder.site/projects/33_hidden_line): tum `build_prompt()`, `make_request()` aur `ask()` likhoge. Same sawaal, 3 alag system lines, 3 alag jawab. Offline fake model pe tests, aur key ho toh real Gemini ke saath.
