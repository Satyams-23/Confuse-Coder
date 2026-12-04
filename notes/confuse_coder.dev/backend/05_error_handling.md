# Error handling
*@confuse__coder.dev · BACKEND S1 EP05 · Reel: Ek khaali field, Google Cloud down*

---

## 1. Idea in one line
Error aaye toh station band mat karo, announcement karo: **sirf wo ek request fail ho, baaki sab chalti rahe. Aur error pakdo, chhupao mat.**

## 2. Asli case: Google Cloud, 12 June 2025
Google ki apni incident report ke hisaab se:
- Service Control (jo har Google API request ko check karta hai) mein ek naya code path aaya. Report ke shabdon mein, is change mein *"appropriate error handling"* nahi thi, aur feature flag bhi nahi tha.
- Ek policy update mein **khaali (blank) fields** aayi. Code ne unhe padha, null pointer mila, aur binary crash.
- Restart hua, phir wahi data, phir crash: **crash loop**, duniya ke har region mein.
- Gmail, Drive, Meet aur bahut saare Cloud products mein **503 errors**. Fix (red button) ~40 minute mein lag gaya, par sabse bade region (us-central1) ko poori tarah theek hone mein ~2 ghante 40 minute lage, aur kuch products shaam tak recover hote rahe.
- Recovery ke time ek aur seekh: hazaaron tasks ek saath restart hue aur database pe toot pade (*herd effect*), kyunki randomized exponential backoff nahi tha.

Source: [Google Cloud Service Health, incident report](https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW)

## 3. Problem: ek galat input, poora server down
```js
app.post("/order", (req, res) => {
  const city = req.body.user.city; // user null aaya? TypeError
  saveOrder(city);
});
```
`user` khaali aaya toh `TypeError: Cannot read properties of undefined`. Agar ye error kahin nahi pakda gaya (jaise async code mein unhandled promise rejection), Node process hi band ho jaata hai. Ek train late, aur station master ne poora station band kar diya.

## 4. Fix: pehle check, phir sahi status
```js
app.post("/order", async (req, res, next) => {
  if (!req.body.user) {
    return res.status(400).json({ error: "user missing" }); // aapki galti
  }
  try {
    await saveOrder(req.body);
    res.status(201).json({ ok: true });
  } catch (err) {
    next(err); // hamari galti -> central handler -> 500
  }
});
```
- **Galat input** = client ki galti → `400` (ya `422`) aur saaf message. (EP04: 4xx = aapki galti.)
- **Tumhari taraf gadbad** (DB down, bug) = `500`.
- Dono case mein server chalta rahta hai. Sirf wo ek request fail hoti hai.

## 5. Twist: khaali catch
"Har jagah try-catch laga do" sunke log ye karte hain:
```js
try { saveOrder(req.body) } catch (e) { }
res.json({ ok: true });
```
Crash nahi hota, par:
- Order save hua hi nahi.
- User ko "success" dikha.
- Logs mein ek line bhi nahi.

Ye crash se bhi bura hai. Crash dikhta hai, ye chupa rehta hai. Board pe "on time", aur train cancel.

## 6. Sahi tarika: pakdo · likho · batao
1. **Pakdo** sirf wahan jahan tum us error ka kuch kar sakte ho (retry, fallback, sahi status). Baaki jagah error ko upar jaane do.
2. **Likho**: log mein kya hua, kab, kis request mein (request ID ke saath).
3. **Batao**: user ko sahi status code aur ek simple message. Andar ki technical detail (stack trace) andar hi rahe.

### Central error handler (Express)
Express mein 4 argument wala middleware error handler hota hai. Sab routes ke baad lagao:
```js
app.use((err, req, res, next) => {
  log.error({ err, requestId: req.id, path: req.path });
  const status = err.status || 500;
  res.status(status).json({
    error: status < 500 ? err.message : "Kuch gadbad hui, dobara try karo",
    id: req.id, // user support ko ye ID bata sakta hai
  });
});
```
- **Express 5:** async route handler se throw ya reject hua error apne aap is handler tak aata hai.
- **Express 4:** async code mein `try/catch` + `next(err)` khud likhna padta hai (ya ek chhota wrapper).

### Process level safety net
```js
process.on("unhandledRejection", (err) => { log.fatal(err); process.exit(1); });
process.on("uncaughtException", (err) => { log.fatal(err); process.exit(1); });
```
Ye "sab theek hai" ka bahana nahi hai. Ye aakhri log likhta hai aur process band karta hai, taaki process manager (PM2, Docker, Kubernetes) saaf naya process chalaye. Node 15 se unhandled promise rejection by default process crash karta hai.

## 7. User ko stack trace kyun nahi?
Stack trace mein file paths, library versions, kabhi-kabhi query ya config hoti hai. Ye attacker ke liye map hai (OWASP isse "improper error handling" maanta hai). User ko simple message + request ID, poori detail logs mein.

## 8. Production mein aise hi
- Har error ek **central handler** se jaata hai.
- Har log line mein **request ID**, taaki ek user ki complaint se poori kahani mil jaaye.
- User ko kabhi **stack trace** nahi dikhta.
- Risky naya code **feature flag** ke peeche aata hai, taaki gadbad ho toh ek switch se band ho sake (Google ki report ka doosra sabak).
- Retry hamesha **randomized exponential backoff** ke saath, taaki sab ek saath na toot padein.

## 9. Practice
- Apne project mein `catch (e) {}` aur `catch (e) { console.log(e) }` dhoondo. Har ek ke liye socho: yahan pakad ke kya karna hai? Kuch nahi? Toh error upar jaane do.
- Quiz: `try { saveOrder() } catch (e) {}` kya karta hai? A) error theek karta hai B) error chhupa deta hai. (Jawab: B.)
