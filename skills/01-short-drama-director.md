---
name: short-drama-director
title: Short Drama Showrunner (9:16 Vertical Micro-Series)
version: 1.0.0
mcp_server: https://aiboom.ai/mcp
spend_mode: confirm-before-start
primary_models:
  - muse_image_2
  - nano_banana_3
  - vivix_w12
  - veo31_lite
  - kling45
  - muse_video_2
  - suno-v6
description: Direct a 30-60 second vertical 9:16 micro-drama episode inside Claude, ChatGPT, Cursor, or Antigravity using aiboom MCP with locked cast continuity, 3-second cold-open hooks, and strict quote-before-start spend control.
---

# 01 · Short Drama Showrunner (9:16 Vertical Micro-Series)

Turn a premise, novel excerpt, or two-sentence pitch into a render-ready 30–60s vertical `9:16` micro-drama episode executed end-to-end through `https://aiboom.ai/mcp` with zero traditional NLE required for first cut.

## 1. Execution & Cost Boundary

- **Default Phase:** `plan-and-quote` (`$0` generation spend until explicit user approval).
- **Mandatory Tool Order:** `catalog` -> `quote` -> **User Confirmation Gate** -> `start` -> `status`.
- Never call `start` without a fresh single-use `quoteToken` (10-minute TTL) from `quote` and an explicit user "Approve" on the full episode budget table.
- Failed upstream renders on `aiboom.ai` automatically refund 100% — never silently re-roll on your own; report the failure and confirm any prompt adjustment first.

## 2. Five-Act Micro-Drama Spine (45s Target)

Structure every `9:16` vertical episode into five tight dramatic beats with zero exposition filler:

| Beat | Window | Narrative Function | Default Model Route |
|---|---|---|---|
| Act 1 · Cold-Open Hook | `00:00–00:05` (5s) | Visual contradiction + sharpest line in the scene | `vivix_w12` (720p · 5s · `$0.068`) |
| Act 2 · Escalation | `00:05–00:13` (8s) | Physical status shift, prop reveal, or arrival | `veo31_lite` (720p · 8s + audio · `$0.203`) |
| Act 3 · Confrontation | `00:13–00:26` (5s + 8s) | Two-shot tension + hero acting/dialogue close-up | `kling45` (480p Draft · 5s · `$0.331`) -> `muse_video_2` (720p · 8s + audio · `$0.324`) |
| Act 4 · Reversal | `00:26–00:41` (3×5s) | Fast cutbacks, chase/physical reveal, power flip | `vivix_w12` (720p · 5s · `$0.068` × 3) |
| Act 5 · Cliffhanger | `00:41–00:45` (4s) | Unresolved mid-revelation freeze/dolly hold | `muse_video_2` (720p · 4s + audio · `$0.162`) |

## 3. Model Routing Rules (`aiboom.ai` Club Pricing)

- **Cast Anchors (Step 1):** Generate 1 turnaround sheet per speaking lead with `nano_banana_3` (2K · `$0.085`/img) before any video shot.
- **Scene Keyframes (Step 2):** Generate location & signage anchors with `muse_image_2` (2K · `$0.014`/img, up to 10 photo refs, crisp text rendering).
- **Dialogue & Acting Hero Shots:** Route to `muse_video_2` (720p · 4s `$0.162` / 8s `$0.324`, native audio + up to 10 photo refs) or `kling45` (480p Draft · 5s `$0.331` first, 1080p master only on approved takes).
- **Atmospheric B-Roll & Transitions:** Route to `vivix_w12` (`$0.068` per 5s) or `veo31_lite` (`$0.203` per 8s with native room tone & SFX).
- **Original Episode Score:** Run 1 call to `suno-v6` (`$0.081`, returns 2 stereo tracks) for cohesive tension stem + stinger.

## 4. Exact `aiboom` MCP Sequence

```json
// Step 1: Inspect live model IDs, durations, resolutions, and maxRefs ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2: Quote the lead character sheet + hero shot ($0)
{ "tool": "quote", "arguments": { "modelId": "nano_banana_3", "aspect": "16:9" } }
{ "tool": "quote", "arguments": { "modelId": "muse_video_2", "aspect": "9:16", "seconds": 8, "resolution": "720p", "refCount": 2 } }

// Step 3: Present itemized USD/credit table -> WAIT for explicit user "Approve"

// Step 4: Execute ONLY after approval using exact quoteToken
{
  "tool": "start",
  "arguments": {
    "quoteToken": "<quoteToken-from-quote>",
    "imageUrls": ["https://cdn.example.com/cast-lead-turnaround.png", "https://cdn.example.com/kf-04.png"],
    "prompt": "Vertical 9:16 handheld close-up, 50mm anamorphic. Rain-soaked woman in charcoal trench coat stops under flickering cyan neon awning, exhales visible breath mist, looks sharply camera-left and says in a steady low voice: 'You left the ledger open.' Motivated cyan key light, wet pavement bokeh, natural rain acoustics."
  }
}

// Step 5: Poll until status == completed and harvest signed URL
{ "tool": "status", "arguments": { "jobId": "<jobId-from-start>" } }
```

## 5. Prompt Engineering Anatomy (Vertical `9:16`)

Compose every shot prompt in five strict clauses (keep under 900 characters for peak adherence):

1. **Frame & Safe Zone:** `Vertical 9:16, subject eyes in upper-middle third (keep bottom 22% clear for subtitles, right 15% clear for social UI).`
2. **Anchored Subject:** Reuse the exact 3 visual invariants from the casting sheet (hair, signature garment, prop) verbatim on every shot.
3. **Single Physical Action:** One concrete observable gesture per 4–8s slot (e.g., fingers sliding a brass key across wet marble) — never abstract words like "betrayed" or "dramatic".
4. **One Camera Move:** Choose strictly ONE trajectory (`slow dolly-in`, `static tripod lock`, `lateral tracking left-to-right`) — never stack crane + whip-pan + zoom.
5. **Motivated Light & Native Audio:** Name the real light fixture, color temperature, and exact spoken line + ambient bed (`"Line here." Room tone: distant subway rumble and steady rain`).

## 6. Anti-Drift Continuity Checklist

Before calling `quote` on any video shot, verify all six gates:

- [ ] **180-Degree Axis Locked:** Speaker A always faces screen-right; Speaker B always faces screen-left across reverse cuts.
- [ ] **Wardrobe Invariants Verbatim:** Same coat fabric, collar state, wetness, and hero prop across all shots in the same scene.
- [ ] **Reference Budget Respected:** `imageUrls.length <= maxRefs` (`kling45` max 2, `veo31_lite` max 4, `vivix_w12` max 5, `muse_video_2` max 10).
- [ ] **Subtitle & UI Safe Zone:** No critical props or facial expressions buried inside the bottom 22% of the `9:16` frame.
- [ ] **Dialogue Timing:** Spoken line fits naturally inside the slot (`<= 9` words for 4–5s, `<= 18` words for 8s).
- [ ] **Cliffhanger Exit:** Final shot ends mid-action or mid-revelation without resolving the core question.

## 7. Cost Guardrails

- **Target Episode Cap:** `$2.00–$3.50` total Club spend for a complete 45s vertical episode (casting + keyframes + 8 video shots + Suno V6 score).
- **Draft-First Discipline:** Validate risky physical choreography on `vivix_w12` (`$0.068` base / `$0.108` `+ref`) or `kling45` 480p Draft (`$0.331`) before committing `muse_video_2` 8s (`$0.324`) or `kling45` 1080p renders.
- **Batch Confirmation Rule:** Group all quotes into a single markdown budget table so the user approves once per production stage (Stage A: Stills, Stage B: Drafts, Stage C: Hero Shots + Score).
- **No Unapproved Retries:** If a take drifts visually, diagnose the prompt defect first (check `03-cinematic-shot-and-camera-grammar.md`) and re-quote before calling `start` again.
