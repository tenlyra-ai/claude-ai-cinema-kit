---
name: draft480p-anti-retry-tax
title: Anti-Retry-Tax Pipeline (480p/720p Draft -> Winner Lock -> 1080p Master)
version: 1.0.0
mcp_server: https://aiboom.ai/mcp
spend_mode: confirm-before-start
primary_models:
  - muse_image_2
  - vivix_w12
  - kling45
  - veo31_lite
  - muse_video_2
  - image_upscale
description: Eliminate the #1 budget killer in AI filmmaking (the Retry Tax) by staging every shot through a disciplined 3-tier funnel — $0.014 still framing lock, $0.068/$0.33 low-res motion blocking draft, and full-res master rendering strictly on winning prompts.
---

# 10 · Anti-Retry-Tax Pipeline (480p/720p Draft -> Winner Lock -> 1080p Master)

Most AI filmmakers burn 70–85% of their monthly subscription credits on **Retry Tax** — rolling expensive `1080p` hero video models four times in a row just to discover the framing was crooked, the actor walked the wrong direction, or the prompt had two competing camera moves. This skill enforces a strict three-tier spend funnel across `https://aiboom.ai/mcp`.

## 1. Execution & Cost Boundary

- **Default Phase:** `plan-and-quote` (`$0` generation spend).
- **Mandatory MCP Flow:** `catalog` -> `quote` -> **User Confirmation Gate** -> `start` (with `quoteToken`) -> `status`.
- **Hard Anti-Waste Gate:** NEVER quote or launch a `1080p` video shot (`kling45` 1080p, `vivix_w12` 1080p/2k, `happywan` 1080p, `seedance25` 1080p) on a brand-new, untested prompt unless the user explicitly overrides the Draft-First gate.

## 2. The Three-Tier Anti-Retry-Tax Funnel

Verify every single variable at the cheapest tier capable of proving it:

| Tier | What You Prove | Recommended Model & Spec | Club Cost | Legacy Blind `1080p` Cost |
|---|---|---|---|---|
| **Tier 1 · Composition & Casting Lock** | Framing, lens feel, lighting, signage spelling, face/wardrobe invariants | `muse_image_2` (2K still) or `nano_banana_3` (2K portrait) | **`$0.014`–`$0.085`** | `$1.50–$2.50` wasted on bad video framing |
| **Tier 2 · Motion & Camera Draft** | Physical blocking, subject direction, lip-sync timing, camera velocity, cut flow | `vivix_w12` (`720p · 5s` `$0.068`) or `kling45` (`480p Draft · 5s` `$0.33`) | **`$0.068`–`$0.330`** | `4×` higher spend per attempt at `1080p` |
| **Tier 3 · Winner Master Promotion** | Final theatrical polish ONLY on prompt + keyframe combinations already proven in Tier 1 & 2 | `muse_video_2` (`720p · 4s/8s` `$0.432/$0.864`), `veo31_lite` (`720p · 8s` `$0.203`), or `kling45` (`1080p`) | **1× clean take** | `3–5×` blind retries = `$6–$14+` |

**Concrete Savings Proof (Verified Live Catalog Ratios):**
- On `kling45`, `480p` Draft costs **80 credits (`$0.33` Club)** vs **315 credits** at `1080p` — nearly **4× cheaper** per take!
- Running 3 blocking drafts at `480p` + 1 locked final take beats running 4 blind `1080p` takes by **>50% total cost**, and pairing a `$0.014` `muse_image_2` keyframe cuts blocking iterations down to 1–2 attempts.

## 3. Exact `aiboom` MCP Sequence (Draft -> Inspect -> Promote)

```json
// Step 1: Pull live catalog to verify resolutions (480p / 720p / 1080p) & credit spreads ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2 (Tier 1): Quote 2K framing anchor ($0.014) -> Approve -> start -> status
{ "tool": "quote", "arguments": { "modelId": "muse_image_2", "aspect": "16:9" } }

// Step 3 (Tier 2): Quote 480p Draft blocking take on Kling 4.5 ($0.33) -> Approve -> start -> status
{
  "tool": "quote",
  "arguments": {
    "modelId": "kling45",
    "aspect": "16:9",
    "seconds": 5,
    "resolution": "480p",
    "refCount": 1
  }
}

// Step 4: Execute ONLY after user approval with quoteToken
{
  "tool": "start",
  "arguments": {
    "quoteToken": "<quoteToken-for-kling45-480p>",
    "imageUrls": ["<approved-tier1-muse_image_2-url>"],
    "prompt": "16:9 widescreen 50mm over-the-shoulder shot, locked 180-degree axis. Courier in slate wool overcoat cracks open brushed titanium briefcase beneath rain-streaked overhang; pale amber glow illuminates glass vial inside for 2.0s before he snaps latch shut and glances sharply camera-right. Subtle slow dolly-in, natural rain patter and crisp metal latch click."
  }
}

// Step 5: Poll `status` -> Inspect Tier 2 draft against the 5 Promotion Gates below
{ "tool": "status", "arguments": { "jobId": "<jobId-from-start>" } }

// Step 6 (Tier 3 — ONLY if all 5 gates pass AND shot requires 1080p master):
// Re-quote with resolution: "1080p" (or promote to muse_video_2 for hero audio/acting),
// show exact delta cost, get explicit user "Approve", then call `start` -> `status`.
```

## 4. Five Promotion Gates (Before Touching Tier 3 Master)

Inspect every Tier 2 (`480p` / `720p` cheap draft) video against all five pass/fail gates:

1. **Gate 1 · Motion Direction:** Did the subject and camera move along the exact intended screen axis?
2. **Gate 2 · Anatomy & Prop Integrity:** Zero extra fingers, zero disappearing props, zero morphing coat collars?
3. **Gate 3 · Pacing & Beat Hit:** Did the emotional/action turning point land cleanly inside the `4–8s` window (not cut off at `t = 4.9s`)?
4. **Gate 4 · Audio & Lip-Sync Alignment:** If dialogue is present, did the mouth cadence and vocal emotion fit the line?
5. **Gate 5 · Edit Fit:** Does this clip actually need `1080p` upscaling/re-rendering, or is the `720p` (`vivix_w12` / `veo31_lite` / `muse_video_2`) output already final-ready for social/web delivery?

**Failure Triage Rule:** If ANY gate fails in Tier 2, DO NOT re-roll the exact same prompt! Diagnose the root cause (competing camera moves, overcrowded frame, missing keyframe anchor), fix the prompt text first, and re-quote Tier 2 (`$0.068`–`$0.33`).

## 5. Prompt Engineering Anatomy for Clean Draft-to-Master Parity

- **Deterministic Anchoring:** Always feed the exact same approved Tier 1 `imageUrls` into BOTH the Tier 2 Draft and the Tier 3 Master so lighting, face, and layout stay identical across resolutions.
- **Freeze What Works:** When moving from Tier 2 to Tier 3, change `resolution` ONLY — never rewrite five adjectives simultaneously unless deliberately fixing a diagnosed defect.
- **Optional 4K Still Pre-Pass:** Before promoting a closeup hero still into a Tier 3 `1080p` render, run `image_upscale` on the Tier 1 keyframe so micro-detail survives upscaling cleanly.

## 6. Anti-Drift & Cost Guardrails

- [ ] **Never Re-Roll Identical Failing Prompts:** Max 1 identical retry only if a transient glitch occurred; otherwise mutate the prompt diagnosis first.
- [ ] **Cap Draft Iterations:** Set a hard ceiling of 2 drafts per shot (`$0.136` on `vivix_w12` or `$0.66` on `kling45` 480p); if a shot still misses on attempt 2, simplify the choreography or split into two cleaner cuts.
- [ ] **Zero Penalty on Provider Failures:** `aiboom.ai` provides **100% auto-refund on failed renders** plus an **eternal USD wallet** (unused balance never expires at month-end, unlike `$59/mo` subscriptions that force you to burn credits before reset).
- [ ] **Always Show Cumulative Spend:** After every Tier 2/Tier 3 completion, print a 1-line running tally (`Spent so far: $X.XX / Budget cap: $Y.YY`) so the director always stays in full control.
