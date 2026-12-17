# Google AI Studio: 10 apps free mein live karo
*@confuse__coder.dev · DEV 45 · Reel: Google 10 apps free mein live karega*

---

## 1. Idea in one line
Google AI Studio mein app likhkar banao aur bina credit card ke 10 apps tak free link par live rakho.

## 2. Shuru karne se pehle
**Personal Gmail se sign in karo.** In accounts ko free tier nahi milta:

- College ya company ka Google Workspace account (Workspace for Education bhi)
- Account jisme Google Cloud ka paid billing abhi hai ya pehle tha
- Account jisme Google ko abhi enough activity nahi dikhti

Eligible nahi ho toh Google ki support team bhi ise change nahi kar sakti.

## 3. Steps
1. [Google AI Studio](https://aistudio.google.com/apps) kholo aur **Build** par jao.
2. App ko simple words mein likho. Neeche ek prompt diya hai.
3. Preview mein app chala kar check karo. Jo galat lage, likhkar theek karwao.
4. Upar right mein **Publish** dabao.
5. **Get started** dikhe toh dabao, project confirm karo, phir **Continue**.
6. **Continue with free URL** dikhe toh dabao, phir **Publish your app**.
7. Link mil jayega, jaise `your-app-name.ai.studio`. Ise resume aur LinkedIn par daalo.

## 4. Pehla prompt
```text
Ek attendance tracker web app banao.
- Main subject add kar sakun, aur har class ke liye Present ya Absent daba sakun.
- Har subject ka percentage dikhao.
- 75% se kam ho toh red dikhao, aur batao kitni classes aur attend karni hain.
- Data browser mein save rahe, refresh par delete na ho.
- Phone par achha dikhe.
```

## 5. Free tier mein kya milta hai
- 10 live apps (pehle 2 thi)
- Free `.ai.studio` link
- Analytics tab: kitne visits, kahan se aaye, kaunsa device, kitne errors
- Firestore database ko AI Studio ke andar dekhna aur edit karna

## 6. Kya nahi milta
- Apna domain, jaise `yourname.com`
- Phone ya SMS login (Google, email aur guest login chalte hain)
- Firebase Storage aur Secret Manager
- Zyada traffic: har app ka sirf 1 instance chalta hai, aur koi use na kare toh woh so jata hai

10 apps poori ho jayein toh ek ko unpublish karke nayi daal sakte ho.

## 7. Interview ke liye
AI ne code likha hai, par sawaal tumse honge. App live karne se pehle ye teen cheezein samajh lo:

- Data kahan save hota hai
- Percentage ka formula kis function mein hai
- Ek feature khud badal kar dekho, jaise 75 ki jagah 80

## 8. Sources
17 December 2026 ko check kiya. Limits badal sakti hain, isliye publish karne se pehle page dekh lo.

- [Google Developers Blog, 15 December 2026](https://developers.googleblog.com/publish-more-apps-google-ai-studio/)
- [Publish your app, Google AI Studio docs](https://ai.google.dev/gemini-api/docs/aistudio-deploying)
