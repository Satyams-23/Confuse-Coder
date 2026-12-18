# GTA 6 clipping payouts: the real cap
*@confuse__coder.dev · DEV 11 · Reel: GTA 6 clips = $1,000? Really: $35*

---

> Live check: 17 Nov 2026 (contentrewards.com public pages, logged out). Campaigns change daily: new GTA campaigns may arrive on 19 Nov, so open the page yourself.

## The formula for real earnings
```
earnings = min( views × rate (by viewer country) / 1000 ,  max payout per clip ,  budget left )
below the min payout = $0      platform fee ≈ 10%
```
Three things matter more than the rate: **max payout**, **viewer country**, **platform**.

## The GTA 6 campaign (17 Nov)
| | |
|---|---|
| Name | GTA 6 Clipping Campaign - Tokyo Girl (Placements) |
| Category | **Music**: the clip must use "Tokyo Girl" by Passive |
| Rate | **$0.70 / 1,000 views** (TikTok + Instagram) |
| Max payout | **$35 per clip** → the cap hits at 50,000 views |
| Budget | $2,000 total, shared among all clippers |

## Bigger gaming campaigns, but a country rule
| Campaign | Rate | Max/clip | India views |
|---|---|---|---|
| Call of Duty MW4 DMZ | TikTok up to $2, IG $1.50 | $1,200 | TikTok: **Not paid** (Pak, Ind, Ban) |
| SEGA Metaphor ReFantazio | TikTok/YT up to $2, IG $1.50 | $800 | TikTok + YouTube: **Not paid** |
| Expedia x IShowSpeed | $1 (all platforms) | $500 | no country table shown; only clips from the 6 Nov stream |

Instagram isn't listed in those country tables. Join, read the brief, then decide.

## 2 rules for GTA launch week
1. **Rockstar's policy**: cutscenes are fine inside a long play-through, but videos of *isolated cinematics*, the ending and big story reveals may be taken down. The policy is for "non-commercial" use (earning money from game footage isn't non-commercial).
2. **X paid clipping** (9 Nov 2026): Premium + eligibility, only pre-recorded videos (2 min+), clips of 5-60 sec, max 30% of the video. **Live streams can't be clipped yet.**

## Project: 11_campaign_ranker
[Campaign Ranker](https://www.confuse-coder.site/projects/11_campaign_ranker) (Node 18+, no install)
```
node test.js                     # FAILED at first
# starter.js: write earn() + rank()
node test.js                     # PASSED 15/15
node rank.js data/campaigns_2026-11-17.json data/audience.json
```
Demo: 100,000 views, 85% India, YouTube + Instagram → GTA 6 = #5, $35 (CAP). Put your own country split from Insights into `audience.json`.

## A free clipping tool
OpenShorts (github.com/mutonby/openshorts, MIT): self-host with Docker + a Gemini API key. A long video → 9:16 clips + captions.

## Sources
- contentrewards.com campaign pages (GTA 6 Tokyo Girl, CoD MW4 DMZ, SEGA Metaphor, Expedia x IShowSpeed), 17 Nov 2026
- support.rockstargames.com: "Policy on posting copyrighted Rockstar Games material" (updated 10 Jan 2025)
- digitaltrends.com: "X finally lets you clip videos without downloading them…" (Nov 2026)
