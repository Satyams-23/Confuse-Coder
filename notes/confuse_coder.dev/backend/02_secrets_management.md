# Secrets management: .env ko WhatsApp pe mat bhejo
*@confuse__coder.dev · BACKEND S1 EP02 · Reel: .env bana li = safe? 28% leaks code mein hote hi nahi*

---

## 1. Idea in one line
Saare secrets ek locker (secrets manager) mein rakho. Har banda sirf apni keys le sakta hai, aur register mein likha rehta hai ki kisne kab kaunsi key li.

## 2. Problem: .env akela kaafi nahi
EP01 mein key code se nikal ke `.env` mein daali. Ek developer tak theek hai. Team badhte hi ye hota hai:
- Naye banda ko key chahiye, toh `.env` WhatsApp / Slack / Jira ticket mein paste ho jaati hai.
- Ek key ki 10 copies ban jaati hain. Intern chala gaya, copy uske laptop mein reh gayi.
- Kisne kab kaunsi key use ki? **Kisi ko nahi pata.**

GitGuardian ki *State of Secrets Sprawl 2026* report (17 Mar 2026):
- Lagbhag **28% incidents poori tarah repo ke bahar** shuru hote hain: Slack, Jira, Confluence jaise tools mein.
- Ye code ke bahar wale leaks code-only leaks se **13 percentage points zyada** "critical" hote hain.
- Internal repos mein public repos se lagbhag **6x zyada** hardcoded secrets milte hain.

Source: [blog.gitguardian.com/the-state-of-secrets-sprawl-2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/)

## 3. Secrets manager kya karta hai
Bank locker jaisa socho:

| Bank locker | Secrets manager |
|---|---|
| Ek hi strong room | Saari keys ek jagah |
| Har customer ka apna locker | Har banda / app sirf apni keys |
| Register | Audit log: kisne, kab, kaunsi key |
| Guard ID check karta hai | Login / identity se access |

Aur sabse bada fayda: **key app ko seedha runtime pe milti hai**, kisi file ya chat mein copy nahi hoti.

## 4. Setup in 5 steps (Infisical example)
Infisical open-source hai aur free tier deta hai. Doppler, AWS Secrets Manager, HashiCorp Vault same idea pe chalte hain.

1. Infisical pe project banao, environments: `dev`, `staging`, `prod`.
2. Har environment mein secrets daalo (`OPENAI_API_KEY`, `DB_URL`...).
3. Team members add karo, role do: developer ko `dev` access, `prod` nahi.
4. Laptop pe CLI se login + project link karo:

```bash
infisical login
infisical init
```

5. App ko secrets ke saath chalao, `.env` ki zaroorat nahi:

```bash
infisical run --env=dev -- npm run dev
```

Code wahi rehta hai: `process.env.OPENAI_API_KEY` / `os.environ["OPENAI_API_KEY"]`. Bas value ab locker se aati hai.

**Vercel pe ho?** Project Settings → Environment Variables mein har key ko Production / Preview / Development alag do, aur secret keys ko "Sensitive" mark karo.

## 5. Twist: locker ki master chaabi
Sab ek locker mein daal diya, toh safe? Nahi. Locker ka admin password / master token kahan rakha?

Uber breach (Sept 2022): attacker ko network share pe ek PowerShell script mili. Usme Uber ke secrets / access system (Thycotic PAM) ka **admin password hardcoded** tha. Ek password se baaki systems ke secrets tak raasta khul gaya.

Source: [blog.gitguardian.com/uber-breach-2022](https://blog.gitguardian.com/uber-breach-2022/)

**Fix: locker password se nahi, pehchaan (identity) se khule.**
- Developer apne login se (SSO + 2FA).
- Server / CI apni machine identity se (Infisical Machine Identity, AWS IAM role, GitHub Actions OIDC). Koi long-lived password nahi.
- Master / admin token kisi file, script ya chat mein nahi.

## 6. Production mein aise hi hota hai
Real production teams **least privilege** follow karti hain: har developer ko utni hi access jitni uske kaam ke liye zaroori hai.

- Dev keys: haan.
- Staging: zaroorat ho toh.
- Production keys: zyada tar developers ko dikhti tak nahi. Sirf app aur kuch on-call log.

## 7. Checklist
- [ ] Koi secret WhatsApp / Slack / Jira / email mein paste nahi
- [ ] Saari keys ek secrets manager mein
- [ ] dev / staging / prod alag, prod access sirf zaroori logon ko
- [ ] Audit log on
- [ ] Server ke liye machine identity, password nahi
- [ ] Koi banda team chhode toh uska access hatao aur jo keys usne dekhi thi unhe rotate karo (agla EP: Secret Rotation)

## 8. Ek rule
**Secret kabhi chat mein nahi. Locker se nikalo, locker mein rakho.**
