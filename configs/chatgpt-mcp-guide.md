# ChatGPT & Codex MCP Setup Guide (`https://aiboom.ai/mcp`)

Connect ChatGPT or Codex directly to the live `aiboom` Streamable HTTP MCP server and direct a 45-second short film without leaving the chat window.

## 1. Connect the Remote MCP Server (60 Seconds)

`https://aiboom.ai/mcp` implements **Streamable HTTP MCP** with **OAuth 2.1 + PKCE (`S256`) + Dynamic Client Registration** (`/.well-known/oauth-authorization-server`). No local proxy, no API key copy-pasting.

1. Open **https://chatgpt.com/plugins** (or **Settings -> Connectors / Apps** in ChatGPT).
2. Click **`+`** -> **Add custom MCP server**.
3. Enter the server URL:
   ```text
   https://aiboom.ai/mcp
   ```
4. Choose **OAuth** authentication and click **Connect**.
5. Sign in to your `aiboom.ai` account (Google, Apple, Telegram, or phone sign-in includes **45 free credits** to test immediately).
6. Approve the requested scopes (`read`, `generate`). You can revoke access in one click anytime at `https://aiboom.ai` under the **MCP** tab.

## 2. Verify Exposed Tools

Once connected, verify these 4 tools appear on the `aiboom` connector:

| Tool | Purpose | Spend? |
|---|---|---|
| `catalog` | Lists all 61 AI models, live credit quotes, resolutions, aspect ratios, durations, and max reference counts | Free |
| `quote` | Returns an exact server-signed credit estimate and a single-use `quoteToken` (valid 10 minutes) | Free |
| `start` | Launches a video, image, or Suno V6 audio render using a confirmed `quoteToken` | Paid (100% auto-refund on failed renders) |
| `status` | Polls job progress and returns a temporary signed URL to the final MP4, PNG, or MP3 | Free |

## 3. Load the 10 Director Skills into a ChatGPT Project

1. Create a new **ChatGPT Project** (e.g., `AI Cinema Studio`).
2. Upload any or all `.md` files from `skills/` into **Project Files** (start with `05-storyboard-runtime-breakdown.md`, `07-one-shot-muse-cinema.md`, and `10-draft480p-anti-retry-tax.md`).
3. Paste the following safety rule into **Project Instructions**:

```text
You are my AI Cinema Director operating the aiboom MCP server (https://aiboom.ai/mcp).
Always follow this strict execution order:
1. Call `catalog` first to confirm live model IDs, durations, resolutions, and maxRefs.
2. Draft the storyboard, shot grammar, and prompts at $0 cost.
3. Call `quote` for every planned render and present a single itemized budget table.
4. STOP and wait for my explicit "Approve" before calling `start`.
5. Never call `start` without a fresh `quoteToken` from `quote`.
6. After `start`, poll `status` until completion and return the signed download URLs.
```

## 4. First Prompt to Test End-to-End

Paste this into your ChatGPT Project:

```text
Load 05-storyboard-runtime-breakdown.md and 10-draft480p-anti-retry-tax.md.
Plan a 45-second rain-soaked noir short film using Meta Muse Image 2.0, Nano Banana 3,
Vivix W1.2, Veo 3.1 Lite, Kling 4.5 (480p draft first), Meta Muse Video 2.0, and Suno V6.
Call aiboom `catalog` and `quote` for every shot, show me the total budget table,
and stop for my approval before calling `start`.
```

## Pricing & Guarantees

- **$9/mo Wholesale Club** — 60–80% cheaper than Higgsfield & Runway, 61 AI models, eternal USD wallet, 100% auto-refund on failed renders, 45 free credits on eligible sign-in.
- Failed upstream renders automatically refund 100% back to your balance — zero retry penalties for provider errors.
