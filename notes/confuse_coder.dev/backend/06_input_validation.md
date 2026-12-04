# Input validation (client vs server)
*@confuse__coder.dev · BACKEND S1 EP06 · Reel: Form ne roka, API ne nahi*

---

## 1. Idea in one line
Form ka check user ki suvidha hai, asli check server pe hota hai: **har request ko server pe schema se check karo, chahe wo kahin se bhi aaye.**

## 2. Problem: jo aaya, seedha database mein
```js
app.post("/api/order", (req, res) => {
  const total = req.body.qty * price; // qty: -5 ?
  db.save(req.body);                  // email: "abc" ?
});
```
Bina check ke server sab maan leta hai:
- `qty: -5` aaya toh total minus mein chala gaya.
- `email: "abc"` bhi save ho gaya.
- Naam ki jagah 10,000 letters? Wo bhi save.

Ye aisa airport hai jahan koi pass check hi nahi karta. Jo aaya, plane mein baith gaya.

OWASP Top 10 (2025) mein Injection har edition mein raha hai, aur OWASP ke data mein **100% applications injection ke liye test hue** (matlab test hue, sab vulnerable nahi). Injection shuru wahin se hota hai jahan input check nahi hota. (source: [OWASP Top 10 2025, A05 Injection](https://owasp.org/Top10/2025/A05_2025-Injection/), checked Dec 2026)

## 3. Pehla fix: form mein check (web check-in)
```html
<input name="qty" type="number" min="1" max="10" required>
<input name="email" type="email" required>
<input name="name" maxlength="60" required>
```
Ye achha hai. User ko turant pata chalta hai (bag zyada bhaari hai, naam galat hai), aur bekaar request server tak jaati hi nahi.

## 4. Twist: browser hacker ke haath mein hai
Ye saare checks **user ke browser mein** chalte hain. Hacker:
- Form kholta hi nahi. Seedha API ko request bhejta hai:
```bash
curl -X POST https://shop.test/api/order \
  -H "content-type: application/json" \
  -d '{"qty": -5, "email": "abc"}'
```
- Ya DevTools kholke `required` / `min` attribute mita deta hai. Do second.
- Ya Postman, Python script, ya apna app bana leta hai.

OWASP ka Input Validation Cheat Sheet seedha kehta hai: *"Client-side validation is bypassable"*. Browser wala check sirf turant feedback ke liye hai. (source: [OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html))

## 5. Asli fix: server pe schema (gate pe security)
Zod (v4) + Express 5 ke saath, tested:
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
  // aage sirf r.data use karo, req.body nahi
  res.status(201).json({ saved: true, total: r.data.qty * 499 });
});
```

Wahi hacker requests ab:

| Request body | Jawab |
|---|---|
| `qty: -5, email: "abc"` | 400 · qty too small, invalid email |
| `qty: "10"` (string) | 400 · expected number |
| extra `role: "admin"` | 400 · Unrecognized key "role" |
| sahi data | 201 · saved |

- **`safeParse`** throw nahi karta, `{ success, data | error }` deta hai.
- **`strictObject`** anjaan fields reject karta hai. Normal `z.object` unhe chupchaap hata deta hai. Dono theek hain, bas `req.body` seedha database mein kabhi mat daalo (isse *mass assignment* kehte hain: GitHub pe 2012 mein ek researcher ne isi se Rails repo mein apni key jod di thi).
- **`express.json({ limit })`** body ka size bhi limit karta hai, taaki koi 50 MB JSON na bheje.
- Fail hua toh **400** (EP04: 4xx = user ki galti) aur kuch save nahi.

## 6. Kya-kya check karna hai
- **Type:** number hai ya string? (`"10"` ≠ `10`)
- **Range:** 1 se 10, price 0 se upar, date aaj ke baad.
- **Length:** naam, address, comment, sabki limit.
- **Format:** email, phone, PIN code, UUID.
- **Allowed values (enum):** `status` sirf `"pending" | "paid"`, kuch aur nahi.
- **Allowlist > blocklist:** jo allowed hai wo likho. "Bure characters" ki list kabhi poori nahi hoti.

## 7. Common galtiyan
- Sirf frontend pe check. (Reel ka bug.)
- Price, total, user ID ya role client se lena. Ye server khud nikaale: price database se, user ID session se.
- Validation ko SQL injection ka poora ilaaj samajhna. Ye **pehli deewar** hai. Queries hamesha parameterised (S3 mein aayega), HTML output escape.
- Validation code ke beech mein bikhra hua. Ek jagah, API ke darwaze pe, route ke shuru mein.
- 400 mein stack trace bhej dena. Sirf field errors (EP05).

## 8. Production mein aise hi
Har API ke darwaze pe ek schema hota hai (Zod, Joi, Pydantic, Java Bean Validation, ya OpenAPI se generate), aur browser se aaye data pe bharosa zero. Form wala check bhi rehta hai, par sirf user ki madad ke liye.

## 9. Practice
- Apne project ka koi bhi `POST` route lo aur usse curl se `{"qty": -5}` bhejo. 400 aaya? Ya save ho gaya?
- Quiz: frontend pe `<input min="1">` laga hai. Kya API ko `qty: -5` mil sakta hai? A) Nahi, browser rok lega B) Haan. (Jawab: B. curl/Postman se request seedha API pe jaati hai, browser chalta hi nahi.)
