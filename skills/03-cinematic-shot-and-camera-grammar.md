---
name: cinematic-shot-and-camera-grammar
title: Cinematic Shot Designer & Camera Grammar Engine
version: 1.0.0
mcp_server: https://aiboom.ai/mcp
spend_mode: plan-and-quote
primary_models:
  - muse_image_2
  - nano_banana_3
  - veo31_lite
  - muse_video_2
  - kling45
  - vivix_w12
description: Translate rough story beats or vague emotional descriptions into camera-ready cinematography prompts specifying focal length, motivated lighting, physical blocking, and single-axis camera moves calibrated for aiboom MCP models.
---

# 03 · Cinematic Shot Designer & Camera Grammar Engine

Replace generic AI buzzwords ("cinematic", "epic", "ultra-realistic", "sad") with concrete optical, lighting, and blocking instructions that Meta Muse Video 2.0, Kling 4.5, Veo 3.1 Lite, and Vivix W1.2 execute reliably on the first take.

## 1. Execution & Cost Boundary

- **Default Phase:** `plan-and-quote` (`$0` generation spend).
- **Mandatory MCP Flow:** `catalog` -> `quote` -> **User Confirmation Gate** -> `start` (with `quoteToken`) -> `status`.
- Never execute `start` automatically after rewriting prompts; return the finished Keyframe Prompt + Motion Prompt + `quote` estimate and ask for explicit approval.

## 2. Deliverable Triage (Confirm Scope First)

Identify which artifact the user needs before drafting:

1. **Keyframe Still Prompt (`image`):** Optical composition, lens focal length, motivated key/fill/rim light, surface micro-texture, and negative drift exclusions for `muse_image_2` (`$0.014`) or `nano_banana_3` (`$0.085`).
2. **Single Motion Shot (`video`):** Frame-0 anchor + physical subject micro-action + ONE primary camera trajectory + native audio direction (`4s`, `5s`, or `8s`).
3. **3–6 Shot Continuity Sequence:** Shot-size ladder (`WS -> MS -> OTS -> CU -> ECU`), locked 180-degree screen axis, matched eye-lines, and cut-on-action triggers.
4. **Broken-Take Diagnosis:** Diagnose why a prior render warped faces, drifted camera speed, or looked plastic, then deliver a drop-in surgical rewrite.

## 3. Emotion-to-Camera Translation Matrix

Never prompt an emotion label — prompt the physical optics that induce that emotion:

| Abstract Intent | Shot Scale & Lens | Motivated Light & Palette | Single Camera Trajectory | Physical Subject Cue |
|---|---|---|---|---|
| Dread / Suspicion | Tight `MS` / `OTS`, `85mm` shallow DoF | Flickering cold fluorescent overhead (`5600K`) + deep unlit doorway behind | Imperceptible slow dolly-in (`0.2 m/s`) | Shoulders rigid, eyes flicking off-axis, fingers hovering near coat pocket |
| Isolation | Wide `EWS`, `24mm` rectilinear | Single warm sodium streetlamp (`2700K`) pooling on wet asphalt, cyan mist | Locked static tripod frame | Tiny silhouette motionless as passing train light sweeps across frame |
| Urgency / Panic | Chest-up `MCU`, `35mm` handheld | Harsh strobing amber hazard beacon reflecting off wet glass | Lateral handheld tracking alongside subject | Sharp breathing mist, coat hem whipping back, glancing over shoulder |
| Dominance / Power | Low-angle `MS`, `28mm` tilted slightly up | Strong backlit rim through rain haze, face 60% in shadow | Slow controlled crane/pedestal rise | Unhurried posture, deliberate slow turn of chin toward lens |
| Intimacy / Confession | Close-up `CU`, `50mm` T1.8 | Soft tungsten practical lamp off camera-left (`3200K`), subtle catchlight | Gentle push-in settling to stillness | Micro-pause before speaking, subtle swallow, moisture on lower eyelid |

## 4. Model Routing by Optical Complexity

- **Crisp Signage, Reflections & Multi-Ref Keyframes:** `muse_image_2` (2K · `$0.014`, up to 10 refs).
- **Photorealistic Skin Texture, Fabric & Portrait Keyframes:** `nano_banana_3` (2K · `$0.085`, up to 4 refs).
- **Wide Atmospheric Tracking & Environmental Physics (Rain, Fog, Headlights):** `veo31_lite` (720p · 8s + audio · `$0.203`).
- **Sustained Acting, Micro-Expressions & Multi-Ref Continuity:** `muse_video_2` (720p · 4s `$0.162` / 8s `$0.324`, up to 10 refs).
- **Fast Blocking / Kinetic Camera Choreography Drafts:** `kling45` (480p Draft · 5s + audio · `$0.33`, start + optional end keyframe) or `vivix_w12` (720p · 5s · `$0.068`).

## 5. Exact `aiboom` MCP Sequence

```json
// Step 1: Verify exact aspect ratios & resolution options ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2: Quote the Keyframe Still + Image-to-Video Motion Shot ($0)
{ "tool": "quote", "arguments": { "modelId": "muse_image_2", "aspect": "16:9" } }
{ "tool": "quote", "arguments": { "modelId": "veo31_lite", "aspect": "16:9", "seconds": 8, "resolution": "720p", "refCount": 1 } }

// Step 3: Present prompts + quote summary -> WAIT for user "Approve"

// Step 4: Render keyframe first, poll `status`, then pass returned signed URL into video `start`
{
  "tool": "start",
  "arguments": {
    "quoteToken": "<quoteToken-for-veo31_lite>",
    "imageUrls": ["<signed-url-from-muse_image_2-status>"],
    "prompt": "16:9 widescreen 35mm anamorphic lateral tracking shot moving left-to-right at walking pace. Rain-drenched elevated commuter platform at midnight. Detective in dark charcoal wool trench coat walks out from beneath a warm 2700K sodium canopy into cool cyan neon rain spill. Passing train headlights sweep across wet concrete reflections. Natural rain patter, wet footsteps, distant rail rumble."
  }
}

// Step 5: Poll `status` until finished
{ "tool": "status", "arguments": { "jobId": "<jobId-from-start>" } }
```

## 6. Prompt Engineering Anatomy (Anti-Plastic Formula)

Build every prompt in this exact six-part sequence:

1. **Aspect + Format Stock:** `16:9 widescreen, 35mm anamorphic cinema lens, subtle organic film grain, matte wet surfaces (no glossy CGI sheen).`
2. **Camera Position & Single Move:** State exact starting scale + one physical rig (`tripod`, `dolly`, `Steadicam`, `handheld`) + one direction.
3. **Subject & Micro-Blocking:** Exact posture, wardrobe texture, and physical trajectory from `t = 0s` to `t = end`.
4. **Motivated Practical Lighting:** Name practical fixtures in frame or just off-frame (`sodium-vapor canopy`, `flickering kiosk tube`, `headlight sweep`) + shadow contrast ratio.
5. **Atmospheric Depth:** Foreground/midground/background layering (`rain-beaded railing in soft foreground blur`, `steam vent drifting behind subject`).
6. **Natural Acoustic Bed (Video Only):** Concrete foley + dialogue delivery style; forbid unwanted background music when layering `suno-v6` separately.

## 7. Anti-Drift Checklist & Cost Guardrails

- [ ] **One Move Rule:** Never combine two competing camera axes (e.g., reject "orbit + crane + whip-pan" in a 5s clip).
- [ ] **Zero Vague Adjectives:** Strip "masterpiece, 8k, hyperrealistic, trending, cinematic lighting" — replace with optical lens + practical fixture.
- [ ] **Keyframe-First Lock:** Always anchor complex lighting or architecture via `muse_image_2` (`$0.0135`) before animating video (`$0.068`–`$0.331`).
- [ ] **Anti-Plastic Check:** Explicitly describe skin pores, wet hair strands, fabric creases, and imperfect reflections to defeat synthetic smoothness.
- [ ] **Quote Before Every Take:** Never generate blind; confirm every `quoteToken` budget line with the user first.
