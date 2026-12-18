# AI and Encryption: What Changed
*@confuse__coder.dev · DEV 35 · Reel: Did AI break encryption?*

---

## 1. Idea in one line
AI found weaknesses in the maths behind some encryption, so the internet is moving to new post-quantum locks.

## 2. What happened
- **2 December 2026:** the US NSA advised moving its national security systems to post-quantum encryption right away.
- **4 December 2026:** the Chrome Root Program posted a plan to block P-256 certificate authority keys.
- **5 December 2026:** Anthropic and OpenAI said their unreleased AI models found weaknesses in some encryption.

Neither company named the method or the algorithm. They say it is not an immediate danger to the public.

## 3. A simple example
Your house lock isn't broken, but a weakness was found in its design. So the lock is being changed before a thief shows up.

## 4. Is Google shutting down HTTPS?
No. From 15 March 2027, Chrome will block certificates that have a P-256 CA key in their chain.

- A website's own P-256 key isn't affected for now.
- According to Chrome, about 25% of certificates were in such a chain as of 2 December.
- Over 99% of those will expire before 15 March anyway.

## 5. Check your browser
Open [pq.cloudflareresearch.com](https://pq.cloudflareresearch.com). If it says "Post-quantum secure", your browser already uses the new lock. If not, update your browser.

This only checks your browser, not your bank or UPI app.

## 6. Watch out for scams
If someone calls and says "give me your OTP for the new encryption", hang up. Never share an OTP with anyone.

## 7. Sources
- [Anthropic + OpenAI joint statement](https://www.anthropic.com/news/joint-statement-cryptography)
- [Cloudflare: Project Quantum Leap](https://blog.cloudflare.com/project-quantum-leap/)
- [Chrome Root Program announcement](https://groups.google.com/a/ccadb.org/g/public/c/E4M_IG6VT_o)
