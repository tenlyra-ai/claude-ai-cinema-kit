---
name: previs-3d-blocking-and-camera-map
title: 3D Clay Previs, Blocking Maps & Deterministic Camera Control
version: 1.0.0
mcp_server: https://aiboom.ai/mcp
spend_mode: confirm-before-start
primary_models:
  - muse_image_2
  - seedream_55
  - happywan
  - seedance25
  - veo31_lite
description: Eliminate AI camera roulette, seat-swapping across cuts, and wasted retries using untextured gray-clay 3D previs (Three.js or Blender), color-coded top-down blocking maps, 2-second throwaway contact shots, and Two-Halves style-swappable prompts via aiboom MCP.
---

# 11 · 3D Clay Previs, Blocking Maps & Deterministic Camera Control

Stop burning credits rolling blind text prompts for complex orbits, multi-person dialogue tables, or impossible continuous one-takes. Lock geometry and camera timing cheaply in 2D/3D blocking first, then feed photoreal references through `https://aiboom.ai/mcp`.

## 1. Execution & Cost Boundary

- **Default Phase:** `plan-and-quote` (`$0` generation spend while building the 3/4 location anchor, top-down blocking map, or interactive Three.js/Blender gray-box previs).
- **Mandatory MCP Flow:** `catalog` -> `quote` -> **User Confirmation Gate** -> `start` (with `quoteToken`) -> `status`.
- **Interactive Approval Gate:** When generating a Three.js or Blender gray-box previs, ALWAYS stop for visual director approval (*"build scene first for approval, then render playblast"*) BEFORE quoting downstream video models.

## 2. Four Proven Spatial & Camera Control Methods

Choose the lightest method that eliminates randomness for your shot:

| Method | Best For | How It Works | Cost Saved |
|---|---|---|---|
| **A. 2-Second Throwaway Contact Shot** | Multi-person rooms, bars, sofas where actors teleport left/right | Prepend a `00:00-00:02` wide establishing beat anchoring all actors + named landmarks (`Char A left by window, Char B right by lamp`), then trim the first 2s in post | Cuts multi-actor rerolls by 50%+ |
| **B. Color-Coded Top-Down Blocking Map** | Overhead rotations, 3-6 person tables, exact prop placement | Generate a top-down diagram labeling actors by color (`Orange=A left, Blue=B top, Green=C right`) + clock-face camera path (`5 o'clock -> behind red box`); declare map controls placement only, photos control appearance | Prevents seat-swapping & hallucinated extra props |
| **C. Untextured Clay 3D Previs** | Continuous oners, vertical floor-rises, robo-arm whips, drift chases, fake-mirror shots | Build simple gray primitives (cylinders/boxes) in Three.js or Blender, animate camera on an editable curve with subtle handheld drift + offset target, export `1920x1080 24fps` MP4 playblast | Locks complex moves in 1-3 takes instead of 40 blind rolls |
| **D. Circular Set Geometry** | Recurring micro-series arenas, lounges, boardrooms | Design hero recurring sets as circular/radial spaces so 360-degree camera cuts maintain identical architectural cues | Effortless continuity across 6+ episodes |

## 3. Critical Clay Previs Guardrails (Avoid Self-Sabotage)

1. **Strictly Untextured Matte Clay:** NEVER paint fake colored detail lines or surface textures onto 3D previs geometry. Video models over-constrain to fake previs lines and ignore your photoreal location reference.
2. **Direct the Previs, Not the Video Model:** If subject direction, transition speed, or camera distance feels wrong in previs v1, fix and re-render previs v2 (`$0`) before calling `start`.
3. **Block Positions Only for Dance & Crowds:** Place gray boxes to lock spacing and facing direction, but leave fluid dance/action choreography in the text prompt so movement never looks stiff.
4. **Leave Fluids Blank:** For liquid splashes/pours in commercial blockouts, leave fluid shots blank/black and let the video model simulate real fluid physics.
5. **Two-Halves Prompt ("One Edit, Three Worlds"):** Separate your prompt into **Half 1 (Immutable Structural Lock: cuts, camera path, timing)** and **Half 2 (Swappable Style Layer: genre, palette, 2D/3D/live-action)** to pitch multiple visual worlds from one locked edit.

## 4. Exact `aiboom` MCP Sequence (Separate Single-Use Token Per Asset)

```json
// Step 1: Check live model specs, resolutions, and maxRefs ($0)
{ "tool": "catalog", "arguments": {} }

// Step 2 (Asset A — 3/4 Location Still): quote -> User Approve -> start -> status
{ "tool": "quote", "arguments": { "modelId": "muse_image_2", "aspect": "16:9" } }
{ "tool": "start", "arguments": { "quoteToken": "<quoteToken-loc>", "prompt": "3/4 angle sunlit cafe corner, tall left window, brass table lamp right, natural shadows, no people." } }
{ "tool": "status", "arguments": { "jobId": "<jobId-loc>" } }

// Step 3 (Asset B — Color-Coded Blocking Map): separate quote -> User Approve -> start -> status
{ "tool": "quote", "arguments": { "modelId": "muse_image_2", "aspect": "16:9" } }
{ "tool": "start", "arguments": { "quoteToken": "<quoteToken-map>", "prompt": "Clean top-down blocking diagram: Orange circle left by window, Blue circle right by brass lamp, dashed camera arrow from 5 o'clock." } }
{ "tool": "status", "arguments": { "jobId": "<jobId-map>" } }

// Step 4 (Video Shot using both returned URLs): quote -> User Approve -> start -> status
{ "tool": "quote", "arguments": { "modelId": "happywan", "aspect": "16:9", "seconds": 10, "resolution": "480p", "refCount": 2 } }
{
  "tool": "start",
  "arguments": {
    "quoteToken": "<quoteToken-video>",
    "imageUrls": ["<url-from-jobId-loc>", "<url-from-jobId-map>"],
    "prompt": "Map controls placement only; reference photo controls appearance; colors are labels. 0-2s wide establishing lock: Orange Character A seated left by tall window, Blue Character B right by brass lamp. 2-6s smooth handheld orbit from 5 o'clock to 3/4 close-up on Character A saying: 'Check page three.' 6-10s over-shoulder reverse on Character B. Motivated window daylight, minimum sound effects."
  }
}
{ "tool": "status", "arguments": { "jobId": "<jobId-video>" } }
```

## 5. Anti-Drift Continuity Checklist

- [ ] **3/4 Angle Location Master:** Never generate flat head-on room walls; shoot locations at 3/4 angle with named spatial anchors and single directional motivated light.
- [ ] **Cross-Room Visual DNA:** Attach Location 1 as a reference when generating Locations 2 and 3 in the same apartment/building so color temperature matches.
- [ ] **No Raw Hand-Drawn Sketches to Video Models:** Always translate hand-drawn storyboard arrows via LLM into structured text prompts (never feed stick-figure drawings directly into video gens).
- [ ] **Previs Cleanliness Verified:** Confirm 3D previs has zero fake painted texture lines, uses an offset camera target (not rigidly welded to the head), and includes subtle handheld weight.
- [ ] **Audio Constraint Included:** Specify exact quoted `"dialogue"` or `"minimum sound effects"` so ambient shots do not hallucinate stray voices.

## 6. Cost Guardrails

- **Prove Camera First at `$0`:** Iterate Three.js/Blender previs and blocking maps until timing and screen direction are 100% locked before spending a single video cent.
- **Draft at 480p First:** Always test multi-shot blocking at `480p` (`happywan` / `kling45` draft) before promoting approved takes to `1080p`.
- **Single Budget Approval:** Quote all blocking stills and draft takes in one itemized USD table before invoking `start`.
