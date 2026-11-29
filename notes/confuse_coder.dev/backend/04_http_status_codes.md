# HTTP status codes
*@confuse__coder.dev · BACKEND S1 EP04 · Reel: Paisa kata, order gayab, server bola 200 OK*

---

## 1. Idea in one line
Status code server ka pehla shabd hai: 2xx matlab kaam hua, 4xx matlab galti request ki, 5xx matlab galti server ki. **200 tabhi bolo, jab kaam sach mein ho gaya.**

## 2. Problem: error pe bhi 200
Bahut saare naye APIs har response pe `200` bhejte hain, aur error andar JSON mein likh dete hain:

```js
if (!order) {
  return res.status(200).json({ error: "not found" });
}
```

Dikhne mein chalta hai. Par:
- Monitoring dashboard ko sab **100% success** dikhta hai, kyunki woh sirf number ginta hai.
- Browser, CDN aur cache "200" ko sahi jawab samajh ke cache kar sakte hain.
- Retry wale tools ko pata hi nahi chalta ki kuch fail hua.
- Google jaise search engines aise "not found" page ko *soft 404* maante hain.

Restaurant mein socho: waiter muskura ke bole "ye lijiye sir", aur plate khaali.

## 3. Paanch classes (MDN)
| Range | Naam | Waiter ka jawab |
|---|---|---|
| 1xx | Informational | "ruko, sun raha hoon" |
| 2xx | Successful | "ye lo, kaam ho gaya" |
| 3xx | Redirection | "wo counter pe jao" |
| 4xx | Client error | "aapki galti" |
| 5xx | Server error | "hamari galti, kitchen mein gadbad" |

Source: [MDN, HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)

## 4. Cheat sheet: jo codes asli mein use hote hain
**2xx**
- `200 OK`: kaam ho gaya, body mein data
- `201 Created`: nayi cheez bani (signup, naya order)
- `204 No Content`: kaam hua, bhejne ko kuch nahi (delete)

**3xx**
- `301` / `308`: hamesha ke liye naya address
- `302` / `307`: abhi ke liye doosra address
- `304 Not Modified`: tumhari cached copy theek hai

**4xx: request badlo, wahi dobara mat bhejo**
- `400 Bad Request`: request samajh nahi aayi (galat JSON, missing field)
- `401 Unauthorized`: pehle batao aap kaun ho (login / token nahi)
- `403 Forbidden`: pata hai kaun ho, par permission nahi
- `404 Not Found`: aisi cheez hai hi nahi
- `409 Conflict`: takraav (email pehle se registered)
- `422 Unprocessable Content`: format theek, value galat (email ka format galat)
- `429 Too Many Requests`: ruk jao, rate limit (`Retry-After` header dekho)

**5xx: galti server ki, thodi der baad retry ho sakta hai**
- `500 Internal Server Error`: code phata
- `502 Bad Gateway`: aage wale server ne bekaar jawab diya
- `503 Service Unavailable`: abhi band / overload
- `504 Gateway Timeout`: aage wala server time pe nahi bola

**401 vs 403** yaad rakhne ka tarika: 401 = "aap kaun?", 403 = "aap ho, par andar nahi aa sakte".

## 5. Error ko sahi code dena
Ek jagah decide karo ki kaunsi galti kaunsa code:

```js
function statusFor(err) {
  if (err.type === "validation") return 400;
  if (err.type === "no_login") return 401;
  if (err.type === "forbidden") return 403;
  if (err.type === "not_found") return 404;
  if (err.type === "conflict") return 409;
  return 500; // anjaan galti = hamari galti
}
```

Body mein message rakho (insaan ke liye), par **number sahi** rakho (machine ke liye).

## 6. Retry kab karna hai
- **4xx:** wahi request dobara bhejne se kuch nahi badlega. Request theek karo. (`429` exception hai: `Retry-After` ke baad bhejo.)
- **5xx:** server ki galti thi, thodi der baad retry kar sakte ho, exponential backoff ke saath.
- Isliye user ki galti pe `500` bhejna nuksaan hai: retry tools wahi galat request baar baar bhejenge, aur tumhara alert bina wajah bajega.

## 7. Twist: payment webhook bhi number padhta hai
Payment hone par gateway (Razorpay, Stripe) tumhare server ko **webhook** bhejta hai: "paisa aa gaya, order banao". Tumhara status code uske liye promise hai.

Razorpay ke docs ([Webhooks, Best Practices](https://razorpay.com/docs/webhooks/best-practices/)) ke hisaab se:
- Har non-2xx response = delivery failure.
- Failure pe exponential backoff se **24 ghante** tak retry.
- 24 ghante lagataar fail? **Webhook disable** ho jaata hai, Dashboard se wapas on karna padta hai.
- Server ko **5 second** ke andar jawab dena hai, warna timeout maan ke event dobara aata hai.
- Same event ek se zyada baar aa sakta hai (at-least-once delivery).

Stripe bhi live mode mein **3 din tak** retry karta hai, aur duplicate events ke liye event ID track karne ko kehta hai ([Stripe docs](https://docs.stripe.com/webhooks)).

Do galtiyan:
1. **200 pehle, kaam baad mein, beech mein crash:** gateway ke liye delivery ho gayi, event dobara nahi aayega. Paisa kata, order gayab.
2. **Har baar 500:** 24 ghante retry, phir webhook band. Aage ke saare payments ke events bhi nahi aayenge.

## 8. Sahi webhook handler
Teen rules:
1. Event pehle **kahin safe likho** (database ya queue), **phir 200**.
2. Jawab jaldi do (Razorpay: 5 s). Bhaari kaam (order banana, email) baad mein worker kare.
3. **Event ID check karo**, ek event se do order mat banao.

```js
const http = require("node:http");
const seen = new Set(); // prod: DB table ya Redis
const queue = [];       // prod: asli queue (SQS, BullMQ...)

http.createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    const id = req.headers["x-razorpay-event-id"];
    if (!id) { res.writeHead(400); return res.end(); }
    if (seen.has(id)) { res.writeHead(200); return res.end(); }
    seen.add(id);
    queue.push(JSON.parse(body)); // 1. pehle likho
    res.writeHead(200);           // 2. phir 200
    res.end();
  });
}).listen(3000);
```

Same event do baar bhejo: dono baar `200`, par queue mein ek hi entry. Duplicate pe bhi `200` hi bhejo, warna gateway retry karta rahega.

Production mein iske saath **signature verify** karna zaroori hai (Razorpay ka `X-Razorpay-Signature` header), taaki koi bhi fake "payment ho gaya" na bhej sake.

## 9. Production mein aise hi
- Webhooks pehle queue mein jaate hain, worker baad mein process karta hai.
- Alert **5xx ki ginti** pe lagta hai (jaise "5xx rate > 1% last 5 min"), 200 pe nahi. Isliye galat 200 bhejoge toh alert kabhi bajega hi nahi.

## 10. Practice
- Apne kisi API ke saare `res.status(200).json({ error })` dhoondo aur sahi 4xx/5xx lagao.
- Quiz: user ne email galat format mein bheja. `500` ya `400`? (Jawab: `400`, ya `422`. Galti user ki hai.)
