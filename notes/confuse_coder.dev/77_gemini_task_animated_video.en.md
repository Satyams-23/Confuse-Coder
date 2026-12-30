# Animated video with Gemini Task mode
*@confuse__coder.dev · DEV 77 · Reel: I did not edit this video, AI did*

---

## 1. The idea in one line
Gemini's Task mode can run code and create an MP4 file. You give the topic and style, and it writes code that makes the video.

The video in the reel is also made fully with code, but that code was written by Claude, not Gemini.

## 2. Check this first
- You are 18 or older and use a personal Google account (not work or school)
- History is on in Gemini
- You can see Task next to Chat. My web account did not show it on 29 December 2026, so check the phone app too

## 3. Four steps
1. Open Gemini and switch Chat to **Task**.
2. On gemini.google.com, open `Settings` > `Task settings` and turn on `Network access for remote computer`.
3. Paste the prompt below. It names two free tools: HyperFrames (animation) and FFmpeg (turns frames into a video).
4. Change the topic, colours and scenes to your own.

Step 2 matters because the Task computer starts without internet, so it cannot download new tools.

Google's advice: do not share passwords, API keys or private files while network access is on.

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

**Honest note:** I have not run this prompt in Gemini yet, because Task has not reached my account. Your first result may differ.

## 5. If something gets stuck
- **No Task option:** update the app. Not everyone has the feature yet.
- **No network access option:** Google is rolling this out slowly too. The prompt includes a second route with Python.
- **You got only code, no video:** write "Run the code and give me the MP4 file."
- **You hit the limit:** it refreshes every 5 hours until you reach the weekly limit.

## 6. Sources
- [Google: tasks and file types](https://support.google.com/gemini/answer/17094507)
- [Google: remote computer and network access](https://support.google.com/gemini/answer/18789153)
- [HyperFrames](https://github.com/heygen-com/hyperframes)
