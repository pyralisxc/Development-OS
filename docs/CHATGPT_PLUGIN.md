# Development OS Multi-Host Packaging

## Purpose

Development OS v5 is packaged as a lightweight, host-neutral skills bundle containing four canonical skills:

- `development-os`
- `personal-profile`
- `shape-and-crystallize`
- `lean-execution`

## Connected tools stay independent

External apps and MCP servers (such as Development Intelligence, Conductor, GitHub, Google Workspace, or custom tools) authenticate and connect independently through the user's host environment.

This package intentionally contains:
- no `.app.json`
- no app IDs
- no `mcp.json` or `.mcp.json`

## Packaging layout

The repository root is the portable plugin package:
- `skills/` — canonical `SKILL.md` skills (with a ~1.2k-token `development-os` spine) and moment-triggered `references/` (`audit.md`, `handoffs.md`, `multi-agent.md`, `receipts.md`, `profile-template.md`, and shaping lenses) usable directly in Antigravity, Claude, Claude Code, Cursor, Codex, and any `agentskills.io`-compatible host.
- `rules/AGENTS.md` — compact router + 2-line safety floor auto-loaded by Antigravity plugins and reusable in Claude Code / Codex global rules (zero skill-load overhead on quick factual lookups).
- `hooks.json`, `hooks/hooks.json`, `hooks/session-start.mjs` — dual-host `SessionStart` hooks for Antigravity and Claude Code (re-anchoring Development OS on startup and post-compaction).
- `.antigravity-plugin/plugin.json` — Google Antigravity Marketplace manifest (`https://antigravity.google/schemas/v1/plugin.json`).
- `.claude-plugin/plugin.json` — Claude / Claude Code plugin manifest.
- `plugin.json` — portable Agent Plugins manifest and OpenAI directory interface metadata.
- `.codex-plugin/plugin.json` — ChatGPT/Codex compatibility manifest.
- `.agents/plugins/marketplace.json` — workspace marketplace reference.
- `assets/` — square SVG branding assets (`512x512`).
- `LICENSE`, `PRIVACY.md`, `TERMS.md` — legal and privacy docs for public distribution.

Maintainer docs (`docs/V5_EVOLUTION.md`) and `evals/` live in the repository and are not loaded as runtime skill bodies.

## Install & download

- **Any `agentskills.io` / `skills.sh` host:** `npx skills add pyralisxc/Development-OS`
- **Direct GitHub Release ZIPs:** Download `development-os-plugin-v<version>.zip` (full Claude / Claude Code / Antigravity / Codex desktop bundle with rules + hooks), `development-os-openai-directory-v<version>.zip` (strict skills-only bundle without shell hooks for OpenAI's Public Plugin Directory), or `agent-development-skills-v<version>.zip` from [Releases](https://github.com/pyralisxc/Development-OS/releases/latest).
- **Claude / Claude Code:** Upload `development-os-plugin-v<version>.zip` in Claude Plugins or install from `https://github.com/pyralisxc/Development-OS`.
- **Google Antigravity:** Install from the Antigravity Marketplace, `agy plugin install https://github.com/pyralisxc/Development-OS`, or extract `development-os-plugin-v<version>.zip` into your Antigravity `plugins/` directory. Remove any standalone copies of the 4 skills so they do not shadow the plugin.
- **ChatGPT / Codex:** Register `pyralisxc/Development-OS` (`main`) via `.agents/plugins/marketplace.json`, or upload `development-os-openai-directory-v<version>.zip` from GitHub Releases to OpenAI's Plugin Directory.

## Verification & release acceptance

- `npm run verify` validates skill frontmatter, local reference links, version parity across `package.json`, `package-lock.json`, and all plugin manifests (`.antigravity-plugin`, `.claude-plugin`, `.codex-plugin`, `plugin.json`), `rules/AGENTS.md`, dual-host hook contracts, branding assets, and fail-closed eval schemas.
- `npm run package:release` generates individual skill ZIPs, the combined skills bundle, the full multi-host plugin ZIP, and the strict OpenAI Directory skills-only ZIP under `artifacts/release/`.
- Real hands-on acceptance happens in an actual installed host (testing skill selection, SessionStart hook injection, connector-sectioned Run Receipts, real file/git/UI verification, Personal Counterpart setup/reset, and natural multi-turn shaping → execution). Automated model evals are optional diagnostics.
