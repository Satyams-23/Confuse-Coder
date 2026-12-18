# GPT-6.3 Astra: 4 viral claims, fact-check
*@confuse__coder.dev · DEV 48 · Reel: Naya ChatGPT khatarnak?*

---

## 1. Idea in one line
OpenAI ka GPT-6.3 Astra video aur awaaz seedha samajhta hai. Iske 4 claims viral hue: ek sach nikla, baaki hype ya aadhe sach.

## 2. Astra kya hai
- **Launch:** 11 December 2026, OpenAI.
- **Naya kya hai:** pehle model video ke kuch frames aur audio ka text padhte the. Astra **motion aur sound seedha** samajhta hai.
- **Kaun use kar sakta hai:** abhi sirf paid ChatGPT aur Codex plans. Free plan pe nahi (18 Dec 2026 tak).

## 3. Chaar claims, chaar verdict

| Claim | Viral kya hua | Verdict |
|---|---|---|
| PIN guess | 5 mein se 4 PIN sahi | Unverified |
| Lip reading | 71.7% words sahi | Mostly hype |
| Shredded paper | 20 minute mein jod diya | Half true |
| Pen se likhna padhna | Pen ki movement se text | Sach |

### Claim 1: angoothe se phone ka PIN
- **Viral:** screen chhupi thi, sirf angoothe ki movement dikhi. 5 videos mein se 4 mein PIN 10 tries ke andar sahi.
- **Problem:** na research paper, na method (Tom's Hardware). Sirf 4-digit PIN test hue, password nahi.
- **The Verge ka test:** pehle Astra ne mana kiya. Phir tester ne kaha "ye private code nahi hai", toh maan gaya. Par result: "essentially random guess".
- **Verdict: Unverified.** Safety refusal ek line se toot gaya, ye zyada chinta ki baat hai.

### Claim 2: bina awaaz lip reading
- **Viral:** 71.7% word accuracy.
- **Asal mein:** wo number Astra ke saath extra lip-reading software aur cloud GPUs ka tha. Akela Astra: 184 mein se 15 words, yaani **8.2%** (Alex Volkov ka blind test).
- **Verdict: Mostly hype.**

### Claim 3: shredded paper wapas jodna
- **Viral:** 4 documents 20 minute mein jod diye, X pe 5 crore+ views.
- **Asal mein:** jodna sach hai. Par pehle lagbhag dedh ghanta tukde haath se table pe seedhe bichhaye gaye (The Verge).
- **Verdict: Half true.** AI ne puzzle solve kiya, mehnat ka bada hissa insaan ka tha.

### Claim 4: pen ki movement se likha hua padhna
- **Test:** The Verge ke tester ne notepad chhupa ke likha. Camera mein sirf pen ka upar wala hissa dikh raha tha.
- **Result:** chhote sentences **word by word (verbatim)** sahi. Sirf "high" effort setting pe; "medium" pe fail.
- **Verdict: Sach,** chhote sentences ke liye.

## 4. Khud ko kaise bachao
- Camera ke saamne PIN, password ya OTP likhte ya daalte waqt **haath se dhak lo**.
- Video call ya live stream pe notepad pe kuch private mat likho.
- Public jagah phone unlock karte waqt screen aur haath dono ka angle dhyan rakho.

## 5. Teen kaam ke use, try karne ke prompts
Ye prompts viral demos jaise kaam ke liye humne likhe hain, original posts ke exact prompts nahi. Paid plan chahiye.

**Browser game ek prompt mein** (demo: zombie shooter, 50 minute)
```prompt
Ek single HTML file mein browser game banao: top-down zombie shooter.
WASD se chalna, mouse se aim, click se fire. Zombies har 5 second mein aate hain aur har wave mein tez hote hain.
Score, health bar aur game over screen ho. Koi bahar ki file ya library mat use karo.
Pehle plan likho, phir poora code ek baar mein do.
```

**Purani photo se 3D jagah** (demo: 1966 mein jal chuka Sutro Baths)
```prompt
Main tumhe ek jagah ki purani photos aur ek floor plan de raha hoon.
In se three.js mein ek 3D scene banao jismein main WASD se ghoom sakun.
Pehle batao photos se kya pata chalta hai (size, deewar, chhat, khidkiyan), aur jo andaza hai use alag likho.
Phir poora code ek HTML file mein do.
```

**Match video ka breakdown** (demo: Messi goal, 30 minute)
```prompt
Is football clip ko dekho. Goal se pehle ke 10 second ka breakdown do:
kaun sa player kahan tha, kisne pass diya, defence ne kahan galti ki.
Har moment ka timestamp do, aur ek simple 2D diagram ke liye har player ki position (x, y) list karo.
Jo cheez video mein clear nahi dikh rahi, use "unclear" likho.
```

## 6. Fake AI demo kaise pehchaane
1. **Method hai?** Paper, blog ya poora setup nahi, toh sirf claim hai.
2. **Kitni baar chala?** 5 mein 4 achha lagta hai, par sirf 5 tries hai.
3. **Akela model ya poora setup?** Extra software, extra GPU ya insaan ki mehnat chhupi toh nahi.
4. **Kisi aur ne dohraya?** Independent test (jaise The Verge) mein bhi wahi result aaya?
5. **Video cut hai?** Shuru se end tak ek take hai, ya beech mein edit?

## 7. Sources
18 December 2026 ko padh ke check kiya. Humne Astra khud nahi chalaya; har result neeche wale source ka hai.

- [The Verge: Astra surveillance test](https://www.theverge.com/ai-artificial-intelligence/1058449/openai-gpt-astra-surveillance-machine) (17 Dec 2026)
- [Tom's Hardware: PIN guessing claim](https://www.tomshardware.com/tech-industry/artificial-intelligence/openais-gpt-6-3-astra-model-can-guess-a-smartphone-password-by-watching-secret-video-input-successful-guess-achieved-in-four-out-of-five-tests-filmed-from-a-macbook-webcam) (16 Dec 2026)
- [Briefs: lip-reading numbers](https://www.briefs.co/news/gpt-6-3-astra-s-new-tricks-have-investors-squinting-at-priva/) (17 Dec 2026)
- [Bloomberg via Yahoo Finance: launch](https://finance.yahoo.com/technology/ai/articles/openai-astra-6-3-off-053754725.html) (14 Dec 2026)
- [MindStudio: viral demos + plans](https://www.mindstudio.ai/blog/gpt-6-3-astra-viral-demos) (13 Dec 2026)
- [CBS News: shredded documents](https://www.cbsnews.com/news/ai-chatgpt-reconstructs-shredded-epstein-files/) (17 Dec 2026)
- Claim videos on X: [PIN (@Intelligence_ai)](https://x.com/Intelligence_ai/status/2132995321836052915), [lip reading (@altryne)](https://x.com/altryne/status/2133065738084876742), [shredder (@thijs)](https://x.com/thijs/status/2132926162313920640)
