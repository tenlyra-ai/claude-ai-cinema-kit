---
name: hybrid-motion-and-viral-shorts
title: Hybrid Code+AI Motion Graphics, 3-Style Viral Shorts & Smartphone VFX
version: 1.0.0
mcp_server: https://aiboom.ai/mcp
spend_mode: confirm-before-start
primary_models:
  - muse_image_2
  - nano_banana_3
  - vivix_w12
  - happywan
  - suno-v6
description: Combine code-driven editable motion graphics (HTML/HyperFrames) with aiboom MCP footage for crisp SaaS launch videos, 61s+ 3-style viral Shorts (2D-in-3D, $0-credit 8-bit code, Full 3D), 5-10s/30s faceless documentaries, and Keep-List real-footage smartphone VFX.
---

# 13 · Hybrid Code+AI Motion Graphics, 3-Style Viral Shorts & Smartphone VFX

Never fight video diffusion models to render crisp SaaS UI, scoreboards, tournament brackets, or editable typography. Split the job cleanly: **code (`HyperFrames` HTML/CSS/SVG/GSAP) renders razor-sharp editable graphics**, while **`https://aiboom.ai/mcp` generates cinematic footage, 3D worlds, and music**.

## 1. Execution & Cost Boundary

- **Default Phase:** `plan-and-quote` (`$0` spend during topic outlier check, retention script, and code-layer scaffolding).
- **Mandatory MCP Flow:** `catalog` -> `quote` -> **User Confirmation Gate** -> `start` (with `quoteToken`) -> `status`.
- **Zero-Credit Code Option:** Pure-code 8-bit pixel animations, SaaS UI motion graphics, and kinetic typography cost **`$0` in image/video generation credits** (only optional voiceover/score).

## 2. Four High-Velocity Growth Workflows

### A. Hybrid Code + AI Motion Graphics (SaaS Launch & Brand Promos)
- **Code Layer:** Editable text containers (auto-resizing), global brand palette & font CSS variables, particle/dot-grid/ASCII/UI animations, timeline ripple-sync so tweaking 1 scene duration shifts downstream clips cleanly.
- **AI Media Layer (`aiboom MCP`):** Cinema B-roll (`vivix_w12` `$0.068`, `veo31_lite` `$0.203`), hero product shots (`muse_image_2` `$0.014`), and brand score (`suno-v6` `$0.081`).
- **Surgical Fix Rule:** Patch buggy frames by editing code parameters or swapping strictly ONE shot index — never re-render the full video.

### B. 61+ Second Viral Animated Shorts (3 Proven Styles)
- **Retention Structure:** Target **61-65 seconds** (consistently outperforms 30s Shorts), inject a **visual/narrative re-hook every ~10 seconds**, generate voiceover FIRST to lock pacing, then repurpose **1 script + 1 voiceover across all 3 styles**:
  1. **2D-in-3D Billboard Style:** Generate rich 3D environments & props via `muse_image_2` / `nano_banana_3`; animate flat 2D characters in code always facing camera. **Mandatory 4 Rules:** characters stay flat 2D, world is real 3D, **world light/shadows/DOF blur MUST hit the 2D character**, and **camera NEVER stops moving**.
  2. **8-Bit Pure-Code Style (`$0` Image Credits):** 100% deterministic Canvas/SVG pixel art animated in code.
  3. **Full 3D Style:** Stylized 3D keyframes (`nano_banana_3` / `muse_image_2`) animated via `vivix_w12` or `happywan`.

### C. Faceless YouTube Documentary Engine (5-10 Min High-RPM)
- **1,000x Outlier Filter:** Pick evergreen Education/Science/History/Tech topics where reference videos achieved `views >= 1,000 x channel subscribers`.
- **Hybrid Shot-Pacing Economy:** Cut dynamically every **5-10 seconds in Minute 1** to lock retention, then expand to **15-30 second shots** in Minutes 2-5 (cuts video credit spend by 60%+).
- **Packaging = 60% of Clicks:** Generate **3 A/B thumbnails** (`muse_image_2` `$0.042` total) obeying 3 rules: **moment frozen in action**, **max 4-5 words**, and **honest curiosity gap**. Auto-cut 3 vertical Shorts (`9:16`) linked back via Related Video.

### D. Smartphone Proxy VFX ("Keep-List + Timed Delta")
- Film a 10s handheld phone clip (walking, driving, stairs, finger-snap) -> build an exhaustive **Keep-List** locking face, voice, lip-sync, jewelry, clothing, car interior, and handheld shake -> specify **exact trigger second** (`"at 00:03.2 on finger snap, swap background to sunset desert with warm orange bounce light across face and dashboard"`).

## 3. Exact `aiboom` MCP Sequence (Per-Asset Single-Use `quoteToken` Discipline)

Every generated image or score requires its **own** `quote -> User Approve -> start(quoteToken) -> status` cycle (never reuse one `quoteToken` across multiple assets):

```json
// Step 1: Verify live models & rates ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2 (Example: 1 Backdrop + 1 Score; repeat individual quote/start/status per extra backdrop or A/B thumbnail):
// 2a. Quote & confirm Backdrop #1
{ "tool": "quote", "arguments": { "modelId": "muse_image_2", "aspect": "9:16" } }
// -> Present itemized total for all planned assets (e.g. 4 backdrops + 3 thumbnails + 1 score = 8 separate tokens) -> WAIT for "Approve"
{
  "tool": "start",
  "arguments": {
    "quoteToken": "<quoteToken-backdrop-1>",
    "prompt": "Vertical 9:16 stylized 3D miniature aircraft cabin interior cutaway, 1952 vintage square airplane window glowing with cold blue high-altitude skylight, realistic depth of field, empty foreground space for 2D character overlay, zero text, crisp physical lighting."
  }
}
{ "tool": "status", "arguments": { "jobId": "<jobId-backdrop-1>" } }

// 2b. Separate quote -> start -> status for Score (and separately for each additional backdrop/thumbnail)
{ "tool": "quote", "arguments": { "modelId": "suno-v6" } }
{ "tool": "start", "arguments": { "quoteToken": "<quoteToken-score>", "prompt": "Upbeat minimalist chiptune synth documentary underscore, clean rhythmic pulse, no vocals, 118 BPM." } }
{ "tool": "status", "arguments": { "jobId": "<jobId-score>" } }
```

## 4. Anti-Drift Continuity Checklist

- [ ] **Programmatic Graphics Boundary:** All UI mockups, charts, captions, price badges, and brackets are rendered via HTML/HyperFrames code, never guessed by video diffusion.
- [ ] **2D-in-3D Integration Check:** Confirm lighting tint, drop shadow, and subtle camera parallax apply to the 2D character layer so it never looks pasted on.
- [ ] **10-Second Re-Hook Cadence:** Verify 61s Shorts introduce a fresh visual twist or question at `0s, 10s, 20s, 30s, 40s, 50s`.
- [ ] **Platform Compliance:** Disclose AI use cleanly; avoid YMYL fake medical/legal/financial personas and zero-value copy-paste spam.
- [ ] **Keep-List Complete (VFX Mode):** Confirm face, voice, clothing, rig, and camera velocity are explicitly locked before describing the timed VFX delta.

## 5. Cost Guardrails

- **Ultra-Low Shorts Unit Cost:** Target **`$0.00–$0.25`** per 61s animated Short (8-bit pure code = `$0` gen; 2D-in-3D = 4× `muse_image_2` `$0.056` + `suno-v6` `$0.081` = `$0.14`!).
- **Single-Shot Swap Discipline:** When fixing one bad clip in a 5-minute documentary, quote and regenerate strictly that 1 shot index.
- **Batch Budget Confirmation:** Show total itemized USD spend for backdrops, B-roll, thumbnails, and music before invoking `start`.
