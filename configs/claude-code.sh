#!/usr/bin/env bash
set -euo pipefail

# Claude AI Cinema Kit — Claude Code Installer
# Registers https://aiboom.ai/mcp (Streamable HTTP + OAuth 2.1) and installs the 10 Director Skills.

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SKILLS_SRC="${REPO_DIR}/skills"
SCOPE="user"
DRY_RUN="false"

usage() {
  cat <<'EOF'
Usage: ./configs/claude-code.sh [--project | --user] [--dry-run]

Options:
  --user      Install Director Skills into ~/.claude/skills/claude-ai-cinema-kit (default)
  --project   Install Director Skills into ./.claude/skills/claude-ai-cinema-kit
  --dry-run   Print planned commands without modifying local files or Claude config

Authentication:
  By default, registers https://aiboom.ai/mcp with OAuth 2.1 + PKCE.
  Optional: export AIBOOM_MCP_TOKEN="mcp_..." before running to attach a Bearer header instead.
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --project) SCOPE="project"; shift ;;
    --user) SCOPE="user"; shift ;;
    --dry-run) DRY_RUN="true"; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown flag: $1" >&2; usage; exit 1 ;;
  esac
done

if [[ ! -d "${SKILLS_SRC}" ]]; then
  echo "Error: skills directory not found at ${SKILLS_SRC}" >&2
  exit 1
fi

if [[ "${SCOPE}" == "project" ]]; then
  SKILLS_DEST="${PWD}/.claude/skills/claude-ai-cinema-kit"
else
  SKILLS_DEST="${HOME}/.claude/skills/claude-ai-cinema-kit"
fi

echo "[1/2] Installing 10 Director Skills -> ${SKILLS_DEST}"
if [[ "${DRY_RUN}" == "true" ]]; then
  echo "  [dry-run] mkdir -p \"${SKILLS_DEST}\" && cp \"${SKILLS_SRC}\"/*.md \"${SKILLS_DEST}/\""
else
  mkdir -p "${SKILLS_DEST}"
  cp "${SKILLS_SRC}"/*.md "${SKILLS_DEST}/"
fi

echo "[2/2] Registering aiboom MCP server (https://aiboom.ai/mcp)"
if ! command -v claude >/dev/null 2>&1; then
  echo "Warning: 'claude' CLI not found in PATH."
  echo "Install Claude Code first, then run:"
  echo "  claude mcp add --transport http aiboom https://aiboom.ai/mcp"
  exit 0
fi

if [[ -n "${AIBOOM_MCP_TOKEN:-}" ]]; then
  CMD=(claude mcp add --transport http --header "Authorization: Bearer ${AIBOOM_MCP_TOKEN}" aiboom https://aiboom.ai/mcp)
  DISPLAY_CMD='claude mcp add --transport http --header "Authorization: Bearer $AIBOOM_MCP_TOKEN" aiboom https://aiboom.ai/mcp'
else
  CMD=(claude mcp add --transport http aiboom https://aiboom.ai/mcp)
  DISPLAY_CMD='claude mcp add --transport http aiboom https://aiboom.ai/mcp'
fi

if [[ "${DRY_RUN}" == "true" ]]; then
  echo "  [dry-run] ${DISPLAY_CMD}"
else
  "${CMD[@]}"
fi

echo ""
echo "Done. Open Claude Code and verify:"
echo "  1. Run /mcp and confirm 'aiboom' exposes: catalog, quote, start, status"
echo "  2. Ask Claude: 'Use skill 05-storyboard-runtime-breakdown to plan a 45s noir short and quote it via aiboom MCP.'"
