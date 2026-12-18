# AI memory: how chat history works
*@confuse__coder.dev · AI/ML S2 EP 02 · Reel: The AI doesn't remember your name*

---

## 1. Idea in one line
An AI model doesn't remember the last call. "Memory" means the app sends the whole old chat again with every call.

## 2. The problem
Make two calls with the 4-line code from the last episode:

```python
r1 = client.interactions.create(model="gemini-4-hydrogen",
                                input="My name is Satyam")
r2 = client.interactions.create(model="gemini-4-hydrogen",
                                input="What is my name?")
print(r2.output_text)   # doesn't know the name
```

Only "What is my name?" went in the second call. The model read just that, so it doesn't know the name.

OpenAI's API docs say the same: every request is **"independent and stateless"** (source: OpenAI, "Conversation state" guide, checked 4 Dec 2026).

## 3. Fix 1: send the history yourself
Keep a list. Add every question and answer to it, and send the whole list with every call.

```python
history = []

def chat(question):
    history.append("User: " + question)
    r = client.interactions.create(model="gemini-4-hydrogen",
                                   input="\n".join(history))
    history.append("AI: " + r.output_text)
    return r.output_text
```

Now the second call's input includes the first line too, so the model can tell you the name.

## 4. Fix 2: Gemini's shortcut
The Gemini Interactions API stores calls by default. Pass the previous call's `id` and the server adds the old chat for you:

```python
r2 = client.interactions.create(model="gemini-4-hydrogen",
                                input="What is my name?",
                                previous_interaction_id=r1.id)
```

Note: `system_instruction`, `tools` and `generation_config` are not carried forward; send them again on every call. Free-tier interactions are stored for 1 day, paid for 55 days (source: Google AI Studio docs, "Interactions", checked 4 Dec 2026). Don't send private data on the free tier.

## 5. A long chat = an expensive chat
When you send the 50th message, the model reads all 49 earlier ones again (if you sent the full history). Every call's input keeps growing, so **tokens and time both go up**.

According to OpenAI's docs, a `previous_response_id` chain also bills all the earlier input tokens. That's why real apps cut old messages or replace them with a summary.

## 6. How does ChatGPT remember?
Inside one chat: the app sends the whole conversation with every message. Across chats: ChatGPT's Memory feature adds saved facts and relevant parts of old chats. That's the app's layer, not the model's. OpenAI itself writes that Memory doesn't remember every detail.

## 7. In production
The chat is saved in a database. Before each new call, the server loads it (and trims it if needed) and sends it to the model. Both the key and the history stay on the server, not on the user's phone.

## 8. Project
[Chat Memory](https://www.confuse-coder.site/projects/32_chat_memory): you write `add_turn()`, `build_input()` and `chat()`. Tests run on an offline fake model, and with a key you can try real Gemini.
