# Claude AI Cinema Kit

**Direct a 45-second cinema short film inside Claude, ChatGPT, Cursor, or Antigravity using MCP + Meta Muse Video 2.0, Kling 4.5, HappyWan, Vivix W1.2, Veo 3.1 Lite, and 13 Markdown Director Skills — with zero video editor and zero `$59/mo` subscription lock-in.**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](./LICENSE)
[![MCP Server](https://img.shields.io/badge/MCP-aiboom.ai%2Fmcp-black)](https://aiboom.ai/mcp)
[![Node Test Suite](https://img.shields.io/badge/validation-npm_test-brightgreen)](#validation--tests)

---

## Why This Exists

AI filmmaking in late 2026 broke open once **Meta Muse Video 2.0** (up to 10 photo references + native spatial audio) and **Kling 4.5** (up to 45s single-take anime & cinema with 480p draft mode) arrived — yet most solo creators still get burned by three problems:

1. **Fragmented Browser Click-Farms:** Juggling 4 browser tabs and 3 separate `$59/mo` subscriptions (image tool + video tool + music tool) whose credits expire to zero every 30 days.
2. **The Retry Tax:** Rolling blind `1080p` video renders on vague prompts burns `$1.50–$2.50` per bad take before you even lock framing, lighting, or screen direction.
3. **Runaway Agent Spend:** Letting an AI coding/chat agent call media APIs without a server-signed quote gate drains balances unexpectedly.

**Claude AI Cinema Kit** solves all three with open, inspectable Markdown Director Skills + one remote Streamable HTTP MCP server (`https://aiboom.ai/mcp`) enforcing a strict **`catalog -> quote -> User Confirmation -> start -> status`** contract.

- **Powered by [aiboom.ai](https://aiboom.ai) (`$9/mo` Wholesale Club):** 60–80% cheaper than Higgsfield & Runway, **67 AI models** (36 video, 28 photo, 3 audio & tools), **eternal USD wallet** (unused funds never expire), **100% auto-refund on failed renders**, and **45 free credits** on eligible sign-in.

---

## 60-Second Quickstart (5 Clients)

Every client connects to the same live remote Streamable HTTP MCP endpoint:

```text
https://aiboom.ai/mcp
```

Authentication uses **OAuth 2.1 + PKCE (`S256`) + Dynamic Client Registration** (or optional `AIBOOM_MCP_TOKEN` Bearer header).

### 1. Claude Code (CLI)

```bash
git clone https://github.com/tenlyra-ai/claude-ai-cinema-kit.git
cd claude-ai-cinema-kit
chmod +x configs/claude-code.sh
./configs/claude-code.sh
```

Or one-line MCP registration directly:

```bash
claude mcp add --transport http aiboom https://aiboom.ai/mcp
```

### 2. Claude Desktop

Merge [`configs/claude-desktop.json`](./configs/claude-desktop.json) into your `claude_desktop_config.json` (`~/Library/Application Support/Claude/claude_desktop_config.json` on macOS or `%APPDATA%\Claude\claude_desktop_config.json` on Windows):

```json
{
  "mcpServers": {
    "aiboom": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://aiboom.ai/mcp"]
    }
  }
}
```

### 3. Cursor

Copy [`configs/cursor-mcp.json`](./configs/cursor-mcp.json) to `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global):

```json
{
  "mcpServers": {
    "aiboom": {
      "url": "https://aiboom.ai/mcp"
    }
  }
}
```

### 4. ChatGPT & Codex

Follow [`configs/chatgpt-mcp-guide.md`](./configs/chatgpt-mcp-guide.md): open `chatgpt.com/plugins` -> `+` -> **Add custom MCP server** -> `https://aiboom.ai/mcp` -> **OAuth** -> **Connect**, then upload `skills/*.md` into a ChatGPT Project.

### 5. Antigravity

```bash
chmod +x configs/antigravity.sh
./configs/antigravity.sh
```

---

## Verified Live Club Pricing vs Legacy `$59/mo` Subscriptions

Live `aiboom.ai` Wholesale Club prices verified against `https://aiboom.ai/prices.json` (19.12.2026):

| Model ID | Model Name & Spec | `aiboom.ai` Club (`$9/mo`) | Best Role in Kit |
|---|---|---:|---|
| `muse_image_2` | Meta Muse Image 2.0 (2K, up to 10 refs) | **`$0.014`** (`$0.0135`) / image | Scene keyframes, crisp signage, prop anchors |
| `vivix_w12` | Vivix W1.2 (`720p · 5s` + audio, up to 5 refs) | **`$0.068`** base / **`$0.108`** `+ref` | Cold-open hooks, cutaways, rapid UGC tests |
| `suno-v6` | Suno V6 (`2` full stereo tracks) | **`$0.081`** / run | Original cinema score + alternate stem |
| `nano_banana_3` | Nano Banana 3 (2K, up to 4 refs) | **`$0.085`** (`$0.08505`) / image | Headless-body character sheets & pixel-accurate frame fixes |
| `veo31_lite` | Veo 3.1 Lite (`720p · 8s` + audio, up to 4 refs) | **`$0.203`** (`$0.2025`) / clip | Wide atmospheric tracking + natural room foley |
| `muse_video_2` | Meta Muse Video 2.0 (`720p · 4s / 8s` + audio, 10 refs) | **`$0.162`** (4s) / **`$0.324`** (8s) | Unbroken hero acting oners & cliffhanger reveals |
| `kling45` | Kling 4.5 Preview (`480p Draft · 5s` + audio, 2 refs) | **`$0.331`** (`$0.33075`) / clip | Anti-Retry-Tax blocking drafts & anime sakuga |
| `happywan` | HappyWan (`480p / 720p · 5s` + audio, up to 4 refs) | **`$0.338`** (480p) / **`$0.675`** (720p) | 45s continuous product ads, 1-photo UGC & Video IDs |

### Real Production Comparison: Complete 45-Second Noir Short (`NEON RAIN`)

| Metric | `aiboom.ai` Wholesale Club | Legacy `$59/mo` Subscriptions (Higgsfield / Runway) |
|---|---|---|
| Monthly Membership Gate | **`$9/mo`** | `$59/mo`+ (often multi-tool stack) |
| Complete 45s Short (5 stills + 8 shots + 2-track score) | **`$1.67`** (`$1.6713` exact) | **`~$14.40+`** effective burn |
| Unused Balance Policy | **Eternal USD wallet** (never expires) | Expiring monthly credits reset to `0` |
| Failed Upstream Renders | **100% automatic refund** | Support tickets or sunk credit loss |
| Spend Safety inside AI Agents | Mandatory server-signed `quoteToken` before `start` | None (browser UI only) |
| Starter Credits | **45 free credits** on eligible sign-in | Watermarked trials / card wall |

See the full itemized receipt in [`examples/neon-rain-45s-noir/cost-receipt.md`](./examples/neon-rain-45s-noir/cost-receipt.md).

---

## The 13 Markdown Director Skills (`skills/`)

Drop these `.md` files into Claude Code, Cursor, ChatGPT Projects, or Antigravity. Every skill enforces **`catalog -> quote -> User Confirmation -> start -> status`**, exact model routing, prompt anatomy, anti-drift checklists, and spend caps:

| # | Skill File | Specialty | Spend Mode |
|---|---|---|---|
| 01 | [`01-short-drama-director.md`](./skills/01-short-drama-director.md) | 5-act `9:16` vertical micro-drama episodes with subtitle safe zones | Confirm before `start` |
| 02 | [`02-3s-hook-and-cliffhanger-doctor.md`](./skills/02-3s-hook-and-cliffhanger-doctor.md) | Diagnose & rewrite flat 0–3s openings and episode cliffhangers | Plan-only (`$0` default) |
| 03 | [`03-cinematic-shot-and-camera-grammar.md`](./skills/03-cinematic-shot-and-camera-grammar.md) | Emotion-to-lens translation, motivated lighting, single-axis camera moves | Plan & quote |
| 04 | [`04-character-casting-turnaround.md`](./skills/04-character-casting-turnaround.md) | Headless-body 4K sheets + 2-panel Video ID + 1-pass state versioning | Confirm before `start` |
| 05 | [`05-storyboard-runtime-breakdown.md`](./skills/05-storyboard-runtime-breakdown.md) | Script to exact-duration `storyboard.json` + pre-render USD budget | Plan & quote |
| 06 | [`06-anime-sakuga-action-director.md`](./skills/06-anime-sakuga-action-director.md) | Sakuga anticipation/impact/follow-through + `kling45` start/end bookends | Confirm before `start` |
| 07 | [`07-one-shot-muse-cinema.md`](./skills/07-one-shot-muse-cinema.md) | Unbroken `4–30s` Meta Muse Video 2.0 Steadicam oners with 10-ref packing | Confirm before `start` |
| 08 | [`08-product-hero-commercial.md`](./skills/08-product-hero-commercial.md) | Multi-angle product sheets, SnorriCam, 4s packshot & HappyWan 45s UGC | Confirm before `start` |
| 09 | [`09-15s-ugc-ad-factory.md`](./skills/09-15s-ugc-ad-factory.md) | 3 modular 5s hooks + shared body in natural smartphone realism (`<$1.25`) | Confirm before `start` |
| 10 | [`10-draft480p-anti-retry-tax.md`](./skills/10-draft480p-anti-retry-tax.md) | 3-tier `Still -> 480p/720p Draft -> 1080p Master` Anti-Retry-Tax pipeline | Confirm before `start` |
| 11 | [`11-previs-3d-blocking-and-camera-map.md`](./skills/11-previs-3d-blocking-and-camera-map.md) | Clay 3D previs, color-coded top-down blocking maps & 2s contact shots | Confirm before `start` |
| 12 | [`12-anti-slop-take-doctor.md`](./skills/12-anti-slop-take-doctor.md) | 3-tier `Integrity -> Logic -> Cinema` triage, 7 slop tells & Frame-Fix Loop | Plan & quote |
| 13 | [`13-hybrid-motion-and-viral-shorts.md`](./skills/13-hybrid-motion-and-viral-shorts.md) | Code+AI motion graphics, 61s+ 3-style Shorts & Keep-List smartphone VFX | Confirm before `start` |

---

## The Anti-Retry-Tax Workflow (`480p -> 1080p`)

```text
[TIER 1: FRAMING & CAST LOCK]  $0.0135 (muse_image_2) / $0.085 (nano_banana_3)
         |  Verify lens, light, face invariants, and spelling BEFORE motion
         v
[TIER 2: MOTION DRAFT PASS]    $0.068-$0.108 (vivix_w12 720p) / $0.331 (kling45 480p Draft)
         |  Verify 5 Promotion Gates: axis, anatomy, pacing, lip-sync, edit fit
         |  (kling45 480p is ~4x cheaper than 1080p — kill bad prompts cheaply)
         v
[TIER 3: WINNER MASTER RENDER] muse_video_2 ($0.162/$0.324) or kling45 1080p / happywan
            Run ONLY on proven keyframes & prompts — 1 clean take, zero waste
```

### Mandatory Two-Step MCP Spend Safety

`https://aiboom.ai/mcp` refuses blind generation calls. Every render requires:

1. `catalog` — Read live model IDs, allowed durations, resolutions, and `maxRefs` (`$0`).
2. `quote` — Receive exact server price and a single-use `quoteToken` valid for 10 minutes (`$0`).
3. **Human Approval Gate** — Agent displays the budget table and waits for explicit user confirmation.
4. `start` — Submits `{ quoteToken, prompt, imageUrls?, audioUrls? }` and returns `jobId`.
5. `status` — Polls `jobId` until complete and returns the signed MP4 / PNG / MP3 URL.

---

## Complete Example Blueprint: `NEON RAIN` (45s Original Noir Short)

Inspect [`examples/neon-rain-45s-noir/`](./examples/neon-rain-45s-noir/) for a 100% original, DMCA-clean production package ready to run today:

- [`README.md`](./examples/neon-rain-45s-noir/README.md) — Production bible, cast invariants, lighting guide, and 1-command `ffmpeg` stitch (no GUI NLE needed).
- [`storyboard.json`](./examples/neon-rain-45s-noir/storyboard.json) — 5 stills + 8 timed shots summing to **45s exact** + Suno V6 score.
- [`mcp-calls.json`](./examples/neon-rain-45s-noir/mcp-calls.json) — Complete 43-step `catalog -> quote -> confirm -> start -> status` execution trace.
- [`cost-receipt.md`](./examples/neon-rain-45s-noir/cost-receipt.md) — Exact **`$1.67`** (`$1.6713`) Club receipt vs **`~$14.40+`** legacy burn.

---

## Validation & Tests

Zero external npm dependencies — requires only Node.js 20+:

```bash
npm test
```

The test suite ([`scripts/validate_kit.mjs`](./scripts/validate_kit.mjs)) verifies:
- All 13 Director Skills exist, sit within 80–160 lines, have valid strict YAML frontmatter (no unquoted `#` comment traps), enforce `catalog -> quote -> start -> status` in order, respect model duration limits, and include spend guardrails.
- All JSON config & blueprint files parse cleanly and shell installers pass `bash -n`.
- `examples/neon-rain-45s-noir/storyboard.json` durations sum to exactly `45s`, every unit cost matches verified live `aiboom.ai/prices.json` Club rates (including `vivix_w12` `+ref` surcharge), every `subtotalUsd` and `totalUsd` (`$1.6713` / `$1.67`) matches exact arithmetic, and every `start` call in `mcp-calls.json` has a preceding matching `quote` + confirmation gate.
- Zero forbidden strings, leaked secrets, tokens, or unapproved pricing multipliers anywhere in the repository.

---

## Launch & Community Resources

- [`launch/SHOW_HN.md`](./launch/SHOW_HN.md) — Technical Show HN write-up
- [`launch/DEV_TO_ARTICLE.md`](./launch/DEV_TO_ARTICLE.md) — Full developer walkthrough
- [`launch/SOCIAL_4LANGS.md`](./launch/SOCIAL_4LANGS.md) — Founder launch posts in EN, PT-BR, ES, and RU
- [`launch/PARTNER_OUTREACH.md`](./launch/PARTNER_OUTREACH.md) — Creator & developer partner program (20% forever revshare)

---

## License & Attribution

Licensed under the **Apache License, Version 2.0** — see [`LICENSE`](./LICENSE) and [`NOTICE`](./NOTICE).

Adapted director skill structural concepts (plan-first boundaries, hook diagnostics, casting turnarounds, camera grammar, storyboard breakdowns) are attributed to `nexu-io/opentv` (`Copyright 2026 OpenTV Contributors (OpenDesign)`, Apache-2.0) in [`NOTICE`](./NOTICE).

- Live MCP Server: [https://aiboom.ai/mcp](https://aiboom.ai/mcp)
- Pricing & 67 Live Models: [https://aiboom.ai](https://aiboom.ai)
