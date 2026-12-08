# Logging: kya likhna hai, kya kabhi nahi
*@confuse__coder.dev · BACKEND S1 EP08 · Reel: 850 crore ka fine, passwords logs mein*

---

## 1. Idea in one line
Log ko visitor register samjho: **columns ke saath likho taaki dhoondh sako, par kisi ka password kabhi mat likho.**

## 2. Asli case: Meta, €91 million
September 2024 mein Ireland ke Data Protection Commission ne Meta Ireland pe **€91 million** (us waqt lagbhag ₹850 crore) ka fine lagaya. Kuch users ke passwords internal systems mein plaintext mein store ho gaye the. ([DPC press release](https://www.dataprotection.ie/en/news-media/press-releases/DPC-announces-91-million-fine-of-Meta))

- Meta ne khud "additional logs of Instagram passwords" milne ki baat likhi. ([Meta, 2019](https://about.fb.com/news/2019/03/keeping-passwords-secure/))
- Fine sirf storage ka nahi tha. Breach time pe report na karna aur document na karna bhi shaamil tha.
- Meta ke mutabik passwords company ke bahar kisi ko nahi dikhe, aur andar galat istemal ka saboot nahi mila.

## 3. Problem: "here", "here 2", "error"
Raat ke 2 baje koi login nahi kar pa raha. Logs mein ye likha hai:
```text
here
here 2
error
```
Kaunsa user? Kya error? Kuch nahi pata. Ye aisa register hai jisme guard ne bas "koi aaya tha" likha.

## 4. Fix: structured logging
Har log line mein naam wale fields rakho:
```js
log.error({ event: "login_failed", userId, requestId, reason: "db_timeout" });
```
| Field | Kya batata hai |
|---|---|
| `event` | kya hua |
| `userId` | kis user ke saath |
| `requestId` | kaunsi request |
| `reason` | kyun |

Ab `event = login_failed` filter karo. Agar sabka reason `db_timeout` hai, toh pata hai pehle kahan dekhna hai.

## 5. Twist: sab kuch log mat karo
```js
console.log(req.body);
// { email: 'riya@demo.in', password: 'riya@1234' }
```
Login route pe ye har user ka password plain text mein print karta hai. Database mein password hash hai, phir bhi logs mein khula pada hai.

**Kabhi log mat karo:** passwords, OTP, access tokens, session IDs, API keys, card details, database connection strings. ([OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html))

## 6. Sahi tarika: fields chuno, redact backup hai
```js
import pino from "pino";

const log = pino({ redact: ["password", "body.password"] });

log.info({ body: { email: "riya@demo.in", password: "riya@1234" } });
// "body":{"email":"riya@demo.in","password":"[Redacted]"}
```
Pino 10.4 pe chala ke dekha. Do baatein yaad rakho:

- **Redact sirf isi logger pe chalta hai.** `console.log(req.body)` phir bhi password dikhayega.
- **Path exact likho.** `"*.password"` sirf ek level andar dekhta hai. Top-level `password` aur `a.b.password` dono khule reh gaye.

## 7. Request ID
Ek request ki saari logs ko ek ID se jodo:
```js
import { randomUUID } from "node:crypto";

app.use((req, res, next) => {
  req.id = randomUUID();
  req.log = log.child({ requestId: req.id });
  res.setHeader("X-Request-Id", req.id);
  next();
});
```
User apna request ID bataye, tum usi ID se poori kahani nikaal lo.

## 8. Log levels
| Level | Kab |
|---|---|
| `debug` | development ki detail |
| `info` | normal kaam: login hua, order bana |
| `warn` | ajeeb hai, par kaam chal raha hai |
| `error` | kaam fail hua |

## 9. Password pehle se logs mein hai?
1. Wo line hatao aur deploy karo.
2. Logs ka access band karo. Security ya legal team ho toh delete karne se pehle pooch lo.
3. Logs aur unki copies (backups, log tools) saaf karo.
4. Affected users ka password reset karao, tokens revoke karo.
5. Dekho ki breach report karna zaroori hai ya nahi.

## 10. AI se audit karao
```text
Find every place in this project that logs data (console.log, logger calls,
error handlers, request middleware). List any that could print a password,
OTP, token, cookie, API key or full request body. Show file and line, and
suggest a version that logs only the fields needed. Don't change code yet.
```

## 11. Quick checklist
- [ ] Project mein `console.log(req.body)` search kiya
- [ ] Har log mein event, requestId aur reason hai
- [ ] Poori body ki jagah chune hue fields log hote hain
- [ ] Logger mein redact on hai, exact paths ke saath
- [ ] Logs kaun dekh sakta hai aur kitne din rehte hain, ye tay hai

---
*Pichla episode: [Debugging](https://www.confuse-coder.site/notes/dev/backend-07_debugging) · Series: Vibe coder ko kaun batayega*
