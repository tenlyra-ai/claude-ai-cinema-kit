#!/usr/bin/env node
/**
 * Claude AI Cinema Kit — Zero-Dependency Validation Suite
 * Run via: npm test
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

let passed = 0;
let failed = 0;
const failures = [];

function check(label, fn) {
  try {
    fn();
    passed += 1;
    console.log(`  [PASS] ${label}`);
  } catch (err) {
    failed += 1;
    failures.push({ label, error: err.message });
    console.error(`  [FAIL] ${label} -> ${err.message}`);
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function readText(relPath) {
  const full = path.join(ROOT, relPath);
  assert(fs.existsSync(full), `Missing file: ${relPath}`);
  return fs.readFileSync(full, "utf8");
}

function approxEqual(a, b, eps = 1e-6) {
  return Math.abs(a - b) <= eps;
}

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

function parseFrontmatter(content, relPath) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  assert(match, `${relPath}: missing valid YAML frontmatter block`);
  const block = match[1];
  const fields = {};
  let currentKey = null;

  for (const rawLine of block.split(/\r?\n/)) {
    if (!rawLine.trim()) continue;
    const listItem = rawLine.match(/^\s+-\s+(.+)$/);
    if (listItem && currentKey) {
      if (!Array.isArray(fields[currentKey])) fields[currentKey] = [];
      fields[currentKey].push(listItem[1].trim());
      continue;
    }
    const kv = rawLine.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    assert(kv, `${relPath}: malformed frontmatter line: ${rawLine}`);
    const [, key, val] = kv;
    const trimmedVal = val.trim();
    const isQuoted =
      (trimmedVal.startsWith('"') && trimmedVal.endsWith('"')) ||
      (trimmedVal.startsWith("'") && trimmedVal.endsWith("'"));
    if (!isQuoted && /\s#/.test(trimmedVal)) {
      throw new Error(
        `${relPath}: unquoted '#' comment hazard in frontmatter '${key}': ${trimmedVal}`
      );
    }
    currentKey = key;
    fields[key] = isQuoted ? trimmedVal.slice(1, -1) : trimmedVal;
  }
  return fields;
}

console.log("Running Claude AI Cinema Kit validation suite...\n");

// 1. Legal & Package Scaffolding
console.log("1. License, NOTICE, and package metadata");
check("LICENSE contains full Apache-2.0 text", () => {
  const lic = readText("LICENSE");
  assert(lic.includes("Apache License"), "Missing Apache License header");
  assert(lic.includes("Version 2.0, January 2004"), "Missing Version 2.0 header");
  assert(lic.includes("END OF TERMS AND CONDITIONS"), "Truncated LICENSE file");
});

check("NOTICE attributes nexu-io/opentv (Apache-2.0)", () => {
  const notice = readText("NOTICE");
  assert(notice.includes("nexu-io/opentv"), "Missing nexu-io/opentv reference");
  assert(
    notice.includes("Copyright 2026 OpenTV Contributors (OpenDesign)"),
    "Missing OpenTV Contributors copyright line"
  );
  assert(notice.includes("Apache License, Version 2.0"), "Missing Apache-2.0 license notice");
});

check("package.json valid JSON with Apache-2.0 and test script", () => {
  const pkg = JSON.parse(readText("package.json"));
  assert(pkg.license === "Apache-2.0", `Unexpected license: ${pkg.license}`);
  assert(pkg.scripts && pkg.scripts.test, "Missing scripts.test");
});

// 2. All 13 Director Skills
console.log("\n2. Director Skills (skills/01..13)");
const EXPECTED_SKILLS = [
  "01-short-drama-director.md",
  "02-3s-hook-and-cliffhanger-doctor.md",
  "03-cinematic-shot-and-camera-grammar.md",
  "04-character-casting-turnaround.md",
  "05-storyboard-runtime-breakdown.md",
  "06-anime-sakuga-action-director.md",
  "07-one-shot-muse-cinema.md",
  "08-product-hero-commercial.md",
  "09-15s-ugc-ad-factory.md",
  "10-draft480p-anti-retry-tax.md",
  "11-previs-3d-blocking-and-camera-map.md",
  "12-anti-slop-take-doctor.md",
  "13-hybrid-motion-and-viral-shorts.md",
];

check("Exact 13 required skills exist in skills/", () => {
  const actual = fs
    .readdirSync(path.join(ROOT, "skills"))
    .filter((f) => f.endsWith(".md"))
    .sort();
  assert(
    JSON.stringify(actual) === JSON.stringify(EXPECTED_SKILLS),
    `Expected ${EXPECTED_SKILLS.join(", ")} but got ${actual.join(", ")}`
  );
});

for (const filename of EXPECTED_SKILLS) {
  const rel = `skills/${filename}`;
  check(`${filename}: frontmatter, 80-160 lines, and quote->start safety`, () => {
    const text = readText(rel);
    const lines = text.split(/\r?\n/).length - (text.endsWith("\n") ? 1 : 0);
    assert(lines >= 80 && lines <= 160, `${rel} has ${lines} lines (required: 80-160)`);

    const fm = parseFrontmatter(text, rel);
    for (const key of ["name", "title", "version", "mcp_server", "spend_mode", "description"]) {
      assert(fm[key] && String(fm[key]).length > 0, `${rel}: missing frontmatter '${key}'`);
    }
    assert(
      fm.mcp_server === "https://aiboom.ai/mcp",
      `${rel}: mcp_server must be https://aiboom.ai/mcp`
    );
    assert(
      Array.isArray(fm.primary_models) && fm.primary_models.length >= 3,
      `${rel}: primary_models must list at least 3 models`
    );

    // Mandatory MCP workflow & spend safety assertions (presence + real sequence order)
    for (const token of ["catalog", "quote", "quoteToken", "start", "status"]) {
      assert(text.includes(token), `${rel}: missing required MCP token '${token}'`);
    }
    const orderedSequenceRe =
      /catalog[\s\S]*?\bquote\b[\s\S]*?(?:approv|confirm)[\s\S]*?\bstart\b[\s\S]*?\bstatus\b/i;
    assert(
      orderedSequenceRe.test(text),
      `${rel}: MCP workflow must document catalog -> quote -> user confirmation -> start -> status in order`
    );
    // Catch invalid Vivix W1.2 sub-5s durations (Vivix minDuration is 5s)
    assert(
      !/vivix_w12[^\n]{0,60}\b[1-4]s\b/i.test(text) &&
        !/\b[1-4]s\b[^\n]{0,60}vivix_w12/i.test(text),
      `${rel}: invalid vivix_w12 duration < 5s detected`
    );
    assert(
      /approv|confirm/i.test(text),
      `${rel}: missing explicit user confirmation/approval gate`
    );
    assert(
      /cost guardrail|cost boundary/i.test(text),
      `${rel}: missing Cost Guardrails / Cost Boundary section`
    );
    assert(
      /anti-drift|continuity checklist/i.test(text),
      `${rel}: missing Anti-Drift / Continuity Checklist`
    );
  });
}

// 3. Client Configs
console.log("\n3. Client MCP Configs (configs/)");
check("configs/claude-desktop.json parses cleanly & points to https://aiboom.ai/mcp", () => {
  const cfg = JSON.parse(readText("configs/claude-desktop.json"));
  assert(cfg.mcpServers?.aiboom, "Missing mcpServers.aiboom");
  assert(
    JSON.stringify(cfg.mcpServers.aiboom).includes("https://aiboom.ai/mcp"),
    "Missing https://aiboom.ai/mcp endpoint"
  );
});

check("configs/cursor-mcp.json parses cleanly & points to https://aiboom.ai/mcp", () => {
  const cfg = JSON.parse(readText("configs/cursor-mcp.json"));
  assert(
    cfg.mcpServers?.aiboom?.url === "https://aiboom.ai/mcp",
    "cursor-mcp.json must set mcpServers.aiboom.url = https://aiboom.ai/mcp"
  );
});

for (const scriptRel of ["configs/claude-code.sh", "configs/antigravity.sh"]) {
  check(`${scriptRel}: exists, executable, valid bash syntax, and --dry-run succeeds`, () => {
    const full = path.join(ROOT, scriptRel);
    const content = readText(scriptRel);
    assert(content.includes("https://aiboom.ai/mcp"), `${scriptRel}: missing MCP URL`);
    const mode = fs.statSync(full).mode;
    assert((mode & 0o111) !== 0, `${scriptRel}: must be executable (chmod +x)`);
    execFileSync("bash", ["-n", full], { stdio: "pipe" });
    const dryOut = execFileSync("bash", [full, "--dry-run"], { encoding: "utf8" });
    assert(dryOut.includes("[dry-run]"), `${scriptRel}: --dry-run did not produce expected output`);
  });
}

check("configs/chatgpt-mcp-guide.md covers OAuth 2.1 + 4 MCP tools", () => {
  const guide = readText("configs/chatgpt-mcp-guide.md");
  for (const term of ["https://aiboom.ai/mcp", "OAuth", "catalog", "quote", "start", "status", "quoteToken"]) {
    assert(guide.includes(term), `chatgpt-mcp-guide.md missing '${term}'`);
  }
});

// 4. Neon Rain 45s Noir Blueprint & Exact Math
console.log("\n4. Neon Rain 45s Noir Blueprint & Cost Math");
const VERIFIED_PRICES = {
  muse_image_2: 0.0135,
  nano_banana_3: 0.08505,
  vivix_w12_720p_5s: 0.0675,
  vivix_w12_720p_5s_ref: 0.108,
  veo31_lite_720p_8s: 0.2025,
  kling45_480p_5s: 0.33075,
  muse_video_2_720p_4s: 0.162,
  muse_video_2_720p_8s: 0.324,
  "suno-v6": 0.081,
};

const MAX_REFS = {
  muse_image_2: 10,
  nano_banana_3: 4,
  vivix_w12: 5,
  veo31_lite: 4,
  kling45: 2,
  muse_video_2: 10,
  happywan: 4,
};

const storyboard = JSON.parse(readText("examples/neon-rain-45s-noir/storyboard.json"));
const mcpCalls = JSON.parse(readText("examples/neon-rain-45s-noir/mcp-calls.json"));

check("storyboard.json runtime sums to exactly 45 seconds", () => {
  const sumSec = storyboard.shots.reduce((acc, s) => acc + s.durationSeconds, 0);
  assert(storyboard.targetDurationSeconds === 45, "targetDurationSeconds must be 45");
  assert(storyboard.totalDurationSeconds === 45, "totalDurationSeconds must be 45");
  assert(sumSec === 45, `Shot durations sum to ${sumSec}s (expected 45s)`);
});

check("storyboard.json unit costs match verified aiboom.ai Club prices & exact subtotals", () => {
  let stillsUsd = 0;
  for (const item of storyboard.stills) {
    const expectedUnit = VERIFIED_PRICES[item.priceKey];
    assert(expectedUnit !== undefined, `Unknown still priceKey: ${item.priceKey}`);
    assert(
      approxEqual(item.unitCostUsd, expectedUnit),
      `${item.id}: unitCostUsd ${item.unitCostUsd} != ${expectedUnit}`
    );
    assert(
      approxEqual(item.subtotalUsd, item.quantity * item.unitCostUsd),
      `${item.id}: subtotalUsd mismatch`
    );
    stillsUsd += item.subtotalUsd;
  }

  let videoUsd = 0;
  const stillIds = new Set(storyboard.stills.map((s) => s.id));
  for (const shot of storyboard.shots) {
    const expectedUnit = VERIFIED_PRICES[shot.priceKey];
    assert(expectedUnit !== undefined, `Unknown shot priceKey: ${shot.priceKey}`);
    assert(
      approxEqual(shot.unitCostUsd, expectedUnit),
      `${shot.id}: unitCostUsd ${shot.unitCostUsd} != ${expectedUnit}`
    );
    assert(
      approxEqual(shot.subtotalUsd, shot.quantity * shot.unitCostUsd),
      `${shot.id}: subtotalUsd mismatch`
    );
    assert(Array.isArray(shot.refIds) && shot.refIds.length > 0, `${shot.id}: missing refIds`);
    const maxRef = MAX_REFS[shot.modelId];
    assert(
      shot.refIds.length <= maxRef,
      `${shot.id}: refIds (${shot.refIds.length}) exceeds ${shot.modelId} maxRefs (${maxRef})`
    );
    for (const refId of shot.refIds) {
      assert(stillIds.has(refId), `${shot.id}: references unknown still '${refId}'`);
    }
    videoUsd += shot.subtotalUsd;
  }

  let audioUsd = 0;
  for (const track of storyboard.audio) {
    const expectedUnit = VERIFIED_PRICES[track.priceKey];
    assert(expectedUnit !== undefined, `Unknown audio priceKey: ${track.priceKey}`);
    assert(
      approxEqual(track.unitCostUsd, expectedUnit),
      `${track.id}: unitCostUsd ${track.unitCostUsd} != ${expectedUnit}`
    );
    assert(
      approxEqual(track.subtotalUsd, track.quantity * track.unitCostUsd),
      `${track.id}: subtotalUsd mismatch`
    );
    audioUsd += track.subtotalUsd;
  }

  const totalUsd = stillsUsd + videoUsd + audioUsd;
  assert(approxEqual(stillsUsd, storyboard.budgetSummary.stillsUsd), `stillsUsd mismatch: ${stillsUsd}`);
  assert(approxEqual(videoUsd, storyboard.budgetSummary.videoUsd), `videoUsd mismatch: ${videoUsd}`);
  assert(approxEqual(audioUsd, storyboard.budgetSummary.audioUsd), `audioUsd mismatch: ${audioUsd}`);
  assert(approxEqual(totalUsd, storyboard.budgetSummary.totalUsd), `totalUsd mismatch: ${totalUsd}`);
  assert(approxEqual(totalUsd, 1.6713), `Expected exact total $1.6713, got $${totalUsd.toFixed(5)}`);
});

check("mcp-calls.json enforces catalog -> quote -> confirm -> start -> status for all 14 assets", () => {
  const steps = mcpCalls.steps;
  assert(Array.isArray(steps) && steps.length > 0, "steps must be non-empty");
  assert(steps[0].tool === "catalog", "Step 1 must call 'catalog'");

  const expectedAssetIds = [
    ...storyboard.stills.map((s) => s.id),
    ...storyboard.shots.map((s) => s.id),
    ...storyboard.audio.map((a) => a.id),
  ];

  const startedAssets = [];
  for (let i = 0; i < steps.length; i++) {
    const cur = steps[i];
    if (cur.tool === "start") {
      const prev = steps[i - 1];
      const next = steps[i + 1];
      assert(prev && prev.tool === "quote", `Step ${cur.step}: 'start' must follow 'quote'`);
      assert(
        prev.assetId === cur.assetId,
        `Step ${cur.step}: quote assetId (${prev.assetId}) != start assetId (${cur.assetId})`
      );
      assert(
        typeof cur.confirmationGate === "string" && cur.confirmationGate.length > 10,
        `Step ${cur.step}: missing explicit confirmationGate on 'start'`
      );
      assert(
        typeof cur.arguments?.quoteToken === "string" && cur.arguments.quoteToken.length > 5,
        `Step ${cur.step}: missing quoteToken in start arguments`
      );
      const startRefs = Array.isArray(cur.arguments?.imageUrls) ? cur.arguments.imageUrls.length : 0;
      const quoteRefs = prev.arguments?.refCount ?? 0;
      assert(
        startRefs === quoteRefs,
        `Step ${cur.step}: quote refCount (${quoteRefs}) != start imageUrls.length (${startRefs})`
      );
      if (prev.arguments?.modelId === "vivix_w12") {
        assert(
          Number(prev.arguments?.seconds) >= 5,
          `Step ${cur.step}: vivix_w12 seconds must be >= 5`
        );
      }
      assert(
        next && next.tool === "status" && next.assetId === cur.assetId,
        `Step ${cur.step}: 'start' must be followed by 'status' for ${cur.assetId}`
      );
      startedAssets.push(cur.assetId);
    }
  }

  assert(
    JSON.stringify(startedAssets) === JSON.stringify(expectedAssetIds),
    `Started assets mismatch. Expected ${expectedAssetIds.length}, got ${startedAssets.length}`
  );
});

check("cost-receipt.md and example README match verified $1.67 / $1.6713 totals", () => {
  const receipt = readText("examples/neon-rain-45s-noir/cost-receipt.md");
  const exReadme = readText("examples/neon-rain-45s-noir/README.md");
  assert(receipt.includes("$1.6713") && receipt.includes("$1.67"), "cost-receipt.md missing exact total");
  assert(exReadme.includes("$1.67") && exReadme.includes("45 seconds"), "example README missing total/runtime");
});

// 5. README and Launch Collateral
console.log("\n5. README and Launch Collateral");
check("README.md links all 13 skills, 5 clients, and verified positioning", () => {
  const readme = readText("README.md");
  for (const term of [
    "https://aiboom.ai/mcp",
    "$9/mo",
    "67 AI models",
    "13 Markdown Director Skills",
    "45 free credits",
    "100% auto-refund",
    "eternal USD wallet",
    "$1.67",
    "Apache",
  ]) {
    assert(readme.includes(term), `README.md missing '${term}'`);
  }
  for (const s of EXPECTED_SKILLS) {
    assert(readme.includes(s), `README.md missing link to ${s}`);
  }
});

check("launch/ collateral complete (Show HN, Dev.to, 4 languages, 20% partner outreach)", () => {
  const showHn = readText("launch/SHOW_HN.md");
  const devTo = readText("launch/DEV_TO_ARTICLE.md");
  const social = readText("launch/SOCIAL_4LANGS.md");
  const partner = readText("launch/PARTNER_OUTREACH.md");

  assert(showHn.includes("Show HN:") && showHn.includes("$1.67") && showHn.includes("13 Markdown"), "SHOW_HN.md incomplete");
  assert(devTo.includes("quoteToken") && devTo.includes("$1.67") && devTo.includes("67"), "DEV_TO_ARTICLE.md incomplete");
  for (const lang of ["English (EN", "Portuguese", "Spanish (ES", "Russian (RU"]) {
    assert(social.includes(lang), `SOCIAL_4LANGS.md missing section: ${lang}`);
  }
  assert(social.includes("$1.67") && social.includes("67"), "SOCIAL_4LANGS.md missing synced pricing/model count");
  assert(
    partner.includes("20%") && partner.includes("partners@aiboomclub.com") && partner.includes("$1.67"),
    "PARTNER_OUTREACH.md missing 20% revshare, partner email, or synced pricing"
  );
});

// 6. Global Hygiene, Legal Cleanliness & Secret Scan
console.log("\n6. Global Hygiene, Legal, Pricing & Secret Scan");

// Constructed dynamically to avoid embedding raw forbidden literals in source
const FORBIDDEN_PATTERNS = [
  { name: "unapproved pricing formula", re: new RegExp(["api", "\\+20%"].join(""), "i") },
  { name: "internal multiplier", re: new RegExp(["(?:^|[^0-9.])1", "\\.35(?:$|[^0-9])"].join("")) },
  { name: "external brand A", re: new RegExp(["lib", "tv"].join(""), "i") },
  { name: "external brand B", re: new RegExp(["tap", "now"].join(""), "i") },
  { name: "external tool name", re: new RegExp(["opentv_", "list_models"].join(""), "i") },
  { name: "external account ref", re: new RegExp(["opendesign-", "account"].join(""), "i") },
  { name: "external cli ref", re: new RegExp(["vela-", "cli"].join(""), "i") },
  { name: "external template cdn", re: new RegExp(["pri", "sm", "[-_.]?cdn"].join(""), "i") },
  { name: "leaked mcp bearer token", re: /mcp_[A-Za-z0-9_-]{12,}/ },
  { name: "leaked OpenAI/Anthropic key", re: /sk-(?:ant-|proj-)?[A-Za-z0-9_-]{20,}/ },
  { name: "leaked GitHub token", re: /gh[pousr]_[A-Za-z0-9]{20,}/ },
  { name: "leaked Google API key", re: /AIza[0-9A-Za-z_-]{20,}/ },
  { name: "leaked JWT", re: /eyJ[A-Za-z0-9_-]{12,}\.[A-Za-z0-9_-]{12,}/ },
  { name: "private key block", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
];

const EMOJI_RE = /\p{Extended_Pictographic}/u;

check("Zero forbidden strings, internal multipliers, secrets, or emojis across entire repository", () => {
  const allFiles = walkFiles(ROOT);
  const violations = [];

  for (const full of allFiles) {
    const rel = path.relative(ROOT, full);
    const content = fs.readFileSync(full, "utf8");

    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.re.test(content)) {
        violations.push(`${rel}: matched forbidden rule '${rule.name}'`);
      }
    }
    if (EMOJI_RE.test(content)) {
      violations.push(`${rel}: contains disallowed emoji character`);
    }
  }

  assert(violations.length === 0, `Hygiene violations:\n  - ${violations.join("\n  - ")}`);
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) {
  console.error("\nFailures:");
  for (const f of failures) {
    console.error(`- ${f.label}: ${f.error}`);
  }
  process.exit(1);
}
console.log("ALL CHECKS PASSED.");
