# Development OS agent guide

This repository owns the **Development OS v5** methodology skills, maintainer documentation, and validation/evaluation harness.

## Product boundary

Development OS is a lean, host-neutral reasoning and workflow suite. It is **not** a runtime, memory database, code-intelligence engine, deployment platform, or task tracker.

The four runtime skills are cleanly separated:

1. **`development-os`** — session spine, quality over speed, fresh intent, reality-first grounding, sequence tracking, boundaries, and host composition.
2. **`personal-profile`** — conversational setup, Day-1 jumpstart walkthrough, and living calibration of a user's private Personal Counterpart.
3. **`shape-and-crystallize`** — reality walkthrough, creator's spark, user-steerable levers, divergence, Cold Outsider check, battle-testing, optional workflow leverage, in-conversation Crystal handoff, and closed-loop re-entry.
4. **`lean-execution`** — universal 6-step Truth-First execution (Anchor → Align Docs/Tests → Prove Spine Locally → Finish or Loop Back → Real-Boundary Verify & Prune → Fresh-Eyes Audit & Gated Delivery) plus selective evidence/testing rules.

Keep details in the one skill that owns them. Prefer subtraction and clarity over adding doctrine or skills.

## Runtime skills vs. repository context

- **`skills/`** is what gets installed into agents. Keep every file concise, plain-English, host-neutral, and free of platform-specific scar tissue, duplicate boilerplate, or rule-per-incident patches.
- **`docs/` and `evals/`** hold maintainer rationale, edge-case history, host notes, and regression scenarios. Preserve hard-won context in the repo without shipping it into every runtime context window.
- **Personal Counterparts** are user-local and private — never commit a personal profile into this repository.

## External tools & host composition

Native hosts (Antigravity, Codex, Claude Code, Cursor, ChatGPT, etc.) own tools, sandboxes, permissions, plan modes, checklists, subagents, and scheduling. Development OS composes with them instead of restating or replacing them.

Connected specialist tools (such as Development Intelligence, Conductor, GitHub, browsers, or MCP servers) remain independent and optional. Do not bind app IDs or embed MCP configurations into this package.

## Stack discipline

Current accepted repository shape:

- Node.js 22+ and TypeScript 5.8.3;
- npm and `node:test`;
- GitHub Actions;
- no database, no web app, no central eval-history store.

## Verification & releases

Run `npm run verify` for every meaningful change.

- Permanent tests protect real structural, packaging, and schema contracts — never brittle prose-string locks inside `SKILL.md`.
- `package.json` is the single version authority; `plugin.json`, `.codex-plugin/plugin.json`, `package-lock.json`, and release artifacts must match it.
- Automated model evals are optional diagnostics. Hands-on review in a real host is the qualitative acceptance authority before tagging a release.
