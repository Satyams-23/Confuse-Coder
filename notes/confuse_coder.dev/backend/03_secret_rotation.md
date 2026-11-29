# Secret rotation: key badlo, app gira ke nahi
*@confuse__coder.dev · BACKEND S1 EP03 · Reel: Leak hui keys mein se 64% aaj bhi chal rahi hain*

---

## 1. Idea in one line
Rotation matlab purani key ki jagah nayi key lagana, is order mein ki app ek second bhi down na ho: pehle naya, phir purana hatao.

## 2. Problem: leak hui keys zinda reh jaati hain
GitGuardian ki *State of Secrets Sprawl 2026* report (17 Mar 2026):
- 2022 mein jo leaked secrets **valid** the, unme se lagbhag 70% January 2025 mein bhi valid the.
- January 2026 mein dobara check kiya: **64% se zyada ab bhi valid**. Matlab kisi ne unhe badla hi nahi.

Source: [blog.gitguardian.com/the-state-of-secrets-sprawl-2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/)

Log key badalne se darte kyun hain? Kyunki galat tarike se badli toh **app hi gir jaata hai**.

## 3. Galat tarika: purani turant delete
1. Key leak hui.
2. Nayi key banayi, purani **turant delete**.
3. Par API, worker, cron, mobile app, webhook abhi bhi purani key use kar rahe the.
4. Sabko ek saath `401 Unauthorized`. App down.

Jaise society ka taala badal diya, aur kisi ko nayi chaabi di hi nahi. Sab gate ke bahar.

## 4. Sahi tarika: 4 steps, zero downtime
Thodi der ke liye **do taale** lagao. Purani aur nayi, dono keys chalti hain.

| Step | Kya karna hai |
|---|---|
| 1. Banao | Nayi key banao, purani abhi active rehne do |
| 2. Baanto | Har service ko nayi key do (secrets manager se) |
| 3. Check | Logs mein dekho: purani key koi use kar raha hai? |
| 4. Hatao | Jab koi nahi, tab purani disable, phir delete |

Bahut saare services isi ke liye do keys ek saath allow karte hain. Jaise AWS IAM mein ek user ki **2 access keys** ho sakti hain:

```bash
# 1. nayi key
aws iam create-access-key --user-name app-bot

# 3. purani key aakhri baar kab use hui?
aws iam get-access-key-last-used \
  --access-key-id AKIA_OLD_KEY

# 4. pehle disable, phir delete
aws iam update-access-key --user-name app-bot \
  --access-key-id AKIA_OLD_KEY --status Inactive
aws iam delete-access-key --user-name app-bot \
  --access-key-id AKIA_OLD_KEY
```

`Inactive` pehle kyun? Agar koi service reh gayi thi, toh key wapas `Active` kar sakte ho. Delete ke baad wapsi nahi.

Stripe, OpenAI jaise API dashboards mein bhi yahi flow hai: nayi key banao, deploy karo, phir purani "roll" / revoke karo.

## 5. Emergency vs scheduled rotation
- **Emergency (key leak hui, attacker use kar sakta hai):** nayi key pehle se ready rakho, deploy karo, aur purani **turant** revoke. Thoda downtime chalega, attacker ka access nahi.
- **Scheduled (sab theek hai):** upar wale 4 steps aaram se, zero downtime.

Dono mein same skill chahiye: tumhe pata ho ki key kahan kahan lagi hai.

## 6. Twist: Cloudflare 2023, ek gate bhool gaye
October 2023 mein Okta (login provider) hack hua. Cloudflare ko apni wahan se judi keys badalni thi. Unhone hazaaron badli, par **ek access token aur teen service account credentials** chhoot gaye, kyunki galti se laga ki ye use hi nahi hote.

Nov 2023 mein attacker usi purani chaabi se unke Jira, Confluence (wiki) aur Bitbucket (code) tak pahuncha. Cloudflare ke mutabik **customer data aur systems pe asar nahi hua**, par unhe apne **5,000 se zyada production credentials** dobara rotate karne pade.

Source: [blog.cloudflare.com/thanksgiving-2023-security-incident](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

Lesson: rotation tabhi pura hai jab **har** key badli ho. "Ye toh use nahi hoti" wali key bhi.

## 7. Pakka fix: list + automatic + short-lived
**Key inventory.** Har key ki ek list:

| Key | Kiski | Kahan lagi | Next rotate |
|---|---|---|---|
| STRIPE_KEY | payments | api, worker | 30 din |
| DB_PASSWORD | backend | api, cron | 30 din |
| WEBHOOK_SECRET | backend | webhook | 90 din |

**Automatic rotation.** Insaan ki yaad pe nahi, schedule pe. AWS Secrets Manager, HashiCorp Vault jaise tools rotation schedule set karne dete hain, aur app ko hamesha current value milti hai.

**Short-lived keys (best).** Aisi key jo khud expire ho jaaye, watchman ke OTP jaisi: har baar nayi, kuch minute mein khatam. Examples:
- GitHub Actions se cloud mein deploy: OIDC token, long-lived key store hi nahi karni.
- Server pe IAM role: temporary credentials khud refresh hote hain.
- Vault dynamic DB credentials: har app ko apna user, TTL ke baad gayab.

Production level companies mein yahi hota hai: keys calendar pe khud rotate hoti hain, kisi ki yaad pe nahi.

## 8. Rotation checklist
- [ ] Har secret ki list: owner, kahan use hota hai, last rotated
- [ ] Har key ke liye "do keys ek saath" possible hai? (warna maintenance window plan karo)
- [ ] Nayi key secrets manager mein, apps wahi se padhti hain
- [ ] Purani key ka "last used" logs mein 0 hone tak wait
- [ ] Pehle disable, kuch din baad delete
- [ ] Schedule set: 30 / 60 / 90 din
- [ ] Jahan ho sake long-lived key hatao, short-lived token lo
- [ ] Leak hone pe: emergency flow, turant revoke

## 9. Quiz
Key leak hui. Sabse pehle kya?
A) Purani key turant delete karo
B) Nayi key banao, sab jagah lagao, phir purani hatao

Answer: **B**. Aur agar attacker abhi key use kar raha hai, toh nayi key ready rakh ke purani turant revoke karo.
