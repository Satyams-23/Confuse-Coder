# Authentication aur Authorization: login ke baad ka check
*@confuse__coder.dev · BACKEND S2 EP01 · Reel: Ek login, 6 crore logon ka data*

---

## 1. Idea in one line
Login batata hai **tum kaun ho**. Permission batati hai **tum kya kar sakte ho**. Server ko dono check karne hain.

| | Authentication | Authorization |
|---|---|---|
| Sawaal | Tum kaun ho? | Tumhe ye allowed hai? |
| Hotel mein | reception pe ID | key card, sirf apna room |
| Fail hone pe | `401` | `403` |

## 2. Asli case: USPS, 2018
America ke post office ki website pe koi bhi logged-in user doosre users ki details dekh sakta tha: email, phone number, address. Lagbhag 6 crore (60 million) users ka data is tarah khula tha. ([KrebsOnSecurity, 21 Nov 2018](https://krebsonsecurity.com/2018/11/usps-site-exposed-data-on-60-million-users/))

- Krebs ki chhoti si jaanch mein passwords khule nahi mile.
- USPS ne kaha ki use is flaw ke galat istemal ki koi jaankari nahi hai.
- Researcher ke mutabik usne ek saal se zyada pehle bataya tha. Fix November 2018 mein hua.

## 3. Galti: sirf login check
```js
app.get("/api/admin/users", requireLogin, (req, res) => {
  res.json(users);
});
```
Normal user bhi login hai, isliye use bhi poori list mil jaati hai.

## 4. Button chhupana security nahi hai
```jsx
{user.role === "admin" && <AdminButton />}
```
Ye sirf screen saaf rakhta hai. API ka URL browser ke Network tab ya JavaScript code mein mil sakta hai, aur request bina button ke bhi bheji ja sakti hai. Lift se button hata diya, par seedhiyan khuli hain.

## 5. Fix: server pe do check
```js
function requireLogin(req, res, next) {
  const user = getUserFromSession(req); // tumhara login system
  if (!user) return res.status(401).json({ error: "Login karo" });
  req.user = user;
  next();
}

function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ error: "Permission nahi hai" });
    }
    next();
  };
}

const admin = express.Router();
admin.use(requireLogin, requireRole("admin"));
admin.get("/users", (req, res) => res.json(users));

app.use("/api/admin", admin);
```
Check poore router pe hai, isliye is router mein naya route jodoge toh wo bhi band rahega. `getUserFromSession` ki jagah apna login system lagao.

Express pe demo sessions ke saath chala ke dekha:

| Kaun | Sirf login check | Login + role check |
|---|---|---|
| Bina login | 401 | 401 |
| Normal user | **200, poori list** | **403** |
| Admin | 200 | 200 |

## 6. Role kahan se aaye?
Role hamesha server se lo: database, session ya verified token. `req.body.role`, query ya kisi normal header pe bharosa mat karo, kyunki user use badal sakta hai.

Token mein role rakha hai toh dhyan do: admin hatane ke baad bhi purana token expire hone tak admin reh sakta hai.

## 7. Role ke baad bhi ek sawaal
Do normal users ka role same hai, par Riya ko Aman ka order nahi dikhna chahiye. Isliye data nikalte waqt owner bhi check karo:
```sql
SELECT * FROM orders WHERE id = $1 AND user_id = $2;
```
`user_id` server ke session se aaye, request se nahi.

## 8. Apna app test karo
Sirf apne app pe, test accounts ke saath.

1. Admin account se login karke Network tab mein admin API ka URL dekho.
2. Normal account se login karo.
3. Wahi request normal account ke session ya token se bhejo. Cookie login aur GET route hai toh URL browser mein kholna kaafi hai.
4. `403` aaya toh wo route band hai. Data aaya toh khula hai.
5. Har admin route pe dohrao, POST aur DELETE bhi. Inke liye test data hi use karo.

## 9. AI se audit karao
```text
List every API route in this project in a table: method, path, file and line,
login check (yes/no), role check (yes/no), ownership check (yes/no).
Count only checks that run on the server. Flag routes where any logged-in
user can read or change admin data or another user's data.
Don't change code yet.
```

## 10. Quick checklist
- [ ] Har private route pe login check hai
- [ ] Har admin route pe server-side role check hai
- [ ] Role request body se nahi aata
- [ ] User ka data owner check ke saath nikalta hai
- [ ] Naya route default mein band hai
- [ ] Ek test hai: normal user → admin API → `403`

OWASP Top 10:2025 mein Broken Access Control number 1 pe hai. ([OWASP A01](https://top10.owasp.org/2025/A01_2025-Broken_Access_Control))

---
*Pichla episode: [Logging](https://www.confuse-coder.site/notes/dev/backend-08_logging) · Series: Vibe coder ko kaun batayega*
