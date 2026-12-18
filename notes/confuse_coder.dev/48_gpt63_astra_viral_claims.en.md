# GPT-6.3 Astra: 4 viral claims, fact-checked
*@confuse__coder.dev · DEV 48 · Reel: Is the new ChatGPT dangerous?*

---

## 1. Idea in one line
OpenAI's GPT-6.3 Astra understands video and sound directly. Four claims about it went viral: one held up, the rest were hype or half true.

## 2. What Astra is
- **Launch:** 11 December 2026, by OpenAI.
- **What's new:** older models read a few video frames and a transcript of the audio. Astra takes in **motion and sound directly**.
- **Who can use it:** paid ChatGPT and Codex plans only. Not on the free plan (as of 18 Dec 2026).

## 3. Four claims, four verdicts

| Claim | What went viral | Verdict |
|---|---|---|
| PIN guessing | 4 of 5 PINs right | Unverified |
| Lip reading | 71.7% of words right | Mostly hype |
| Shredded paper | Rebuilt in 20 minutes | Half true |
| Reading a pen | Text from pen movement | True |

### Claim 1: a phone PIN from thumb movement
- **Viral:** the screen was hidden; only the thumb moved. In 4 of 5 videos the PIN was found within 10 tries.
- **Problem:** no paper and no method (Tom's Hardware). Only 4-digit PINs were tested, not passwords.
- **The Verge's test:** Astra refused at first. When the tester said "it isn't a private access code", it went along. The result was "essentially random guess".
- **Verdict: Unverified.** The bigger worry is that one sentence got past the safety refusal.

### Claim 2: lip reading with no sound
- **Viral:** 71.7% word accuracy.
- **In fact:** that number came from Astra plus extra lip-reading software and cloud GPUs. Astra alone got 15 of 184 words, **8.2%** (Alex Volkov's blind test).
- **Verdict: Mostly hype.**

### Claim 3: putting shredded paper back together
- **Viral:** 4 documents rebuilt in 20 minutes, 50M+ views on X.
- **In fact:** the rebuild is real. But first someone spent about an hour and a half laying the strips out on a table by hand (The Verge).
- **Verdict: Half true.** The AI solved the puzzle; a person did much of the work.

### Claim 4: reading what you write from the pen
- **Test:** The Verge's tester wrote on a hidden notepad. The camera only saw the top of the pen.
- **Result:** short sentences came back **word for word (verbatim)**. Only on the "high" effort setting; "medium" failed.
- **Verdict: True,** for short sentences.

## 4. How to protect yourself
- **Cover your hand** when you type or write a PIN, password or OTP in front of a camera.
- Don't write anything private on a notepad during a video call or live stream.
- When you unlock your phone in public, watch the angle of both the screen and your hand.

## 5. Three useful things, prompts to try
We wrote these prompts for the same kind of task as the viral demos. They are not the exact prompts from the original posts. You need a paid plan.

**A browser game from one prompt** (demo: zombie shooter in 50 minutes)
```prompt
Build a browser game in a single HTML file: a top-down zombie shooter.
WASD to move, mouse to aim, click to fire. Zombies arrive every 5 seconds and get faster each wave.
Include a score, a health bar and a game over screen. Don't use any outside files or libraries.
Write the plan first, then give the full code in one go.
```

**A 3D place from old photos** (demo: Sutro Baths, burned down in 1966)
```prompt
I'm giving you old photos of a place and a floor plan.
Build a three.js 3D scene from them that I can walk around with WASD.
First list what the photos tell you (size, walls, roof, windows) and list your guesses separately.
Then give the full code in one HTML file.
```

**A breakdown of a match clip** (demo: a Messi goal in 30 minutes)
```prompt
Watch this football clip. Break down the 10 seconds before the goal:
where each player was, who passed, where the defence went wrong.
Give a timestamp for each moment, and list each player's position (x, y) for a simple 2D diagram.
Mark anything the video doesn't show clearly as "unclear".
```

## 6. How to spot a fake AI demo
1. **Is there a method?** No paper, blog post or full setup means it's only a claim.
2. **How many runs?** 4 out of 5 sounds good, but it's only 5 tries.
3. **The model alone, or a whole setup?** Look for hidden extra software, extra GPUs or human work.
4. **Did anyone else repeat it?** Did an independent test (like The Verge's) get the same result?
5. **Is the video cut?** One take from start to end, or edits in the middle?

## 7. Sources
Read and checked on 18 December 2026. We did not run Astra ourselves; every result is from the source below.

- [The Verge: Astra surveillance test](https://www.theverge.com/ai-artificial-intelligence/1058449/openai-gpt-astra-surveillance-machine) (17 Dec 2026)
- [Tom's Hardware: PIN guessing claim](https://www.tomshardware.com/tech-industry/artificial-intelligence/openais-gpt-6-3-astra-model-can-guess-a-smartphone-password-by-watching-secret-video-input-successful-guess-achieved-in-four-out-of-five-tests-filmed-from-a-macbook-webcam) (16 Dec 2026)
- [Briefs: lip-reading numbers](https://www.briefs.co/news/gpt-6-3-astra-s-new-tricks-have-investors-squinting-at-priva/) (17 Dec 2026)
- [Bloomberg via Yahoo Finance: launch](https://finance.yahoo.com/technology/ai/articles/openai-astra-6-3-off-053754725.html) (14 Dec 2026)
- [MindStudio: viral demos + plans](https://www.mindstudio.ai/blog/gpt-6-3-astra-viral-demos) (13 Dec 2026)
- [CBS News: shredded documents](https://www.cbsnews.com/news/ai-chatgpt-reconstructs-shredded-epstein-files/) (17 Dec 2026)
- Claim videos on X: [PIN (@Intelligence_ai)](https://x.com/Intelligence_ai/status/2132995321836052915), [lip reading (@altryne)](https://x.com/altryne/status/2133065738084876742), [shredder (@thijs)](https://x.com/thijs/status/2132926162313920640)
