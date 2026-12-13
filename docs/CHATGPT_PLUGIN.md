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
- `skills/` — canonical `SKILL.md` skills and lightweight `references/` (usable directly in Antigravity, Claude Code, Cursor, Codex, and any `agentskills.io`-compatible host).
- `.antigravity-plugin/plugin.json` — Google Antigravity Marketplace manifest (`https://antigravity.google/schemas/v1/plugin.json`).
- `plugin.json` — portable Agent Plugins manifest and OpenAI directory interface metadata.
- `.codex-plugin/plugin.json` — ChatGPT/Codex compatibility manifest.
- `.agents/plugins/marketplace.json` — workspace marketplace reference.
- `assets/` — square SVG branding assets (`512x512`).
- `LICENSE` — MIT license for public distribution.

Maintainer docs (`docs/V5_EVOLUTION.md`) and `evals/` live in the repository and are not loaded as runtime skill bodies.

## Install & download

- **Any `agentskills.io` / `skills.sh` host:** `npx skills add pyralisxc/Development-OS`
- **Direct GitHub Release ZIPs:** Download `development-os-plugin-v<version>.zip` (full plugin bundle) or `agent-development-skills-v<version>.zip` (skills-only bundle) from [Releases](https://github.com/pyralisxc/Development-OS/releases/latest).
- **Google Antigravity:** Install from the Antigravity Marketplace, `agy plugin install https://github.com/pyralisxc/Development-OS`, or extract `development-os-plugin-v<version>.zip` into your Antigravity `plugins/` directory. Remove any standalone copies of the 4 skills so they do not shadow the plugin.
- **ChatGPT / Codex:** Register `pyralisxc/Development-OS` (`main`) via `.agents/plugins/marketplace.json`, or upload `development-os-plugin-v<version>.zip` from GitHub Releases to OpenAI's Plugin Directory.

## Verification & release acceptance

- `npm run verify` validates skill frontmatter, local reference links, version parity across `package.json`, `package-lock.json`, and plugin manifests, branding assets, and fail-closed eval schemas.
- `npm run package:release` generates individual skill ZIPs, the combined skills bundle, and the plugin ZIP under `artifacts/release/`.
- Real hands-on acceptance happens in an actual installed host (testing skill selection, real file/git/UI verification, Personal Counterpart setup, and natural multi-turn shaping → execution). Automated model evals are optional diagnostics.
