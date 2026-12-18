# Google AI Studio: put 10 apps live for free
*@confuse__coder.dev · DEV 45 · Reel: Google will host 10 apps for free*

---

## 1. Idea in one line
Describe an app in Google AI Studio, build it, and keep up to 10 apps live on a free link, with no credit card.

## 2. Before you start
**Sign in with a personal Gmail account.** These accounts don't get the free tier:

- A college or company Google Workspace account (including Workspace for Education)
- An account that has, or once had, paid Google Cloud billing
- An account where Google doesn't see enough activity yet

If you aren't eligible, even Google's support team can't change it.

## 3. Steps
1. Open [Google AI Studio](https://aistudio.google.com/apps) and go to **Build**.
2. Describe the app in simple words. There's a prompt below.
3. Run the app in the preview and check it. If something is wrong, describe the fix.
4. Press **Publish** at the top right.
5. If you see **Get started**, press it, confirm the project, then **Continue**.
6. If you see **Continue with free URL**, press it, then **Publish your app**.
7. You get a link like `your-app-name.ai.studio`. Put it on your resume and LinkedIn.

## 4. A first prompt
```text
Build an attendance tracker web app.
- I can add subjects and mark Present or Absent for every class.
- Show the percentage for each subject.
- Show it in red when it's below 75%, and say how many more classes I need to attend.
- Save the data in the browser so it isn't lost on refresh.
- Make it look good on a phone.
```

## 5. What the free tier gives you
- 10 live apps (it used to be 2)
- A free `.ai.studio` link
- An Analytics tab: visits, where they came from, which device, how many errors
- Viewing and editing the Firestore database inside AI Studio

## 6. What it doesn't give you
- Your own domain, like `yourname.com`
- Phone or SMS login (Google, email and guest login work)
- Firebase Storage and Secret Manager
- Heavy traffic: each app runs only 1 instance, and it goes to sleep when nobody uses it

Once you have 10 apps, unpublish one to add a new one.

## 7. For interviews
AI wrote the code, but the questions will be for you. Before you put the app live, understand these three things:

- Where the data is saved
- Which function has the percentage formula
- Change one feature yourself, for example 80 instead of 75

## 8. Sources
Checked on 17 December 2026. Limits can change, so check the page before you publish.

- [Google Developers Blog, 15 December 2026](https://developers.googleblog.com/publish-more-apps-google-ai-studio/)
- [Publish your app, Google AI Studio docs](https://ai.google.dev/gemini-api/docs/aistudio-deploying)
