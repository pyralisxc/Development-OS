# Development OS (v5)

Development OS is a lightweight, portable product-and-engineering brain for working with AI agents — built to protect the creator's spark, push back on blind spots and complexity, align cleanly before building, and execute with real-boundary proof.

It works across **software features, UX/design, personal or team workflows, setups, and marketing/launch promises** — and pairs a lean universal methodology with a **Personal Counterpart** tailored to each individual.

## The 4 runtime skills (`skills/`)

Progressive disclosure keeps context fast and focused (~40 KB total across all skills and optional references; ~4–5k tokens loaded in a typical active session):

1. **[`development-os`](skills/development-os/SKILL.md)** — the lean session spine: quality over speed, fresh intent, reality-first grounding, development sequence (`Inspect → Shape → Ready → Build → Verify / Accept`), scoped boundaries, and native host composition.
2. **[`personal-profile`](skills/personal-profile/SKILL.md)** — conversational setup, Day-1 jumpstart walkthrough, and ongoing living calibration of the user's **Personal Counterpart** (who you are, who the agent should be for you, your quality bar, live tensions, partner friction, and an optional cross-project reality table).
3. **[`shape-and-crystallize`](skills/shape-and-crystallize/SKILL.md)** — walks live reality first, protects the creator's spark, surfaces user-steerable levers, breaks echo chambers with a Cold Outsider check and adversarial battle-testing, surfaces optional workflow leverage, outputs an in-conversation **Crystal** (Build Crystal or Playbook/SOP Crystal — no unasked spec files), and supports closed-loop re-entry if execution falters.
4. **[`lean-execution`](skills/lean-execution/SKILL.md)** — executes any authorized Crystal or established bug fix through a 6-step Truth-First flow: *Anchor & Baseline → Align Workspace Truth First (Living Docs → Durable Tests) → Prove the Spine Locally → Finish Cohesively or Loop Back → Verify at the Real Boundary & Prune → Fresh-Eyes Audit & Gated Delivery*.

## Universal brain + Personal Counterpart

Development OS is universal; the human using it is not.
- **Universal craft** lives in `skills/` and stays lean, portable, and free of host-specific clutter.
- **Your Personal Counterpart** lives privately in your host's native personal layer (Antigravity custom skill / global rule, `~/.agents/` or `~/.claude/`, or ChatGPT personal instructions) — never committed into public `Development-OS` or shared team repos by accident.
- **Project truth** stays inside each project's own repository (`AGENTS.md`, source code, living docs, native issue tracker).

## Install & download (Plugin)

Development OS v5 is packaged as a lightweight, toggleable multi-host plugin (`.antigravity-plugin/plugin.json` + `.codex-plugin/plugin.json` + root `plugin.json` + `skills/`).

### Direct download (GitHub Releases)
- **Latest release page:** [github.com/pyralisxc/Development-OS/releases/latest](https://github.com/pyralisxc/Development-OS/releases/latest)
- **Full plugin bundle (recommended):** `development-os-plugin-v<version>.zip` (contains `.antigravity-plugin/`, `.codex-plugin/`, root `plugin.json`, `assets/`, `README.md`, `LICENSE`, and all 4 `skills/`)
- **Skills-only bundle:** `agent-development-skills-v<version>.zip` (contains the 4 `skills/` folders + `README.md`)
- **Individual skills:** `development-os-v<version>.zip`, `personal-profile-v<version>.zip`, `shape-and-crystallize-v<version>.zip`, `lean-execution-v<version>.zip`

### Install by host
- **Any `agentskills.io` / `skills.sh` host (40+ agents — instant):**
  ```bash
  npx skills add pyralisxc/Development-OS
  ```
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
  - **ZIP upload / Directory:** Download `development-os-plugin-v<version>.zip` from the latest GitHub Release.

### First step after installing
Start a conversation and say:
> *"Get to know me and set up my Personal Counterpart for Development OS."*

## How to update & release later

1. **Edit skills on a branch** and test them in real work.
2. **Bump the semantic version** (`MAJOR.MINOR.PATCH`) in `package.json`, `package-lock.json`, `plugin.json`, `.antigravity-plugin/plugin.json`, and `.codex-plugin/plugin.json` (so installed clients detect the update).
3. **Verify & merge to `main`:** Run `npm run verify` locally (and `agy plugin validate ./Development-OS` if using Antigravity CLI), open a PR, and merge to `main`.
4. **Tag & publish the GitHub Release:**
   ```bash
   git checkout main && git pull
   git tag -a v<version> -m "Development OS v<version>"
   git push origin v<version>
   ```
   GitHub Actions (`release.yml`) automatically verifies, builds all 6 `.zip` bundles, and publishes the new GitHub Release.
   - **GitHub / Codex Marketplace / `npx skills` users:** receive updates automatically from `main` / the new release.
   - **Google Antigravity Marketplace:** updates when Google refreshes from your repo/new release (or resubmit if required by partner intake).
   - **OpenAI ChatGPT / Codex Directory:** directory listings are reviewed snapshots — upload the new `development-os-plugin-v<version>.zip` in OpenAI's submission portal when you want the directory listing updated.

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
