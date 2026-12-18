# Claude motion graphics to MP4, for ₹0
*@confuse__coder.dev · DEV 09 · Reel: Motion graphics from Claude, for ₹0*

---

## 1. Prompt template (copy it, fill in the brackets)

```
Make a single-file HTML motion graphic, 1080x1920 (vertical), exactly [8] seconds long.

What it's for: [launch video for my chai delivery app "Tapri"]
Story in shape states: one shape morphs [dot -> pill -> cup -> card] using CSS keyframes.
Text: headline "[Chai in 10 minutes.]" drops in word by word. A counter counts up to [1,25,000] inside the card.
End with a button: "[Order on Tapri]".

Style rules:
- Dark background [#120a07], ONE accent colour [#ff5a36], one warm colour [#d98a3d]. Nothing else.
- One bold font (system-ui is fine). Big text, readable on a phone.
- Springy easing (overshoot) on things that appear. No random wobble.
- Everything happens inside the [8] seconds, then holds. The last frame should look close to the first so it can loop.
- No external files, no libraries, no images. Pure HTML + CSS + a little JS.
```

Tips:
- If the result is bad, don't rewrite the whole prompt. Say: "make the card 20% bigger", "start the counter 1 second later".
- One accent colour + shape states = 80% of the professional look.
- Keep the duration fixed, otherwise you won't know how many seconds to record when making the MP4.

## 2. Get the HTML from Claude
Claude free plan → paste the prompt → the artifact preview runs → Copy (or Download) → save it as `launch.html`.

## 3. HTML → MP4 (project 09_html_to_mp4)
```
npm install
node test.js                 # FAILS at first
# write renderFrames() in starter.js (~12 lines)
node test.js                 # TESTS PASSED
node render.js launch.html launch.mp4 --seconds 8
```
Needs: Node 18+ and Chrome (if you don't have it, `npx playwright install chromium`). ffmpeg comes with the project.

## 4. The idea: stop time
- A video = photos. 8 s × 30 fps = **240 photos**.
- Screen recording runs in real time. The laptop gets busy → a photo is missed → a dropped frame.
- We stop the browser's clock (Playwright `page.clock`: setTimeout, setInterval, requestAnimationFrame, Date, performance.now are all faked).
- We also pause CSS animations and set `currentTime = t`.
- The loop: move the clock to t → hold the CSS at t → screenshot → hand it to ffmpeg. t = i × 1000/30 ≈ 33 ms steps.
- That's why an 8-second video takes ~56 seconds to make (on our laptop), but **not a single frame drops**. Same input = same pixels, every time.

## Gotchas we fixed
- After installing the clock, time keeps running: do `pauseAt(0)` **before** the page loads.
- The first screenshot sometimes comes out different: throw away one warm-up screenshot.
- If an animation starts later (a class added by setTimeout) → count from the frame where it first appears.

Practice / level-up:
1. Render at `--fps 60` and compare the file size.
2. Make a `.webm` (VP9 + alpha) output for a transparent background.
3. Read a `?text=` query param in the HTML, and render 10 videos with different names in one loop (personalised videos!).
