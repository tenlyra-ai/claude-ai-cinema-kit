#!/usr/bin/env bash
set -euo pipefail

# Claude AI Cinema Kit — Antigravity Installer
# Installs the 10 Director Skills into ~/.agents/skills/claude-ai-cinema-kit
# and registers https://aiboom.ai/mcp in ~/.gemini/antigravity/mcp_config.json.

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SKILLS_SRC="${REPO_DIR}/skills"
SKILLS_DEST="${HOME}/.agents/skills/claude-ai-cinema-kit"
MCP_CONFIG="${HOME}/.gemini/antigravity/mcp_config.json"
DRY_RUN="false"

usage() {
  cat <<'EOF'
Usage: ./configs/antigravity.sh [--dry-run]

Actions:
  1. Copies all 10 Director Skills to ~/.agents/skills/claude-ai-cinema-kit/
  2. Merges the 'aiboom' Streamable HTTP MCP server (https://aiboom.ai/mcp)
     into ~/.gemini/antigravity/mcp_config.json without overwriting other servers.

Authentication:
  Uses OAuth 2.1 by default. Optional: export AIBOOM_MCP_TOKEN="mcp_..." before
  running if you prefer static Bearer token authentication.
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dry-run) DRY_RUN="true"; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown flag: $1" >&2; usage; exit 1 ;;
  esac
done

if [[ ! -d "${SKILLS_SRC}" ]]; then
  echo "Error: skills directory not found at ${SKILLS_SRC}" >&2
  exit 1
fi

echo "[1/2] Installing 10 Director Skills -> ${SKILLS_DEST}"
if [[ "${DRY_RUN}" == "true" ]]; then
  echo "  [dry-run] mkdir -p \"${SKILLS_DEST}\" && cp \"${SKILLS_SRC}\"/*.md \"${SKILLS_DEST}/\""
else
  mkdir -p "${SKILLS_DEST}"
  cp "${SKILLS_SRC}"/*.md "${SKILLS_DEST}/"
fi

echo "[2/2] Registering https://aiboom.ai/mcp in ${MCP_CONFIG}"
if [[ "${DRY_RUN}" == "true" ]]; then
  echo "  [dry-run] Merge mcpServers.aiboom = { serverUrl: \"https://aiboom.ai/mcp\" } into ${MCP_CONFIG}"
  exit 0
fi

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js 20+ is required to merge ${MCP_CONFIG} safely." >&2
  exit 1
fi

mkdir -p "$(dirname "${MCP_CONFIG}")"
MCP_CONFIG_PATH="${MCP_CONFIG}" node -e '
const fs = require("fs");
const p = process.env.MCP_CONFIG_PATH;
let cfg = {};
if (fs.existsSync(p)) {
  cfg = JSON.parse(fs.readFileSync(p, "utf8"));
}
if (!cfg.mcpServers || typeof cfg.mcpServers !== "object") {
  cfg.mcpServers = {};
}
const entry = { serverUrl: "https://aiboom.ai/mcp" };
if (process.env.AIBOOM_MCP_TOKEN) {
  entry.headers = { Authorization: `Bearer ${process.env.AIBOOM_MCP_TOKEN}` };
}
cfg.mcpServers.aiboom = entry;
fs.writeFileSync(p, JSON.stringify(cfg, null, 2) + "\n", "utf8");
'

echo ""
echo "Done. Reload Antigravity and verify that 'aiboom' exposes: catalog, quote, start, status."
