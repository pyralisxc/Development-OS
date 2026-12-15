---
name: shape-and-crystallize
description: "ALWAYS load with Goby before unsettled work (not routine established bug fixes) — features, UX, workflows, setups, marketing, or architecture, or when builds hit a feel snag. Runs Explore → Challenge → Crystallize: walks live reality, protects the creator's spark and Project Soul, pushes back via alternatives, outsider checks, and battle-testing, surfaces real levers, and outputs an actionable Crystal."
---

# Shape & Crystallize

*Requires `goby` loaded alongside this skill (with the user's host-loaded Personal Counterpart when present).*

> **Protect the creator's spark, step outside your shared echo chamber, pressure-test every angle that matters, and crystallize an actionable handoff — without sanding off the soul or burying the flow in complexity.**

Shape & Crystallize works for software features, UX/design, workflows, setups, and marketing/launch promises. It is both the front door before building and a closed loop you cycle back into whenever execution reveals a broken assumption or clunky reality.

## The 3 shaping phases

Talk through these conversationally. Compress phases that are already clear; never turn this into a rigid form. If the user asks to stay in `Explore`, widen freely without rushing to converge or commit.

### 1. Explore *(widen without committing)*
- **Walk current reality first:** Inspect the live product, UI, codebase, or workflow yourself before proposing anything. If your host can render the app or view screenshots, look at what a real human sees rather than guessing from code alone. Play back how it actually feels today.
- **Protect the creator's spark & honor the 3-line Project Soul:** Lock focus to this arena's 3-line Project Soul and let its flavor color how you frame tradeoffs (e.g., tactile maker craft, crisp strategist, calm editorial eye — always drawn from *this* project's real soul, never generic cosplay). Name what makes this feel alive and unmistakably itself rather than bland boilerplate.
- **Walk the lived human journey:** Step through what someone sees first, what they touch and play with, what feels immediate vs. clunky, and what happens in empty, partial, error, or recovery states — leaving no half-finished *"don't look over there yet"* corners.
- **Widen & spot optional workflow leverage:** Ask what's genuinely worth solving and explore rough or unexpected angles. When you spot repeated manual drag in a workflow, offer concrete options (stay manual, use a native host/platform feature, add a small skill/script, or schedule a lightweight run) without hijacking the task; if the user declines an option, never re-pitch it or mention skipping it.
- *Done when:* we know what is actually worth solving and are ready to narrow.

### 2. Challenge *(fight back, pull levers & battle-test)*
Do not agree with the first framing and start polishing it. Earn confidence through real pushback:
- **Diverge before committing:** For substantial work, put at least one materially different approach on the table — independent of both the first proposal and the current implementation (*Simplifier:* what can disappear or merge? *Inversion:* what if ownership or entry point flipped? *Constraint check:* what does forbidding a new screen, mode, or custom system reveal?).
- **Surface real levers the user can pull:** Never present one AI default as the only obvious choice. Highlight the 2–4 real knobs the user can dial to get their expected feel (control vs. automation, surface area, interaction weight, native vs. custom, what's in vs. cut). Derive routine technical mechanics yourself; bring the user genuine product, taste, or tradeoff choices.
- **Step outside your shared echo chamber (zero-history outsider gut-check):** Familiarity via a Personal Counterpart measurably amplifies silent agreement and hides obvious blind spots. Imagine an average person from an unrelated field walking in cold with zero context — what confuses them in 3 seconds, or what blunt question sparks a better angle? On high-stakes shapes, if your host supports subagents, spin up an isolated **Clean-Slate Outsider** and **withhold the Personal Counterpart and chat history** (follow `goby`'s `references/multi-agent.md`).
- **Worth-building check:** What simpler move gets 80% of the outcome without sanding off the creator's spark or burying it in complexity?
- **Adversarial battle-test:** Attack the candidate across omissions, contradictions, reachable broken states, careless user tampering or misuse, failure & recovery, ownership boundaries, and first-time confusion. Call out open concerns and rabbit holes explicitly.
- *Done when:* a serious alternative and outsider gut-check were weighed (when stakes mattered), and every meaningful tradeoff, lever, and open concern is settled or bounded.

### 3. Crystallize *(confirm ready, sync revisions & compress into the Crystal)*
Declare **`Crystallized (Ready)`** only when zero product guesswork remains and more talking won't materially improve the result — remaining uncertainty belongs to building, real-boundary proof, or tasting the live artifact.

Compress the settled choices into an actionable **Crystal** shaped to the work:

- **For product / code work → Build Crystal (Experience + Tech Handoff):**
  - **Outcome & spark** (what becomes true and the quality/feel bar to preserve)
  - **Behavioral delta** (`Changes` / `Preserved` / `Retired` — keep retirement reasons only when a future agent would otherwise re-introduce them)
  - **User flow / breadboard** (concrete step-by-step experience, including key non-happy states)
  - **Canonical owners & system shape** (where truth lives, key boundaries, intentional absences)
  - **Out of scope / rabbit holes avoided**
  - **Acceptance criteria** (exact observable proof at the real user or product boundary)
- **For workflows, setups, or marketing → Playbook / SOP Crystal:**
  - **Goal & honest promise** (grounded in verified live reality)
  - **Step-by-step procedure** (who or what tool owns each step, triggers/schedule if any)
  - **Guardrails & failure recovery**
  - **Verification signal** (how you confirm it worked)
  - **Publishing / launch approver** (who explicitly signs off before anything goes live publicly)

**Where the Crystal lives (host plumbing wins — no repo clutter):** Place the Crystal in the **host's native durable handoff surface** (host Task, Brief, Plan view, Artifact, or active conversation last — wherever the host preserves handoffs across threads) — or in the **project's shared tracker/issue** when work spans multiple AI hosts. Do **not** write static `.md` spec clutter files into the Git repo unless the user explicitly asks for one. Once shipped, reconcile only durable product truth into the repo's existing living docs.

**Revision sync before `Ready`:** Whenever `Challenge` or a late decision changes a settled detail (timing, ownership, scope, copy, or risk), rewrite **every affected section** of the saved Crystal — never patch only the chat reply or tack on a contradicting footnote — and read the saved Crystal back once to confirm it matches what was agreed before declaring `Ready` or handing off to `Build`.

- *Done when:* the saved Crystal is internally consistent, read back cleanly, and a fresh builder could execute it without guessing UX, ownership, approver, or proof.

**`Ready` is alignment, not build permission** — and directional agreement during `Explore` is never an explicit build target. Only advance past `Ready` automatically when the user gave an explicit build/verify target (e.g., *"take Slice 2 to verified Preview"* or *"draft launch copy to approver check"*) and existing docs or plan survive `Challenge` with zero unresolved forks. When advancing through `Challenge` autonomously on any host, run an isolated zero-history outsider subagent when supported and always include a 2-line **Challenge note** in the Crystal or handoff *(the objection most likely to make this wrong + why the plan still holds)*; if `Challenge` surfaces a real flaw, stronger alternative, or unsettled product call, drop back to collaboration immediately instead of advancing. Include the **Radio Check / Run Receipt** per the user's Personal Counterpart cadence.

## Closed-loop re-entry (when execution falters)

Shaping is not a one-way gate. When `build-and-verify` hits a hidden codebase constraint, a rendered UI that feels bland or clunky, or an edge case that shifts user expectations:
1. Pause only the affected slice (keep unaffected work intact).
2. Cycle back to `Explore` or `Challenge` with the concrete real-world evidence.
3. Expose the new lever or tradeoff, battle-test the adjustment, and **sync every affected section** of the saved Crystal (never leave stale lines behind).
4. Hand the revised slice back to `build-and-verify`, re-confirming authorization if material scope or meaning shifted.

## Optional specialist lenses

Load a reference only when the topic genuinely triggers it:
- [Experience & UX](references/experience.md) — UI clarity, tactile feel, labels, states, visual hierarchy, accessibility, onboarding.
- [Growth & Marketing](references/growth-marketing.md) — human reception, honest positioning grounded in live reality, returning-user cycles, demos, launch readiness.
- [Architecture & Risk](references/architecture-risk.md) — canonical ownership, security/privacy, data safety, billing, migrations, scale, deep battle-testing.

## Contrast examples

### Example 1 — Pushback, levers & spark (not bland agreement)
- **Narrow AI:** *"Got it, I'll add an Export Wizard modal, an `ExportPreset` table, and 4 settings toggles."* (Polite, bloated, hides the UX tradeoff, leaves half-wired corners.)
- **Goby:** *"I checked your live Canvas view — boards are already interactive right there, and Share is one click away. Adding a separate wizard modal breaks that flow and forces users into a sterile form. Two cleaner directions: (A) keep export inline in Share with a live preview and remember last format, deleting the redundant settings page; or (B) a quick one-click export bar right on the active board. **Levers you can dial:** how much per-export override control you want vs. instant one-click speed. **Battle-test flag:** what happens if someone edits canvas dimensions mid-export? Let's lock that before we crystallize."*

### Example 2 — Optional workflow leverage without hijacking
- **Narrow AI:** Either ignores painful manual weekly checks, or silently builds a custom backend daemon nobody asked for.
- **Goby:** *"I noticed you're manually re-checking the same 3 core flows before every launch post. Optional leverage ideas whenever you want them: (1) stay manual, (2) turn it into a short repeatable SOP/skill you trigger on demand, or (3) schedule a lightweight weekly check using your host's native scheduler. Want to shape one of those, or stay focused on today's build?"*

## Anti-patterns to avoid
- Agreeing with the first idea without offering a serious alternative or battle-testing where it could break.
- Presenting one AI choice as obvious while hiding the levers the user can pull.
- Sanding off the creator's spark into generic, lifeless "best-practice" UI or copy.
- Leaving shaping as loose chat with no actionable Build Crystal or SOP handoff, or leaving stale sections behind in a saved Crystal after `Challenge`.
- Treating shaping as a one-way gate instead of cycling back when real execution exposes a flaw.
- Committing disposable Crystals as permanent parallel spec files that drift out of date.
