---
name: 15s-ugc-ad-factory
title: 15-Second UGC & Performance Ad Variant Factory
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
description: Generate high-converting 15-second vertical 9:16 UGC-style ad creatives with 3 testable opening hooks, natural smartphone realism (zero glossy CGI look), locked product appearance, and sub-$1 variant economics via aiboom MCP.
---

# 09 · 15-Second UGC & Performance Ad Variant Factory

Build scroll-stopping `9:16` 15-second performance ads (TikTok, Instagram Reels, YouTube Shorts) engineered for modular A/B testing: **3 cheap 5-second Hooks** (`Hook A / B / C`) paired with **1 shared 10-second Body + CTA**, shot in natural handheld smartphone aesthetics that blend natively into social feeds.

## 1. Execution & Cost Boundary

- **Default Phase:** `plan-and-quote` (`$0` generation spend during angle ideation, scriptwriting, and quoting).
- **Mandatory MCP Flow:** `catalog` -> `quote` -> **User Confirmation Gate** -> `start` (with `quoteToken`) -> `status`.
- **Modular Test Rule:** Never render 3 completely separate 15s ads from scratch. Render 1 shared middle/CTA + 3 interchangeable 5s opening hooks to triple creative test velocity at half the cost.

## 2. The 15-Second Direct-Response Blueprint (`3 + 7 + 5` / `5 + 5 + 5`)

Align exact segments to live `aiboom` video durations (`5s` and `4s`/`8s`):

| Segment | Duration | Direct-Response Job | Default Model Route | Club Cost |
|---|---|---|---|---|
| **Hook Variant A (Problem Callout)** | `5s` | Raw handheld frustration moment + immediate visual interruption | `vivix_w12` (720p · 5s · `9:16`) | `$0.068` |
| **Hook Variant B (Proof-First Demo)** | `5s` | Immediate before/after physical payoff in first 1.5 seconds | `vivix_w12` (720p · 5s · `9:16`) | `$0.068` |
| **Hook Variant C (Pattern Interrupt)** | `5s` | Unexpected candid camera angle + bold spoken claim | `vivix_w12` (720p · 5s · `9:16`) | `$0.068` |
| **Shared Body (Creator Demo + Voice)** | `8s` / `5s` | Authentic creator holding real product + crisp spoken benefit | `muse_video_2` (720p · 4s `$0.162` or 8s `$0.324`) OR `veo31_lite` (`8s` `$0.2025`) | `$0.162`–`$0.324` |
| **Shared CTA / Offer Beat** | `5s` | Quick product hero close-up in hand + clean visual landing space for CTA pill | `vivix_w12` (720p · 5s · `9:16`) | `$0.068` |

**Result:** **3 complete, distinct 15s–18s ad creatives** (including 1 creator persona anchor on `nano_banana_3` `$0.085` + 2 product-in-hand keyframes on `muse_image_2` `$0.028`) for **`$0.588` (budget Veo 3.1 Lite body) to `$1.249` (hero Muse Video 2.0 body)** total!

## 3. Exact `aiboom` MCP Sequence

```json
// Step 1: Verify live 9:16 durations & audio flags ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2: Quote Persona Keyframe + 3 Hook Variants + Shared Body + Shared CTA ($0)
{ "tool": "quote", "arguments": { "modelId": "nano_banana_3", "aspect": "9:16" } }
{ "tool": "quote", "arguments": { "modelId": "vivix_w12", "aspect": "9:16", "seconds": 5, "resolution": "720p", "refCount": 1 } }
{ "tool": "quote", "arguments": { "modelId": "veo31_lite", "aspect": "9:16", "seconds": 8, "resolution": "720p", "refCount": 2 } }
{ "tool": "quote", "arguments": { "modelId": "vivix_w12", "aspect": "9:16", "seconds": 5, "resolution": "720p", "refCount": 1 } }

// Step 3: Present 3-Hook Ad Matrix + Exact Total Quote -> WAIT for user "Approve"

// Step 4: Render approved persona keyframe first (`start` -> `status`), then hooks + body
{
  "tool": "start",
  "arguments": {
    "quoteToken": "<quoteToken-for-vivix_w12-hook-a>",
    "imageUrls": ["<signed-url-creator-holding-product>"],
    "prompt": "Vertical 9:16 raw handheld front-facing smartphone camera footage inside a bright sunlit kitchen, natural imperfect daylight from side window, real skin texture, zero studio gloss, zero cinematic color grade. Casual late-20s creator leaning slightly toward phone lens holding referenced matte-black espresso tumbler, glancing up with genuine exasperation and tapping the lid twice while speaking casually: 'I threw away four travel mugs before finding one that never leaks.' Natural room reverb, crisp tap sound, subtle handheld micro-shake."
  }
}

// Step 5: Poll `status` on each job and deliver organized Hook A/B/C + Body + CTA URLs
{ "tool": "status", "arguments": { "jobId": "<jobId-from-start>" } }
```

## 4. Prompt Engineering Anatomy (Anti-Ad Natural Smartphone Look)

Glossy "cinematic" footage kills UGC CTR because viewers recognize ads in 0.4 seconds. Enforced visual grammar:

1. **Banned Words in UGC Prompts:** NEVER write `cinematic`, `35mm`, `anamorphic`, `dramatic lighting`, `studio rim light`, `bokeh masterpiece`, or `commercial photography`.
2. **Required Authentic Camera Tokens:** `Vertical 9:16 handheld iPhone front-camera framing, natural overcast daylight from apartment window, slight handheld micro-drift, real everyday cluttered kitchen/car/desk background, authentic unretouched skin texture, casual cotton t-shirt.`
3. **Spoken Copy Cadence:** Keep every 5s hook line under `12` conversational words, starting mid-thought (`"Stop paying $59 a month just to..."` / `"Watch what happens when I tip this upside down..."`).
4. **Native UI Safe Zones:** Frame creator's face between top `15%` and `55%` of screen height; keep bottom `28%` and right `16%` free of product details so TikTok/Reels captions and buttons never obscure the demo.

## 5. Anti-Drift Continuity Checklist

- [ ] **Real Product Reference Locked:** Product photo URL anchored into keyframe (`muse_image_2` `$0.014`) before animating creator hands.
- [ ] **Single Creator Identity Across Segments:** Reuse the exact same `nano_banana_3` (`$0.085`) persona anchor URL across Hooks A/B/C and Shared Body so cuts match seamlessly.
- [ ] **Zero Synthetic AI Gloss:** Verify no teal-and-orange grade, overly smooth porcelain skin, or symmetrical studio backdrop.
- [ ] **Compliance Check:** No fabricated medical claims, unverified financial guarantees, or competitor trademark logos visible on props.

## 6. Cost Guardrails

- **Under `$1.00` for 3 Full Testable Ad Variants:** Use `vivix_w12` (`$0.068` base / `$0.108` `+ref` / 5s) for rapid hook testing; only upgrade a proven winning ad hook to `muse_video_2` (`$0.162`–`$0.324`) after live CTR data validates the angle.
- **No Unnecessary Score Track:** Authentic UGC often performs better with raw room acoustics (`$0` audio cost); only add `suno-v6` (`$0.081`) when the brand explicitly requests an upbeat background bed.
- **100% Auto-Refund Protection:** Any failed render refunds automatically on `aiboom.ai` — never eat failed generations out of ad-test budgets.
