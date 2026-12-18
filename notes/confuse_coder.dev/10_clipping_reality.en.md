# The real maths of clipping: what a MrBeast clip earns
*@confuse__coder.dev · DEV 10 · Reel: MrBeast clip = ₹0?*

---

> Live check: 17 Nov 2026. Campaigns keep opening and closing, so open the site yourself before you post.

## Yes, the comments are right: right now there's only 1 campaign for India
vyro.com/campaigns, 17 Nov 2026 (re-checked):

| Campaign | Rate | Status | Platforms | India (Insta/Shorts) |
|---|---|---|---|---|
| Scrubs: Humorous Clips Only | $2,000 / 1M | **Open** | TikTok, Shorts, Instagram | ✅ **this one only** |
| The Drop: TikTok Edits | $2,000 / 1M | Open | TikTok only | ❌ TikTok is banned in India |
| The Lowdown: TikTok Edits | $2,000 / 1M | Open | TikTok only | ❌ TikTok is banned in India |
| Scrubs Emotional, MrBeast, All's Fair, Behemoth!, CODM ×2, Victorian Psycho, Phony | $1,000–2,500 / 1M | 🔒 Locked | | ❌ |

**11 campaigns → 8 locked → 3 open → 1 for India.**
So right now Vyro isn't a "side income"; it's a "keep checking" platform:
- Turn on Vyro's **email / Discord alerts**. Post on day 1 as soon as a new campaign arrives; the MrBeast one locked in 2 days.
- Look at the platform icons on the card: only a TikTok icon = no use from India.
- Don't depend on one platform. There are other clipping platforms too (like Content Rewards), but some campaigns there **don't pay for views from India** and have a max cap per clip. Read the brief's country table before joining: notes/confuse_coder.dev/11_gta6_clipping_cap.md.

## What clipping is
A brand / creator posts a **campaign** (their video + rules = the **brief**). You make short clips from that video,
post them on Instagram / TikTok / YouTube Shorts, submit the link on the platform, and get **a fixed rate per 1,000 views (CPM)**.
Example platform: **Vyro** (from MrBeast's Viewstats team, launched Oct 2025).

## The real maths
- The rate is written on the campaign, like **$2,000 per 1M views** = **$2 per 1,000 views ≈ ₹176** (at ₹88/$; check that day's rate).
- 10,000 views = $20 ≈ ₹1,760. Forget the 1M-views dream; show you can get 10k first.
- Conditions for getting paid (Vyro FAQ):
  1. The post must be **approved** (follow the brief, `#ad` disclosure, no spam).
  2. It must cross the **minimum view threshold**.
  3. The money stays **pending** until the campaign ends + final view verification.
  4. Withdrawal: minimum **$10**, once a week, via Stripe or PayPal (depending on location).
  5. Budget runs out = earnings stop. Fake/bot views = account ban.

## 3 mistakes
1. **A locked campaign**: does the card say "Locked for new posts"? No money for new posts. (On 17 Nov the MrBeast one was locked.)
2. **Cutting any viral video**: if it's not in a campaign you get ₹0, plus the risk of a copyright claim.
3. **Posting AI clips without checking**: watermark (free plan), wrong length, landscape, missing `#ad` → rejected.

## Developer setup (OpusClip + Claude Code)
```
claude mcp add --transport http opusclip https://mcp.opus.pro/mcp
```
Then in Claude Code: `/mcp` → OpusClip → sign in (OAuth).
Claude.ai has an OpusClip connector too (Settings → Connectors).
OpusClip free plan: ~60 credits/month, watermark, exports expire in 3 days (check opus.pro/pricing). If the brief says "no watermark", free-plan clips may be rejected.

> ⚠️ **Correction (17 Nov 2026, after a viewer's comment):** the MCP **connects** on a free account, but **making a clip** (rendering) through MCP needs a **paid plan**. On a free account you'll get "Upgrade your plan". That was our mistake; the notes are fixed.
>
> **The free way (without MCP):**
> 1. Log in on the opus.pro website and paste the link to the campaign's source video (free ~60 min/month).
> 2. Aspect ratio **9:16**, clip length as per the brief, "Get clips".
> 3. Download the clips (they expire in 3 days). The free plan adds a watermark.
> 4. Check every clip with `10_brief_checker` (source, length, 9:16, #ad, watermark).
> 5. If the brief says "no watermark", don't use free OpusClip clips. For free + no watermark, the open-source way: [Mini Clipper](https://www.confuse-coder.site/projects/12_mini_clipper) (on your own laptop, Whisper + FFmpeg).
> 6. Post the clips that pass, with #ad, and submit the link on Vyro.
>
> What Claude can still do for free: paste the brief and have it write captions + #ad and run the checker. Only the clip render through MCP is paid.

### Prompt template
```
This is the campaign's source video: <the link from the campaign brief>
Brief: <copy-paste the rules>
Make <N> vertical (9:16) clips from it, each <min>-<max> seconds, with captions.
Write an Instagram caption for every clip, and every caption must include #ad.
Pick only <humorous / emotional / whatever the brief says> moments.
```

## Project: 10_brief_checker
[Brief Checker](https://www.confuse-coder.site/projects/10_brief_checker): you write `check(clip, brief)` and `earnings(views, brief)`. 20 tests.
Trap: `#adventure` also contains "#ad", but it's not a disclosure.

## Sources
- vyro.com/campaigns, vyro.com/creators (FAQ), live 17 Nov 2026 (campaign list re-checked same day: 11 listed, 8 locked, 3 open, 2 of them TikTok-only)
- opus.pro/mcp, help.opus.pro (Claude connector)
