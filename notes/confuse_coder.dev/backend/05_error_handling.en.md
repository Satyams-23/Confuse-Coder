# Error handling
*@confuse__coder.dev · BACKEND S1 EP05 · Reel: One empty field, Google Cloud down*

---

## 1. Idea in one line
When an error comes, don't shut the station, make an announcement: **only that one request should fail, and everything else keeps running. And catch errors; don't hide them.**

## 2. A real case: Google Cloud, 12 June 2025
According to Google's own incident report:
- A new code path arrived in Service Control (which checks every Google API request). In the report's words, this change didn't have *"appropriate error handling"*, and it wasn't behind a feature flag either.
- A policy update came with **empty (blank) fields**. The code read them, hit a null pointer, and the binary crashed.
- It restarted, got the same data, crashed again: a **crash loop**, in every region of the world.
- **503 errors** in Gmail, Drive, Meet and many Cloud products. The fix (a red button) went in within ~40 minutes, but the largest region (us-central1) took ~2 hours 40 minutes to fully recover, and some products kept recovering into the evening.
- One more lesson during recovery: thousands of tasks restarted at once and hammered the database (the *herd effect*), because there was no randomized exponential backoff.

Source: [Google Cloud Service Health, incident report](https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW)

## 3. Problem: one bad input, the whole server down
```js
app.post("/order", (req, res) => {
  const city = req.body.user.city; // user came as null? TypeError
  saveOrder(city);
});
```
If `user` is empty you get `TypeError: Cannot read properties of undefined`. If this error isn't caught anywhere (as with an unhandled promise rejection in async code), the Node process itself shuts down. One train was late, and the station master closed the whole station.

## 4. The fix: check first, then the right status
```js
app.post("/order", async (req, res, next) => {
  if (!req.body.user) {
    return res.status(400).json({ error: "user missing" }); // your mistake
  }
  try {
    await saveOrder(req.body);
    res.status(201).json({ ok: true });
  } catch (err) {
    next(err); // our mistake -> central handler -> 500
  }
});
```
- **Bad input** = the client's mistake → `400` (or `422`) and a clear message. (EP04: 4xx = your mistake.)
- **Trouble on your side** (DB down, a bug) = `500`.
- In both cases the server keeps running. Only that one request fails.

## 5. Twist: the empty catch
Hearing "put try-catch everywhere", people do this:
```js
try { saveOrder(req.body) } catch (e) { }
res.json({ ok: true });
```
No crash, but:
- The order was never saved.
- The user saw "success".
- Not a single line in the logs.

That's worse than a crash. A crash is visible; this stays hidden. The board says "on time", and the train is cancelled.

## 6. The right way: catch · log · tell
1. **Catch** only where you can do something about the error (retry, fallback, the right status). Everywhere else, let the error go up.
2. **Log** what happened, when, and in which request (with the request ID).
3. **Tell** the user the right status code and a simple message. The internal technical detail (the stack trace) stays inside.

### A central error handler (Express)
In Express, a middleware with 4 arguments is the error handler. Add it after all routes:
```js
app.use((err, req, res, next) => {
  log.error({ err, requestId: req.id, path: req.path });
  const status = err.status || 500;
  res.status(status).json({
    error: status < 500 ? err.message : "Something went wrong, please try again",
    id: req.id, // the user can give this ID to support
  });
});
```
- **Express 5:** an error thrown or rejected from an async route handler reaches this handler by itself.
- **Express 4:** in async code you write `try/catch` + `next(err)` yourself (or a small wrapper).

### A process-level safety net
```js
process.on("unhandledRejection", (err) => { log.fatal(err); process.exit(1); });
process.on("uncaughtException", (err) => { log.fatal(err); process.exit(1); });
```
This isn't an excuse to pretend "everything's fine". It writes a last log and stops the process, so the process manager (PM2, Docker, Kubernetes) starts a clean new one. Since Node 15, an unhandled promise rejection crashes the process by default.

## 7. Why not show the user the stack trace?
A stack trace holds file paths, library versions, sometimes a query or config. That's a map for an attacker (OWASP counts it as "improper error handling"). Give the user a simple message + a request ID; the full detail goes in the logs.

## 8. This is how production works
- Every error goes through a **central handler**.
- Every log line has a **request ID**, so one user's complaint gives you the whole story.
- The user never sees a **stack trace**.
- Risky new code ships behind a **feature flag**, so if something breaks one switch turns it off (the second lesson of Google's report).
- Retries always use **randomized exponential backoff**, so not everyone hammers the system at once.

## 9. Practice
- Find `catch (e) {}` and `catch (e) { console.log(e) }` in your project. For each one, ask: what should I do after catching it here? Nothing? Then let the error go up.
- Quiz: what does `try { saveOrder() } catch (e) {}` do? A) fixes the error B) hides the error. (Answer: B.)
