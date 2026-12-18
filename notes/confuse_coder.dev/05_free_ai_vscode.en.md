# A free AI coder in VS Code (no extension)
*@confuse__coder.dev · DEV 05 · Reel: A ₹0 AI coder in VS Code, no extension*

---

## 1. The idea in one line
**An AI model = a URL + a key.** VS Code (or any app) only needs to know these two things. The URL stays the same; change only the **model name** and a different model starts running.

---

## 2. Setup (what the reel showed, step by step)

**Step 1 · Pick a free model**
1. Open **openrouter.ai** and sign in.
2. Search in **Models**. Take one with **(free)** after its name.
3. The model in the reel: `baidu/ernie-5.5-flash-preview:free` (Price: Free, Context: 1M).

**Step 2 · Make a key**
1. **Keys → New key**, any name.
2. **Set** an expiration and a credit limit. Don't choose "No limit": if the key leaks, anyone can use it in your name.
3. Copy the key. It's **like a password**: don't show it to anyone, don't put it on GitHub.

**Step 3 · Connect it in VS Code (built-in, no extension)**
1. `Ctrl + Shift + P` → **Chat: Manage Language Models**
2. **Add Models → OpenRouter** → paste the key.
3. In the list, turn on the eye icon for a model marked **(free)**.
4. Pick that model in the chat panel's model picker. Done.

> If your VS Code is old and you don't see this option, update VS Code.

---

## 3. My top 5 free models (tested on real code, 13 Nov 2026)
I gave each model 3 coding tasks (merge intervals, an LRU cache, a calculator with brackets) and checked them by **running their code**.

| # | Model ID (OpenRouter) | Result | Speed |
|---|---|---|---|
| 1 | `baidu/ernie-5.5-flash-preview:free` | 3/3 | the fastest (2s easy, 7s hard) |
| 2 | `nvidia/nemotron-3-ultra-550b-a55b:free` | 3/3 | 7s / 42s |
| 3 | `recursive/flint-v1.0:free` | 3/3 | 2–4s / 20s |
| 4 | `particle-ai/particle-1:free` | 3/3 | a bit slow on the hard task |
| 5 | `cohere/north-mini-code:free` | 3/3 | made for code, but gives very long answers |

- Google **Gemma 4** is on the free list too, but it was "busy" every time on test day.
- The free list changes every few weeks. If a model shuts down, pick another **(free)** one; the rest of the setup stays the same.
- OpenRouter's free limit: **20 requests/min, 50 requests/day**.

---

## 4. Free elsewhere too (with limits)
*I didn't test these myself. The limits are from public info and keep changing; check before you use them.*

| Where | What you get | Limit |
|---|---|---|
| **Google Gemini API** (AI Studio key) | Flash models | a daily limit (cut a lot in 2026) |
| **Groq** | very fast replies, open models | a daily limit |
| **GitHub Copilot Free** | built into VS Code | a monthly limit |
| **Ollama** | the model runs on your laptop | **no limit, no internet** (needs RAM: 8 GB = small models) |

---

## 5. The free trap
- Some free models **may learn from your prompts** (every model on OpenRouter has its own data policy).
- So **never paste company code, passwords, API keys or client data**.
- If a key showed up on screen or in a video, **delete it and make a new one**.

**Remember:** model = URL + key. Free models are great for learning and side projects. Never for secrets.
