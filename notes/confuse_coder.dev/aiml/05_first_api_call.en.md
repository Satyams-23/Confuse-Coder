# Your first AI API call: an LLM in your own code (free, 4 lines)
*@confuse__coder.dev · AI/ML S2 EP 01 · Reel: Your own ChatGPT, in your own code. 4 lines, ₹0*

---

## 1. Idea in one line
Building an AI app means sending one request: which model, and what question. Text comes back in the reply. That's all.

Whether it's a resume checker or a support bot, this one call is inside. **The design is just the layer on top.** In Season 2 we build chat, memory, tools and agents on top of this one call.

## 2. Step 1: a free API key
1. Open Google AI Studio (aistudio.google.com) and press **Get API key**.
2. A new account starts on the Free Tier; no billing needed (source: Google AI Studio billing docs, checked 3 Dec 2026).
3. Treat the key like a password. Don't write it in code; keep it in a `.env` file:

```bash
# .env  (and put .env in .gitignore)
GEMINI_API_KEY=your-key-here
```

In Windows PowerShell, for one session: `$env:GEMINI_API_KEY="your-key-here"`. Why keys live in env is in [Backend EP 01](https://www.confuse-coder.site/notes/dev/backend-01_environment_variables).

## 3. Step 2: the 4 lines
```bash
pip install -U google-genai
```

```python
from google import genai
client = genai.Client()   # picks up GEMINI_API_KEY from env
r = client.interactions.create(
    model="gemini-4-hydrogen",
    input="How do I make chai?")
print(r.output_text)
```

| Line | What it does |
|---|---|
| `genai.Client()` | makes a client, takes the key from env |
| `model=` | which model to run |
| `input=` | your question |
| `r.output_text` | the reply's text |

The code matches Google's official "Get started" page (Interactions API, checked 3 Dec 2026). Old tutorials show `client.models.generate_content(...)`; that's the previous API.

## 4. What happened inside: one request, one reply
Behind the library's 4 lines is an ordinary HTTP call. The same call without the library:

```bash
curl -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "Content-Type: application/json" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -d '{"model": "gemini-4-hydrogen",
       "input": "How do I make chai?"}'
```

The shape of the reply JSON (from the docs, shortened):

```json
{
  "status": "completed",
  "usage": {"total_input_tokens": 8, "total_output_tokens": 12},
  "steps": [
    {"type": "model_output",
     "content": [{"type": "text", "text": "Boil water..."}]}
  ]
}
```

- `steps` is a list because the model may "think" first (a `thought` step) and then give `model_output`. The text is at `steps → model_output → content → text`.
- On Google's server runs the same next-word model we saw in AI/ML EP 04: it writes the answer one token at a time.
- `usage` = how many tokens went in and came out. On the paid tier, the bill is based on this.

## 5. This is how production works
**The key stays on the server, never on the user's phone or browser.** Anyone can pull a key out of an app's bundle.

The right setup: app → your backend → LLM API. The backend holds the key, handles login and rate limits for each user, then calls the LLM. Print only the last 4 characters of the key in logs.

## 6. The truth about the free tier
- The free tier has rate limits. Check the exact numbers for your project in AI Studio.
- **Google may use free-tier prompts and replies to improve its products** (pricing page: free tier "Used to improve our products: Yes"). So don't send customer or company data on a free key.
- Every call is fresh. The API doesn't remember the last conversation unless you send the old messages along (or pass `previous_interaction_id`). The ChatGPT app does this for you.

## 7. Common mistakes
| Mistake | What happens | Fix |
|---|---|---|
| Key written in code | push to GitHub = key leaked | `.env` + `.gitignore` |
| Key in the frontend/app | anyone can pull it from the bundle | call from the backend |
| Copying an old tutorial | `generate_content` errors/confusion | use the Interactions API |
| Private data on a free key | may go into training | send only personal/test data |

## 8. Project
[First AI Call](https://www.confuse-coder.site/projects/29_first_ai_call): build the same request without the library, using only Python's `urllib`. The tests run even without a key (from a sample reply).

## 9. Practice
- Change the `input` in the same code: "Explain recursion in 2 lines". Do you get the same answer every time? (Remember EP 04: sampling.)
- In the first call say "My name is Rahul"; in the second ask "What is my name?". Will the AI remember?
