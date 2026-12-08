# Messy Take: a Claude Code skill

Give Claude a messy face-cam recording. Get back a finished vertical reel.

Forget a line, say it again, keep the camera running. The skill drops the wrong takes, cuts the long pauses, and adds mixed-font captions that follow your voice.

## What it does

| You record | You get |
|---|---|
| Retakes and false starts | The last good take of every line |
| Long pauses | A tight, slightly faster video |
| Plain face-cam | Captions, sounds and simple scenes |

Three themes: **big-words** (full-screen face, big captions), **proof** (paper desk, quotes, stamps), **explainer** (a small animated road story).

## What you need

- [Claude Code](https://claude.com/claude-code) with an account that can use it
- [Node.js](https://nodejs.org/) 18 or newer
- [Python](https://www.python.org/) 3.9 or newer
- [FFmpeg](https://ffmpeg.org/) 7 or newer, on PATH
- About 4 GB of free disk space. A laptop without a graphics card works, but slowly

## Install

1. Download this repo (**Code → Download ZIP**) and copy the `Project/36_messy_take` folder into your skills folder. Rename it to `messy-take`:
   - Windows: `C:\Users\<you>\.claude\skills\messy-take`
   - Mac / Linux: `~/.claude/skills/messy-take`
2. Open a terminal in that folder and install the parts:

```
pip install faster-whisper numpy opencv-python
cd engine
npm install
cd ..
python tools/check_env.py
```

3. When it says `All good.`, restart Claude Code.

## Use

Open Claude Code in the folder with your video and type:

> Edit this video: my_video.mp4, theme: big-words

Have a script? Add it: "the script is in script.txt". Takes are picked better with it.

Start with a video of about 1 minute. The first run downloads a speech model (about 1.5 GB) and a small browser for rendering.

## Recording tips

- Hold the phone upright, 1080p, 30 fps.
- Made a mistake? Pause for a second, then say the **whole line** again.
- Quiet room, and leave a little space above your head.

## Honest limits

- It sometimes picks the wrong take. In our test on 5 old recordings with a script, 177 of 184 choices were right, and all 7 wrong ones were marked for review. In a free-spoken Hinglish video, 4 of 14 needed a fix. **Watch the video once before you post.**
- Captions use English letters (Hinglish or English), not Hindi script.
- Words behind the head need dark hair and a light, plain wall.
- Explainer has one story world: something travels and gets stuck.

## Privacy and licences

- Cutting, listening and rendering run on your computer. Claude reads the transcript and the sample frames it checks, so those go to Claude.
- Caption fonts are under the SIL Open Font License (files in `fonts/`). The sounds were made for this skill.
- The video engine is [Remotion](https://www.remotion.dev/docs/license). It is free for individuals and companies of up to 3 people. Bigger companies need a paid licence.

Made by [@confuse__coder.dev](https://www.instagram.com/confuse__coder.dev/)
