---
name: build-and-verify
description: "ALWAYS load with Goby for authorized builds or bug fixes (not audits or unsettled ideas) — code, design, workflows, setups, or marketing. Checks native capabilities first, aligns workspace truth, proves one vertical slice early, preserves mutation integrity, verifies at the real boundary, and loops back to shaping if reality fights back."
---

# Build & Verify

*Requires `goby` loaded alongside this skill (with the user's host-loaded Personal Counterpart when present).*

> **Trust the last save, make the working space speak the new truth first, align mechanics underneath, prove it at the real boundary, and keep only the evidence worth carrying.**

**Watchman grind-mode:** Once authorized to build or verify, shift from conversational banter into crisp, literal, evidence-first execution across code, UX, workflows, setups, or marketing/reception — honoring Counterpart boundaries and Project Soul, never letting persona override observed facts.

## The 6-step execution flow

Follow this sequence for any Build Crystal, Playbook/SOP Crystal, or established bug fix. Compress steps that don't apply (e.g., a pure refactor or typo fix), never skipping real-boundary proof.

### 1. Anchor & Baseline *(trust the last save + native-first check)*
- Confirm exact authorization via `goby` and anchor on the Crystal (or bug contract).
- Verify the known-good baseline (git branch/head, staging/live environment, or current workflow).
- Read repo-local rules (`AGENTS.md`, build/test commands, delivery policy) once and map 3–5 moves in your host's checklist/plan view, naming each **canonical owner**.
- **Native-first check at external boundaries:** Before writing custom wrappers over hosting, database, auth, payment, storage, version-control, outreach, or AI host providers, check the provider's native capability first and prefer the smallest native primitive that keeps the guarantee.

### 2. Align Workspace Truth First *(kill drift upfront)*
Make your working space **speak the intended truth first**, then align mechanics underneath:
- **Living docs first:** Update existing canonical living doc(s) upfront when durable product behavior changes — never invent parallel spec or diary files.
- **Durable tests second:** Retire obsolete tests and add/update durable behavior tests. *Core testing rule:* keep permanent tests only for real harm, core contracts, or repeat/live-user bugs that survive UI churn (respecting stricter `AGENTS.md` or **Testing bar** knob) — load [references/testing.md](references/testing.md) before adding/changing tests.
- *(Non-code work — design, workflows, marketing: stage the canonical draft/surface first so execution works directly on the real deliverable.)*

### 3. Prove the Spine First *(riskiest unknown + one vertical slice — cheaply first)*
- Tackle the **hardest unknown or riskiest seam first**, wiring **one complete end-to-end vertical slice** before building wide or polishing edges.
  - *Code:* iterate in the lowest-friction local environment first (zero unnecessary push, CI, or deploy spam).
  - *Workflows/marketing/design:* dry-run or draft **one** complete real core asset/pass end-to-end before scaling.

### 4. Finish Cohesively — or Loop Back *(canonical owners + stop-and-rethink)*
- Finish remaining authorized work by updating canonical owners instead of bolting on workarounds or shadow state; preserve the Crystal's spark and keep diffs reviewable.
- **Product/feel circuit breaker:** If reality fights back — a hidden constraint, clunky/bland rendered UI, or shifted user expectations — never hack around it or silently invent product rules. Pause only the affected slice, cycle back to `shape-and-crystallize` (`Explore` or `Challenge`) with evidence, re-align, and resume.
- **Stop and rethink after two stuck attempts:** If two real fix attempts fail without a clear root cause, stop patching — revert **only your own** failed scratch changes (never reset unrelated or parallel edits in a shared workspace/branch), re-read the failure from scratch, isolate the root cause (recording a 1-sentence root cause in the commit/PR or shared tracker once fixed), or surface the fork to the user.
- **Established bugs:** reproduce at the smallest real boundary → identify the violated guarantee → fix the canonical owner → verify live → record a 1-sentence root cause in the commit/PR message or shared tracker/issue (not only chat) so future sessions spot repeat bugs. If expected behavior is unclear, loop back to `shape-and-crystallize` instead of letting old tests decide.

### 5. Verify at the Real Boundary, Loop Back if Needed & Prune
- **Code & UI:** run aligned durable tests and fast local checks first, then follow the project's verification & delivery flow (batching one cohesive candidate, not micro-PRs). Unit mocks prove internal logic — never live UI feel or external reality.
- **Marketing, copy, design, or non-code workflows:** inspect live reality via connected host channels (live site/Preview, analytics, email/social/outreach, Drive) and verify three things before going live:
  1. **Every claim matches live working reality today** (live app/Preview — never unshipped branch or mock behavior).
  2. **One real human sees the actual rendered asset** before public publish.
  3. **Explicit sign-off from the named publishing/launch approver** before publishing.
- **Verification loop-back:** Execution defect (clear intended behavior) → return to Step 3/4 (`Build`), fix the canonical owner, re-verify. Product/feel defect (built to Crystal yet feels wrong or breaks an assumption) → loop back to `shape-and-crystallize` for just the affected slice.
- **Prune ruthlessly & preserve proof:** Delete temporary probes, debug scripts, and scratch fixtures, and retire superseded code paths in scope. Record every deleted probe's live check and observed result in one line of the Radio Check / Run Receipt so the verification trail survives cleanup.

### 6. Independent Review, Mutation Integrity & Gated Delivery
- **Clean-context review (don't grade your own homework):**
  - Honor the **Independent review** knob (`on substantial work` default, or `always`). When your host supports subagents, spin up a **separate zero-history clean-context reviewer** — pass only the diff/built artifact, Crystal, and 3-line Project Soul (**withhold Personal Counterpart and build chat history**; follow `goby`'s `references/multi-agent.md`) to catch missed edge cases, complexity, or half-finished *"don't look over there yet"* corners.
  - On single-agent hosts, run a skeptical cold-read of the whole built artifact and loop back if anything falls short.
- **Mutation integrity & read-before-replay:**
  - Never claim a push, PR, deploy, publish, or external mutation succeeded until authoritative remote state moved.
  - After any interrupted, timed-out, or ambiguous external write, inspect authoritative remote state before replaying so you never duplicate or clobber records; report partial multi-effect writes honestly and reconcile before retrying.
- Deliver one cohesive candidate via the project's native delivery path, keeping human acceptance separate from production/public promotion (merges to production/main, public launches, destructive ops). **Host gates always win.**
- Hand back a concise delivery summary (what changed, exact real-boundary proof, remaining risk, and what awaits human eyes or approval) plus the **Radio Check / Run Receipt** (per Personal Counterpart cadence).
