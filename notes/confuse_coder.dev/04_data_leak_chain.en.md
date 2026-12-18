# The data leak attack chain: a checklist to break it
*@confuse__coder.dev · DEV 04 · Reel: 1 SMS, 4 accounts emptied*

---

## 1. How the chain ran (Aman's story)

| Step | What the hacker did | What was lost | Where it should have broken |
|---|---|---|---|
| 1 | A "KYC pending, account blocked" SMS + a fake link | The bank password (not money yet; that needed an OTP) | Never click the link |
| 2 | Tried the same password on Gmail (**credential stuffing**) | Gmail | A different password for every site |
| 3 | Instagram's "forgot password" through Gmail | Instagram | 2FA on Gmail |
| 4 | A fake APK installed earlier read the SMS and sent the OTP | The money in the bank | APKs only from the Play Store, SMS permission: Deny |
| 5 | Sent the same link to friends from Aman's Instagram | Friends' accounts at risk too | — |

One weak link → the whole chain. Break the first link and everything else is saved.

---

## 2. The SMS's 3 red flags (the pinned comment's answer)
1. **Fear of urgency:** "update today or you'll be blocked" → the scammer doesn't want you to have time to think.
2. **The domain isn't the bank's:** a name like `bankkyc-update.in` looks real, but it isn't the exact domain of the bank's official site.
3. **A bank doesn't send a link by SMS asking for your password/KYC.** RBI and the banks say this again and again.

---

## 3. How to check a link
- Read the domain **right to left**: the real owner of `bank.com.kyc-help.in` is `kyc-help.in`.
- If in doubt, don't open the link. Open the bank's app or website **yourself**.
- You can paste the URL into **VirusTotal** (virustotal.com) to scan it.

## 4. Passwords
- **A different password for every site.** Can't remember them? Use a password manager (**Bitwarden**, free).
- Enter your email at **haveibeenpwned.com**: you'll see which old leaks your data is in. Change those passwords right away.

## 5. 2FA (the biggest shield)
- Turn on an **authenticator app** (Google Authenticator / Authy) or a **passkey** for Gmail and Instagram.
- SMS OTP is the weakest 2FA, because a fake APK or a SIM swap can steal it.

## 6. APKs and permissions
- Apps only from the **Play Store / App Store**. "Free premium game.apk" = a classic trap.
- Settings → **Install unknown apps** → all OFF.
- Why would a game need SMS, contacts, accessibility or notification access? It doesn't → **Deny**.
- **Exodus Privacy** (exodus-privacy.eu.org) shows which trackers and permissions an app uses.

## 7. What a VPN does and doesn't do
- It does: hide your traffic from the WiFi/ISP and change your IP.
- It **doesn't**: stop you from typing your password into a fake link, or save you from a fake app.
- The real danger on public WiFi: **a fake hotspot with the same name** + a fake "login page". Ask the staff for the exact WiFi name, and never type your Google/bank password on a WiFi login page.

## 8. Already defrauded? Right away
1. Call **1930** (National Cyber Crime Helpline) or report at **cybercrime.gov.in**.
2. Call your bank and get the account/card **frozen**.
3. Change the passwords of all your other accounts and "log out of all devices".
4. Tell your friends not to open links sent from your account.

---
**Remember:** a real bank never sends a link by SMS asking for your password. Break the chain right there.
