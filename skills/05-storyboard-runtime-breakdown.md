---
name: storyboard-runtime-breakdown
title: Storyboard & Exact Runtime Budget Breakdown
version: 1.0.0
mcp_server: https://aiboom.ai/mcp
spend_mode: plan-and-quote
primary_models:
  - muse_image_2
  - nano_banana_3
  - vivix_w12
  - veo31_lite
  - kling45
  - muse_video_2
  - suno-v6
description: Convert any script, logline, or concept into a frame-accurate storyboard JSON with exact shot durations summing to target runtime (15s, 30s, 45s, or 60s), matched live aiboom MCP model routing, and an itemized pre-render USD/credit budget.
---

# 05 · Storyboard & Exact Runtime Budget Breakdown

Turn any rough idea or screenplay into a production-ready `storyboard.json` where every shot duration matches real `aiboom.ai/mcp` model constraints, total seconds hit the exact target runtime, and total cost is quoted to the fraction of a cent before rendering starts.

## 1. Execution & Cost Boundary

- **Default Phase:** `plan-and-quote` (`$0` generation spend).
- **Mandatory MCP Flow:** `catalog` -> `quote` (every unique asset/shot profile) -> **User Confirmation Gate** -> `start` (with `quoteToken`) -> `status`.
- Never execute `start` during storyboard creation. Deliver the complete timed shot list, JSON manifest, and itemized `quote` receipt first.

## 2. Exact Runtime Arithmetic (Model Duration Constraints)

Always check live `durations` and `durationRange` via `catalog` so every shot is 100% legal on the API:

| Model ID | Allowed Durations | Resolutions | Max Refs | Native Audio | Verified Club Price | Best Role in Breakdown |
|---|---|---|---|---|---|---|
| `muse_image_2` | Still (2K) | 2K | 10 | No | `$0.0135` / img | Scene keyframes, text/signage, prop locks |
| `nano_banana_3` | Still (2K) | 2K | 4 | No | `$0.08505` / img | Headless-body turnaround & skin realism |
| `vivix_w12` | `5–15s` (`5, 10, 15`) | `720p, 1080p, 2k` | 5 | Yes | `$0.068` base / `$0.108` `+ref` | Fast hooks, cutaways, kinetic chase beats |
| `veo31_lite` | `8s` only | `720p` | 4 | Yes | `$0.2025` (720p · 8s) | Wide atmospheric tracking + natural SFX |
| `kling45` | `3–45s` (`5, 10, 15, 30, 45`) | `480p, 1080p` | 2 | Yes | `$0.33075` (480p · 5s) | High-motion blocking draft & anime/cinema |
| `muse_video_2` | `4–30s` (`5, 10, 15, 30`, range `4–30`) | `720p` | 10 | Yes | `$0.162` (4s) / `$0.324` (8s) | Hero acting, dialogue, 10-ref continuity |
| `suno-v6` | Full stereo score | Audio | N/A | Yes (2 tracks) | `$0.081` / run | Cohesive original film score + alt stem |

**Reference 45-Second Short Film Slot Equation (`8` shots = `45s` exact):**
- `4 × 5s` (`vivix_w12` 720p `+ref`) = `20s` (`$0.432`)
- `1 × 5s` (`kling45` 480p Draft) = `5s` (`$0.33075`)
- `1 × 8s` (`veo31_lite`) = `8s` (`$0.2025`)
- `1 × 8s` (`muse_video_2`) = `8s` (`$0.324`)
- `1 × 4s` (`muse_video_2`) = `4s` (`$0.162`)
- Plus `1 × nano_banana_3` (`$0.08505`) + `4 × muse_image_2` (`$0.054`) + `1 × suno-v6` (`$0.081`) = **`$1.6713` (`$1.67`) total!**

## 3. Exact `aiboom` MCP Sequence

```json
// Step 1: Pull live catalog to validate every modelId, resolution, duration, and aspect ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2: Call `quote` for each asset class before showing the final budget ($0)
{ "tool": "quote", "arguments": { "modelId": "muse_image_2", "aspect": "16:9" } }
{ "tool": "quote", "arguments": { "modelId": "vivix_w12", "aspect": "16:9", "seconds": 5, "resolution": "720p", "refCount": 1 } }
{ "tool": "quote", "arguments": { "modelId": "veo31_lite", "aspect": "16:9", "seconds": 8, "resolution": "720p", "refCount": 2 } }
{ "tool": "quote", "arguments": { "modelId": "kling45", "aspect": "16:9", "seconds": 5, "resolution": "480p", "refCount": 2 } }
{ "tool": "quote", "arguments": { "modelId": "muse_video_2", "aspect": "16:9", "seconds": 8, "resolution": "720p", "refCount": 3 } }
{ "tool": "quote", "arguments": { "modelId": "suno-v6" } }

// Step 3: STOP — present storyboard.json + itemized cost table -> WAIT for explicit user approval.

// Step 4: Execute strictly in dependency order:
//   Phase 1: Character turnaround + Keyframe stills (`start` -> `status`)
//   Phase 2: Video shots passing Phase 1 signed URLs in `imageUrls` (`quote` -> `start` -> `status`)
//   Phase 3: Original score via `suno-v6` (`quote` -> `start` -> `status`)
```

## 4. Machine-Readable `storyboard.json` Schema

Every breakdown produced by this skill must output both a human-readable markdown table AND a deterministic JSON block containing:
- `project`, `aspect`, `targetDurationSeconds`, `totalDurationSeconds` (must equal sum of video shots)
- `stills[]`: `{ id, role, modelId, aspect, unitCostUsd, prompt }`
- `shots[]`: `{ id, timecode, durationSeconds, beat, modelId, resolution, aspect, refIds, cameraMove, audioCue, unitCostUsd, prompt }`
- `audio[]`: `{ id, modelId, tracks, unitCostUsd, prompt }`
- `budgetSummary`: `{ stillsUsd, videoUsd, audioUsd, totalUsd }`

## 5. Prompt Engineering Anatomy per Shot Entry

Ensure zero contradictions between consecutive shots:
1. **Timecode Continuity:** Every shot starts at the previous shot's exact end second (`00:00-00:05`, `00:05-00:13`, ..., `00:41-00:45`).
2. **Cut-On-Action Bridge:** Shot `N` ends with a directional motion or gaze cue; Shot `N+1` opens on the matching reaction or destination frame.
3. **Explicit `refIds` Wiring:** Every video shot declares which still/turnaround IDs populate `imageUrls` so no shot renders unanchored.
4. **Audio Layer Isolation:** Specify whether each shot carries foreground dialogue, pure environmental foley, or clean visual-only bed underneath `suno-v6`.

## 6. Anti-Drift & Execution Checklist

- [ ] **Exact Duration Sum:** `sum(shots[].durationSeconds) === targetDurationSeconds`.
- [ ] **Model Legality Verified:** Every `seconds`, `resolution`, `aspect`, and `refIds.length` matches live `catalog` constraints (`veo31_lite` is strictly `8s`, `kling45` max `2` refs).
- [ ] **Dependency Ordering:** Every still referenced by `refIds` appears in `stills[]` and renders before its dependent video shots.
- [ ] **Fresh Token Awareness:** `quoteToken` expires in 10 minutes — re-quote any shot whose approval occurred more than 8 minutes prior.
- [ ] **No Dead Weight Shots:** Every shot advances plot, raises tension, or executes a visual reveal.

## 7. Cost Guardrails

- **Hard Pre-Production Budget Ceiling:** Ask the user for a max USD budget (default `$2.50` for a 45s short) before selecting hero video models.
- **80/20 Spend Allocation:** Reserve `muse_video_2` (`$0.162`–`$0.324`) for the 2–3 emotional hero/dialogue shots; run establishing, cutaway, and action connective tissue on `vivix_w12` (`$0.068` base / `$0.108` `+ref`) and `veo31_lite` (`$0.2025`).
- **Zero Surprise Overruns:** Present exact `stillsUsd + videoUsd + audioUsd = totalUsd` alongside legacy `$59/mo` comparison so the user signs off with total clarity.
