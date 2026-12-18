# Secret rotation: change the key without taking the app down
*@confuse__coder.dev · BACKEND S1 EP03 · Reel: 64% of leaked keys still work today*

---

## 1. Idea in one line
Rotation means replacing the old key with a new one, in an order that keeps the app up every second: add the new one first, then remove the old one.

## 2. Problem: leaked keys stay alive
GitGuardian's *State of Secrets Sprawl 2026* report (17 Mar 2026):
- Of the leaked secrets that were **valid** in 2022, about 70% were still valid in January 2025.
- Checked again in January 2026: **more than 64% still valid**. Nobody ever changed them.

Source: [blog.gitguardian.com/the-state-of-secrets-sprawl-2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/)

Why are people afraid to change keys? Because if you do it the wrong way, **the app goes down**.

## 3. The wrong way: delete the old key right away
1. A key leaked.
2. You made a new key and **deleted the old one right away**.
3. But the API, the worker, the cron job, the mobile app and the webhook were still using the old key.
4. All of them get `401 Unauthorized` at once. The app is down.

Like changing your building's lock without giving anyone the new key. Everyone is stuck outside the gate.

## 4. The right way: 4 steps, zero downtime
For a short while, keep **two locks**. Both the old and the new key work.

| Step | What to do |
|---|---|
| 1. Create | Make the new key; keep the old one active for now |
| 2. Hand out | Give every service the new key (from the secrets manager) |
| 3. Check | Look at the logs: is anyone still using the old key? |
| 4. Remove | When nobody is, disable the old key, then delete it |

Many services allow two keys at once for exactly this. For example, an AWS IAM user can have **2 access keys**:

```bash
# 1. a new key
aws iam create-access-key --user-name app-bot

# 3. when was the old key last used?
aws iam get-access-key-last-used \
  --access-key-id AKIA_OLD_KEY

# 4. disable first, then delete
aws iam update-access-key --user-name app-bot \
  --access-key-id AKIA_OLD_KEY --status Inactive
aws iam delete-access-key --user-name app-bot \
  --access-key-id AKIA_OLD_KEY
```

Why `Inactive` first? If some service was missed, you can set the key back to `Active`. After a delete there's no way back.

API dashboards like Stripe and OpenAI follow the same flow: create a new key, deploy it, then "roll" / revoke the old one.

## 5. Emergency vs scheduled rotation
- **Emergency (the key leaked and an attacker may use it):** have the new key ready, deploy it, and revoke the old one **right away**. A little downtime is fine; the attacker's access isn't.
- **Scheduled (everything is fine):** the 4 steps above, calmly, with zero downtime.

Both need the same skill: knowing everywhere the key is used.

## 6. Twist: Cloudflare 2023, one gate forgotten
In October 2023, Okta (a login provider) was hacked. Cloudflare had to change its keys connected to Okta. They changed thousands, but **one access token and three service account credentials** were missed, because they were wrongly thought to be unused.

In Nov 2023 an attacker used that same old key to reach their Jira, Confluence (wiki) and Bitbucket (code). According to Cloudflare, **customer data and systems weren't affected**, but they had to rotate **more than 5,000 production credentials** again.

Source: [blog.cloudflare.com/thanksgiving-2023-security-incident](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

Lesson: a rotation is complete only when **every** key is changed. Even the "that one isn't used" key.

## 7. The lasting fix: a list + automatic + short-lived
**Key inventory.** A list of every key:

| Key | Owner | Used in | Next rotation |
|---|---|---|---|
| STRIPE_KEY | payments | api, worker | 30 days |
| DB_PASSWORD | backend | api, cron | 30 days |
| WEBHOOK_SECRET | backend | webhook | 90 days |

**Automatic rotation.** On a schedule, not on someone's memory. Tools like AWS Secrets Manager and HashiCorp Vault let you set a rotation schedule, and the app always gets the current value.

**Short-lived keys (best).** A key that expires by itself, like a watchman's OTP: new every time, gone in a few minutes. Examples:
- Deploying from GitHub Actions to the cloud: an OIDC token, so no long-lived key is stored at all.
- An IAM role on the server: temporary credentials refresh themselves.
- Vault dynamic DB credentials: each app gets its own user, which disappears after its TTL.

This is what production-level companies do: keys rotate by themselves on a calendar, not on anyone's memory.

## 8. Rotation checklist
- [ ] A list of every secret: owner, where it's used, last rotated
- [ ] Is "two keys at once" possible for each key? (otherwise plan a maintenance window)
- [ ] The new key is in the secrets manager, and apps read it from there
- [ ] Wait until the old key's "last used" in the logs is 0
- [ ] Disable first, delete a few days later
- [ ] A schedule is set: 30 / 60 / 90 days
- [ ] Wherever possible, drop long-lived keys and use short-lived tokens
- [ ] On a leak: the emergency flow, revoke right away

## 9. Quiz
A key leaked. What comes first?
A) Delete the old key right away
B) Create a new key, put it everywhere, then remove the old one

Answer: **B**. And if an attacker is using the key right now, have the new key ready and revoke the old one right away.
