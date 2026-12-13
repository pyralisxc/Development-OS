# Development OS (v5)

Development OS is a lightweight, portable product-and-engineering brain for working with AI agents — built to protect the creator's spark, push back on blind spots and complexity, align cleanly before building, and execute with real-boundary proof.

It works across **software features, UX/design, personal or team workflows, setups, and marketing/launch promises** — and pairs a lean universal methodology with a **Personal Counterpart** tailored to each individual.

## The 4 runtime skills (`skills/`)

Progressive disclosure keeps context fast and focused (~40 KB total across all skills and optional references; ~4–5k tokens loaded in a typical active session):

1. **[`development-os`](skills/development-os/SKILL.md)** — the lean session spine: quality over speed, fresh intent, reality-first grounding, development sequence (`Inspect → Shape → Ready → Build → Verify / Accept`), standing authority & semantic invalidation, structured guided human handoffs, Founder Rescue awareness, and connector-sectioned **Run Receipts**.
2. **[`personal-profile`](skills/personal-profile/SKILL.md)** — conversational setup, fresh **Reset / Relearn** flow, live `shape-and-crystallize` showcase & second verification on your profile, required **Run Receipt cadence** alignment, Day-1 jumpstart walkthrough, and ongoing living calibration.
3. **[`shape-and-crystallize`](skills/shape-and-crystallize/SKILL.md)** — walks live reality first, protects the creator's spark, surfaces user-steerable levers, breaks echo chambers with a Cold Outsider check and adversarial battle-testing, surfaces optional workflow leverage, outputs an in-conversation **Crystal** (Build Crystal or Playbook/SOP Crystal — no unasked spec files), and supports closed-loop re-entry if execution falters.
4. **[`lean-execution`](skills/lean-execution/SKILL.md)** — executes any authorized Crystal or established bug fix through a 6-step Truth-First flow: *Anchor & Baseline (with native-capability check) → Align Workspace Truth First (Living Docs → Durable Tests) → Prove the Spine Locally → Finish Cohesively or Loop Back → Verify at the Real Boundary & Prune → Fresh-Eyes Audit, Mutation Integrity (read-before-replay) & Gated Delivery*.

## Deterministic activation & Run Receipts

Purely passive skills can be skipped on routine turns. Development OS v5.1 pairs progressive-disclosure skills with lightweight always-on anchoring and transparent receipts:

- **Always-on spine ([`rules/AGENTS.md`](rules/AGENTS.md)):** ~18 lines auto-loaded by Antigravity plugins and reusable in Claude Code / Codex global rules.
- **Session-start hooks ([`hooks.json`](hooks.json), [`hooks/hooks.json`](hooks/hooks.json), [`hooks/session-start.mjs`](hooks/session-start.mjs)):** re-anchor Development OS automatically on session start and after compaction in both **Antigravity** and **Claude Code**.
- **Connector-sectioned Run Receipts:** governed by your Personal Counterpart cadence (*checkpoints & completions* by default, *every working turn* while actively tuning tools/workflows, or *only when asked*). Always puts **DevOS** on top (only skill bodies actually read + stage + Profile/Project Soul status), then tools & skills grouped by connector with errors/gaps called out inline, ending with **Verified vs. Gaps**.

## Universal brain + Personal Counterpart

Development OS is universal; the human using it is not.
- **Universal craft** lives in `skills/`, `rules/`, and `hooks/` and stays lean, portable, and zero-server.
- **Your Personal Counterpart** lives privately in your host's native personal layer (Antigravity custom skill / global rule, `~/.agents/` or `~/.claude/`, or Claude/ChatGPT personal memory) — never committed into public `Development-OS` or shared team repos by accident. Different hosts can hold different partner roles for the same person.
- **Project Soul & project truth** stay inside each project's own repository (`AGENTS.md`, source code, living docs, native issue tracker).

## Install & download (Plugin)

Development OS v5.1 is packaged as a lightweight, toggleable multi-host plugin (`.antigravity-plugin/plugin.json` + `.claude-plugin/plugin.json` + `.codex-plugin/plugin.json` + root `plugin.json` + `rules/` + `hooks/` + `skills/`).

### Direct download (GitHub Releases)
- **Latest release page:** [github.com/pyralisxc/Development-OS/releases/latest](https://github.com/pyralisxc/Development-OS/releases/latest)
- **Full multi-host plugin bundle (Claude / Claude Code / Antigravity / Codex desktop):** `development-os-plugin-v<version>.zip` (includes `.claude-plugin/`, `.antigravity-plugin/`, `.codex-plugin/`, `plugin.json`, `rules/AGENTS.md`, `hooks.json`, `hooks/`, `assets/`, legal docs, and all 4 `skills/`)
- **OpenAI Public Directory bundle (ChatGPT web skills-only upload):** `development-os-openai-directory-v<version>.zip` (strict skills-only ZIP without shell hooks, compliant with OpenAI Public Plugin Directory submission guidelines)
- **Skills-only bundle:** `agent-development-skills-v<version>.zip` (contains the 4 `skills/` folders + `README.md`)
- **Individual skills:** `development-os-v<version>.zip`, `personal-profile-v<version>.zip`, `shape-and-crystallize-v<version>.zip`, `lean-execution-v<version>.zip`

### Install by host
- **Any `agentskills.io` / `skills.sh` host (40+ agents — instant):**
  ```bash
  npx skills add pyralisxc/Development-OS
  ```
- **Claude / Claude Code:**
  - Upload `development-os-plugin-v<version>.zip` in Claude Plugins (syncs skills and hooks into Claude Code / Cowork), or install directly from `https://github.com/pyralisxc/Development-OS`.
  - After upgrading, say *"Reset and relearn my Personal Counterpart for Development OS"* to run the fresh v5.1 conversational setup, Run Receipt cadence alignment, and live `shape-and-crystallize` profile verification.
- **Google Antigravity (Desktop / Web / CLI):**
  - **Marketplace / Customizations UI:** Open **Customizations → Plugins** (or install from `https://github.com/pyralisxc/Development-OS`).
  - **Antigravity CLI:**
    ```bash
    agy plugin install https://github.com/pyralisxc/Development-OS
    ```
  - **Manual folder install:** Unzip `development-os-plugin-v<version>.zip` into your Antigravity plugins directory (`~/.gemini/config/plugins/development-os/` or `<repo>/.agents/plugins/development-os/`).
  - *Avoid duplicates:* If you previously saved any of the 4 skills as standalone custom skills, remove the standalone copies so the plugin is the single source of truth.
- **ChatGPT / Codex:**
  - **Marketplace sync:** Register `pyralisxc/Development-OS` (`main`) as a plugin marketplace source (uses `.agents/plugins/marketplace.json`) and refresh to pull updates from `main`.
  - **OpenAI Public Directory upload:** Download `development-os-openai-directory-v<version>.zip` from the latest GitHub Release.

### First step after installing (or upgrading)
Start a conversation and say:
> *"Get to know me and set up my Personal Counterpart for Development OS."*
*(Or after upgrading an existing install: `"Reset and relearn my Personal Counterpart for Development OS."`)*

## How to update & release later

1. **Edit skills/rules/hooks on a branch** and test them in real work.
2. **Bump the semantic version** (`MAJOR.MINOR.PATCH`) in `package.json`, `package-lock.json`, `plugin.json`, `.antigravity-plugin/plugin.json`, `.claude-plugin/plugin.json`, and `.codex-plugin/plugin.json` (so installed clients detect the update).
3. **Verify & merge to `main`:** Run `npm run verify` locally (and `agy plugin validate ./Development-OS` / `claude plugin validate .` if available), open a PR, and merge to `main`.
4. **Tag & publish the GitHub Release:**
   ```bash
   git checkout main && git pull
   git tag -a v<version> -m "Development OS v<version>"
   git push origin v<version>
   ```
   GitHub Actions (`release.yml`) automatically verifies, builds all release `.zip` bundles, and publishes the new GitHub Release.
   - **GitHub / Codex Marketplace / `npx skills` users:** receive updates automatically from `main` / the new release.
   - **Claude / Claude Code:** upload the new `development-os-plugin-v<version>.zip` or refresh your marketplace install.
   - **Google Antigravity Marketplace:** updates when Google refreshes from your repo/new release (or resubmit if required by partner intake).
   - **OpenAI ChatGPT / Codex Directory:** directory listings are reviewed snapshots — upload the new `development-os-openai-directory-v<version>.zip` in OpenAI's submission portal when you want the directory listing updated.

## Repo context vs. runtime skills

- **`skills/`** contains *only* what agents actually load at runtime — kept ruthlessly crisp and plain-English.
- **`docs/` & `evals/`** stay in the repository for maintainers (design rationale, v4→v5 evolution lessons, host notes, and fail-closed eval schemas) so hard-won history informs future versions without bloating every agent session.

See [docs/V5_EVOLUTION.md](docs/V5_EVOLUTION.md) for the design rationale and [docs/CHATGPT_PLUGIN.md](docs/CHATGPT_PLUGIN.md) for multi-host packaging notes.

## Development & verification

Requirements: Node.js 22+ and npm.

```bash
npm install
npm run verify
npm run package:release
```

`npm run verify` compiles TypeScript, runs deterministic contract tests, and validates skill structure, manifests, branding assets, and fail-closed eval schemas. Automated model evals are optional diagnostics; real hands-on host review is the qualitative release bar.
