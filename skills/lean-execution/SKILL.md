---
name: lean-execution
description: "ALWAYS load with Development OS before executing an authorized change — from a Build Crystal, a Playbook/SOP Crystal, or a routine established bug fix — across code, design, workflows, setups, or marketing. Checks native capabilities first, aligns workspace truth before mechanics, proves one vertical slice early, preserves mutation integrity, verifies at the real boundary, and loops back to shaping if reality fights back. Not for audits or unsettled product ideas."
---

# Lean Execution

*If `development-os` isn't already active in this session, load it alongside this skill and check for the user's Personal Counterpart.*

> **Trust the last save, make the working space speak the new truth first, align the mechanics cleanly underneath, prove it at the real boundary, and keep only the evidence worth carrying.**

Lean Execution carries **any crystallized handoff** into reality — a **Build Crystal** (code/UI/architecture), a **Playbook / SOP Crystal** (workflows, setups, marketing/launch assets), or a routine bug fix with established behavior.

## The 6-step execution flow

Follow this sequence cleanly. Compress steps that don't apply (for example, a pure internal refactor or typo fix won't need doc updates), never skip real-boundary proof.

### 1. Anchor & Baseline *(trust the last save + native-first check)*
- Confirm exact authorization via `development-os` and anchor on the Crystal (or established bug contract).
- Verify the known-good saved state (git branch/head, staging/live environment, or current workflow) as your recoverable baseline.
- Read repo-local rules (`AGENTS.md`, build/test commands, delivery policy) once and map 3–5 concrete moves using your host's native checklist/plan view, naming the **canonical owner** for each move.
- **Native-capability check at external boundaries:** Before writing custom wrappers, scripts, or abstractions touching an external platform (GitHub, Vercel, Supabase, Clerk, Stripe, Drive, or the AI host), inspect the provider's native capability first and prefer the smallest native primitive that preserves the guarantee — without provider worship or unnecessary lock-in.

### 2. Align Workspace Truth First *(kill drift upfront)*
Because the last save is recoverable, make your active working space **speak the intended truth first**, then line up the underlying mechanics to match:
- **Living docs first:** When durable product behavior or workflow changes, update the existing canonical living doc(s) upfront so documentation never becomes a forgotten afterthought. *(Never invent new parallel spec or diary files.)*
- **Durable tests second:** Retire obsolete tests for intentionally changed/retired behavior, and update or write durable behavior tests for the new/changed guarantees (following the testing rules below).
- *(For non-code work — design, workflows, marketing: stage the canonical target draft/surface first so execution works directly against the real deliverable.)*

### 3. Prove the Spine First *(riskiest unknown + one vertical slice — cheaply first)*
- Tackle the **hardest unknown or riskiest seam first**, and wire **one complete end-to-end vertical slice** before building wide or polishing edges.
  - *In code:* iterate in the project's lowest-friction environment first (local dev server / local build / local checks — zero unnecessary push, CI, or deploy spam) so you feel immediately whether the Crystal holds up.
  - *In workflows/marketing/design:* dry-run or draft **one** complete real core asset/pass end-to-end before scaling variants or automating it.

### 4. Finish Cohesively — or Loop Back *(canonical owners + circuit breaker)*
- Complete the remaining authorized changes cleanly: change **canonical owners** instead of bolting on workarounds or shadow state, preserve the Crystal's **spark and feel**, and keep diffs/deliverables tight and reviewable.
- **Hard circuit breaker (closed-loop re-entry):** The moment reality fights back — a hidden codebase constraint, a rendered UI that feels clunky or bland, or an edge case that shifts user expectations — **never hack around it or silently invent product rules**. Pause *only* the affected slice, cycle back to `shape-and-crystallize` with concrete evidence, re-align, and resume.
- **For established bugs:** reproduce at the smallest real boundary → identify the violated guarantee → fix the canonical owner → verify at the real boundary. If expected behavior itself is unclear, loop back to `shape-and-crystallize` instead of letting old tests decide.

### 5. Verify at the Real Boundary, Loop Back if Needed & Prune
- Run the aligned durable tests and focused checks in the project's local/fast lane first.
- **Follow the project's own verification & delivery flow** (local artifact/build, PR + Preview/Staging, trunk + feature flags, draft → publish, or whatever the project defines — never force one fixed branching or deployment pattern). Where a deployed/staging step is needed to verify live behavior, **batch one cohesive candidate** rather than spamming tiny pushes or micro-PRs for half-finished pieces. Unit mocks prove internal logic — **never live UI feel or external reality**.
- **Verification loop-back (two clean return paths):**
  - If verification catches an **execution defect** (bug, broken wiring, missed edge case, rough corner whose intended behavior is already clear) → **loop back to Step 3/4 (Build)**, fix the canonical owner, and re-verify.
  - If verification catches a **product/feel defect** (built to the Crystal, yet feels wrong, clunky, or breaks an assumption) → **loop back to `shape-and-crystallize`** for just the affected slice.
- **Prune ruthlessly:** delete all temporary probes, debug scripts, and scratch fixtures; retire superseded code paths in scope; confirm nothing added needless complexity.

### 6. Independent Review, Mutation Integrity & Gated Delivery
- **Fresh-context review (don't just grade your own homework):**
  - When your host supports subagents (Antigravity, Claude Code, Codex), spin up a **separate clean-context reviewer** for substantial changes — give it only the diff/built artifact, Crystal, and Project Soul (no build history) to check for missed edge cases, complexity, or half-finished *"don't look over there yet"* corners.
  - On single-agent hosts, step back and run a skeptical cold-read of the built artifact as a whole. If anything falls short, loop back before delivering.
- **Mutation integrity & read-before-replay:**
  - Distinguish local state from published remote authority; never claim a push, PR, deploy, publish, or external mutation succeeded until authoritative remote state moved.
  - After any interrupted, timed-out, or ambiguous external write, inspect authoritative remote state before replaying so you never duplicate or clobber records; if a multi-effect write partially landed, report it honestly as partial (neither zero nor complete) and reconcile before retrying.
- Deliver one cohesive candidate through the project's native delivery path and keep human acceptance separate from production/public promotion (such as merging to production/main, publishing live, or destructive ops).
- Hand back a concise delivery summary (what changed, exact real-boundary proof, any remaining risk, and what awaits human eyes or approval) plus the connector-sectioned Run Receipt (honoring the user's Personal Counterpart cadence).

## Evidence & testing guidelines

**Core rule:** permanent tests should protect stable underlying behavior so the UX/UI and implementation stay free to evolve around them. *(If a project's `AGENTS.md` or the user's Personal Counterpart sets a stricter testing rule, follow that stricter rule.)*

1. **When a test earns permanence:** Keep a permanent test only when all three hold:
   - **Real harm, core contract, or Rule of Two:** Breaking this guarantee would hurt users, corrupt/lose data, breach auth/privacy/security, break billing/entitlements, break migrations/file formats/public contracts, break a core user promise — **or** it fixes a **repeat bug** (came back after a prior fix) or **live-user production bug**. *(First-time one-off bugs on moving features or early UI flows: reproduce → fix the canonical owner → verify live at the real boundary → delete the temporary repro probe instead of pouring permanent test cement around moving parts.)*
   - **Survives UI & refactor churn:** It asserts stable behavior underneath or an end-to-end user outcome — never CSS layout, internal helper names, exact DOM structure, or brittle snapshots that shatter when you polish the UI.
   - **Non-redundant:** Don't stack overlapping unit tests on top of one clean contract or boundary test.
2. **Three distinct evidence lanes (never mix them):**
   - **Temporary probes (delete when done):** One-off repro scripts, debug logs, diagnostic checks, scratch fixtures. Use freely; always remove before delivery.
   - **Durable guardrails (keep permanently — be selective):** Fast, refactor-proof tests protecting behavior underneath (auth, data safety, billing, serialization/exports, migrations, core state invariants, repeat or live-user behavior bugs, and a small set of critical end-to-end outcome checks).
   - **Live boundary acceptance (don't automate taste):** Visual feel, layout polish, tactile UX, and live provider behavior belong to real app/preview inspection and human eyes — not brittle UI snapshot suites.
3. **Simplify before testing:** Before writing a regression test or heavy mock layer, ask whether a cleaner canonical design (stronger types, schema validation, single source of truth) eliminates that class of bugs outright.
4. **Tests are evidence, never product authority:** Never bend accepted product behavior around an obsolete test just to make CI green.

## Contrast example

- **Narrow AI:** Edits 12 files horizontally, leaves docs stale, writes 9 brittle DOM/mock unit tests, quietly invents a fallback modal on a state conflict, reviews its own diff in the same chat, and reports *"Done — all tests pass!"*
- **DevOS v5:** Anchors on the last commit, checks native capabilities first, updates the canonical living doc and aligns durable behavior tests upfront, proves the riskiest seam in one vertical slice, pauses and cycles back to `shape-and-crystallize` when a state conflict shifts UX, finishes the canonical fix cleanly, verifies the live rendered flow in preview, deletes its scratch probe, runs a clean-context reviewer pass, and hands over a tight PR awaiting your eyes.

## Anti-patterns to avoid

- Diving into code before checking the baseline, native capabilities, or aligning living docs and durable tests when behavior changes.
- Building wide across many files before proving the riskiest seam in one end-to-end slice.
- Silently inventing UX or bolting on workarounds instead of fixing the canonical owner or looping back to shaping.
- Writing coverage-theater tests, brittle UI snapshots, or permanent regression cement for one-off bugs on moving UI — or conversely letting a core-contract or repeat bug stay unguarded.
- Leaving behind scratch probes, stale docs, obsolete tests, or unasked static Crystal files.
- Blindly retrying an interrupted push, deploy, or external mutation without verifying actual state first.
