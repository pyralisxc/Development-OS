# Development OS (v5)

Development OS is a lightweight, portable product-and-engineering brain for working with AI agents — built to protect the creator's spark, push back on blind spots and complexity, align cleanly before building, and execute with real-boundary proof.

It works across **software features, UX/design, personal or team workflows, setups, and marketing/launch promises** — and pairs a lean universal methodology with a **Personal Counterpart** tailored to each individual.

## The 4 runtime skills (`skills/`)

Progressive disclosure keeps context lean and focused (~1.2k tokens for the core `development-os` spine, with moment-triggered playbooks and specialist lenses loaded strictly on demand):

1. **[`development-os`](skills/development-os/SKILL.md)** — the slim session spine: 4 top-level stages (`Inspect → Shape → Build → Verify`) with explicit *"Done when"* criteria, 3-line Project Soul discovery (zero new files), host-plumbing deference (*host gates always win*), post-compaction re-anchoring, cold-start orientation, and 4 moment-triggered playbooks ([`audit.md`](skills/development-os/references/audit.md), [`handoffs.md`](skills/development-os/references/handoffs.md), [`multi-agent.md`](skills/development-os/references/multi-agent.md), [`receipts.md`](skills/development-os/references/receipts.md)).
2. **[`personal-profile`](skills/personal-profile/SKILL.md)** — conversational setup, Reset / Relearn flow, opt-in genuine `shape-and-crystallize` showcase, 4 personal workflow knobs (Run Receipt cadence, human handoff depth, testing bar, independent review), Learning the Ropes walkthrough, and a read-first bridge to your first project's 3-line Project Soul.
3. **[`shape-and-crystallize`](skills/shape-and-crystallize/SKILL.md)** — 3 explicit phases (`Explore → Challenge → Crystallize`) that walk live reality, protect the creator's spark and Project Soul, surface user-steerable levers, run an outsider gut-check and adversarial battle-test, place the Crystal in the host's native durable handoff surface, and support closed-loop re-entry if execution falters.
4. **[`lean-execution`](skills/lean-execution/SKILL.md)** — executes any authorized Crystal or bug fix through a 6-step Truth-First flow: Anchor & Baseline (native-first check) → Align Workspace Truth First (living docs & durable behavior tests) → Prove the Spine Locally → Finish Cohesively or Loop Back (stop and rethink after two unclear failures) → Verify at the Real Boundary (code/UI live proof and marketing/non-code verified-claim + human-eye checks) & Prune → Clean-Context Independent Review, Mutation Integrity & Gated Delivery.

## Deterministic activation & Run Receipts

Development OS v5.2 pairs a tiny always-on router with moment-triggered progressive disclosure (zero skill-load overhead on quick factual lookups; ~1.2k-token spine on substantive work):

- **Always-on router & 2-line safety floor ([`rules/AGENTS.md`](rules/AGENTS.md)):** auto-loaded by Antigravity plugins and reusable in Claude Code / Codex global rules.
- **Session-start hooks ([`hooks.json`](hooks.json), [`hooks/hooks.json`](hooks/hooks.json), [`hooks/session-start.mjs`](hooks/session-start.mjs)):** re-anchor Development OS automatically on session start and after compaction in both Antigravity and Claude Code.
- **Connector-sectioned Run Receipts ([`references/receipts.md`](skills/development-os/references/receipts.md)):** governed by your Personal Counterpart cadence (*checkpoints & completions* default, *every working turn*, or *only when asked*).

## Universal brain + Personal Counterpart

Development OS is universal; the human using it is not.
- **Universal craft** lives in `skills/`, `rules/`, and `hooks/` and stays lean, portable, and zero-server.
- **Your Personal Counterpart** lives privately in your host's native personal layer (Antigravity custom skill / global rule, `~/.agents/` or `~/.claude/`, or Claude/ChatGPT personal memory) — never committed into public `Development-OS` or shared team repos by accident. Different hosts can hold different partner roles and workflow knobs for the same person; host permissions always win.
- **Project Soul & project truth** stay inside each project's existing canonical home (`AGENTS.md`, `README.md`, living docs, native issue tracker) — never in a standalone `PROJECT_SOUL.md` file or inside your Personal Counterpart.

## Install & download (Plugin)

Development OS v5.2 is packaged as a single universal plugin (`.antigravity-plugin/plugin.json` + `.claude-plugin/plugin.json` + `.codex-plugin/plugin.json` + root `plugin.json` + `rules/` + `hooks/` + `skills/`). Build-time ZIP variants exist strictly for host packaging compatibility (full plugin vs. hook-free OpenAI directory).

### Direct download (GitHub Releases)
- **Latest release page:** [github.com/pyralisxc/Development-OS/releases/latest](https://github.com/pyralisxc/Development-OS/releases/latest)
- **Full multi-host plugin bundle (Claude / Claude Code / Antigravity / Codex desktop):** `development-os-plugin-v<version>.zip` (includes `.claude-plugin/`, `.antigravity-plugin/`, `.codex-plugin/`, `plugin.json`, `rules/AGENTS.md`, `hooks.json`, `hooks/`, `assets/`, legal docs, and all 4 `skills/`)
- **OpenAI Public Directory bundle (ChatGPT web skills-only upload):** `development-os-openai-directory-v<version>.zip` (strict skills-only ZIP without shell hooks, compliant with OpenAI Public Plugin Directory submission guidelines)
- **Skills-only bundle:** `agent-development-skills-v<version>.zip` (contains the 4 `skills/` folders + `README.md`)
- **1-by-1 skill upload set (install all 4 together — never standalone):** `development-os-v<version>.zip`, `personal-profile-v<version>.zip`, `shape-and-crystallize-v<version>.zip`, `lean-execution-v<version>.zip` *(only for hosts that require uploading one skill ZIP at a time; companion skills depend on `development-os` for the safety floor, stop points, and playbooks)*

### Install by host
- **Any `agentskills.io` / `skills.sh` host (40+ agents — instant):**
  ```bash
  npx skills add pyralisxc/Development-OS
  ```
- **Claude / Claude Code:**
  - Upload `development-os-plugin-v<version>.zip` in Claude Plugins (syncs skills and hooks into Claude Code / Cowork), or install directly from `https://github.com/pyralisxc/Development-OS`.
  - After upgrading, say *"Reset and relearn my Personal Counterpart for Development OS"* to run the fresh v5.2 conversational setup, 4 personal workflow knobs, opt-in `shape-and-crystallize` showcase, and first-project soul bridge.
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

See [V5_EVOLUTION.md](https://github.com/pyralisxc/Development-OS/blob/main/docs/V5_EVOLUTION.md) for the design rationale and [docs/CHATGPT_PLUGIN.md](docs/CHATGPT_PLUGIN.md) for multi-host packaging notes.

## Development & verification

Requirements: Node.js 22+ and npm.

```bash
npm install
npm run verify
npm run package:release
```

`npm run verify` compiles TypeScript, runs deterministic contract tests, and validates skill structure, manifests, branding assets, and fail-closed eval schemas. Automated model evals are optional diagnostics; real hands-on host review is the qualitative release bar.
