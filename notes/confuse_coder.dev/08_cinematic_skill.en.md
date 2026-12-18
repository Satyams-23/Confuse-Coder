# Cinematic Skill: documentary-style videos from code
*@confuse__coder.dev · DEV 08 · Reel: This documentary is code*

---

## 1. The idea in one line
**Cinematic Skill** is an open-source *agent skill* (MIT). Give the agent a topic and it makes a narrated documentary. No frame comes from AI video generation: **every frame is drawn with Python + Skia**, and the camera moves on the voice's timing.

Repo: `github.com/Moh4696/cinematic-skill`
Works with: Claude Code, Codex, Cursor, Gemini CLI, OpenCode.

---

## 2. Setup

**What you need**
- **Node 22.20+** (for the npx install)
- **Python** + `pip install -r requirements.txt` (skia-python, numpy, pillow; scipy optional)
- **ffmpeg** on PATH
- The skill's `check_setup.py` tells you what's missing.

**Install (one command)**
```bash
npx skills add Moh4696/cinematic-skill
```
Then open a **new session** of your agent.

Other ways (from the README):
- Claude Code plugin: `/plugin marketplace add Moh4696/cinematic-skill` → `/plugin install cinematic-skill@cinematic-skill`
- Gemini CLI: `gemini extensions install https://github.com/Moh4696/cinematic-skill`

**Your first film**
Tell the agent: *"a 90 second documentary about the Mughal Empire"*.
The agent stops at 3 points to ask you: the **beat table** (script), the **look**, and a **30-second draft**.

---

## 3. What happens inside (the reel's 5 rooms)
1. **Research:** reads up on the topic, checks facts, writes a scene-by-scene script + a chronology check. *Your approval.*
2. **Voice:** first a free robot voice (macOS `say` / `espeak-ng`) sets only the **timing**.
3. **Photos:** only free-license images from Wikimedia Commons. Non-free files are rejected. `credits.md` is made automatically.
4. **Scene:** one small Python file. `doc.W(line, "word")` = "this thing appears on this word of this line". Camera keys go here too.
5. **Finish:** self-check with stills + a contact strip, sound effects, captions (+ SRT), render.

---

## 4. Why it's interesting (the dev angle)
- **Generated video vs drawn video:** AI video can differ on every run. A frame made by code is **deterministic**: same input → same frame.
- **Editing like debugging:** spot a mistake → change one line → re-render. The film is now a *codebase* too (git, diff, review all work).
- **Voice = clock:** everything is timed to the words of the narration. I build my own reels on the same idea (Remotion + word timestamps).

---

## 5. The catch
The robot voice is only for timing. **You'll have to record the final voice yourself** (or use some TTS). Record in sections and the skill splits them into timed lines.

On Windows: there's no `say`, so you'll need to install **espeak-ng** for the scratch voice.

---

## 6. Try it
Make a 30-second film about the history of your college / city. Check the facts yourself once before approving the script. The agent can make mistakes too.
