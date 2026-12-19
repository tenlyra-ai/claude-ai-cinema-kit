---
name: one-shot-muse-cinema
title: One-Shot Meta Muse Video 2.0 Cinema Director
version: 1.0.0
mcp_server: https://aiboom.ai/mcp
spend_mode: confirm-before-start
primary_models:
  - muse_image_2
  - muse_video_2
  - nano_banana_3
  - suno-v6
description: Direct unbroken single-take 4s to 30s cinema scenes in Meta Muse Video 2.0 via aiboom MCP, leveraging up to 10 simultaneous reference images, native spatial dialogue and foley, and continuous choreography with zero cuts.
---

# 07 · One-Shot Meta Muse Video 2.0 Cinema Director

Exploit Meta Muse Video 2.0's signature superpower — continuous `4–30s` single-take generation with native audio AND up to `10` simultaneous photo references — to direct unbroken Steadicam "oners" that feel like live-action cinema instead of stitched 3-second clips.

## 1. Execution & Cost Boundary

- **Default Phase:** `plan-and-quote` (`$0` generation spend).
- **Mandatory MCP Flow:** `catalog` -> `quote` -> **User Confirmation Gate** -> `start` (with `quoteToken`) -> `status`.
- **Duration Discipline:** Because `muse_video_2` bills linearly by second (`720p · 4s = $0.162`, `720p · 8s = $0.324`), ALWAYS validate staging and look with `$0.0135` `muse_image_2` stills and a `4s` proof take BEFORE quoting an `8s–30s` continuous oner.

## 2. When to Choose a Muse 2.0 One-Shot vs Multi-Cut Edit

| Scene Requirement | Best Choice | Why |
|---|---|---|
| Unbroken confrontation, hallway walk-and-talk, or dramatic reveal with crisp spoken lines | **`muse_video_2` One-Shot** (`4s` `$0.162` / `8s` `$0.324`) | Zero cut seams, native synchronized acoustics, up to 10 photo refs lock cast + room + props simultaneously |
| Fast action montage with 6 different locations | Multi-cut (`vivix_w12` `$0.068` + `veo31_lite` `$0.203`) | Cheaper per second and natural editorial rhythm across cuts |
| Crisp on-screen signage, documents, QR codes, or labels inside the shot | **`muse_image_2` (`$0.014`) -> `muse_video_2`** | Meta Muse Image 2.0 locks exact typography cleanly before motion begins |

## 3. The 10-Reference Packing Strategy (`imageUrls`)

`muse_video_2` accepts up to `10` HTTPS reference images (`maxRefs: 10`). Pack references intentionally — never dump random images:

1. **`imageUrls[0]` — Opening Frame Keyframe (`muse_image_2` `$0.014`):** Sets exact framing, lens distortion, lighting temperature, and initial actor position at `t = 0.0s`.
2. **`imageUrls[1]` — Lead Character Turnaround (`nano_banana_3` `$0.085`):** Locks lead face, hair, and wardrobe from all angles as the camera orbits or tracks.
3. **`imageUrls[2]` — Secondary Character Turnaround (optional):** Locks scene partner so faces never swap mid-oner.
4. **`imageUrls[3..5]` — Hero Props & Architecture Anchors (`muse_image_2` `$0.014` each):** Specific readable neon sign, vintage car interior, briefcase interior, or desk object revealed mid-shot.
5. **Sweet Spot:** `2–5` tightly curated references deliver higher adherence and cleaner motion than saturating all `10` slots with redundant angles.

## 4. Exact `aiboom` MCP Sequence

```json
// Step 1: Verify muse_video_2 durationRange (4-30s), resolutions (720p), maxRefs (10) ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2: Quote opening keyframe ($0.0135) + 8-second Muse Video 2.0 oner ($0.324) ($0)
{ "tool": "quote", "arguments": { "modelId": "muse_image_2", "aspect": "16:9" } }
{ "tool": "quote", "arguments": { "modelId": "muse_video_2", "aspect": "16:9", "seconds": 8, "resolution": "720p", "refCount": 3 } }

// Step 3: Show combined cost ($0.0135 + $0.324 = $0.3375) + choreography beats -> WAIT for "Approve"

// Step 4: Render keyframe first (`start` -> `status`), then launch continuous oner
{
  "tool": "start",
  "arguments": {
    "quoteToken": "<quoteToken-for-muse_video_2>",
    "imageUrls": [
      "<signed-url-opening-keyframe>",
      "<signed-url-mara-turnaround>",
      "<signed-url-chronometer-prop>"
    ],
    "prompt": "Unbroken 8-second single-take Steadicam cinema shot, 16:9 widescreen, 40mm anamorphic lens, zero cuts. 0.0-2.5s: Camera glides slowly forward under flickering cyan transit kiosk overhang as Detective Mara Vance (charcoal wool trench coat, wet dark bob) steps out of rain shadow into half-profile. 2.5-5.5s: She lifts an aged brass pocket chronometer into the cyan key light and speaks calmly with natural breath mist: 'You left the clock running in Sector Four.' 5.5-8.0s: Camera settles into tight close-up as her eyes lock dead-center past the lens; distant commuter train horn echoes across wet concrete. Native rain acoustics, wet coat rustle, zero background music."
  }
}

// Step 5: Poll `status` until finished
{ "tool": "status", "arguments": { "jobId": "<jobId-from-start>" } }
```

## 5. Time-Sliced One-Shot Prompt Anatomy

Write every `muse_video_2` prompt as explicit second-by-second choreography so pacing never stalls or rushes:

- **Header:** `Unbroken <N>-second single-take <rig> shot, <aspect>, <lens>, zero cuts, continuous physical motion.`
- **Time Slices:** Break `4s` into 2 slices (`0.0–2.0s`, `2.0–4.0s`) and `8s` into 3 slices (`0.0–2.5s`, `2.5–5.5s`, `5.5–8.0s`).
- **Spatial Camera Path:** Describe ONE smooth continuous camera arc (`slow forward push-in settling to stillness` or `continuous 90-degree semicircle glide from profile to frontal close-up`).
- **Native Audio Script:** Wrap exact spoken words in single quotes with delivery cues (`calm, unhurried, quiet authority`), list two concrete environmental foley layers, and write `zero background music` when mixing an external `suno-v6` (`$0.081`) score cleanly underneath.

## 6. Anti-Drift Continuity Checklist

- [ ] **Explicit "Zero Cuts" Directive:** Always state `unbroken single take, zero cuts` so the model does not insert an unwanted mid-clip edit.
- [ ] **4s Proof Before Long Takes:** Never jump straight to a `15s` or `30s` take without validating the lighting, face lock, and voice tone in a `4s` (`$0.162`) or `8s` (`$0.324`) run.
- [ ] **Dialogue Pacing Check:** `4s` = max `8` words; `8s` = max `18` words; include a `1.0s` natural silence beat at start or end for edit-friendly tails.
- [ ] **Readable Prop Anchor:** If text/watch face/badge appears close-up, generate a dedicated `$0.014` `muse_image_2` reference image and attach it in `imageUrls`.

## 7. Cost Guardrails

- **Surgical Hero Placement:** Reserve `muse_video_2` (`$0.162` 4s / `$0.324` 8s) for the centerpiece acting beat and final reveal — not generic B-roll.
- **Ultra-Cheap Pre-Visualization:** Generate 3–4 lighting/framing variants on `muse_image_2` (`$0.0135` × 4 = `$0.054`) to lock composition before spending `$0.162`–`$0.324` on video.
- **Always Quote Exact `seconds` and `refCount`:** Pass exact `seconds` and `refCount` to `quote` every time so the user approves the precise server price before `start`.
