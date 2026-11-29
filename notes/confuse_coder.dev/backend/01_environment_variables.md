# Environment variables: API key ko code se bahar rakho
*@confuse__coder.dev · BACKEND S1 EP01 · Reel: 2.86 crore keys leak, fix = 1 file*

---

## 1. Idea in one line
Secret (API key, DB password) **code mein nahi**, environment variable mein. Code sirf naam jaanta hai, value bahar se aati hai.

## 2. Problem kitni badi hai
GitGuardian ki *State of Secrets Sprawl 2026* report (17 Mar 2026):
- 2025 mein public GitHub commits mein **28.65 million** (2.86 crore) naye hardcoded secrets, pichhle saal se 34% zyada.
- AI services ki keys (OpenAI, DeepSeek etc.) **1,275,105**, 81% zyada.
- 2022 mein leak hui valid keys mein se **64%** Jan 2026 mein bhi chal rahi thi.

Source: [blog.gitguardian.com/the-state-of-secrets-sprawl-2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/)

## 3. Galat vs sahi

```python
# GALAT: key code mein
client = OpenAI(api_key="sk-proj-abc123...")

# SAHI: code sirf naam jaanta hai
import os
client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])
```

Node:

```js
const key = process.env.OPENAI_API_KEY;
```

## 4. Local setup (3 steps)
1. Project root mein `.env` file:
   ```text
   OPENAI_API_KEY=sk-proj-...
   ```
2. `.gitignore` mein:
   ```text
   .env
   .env.*
   !.env.example
   ```
3. `.env.example` commit karo (sirf naam, value khaali), taaki team ko pata ho kaunsi variables chahiye.

Python mein `.env` load karne ke liye `pip install python-dotenv` aur `from dotenv import load_dotenv; load_dotenv()`. Node 20.6+ mein `node --env-file=.env app.js`.

## 5. Server pe
`.env` server pe upload mat karo. Har host ka apna box hai: Vercel → Project Settings → Environment Variables, Render/Railway → Environment tab, GitHub Actions → Secrets.

## 6. Leak ho gayi? (twist)
Line delete karke push karna **kaafi nahi**. Git har purana commit rakhta hai (`git log -p` mein dikh jayegi), aur forks/clones mein copy ho chuki ho sakti hai.
1. **Pehle rotate:** provider ke dashboard mein purani key revoke, nayi banao.
2. Nayi key sirf env variable mein.
3. History saaf karni ho toh `git filter-repo` ya BFG, par rotate ke baad. Rotate hi asli fix hai.

## 7. Trap: .gitignore late lagaya
`.gitignore` sirf **untracked** files rokta hai. `.env` pehle commit ho chuki hai toh:
```bash
git rm --cached .env
git commit -m "stop tracking .env"
```
(aur key rotate karo, kyunki wo history mein hai)

## 8. Frontend wala trap
`VITE_`, `NEXT_PUBLIC_`, `REACT_APP_` se shuru hone wali variables **browser ke JS bundle mein chali jaati hain**. Koi bhi DevTools mein dekh sakta hai. Secret keys sirf backend / server functions mein.

## 9. Push se pehle checklist
- [ ] `.env` `.gitignore` mein hai
- [ ] `git status` mein `.env` nahi dikh rahi
- [ ] code mein koi `sk-`, `AKIA`, `ghp_` jaisa string nahi
- [ ] frontend variables mein koi secret nahi
- [ ] GitHub pe *Secret scanning / Push protection* on (repo Settings → Code security)
