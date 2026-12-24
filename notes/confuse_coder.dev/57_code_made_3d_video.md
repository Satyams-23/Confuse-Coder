# Code se 3D video banao
*@confuse__coder.dev · DEV 57 · Reel: Na camera, na editor, just ek code*

---

## 1. Idea in one line
AI seedha video nahi banata. Woh code likhta hai, aur code har frame draw karta hai.

Reel mein yahi kiya: Claude Opus 5.6 ne code likha, Remotion aur Three.js ne usse video banayi.

## 2. Kya chahiye
- **Claude Code:** code likhne ke liye. Paid plan ya API credit lagta hai.
- **Remotion:** React code ko MP4 banata hai. Akele ya 3 logon tak ki team ke liye free hai. Usse badi company ko paid license chahiye.
- **Three.js:** 3D ke liye. Free aur open source.

Claude nahi hai? Starter code bina AI ke bhi chalta hai.

## 3. Step 1: tools bata do
```prompt
Make an 8 second vertical 3D video with Remotion and Three.js. Every movement must depend only on the current time, so each frame can be rendered separately.
```

## 4. Step 2: chhota shuru karo
Poori film mat maango. Ek character, ek scene.

```prompt
Start with one character and one scene. The character is a small chai glass with eyes, arms and legs, standing on a code editor. Show me still frames before you render the video.
```

## 5. Step 3: har word pe ek action
Yahi cheez video ko zinda banati hai. Apni line likho, aur har word ke saamne action.

```prompt
Match the action to these words:
"Itna lamba error": a tall error panel shoots up and lifts the character.
"Ghabrao mat": the character closes its eyes and calms down.
"Last line padho": the character dives to the last line.
```

## 6. Ek prompt mein nahi banta
Humein teen mistakes fix karni padi:

1. Code ki line kinare se kat gayi thi.
2. Jump pe character do baar dikh raha tha.
3. Chamak ki wajah se 36.75 ka dot chhup gaya tha.

Isliye pehle still frames dekho, phir poori video render karo.

```prompt
Render 12 still frames across the video. Check each one for cut-off text, overlapping objects and anything unreadable. Fix those before the final render.
```

## 7. Starter code
[Code Made Video](https://www.confuse-coder.site/projects/38_code_made_video): reel wala glass, poore code ke saath. Ek line badlo aur colour badal jaata hai.

## 8. Reel mein AI kya tha
Beech wali awaaz AI voice thi. Shuru aur end mein meri asli awaaz hai.

## 9. Source
- [Claude Opus 5.6 launch (Anthropic)](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Remotion](https://www.remotion.dev) ([license](https://www.remotion.dev/docs/license/faq)) · [Three.js](https://threejs.org)
