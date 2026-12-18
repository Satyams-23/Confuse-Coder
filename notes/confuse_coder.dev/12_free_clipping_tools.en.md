# Free AI clipping tools: which are really free
*@confuse__coder.dev · DEV 12 · Reel: 7 "free" AI clipping tools → really free: 2*

---

> Live check: 17 Nov 2026, each tool's official pricing / help / GitHub page. Plans keep changing; open the page yourself before you use one.

## The real table
| Tool | Free plan (official page) | Watermark | Quality | Expiry / limit | Open source |
|---|---|---|---|---|---|
| **OpusClip** | 60 credits/month | ✅ yes ("Has watermark") | up to 1080p | clips can't be exported after 3 days, no editing | ❌ |
| **Vizard** | 60 credits/month | ✅ yes (no-watermark only on paid) | 720p | 3-day storage | ❌ |
| **WayinVideo** | 100 credits **once** | ❌ no (on no plan) | 720p | credits gone = free gone | ❌ |
| **Choppity** | 1 hour of AI analysis/month | ✅ yes (Choppity mark on download) | – | 3-day project storage | ❌ |
| **ClipShip** | free forever, local desktop app | ✅ yes (720p + ClipShip watermark) | 720p | – | ❌ |
| **OpenShorts Cloud** | first video 60 min, then 20 min/month | ✅ yes | – | 20 min/month | – |
| **OpenShorts (self-host)** | free forever | ❌ no | – | no cap | ✅ MIT, ★ 8,753 |
| **AutoClip** | free forever | ❌ no | – | no cap | ✅ MIT, ★ 10,629 |

**Rule: free forever + no watermark + export on your own laptop → only 2: AutoClip and OpenShorts (self-host).**

4 meanings of "free":
1. **Watermark:** OpusClip, Vizard, Choppity, ClipShip, OpenShorts Cloud.
2. **One-time credits:** WayinVideo (no watermark, but paid after 100 credits).
3. **A clean download = paid:** the free download comes with a watermark; the file without the mark is on a paid plan (Choppity help page).
4. **Expiry:** OpusClip clips can't be exported after 3 days; Vizard/Choppity have 3-day storage.

## How to run both open-source ones
**AutoClip** (github.com/zhouxiaoka/autoclip)
- Windows 10/11 x64 or an Apple Silicon Mac: an installer from Releases (Python + FFmpeg are included).
- In Settings, an AI provider + API key, **or** a local model through Ollama / LM Studio (no key needed).
- Run the "sample project" first: it works without a key.

**OpenShorts self-host** (github.com/mutonby/openshorts)
- Docker + 8 GB+ RAM. `docker compose up`.
- A Gemini API key, **or** point `LLM_BASE_URL` at Ollama (fully local).
- Slow without a GPU: the README says ~5-8 min per 8-min video (CPU).

## The secret inside: they're all one pipeline
1. **Whisper**: voice → text, with a timestamp for every word
2. **AI picks**: reads the transcript and picks the best moments
3. **Crop**: 16:9 → 9:16, face tracking
4. **FFmpeg**: burn in captions + cut the clip

## Project: 12_mini_clipper (your own clipper)
[Mini Clipper](https://www.confuse-coder.site/projects/12_mini_clipper) (Python + FFmpeg + faster-whisper)
```
pip install faster-whisper numpy      # ffmpeg on PATH
python test.py                         # FAILED at first
# starter.py: write pick_moments() (sliding window + no overlap)
python test.py                         # PASSED 15/15
python clip.py my_video.mp4 --k 3 --win 30
```
Our run: an 11-min video → 3 vertical clips, 1080x1920, no watermark. Transcription ~20 min on CPU, moment picking < 0.1 sec.
Run it only on your own videos or ones you have permission for.

## Sources (17 Nov 2026)
opus.pro/pricing · vizard.ai/pricing · WayinVideo help "How WayinVideo plans work" · help.choppity.com "Removing the watermark" · choppity.com/pricing · clipship.co · github.com/zhouxiaoka/autoclip · github.com/mutonby/openshorts (README)
