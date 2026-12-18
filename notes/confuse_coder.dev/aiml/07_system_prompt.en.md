# System prompt: one line that changes how AI behaves
*@confuse__coder.dev · AI/ML S2 EP 03 · Reel: One line, and the AI refused to give the answer*

---

## 1. Idea in one line
A system prompt is an instruction that sits **above** your question. The AI reads it first, then your question, and it applies to every message.

## 2. Same question, two answers
Question: "What is 2 + 3 × 4?"

| System line | Answer |
|---|---|
| (nothing) | `14` |
| "You are a strict maths teacher. Don't give the answer directly." | "I won't give you the answer 🙂 You tell me first: does + come first, or ×?" |

The model is the same. Only the line on top changed.

## 3. Recipe: ROLE + RULES + FORMAT
```
ROLE:   You are an interview coach.
RULES:  Don't give the answer directly. Ask one question first, then give a hint.
FORMAT: Max 5 lines. End with one practice question.
```
- **Role**: who the AI is.
- **Rules**: what to do and what not to do.
- **Format**: how the answer should look (lines, bullets, language).

Google's prompting guide also says to put the role (persona), constraints and output format in the System Instruction or at the start of the prompt (source: Google AI Studio, "Prompt design strategies", checked 6 Dec 2026).

## 4. In ChatGPT (no code)
Settings → Personalization → Custom instructions (mobile: Settings → Customize ChatGPT). It's on every plan: 1,500 characters on Free and Go, 5,000 on paid plans (source: OpenAI Help Center, "ChatGPT Custom Instructions", checked 6 Dec 2026). It applies to all your chats.

## 5. In code (Gemini)
```python
r = client.interactions.create(
    model="gemini-4-hydrogen",
    system_instruction="You are a strict maths teacher. Don't give the answer directly.",
    input="What is 2 + 3 × 4?")
print(r.output_text)
```
In the REST body, `system_instruction` is a plain string next to `model` and `input`.

Note: `previous_interaction_id` (the shortcut from EP02) only carries the chat history forward. You have to send `system_instruction` again on every call.

## 6. Why is this line so strong?
OpenAI's API docs say developer instructions take **priority over** the user's messages (source: OpenAI, "Text generation" guide, checked 6 Dec 2026). That's why a support bot, a study bot and a coding bot behave differently even on the same model.

## 7. In production
The system prompt lives on the server, not on the user's phone. Teams version it like code (v1, v2...) and test before changing it, to make sure answers to old questions didn't get worse.

## 8. Project
[Hidden Line](https://www.confuse-coder.site/projects/33_hidden_line): you write `build_prompt()`, `make_request()` and `ask()`. Same question, 3 different system lines, 3 different answers. Tests run on an offline fake model, and with a key you can try real Gemini.
