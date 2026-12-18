# Seat "Hold" Lock: Redis NX + TTL
*@confuse__coder.dev · DEV 01*

---

## 1. What is the problem?
One seat (E7), and 1000 people press "Book" in the same second.
If we check the normal way:

```
if seat free:      # 1000 requests reached here at the same time
    book seat      # all of them thought the seat was free → double booking ❌
```
This is called a **race condition**: someone else's request slips in between the "check" and the "book".

## 2. Why Redis?
- **In-memory**: data lives in RAM, so a reply usually comes in under 1 ms.
- **Commands run one by one**: Redis executes commands on a single thread, one after another. Even when 1000 requests arrive, each command is **atomic**. Two commands never mix "in the middle".

## 3. The magic command
```
SET seat:show42:E7 user_A NX EX 600
```
| Part | Meaning |
|---|---|
| `seat:show42:E7` | key: which show, which seat |
| `user_A` | value: who holds the lock |
| `NX` | **N**ot e**X**ists: set it only if the key doesn't exist yet |
| `EX 600` | TTL = 600 sec = **10 min**, after which the key deletes itself |

Reply:
- `OK` → you got the lock, the seat is yours for 10 min ✅
- `(nil)` → someone else holds the lock → "Seat busy" ❌

Check + lock is **one atomic command**, so the race condition is gone.

## 4. The full flow
```
User clicks seat
   └─ SET seat:E7 user_A NX EX 600
        ├─ OK   → payment page (10:00 timer starts)
        │     ├─ payment success → save booking in DB → DEL lock → seat BOOKED
        │     └─ payment fails / app closed → do nothing… TTL ends → key gone → seat FREE
        └─ nil  → "Seat busy, pick another seat"
```
**The TTL is the safety net**: the user ran off, the app crashed, the network dropped, and still the seat never stays stuck forever.

## 5. Code (Node.js, ioredis)
```js
// hold
const ok = await redis.set(`seat:${showId}:${seat}`, userId, 'NX', 'EX', 600);
if (ok !== 'OK') return res.status(409).send('Seat busy');

// confirm (payment success)
const owner = await redis.get(`seat:${showId}:${seat}`);
if (owner !== userId) return res.status(410).send('Hold expired');
await db.bookings.insert({showId, seat, userId});   // source of truth = DB
await redis.del(`seat:${showId}:${seat}`);
```

## 6. Interview-level gotchas
1. **The payment came late and the TTL already ended?** Before confirming, check that the lock is still *yours* (the `owner !== userId` above). Otherwise run the refund flow.
2. **The wrong person must not delete the lock**: don't just `DEL`. Check the value first, then delete, and do both atomically in a Lua script:
   ```lua
   if redis.call("GET", KEYS[1]) == ARGV[1] then return redis.call("DEL", KEYS[1]) else return 0 end
   ```
3. **Redis is only the lock, not the booking**: the final booking goes to the DB (a unique constraint on `show_id + seat`), for double safety.
4. **Multiple Redis nodes?** What if a single Redis goes down? That's where *Redlock* or DB-level locking comes in (a next-level topic).
5. **How long should the TTL be?** The payment gateway's time + a buffer. Usually 5–10 min. Too long → seats stay stuck; too short → the hold drops in the middle of payment.

## 7. Remember it in one line
> **`SET key value NX EX 600` = "if the seat is free, it's mine for 10 min; otherwise busy"**, and the TTL makes sure no seat stays stuck forever.

---
More stories about tech → follow **@confuse__coder.dev**
