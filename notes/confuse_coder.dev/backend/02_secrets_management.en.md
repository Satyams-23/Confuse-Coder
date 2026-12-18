# Secrets management: don't send your .env on WhatsApp
*@confuse__coder.dev · BACKEND S1 EP02 · Reel: Made a .env = safe? 28% of leaks don't even happen in code*

---

## 1. Idea in one line
Keep all secrets in one locker (a secrets manager). Each person can take only their own keys, and a register records who took which key and when.

## 2. Problem: .env alone isn't enough
In EP01 we moved the key out of the code into `.env`. That's fine for one developer. As soon as the team grows:
- A new person needs the key, so the `.env` gets pasted into WhatsApp / Slack / a Jira ticket.
- One key ends up with 10 copies. The intern left; a copy stayed on their laptop.
- Who used which key, and when? **Nobody knows.**

GitGuardian's *State of Secrets Sprawl 2026* report (17 Mar 2026):
- About **28% of incidents start entirely outside the repo**: in tools like Slack, Jira and Confluence.
- These leaks outside code are **13 percentage points more likely** to be "critical" than code-only leaks.
- Internal repos have about **6x more** hardcoded secrets than public ones.

Source: [blog.gitguardian.com/the-state-of-secrets-sprawl-2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/)

## 3. What a secrets manager does
Think of a bank locker:

| Bank locker | Secrets manager |
|---|---|
| One strong room | All keys in one place |
| Each customer has their own locker | Each person / app gets only its own keys |
| A register | Audit log: who, when, which key |
| The guard checks your ID | Access through login / identity |

And the biggest win: **the app gets the key directly at runtime**; it's never copied into a file or a chat.

## 4. Setup in 5 steps (Infisical example)
Infisical is open-source and has a free tier. Doppler, AWS Secrets Manager and HashiCorp Vault work on the same idea.

1. Create a project in Infisical with environments: `dev`, `staging`, `prod`.
2. Add the secrets to each environment (`OPENAI_API_KEY`, `DB_URL`...).
3. Add team members and give them roles: developers get `dev` access, not `prod`.
4. Log in with the CLI on your laptop and link the project:

```bash
infisical login
infisical init
```

5. Run the app with the secrets, no `.env` needed:

```bash
infisical run --env=dev -- npm run dev
```

The code stays the same: `process.env.OPENAI_API_KEY` / `os.environ["OPENAI_API_KEY"]`. The value just comes from the locker now.

**On Vercel?** In Project Settings → Environment Variables, give each key separately for Production / Preview / Development, and mark secret keys as "Sensitive".

## 5. Twist: the locker's master key
You put everything in one locker, so you're safe? No. Where did you keep the locker's admin password / master token?

The Uber breach (Sept 2022): the attacker found a PowerShell script on a network share. It had the **admin password hardcoded** for Uber's secrets / access system (Thycotic PAM). One password opened the way to the secrets of the other systems.

Source: [blog.gitguardian.com/uber-breach-2022](https://blog.gitguardian.com/uber-breach-2022/)

**The fix: the locker should open with an identity, not a password.**
- Developers with their own login (SSO + 2FA).
- Servers / CI with their machine identity (Infisical Machine Identity, AWS IAM role, GitHub Actions OIDC). No long-lived password.
- No master / admin token in any file, script or chat.

## 6. This is how production works
Real production teams follow **least privilege**: each developer gets only as much access as their work needs.

- Dev keys: yes.
- Staging: if needed.
- Production keys: most developers never even see them. Only the app and a few on-call people.

## 7. Checklist
- [ ] No secret pasted into WhatsApp / Slack / Jira / email
- [ ] All keys in one secrets manager
- [ ] dev / staging / prod separate, prod access only for those who need it
- [ ] Audit log on
- [ ] Machine identity for servers, not a password
- [ ] When someone leaves the team, remove their access and rotate the keys they saw (next EP: Secret Rotation)

## 8. One rule
**A secret never goes in a chat. Take it from the locker, keep it in the locker.**
