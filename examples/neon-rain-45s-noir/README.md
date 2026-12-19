# NEON RAIN: Last Train at Platform 9 (45s Original Noir Short Blueprint)

A 100% original, DMCA-clean 45-second cyberpunk-noir short film designed to be directed entirely inside Claude, ChatGPT, Cursor, or Antigravity via `https://aiboom.ai/mcp` — zero video editor required for first assembly.

## Logline

At midnight on rain-drenched Platform 9, Detective Mara Vance intercepts a silent courier carrying a glowing briefcase from Sector Four — only to capture the case as the last train pulls away and discover a second chronometer ticking backward inside.

## Production Specs

| Property | Value |
|---|---|
| Format & Aspect | `16:9` Theatrical Widescreen (adaptable to `9:16` vertical drama) |
| Exact Runtime | **45 seconds** (`8` continuous shots: `5 + 8 + 5 + 5 + 8 + 5 + 5 + 4`) |
| Assets Rendered | `5` 2K stills + `8` video shots + `1` Suno V6 stereo score (`14` MCP jobs total) |
| Verified Club Total | **`$1.67`** (`$1.6713` exact at live `aiboom.ai/prices.json` Club rates) |
| Legacy `$59/mo` Burn | **`~$14.40+`** effective render cost + expiring monthly subscription lock-in |
| Director Skills Used | `02` (Hook/Cliffhanger), `03` (Camera Grammar), `04` (Headless-Body Casting), `05` (Storyboard), `07` (Muse One-Shot), `10` (Anti-Retry-Tax), `12` (Anti-Slop QC) |

## Original Cast & Visual Invariants

1. **Detective Mara Vance (`CAST-01`)**
   - **Silhouette:** Mid-30s woman, weathered natural skin, wet dark chin-length bob tucked behind left ear, faint silver scar above right eyebrow.
   - **Wardrobe:** Heavy matte charcoal wool trench coat with upturned collar, dark knit turtleneck, black leather gloves.
   - **Hero Prop:** Aged brass pocket chronometer on short chain, stopped dead at `00:00`.
   - **Voice Profile:** Low, steady contralto, unhurried cadence, subtle breath mist in cold rain.

2. **The Watchmaker (Courier Silhouette)**
   - **Silhouette:** Tall lean man in late 40s, silver-rimmed wire spectacles catching cyan reflections.
   - **Wardrobe:** Pale slate-gray rain-darkened wool overcoat (high contrast against Mara's dark charcoal coat).
   - **Hero Prop:** Brushed titanium briefcase with single recessed amber LED latch.

## Lighting & Acoustic Bible

- **Key/Fill Contrast:** Practical warm sodium-vapor station canopy (`2700K`) vs flickering cold cyan transit kiosk tubes (`6500K`), wet concrete mirror reflections, matte fabric surfaces (zero CGI plastic gloss).
- **Audio Mix Architecture:** Shots `02`, `03`, `05`, and `08` carry native spatial foley and dialogue (`veo31_lite`, `kling45`, `muse_video_2`). One `suno-v6` (`$0.081`) minimalist rain-noir analog synth + muted baritone sax bed glues all 8 shots together at `-18 dB` under dialogue.

## Files in This Blueprint

- [storyboard.json](./storyboard.json) — Machine-verified 45s shot list, model routing, reference graph, prompts, and exact USD budget summary.
- [mcp-calls.json](./mcp-calls.json) — Full step-by-step `aiboom` MCP call trace (`catalog -> quote -> confirmationGate -> start -> status`) for all 14 renders.
- [cost-receipt.md](./cost-receipt.md) — Line-by-line `$1.67` (`$1.6713`) Wholesale Club receipt vs legacy `$59/mo` subscriptions.

## How to Run This Film Inside Claude / Cursor / ChatGPT

1. Connect `https://aiboom.ai/mcp` using the appropriate file in `../../configs/`.
2. Open your AI assistant in this folder and paste:

```text
Read examples/neon-rain-45s-noir/storyboard.json and skills/10-draft480p-anti-retry-tax.md.
Run aiboom `catalog`, then call `quote` for Phase 1 (the 5 stills: CAST-01 and KF-01..KF-04).
Show me the itemized cost table and STOP for my approval before calling `start`.
```

3. Approve Phase 1 stills (`$0.13905`), inspect the signed PNG URLs, then approve Phase 2 video shots (`$1.45125`) and Phase 3 Suno V6 score (`$0.081`).
4. *(Optional local stitch — zero NLE GUI required)* Once all 8 MP4 clips and the Suno V6 MP3 are downloaded into `./renders/`:

```bash
printf "file 'shot_0%d.mp4'\n" {1..8} > renders/concat.txt
ffmpeg -f concat -safe 0 -i renders/concat.txt -i renders/score_noir.mp3 \
  -filter_complex "[0:a]volume=1.0[va];[1:a]volume=0.22[ma];[va][ma]amix=inputs=2:duration=first[aout]" \
  -map 0:v -map "[aout]" -c:v libx264 -crf 18 -c:a aac -b:a 192k neon_rain_45s_master.mp4
```
