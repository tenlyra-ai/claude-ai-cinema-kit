# Show HN Submission Draft

**Title:** Show HN: Claude AI Cinema Kit – Direct a 45s short film via MCP + 13 Markdown Director Skills ($1.67)

**URL:** https://github.com/tenlyra-ai/claude-ai-cinema-kit

---

## Top Comment (Founder Technical Context)

Hi HN,

I built `claude-ai-cinema-kit` (Apache-2.0) to solve two things that kept bothering me about AI video workflows inside coding/chat agents:

1. **The Retry Tax:** People prompt expensive `1080p` video models blind with vague adjectives ("cinematic, dramatic, 8k"), burn `$1.50–$2.50` per bad take, and chew through `$59/mo` expiring credit buckets before locking a single decent camera move.
2. **Unsafe Agent Spend:** Giving an LLM direct access to a media generation tool without a server-side quote token means one misunderstood loop can drain an account silently.

### What is in the repo

- **13 Markdown Director Skills (`skills/`):** Portable `.md` files with YAML frontmatter for Claude Code, Claude Desktop, Cursor, ChatGPT Projects, and Antigravity. They cover lens/lighting/single-axis camera grammar, headless-body character sheets + 2-panel Video IDs, 3D clay previs & top-down blocking maps, 3-tier anti-slop take QC, 3-second hook rewrites, anime sakuga bookends, Meta Muse Video 2.0 unbroken oners, HappyWan 45s commercials, hybrid code+AI motion graphics, and a 3-tier Anti-Retry-Tax funnel (`$0.0135` still -> `$0.108` / `$0.331` draft -> hero master).
- **Mandatory Two-Step MCP Spend Safety (`https://aiboom.ai/mcp`):** The remote Streamable HTTP MCP server (OAuth 2.1 + PKCE) exposes 4 tools: `catalog`, `quote`, `start`, and `status`. Calling `start` is structurally impossible without a single-use server-signed `quoteToken` (10-minute TTL) minted by `quote`. Every skill forces the agent to print the itemized USD/credit table and wait for an explicit human "Approve" before launching a render.
- **Complete 45s Original Noir Blueprint (`examples/neon-rain-45s-noir/`):** Full machine-checked `storyboard.json`, 43-step `mcp-calls.json` trace, and line-by-line `cost-receipt.md` covering 5 2K stills (`nano_banana_3` + `muse_image_2`), 8 timed video shots totaling 45s (`vivix_w12`, `veo31_lite`, `kling45` 480p draft, `muse_video_2` 4s & 8s with native audio), and 2 original stereo noir tracks (`suno-v6`).
- **Zero-Dependency Validation Suite (`npm test`):** Parses every skill frontmatter, checks `quote -> start` safety sequences across the 43-step trace, verifies exact duration (`45s`) and live USD cost math (`$1.6713`), checks shell scripts with `bash -n`, and scans for leaked tokens or secrets.

### Real Cost Math (`$1.67` vs `~$14.40+`)

Running the full 45-second noir blueprint via the `aiboom.ai` Wholesale Club (`$9/mo` — 60–80% cheaper than Higgsfield & Runway, 67 AI models, eternal USD wallet, 100% auto-refund on failed renders, 45 free credits on eligible sign-in) comes out to **`$1.6713`** (`$1.67`) total:
- Stills (`1× nano_banana_3` `$0.08505` + `4× muse_image_2` `$0.0135`): `$0.13905`
- 45s Video (`4× vivix_w12 +ref` `$0.108` + `1× veo31_lite` `$0.2025` + `1× kling45` 480p `$0.33075` + `1× muse_video_2` 8s `$0.324` + `1× muse_video_2` 4s `$0.162`): `$1.45125`
- Score (`1× suno-v6` 2 stereo tracks): `$0.081`

Disclosure: I build `aiboom.ai`, which hosts the live MCP server (`https://aiboom.ai/mcp`). The kit itself is Apache-2.0 (with proper attribution in `NOTICE` to `nexu-io/opentv` for adapted director skill concepts), and you can inspect every prompt pattern, skill file, and JSON blueprint without creating an account.

Happy to answer questions on MCP OAuth 2.1 + `quoteToken` design, multi-ref continuity across Meta Muse Video 2.0 / Kling 4.5, or keeping solo AI cinema costs under `$3/minute`.
