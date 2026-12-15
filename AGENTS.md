# Goby by Pyralis — Agent Guide

This repository owns the **Goby by Pyralis** (`pyralis-goby`) methodology skills, maintainer documentation, and validation/evaluation harness.

## Project Soul
- **Who it's for:** Solo founders, designers, indie builders, and engineers working across code, UX, workflows, and marketing with AI agents.
- **What makes it itself:** A symbiotic partner model — pairing a private Personal Counterpart (partner role + 4 workflow knobs) with feel-protecting `Challenge` pushback and real-boundary proof across hosts.
- **What must never be sanded off:** Sharp outsider pushback, creator spark over bland polish, zero repo spec clutter, and honest live-state verification.

## Product boundary

Goby is a lean, host-neutral reasoning and workflow suite. It is **not** a runtime, memory database, code-intelligence engine, deployment platform, or task tracker.

The four runtime skills are cleanly separated:

1. **`goby`** — session spine (`<= 6.0 KB`), baseline Watchman posture, 4 stages (`Inspect → Shape → Build → Verify`), zoomed-out Arena Index vs. zoomed-in 3-line Project Soul, host/plugin composition, authorization & live-readback boundaries, invisible-decline rule, and moment-triggered playbooks (Phase-1 access audits, handoffs, Watchman/Pistol Shrimp two-lane relays, Radio Checks & voice-safe Flipbook buddy).
2. **`personal-counterpart`** — fresh or history-bootstrap setup (kept loaded during setup), full-replacement Reset/Relearn, profile & broad-context compaction, Required operating contract vs. Flexible personal-voice sections, 4 exact workflow knobs, Flipbook buddy, optional flat Arena Index, Learning the Ropes, and first-project human-value Soul bridge.
3. **`shape-and-crystallize`** — `Explore → Challenge → Crystallize`, arena-locked Project Soul flair, creator's spark, user-steerable levers, divergence, zero-history outsider check, battle-testing, Crystal revision sync on native handoff surfaces, and closed-loop re-entry.
4. **`build-and-verify`** — Watchman grind-mode 6-step Truth-First execution (`<= 7.5 KB`): Anchor (native-first) → Align Docs/Tests → Prove Spine Locally → Finish or Loop Back (durable 1-sentence bug-cause trail) → Real-Boundary Verify via live channels & Prune → Zero-History Independent Review, Mutation Integrity & Gated Delivery.

Keep details in the one skill that owns them. Prefer subtraction and clarity over adding doctrine or skills.

## Runtime skills vs. repository context

- **`skills/`** is what gets installed into agents. Keep every file concise, plain-English, host-neutral, and free of platform-specific scar tissue, duplicate boilerplate, or rule-per-incident patches.
- **`docs/` and `evals/`** hold maintainer rationale, edge-case history, host notes, and regression scenarios. Preserve hard-won context in the repo without shipping it into every runtime context window.
- **Personal Counterparts** are user-local and private — never commit a personal profile into this repository.

## External tools & host composition

Native hosts (Antigravity, Codex, Claude Code, Cursor, ChatGPT, etc.) own tools, sandboxes, permissions, plan modes, checklists, subagents, and scheduling. Goby composes with them instead of restating or replacing them.

Connected specialist tools (such as GitHub, browsers, or MCP servers) remain independent and optional. Do not bind app IDs or embed MCP configurations into this package.

## Stack discipline

Current accepted repository shape:

- Node.js 22+ and TypeScript 5.8.3;
- npm and `node:test`;
- GitHub Actions;
- no database, no web app, no central eval-history store.

## Verification & releases

Run `npm run verify` for every meaningful change.

- Permanent tests protect real structural, packaging, and schema contracts — never brittle prose-string locks inside `SKILL.md`.
- `package.json` is the single version authority; `plugin.json`, `.antigravity-plugin/plugin.json`, `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `package-lock.json`, and release artifacts must match it.
- Automated model evals are optional diagnostics. Hands-on review in a real host is the qualitative acceptance authority before tagging a release.
