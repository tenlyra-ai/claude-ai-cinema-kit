---
name: anime-sakuga-action-director
title: Anime Sakuga & Kinetic Action Choreography Director
version: 1.0.0
mcp_server: https://aiboom.ai/mcp
spend_mode: confirm-before-start
primary_models:
  - muse_image_2
  - kling45
  - vivix_w12
  - muse_video_2
  - suno-v6
description: Direct high-impact anime sakuga duels, impact frames, smear motion, and multi-beat combat sequences through aiboom MCP using Meta Muse Image 2.0 cel keyframes, Kling 4.5 480p draft choreography passes, and locked line-weight discipline.
---

# 06 · Anime Sakuga & Kinetic Action Choreography Director

Direct studio-grade 2D anime combat, pursuit, and power-release sequences (`16:9` theatrical or `9:16` vertical anime shorts) without off-model faces, melted limbs, or stiff slideshow motion.

## 1. Execution & Cost Boundary

- **Default Phase:** `plan-and-quote` (`$0` generation spend).
- **Mandatory MCP Flow:** `catalog` -> `quote` -> **User Confirmation Gate** -> `start` (with `quoteToken`) -> `status`.
- **Two-Pass Action Rule:** Always draft high-velocity choreography in `kling45` `480p` (`$0.33` / 5s) or `vivix_w12` `720p` (`$0.068` / 5s) first. Never promote a fight cut to `kling45` `1080p` until the limb arcs, contact beats, and camera whip pass inspection.

## 2. Three-Beat Sakuga Physics Grammar

AI video fails on fight scenes when prompts ask for "epic fast sword fight." Break every 5-second combat slot into a strict **Anticipation -> Impact -> Follow-Through** triad:

| Beat Window | Sakuga Principle | Exact Visual Direction |
|---|---|---|
| `0.0s–1.4s` | **Anticipation (Tame)** | Coiled stance, weight dropped low, blade/fist drawn behind center of mass, fabric pulled taut by wind before release |
| `1.4s–2.8s` | **Contact & Impact Frame (Tsume)** | Two-frame stark black-and-white flash silhouette on clash, directional smear arc across weapon path, radial shockwave dust ring |
| `2.8s–5.0s` | **Follow-Through & Recoil** | Sliding heel skid sparks across wet asphalt, hair/cape snapping forward from momentum, camera settling into tight low-angle hold |

## 3. Model Routing for Anime Production (`aiboom.ai` Club)

- **Start + End Keyframe Anchors (`muse_image_2` · `$0.014`):** Generate BOTH the opening stance (`KF-START`) and final landing pose (`KF-END`) in locked cel style (`16:9` or `9:16`). Because `kling45` accepts `maxRefs: 2` (`start_image_url` + `end_image_url`), pairing two `$0.014` frames forces exact silhouette continuity across an entire 5s stunt!
- **Hero Sakuga Choreography (`kling45`):** Start at `480p` (`$0.33` / 5s + audio) with `imageUrls: [start_url, end_url]`. Kling 4.5 supports `3–45s` and excels at anime timing, smears, and native battle Foley/dialogue. Promote ONLY winning takes to `1080p`.
- **Speed-Lines, Reaction Cuts & Debris Inserts (`vivix_w12` · `$0.068` / 5s):** Ideal for 5s eye-narrowing close-ups, energy charge cutaways, and footwork slides at a fraction of hero cost.
- **Sustained Character Monologue + Action (`muse_video_2` · `$0.162` 4s / `$0.324` 8s):** Up to 10 photo refs keep intricate armor, scarves, and emblems rock-solid during dramatic dialogue beats.
- **Anime OST Battle Track (`suno-v6` · `$0.081`):** Generate 2 stereo orchestral-rock / synth-taiko stems in one call.

## 4. Exact `aiboom` MCP Sequence

```json
// Step 1: Confirm live anime-capable models, maxRefs, and 480p/1080p support ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2: Quote Start Keyframe + End Keyframe + Kling 4.5 480p Draft ($0)
{ "tool": "quote", "arguments": { "modelId": "muse_image_2", "aspect": "16:9" } }
{ "tool": "quote", "arguments": { "modelId": "muse_image_2", "aspect": "16:9" } }
{ "tool": "quote", "arguments": { "modelId": "kling45", "aspect": "16:9", "seconds": 5, "resolution": "480p", "refCount": 2 } }

// Step 3: Present total draft cost ($0.014 + $0.014 + $0.330 = $0.358) -> WAIT for "Approve"

// Step 4: Render start & end keyframes via `start` -> `status`, then pass BOTH URLs to `kling45`
{
  "tool": "start",
  "arguments": {
    "quoteToken": "<quoteToken-for-kling45-480p>",
    "imageUrls": ["<signed-url-kf-start>", "<signed-url-kf-end>"],
    "prompt": "High-budget 2D Japanese anime sakuga action cut, crisp dark ink linework, flat two-tone cel shading, anamorphic rain sparks. 0.0-1.5s: Swordsman in torn indigo haori drops into crouched iaido draw stance on rain-slicked rooftop, wind whipping scarf left. 1.5-2.8s: Explosive forward dash with white motion-smear arc and brief high-contrast black-and-white impact frame as blade parries flying steel shards. 2.8-5.0s: Dynamic low-angle tracking skid to halt, boots throwing rain spray, coat snapping into resting silhouette. Sound: crisp steel ring, thunderous wind rush, rain hiss."
  }
}

// Step 5: Poll `status`, review 480p motion physics, and ONLY quote `1080p` if timing locks
{ "tool": "status", "arguments": { "jobId": "<jobId-from-start>" } }
```

## 5. Prompt Engineering Anatomy (Cel & Line-Weight Lock)

Every anime keyframe and video prompt MUST declare a locked art-style header verbatim:

1. **Linework & Shading Lock:** `Hand-drawn 2D Japanese theatrical anime cel style, clean variable-weight dark ink outlines, hard two-tone shadow planes, painted gouache sky/architecture background (no 3D CGI plastic shading, no airbrushed semi-realism).`
2. **Silhouette & Weapon Geometry:** Name exact weapon length, grip hand (right vs left), and color contrast against background so limbs never swap mid-swing.
3. **Explicit Impact Physics:** Specify `directional motion smear`, `two-frame monochrome impact flash`, `Yutapon debris cubes`, and `secondary cloth/hair lag`.
4. **Single Tracking Camera:** `Low-angle tracking camera sweeping laterally with the dash` — never mix spinning 360 orbit with zoom-out in one 5s cut.

## 6. Anti-Drift Continuity Checklist

- [ ] **Start + End Keyframe Bookends:** Complex combat leaps use BOTH `imageUrls[0]` (start) and `imageUrls[1]` (end) on `kling45`.
- [ ] **No Style Drift to 3D CGI:** Every prompt explicitly rejects 3D render/Unreal/airbrush shading and preserves hard cel shadow edges.
- [ ] **Weapon Hand Lock:** Same hand holds the weapon in `KF-START`, `KF-END`, and motion text.
- [ ] **Max Two Combatants per Cut:** Never put 5 simultaneous fighters into one 5s clip — split clashes into `1v1` cuts joined by reaction inserts (`vivix_w12` `$0.068`).
- [ ] **Screen-Direction Momentum:** If Hero dashes left-to-right in Cut 1, Cut 2 continues left-to-right until an explicit impact reversal.

## 7. Cost Guardrails

- **Draft-Before-Master Rule:** Testing 3 fight blocking variations at `kling45` `480p` (`3 × $0.33 = $0.99`) vs blind `1080p` retries saves ~75% of render spend immediately.
- **Cheap Bookends:** Always generate two `$0.014` `muse_image_2` keyframes (`$0.028` total) before spending `$0.33` on a `kling45` motion shot — start+end anchoring doubles first-take hit rate.
- **100% Auto-Refund Safety:** Upstream failures on `aiboom.ai` refund automatically; log failed job IDs and refine overly crowded choreography prompts before re-quoting.
