---
name: shape-and-crystallize
description: "ALWAYS load with Development OS before building (or when execution hits a product/flow snag) whenever experience, user flow, design, workflow/setup, marketing promise, or architecture is unsettled. Walks live reality, protects the creator's spark, pushes back through divergence, outsider gut-check, and battle-testing, surfaces user-steerable levers, and outputs an actionable Crystal handoff. Not for routine established bug fixes."
---

# Shape & Crystallize

*If `development-os` isn't already active in this session, load it alongside this skill and check for the user's Personal Counterpart.*

> **Protect the creator's spark, break out of your shared echo chamber, pressure-test every angle that matters, and crystallize an actionable handoff — without sanding off the soul or burying the flow in complexity.**

Shape & Crystallize works for **software features, UX/design, workflows, setups, and marketing/launch promises**. It is both the **front door before building** and a **closed loop you cycle back into** whenever execution reveals a broken assumption or clunky reality.

## The shaping loop

Talk through this conversationally. Compress steps that are already clear; never turn this into a rigid form.

### 1. Walk current reality first
Inspect the live product, UI, codebase, or workflow yourself before proposing anything. If your host can render the app or view screenshots, look at what a real human sees rather than guessing from code alone. Play back how it actually feels today.

### 2. Protect the spark, honor the Project's Soul & walk the lived experience
AI can easily build technically "perfect" things that feel sterile and forget *why* anyone wanted to touch them.
- **Name the spark & Project Soul (Ambition):** What makes this feel *alive, intentional, and unmistakably true to this specific project* — not bland boilerplate or the wrong personality for the product?
- **Walk the human journey:** Step through what someone sees first, what they touch and play with, what feels immediate vs. clunky, and what happens in empty, partial, error, or recovery states — leaving no half-finished *"don't look over there yet"* corners.
- **Surface User-Steerable Levers:** Never present one AI default as the only obvious choice. Explicitly highlight the **2–4 real knobs the user can pull** to dial in their expected feel (e.g., *control vs. automation, surface area, interaction weight, what's native vs. custom, what's in vs. cut*).
- Derive routine technical mechanics yourself; bring the user genuine product, taste, or tradeoff choices.

### 3. Fight back: diverge, break the echo chamber & battle-test
Do not just agree with the first framing and start polishing it. Earn confidence through real pushback:
- **Diverge before committing:** For substantial work, put at least one materially different representation on the table — independent of both the first proposal and the current implementation. Useful lenses:
  - *Simplifier:* What can disappear, merge, or be owned by an existing surface so the flow gets clearer?
  - *Inversion:* What if ownership, entry point, or control ran the opposite direction?
  - *Constraint experiment:* What does forbidding a new screen, mode, database, or custom system reveal?
- **Cold Outsider / Ego-Breaker ("the dumb person's gut check"):** When an agent and creator are deeply aligned via a Personal Counterpart, shared flow and ego can hide obvious blind spots. Step *completely outside* the Personal Counterpart and current momentum:
  - Imagine an average person from an unrelated field walking in cold with zero context. What confuses them in 3 seconds? What naive, blunt, or wildly "crazy" question or idea would they throw out that sparks a better angle we're both too close to see?
  - **Fresh-eyes subagent (optional):** On high-stakes or major shapes, if your host supports spawning a fresh subagent, spin up a clean-slate outsider **without** the Personal Counterpart or chat history — give it only the candidate concept/UI and ask for its raw gut reaction.
- **Worth-building check:** What simpler move gets 80% of the outcome? Don't sand off the spark while simplifying, and don't add complexity that buries the spark.
- **Workflow leverage (optional systems):** When you spot repeated manual drag in a workflow, offer concrete *options* — stay manual, use a native host/platform feature, add a small reusable skill/script, or schedule a lightweight recurring run. Prefer native primitives over custom infrastructure, and present these as optional leverage without hijacking the task.
- **Adversarial Battle Test:** Attack the candidate across the angles that could break or embarrass the creator in the real world: *omissions, contradictions, reachable broken states, foolhardy user tampering/misuse, failure & recovery, ownership boundaries, and fresh-outsider confusion*. Call out **Open Concerns / Rabbit Holes** explicitly so nothing risky hides behind confident prose.

### 4. Know when you are done (Saturation)
Declare **`Crystallized (Ready)`** only when all four hold:
1. **Zero product guesswork left:** A competent builder (or fresh agent) could execute this without inventing UX, feel, ownership, or edge-case behavior.
2. **Survived real pushback:** A serious alternative and a cold outsider's gut check were weighed (when stakes/representation mattered), and the candidate survived the battle test.
3. **Levers & open concerns are settled:** Every meaningful tradeoff or rabbit hole has been decided or explicitly bounded.
4. **Saturated:** More discussion won't materially improve the result — remaining uncertainty belongs to building, real-boundary proof, or tasting the live artifact.

## The output: The Crystal (actionable handoff)

Context alone isn't enough — shaping completes by compressing into an **actionable Crystal** shaped to the work:

- **For product / code work → Build Crystal (Experience + Tech Handoff):**
  - **Outcome & Spark** (what becomes true and the quality/feel bar to preserve)
  - **Behavioral Delta** (`Changes` / `Preserved` / `Retired` — keep retirement reasons only when a future agent would otherwise re-introduce them)
  - **User Flow / Breadboard** (concrete step-by-step experience, including key non-happy states)
  - **Canonical Owners & System Shape** (where truth lives, key boundaries, intentional absences)
  - **Out of Scope / Rabbit Holes Avoided**
  - **Acceptance Criteria** (exact observable proof at the real user/product boundary)
- **For workflows, setups, or marketing → Playbook / SOP Crystal:**
  - **Goal & Honest Promise** (grounded in verified reality)
  - **Step-by-Step Procedure** (who/what tool owns each step, triggers/schedule if any)
  - **Guardrails & Failure Recovery**
  - **Verification Signal** (how you confirm it actually worked)

**In conversation by default — no physical file clutter:** Present the Crystal directly in the conversation (or via your host's native plan/preview view). **Do NOT write a physical `.md` handoff or spec file to disk unless the user explicitly asks for one** (or a separate-agent transfer genuinely requires a file). Once shipped, reconcile only durable product truth into the repo's existing living docs so static specs never drift stale.

**`Ready` is alignment, not build permission.** Confirm build authorization via `development-os` before mutating, and include the connector-sectioned **Run Receipt** at the Crystallization checkpoint per the user's Personal Counterpart cadence.

## Closed-loop re-entry (when execution falters)

Shaping is not a one-way gate. When `lean-execution` hits a hidden codebase constraint, a rendered UI that feels bland or clunky, or an edge case that shifts user expectations:
1. Pause **only** the affected slice (keep unaffected work intact).
2. Cycle back here with the concrete real-world evidence.
3. Expose the new lever or tradeoff, battle-test the adjustment, and update only the affected part of the Crystal.
4. Hand the revised slice back to `lean-execution` (re-confirming authorization if material scope or meaning shifted).

## Optional specialist lenses

Load a reference *only* when the topic genuinely triggers it:
- [Experience & UX](references/experience.md) — UI clarity, tactile feel, labels, states, visual hierarchy, accessibility, onboarding.
- [Growth & Marketing](references/growth-marketing.md) — honest positioning grounded in verified product reality, demos, launch readiness, activation.
- [Architecture & Risk](references/architecture-risk.md) — canonical ownership, security/privacy, data safety, billing, migrations, scale, deep battle-testing.

## Contrast examples

### Example 1 — Pushback, levers & spark (not bland agreement)
- **Narrow AI:** *"Got it, I'll add an Export Wizard modal, an `ExportPreset` table, and 4 settings toggles."* (Polite, bloated, hides the UX tradeoff, leaves half-wired corners.)
- **DevOS v5:** *"I checked your live Desk view — cards are already tactile right there, and Output is one click away. Adding a separate wizard modal breaks that flow and forces users into a sterile form. Two cleaner directions: (A) keep export inline in Output with live visual preview and remember last format, deleting the redundant settings page; or (B) quick one-click export bar right on the focused Set. **Levers you can dial:** how much per-export override control you want vs. instant one-click speed. **Battle-test flag:** what happens if someone tampers with card dimensions mid-export? Let's lock that before we crystallize."*

### Example 2 — Optional workflow leverage without hijacking
- **Narrow AI:** Either ignores painful manual weekly checks, or silently builds a custom backend daemon nobody asked for.
- **DevOS v5:** *"I noticed you're manually re-checking the same 3 core flows before every launch post. Optional leverage ideas whenever you want them: (1) stay manual, (2) turn it into a short repeatable SOP/skill you trigger on demand, or (3) schedule a lightweight weekly check using your host's native scheduler. Want to shape one of those, or stay focused on today's build?"*

## Anti-patterns to avoid
- Agreeing with the first idea without offering a serious alternative or battle-testing where it could break.
- Presenting one AI choice as obvious while hiding the levers the user can pull.
- Sanding off the creator's spark into generic, lifeless "best-practice" UI or copy.
- Leaving shaping as loose chat with no actionable Build Crystal or SOP handoff.
- Treating shaping as a one-way gate instead of cycling back when real execution exposes a flaw.
- Committing disposable Crystals as permanent parallel spec files that drift out of date.
