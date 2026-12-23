# Request Coalescing: 10 lakh viewers, 1 request
*@confuse__coder.dev · DEV 58 · Reel: Scout ki live par 10 lakh log, Instagram ne sambhala kaise?*

---

## 1. Idea in one line
Jab hazaaron log ek hi cheez ek saath maangein, toh main server se sirf ek baar maango aur wahi copy sabko de do.

## 2. Problem: thundering herd
Live video chhote tukdon (segments) mein aati hai. Har phone ko har naya tukda lagbhag ek hi time par chahiye.

Agar sab seedha main server se maangein, toh ek saath lakhon requests aati hain. Is bheed ko **thundering herd** kehte hain.

## 3. How it works
1. Phone apne paas wale **edge server** se tukda maangta hai.
2. Edge ke paas copy hai? Turant de deta hai.
3. Copy nahi hai? Edge sirf **pehli** request aage bhejta hai.
4. Usi tukde ki baaki requests edge par line mein rukti hain.
5. Tukda aaya, copy save hui, aur line mein khade sabko wahi copy mil gayi.

Step 3 aur 4 ka naam hai **request coalescing**.

## 4. Meta ne kya bataya hai
Meta ne 2015 mein Facebook Live ke baare mein likha tha:

- Unke setup mein ek tukda 3 second ka tha.
- 98% se zyada tukde edge par hi mil jaate the.
- Lagbhag 1.8% requests phir bhi aage nikal jaati thi. Das lakh viewers par ye bhi bahut hai, isliye request coalescing lagayi.

(source: Engineering at Meta, [Under the hood: Broadcasting live video to millions](https://engineering.fb.com/ios/under-the-hood-broadcasting-live-video-to-millions/), December 2015)

Ye Facebook Live ki jaankari hai. Instagram Live aaj andar se bilkul aise hi chalta hai, ye Meta ne is post mein nahi kaha.

## 5. Code
10,000 log ek hi tukda maangte hain. Pehle bina coalescing, phir coalescing ke saath.

```python
import asyncio

origin_calls = 0

async def origin(piece):
    global origin_calls
    origin_calls += 1
    await asyncio.sleep(0.2)          # main server is slow
    return f"video:{piece}"

cache, inflight = {}, {}

async def edge(piece, coalesce):
    if piece in cache:                # copy is already here
        return cache[piece]
    if coalesce and piece in inflight:
        return await inflight[piece]  # wait in line
    task = asyncio.create_task(origin(piece))
    if coalesce:
        inflight[piece] = task
    cache[piece] = await task
    inflight.pop(piece, None)
    return cache[piece]

async def crowd(coalesce):
    global origin_calls
    origin_calls = 0
    cache.clear()
    jobs = [edge("piece-1", coalesce) for _ in range(10_000)]
    await asyncio.gather(*jobs)
    print(f"coalesce={coalesce}: main server calls = {origin_calls}")

asyncio.run(crowd(False))
asyncio.run(crowd(True))
```

Output:

```text
coalesce=False: main server calls = 10000
coalesce=True: main server calls = 1
```

## 6. Common mistakes
- **Sirf cache lagana.** Copy aane se pehle jo requests aati hain, wo sab aage chali jaati hain. Upar `False` wala case yahi hai.
- **Fail hone par line saaf na karna.** Main server error de, toh `inflight` se entry hatao, warna agli request purane error par atak jayegi. Upar ka code chhota rakha hai, isliye error handling nahi hai.
- **Personal data par lagana.** Ye sirf us cheez ke liye hai jo sabke liye same ho. Kisi ka bank balance sabko mat baant dena.

## 7. Where it's used
Live video, cricket score, sale ka product page, ya koi bhi API jahan ek hi data bahut log ek saath maangte hain.

Nginx mein iske liye `proxy_cache_lock on;` hota hai. Go mein `singleflight` package yahi kaam karta hai.

## 8. Reel ke numbers
- Scout ki Instagram Live ka counter 23 December 2026 ko 1M dikha raha tha (screen recording).
- Elvish Yadav ki August 2023 ki live 5.95 lakh viewers ke baad crash hui thi (source: [Free Press Journal](https://www.freepressjournal.in/entertainment/elvish-yadavs-instagram-live-becomes-most-viewed-session-in-india-crashes-due-to-massive-traffic)). Crash ki technical wajah Instagram ki taraf se humein nahi mili.
