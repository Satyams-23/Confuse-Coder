# First AI API call: apne code mein LLM (free, 4 lines)
*@confuse__coder.dev · AI/ML S2 EP 01 · Reel: Your own ChatGPT, in your own code. 4 lines, ₹0*

---

## 1. Idea in one line
AI app banana matlab ek request bhejna: kaunsa model aur kya sawaal. Reply mein text wapas aata hai. Bas itna hi.

Resume checker ho ya support bot, andar yahi ek call hoti hai. **Design sirf upar ki layer hai.** Season 2 mein hum isi ek call ke upar chat, memory, tools aur agents banayenge.

## 2. Step 1: free API key
1. Google AI Studio (aistudio.google.com) kholo, **Get API key** dabao.
2. New account Free Tier pe shuru hota hai, billing ki zaroorat nahi (source: Google AI Studio billing docs, checked 3 Dec 2026).
3. Key ko password samjho. Code mein mat likho, `.env` file mein rakho:

```bash
# .env  (aur .env ko .gitignore mein daalo)
GEMINI_API_KEY=your-key-here
```

Windows PowerShell mein ek session ke liye: `$env:GEMINI_API_KEY="your-key-here"`. Key ko env mein kyun rakhte hain, ye [Backend EP 01](https://www.confuse-coder.site/notes/dev/backend/01_environment_variables) mein hai.

## 3. Step 2: the 4 lines
```bash
pip install -U google-genai
```

```python
from google import genai
client = genai.Client()   # GEMINI_API_KEY env se uthata hai
r = client.interactions.create(
    model="gemini-4-hydrogen",
    input="How do I make chai?")
print(r.output_text)
```

| Line | Kya karti hai |
|---|---|
| `genai.Client()` | client banata hai, key env se leta hai |
| `model=` | kaunsa model chalana hai |
| `input=` | tumhara sawaal |
| `r.output_text` | reply ka text |

Code Google ke official "Get started" page jaisa hai (Interactions API, checked 3 Dec 2026). Purane tutorials mein `client.models.generate_content(...)` dikhega, woh pichla API hai.

## 4. Andar kya hua: ek request, ek reply
Library ki 4 lines ke peeche ek normal HTTP call hai. Bina library ke wahi call:

```bash
curl -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "Content-Type: application/json" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -d '{"model": "gemini-4-hydrogen",
       "input": "How do I make chai?"}'
```

Reply JSON ka shape (docs se, chhota karke):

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

- `steps` ek list hai, kyunki model pehle "soch" (`thought` step) sakta hai, phir `model_output` deta hai. Text `steps → model_output → content → text` mein milta hai.
- Google ke server pe wahi next-word model chalta hai jo [AI/ML EP 04](https://www.confuse-coder.site/notes/dev/aiml/04_next_word) mein dekha: ek ek token karke jawab likhta hai.
- `usage` = kitne tokens gaye aur aaye. Paid tier pe bill isi pe banta hai.

## 5. Production mein aise hi kaam hota hai
**Key server pe rehti hai, user ke phone ya browser mein kabhi nahi.** App ke bundle se key koi bhi nikaal sakta hai.

Sahi setup: app → tumhara backend → LLM API. Backend key rakhta hai, har user ko login aur rate-limit karta hai, phir LLM ko call karta hai. Logs mein key ke sirf last 4 characters print karo.

## 6. Free tier ka sach
- Free tier mein rate limits hain. Exact numbers apne project ke liye AI Studio mein dekho.
- **Free tier ke prompts aur replies Google apne products improve karne mein use kar sakta hai** (pricing page: free tier "Used to improve our products: Yes"). Isliye free key pe customer ya company ka data mat bhejo.
- Har call nayi hoti hai. API pichli baat yaad nahi rakhti, jab tak tum purani baatein saath na bhejo (ya `previous_interaction_id` na do). ChatGPT ka app yahi kaam tumhare liye karta hai.

## 7. Common mistakes
| Galti | Kya hota hai | Fix |
|---|---|---|
| Key code mein likh di | GitHub pe push = key leak | `.env` + `.gitignore` |
| Key frontend/app mein | koi bhi bundle se nikaal le | backend se call karo |
| Purana tutorial copy | `generate_content` errors/confusion | Interactions API use karo |
| Free key pe private data | training mein ja sakta hai | personal/test data hi bhejo |

## 8. Project
[First AI Call](https://www.confuse-coder.site/projects/29_first_ai_call): wahi request bina library ke, sirf Python `urllib` se banao. Key nahi hai toh bhi tests chalte hain (sample reply se).

## 9. Practice
- Same code mein `input` badlo: "Explain recursion in 2 lines". Kya har baar same jawab aata hai? (EP 04 yaad karo: sampling.)
- Pehli call mein bolo "Mera naam Rahul hai", doosri mein poocho "Mera naam kya hai?". AI ko yaad rahega?
