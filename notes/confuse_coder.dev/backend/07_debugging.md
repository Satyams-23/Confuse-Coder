# Debugging: error padho, phir peeche jaao
*@confuse__coder.dev · BACKEND S1 EP07 · Reel: Error ko AI mein paste mat karo*

---

## 1. Idea in one line
Error ka jawab error mein hi likha hota hai: **teen cheezein padho (type, kya hua, kahan), phir crash wali line se peeche jaake woh jagah dhoondo jahan data kharaab hua.**

## 2. Problem: paste loop
Pura laal error copy, AI mein paste. AI ne fix diya, error gaya, par orders bhi gaye (page khaali). Phir paste, naya fix, naya error. Ek ghanta gaya.

Ye bike ki laal light pe tape chipkane jaisa hai. Light band, kharaabi wahin.

Stack Overflow Developer Survey 2025 mein **66%** developers ne "AI solutions that are almost right, but not quite" ko apni frustration bataya, aur **45%** ne kaha AI ka code debug karna zyada time leta hai. (source: [Stack Overflow 2025 survey, AI section](https://survey.stackoverflow.co/2025/ai), checked Dec 2026)

## 3. Error ke 3 hisse
```text
TypeError: Cannot read properties of undefined (reading 'map')
    at getOrders (src/orders.js:42:22)
    at Layer.handle (node_modules/express/lib/router/layer.js:95:5)
    at next (node_modules/express/lib/router/route.js:149:13)
```
| Hissa | Yahan | Matlab |
|---|---|---|
| **Type** | `TypeError` | galat type ki value pe kaam hua |
| **Kya hua** | `reading 'map'` of `undefined` | kisi undefined cheez pe `.map` chala |
| **Kahan** | `src/orders.js:42:22` | file : line : column |

Stack trace mein **sabse upar wali call sabse nayi** hoti hai. `node_modules` wali lines chhodo, pehli line jo **tumhari file** ki ho, wahi dekho.

## 4. Twist: crash line ≠ bug line
```js
async function getOrders() {
  const res = await fetch(API_URL);   // 29
  const data = res.json();            // 30  ← yahan data kharaab hua
  // ...
  return data.orders.map(o => o.id);  // 42  ← yahan sirf crash hua
}
```
Line 42 pe `data.orders` undefined hai, par woh wahan bana nahi. Oil ki light dashboard pe jalti hai, leak engine mein hota hai. Line 42 pe `if (!data.orders) return []` lagaoge toh crash chhup jaayega, page phir bhi khaali.

## 5. Asli fix: peeche jaao, ek-ek step
Har step pe value print karo (ya debugger breakpoint lagao):
```js
console.log(res);   // Response { status: 200 }   ✓ theek
console.log(data);  // Promise { <pending> }       ✗ yahi kharaab part
```
Ab docs kholo. MDN: `Response.json()` ka return value *"A Promise that resolves to a JavaScript object"* hai. (source: [MDN Response.json()](https://developer.mozilla.org/en-US/docs/Web/API/Response/json))

Fix, line 30 pe ek `await`:
```js
const data = await res.json();
```
Node 22 pe test kiya: bina `await` → `Promise { <pending> }` aur upar wala TypeError; `await` ke saath orders wapas.

## 6. Production mein aise hi hota hai
1. **Reproduce:** pehle bug dobara karke dikhao (same input, same steps).
2. **Root cause:** jahan data kharaab hua wahan fix karo, crash line pe patch nahi.
3. **Test:** us bug ka ek test likho (regression test) taaki woh kabhi wapas na aaye.

## 7. AI se kaise poochho
Blind paste ki jagah ye do:
```text
Type:     TypeError
What:     reading 'map' of undefined
Where:    src/orders.js:42
Bad line: 30  const data = res.json()
Expected: 12 orders, got an empty page
Versions: Node 22, Express 5
```
AI ko andaza mat lagane do. Clue doge toh sahi jawab dega.

## 8. Common errors, ek line mein
| Error | Aksar matlab |
|---|---|
| `Cannot read properties of undefined (reading 'x')` | jis cheez pe `.x` lagaya woh bani hi nahi (missing `await`, galat key, API ne kuch aur bheja) |
| `x is not a function` | value function nahi hai (galat import, naam mein typo, ya object ko function samajh ke `()` laga diya) |
| `ECONNREFUSED` | server/DB chal hi nahi raha ya galat port |
| CORS error | browser ne doosre origin ka response roka; server pe allowed origin set karo |
| `401` / `403` / `404` / `500` | login nahi / permission nahi / galat URL / server ka bug (EP04) |
| `UnhandledPromiseRejection` | kisi promise ka error kisi ne pakda nahi (EP05) |

## 9. Quick checklist
- [ ] Error ki teen cheezein padhi: type, kya hua, kahan
- [ ] `node_modules` chhodke apni file ki pehli line dhoondi
- [ ] Crash line se peeche gaye, har step pe value dekhi
- [ ] Jis function pe shak hai, uske docs padhe (return value!)
- [ ] Root cause pe fix kiya, crash line pe patch nahi
- [ ] Us bug ka test likha

---
*Pichla episode: [Input validation](https://www.confuse-coder.site/notes/dev/backend-06_input_validation) · Series: Vibe coder ko kaun batayega*
