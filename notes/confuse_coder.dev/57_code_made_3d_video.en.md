# Make a 3D video with code
*@confuse__coder.dev · DEV 57 · Reel: No camera, no editor, just code*

---

## 1. Idea in one line
The AI does not make the video directly. It writes code, and the code draws every frame.

That is how the reel was made: Claude Opus 5.6 wrote the code, and Remotion and Three.js turned it into a video.

## 2. What you need
- **Claude Code:** writes the code. It needs a paid plan or API credit.
- **Remotion:** turns React code into an MP4. Free for individuals and teams of up to 3 people. Bigger companies need a paid license.
- **Three.js:** for the 3D part. Free and open source.

No Claude? The starter code runs without any AI.

## 3. Step 1: name the tools
```prompt
Make an 8 second vertical 3D video with Remotion and Three.js. Every movement must depend only on the current time, so each frame can be rendered separately.
```

## 4. Step 2: start small
Don't ask for the whole film. Ask for one character and one scene.

```prompt
Start with one character and one scene. The character is a small chai glass with eyes, arms and legs, standing on a code editor. Show me still frames before you render the video.
```

## 5. Step 3: one action per word
This is what makes the video feel alive. Write your line, then an action next to each word.

```prompt
Match the action to these words:
"Such a long error": a tall error panel shoots up and lifts the character.
"Don't panic": the character closes its eyes and calms down.
"Read the last line": the character dives to the last line.
```

## 6. One prompt is not enough
We had to fix three mistakes:

1. A line of code was cut off at the edge.
2. The character showed up twice during a jump.
3. A shine hid the dot in 36.75.

So check still frames first, then render the full video.

```prompt
Render 12 still frames across the video. Check each one for cut-off text, overlapping objects and anything unreadable. Fix those before the final render.
```

## 7. Starter code
[Code Made Video](https://www.confuse-coder.site/projects/38_code_made_video): the glass from the reel with its full code. Change one line and the colour changes.

## 8. What was AI in the reel
The voice in the middle was an AI voice. The start and the end are my real voice.

## 9. Source
- [Claude Opus 5.6 launch (Anthropic)](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Remotion](https://www.remotion.dev) ([license](https://www.remotion.dev/docs/license/faq)) · [Three.js](https://threejs.org)
