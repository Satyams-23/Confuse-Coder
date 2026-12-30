# Gemini Task mode se animated video
*@confuse__coder.dev · DEV 77 · Reel: Ye video maine edit nahi ki, AI ne ki*

---

## 1. Idea ek line mein
Gemini ka Task mode code chala sakta hai aur MP4 file bana sakta hai. Tum topic aur style batao, wo code likh ke video banata hai.

Reel wali video bhi poori code se bani hai, par uska code Claude ne likha tha, Gemini ne nahi.

## 2. Pehle ye check karo
- Umar 18+ aur personal Google account (office ya school wala nahi)
- Gemini mein History on ho
- Chat ke paas Task ka option dikhe. Mere web account mein 29 December 2026 ko ye nahi dikha, isliye phone app bhi dekho

## 3. Chaar step
1. Gemini kholo aur Chat ko **Task** karo.
2. gemini.google.com par `Settings` > `Task settings` > `Network access for remote computer` ON karo.
3. Neeche wala prompt daalo. Usme do free tools ke naam hain: HyperFrames (animation) aur FFmpeg (frames ko video banana).
4. Topic, rang aur scenes apne hisaab se badlo.

Step 2 zaroori hai kyunki Task ka computer shuru mein internet se juda nahi hota, isliye wo naye tools download nahi kar sakta.

Google ki salah: network access on ho tab password, API key ya private file mat do.

## 4. Prompt

```prompt
Make a real, downloadable MP4: vertical 1080x1920, 30 fps, 12 seconds, no sound.
Topic: why your phone battery drains fast.
Plan 4 scenes of 3 seconds each and show me the plan first, then build it without waiting for me.
Style: warm cream background, one deep green, one orange, very large bold Hinglish words (max 4 per scene), one simple moving object per scene, smooth easing, no flat slideshow.
Build it with HyperFrames (github.com/heygen-com/hyperframes) and FFmpeg.
If you cannot download or run HyperFrames, tell me, and draw the frames with Python and join them with FFmpeg instead.
Before you finish, look at one frame from each scene, fix any cut-off or overlapping text, and then give me the MP4 file.
Do not give me only code.
```

**Sach:** ye prompt maine abhi Gemini mein nahi chalaya, kyunki mere account mein Task nahi aaya. Pehli baar mein result thoda alag ho sakta hai.

## 5. Agar kuch atke
- **Task nahi dikh raha:** app update karo. Feature sabko ek saath nahi mila hai.
- **Network access nahi dikh raha:** Google ye bhi dheere dheere de raha hai. Prompt mein iske liye Python wala doosra raasta likha hai.
- **Sirf code mila, video nahi:** likho "Run the code and give me the MP4 file."
- **Limit aa gayi:** limit har 5 ghante mein refresh hoti hai, jab tak hafte ki limit na aaye.

## 6. Sources
- [Google: Task aur file types](https://support.google.com/gemini/answer/17094507)
- [Google: remote computer aur network access](https://support.google.com/gemini/answer/18789153)
- [HyperFrames](https://github.com/heygen-com/hyperframes)
