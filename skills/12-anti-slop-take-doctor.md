---
name: anti-slop-take-doctor
title: Anti-Slop Take Doctor (3-Tier Triage & Surgical Frame-Fix Loop)
version: 1.0.0
mcp_server: https://aiboom.ai/mcp
spend_mode: plan-and-quote
primary_models:
  - seedream_55
  - nano_banana_3
  - muse_image_2
  - happywan
  - kling45
description: Diagnose why an AI still or video take looks fake using the 3-Tier Slop Hierarchy (Integrity -> Logic -> Cinema), audit reference assets before rewriting prompts, run surgical Frame-Fix Loops for garbled text, and repair single defects with minimal credit burn via aiboom MCP.
---

# 12 · Anti-Slop Take Doctor (3-Tier Triage & Surgical Frame-Fix Loop)

What separates cinema-grade AI filmmaking from generic AI slop is diagnostic taste: naming the exact defect, isolating its root cause, and changing **strictly ONE variable at a time** instead of blind re-rolling.

## 1. Execution & Cost Boundary

- **Default Phase:** `plan-only` (`$0` spend during visual diagnosis, reference inspection, and prompt rewrite).
- **Mandatory MCP Flow (when generating a repaired still or take):** `catalog` -> `quote` -> **User Confirmation Gate** -> `start` (with `quoteToken`) -> `status`.
- **Anti-Blind-Retry Gate:** NEVER recommend re-running an unchanged prompt after a visual failure unless a transient upstream provider error occurred (which auto-refunds 100% on `aiboom.ai`).

## 2. The 3-Tier Slop Hierarchy (ALWAYS Fix Bottom-Up)

If a lower tier is broken, cinematic aesthetics cannot rescue the shot. Audit strictly from Tier 1 upward:

| Tier | Layer | Concrete Failure Symptoms | Required Fix |
|---|---|---|---|
| **Tier 1 (Base)** | **Integrity** | Morphing limbs/faces, clipping physics, scale jumps, frozen mid-air motion, dropped frames | Reject take; tighten asset sheet/previs OR trim dropped frames cleanly on edit timeline |
| **Tier 2 (Mid)** | **Logic & Continuity** | Missing injury/scar/backpack between cuts, seat swaps, passenger-vs-driver door confusion, garbled signage, hallucinated extra props | **Audit reference images FIRST** (e.g. wrong-side steering wheel); create updated state sheet (`Hero_scar`); run Frame-Fix Loop |
| **Tier 3 (Top)** | **Cinema & Taste** | Unmotivated flat fill light, neon/cyberpunk cliché, plasticky smooth skin, oversharpened synthetic crispness, mushy micro-detail, infinite focus (no DOF), dead flat acting | Swap still model/lighting, add foreground/background depth staging, inject psychological acting subtext, apply unified LUT in post |

## 3. Seven Instant "AI Slop" Visual Tells & Exact Cures

1. **Plasticky / Rubbery Skin & Symmetrical Uncanny Face:** Avoid over-smoothed default skin and head-on symmetrical portraits; specify natural skin pores, slight facial asymmetry, and directional key lighting.
2. **Oversharpened Synthetic Texture (Multi-Pass Edit Decay):** Caused by chaining 2+ sequential image-to-image edits. Enforce the **Strict 1-Pass Rule** — discard degraded edits, branch fresh from the untouched base image, and mask only the changed region.
3. **Flat Unmotivated Illumination:** Every bright patch must trace to a real fixture (window, practical lamp, sun direction) with real shadow falloff behind obstacles.
4. **Infinite Sharp Focus (Zero Depth):** Explicitly stage foreground blur elements, midground hero, and softer background depth with cinema lens cues (`50mm f/2.0`, `85mm shallow DOF`).
5. **Mushy Micro-Detail:** Zoom 200% into every location and character still BEFORE video generation — video models never fix sloppy source textures; they amplify them.
6. **Thin-Stripe Shimmer & Blown Forehead Hotspots:** Replace thin striped garments with solid matte textures and reject portraits with clipped white forehead specular highlights.
7. **Neon / Cyberpunk Default Cliché:** Unless explicitly justified by the script, strip generic cyan/magenta neon washes in favor of grounded natural daylight or motivated tungsten practicals.

## 4. Surgical Repair Protocols

- **Protocol A — Reference-Audit First:** When a prompt fix fails twice in a row (e.g., actor exits the wrong car door or product cap twists instead of flipping), inspect the attached reference image for contradictory geometry before editing prose.
- **Protocol B — Frame-Fix Loop (Garbled In-Video Text/Prop):** Extract the defective frame -> edit ONLY the misspelled panel/prop in `nano_banana_3` (`<0.1%` off-target pixel drift) or `seedream_55` preserving exact font size and optical blur -> re-attach as extra reference for one targeted retry.
- **Protocol C — Multi-Take Coverage & Early Cut:** Never re-render an entire 18-30s clip for one late artifact. Cut the clip **early** before drift appears, delete dropped frames, or splice a 2-second keeper phase from Take 2 onto Take 1.
- **Protocol D — Model-Aware Prompt Verbosity:** Reasoning-heavy models (`muse_video_2`) perform best with **short, clear intent prompts**, whereas choreography models (`seedance25`, `happywan`, `kling45`) need explicit shot sizes, blocking anchors, and `"quoted dialogue"`.

## 5. Exact `aiboom` MCP Sequence (Surgical Frame-Fix)

```json
// Step 1: Verify live editing & draft models ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2: Quote 1 targeted still repair ($0.085) + 1 cheap draft verification ($0)
{ "tool": "quote", "arguments": { "modelId": "nano_banana_3", "aspect": "16:9", "refCount": 1 } }
{ "tool": "quote", "arguments": { "modelId": "kling45", "aspect": "16:9", "seconds": 5, "resolution": "480p", "refCount": 2 } }

// Step 3: Present Root-Cause Diagnosis (Tier 1/2/3) + 1-Variable Diff + Cost -> WAIT for "Approve"

// Step 4: Execute surgical frame repair ONLY after approval
{
  "tool": "start",
  "arguments": {
    "quoteToken": "<quoteToken-for-nano_banana_3>",
    "imageUrls": ["<extracted-bad-frame-url>"],
    "prompt": "Keep 99.9% of the image identical. Repair ONLY the text on the store awning to read 'CAFE ALMATY' in exact matching font weight, perspective, shadow, and optical softness. Zero changes to people, lighting, or background."
  }
}

// Step 5: Poll status -> Verify fixed frame at 200% zoom before re-running video
{ "tool": "status", "arguments": { "jobId": "<jobId-from-start>" } }
```

## 6. Anti-Drift Continuity Checklist

- [ ] **Exact Defect Named:** Diagnosis specifies Tier (`Integrity` / `Logic` / `Cinema`) and concrete symptom, never vague "looks bad".
- [ ] **Reference Images Audited:** Confirmed attached character/location/prop sheets contain zero contradictory geometry, stripes, or duplicate wide-shot heads.
- [ ] **Strictly One Variable Changed:** Diff between failed take and retry modifies only the isolated root cause.
- [ ] **1-Pass Edit Hygiene:** Image repairs branch directly from clean original frames, never from multiply-recompressed edits.
- [ ] **Edit-Room Rescue Checked First:** Confirmed whether trimming 1-2s early or intercutting an existing alternate take solves the flaw at `$0`.

## 7. Cost Guardrails

- **Diagnosis Always Free (`$0`):** Deliver full 3-Tier triage and exact prompt diff before quoting any generation.
- **Edit Before Re-Render:** Always check if an early cut or multi-take splice fixes the shot for `$0` before spending credits on a new take.
- **Cap Surgical Retries:** Limit single-shot repairs to 1 Frame-Fix (`$0.014-$0.085`) + 1 draft take (`$0.068-$0.33`) before simplifying the shot choreography.
