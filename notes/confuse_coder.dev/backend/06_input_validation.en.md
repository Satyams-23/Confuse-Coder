# Input validation (client vs server)
*@confuse__coder.dev · BACKEND S1 EP06 · Reel: The form stopped it, the API didn't*

---

## 1. Idea in one line
The form's check is a convenience for the user; the real check happens on the server: **check every request against a schema on the server, wherever it comes from.**

## 2. Problem: whatever arrives goes straight into the database
```js
app.post("/api/order", (req, res) => {
  const total = req.body.qty * price; // qty: -5 ?
  db.save(req.body);                  // email: "abc" ?
});
```
Without a check, the server accepts everything:
- `qty: -5` arrived, so the total went negative.
- `email: "abc"` got saved too.
- 10,000 letters instead of a name? Saved as well.

It's an airport where nobody checks the boarding pass. Whoever shows up gets on the plane.

Injection has been in every edition of the OWASP Top 10 (2025), and in OWASP's data **100% of applications were tested for injection** (that means tested, not that all were vulnerable). Injection starts exactly where input isn't checked. (source: [OWASP Top 10 2025, A05 Injection](https://owasp.org/Top10/2025/A05_2025-Injection/), checked Dec 2026)

## 3. The first fix: checks in the form (web check-in)
```html
<input name="qty" type="number" min="1" max="10" required>
<input name="email" type="email" required>
<input name="name" maxlength="60" required>
```
This is good. The user finds out right away (the bag is too heavy, the name is wrong), and pointless requests never reach the server.

## 4. Twist: the browser is in the hacker's hands
All these checks run **in the user's browser**. The hacker:
- Never opens the form. They send the request straight to the API:
```bash
curl -X POST https://shop.test/api/order \
  -H "content-type: application/json" \
  -d '{"qty": -5, "email": "abc"}'
```
- Or opens DevTools and deletes the `required` / `min` attribute. Two seconds.
- Or uses Postman, a Python script, or builds their own app.

OWASP's Input Validation Cheat Sheet says it plainly: *"Client-side validation is bypassable"*. The browser check is only for instant feedback. (source: [OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html))

## 5. The real fix: a schema on the server (security at the gate)
With Zod (v4) + Express 5, tested:
```js
const express = require("express");
const { z } = require("zod");

const Order = z.strictObject({
  qty: z.number().int().min(1).max(10),
  email: z.email(),
  name: z.string().trim().min(1).max(60),
});

const app = express();
app.use(express.json({ limit: "100kb" }));

app.post("/api/order", (req, res) => {
  const r = Order.safeParse(req.body);
  if (!r.success) {
    return res.status(400).json(z.flattenError(r.error));
  }
  // from here on use only r.data, not req.body
  res.status(201).json({ saved: true, total: r.data.qty * 499 });
});
```

The same hacker requests now:

| Request body | Response |
|---|---|
| `qty: -5, email: "abc"` | 400 · qty too small, invalid email |
| `qty: "10"` (a string) | 400 · expected number |
| an extra `role: "admin"` | 400 · Unrecognized key "role" |
| correct data | 201 · saved |

- **`safeParse`** doesn't throw; it returns `{ success, data | error }`.
- **`strictObject`** rejects unknown fields. A normal `z.object` silently drops them. Both are fine; just never put `req.body` straight into the database (this is called *mass assignment*: in 2012 a researcher used it on GitHub to add their own key to the Rails repo).
- **`express.json({ limit })`** limits the body size too, so nobody can send a 50 MB JSON.
- On failure: **400** (EP04: 4xx = the user's mistake) and nothing is saved.

## 6. What to check
- **Type:** is it a number or a string? (`"10"` ≠ `10`)
- **Range:** 1 to 10, price above 0, a date after today.
- **Length:** name, address, comment, a limit on all of them.
- **Format:** email, phone, PIN code, UUID.
- **Allowed values (enum):** `status` is only `"pending" | "paid"`, nothing else.
- **Allowlist > blocklist:** write down what is allowed. A list of "bad characters" is never complete.

## 7. Common mistakes
- Checking only on the frontend. (The reel's bug.)
- Taking the price, total, user ID or role from the client. The server should work these out itself: the price from the database, the user ID from the session.
- Treating validation as the full cure for SQL injection. It's the **first wall**. Queries are always parameterised (coming in S3), HTML output is escaped.
- Validation scattered through the code. Put it in one place, at the API's door, at the start of the route.
- Sending a stack trace in a 400. Only the field errors (EP05).

## 8. This is how production works
Every API has a schema at its door (Zod, Joi, Pydantic, Java Bean Validation, or generated from OpenAPI), and zero trust in data from the browser. The form check stays too, but only to help the user.

## 9. Practice
- Take any `POST` route in your project and send it `{"qty": -5}` with curl. Did you get a 400? Or did it save?
- Quiz: the frontend has `<input min="1">`. Can the API receive `qty: -5`? A) No, the browser will stop it B) Yes. (Answer: B. With curl/Postman the request goes straight to the API; the browser never runs.)
