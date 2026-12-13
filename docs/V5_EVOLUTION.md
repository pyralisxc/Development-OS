# Development OS v5 — Evolution & Maintainer Context

This document lives in the repository for maintainers — **it is not packaged into runtime `skills/`**. It preserves the design lessons from v3.5–v4.2 and explains why v5 is structured the way it is.

## Why v5 happened

By v4.2.0, the five runtime skills and their references had grown to ~1,600 lines (~92 KB). Two structural problems followed:

1. **Governance crowded out craft.** Nearly half the suite (466 lines in `development-os/SKILL.md` alone) consisted of defensive protocol machinery — 6-tier wait stewardship, execution receipt attestation templates, buffered-read wrapper recovery, and multi-channel approval edge cases accumulated from earlier ChatGPT/Codex/Conductor friction. Modern harnesses own those runtime mechanics natively; keeping them in runtime prompts diluted model attention and made agents cautious and bureaucratic instead of insightful.
2. **Prose-locked validation blocked compression.** `src/validate.ts` asserted dozens of exact v4 heading and phrase strings inside `SKILL.md`, preventing simplification even when modern models no longer needed repeated boilerplate.

## Key shifts from v4 → v5

| Area | v4.2 | v5.0 |
|---|---|---|
| **Skill suite** | 5 skills (~91 KB with refs) | 4 lean skills (~40 KB total with refs; ~4–5k tokens per active session): `development-os`, `personal-profile`, `shape-and-crystallize`, `lean-execution` |
| **Personalization** | None inside DevOS (relied on separate external "brain" repos) | Built-in `personal-profile` skill: conversational setup of a private Personal Counterpart (*who you are + who the agent is for you + live tensions + optional wider reality table*), Predictability Test, Day-1 jumpstart walkthrough, and living calibration |
| **Shaping & soul** | Heavy backend/systems contract language in `founder-to-feature`; pushback separated into `specialist-reasoning` | Unified `shape-and-crystallize` covering code, UX/design, workflows, setups, and marketing: live reality first, protecting the creator's spark, User-Steerable Levers, Cold Outsider / Ego-Breaker pass (with optional clean-slate subagent), adversarial battle-testing, optional workflow leverage, in-conversation Build or SOP Crystal, and closed-loop re-entry |
| **Execution & evidence** | 18 topical rule sections across 2 skills (`lean-repository-execution` + `evidence-stewardship`) | Concrete 6-step Truth-First Execution Flow (*Anchor → Align Living Docs & Durable Tests First → Prove Spine Locally → Finish or Loop Back → Real-Boundary Verify & Prune → Fresh-Eyes Audit & Gated Delivery*) + sharp 4-rule Evidence & Testing guidelines |
| **Quality vs. speed** | Implicit | Explicit Rule #1 in `development-os`: *Quality and clarity over speed* |
| **Repo vs. runtime** | Edge-case playbooks shipped in `skills/*/references/` | Edge cases, philosophy, and eval history stay in `docs/` & `evals/`; `skills/` stays lean |

## Preserved maintainer telemetry (from v4)

When auditing whether DevOS is actually working in real projects, watch three founder-rescue signals trend downward:

- **Founder-representation rescue:** the human had to originate a materially cleaner product model that available context should have surfaced.
- **Founder-discovery rescue:** the human had to know which question to ask before the agent noticed a material flow or system flaw.
- **Founder-completeness rescue:** the human caught an omitted edge case, tampering scenario, or "don't look over there yet" corner after the agent treated coverage as sufficient.

Repeated founder rescue is R&D signal for improving the relevant skill or Personal Counterpart — never a reason to append a defensive policy clause per incident.

## Harness composition notes (Antigravity, Codex, Claude Code, Cursor, ChatGPT)

Modern 2026 agent harnesses already enforce tool sandboxes, file/command permissions, native plan modes, checklists, subagents, `AGENTS.md` loading, and 3-tier progressive disclosure for `SKILL.md`.

- **Let the host own enforcement and UI scaffolding.** Do not duplicate permission dialogs, tool discovery loops, or execution-receipt diaries inside runtime skills.
- **Feed quality into native host primitives.** Use `shape-and-crystallize` to shape *what* goes into a host's plan mode, use native subagents opportunistically as a clean-slate Cold Outsider on major shapes, and use native schedulers when offering optional workflow leverage.
- **Retire v4-era artifacts cleanly.** Historical v3.5–v4.2 skills, references (`execution-receipts.md`, `operating-boundaries.md`), and the 97 v4-coupled eval scenarios remain permanently preserved in Git history before `v5.0.0`.
