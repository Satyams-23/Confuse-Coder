# Free clipping tools on GitHub: which one fits you
*@confuse__coder.dev · DEV 19 · Reel: GTA 6 clips: which free tool should you use?*

---

## 1. Idea in one line
There are four free, open-source clipping tools, and the right one depends on your **video type and your PC**: gaming, no setup, podcast, or your own server.

Every detail was checked on 20 Nov 2026 from each tool's GitHub README and LICENSE file. Free tools change quickly, so read the README once before installing.

## 2. Pick quickly
| Your case | Tool | Why |
|---|---|---|
| GTA / gaming stream, facecam | **Clips Kitty** | Facecam + game layout built in, all on your PC |
| No Docker skills, want it simple | **Cutawan** | A normal installer |
| Podcast, 2 people talking | **OpenShorts** | Both speakers stacked top and bottom |
| You can run your own server | **SupoClip** | Self-host, no watermark (read the license) |

## 3. Clips Kitty (gaming streams)
- **What it does:** finds the best moments in a stream or video and makes vertical clips. In Gaming / Reaction mode the webcam takes one half and the game the other.
- **Needs:** Windows 10/11, **16 GB RAM** (it won't render on 8 GB), ~20 GB disk. A graphics card is optional (slow without a GPU, but it works).
- **Install:** "Clips Kitty" in the Microsoft Store, or [GitHub releases](https://github.com/ColinGPT9/clips-studio/releases).
- **AI:** local Ollama by default (the video isn't uploaded), or OpenRouter (README: a 2-hour video costs ~11 cents).
- **Price:** free, no paid tier, never a watermark. License AGPL-3.0.
- Repo: [github.com/ColinGPT9/clips-studio](https://github.com/ColinGPT9/clips-studio)

## 4. Cutawan (no tech setup)
- **What it does:** viral moments with AI, animated captions, a 9:16 crop that follows the speaker.
- **Needs:** a Windows `.exe`, a Mac (Apple Silicon) or a Linux `.AppImage`. No Docker, Python or Node.
- **Install:** download from the [latest release](https://github.com/JeremySNR/cutawan/releases/latest) → open → setup wizard.
- **AI:** choose in the wizard: ChatGPT sign-in (Codex, beta, uses your plan), an OpenAI-compatible API key, or OpenRouter. The API route costs roughly ~$0.36 per hour of video.
- **Without AI:** "Local captions only" mode: captions on the whole video, free, nothing to connect.
- **Price:** free, no watermark. License MIT.
- Repo: [github.com/JeremySNR/cutawan](https://github.com/JeremySNR/cutawan)

## 5. OpenShorts (podcasts)
- **What it does:** a long video → 9:16 clips, face tracking, captions. With two people on camera it stacks them top and bottom.
- **Needs (self-host):** Docker, 8 GB+ RAM, your own Gemini API key (ElevenLabs / fal.ai optional). On CPU, an 8-min video ≈ 5-8 min.
- **Don't want to set it up?** [openshorts.app](https://www.openshorts.app): the free plan = first video up to 60 min, then 20 min/month, with a watermark. Paid from $12/mo.
- **Price:** self-hosting is free, no watermark. License MIT.
- Repo: [github.com/mutonby/openshorts](https://github.com/mutonby/openshorts)

## 6. SupoClip (self-host, read the license carefully)
- **What it does:** the best 3-7 moments, a face-centred crop, word-synced subtitles, hook titles, no watermark.
- **Needs:** Docker, an AssemblyAI API key (transcription) + one LLM key (Gemini / OpenAI / Claude, or local Ollama). After setup, `localhost:3107`.
- **License (changed 18 Nov 2026, v1.1 on 19 Nov):**
  - **Fine without asking:** you alone, on your own self-hosted copy, earning from clips on your own channels, or taking part in an authorized clipping campaign.
  - **Written permission first:** paid clipping for a creator / agency, team use, company use, paid hosting. Contact: support@supoclip.com.
- Repo: [github.com/FujiwaraChoki/supoclip](https://github.com/FujiwaraChoki/supoclip)

This isn't legal advice. The repo's LICENSE file always has the final word.

## 7. 3 checks before any free tool
1. **Requirements:** RAM, OS, whether Docker is needed (the README's "Requirements" section).
2. **AI cost:** a local model or an API key? An API key = a little money per video.
3. **License:** in the repo's "About" on the right, and its history at `commits/main/LICENSE`.
