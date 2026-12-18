# Debugging: read the error, then walk back
*@confuse__coder.dev · BACKEND S1 EP07 · Reel: Don't paste the error into AI*

---

## 1. Idea in one line
The answer to an error is written in the error itself: **read three things (type, what happened, where), then walk back from the crash line to the place where the data went bad.**

## 2. Problem: the paste loop
Copy the whole red error, paste it into AI. AI gives a fix, the error is gone, but so are the orders (empty page). Paste again, new fix, new error. An hour gone.

It's like putting tape over the red warning light on your bike. The light is off; the fault is still there.

In the Stack Overflow Developer Survey 2025, **66%** of developers named "AI solutions that are almost right, but not quite" as a frustration, and **45%** said debugging AI-generated code takes more time. (source: [Stack Overflow 2025 survey, AI section](https://survey.stackoverflow.co/2025/ai), checked Dec 2026)

## 3. The 3 parts of an error
```text
TypeError: Cannot read properties of undefined (reading 'map')
    at getOrders (src/orders.js:42:22)
    at Layer.handle (node_modules/express/lib/router/layer.js:95:5)
    at next (node_modules/express/lib/router/route.js:149:13)
```
| Part | Here | Meaning |
|---|---|---|
| **Type** | `TypeError` | something was done on a value of the wrong type |
| **What happened** | `reading 'map'` of `undefined` | `.map` ran on something undefined |
| **Where** | `src/orders.js:42:22` | file : line : column |

In a stack trace, **the top call is the newest**. Skip the `node_modules` lines and look at the first line from **your own file**.

## 4. Twist: crash line ≠ bug line
```js
async function getOrders() {
  const res = await fetch(API_URL);   // 29
  const data = res.json();            // 30  ← the data went bad here
  // ...
  return data.orders.map(o => o.id);  // 42  ← it only crashed here
}
```
At line 42 `data.orders` is undefined, but that's not where it was made. The oil light is on the dashboard; the leak is in the engine. Add `if (!data.orders) return []` at line 42 and the crash is hidden, but the page is still empty.

## 5. The real fix: walk back, one step at a time
Print the value at each step (or set a debugger breakpoint):
```js
console.log(res);   // Response { status: 200 }   ✓ fine
console.log(data);  // Promise { <pending> }       ✗ this is the bad part
```
Now open the docs. MDN says the return value of `Response.json()` is *"A Promise that resolves to a JavaScript object"*. (source: [MDN Response.json()](https://developer.mozilla.org/en-US/docs/Web/API/Response/json))

The fix is one `await` on line 30:
```js
const data = await res.json();
```
Tested on Node 22: without `await` → `Promise { <pending> }` and the TypeError above; with `await` the orders come back.

## 6. This is how production works
1. **Reproduce:** first make the bug happen again (same input, same steps).
2. **Root cause:** fix it where the data went bad, not with a patch on the crash line.
3. **Test:** write a test for that bug (a regression test) so it never comes back.

## 7. How to ask AI
Instead of a blind paste, give it this:
```text
Type:     TypeError
What:     reading 'map' of undefined
Where:    src/orders.js:42
Bad line: 30  const data = res.json()
Expected: 12 orders, got an empty page
Versions: Node 22, Express 5
```
Don't let AI guess. Give it the clues and it will give the right answer.

## 8. Common errors in one line
| Error | Usually means |
|---|---|
| `Cannot read properties of undefined (reading 'x')` | the thing you called `.x` on was never created (missing `await`, wrong key, the API sent something else) |
| `x is not a function` | the value isn't a function (wrong import, a typo in the name, or calling `()` on an object) |
| `ECONNREFUSED` | the server/DB isn't running, or the port is wrong |
| CORS error | the browser blocked a response from another origin; set the allowed origin on the server |
| `401` / `403` / `404` / `500` | not logged in / no permission / wrong URL / a server bug (EP04) |
| `UnhandledPromiseRejection` | nobody caught a promise's error (EP05) |

## 9. Quick checklist
- [ ] Read the error's three parts: type, what happened, where
- [ ] Skipped `node_modules` and found the first line from your own file
- [ ] Walked back from the crash line, checking the value at each step
- [ ] Read the docs of the function you suspect (the return value!)
- [ ] Fixed the root cause, not the crash line
- [ ] Wrote a test for that bug

---
*Previous episode: [Input validation](https://www.confuse-coder.site/notes/dev/backend-06_input_validation) · Series: Vibe coder ko kaun batayega*
