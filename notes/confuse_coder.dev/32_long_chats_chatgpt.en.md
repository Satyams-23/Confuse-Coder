# Why Long ChatGPT Chats Get Worse
*@confuse__coder.dev · DEV 32 · Reel: Everything in one chat? Your AI is getting dumb*

---

## 1. Idea in one line
ChatGPT doesn't remember your chat: the whole chat is read again with every message. The longer the chat, the slower and messier the answers.

**Fix:** one task = one chat. When a chat gets long, get a summary and paste it into a new chat.

## 2. Problem: what happens in a long chat
A Goa trip, your resume, a leave email, recursion, all in one chat. A few days later:

- Answers start coming **slowly**.
- Old topics get **mixed** into new answers ("Goa beaches" showed up in your LinkedIn headline).
- One day the free plan says: **"Context window full"**.

On the free plan ChatGPT can show this notice when the chat fills up, and it tells you to start a new chat (source: OpenAI Help Center, "Why does ChatGPT say 'Context window full' or 'Chat memory full'?", checked 5 Dec 2026).

## 3. Why it happens
The model has no memory of its own. Every request is separate.

You type one line, but behind the scenes the app **sends the whole chat again**: all your old messages and all the AI's answers. On every message, every time.

So when you send message #50, the model reads the 49 earlier messages again first. How this works in code is in the [AI memory](https://www.confuse-coder.site/notes/dev/aiml-06_ai_memory) notes.

## 4. How much room one chat has
A chat's room is called the **context window**, and it's measured in tokens. Both your messages and the AI's answers go into this room.

| Plan | GPT Instant | GPT Reasoning |
|---|---|---|
| Free | 27K | Varies |
| Go | 54K | 256K |
| Plus | 54K | 256K |
| Pro | 128K | 400K |

(source: chatgpt.com/pricing, "total context window", checked 5 Dec 2026. These numbers keep changing.)

Rough idea: in English, 1 token is about three quarters of a word, so 27K tokens is roughly 20 thousand words. ChatGPT also keeps its own system text and memories in this same room.

## 5. Long input = more mistakes
Even when there's room left, a long chat hurts.

Chroma's "Context Rot" research (July 2025) tested **18 AI models** (GPT-4.1, Claude 4, Gemini 2.5, Qwen3). The task stayed the same; only the input got longer. **Every model** got less reliable as the input grew, even on simple tasks.

One more thing: similar-but-wrong info (like another topic from an old chat) confuses them even more in a long input. That's the "old topics mixing in" effect.

## 6. Fix: 1 task = 1 chat + a summary
1. **A new chat for every new task.** The resume chat separate, the trip chat separate.
2. A chat got long and the work isn't done? Write this in that same chat:

```text
Summarize this chat: my goal, what we decided,
where we are now, next step. 10 bullets.
```

3. Copy the summary, paste it into a **new chat**, and add: "Continue from here. What's my next step?"

The reel showed this in a real chat: the new chat read the summary and carried the work on from there.

**Careful:** a summary can drop some details. Copy the important things (code, an exact paragraph, numbers) yourself and paste them along.

## 7. This is how production works
AI apps do the same: they shrink the old chat into a summary, and from then on send the model only the summary + the latest messages. The chat stays short; answers stay fast and clean.

OpenAI's help article says the same when "Context window full" appears: start a new chat, with a summary if you like.

## 8. A developer? It costs money too
In the API, every call's **input tokens** are billed, and the old history counts as input. A long chat = more tokens on every call.

History that's sent again is often billed at the "cached input" rate, which is cheaper, but not free. That's why production apps trim or summarize the history.

Build it yourself: in the [Chat Memory](https://www.confuse-coder.site/projects/32_chat_memory) project, learn to give an AI memory, with tests.

## 9. Try it
- Open your longest ChatGPT chat and run the summary prompt above.
- Paste the summary into a new chat and ask the same next question. See the difference.
- A new topic next time? Go straight to a new chat.
