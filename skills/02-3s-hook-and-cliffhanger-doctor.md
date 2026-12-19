---
name: 3s-hook-and-cliffhanger-doctor
title: 3-Second Hook & Cliffhanger Retention Doctor
version: 1.0.0
mcp_server: https://aiboom.ai/mcp
spend_mode: plan-only-zero-spend
primary_models:
  - vivix_w12
  - muse_video_2
  - kling45
  - veo31_lite
description: Rewrite weak short-film and vertical drama openings into scroll-stopping 3-second visual hooks, eliminate pacing dead zones, and engineer episode-ending cliffhangers at $0 generation spend before quoting a single frame.
---

# 02 · 3-Second Hook & Cliffhanger Retention Doctor

Diagnose and rewrite flat openings, expository dialogue, and soft endings BEFORE spending a single cent on rendering. Designed for `9:16` vertical dramas, YouTube Shorts, Reels, and 45-second noir/thriller micro-films.

## 1. Execution & Cost Boundary

- **Default Phase:** `plan-only` (**`$0` generation spend**).
- **Allowed MCP Tools in Diagnosis Mode:** `catalog` (read-only, free) and optional `quote` (free) to price the rewritten opening/closing shots.
- **Hard Guardrail:** NEVER call `start` inside a hook rewrite session unless the user explicitly transitions to production, reviews the `quote` output, and replies "Approve".
- **Canonical Sequence When User Promotes to Render:** `catalog` -> `quote` -> **User Confirmation** -> `start` (with `quoteToken`) -> `status`.

## 2. Retention Failure Diagnostics (First 3 Seconds)

Audit every incoming script against the five retention killers:

1. **Backstory Throat-Clearing:** Openings starting with "Three years ago...", waking up in bed, or silent establishing landscapes with no conflict. Fix: enter *in media res* two seconds before impact.
2. **Invisible Stakes:** Audience cannot tell who has power and what is about to be lost within frame 1–72 (at 24 fps). Fix: put a physical contradiction inside the first frame (wedding ring dropped in rain, handcuff key slipped into coffee, ticking chronometer on bloodied platform).
3. **Passive Camera Opening:** Static wide shot with tiny unreadable actor faces. Fix: open on an extreme close-up (`ECU`) or kinetic macro insert moving immediately into the protagonist's eyes.
4. **Overwritten Dialogue:** Opening line exceeds 9 spoken words or explains what the audience can already see. Fix: trim to subtext (`<= 9` English words / `<= 14` CJK chars / `<= 7` Russian words).
5. **Polite Ending:** Scene resolves emotionally or cuts after characters walk away. Fix: cut 0.5 seconds AFTER a new irreversible fact enters the frame.

## 3. Three Proven Hook Archetypes

Always deliver three distinct rewrites so the director chooses tone before quoting renders:

| Archetype | Opening Visual (0.0s–1.5s) | Audio / Line Trigger (1.5s–3.0s) | Best Model for Shot 01 |
|---|---|---|---|
| **A · Physical Contradiction** | Macro insert of an object that should not be there | Sharp mechanical SFX + 5-word accusation | `vivix_w12` (720p · 5s · `$0.068`) |
| **B · Status Reversal** | Low-angle close-up on humiliated/trapped lead smiling calmly | Quiet, deadpan line flipping who holds leverage | `muse_video_2` (720p · 4s + audio · `$0.162`) |
| **C · Countdown / Motion Collision** | Handheld lateral whip toward closing doors or ticking signal | Breathless warning + rising industrial siren | `kling45` (480p Draft · 5s · `$0.33`) |

## 4. Exact `aiboom` MCP Cost-Preview Pattern

After delivering the 3 hook variants and revised beat sheet, optionally run read-only `catalog` + `quote` so the user sees the exact cost of testing the winning 5s hook vs 4s cliffhanger:

```json
// Step 1: Confirm live durations & nativeAudio support ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2: Quote Hook Shot 01 (cheap test) + Cliffhanger Exit Shot ($0)
{ "tool": "quote", "arguments": { "modelId": "vivix_w12", "aspect": "9:16", "seconds": 5, "resolution": "720p" } }
{ "tool": "quote", "arguments": { "modelId": "muse_video_2", "aspect": "9:16", "seconds": 4, "resolution": "720p" } }

// Step 3: STOP — present quote table and ask which Hook Variant (A, B, or C) to lock.
// Only after user says "Approve Variant B", pass quoteToken into `start` and poll `status`.
```

## 5. Prompt Engineering Anatomy for Hooks & Cliffhangers

Every rewritten Hook (Shot 01) and Cliffhanger (Final Shot) must include four concrete directives:

1. **Frame-Zero Anchor:** Describe exact visual state at `t = 0.0s` (never assume fade-in from black; AI video models waste 1.2s fading up from darkness).
2. **Interrupt Trigger at `t = 1.5s`:** Specify a crisp visual state change mid-clip (lights snap off, glass cracks, head snaps toward lens, train doors slam).
3. **Spoken Subtext Budget:** Place dialogue in quotation marks with vocal texture (`"Don't open the third vault." Whispered, dry vocal fry, zero background music swell`) for native-audio models (`muse_video_2`, `veo31_lite`, `kling45`).
4. **Cut-On-Peak Exit:** End the prompt on a held gaze, door opening, or sudden light flash so the viewer's brain cannot close the loop.

## 6. Anti-Drift & Retention Checklist

- [ ] **Zero Fade-In Waste:** Shot 01 begins mid-motion at full illumination/contrast on frame 1.
- [ ] **Escalation Cadence:** Every 5–8s beat changes status, location power, or physical proximity.
- [ ] **Spoken Line Fits Slot:** 4s clip `<= 8` words; 5s clip `<= 10` words; 8s clip `<= 18` words.
- [ ] **Visual-First Proof:** Mute the sound mentally — does the first 3 seconds still provoke a clear question?
- [ ] **Audio-Visual Contrast:** Pair quiet dialogue with harsh ambient foley (rain, fluorescent hum, train brakes) instead of generic trailer booms.
- [ ] **Zero Unplanned Spend:** No `start` call executed until the user picks a hook variant and approves the quote.

## 7. Cost Guardrails

- **Rewriting Costs `$0.00`:** Iterate scripts, pacing, and hook hooks as many times as needed in text before touching a single credit.
- **Cheap Hook A/B Testing:** When testing two competing 5s opening shots visually, quote them on `vivix_w12` (`$0.068` base / `$0.108` `+ref`) instead of jumping straight to hero models — save `muse_video_2` (`$0.162`–`$0.324`) or `kling45` 1080p for the winning concept.
- **No Sunk-Cost Prompts:** Never polish a weak opening by throwing more `1080p` retries at it; fix the first 3 seconds in markdown first.
- **Deliverable Format:** Always return (1) 3-bullet Failure Diagnosis, (2) 3 Hook Variants (`A/B/C`) with Visual + Line + SFX, (3) 1 Cliffhanger Rewrite, and (4) optional `$0` `quote` table for the chosen opener.
