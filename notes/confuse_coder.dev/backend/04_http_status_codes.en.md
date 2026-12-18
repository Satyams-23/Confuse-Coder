# HTTP status codes
*@confuse__coder.dev · BACKEND S1 EP04 · Reel: Money deducted, order gone, server said 200 OK*

---

## 1. Idea in one line
The status code is the server's first word: 2xx means the work is done, 4xx means the request was wrong, 5xx means the server got it wrong. **Say 200 only when the work is really done.**

## 2. Problem: 200 even on an error
Many new APIs send `200` on every response and write the error inside the JSON:

```js
if (!order) {
  return res.status(200).json({ error: "not found" });
}
```

It looks like it works. But:
- The monitoring dashboard shows **100% success**, because it only counts the number.
- Browsers, CDNs and caches may cache a "200" as a correct answer.
- Retry tools never learn that something failed.
- Search engines like Google treat such a "not found" page as a *soft 404*.

Think of a restaurant: the waiter smiles and says "here you go, sir", and the plate is empty.

## 3. The five classes (MDN)
| Range | Name | The waiter's answer |
|---|---|---|
| 1xx | Informational | "wait, I'm listening" |
| 2xx | Successful | "here you go, it's done" |
| 3xx | Redirection | "go to that counter" |
| 4xx | Client error | "your mistake" |
| 5xx | Server error | "our mistake, trouble in the kitchen" |

Source: [MDN, HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)

## 4. Cheat sheet: the codes actually used
**2xx**
- `200 OK`: done, data in the body
- `201 Created`: something new was created (signup, a new order)
- `204 No Content`: done, nothing to send back (delete)

**3xx**
- `301` / `308`: a new address for good
- `302` / `307`: another address for now
- `304 Not Modified`: your cached copy is fine

**4xx: change the request, don't send the same one again**
- `400 Bad Request`: the request didn't make sense (bad JSON, a missing field)
- `401 Unauthorized`: tell me who you are first (no login / token)
- `403 Forbidden`: I know who you are, but you have no permission
- `404 Not Found`: no such thing exists
- `409 Conflict`: a clash (the email is already registered)
- `422 Unprocessable Content`: the format is fine, the value is wrong (a badly formatted email)
- `429 Too Many Requests`: slow down, rate limit (check the `Retry-After` header)

**5xx: the server's mistake, retrying a bit later may work**
- `500 Internal Server Error`: the code blew up
- `502 Bad Gateway`: the server further along gave a bad answer
- `503 Service Unavailable`: down / overloaded right now
- `504 Gateway Timeout`: the server further along didn't answer in time

How to remember **401 vs 403**: 401 = "who are you?", 403 = "it's you, but you can't come in".

## 5. Giving an error the right code
Decide in one place which mistake gets which code:

```js
function statusFor(err) {
  if (err.type === "validation") return 400;
  if (err.type === "no_login") return 401;
  if (err.type === "forbidden") return 403;
  if (err.type === "not_found") return 404;
  if (err.type === "conflict") return 409;
  return 500; // an unknown mistake = our mistake
}
```

Keep a message in the body (for humans), but keep the **number right** (for machines).

## 6. When to retry
- **4xx:** sending the same request again won't change anything. Fix the request. (`429` is the exception: send it after `Retry-After`.)
- **5xx:** it was the server's mistake, so you can retry a bit later, with exponential backoff.
- That's why sending `500` for a user's mistake hurts: retry tools will send the same bad request again and again, and your alert will ring for no reason.

## 7. Twist: the payment webhook reads the number too
When a payment goes through, the gateway (Razorpay, Stripe) sends your server a **webhook**: "the money arrived, create the order". Your status code is a promise to it.

According to Razorpay's docs ([Webhooks, Best Practices](https://razorpay.com/docs/webhooks/best-practices/)):
- Any non-2xx response = a delivery failure.
- On failure it retries for **24 hours** with exponential backoff.
- Failing for 24 hours straight? The **webhook is disabled**, and you have to turn it back on from the Dashboard.
- The server must answer within **5 seconds**, otherwise it counts as a timeout and the event comes again.
- The same event can arrive more than once (at-least-once delivery).

Stripe also retries for **up to 3 days** in live mode, and says to track event IDs for duplicate events ([Stripe docs](https://docs.stripe.com/webhooks)).

Two mistakes:
1. **200 first, work later, crash in between:** for the gateway it was delivered, so the event won't come again. Money deducted, order gone.
2. **500 every time:** 24 hours of retries, then the webhook is turned off. Events for all future payments stop too.

## 8. The right webhook handler
Three rules:
1. **Write the event somewhere safe first** (a database or a queue), **then 200**.
2. Answer quickly (Razorpay: 5 s). Let a worker do the heavy work (creating the order, email) later.
3. **Check the event ID**; don't create two orders from one event.

```js
const http = require("node:http");
const seen = new Set(); // prod: a DB table or Redis
const queue = [];       // prod: a real queue (SQS, BullMQ...)

http.createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    const id = req.headers["x-razorpay-event-id"];
    if (!id) { res.writeHead(400); return res.end(); }
    if (seen.has(id)) { res.writeHead(200); return res.end(); }
    seen.add(id);
    queue.push(JSON.parse(body)); // 1. write first
    res.writeHead(200);           // 2. then 200
    res.end();
  });
}).listen(3000);
```

Send the same event twice: `200` both times, but only one entry in the queue. Send `200` on a duplicate too, otherwise the gateway keeps retrying.

In production you must also **verify the signature** (Razorpay's `X-Razorpay-Signature` header), so nobody can send a fake "payment done".

## 9. This is how production works
- Webhooks go into a queue first, and a worker processes them later.
- Alerts are set on **the count of 5xx** (like "5xx rate > 1% in the last 5 min"), not on 200. So if you send a wrong 200, the alert will never ring.

## 10. Practice
- Find every `res.status(200).json({ error })` in one of your APIs and put in the right 4xx/5xx.
- Quiz: a user sent an email in the wrong format. `500` or `400`? (Answer: `400`, or `422`. The mistake is the user's.)
