---
name: product-hero-commercial
title: Studio Product Hero Commercial & Typography Lock
version: 1.0.0
mcp_server: https://aiboom.ai/mcp
spend_mode: confirm-before-start
primary_models:
  - muse_image_2
  - nano_banana_3
  - vivix_w12
  - veo31_lite
  - muse_video_2
  - suno-v6
  - image_upscale
description: Produce studio-lit 15-30 second commercial hero spots for physical or digital products via aiboom MCP with zero label hallucination, crisp macro material physics, and exact pre-render quoting.
---

# 08 · Studio Product Hero Commercial & Typography Lock

Direct clean, agency-grade 15–30s product commercials (hardware, skincare, beverages, sneakers, watches, or SaaS screens) where brand labels, logos, and geometry remain 100% faithful across every camera move.

## 1. Execution & Cost Boundary

- **Default Phase:** `plan-and-quote` (`$0` generation spend).
- **Mandatory MCP Flow:** `catalog` -> `quote` -> **User Confirmation Gate** -> `start` (with `quoteToken`) -> `status`.
- **Label-Safety Rule:** Never let a video model invent a brand label from text alone. Always start from either (a) the user's real product photo URL or (b) a verified `muse_image_2` (`$0.014`) studio keyframe inspected and approved by the user BEFORE quoting any video render.

## 2. Commercial Architectures: 4-Shot Studio Spot OR 1-Photo 45s UGC

| Shot | Duration | Visual Function | Model Route | Club Cost |
|---|---|---|---|---|
| **00 · Multi-Angle Product Sheet** | Still | Front + 3/4 + side composite on gray BG (locks 3D geometry across angles) | `muse_image_2` / `nano_banana_3` | `$0.014`–`$0.085` |
| **01 · Macro Reveal / SnorriCam Lock** | `5s` | Sensory texture OR body-rig SnorriCam bolted dead-center on product in motion | `vivix_w12` (720p · 5s) | `$0.068` |
| **02 · Studio Hero Orbit** | `8s` | Controlled studio tabletop move with motivated rim light & authentic foley | `veo31_lite` (720p · 8s + audio) | `$0.203` |
| **03 · In-Use Context / Mechanics** | `4s` or `8s` | Human interaction spelling out exact physical mechanics (hinge flip vs unscrew) | `muse_video_2` (720p · 4s / 8s) | `$0.162` / `$0.324` |
| **04 · Brand Packshot Hold** | `5s` (trim to `4s` in post if desired) | Tight dead-on logo start -> pull back/drop to lifestyle payoff + VO from frame 1 | `vivix_w12` (720p · 5s min) | `$0.068` |
| **Alt · 1-Photo 45s Phone UGC** | `15–45s` | Single product photo -> continuous handheld smartphone unboxing/review + CTA | `happywan` (480p draft -> 720p/1080p) | Check `quote` |
| **Audio Bed** | Full track | Minimalist luxury sound design / upbeat brand pulse (2 stereo mixes) | `suno-v6` | `$0.081` |

Total runtime is **`22s`** (`5+8+4+5s`) with 4s `muse_video_2` or **`26s`** (`5+8+8+5s`) with 8s `muse_video_2` (`$0.89–$1.45` estimated Club spend; verify exact live rates via `quote`)!

## 3. Exact `aiboom` MCP Sequence

```json
// Step 1: Verify live model IDs, aspect ratios, and maxRefs ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2: Quote Studio Packshot Keyframe ($0.014) + Studio Motion Shot ($0.203) ($0)
{ "tool": "quote", "arguments": { "modelId": "muse_image_2", "aspect": "16:9", "refCount": 1 } }
{ "tool": "quote", "arguments": { "modelId": "veo31_lite", "aspect": "16:9", "seconds": 8, "resolution": "720p", "refCount": 1 } }

// Step 3: Present itemized Commercial Production Sheet -> WAIT for user "Approve"

// Step 4: Composite real product photo into crisp studio set via `muse_image_2`
{
  "tool": "start",
  "arguments": {
    "quoteToken": "<quoteToken-for-muse_image_2>",
    "imageUrls": ["https://example.com/user-product-packshot.png"],
    "prompt": "Commercial tabletop studio photograph, 16:9, 90mm macro tilt-shift lens. Place the exact referenced matte-black insulated espresso tumbler upright on dark honed slate stone with subtle fine water droplets. Preserve every letter of the brand logo and exact cylinder proportions verbatim. Soft overhead scrim key light creating a clean vertical specular gradient down the left flank, subtle warm amber rim bounce from rear right, deep clean charcoal background with uncluttered negative space on the right third."
  }
}

// Step 5: Poll `status`, verify spelling & proportions with user, then animate via `veo31_lite` or `muse_video_2`
{ "tool": "status", "arguments": { "jobId": "<jobId-from-start>" } }
```

## 4. Prompt Engineering Anatomy (Studio Lighting & Material Physics)

1. **Preserve-Verbatim Lock:** Always open with `Preserve the exact shape, proportions, color finish, and typography of the referenced product verbatim — zero altered letters or invented logos.`
2. **Real Tabletop Lighting Rig:** Name actual commercial photography fixtures: `overhead 4x4 diffusion silk`, `white bounce card camera-right`, `hard strip softbox creating a crisp vertical highlight`, `negative fill black flag`.
3. **Physical Micro-Motion Only:** Keep product rigid and move ONLY the camera or environment (`slow 15-degree smooth turntable glide`, `fine mist drifting behind silhouette`, `warm sunlight bar sliding slowly across stone tabletop`). Never warp or melt solid hardware.
4. **Packshot Safe Space:** Reserve 35% clean uncluttered backdrop (upper third for `9:16`, right third for `16:9`) for client tagline, price, or CTA overlay.

## 5. Anti-Drift Continuity Checklist

- [ ] **Multi-Angle Product Sheet Built:** Never animate a rotating product from 1 flat photo; generate a front + 3/4 composite sheet first so back/sides never warp.
- [ ] **Mechanics Spelled Out:** Explicitly state how caps, pumps, latches, or hinges open so hands interact physically rather than morphing.
- [ ] **Frame-Fix Loop for Garbled Text:** If a generated video clip slightly misspells a label, extract the frame, repair ONLY the text in `nano_banana_3` / `seedream_55`, and re-feed as reference.
- [ ] **Readable Packshot Hold:** Isolate closing packshots with minimal motion + explicit final hold (`logo dead-on camera`) so buyers can read the brand effortlessly.
- [ ] **Authentic Acoustic Foley:** Pair physical textures with crisp dry foley (`heavy ceramic click`, `carbonated hiss`, `brushed metal magnetic snap`) via `veo31_lite` / `muse_video_2` native audio.

## 6. Cost Guardrails

- **Under `$1.50` Full Commercial Target:** Keep a 4-shot commercial + keyframes + Suno V6 audio bed between `$0.85` and `$1.45` total Club spend.
- **Test Lighting in Stills (`$0.014`), Not Video:** Explore 3 studio set moods (dark slate, sunlit travertine, brushed chrome) in `muse_image_2` (`$0.042` total) and animate ONLY the winning look.
- **Zero Surprise Billing:** Quote every still, video clip, and audio stem in one consolidated pre-production table before calling `start`.
