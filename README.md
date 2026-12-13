<p align="center">
  <img src="assets/logo.svg" width="128" height="128" alt="Goby by Pyralis — Yellow Watchman Goby and Pistol Shrimp emblem" />
</p>

<h1 align="center">Goby by Pyralis</h1>

<p align="center">
  <strong>Shape, challenge &amp; verify work.</strong><br/>
  A sharp-eyed AI workflow partner that learns how <em>you</em> work, challenges blind spots before you build, and proves changes at the real boundary — across software, UX, workflows, and marketing.
</p>

---

In the reef, the pistol shrimp builds fast while half-blind; the yellow watchman goby keeps a fin on its antenna, watches live reality, and flicks a warning before danger hits.

**Goby** *(formerly Development OS)* brings that symbiotic partnership to AI agents — without burying your context window or fighting your host's native tools.

## Why Goby is different

Most agent workflow plugins ship generic coding procedures that treat every user the same. Goby focuses on the judgment layer other plugins skip:

1. **A Personal Counterpart, not one-size-fits-all prompts:** A private, host-native profile defining who *this specific AI partner* should be for you, where to push back hard vs. just execute, what breaks trust, and **4 personal workflow knobs** (*Run Receipt cadence, human handoff depth, testing bar, independent review*). Different hosts can hold different roles; **host gates always win**.
2. **Pushback before code (`Explore → Challenge → Crystallize`):** Protects the creator's spark and a 3-line **Project Soul**, surfaces real user-steerable levers, forces a materially different alternative and a clean-slate outsider gut-check, and hands off a **Crystal** on your host's native task/plan surface (or shared project tracker across hosts) — never disposable `.md` spec clutter in Git.
3. **Real-boundary proof for code *and* non-code work:** Live remote readback after every push, PR, deploy, or external mutation; behavior-first durable tests (plus a 1-sentence durable root-cause trail in commits/PRs/issues so repeat bugs don't slip past); and a three-part marketing/non-code check (*every claim matches live working reality, a real human sees the rendered asset, and a named approver signs off*).
4. **Composable & lightweight:** Yields step-by-step coding procedure to other execution plugins (like Superpowers) when active while keeping your Personal Counterpart, `Challenge` pushback, independent review, mutation integrity, and live-boundary proof.

### Measured context footprint

Progressive disclosure keeps everyday sessions light (~0.7k tokens always-on; ~1.5k tokens for the `goby` spine; ~6.8k tokens for a full feature build loading spine + shaping + build):

| Workflow plugin | Always-on load | Typical feature build (main thread) |
|---|---:|---:|
| **Goby by Pyralis (`v6.0.0`)** | **~0.7k tokens** | **~6.8k tokens** |
| Compound Engineering (light Direct path / full plan) | ~2.9k tokens | ~10k / ~75k tokens |
| Superpowers | ~1.5k tokens | ~21k tokens |
| Addy Osmani Agent Skills | ~2.9k tokens | ~22k tokens |
| GSD (default mode) | ~12k tokens | ~55k tokens |

*Measured Dec 13, 2026 from each repository's public files (~4 bytes/token across the main-conversation files instructed for an idea → plan → build → review → finish feature run, excluding isolated subagent prompts): roughly **1.5× lighter** than Compound Engineering's light path, **3×–8× lighter** than Superpowers, Agent Skills, and GSD, and up to **11× lighter** than Compound Engineering's full planning path.*

## The 4 runtime skills (`skills/`)

1. **[`goby`](skills/goby/SKILL.md)** *(~1.5k tokens)* — the session spine: 4 stages (`Inspect → Shape → Build → Verify`) with explicit *"Done when"* criteria, 3-line Project Soul discovery (zero new files), host & plugin composition (*host gates always win*), invisible-decline boundary, post-compaction re-anchoring, and 4 moment-triggered playbooks ([`audit.md`](skills/goby/references/audit.md), [`handoffs.md`](skills/goby/references/handoffs.md), [`multi-agent.md`](skills/goby/references/multi-agent.md), [`receipts.md`](skills/goby/references/receipts.md)).
2. **[`personal-counterpart`](skills/personal-counterpart/SKILL.md)** — conversational setup (never a form), Reset / Relearn flow, opt-in `shape-and-crystallize` showcase, 4 personal workflow knobs, Learning the Ropes walkthrough, pre-v6 profile migration, and a read-first bridge to your first project's 3-line Project Soul.
3. **[`shape-and-crystallize`](skills/shape-and-crystallize/SKILL.md)** — `Explore → Challenge → Crystallize`: walks live reality, protects the creator's spark and Project Soul, surfaces user-steerable levers, runs an outsider gut-check and adversarial battle-test, places the Crystal on the host's native durable handoff surface (or shared project tracker across hosts), and supports closed-loop re-entry if execution falters.
4. **[`build-and-verify`](skills/build-and-verify/SKILL.md)** — 6-step Truth-First execution: Anchor & Native-First Check → Align Workspace Truth First (living docs & durable behavior tests via [`testing.md`](skills/build-and-verify/references/testing.md)) → Prove One Vertical Slice Locally → Finish Cohesively or Loop Back (stop and rethink after two unclear failures + 1-sentence durable bug-cause trail) → Verify at the Real Boundary & Prune → Clean-Context Independent Review, Mutation Integrity & Gated Delivery.

## Deterministic activation & Run Receipts

- **Always-on router & 2-line safety floor ([`rules/AGENTS.md`](rules/AGENTS.md)):** zero skill-load overhead on quick factual lookups; keeps authorization and live-readback boundaries active even before a skill loads.
- **Session-start hooks ([`hooks.json`](hooks.json), [`hooks/hooks.json`](hooks/hooks.json), [`hooks/session-start.mjs`](hooks/session-start.mjs)):** re-anchor Goby automatically on session start and after compaction in both Antigravity and Claude Code.
- **Connector-sectioned Run Receipts ([`references/receipts.md`](skills/goby/references/receipts.md)):** governed by your Personal Counterpart cadence (*checkpoints & completions* default, *every working turn*, or *only when asked*), listing **Goby** on top (only skill bodies actually read), tools/skills by connector with gaps inline, and **Verified vs. Gaps**.

## Install & download (Plugin)

Goby (`pyralis-goby`, v6) ships as a single multi-host plugin (`.antigravity-plugin/plugin.json`, `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, root `plugin.json`, `rules/`, `hooks/`, `assets/`, and `skills/`).

### Direct download (GitHub Releases)
- **Latest release page:** [github.com/pyralisxc/goby/releases/latest](https://github.com/pyralisxc/goby/releases/latest)
- **Full multi-host plugin bundle (Claude / Claude Code / Antigravity / Codex desktop):** `pyralis-goby-plugin-v<version>.zip`
- **OpenAI Public Directory bundle (ChatGPT web skills-only upload, hook-free):** `pyralis-goby-openai-directory-v<version>.zip`
- **Skills-only bundle:** `goby-skills-v<version>.zip` (all 4 `skills/` folders + `README.md`)
- **1-by-1 skill upload set (install all 4 together — never standalone):** `goby-v<version>.zip`, `personal-counterpart-v<version>.zip`, `shape-and-crystallize-v<version>.zip`, `build-and-verify-v<version>.zip` *(for hosts requiring single-skill ZIP uploads; companion skills depend on `goby` for the safety floor, stop points, and playbooks)*

### Install by host
- **Any `agentskills.io` / `skills.sh` host (40+ agents):**
  ```bash
  npx skills add pyralisxc/goby
  ```
- **Claude / Claude Code:**
  - Upload `pyralis-goby-plugin-v<version>.zip` in Claude Plugins (syncs skills and hooks into Claude Code / Cowork), or install directly from `https://github.com/pyralisxc/goby`.
- **Google Antigravity (Desktop / Web / CLI):**
  - Open **Customizations → Plugins** (or install from `https://github.com/pyralisxc/goby`), or run:
    ```bash
    agy plugin install https://github.com/pyralisxc/goby
    ```
  - Manual folder install: unzip `pyralis-goby-plugin-v<version>.zip` into `~/.gemini/config/plugins/pyralis-goby/` (or `<repo>/.agents/plugins/pyralis-goby/`).
- **ChatGPT / Codex:**
  - Register `pyralisxc/goby` (`main`) via `.agents/plugins/marketplace.json`, or upload `pyralis-goby-openai-directory-v<version>.zip` in OpenAI's Plugin Directory.

### Upgrading from Development OS v5 (`development-os`)
`v6.0.0` is a clean breaking rebrand from `development-os` to `pyralis-goby` (`goby`, `personal-counterpart`, `shape-and-crystallize`, `build-and-verify`):
1. Uninstall the older `development-os` plugin (and remove any standalone copies of all 4 older skills: `development-os`, `personal-profile`, `shape-and-crystallize`, `lean-execution`) so hooks and skills don't duplicate.
2. Install `pyralis-goby` `v6.0.0`.
3. In your first chat, say *"Update my Personal Counterpart for Goby v6"* (or *"Reset and relearn my Personal Counterpart for Goby"*) to migrate your saved activation anchor automatically.

### First step after installing
Start a conversation and say:
> *"Get to know me and set up my Personal Counterpart for Goby."*

## How to update & release later

1. **Edit skills/rules/hooks on a branch** and test them in real work.
2. **Bump the semantic version** (`MAJOR.MINOR.PATCH`) in `package.json`, `package-lock.json`, `plugin.json`, `.antigravity-plugin/plugin.json`, `.claude-plugin/plugin.json`, and `.codex-plugin/plugin.json`.
3. **Verify & merge to `main`:** Run `npm run verify` locally, open a PR, and merge to `main`.
4. **Tag & publish the GitHub Release:**
   ```bash
   git checkout main && git pull
   git tag -a v<version> -m "Goby by Pyralis v<version>"
   git push origin v<version>
   ```
   GitHub Actions (`release.yml`) verifies tag/version parity, builds all release `.zip` bundles, and publishes the GitHub Release automatically.

## Repo context vs. runtime skills

- **`skills/`** contains *only* what agents load at runtime — kept crisp, plain-English, and host-neutral.
- **`docs/` & `evals/`** stay in the repository for maintainers (design history in [V5_EVOLUTION.md](https://github.com/pyralisxc/goby/blob/main/docs/V5_EVOLUTION.md), multi-host packaging in [docs/CHATGPT_PLUGIN.md](docs/CHATGPT_PLUGIN.md), and fail-closed eval schemas).

## Development & verification

Requirements: Node.js 22+ and npm.

```bash
npm install
npm run verify
npm run package:release
```

`npm run verify` compiles TypeScript, runs deterministic contract tests, and validates skill structure, byte budgets, manifests, branding assets, and fail-closed eval schemas. Automated model evals are optional diagnostics; real hands-on host review is the qualitative release bar.
