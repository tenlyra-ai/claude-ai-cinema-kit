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

## 3. Turnaround Sheet Specification & Model Routing

| Casting Use Case | Model | Club Cost | Max Refs | Why |
|---|---|---|---|---|
| **Photoreal Hero Lead (Skin/Portrait Fidelity)** | `nano_banana_3` (2K · `16:9`) | `$0.085` / sheet | 4 | Sharp micro-skin detail, natural lighting, high face lock |
| **Stylized / Anime / Prop-Heavy / Text Wardrobe** | `muse_image_2` (2K · `16:9`) | `$0.014` / sheet | 10 | Ultra-low cost, crisp badges/logos, 10-ref consistency |
| **Pre-Animation 4K Detail Boost (Optional)** | `image_upscale` (4K) | Check `quote` | 4 | Sharpens turnaround eyes & textures before hero close-ups |

**Turnaround Layout Standard (`16:9` horizontal sheet):**
- Neutral seamless `#D8D8D8` light-gray cyclorama background, even softbox lighting, zero colored gel cast, zero dramatic lens flare.
- Four aligned panels: `Full-body front view`, `Full-body 3/4 view`, `Full-body rear view`, and `Upper-chest neutral expression portrait inset`.
- Natural relaxed arms slightly away from torso so coat sleeves and silhouette read cleanly.

## 4. Exact `aiboom` MCP Sequence

```json
// Step 1: Inspect live image model specs & maxRefs ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2: Quote turnaround sheets for 2 leads ($0)
{ "tool": "quote", "arguments": { "modelId": "nano_banana_3", "aspect": "16:9" } }
{ "tool": "quote", "arguments": { "modelId": "muse_image_2", "aspect": "16:9" } }

// Step 3: Present Cast Bible + Cost Table ($0.085 / $0.014 per sheet) -> WAIT for "Approve"

// Step 4: Generate canonical turnaround sheet
{
  "tool": "start",
  "arguments": {
    "quoteToken": "<quoteToken-from-quote>",
    "prompt": "Professional film wardrobe casting turnaround sheet on clean seamless neutral light-gray cyclorama studio background, even flat softbox lighting, zero color cast. Four aligned views of the same character: full-body front view, full-body 3/4 profile view, full-body back view, and head-and-shoulders neutral portrait inset. Subject: Detective Mara Vance, mid-30s woman with weathered natural skin, wet dark chin-length bob tucked behind left ear, faint scar above right brow, wearing heavy matte charcoal wool trench coat with upturned collar, dark turtleneck, black leather gloves, holding aged brass pocket chronometer. Sharp focus, photographic wardrobe continuity reference, no text labels."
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

- [ ] **Zero Text Watermarks on Turnaround:** Prompt explicitly forbids labels ("no text labels, no arrows, no grid lines") so text never bleeds into video shots.
- [ ] **Neutral Lighting on Sheet:** Never bake neon cyan or deep shadows into a turnaround sheet — neutral softbox lighting adapts cleanly to any scene lighting.
- [ ] **Voice Profile Locked in Bible:** Document vocal pitch, tempo, accent, and delivery cue per character so native-audio video prompts (`muse_video_2`, `veo31_lite`, `kling45`) sound consistent across shots.
- [ ] **Exact `maxRefs` Guard:** Confirm `imageUrls.length <= maxRefs` from `catalog` before calling `quote` (with `refCount`) and `start`.

## 7. Cost Guardrails

- **Budget Cap for Full 2-Character Cast:** `$0.099`–`$0.170` total (`nano_banana_3` `$0.085` + `muse_image_2` `$0.014` or two `nano_banana_3` sheets).
- **Cheap Exploration First:** When exploring character look concepts (hair, wardrobe silhouettes), test 2–3 visual options on `muse_image_2` (`$0.014`/img = `$0.042` total), then lock the final photoreal hero turnaround on `nano_banana_3` (`$0.085`).
- **Approve Faces Before Video:** Never quote or launch video shots until the user explicitly signs off on the character turnaround PNGs.
