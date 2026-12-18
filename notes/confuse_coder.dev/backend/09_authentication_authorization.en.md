# Authentication and Authorization: the check after login
*@confuse__coder.dev · BACKEND S2 EP01 · Reel: One login, 60 million people's data*

---

## 1. Idea in one line
Login tells the server **who you are**. Permission tells it **what you are allowed to do**. The server has to check both.

| | Authentication | Authorization |
|---|---|---|
| Question | Who are you? | Are you allowed to do this? |
| In a hotel | ID at reception | a key card for your own room only |
| On failure | `401` | `403` |

## 2. A real case: USPS, 2018
On the US post office website, any logged-in user could see other users' details: email, phone number, address. About 60 million users' data was exposed this way. ([KrebsOnSecurity, 21 Nov 2018](https://krebsonsecurity.com/2018/11/usps-site-exposed-data-on-60-million-users/))

- Krebs's quick check found no passwords exposed.
- USPS said it had no information that the flaw was misused.
- The researcher said they had reported it over a year earlier. It was fixed in November 2018.

## 3. The mistake: checking only the login
```js
app.get("/api/admin/users", requireLogin, (req, res) => {
  res.json(users);
});
```
A normal user is logged in too, so they also get the full list.

## 4. Hiding a button isn't security
```jsx
{user.role === "admin" && <AdminButton />}
```
This only keeps the screen tidy. The API URL can be found in the browser's Network tab or in the JavaScript, and the request can be sent without the button. You removed the lift button, but the stairs are open.

## 5. The fix: two checks on the server
```js
function requireLogin(req, res, next) {
  const user = getUserFromSession(req); // your login system
  if (!user) return res.status(401).json({ error: "Please log in" });
  req.user = user;
  next();
}

function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ error: "You don't have permission" });
    }
    next();
  };
}

const admin = express.Router();
admin.use(requireLogin, requireRole("admin"));
admin.get("/users", (req, res) => res.json(users));

app.use("/api/admin", admin);
```
The check is on the whole router, so any new route you add to it is locked too. Replace `getUserFromSession` with your own login system.

Tested on Express with demo sessions:

| Who | Login check only | Login + role check |
|---|---|---|
| Not logged in | 401 | 401 |
| Normal user | **200, the full list** | **403** |
| Admin | 200 | 200 |

## 6. Where should the role come from?
Always take the role from the server: the database, the session or a verified token. Never trust `req.body.role`, the query string or an ordinary header, because the user can change them.

If the role is inside a token, watch out: after you remove someone's admin role, their old token can keep them admin until it expires.

## 7. One more question after the role
Two normal users have the same role, but Riya must not see Aman's order. So check the owner when you fetch the data:
```sql
SELECT * FROM orders WHERE id = $1 AND user_id = $2;
```
`user_id` must come from the server's session, not from the request.

## 8. Test your own app
Only on your own app, with test accounts.

1. Log in with the admin account and find the admin API URL in the Network tab.
2. Log in with a normal account.
3. Send the same request with the normal account's session or token. With cookie login and a GET route, opening the URL in the browser is enough.
4. If you get `403`, the route is locked. If you get data, it's open.
5. Repeat for every admin route, POST and DELETE too. Use only test data for those.

## 9. Get AI to audit it
```text
List every API route in this project in a table: method, path, file and line,
login check (yes/no), role check (yes/no), ownership check (yes/no).
Count only checks that run on the server. Flag routes where any logged-in
user can read or change admin data or another user's data.
Don't change code yet.
```

## 10. Quick checklist
- [ ] Every private route has a login check
- [ ] Every admin route has a server-side role check
- [ ] The role never comes from the request body
- [ ] User data is fetched with an owner check
- [ ] A new route is locked by default
- [ ] There's a test: normal user → admin API → `403`

Broken Access Control is number 1 in the OWASP Top 10:2025. ([OWASP A01](https://top10.owasp.org/2025/A01_2025-Broken_Access_Control))

---
*Previous episode: [Logging](https://www.confuse-coder.site/notes/dev/backend-08_logging) · Series: Vibe coder ko kaun batayega*
