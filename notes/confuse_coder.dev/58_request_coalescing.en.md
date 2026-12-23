# Request Coalescing: 1 million viewers, 1 request
*@confuse__coder.dev · DEV 58 · Reel: 1 million people on Scout's live, how does Instagram handle it?*

---

## 1. Idea in one line
When thousands of people ask for the same thing at the same time, ask the main server only once and give that copy to everyone.

## 2. Problem: thundering herd
Live video is sent in small pieces (segments). Every phone wants each new piece at almost the same moment.

If all of them ask the main server directly, it gets lakhs of requests at once. This rush is called a **thundering herd**.

## 3. How it works
1. The phone asks a nearby **edge server** for the piece.
2. Does the edge have a copy? It replies right away.
3. No copy yet? The edge forwards only the **first** request.
4. Other requests for the same piece wait at the edge.
5. The piece arrives, the copy is saved, and everyone waiting gets that same copy.

Steps 3 and 4 are called **request coalescing**.

## 4. What Meta has shared
In 2015, Meta wrote this about Facebook Live:

- In their setup, one piece was 3 seconds long.
- More than 98% of pieces were already at the edge.
- About 1.8% of requests still got past it. With a million viewers that is a lot, so they added request coalescing.

(source: Engineering at Meta, [Under the hood: Broadcasting live video to millions](https://engineering.fb.com/ios/under-the-hood-broadcasting-live-video-to-millions/), December 2015)

This is about Facebook Live. The post does not say that Instagram Live works exactly like this today.

## 5. Code
10,000 people ask for the same piece. First without coalescing, then with it.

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
- **Using only a cache.** Requests that come before the copy arrives all go through. That is the `False` case above.
- **Not clearing the line on failure.** If the main server returns an error, remove the entry from `inflight`, or the next request gets stuck on the old error. The code above is kept short, so it has no error handling.
- **Using it for personal data.** This is only for things that are the same for everyone. Never share one person's bank balance with everybody.

## 7. Where it's used
Live video, cricket scores, a product page during a sale, or any API where many people want the same data at once.

Nginx has `proxy_cache_lock on;` for this. In Go, the `singleflight` package does the same job.

## 8. Numbers in the reel
- The counter on Scout's Instagram Live showed 1M on 23 December 2026 (screen recording).
- Elvish Yadav's August 2023 live crashed after 5.95 lakh viewers (source: [Free Press Journal](https://www.freepressjournal.in/entertainment/elvish-yadavs-instagram-live-becomes-most-viewed-session-in-india-crashes-due-to-massive-traffic)). We did not find a technical reason from Instagram.
