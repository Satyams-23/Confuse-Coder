---
name: messy-take
description: Turn a messy face-cam recording (retakes, mistakes, long pauses) into a finished vertical 1080x1920 reel with mixed-font captions. Use when the user says "edit this video", gives a raw talking-head recording, or asks to cut retakes and silences. Themes - big-words (default), proof, explainer.
---

# Messy Take

The user gives a raw video. You return a finished reel. Scripts do the exact work, you make the choices.
`SKILL` below is this folder. Make one work folder per video in the user's project, for example `messy-take-work/<name>`. Never change the raw video.

First time only: `python SKILL/tools/check_env.py`. Tell the user what is missing and ask before installing anything.

## Steps

1. **Listen.** `python SKILL/tools/listen.py RAW WORK [--script script.txt] [--lang hi|en]`
   Splits the take at its silences and writes `pieces.json`. Use `--lang hi` for Hindi and Hinglish. Ask for the script if the user has one, but do not wait for it. The first run downloads the speech model (about 1.5 GB); say so first. `--model small` is lighter and less accurate.
2. **Choose.** `python SKILL/tools/choose.py WORK [--script script.txt]` writes `keep.json`: the last good take of every line, plus REVIEW notes.
3. **Check `keep.json` yourself. This step matters most.** Read every piece in `pieces.json` and each REVIEW note.
   - Drop false starts, repeated lines and coughs. Keep the order of the story.
   - Unclear words: `python SKILL/tools/relisten.py WORK START END "hint words"`. Still unclear: ask the user, never guess a number or a name.
   - `text` becomes the captions. Write what was really said, in **English letters** (Hinglish), because the fonts have no Hindi letters.
   - `"from"` / `"to"` (seconds in the raw video) trim a piece. Format: `{"keep": [{"piece": 2, "text": "..."}]}`
4. **Cut.** `python SKILL/tools/cut.py WORK [--pace fast|normal]` writes `preview.mp4`, `words.json`, `cuts.json`. `fast` (default) speeds the voice up 1.12-1.25x; `normal` uses 1.0-1.15x. Tell the user the old and new length, and which choices you were unsure about.
5. **Design.** Write `WORK/visuals.<theme>.json` (format below).
6. **Check frames.** `node SKILL/tools/render.mjs WORK --theme big-words --stills 0 1.5 3 ...` (one per caption). Look at the pictures. Fix text that covers the mouth or eyes, or is hard to read.
7. **Render.** `node SKILL/tools/render.mjs WORK --theme big-words`. It can take minutes, so run it in the background. Give the user the mp4 and ask them to watch it once before posting.

## Captions: `lines`

Every spoken word must appear once, in order, or the render stops and names the word.

```json
{"accent": "#D2FF3A",
 "lines": [
  {"rows": ["but", "payment/big", "failed?/serif.circle"]},
  {"rows": ["MAT_KARO./tall.red"], "rot": -4}
 ],
 "beats": [{"from": "start", "show": "face"}]}
```

- One line = one short phrase (2-5 words), up to 3 rows. A word is `word/font.colour.mark`. `_` joins words that appear together.
- Fonts: `small` (default) `big` `slant` `serif` `script` `fancy` `tall` `puffy`
- Colours: `white` (default) `hot` (accent) `red` `ink` `orange` `sky`
- Marks: `strike` `circle` `under` `select` `tape` `echo` `outline`
- Options: `size` `y` `rot` `align` (`l` `c` `r` per row) `note` (small source line) `all` (show at once) `until` (stay until a spoken phrase)
- Use 2-3 fonts per phrase, one accent colour, and put the loud font only on the key word.
- `"pos": "behind"` puts words behind the head. It needs dark hair and a light, plain wall. Run `python SKILL/tools/head.py WORK START END` first and check the frames. Off unless it looks clean.

`accent` works in big-words. No visuals file at all: simple captions are made automatically.

## Scenes: `beats`

`from` is a spoken phrase (`"start"` for the first beat, `"gaya#2"` for its second time). `tIn` is the transition: `cut smear smearL smearUp zoomThru flip tear rgb leak iris punch slideUp`. `on`, `hit`, `stuck`, `stampAt` and `markAt` are also spoken phrases.

| Theme | `show` | Fields |
|---|---|---|
| all | `face` | |
| all | `cards` | `items: [{text, mark: "yes"/"no", on}]` |
| big-words | `count` | `to, unit, label, source, hit` |
| big-words | `route` | `token, items: [{text, on}], stuck, stuckText` |
| big-words | `rule` | `title, text, mark, markAt, source` |
| big-words | `ledger` | `title, rows: [[left, right]], step` |
| proof | `slip` | `rows: [[left, right]], stamp, stampAt, note` |
| proof | `quote` | `head, text, mark, markAt, source` |
| proof | `route` | `token, items, stuck` |
| proof | `shot` | `source, strips: [{img, size: [w, h], crop: [x, y, w, h], w, hl: [x, y, w, h], on}]`, images in `WORK/shots/` |
| explainer | `traffic`, `journey` | read from `world`, see `examples/visuals.explainer.json` |

Explainer has one story: something travels, gets stuck, and may come back. `traffic`, `sign`, `back` and `late` are optional. Use it only when the topic fits. Otherwise suggest big-words.

Full examples for one video: `examples/`.

## Rules

- Keep the real face, voice and background. No zooming into the face.
- Never invent a number, quote, source or screenshot. A claim needs a source the user gave or you checked, shown on screen. Made-up sample values get the note "Example".
- Use only images the user may use.
- Never say the cut is perfect. Name the choices you were unsure about.
