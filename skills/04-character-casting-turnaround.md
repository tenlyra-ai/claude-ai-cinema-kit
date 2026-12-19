---
name: character-casting-turnaround
title: Character Casting & Multi-Ref Turnaround Consistency
version: 1.0.0
mcp_server: https://aiboom.ai/mcp
spend_mode: confirm-before-start
primary_models:
  - nano_banana_3
  - muse_image_2
  - muse_video_2
  - vivix_w12
  - image_upscale
description: Extract recurring cast from any script, lock three unmistakable visual invariants per actor, generate 2K multi-view turnaround sheets via Nano Banana 3 or Meta Muse Image 2.0, and wire signed reference URLs into every downstream aiboom MCP video shot.
---

# 04 · Character Casting & Multi-Ref Turnaround Consistency

Eliminate face morphing, changing jackets, and shifting hairlines across multi-shot AI films by casting every recurring character into a canonical 2K turnaround sheet BEFORE generating a single video frame.

## 1. Execution & Cost Boundary

- **Default Phase:** `plan-and-quote` (`$0` generation spend during entity extraction, invariant design, and turnaround quoting).
- **Mandatory MCP Flow:** `catalog` -> `quote` -> **User Confirmation Gate** -> `start` (with `quoteToken`) -> `status`.
- **Two-Stage Confirmation:**
  - Stage A: Extract cast bible + quote turnaround sheets (`nano_banana_3` `$0.085` or `muse_image_2` `$0.014`). Wait for user approval.
  - Stage B: Render turnaround sheets, inspect signed PNG URLs with the user, optionally run `image_upscale` (4K sharpening), and lock the approved URLs into a `CAST_LOCK` block reused by all downstream video skills.

## 2. Three-Invariant Identity Rule

Every recurring character must have **three unmistakable visual invariants** that survive wide shots, rain, and rapid motion:

1. **Head & Silhouette Anchor:** Exact age range, bone structure, hair cut/length/parting, and facial hair or eyewear (e.g., `mid-30s woman, sharp jawline, wet dark chin-length bob tucked behind left ear, faint silver scar above right eyebrow`).
2. **Signature Garment Anchor:** Distinct silhouette, fabric texture, and color that never overlaps with another character in the same scene (e.g., `heavy matte charcoal wool trench coat with upturned collar and tarnished brass buttons`).
3. **Hero Prop / Accent Anchor:** One high-contrast recurring item (`aged brass pocket chronometer on short chain` or `brushed titanium briefcase with single amber LED latch`).

**Contrast Rule:** Never dress two leads in the same silhouette + color family. If Lead A wears matte dark charcoal, dress Lead B in pale slate gray or weathered oxblood leather so multi-ref models never blend identities.

## 3. Turnaround Sheet Specification, Headless-Body Rule & Video ID

| Casting Use Case | Model | Club Cost | Max Refs | Why |
|---|---|---|---|---|
| **Photoreal Hero Lead (Skin/Portrait Fidelity)** | `seedream_55` (2K) / `flux_kontext_pro` (1K) + `image_upscale` (4K) | Check `quote` | 4 | Natural asymmetrical skin texture; add `image_upscale` when 4K detail is needed |
| **Rapid Casting Exploration (Faces/Outfits)** | `muse_image_2` (2K · `16:9`) | `$0.014` / sheet | 10 | Ultra-low cost exploration (10–20 look variants for pennies) |
| **Video Character Sheet (Video ID · Voice + Acting)** | `happywan` (`1080p` · 5–10s) | Check `quote` | 4 | Locks voice timbre, laugh, facial dynamics, and 360-degree silhouette |
| **Stylized / Anime / Prop-Heavy Wardrobe** | `nano_banana_3` (`16:9` 2K) | `$0.085` / sheet | 4 | Crisp logos, props, and stylized turnarounds |

**Anti-Drift 3-Panel Static Layout (`16:9` on Seamless `#808080` Neutral Gray):**
- **Panel 1 (Close-Up Face):** High-res portrait with directional motivated light and subtle natural facial asymmetry (avoid flat lighting and blown forehead hotspots).
- **Panels 2 & 3 (Full-Body Front & Back — HEADLESS / NECK-DOWN CROP):** Crop or omit the head on wide full-body panels so downstream video models read face identity from **strictly ONE high-resolution face** instead of drifting toward low-res wide heads. Avoid thin striped fabrics (triggers moire shimmer).
- **2-Panel Video ID Upgrade (Lead Characters):** Generate a 2-panel gray-background video clip (`HappyWan 1080p`): Panel 1 = close-up speaking a short in-character line; Panel 2 = full-body **silent** 360-degree turn.
- **Immutable Base-Layer Rule (Strict 1-Pass Edits):** Never re-edit an already edited character sheet. Every state variant (`Hero_base`, `Hero_wet`, `Hero_scar`, `Hero_office`) must branch cleanly from the untouched original base image; composite surgical wardrobe edits as a mask over the untouched original face.
- **Creatures & Hero Props ("Boring Flash Photo" Rule):** Sculpt anatomy in monochrome gray clay first, then pair with real face/material swatches and composite as a plain straight-on hard-flash studio makeup test on gray paper (hard shadow proves real volume and eliminates CG plastic).

## 4. Exact `aiboom` MCP Sequence

```json
// Step 1: Inspect live image model specs & maxRefs ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2: Quote turnaround sheets for 2 leads ($0)
{ "tool": "quote", "arguments": { "modelId": "nano_banana_3", "aspect": "16:9" } }
{ "tool": "quote", "arguments": { "modelId": "muse_image_2", "aspect": "16:9" } }

// Step 3: Present Cast Bible + Cost Table ($0.085 / $0.014 per sheet) -> WAIT for "Approve"

// Step 4: Generate canonical 3-panel headless-body turnaround sheet on #808080 gray
{
  "tool": "start",
  "arguments": {
    "quoteToken": "<quoteToken-from-quote>",
    "prompt": "Three-panel cinema wardrobe sheet on flat neutral #808080 mid-gray cyclorama background, directional key lighting with natural skin pores and subtle facial asymmetry, zero color cast. Left two panels: neck-down headless full-body front view and neck-down headless full-body rear view showing silhouette and garments only (omit heads completely on wide body panels). Right panel: single high-resolution close-up portrait of Detective Mara Vance, mid-30s woman with natural skin texture, dark chin-length bob tucked behind left ear, faint scar above right brow. Wearing matte charcoal wool trench coat, dark turtleneck, leather gloves, holding aged brass chronometer. No text labels, no arrows, no grid lines."
  }
}

// Step 5: Poll `status` -> copy returned signed PNG URL into CAST_LOCK
{ "tool": "status", "arguments": { "jobId": "<jobId-from-start>" } }
```

## 5. Wiring `CAST_LOCK` into Downstream Video Models

Once approved, pass the signed turnaround URL(s) via `imageUrls` respecting each model's live `maxRefs` limit:

- **`muse_video_2` (`maxRefs: 10`):** Pass up to 10 refs (`[lead_turnaround, antagonist_turnaround, scene_keyframe, prop_anchor]`) for multi-character dialogue scenes with zero face drift.
- **`vivix_w12` (`maxRefs: 5`):** Put the scene keyframe FIRST (`imageUrls[0]` = opening frame), followed by character turnaround(s).
- **`veo31_lite` (`maxRefs: 4`):** Pass `[scene_keyframe, lead_turnaround]` for wide-to-medium tracking shots.
- **`kling45` (`maxRefs: 2`):** Strictly 1–2 refs (`start_image_url` and optional `end_image_url`) — bake the cast likeness into the `muse_image_2` / `nano_banana_3` scene keyframe first, then feed that keyframe to `kling45`.

## 6. Anti-Drift Continuity Checklist

- [ ] **Zero Text Watermarks & Neutral Gray Backdrop:** Prompt explicitly forbids labels ("no text labels, no arrows, no grid lines") on `#808080` gray so nothing bleeds into scenes.
- [ ] **Single-Face Source Lock:** Confirm wide body panels are neck-down/headless so multi-ref video models anchor face identity exclusively to the high-res portrait.
- [ ] **Immutable State Versioning:** Create separate named sheets for injuries, wet/dry states, and outfits (`Hero_V1..V8`) branched strictly from the untouched base image (max 1 edit pass).
- [ ] **8-Second Consistency Gate:** Before shooting a full episode, run one cheap 8s 2-shot test (`close-up -> cut -> medium walking`, `"minimum sound effects"`) to confirm zero morphing.
- [ ] **Exact `maxRefs` Guard:** Confirm `imageUrls.length <= maxRefs` from `catalog` before calling `quote` (with `refCount`) and `start`.

## 7. Cost Guardrails

- **Budget Cap for Full 2-Character Cast:** `$0.099`–`$0.170` total (`nano_banana_3` `$0.085` + `muse_image_2` `$0.014` or two `nano_banana_3` sheets).
- **Cheap Exploration First:** When exploring character look concepts (hair, wardrobe silhouettes), test 2–3 visual options on `muse_image_2` (`$0.014`/img = `$0.042` total), then lock the final photoreal hero turnaround on `nano_banana_3` (`$0.085`).
- **Approve Faces Before Video:** Never quote or launch video shots until the user explicitly signs off on the character turnaround PNGs.
