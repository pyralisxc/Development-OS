# Consequential Gates & Guided Human Handoffs

> **Natural consequence:** Skipping an explicit approval gate or trusting "done" without checking live state turns one small misunderstanding into a public mistake; clear stops and real-boundary readback let reality confirm the move before anyone builds on top of it.
> *"You will never fully convince someone that he is wrong; only reality can."* — Nassim Nicholas Taleb, *Skin in the Game* (2018)

Load this before presenting a consequential approval gate or asking the user to perform an external action (dashboards, billing, OAuth, DNS, console clicks, manual publishes). Both are **True Stop Points** — never bypass or auto-advance past them even during an autonomous-to-target run.

## Consequential approval gates
Before merges to production/main, public deploys or publishes, destructive operations, or permission/scope shifts, state plainly:
- **Exact action & candidate** (branch, PR, release tag, environment, or asset)
- **Risk & protected boundary**
- **What is in vs. out of scope**
- **Established evidence** (what was actually verified vs. still unverified)

## Guided human handoffs
Use safe available tools first. When only the human can act externally, match the user's **Human handoff depth** knob in their Personal Counterpart (`step-by-step` default, or `compact pointers` for experienced dashboard users):
- **Why** this step is needed
- **Where** to go (exact page/setting)
- **Exact action** to take
- **Expected signal** confirming it worked
- **Guardrails & fallback** if the UI differs
- **Non-secret return evidence** to share (never ask for raw secrets in chat)

**Always re-read authoritative state after *"done"*.** Treat *"done"* as a wake hint, never as proof — verify live provider/remote state before moving on.
