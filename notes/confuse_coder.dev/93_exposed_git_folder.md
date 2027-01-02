# Exposed .git Folder: Website Security Checklist
*@confuse__coder.dev · DEV 93 · Reel: Ek khula folder, aur 75,000 videos delete*

---

## 1. Idea in one line
Server par `.git` folder khula reh gaya, toh koi bhi tumhara poora code aur purani history utha sakta hai.

Yeh checklist sirf **apni** website par chalao, ya jiski likhit permission ho.

## 2. Check karo (1 minute)
Browser mein apni site ke aage likho:

```text
https://tumhari-site.com/.git/config
```

Ya terminal mein:

```bash
curl -i https://tumhari-site.com/.git/config
```

- `[core]` jaisa text dikha: **folder khula hai**, abhi fix karo.
- `403` ya `404` aaya: yeh file band hai.
- Apne saare domain aur subdomain check karo, staging bhi.

## 3. Web access block karo
Nginx, `server` block ke andar:

```nginx
location ~ /\.git {
    return 404;
}
```

Apache, config ya `.htaccess` mein:

```apache
RedirectMatch 404 /\.git
```

Reload karke section 2 wala check dobara chalao.

## 4. `.git` server par bhejo hi mat
- Server par sirf build files deploy karo, poora project folder nahi.
- `git clone` seedha web root mein mat karo.
- Docker use karte ho toh `.dockerignore` mein `.git` aur `.env` daalo.

## 5. Khula mila tha? Passwords badlo
Latest code se password hata dena kaafi nahi: purane commit mein woh pada rehta hai.

Apni history mein dhundo:

```bash
git log -p -S "password" --oneline
```

Jo bhi kabhi commit hua, sab rotate karo:

- Database password
- API keys aur payment secret
- Master key, JWT secret, SSH keys

Server logs mein bhi dekho ki `/.git/` par requests aayi thi ya nahi.

## 6. Baaki checklist
- `/.env`, backup `.zip` aur `.sql` files bhi browser se check karo.
- Secrets environment variables ya secret manager mein rakho.
- `.gitignore` mein `.env` pehle din se daalo.
- SQL query mein user input jodo mat, parameterized query use karo.
- Directory listing band rakho.
- Database ko public internet par open mat rakho.

## 7. Yeh kahani kahan se hai
Hacker Martha Root ne 40C3 (Dec 2026) ke talk mein bataya ki ek site ka `.git` folder khula tha. Videos delete hone ka number unka apna claim hai.

Talk: [Martha Root, 40C3](https://media.ccc.de/v/40c3-4034-ooops-they-did-it-again) (media.ccc.de, CC BY 4.0)
