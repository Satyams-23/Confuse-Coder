# Logging: what to write, and what never to write
*@confuse__coder.dev · BACKEND S1 EP08 · Reel: An ₹850 crore fine, passwords in the logs*

---

## 1. Idea in one line
Think of a log as a visitor register: **write it in columns so you can search it, but never write down anyone's password.**

## 2. A real case: Meta, €91 million
In September 2024, Ireland's Data Protection Commission fined Meta Ireland **€91 million** (about ₹850 crore at the time). Some users' passwords had been stored in plaintext on internal systems. ([DPC press release](https://www.dataprotection.ie/en/news-media/press-releases/DPC-announces-91-million-fine-of-Meta))

- Meta itself wrote about finding "additional logs of Instagram passwords". ([Meta, 2019](https://about.fb.com/news/2019/03/keeping-passwords-secure/))
- The fine wasn't only for the storage. It also covered not reporting the breach in time and not documenting it.
- According to Meta, the passwords weren't visible to anyone outside the company, and no misuse inside was found.

## 3. Problem: "here", "here 2", "error"
It's 2 a.m. and nobody can log in. This is what the logs say:
```text
here
here 2
error
```
Which user? What error? No idea. It's a register where the guard only wrote "someone came".

## 4. The fix: structured logging
Give every log line named fields:
```js
log.error({ event: "login_failed", userId, requestId, reason: "db_timeout" });
```
| Field | What it tells you |
|---|---|
| `event` | what happened |
| `userId` | to which user |
| `requestId` | which request |
| `reason` | why |

Now filter on `event = login_failed`. If every reason is `db_timeout`, you know where to look first.

## 5. Twist: don't log everything
```js
console.log(req.body);
// { email: 'riya@demo.in', password: 'riya@1234' }
```
On a login route, this prints every user's password in plain text. The password is hashed in the database, yet it sits wide open in the logs.

**Never log:** passwords, OTPs, access tokens, session IDs, API keys, card details, database connection strings. ([OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html))

## 6. The right way: pick fields, redaction is the backup
```js
import pino from "pino";

const log = pino({ redact: ["password", "body.password"] });

log.info({ body: { email: "riya@demo.in", password: "riya@1234" } });
// "body":{"email":"riya@demo.in","password":"[Redacted]"}
```
Tested on Pino 10.4. Remember two things:

- **Redaction only works on this logger.** `console.log(req.body)` will still show the password.
- **Write exact paths.** `"*.password"` only looks one level deep. A top-level `password` and `a.b.password` both stayed visible.

## 7. Request ID
Tie all the logs of one request together with one ID:
```js
import { randomUUID } from "node:crypto";

app.use((req, res, next) => {
  req.id = randomUUID();
  req.log = log.child({ requestId: req.id });
  res.setHeader("X-Request-Id", req.id);
  next();
});
```
When a user tells you their request ID, you can pull the whole story with that one ID.

## 8. Log levels
| Level | When |
|---|---|
| `debug` | development detail |
| `info` | normal work: a login happened, an order was created |
| `warn` | something odd, but things still work |
| `error` | the work failed |

## 9. Passwords are already in your logs?
1. Remove that line and deploy.
2. Lock down access to the logs. If you have a security or legal team, ask them before deleting anything.
3. Clean the logs and their copies (backups, log tools).
4. Make affected users reset their passwords, and revoke their tokens.
5. Check whether you are required to report the breach.

## 10. Get AI to audit it
```text
Find every place in this project that logs data (console.log, logger calls,
error handlers, request middleware). List any that could print a password,
OTP, token, cookie, API key or full request body. Show file and line, and
suggest a version that logs only the fields needed. Don't change code yet.
```

## 11. Quick checklist
- [ ] Searched the project for `console.log(req.body)`
- [ ] Every log has an event, a requestId and a reason
- [ ] Logs carry chosen fields, not the whole body
- [ ] Redaction is on in the logger, with exact paths
- [ ] It's decided who can see the logs and how long they are kept

---
*Previous episode: [Debugging](https://www.confuse-coder.site/notes/dev/backend-07_debugging) · Series: Vibe coder ko kaun batayega*
