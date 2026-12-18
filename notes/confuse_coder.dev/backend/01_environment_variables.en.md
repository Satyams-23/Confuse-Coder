# Environment variables: keep your API key out of your code
*@confuse__coder.dev · BACKEND S1 EP01 · Reel: 28.6 million keys leaked, the fix = 1 file*

---

## 1. Idea in one line
Secrets (API keys, DB passwords) go **in environment variables, not in code**. The code only knows the name; the value comes from outside.

## 2. How big the problem is
GitGuardian's *State of Secrets Sprawl 2026* report (17 Mar 2026):
- In 2025, **28.65 million** new hardcoded secrets showed up in public GitHub commits, 34% more than the year before.
- Keys for AI services (OpenAI, DeepSeek etc.): **1,275,105**, up 81%.
- Of the valid keys leaked in 2022, **64%** still worked in Jan 2026.

Source: [blog.gitguardian.com/the-state-of-secrets-sprawl-2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/)

## 3. Wrong vs right

```python
# WRONG: the key is in the code
client = OpenAI(api_key="sk-proj-abc123...")

# RIGHT: the code only knows the name
import os
client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])
```

Node:

```js
const key = process.env.OPENAI_API_KEY;
```

## 4. Local setup (3 steps)
1. A `.env` file in the project root:
   ```text
   OPENAI_API_KEY=sk-proj-...
   ```
2. In `.gitignore`:
   ```text
   .env
   .env.*
   !.env.example
   ```
3. Commit a `.env.example` (names only, empty values) so the team knows which variables are needed.

To load `.env` in Python: `pip install python-dotenv` and `from dotenv import load_dotenv; load_dotenv()`. In Node 20.6+: `node --env-file=.env app.js`.

## 5. On the server
Don't upload `.env` to the server. Every host has its own box for this: Vercel → Project Settings → Environment Variables, Render/Railway → Environment tab, GitHub Actions → Secrets.

## 6. Already leaked? (the twist)
Deleting the line and pushing is **not enough**. Git keeps every old commit (it shows up in `git log -p`), and it may already be copied into forks/clones.
1. **Rotate first:** revoke the old key in the provider's dashboard and create a new one.
2. Put the new key only in an env variable.
3. If you want to clean the history, use `git filter-repo` or BFG, but after rotating. Rotation is the real fix.

## 7. Trap: adding .gitignore too late
`.gitignore` only stops **untracked** files. If `.env` was already committed:
```bash
git rm --cached .env
git commit -m "stop tracking .env"
```
(and rotate the key, because it's in the history)

## 8. The frontend trap
Variables starting with `VITE_`, `NEXT_PUBLIC_` or `REACT_APP_` **end up in the browser's JS bundle**. Anyone can see them in DevTools. Secret keys belong only in the backend / server functions.

## 9. Checklist before you push
- [ ] `.env` is in `.gitignore`
- [ ] `.env` doesn't show up in `git status`
- [ ] No strings like `sk-`, `AKIA`, `ghp_` in the code
- [ ] No secrets in frontend variables
- [ ] *Secret scanning / Push protection* is on in GitHub (repo Settings → Code security)
