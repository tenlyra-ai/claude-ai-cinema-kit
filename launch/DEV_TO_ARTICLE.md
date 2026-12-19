---
title: "Direct a 45-Second AI Noir Short Film for $1.67 Inside Claude Code Using MCP + 13 Markdown Director Skills"
published: false
description: "How to eliminate the AI video Retry Tax with 13 Apache-2.0 Markdown Director Skills, a server-signed MCP quoteToken gate, Meta Muse Video 2.0, Kling 4.5, HappyWan, and zero video editor."
tags: mcp, claude, ai, opensource
---

# Direct a 45-Second AI Noir Short Film for $1.67 Inside Claude Code Using MCP + 13 Markdown Director Skills

Most developers trying AI video hit the exact same wall inside 20 minutes:

- You open three separate browser apps (one for stills, one for video, one for music).
- You pay `$59/mo`+ for expiring credit packs.
- You prompt a `1080p` video model with "cinematic rain noir scene", hate the camera angle, re-roll four times, and suddenly you just burned `$12` on a single 5-second clip you cannot even edit cleanly into the next shot.

We open-sourced **[claude-ai-cinema-kit](https://github.com/tenlyra-ai/claude-ai-cinema-kit)** (Apache-2.0) to replace browser click-farms with a deterministic, version-controlled filmmaking pipeline that runs directly inside **Claude Code, Claude Desktop, Cursor, ChatGPT, or Antigravity** over Model Context Protocol (MCP).

---

## Architecture: 13 `.md` Skills + 1 Remote MCP Server

Instead of hiding prompting heuristics inside a proprietary desktop binary, every filmmaking discipline lives in plain Git-tracked Markdown files (`skills/01..13`):

- `01-short-drama-director.md` — 5-act vertical `9:16` drama pacing
- `02-3s-hook-and-cliffhanger-doctor.md` — `$0` retention diagnostics before rendering
- `03-cinematic-shot-and-camera-grammar.md` — Concrete focal length, practical light sources, and single-axis camera moves
- `04-character-casting-turnaround.md` — Headless-body `#808080` sheets + 2-panel Video IDs + 1-pass state versioning
- `05-storyboard-runtime-breakdown.md` — Script to exact-duration `storyboard.json` + USD budget
- `06-anime-sakuga-action-director.md` — Start/end keyframe bookends + Kling 4.5 sakuga timing
- `07-one-shot-muse-cinema.md` — Unbroken `4–30s` Meta Muse Video 2.0 Steadicam oners using up to 10 photo refs
- `08-product-hero-commercial.md` — Multi-angle product sheets, SnorriCam, packshots & HappyWan 45s UGC spots
- `09-15s-ugc-ad-factory.md` — 3 modular 5s hooks + shared body in natural smartphone aesthetics
- `10-draft480p-anti-retry-tax.md` — The 3-tier spend funnel (`Still -> 480p/720p Draft -> Hero Master`)
- `11-previs-3d-blocking-and-camera-map.md` — Untextured clay 3D previs, color-coded top-down blocking maps & 2s contact shots
- `12-anti-slop-take-doctor.md` — 3-tier `Integrity -> Logic -> Cinema` triage, 7 slop tells & Frame-Fix Loop
- `13-hybrid-motion-and-viral-shorts.md` — Code+AI motion graphics, 61s+ 3-style Shorts & Keep-List smartphone VFX

All 13 skills talk to **`https://aiboom.ai/mcp`** — a Streamable HTTP MCP server backed by OAuth 2.1 + PKCE and **67 live AI models** on the **`$9/mo` Wholesale Club** (60–80% cheaper than Higgsfield & Runway, eternal USD wallet, 100% auto-refund on failed renders, 45 free credits on eligible sign-in).

---

## Why Server-Signed `quoteToken` Matters for Agentic Media

Giving an AI agent a raw `generate_video(prompt)` tool is a recipe for surprise invoices. The `aiboom` MCP server splits quoting and execution at the protocol level:

```text
1. catalog()                                   -> Free: verify live modelIds, durations, maxRefs
2. quote({ modelId, aspect, seconds, ... })    -> Free: exact server quote + 10-min signed quoteToken
3. [HUMAN CONFIRMATION GATE]                   -> Agent stops and displays total USD/credit table
4. start({ quoteToken, prompt, imageUrls })    -> Runs ONLY with valid quoteToken -> returns jobId
5. status({ jobId })                           -> Polls completion -> returns signed MP4/PNG/MP3 URL
```

If an agent skips `quote` or tries to reuse an expired token, the server rejects the call before spending a single credit.

---

## 60-Second Setup in Claude Code

```bash
git clone https://github.com/tenlyra-ai/claude-ai-cinema-kit.git
cd claude-ai-cinema-kit
./configs/claude-code.sh
```

Or connect `https://aiboom.ai/mcp` directly in Cursor (`.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "aiboom": {
      "url": "https://aiboom.ai/mcp"
    }
  }
}
```

---

## Case Study: `NEON RAIN` (45-Second Noir Short for `$1.67`)

Inside [`examples/neon-rain-45s-noir/`](../examples/neon-rain-45s-noir/) you will find an original 45-second cyberpunk-noir short film ("Last Train at Platform 9") broken down into 14 verifiable MCP jobs:

| Stage | Model | Qty & Spec | Unit Cost | Subtotal |
|---|---|---|---:|---:|
| Headless-Body Casting Sheet | `nano_banana_3` | 1 × 2K `16:9` | `$0.08505` | `$0.08505` |
| Scene Keyframes & Signage Lock | `muse_image_2` | 4 × 2K `16:9` | `$0.0135` | `$0.05400` |
| Cold-Open, Cutaways & Chase (`20s`) | `vivix_w12` | 4 × `720p · 5s · +ref` | `$0.1080` | `$0.43200` |
| Atmospheric Establishing Track (`8s`) | `veo31_lite` | 1 × `720p · 8s` + audio | `$0.2025` | `$0.20250` |
| Blocking Draft Pass (`5s`) | `kling45` | 1 × `480p Draft · 5s` + audio | `$0.33075` | `$0.33075` |
| Hero Dialogue Oner (`8s`) | `muse_video_2` | 1 × `720p · 8s` + audio (3 refs) | `$0.3240` | `$0.32400` |
| Cliffhanger Reveal (`4s`) | `muse_video_2` | 1 × `720p · 4s` + audio (3 refs) | `$0.1620` | `$0.16200` |
| Original Noir Score | `suno-v6` | 1 × 2 stereo tracks | `$0.0810` | `$0.08100` |
| **TOTAL** | **7 models · 1 MCP** | **14 assets · 45s exact** | — | **`$1.6713` (`$1.67`)** |

The same workflow routinely burns **`~$14.40+`** (on top of `$59/mo` expiring plans) when creators iterate blind without `$0.0135` framing anchors or `$0.108`/`$0.331` draft blocking passes.

---

## Zero-NLE Final Stitch

Once all 8 MP4s and the Suno V6 stem finish polling via `status`, one `ffmpeg` command produces the final 45-second master with native dialogue preserved and the noir score ducked underneath:

```bash
printf "file 'shot_0%d.mp4'\n" {1..8} > renders/concat.txt
ffmpeg -f concat -safe 0 -i renders/concat.txt -i renders/score_noir.mp3 \
  -filter_complex "[0:a]volume=1.0[va];[1:a]volume=0.22[ma];[va][ma]amix=inputs=2:duration=first[aout]" \
  -map 0:v -map "[aout]" -c:v libx264 -crf 18 -c:a aac -b:a 192k neon_rain_45s_master.mp4
```

Clone the repo, run `npm test` to verify every skill and budget invariant locally, and try directing your first 45-second film straight from your terminal.

- Repo: `github.com/tenlyra-ai/claude-ai-cinema-kit`
- Live MCP Server: `https://aiboom.ai/mcp`
- Verified Pricing & 67 Models: `https://aiboom.ai`
