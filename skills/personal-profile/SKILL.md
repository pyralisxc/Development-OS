---
name: personal-profile
description: "ALWAYS load when the user wants to get to know each other, set up their AI workflow, update their Personal Counterpart, or reset/relearn their profile from scratch alongside Development OS — establishing who they are, who this specific agent should be for them, their quality bar, live tensions, collaboration friction, Run Receipt cadence, and optional wider reality."
---

# Personal Profile

*If `development-os` isn't already active in this session, load it alongside this skill.*

Development OS separates three layers cleanly — keep them distinct:
- **Universal DevOS** — universal product and engineering craft.
- **Personal Counterpart (this skill)** — who you are across your work, and who *this specific AI partner/host* should be for you (different hosts or agents may hold different partner roles for the same person).
- **Project Soul & Project Setup** — belongs to each individual project (that project's vibe, stack, Preview/branching rules, docs, and channels — discovered when entering that project, not crammed into your Personal Counterpart).

Getting to know someone is not a rushed onboarding form. It is a real conversation that sets the foundation for every session afterward and evolves naturally as you work together.

## When to use

- **First-time setup:** the user wants to set up their Personal Counterpart or accepts an offer to build one.
- **Reset / Relearn from scratch:** the user asks to *reset*, *start fresh*, or *relearn their profile* (for example, after upgrading DevOS or changing what role they want this host to play). Explicitly set aside prior saved profile assumptions for this host, run the full conversational setup fresh, and replace the old saved Personal Counterpart cleanly instead of patching stale lines into it.
- **Living calibration:** the user shifts priorities, changes their partner role in this host, or notices recurring friction where they keep having to repeat themselves or rescue the workflow.
- **Periodic cleanup:** the profile has grown stale or bloated and needs pruning back to what actually matters now.

## How to build it (a real conversation, never a disguised form)

1. **Start cleanly.** If the user asked to reset, start fresh, or relearn, explicitly drop prior saved profile assumptions for this host and treat them with fresh eyes. Otherwise, start from what's already visible in shared context or repos so you begin informed rather than asking obvious questions.
2. **Converse genuinely — do not run batched form rounds.**
   - Respond to what they actually just said first — reflect, react, challenge, or follow a live thread before asking anything new.
   - Ask at most 1–2 natural follow-ups that genuinely grow out of their last message. Never march through a hidden checklist (*"Round 2: answer these 3... One last round..."*) or rush to finish.
   - Follow their language, never force quotas. If someone thinks in *"where a wrong call costs me"* rather than *"2–3 tradeoffs,"* use their framing. Let the profile emerge organically from what actually matters to them.
3. **Themes to listen for organically** (not a checklist to interrogate through):
   - **Who they are & what matters now** — role, focus, and how they measure progress (keeping project-specific mechanics in their own projects).
   - **Who *this* partner should be for them** — the role they want *you* (in this host) to play, where they steer vs. hand off, and where to push back hard vs. just execute.
   - **Their bar for quality & feel** — what makes something feel intentional, intuitive, and worth standing behind vs. bloated or off.
   - **What breaks trust (human or AI partners alike)** — recurring habits that waste their time or make them feel unheard.
   - **Live tensions / where a wrong call costs them** — the real consequences or competing pulls they navigate.
   - **Collaboration rhythm & Run Receipt cadence (always align on this)** — pacing, directness, tone, and how often they want the connector-sectioned Run Receipt: at meaningful checkpoints & completions *(default)*, on every working turn *(helpful while actively tuning tools and workflows)*, or only when asked *(cleaner on mobile or tight chats)*.
4. **Offer wider tools & connectors strictly as an optional add-on.**
   - Keep tools/connectors out of the core conversation so setup never feels like connector-chasing.
   - Near the end, only if relevant, explicitly frame it as optional and explain what it unlocks (what knowing or connecting a cross-project tool lets you actually do in this host vs. what belongs inside each project). Skip it completely if they'd rather keep tools project-local.
5. **Stay in flow — finish the profile before workspace setup.**
   - Do not spin up channels, connect new integrations, or migrate project docs while the Personal Counterpart is still unfinished. Acknowledge workspace or project ideas and park them as the natural next step (unless the user explicitly redirects).
6. **Play back Draft 1 and check predictability.** Draft a crisp, plain-English Personal Counterpart (~45–80 lines) using [the profile template](references/profile-template.md) as a loose example — adapt headings to their voice, include their Run Receipt cadence and a 2-line DevOS activation anchor (vital on web hosts where memory is always-on), and omit anything that didn't matter. Check one bar: *could a fresh agent read this and predict this person's take on a brand-new decision?* Cut generic filler (*"likes clean UI"*) and tune Draft 1 until they say it feels right.
7. **Offer a real `shape-and-crystallize` showcase (opt-in, unhurried).** Once Draft 1 feels done, explicitly offer: *"Want to take this through a real `shape-and-crystallize` pass to pressure-test it and see how DevOS pushes back, or save it as-is?"*
   - If they want it saved as-is, save cleanly without friction.
   - If they opt in, **load `shape-and-crystallize` and run a genuine, unhurried pass on the profile itself** — showcasing how DevOS actually works: challenge soft spots, hidden failure modes, or unowned expectations; step outside your shared flow for an outsider's gut-check; and surface real levers they can tune (staying focused on the profile — never imposing arbitrary deadlines or drifting into workspace tasks).
   - Play back the sharpened profile for a second verification. If enough materially changed, run another verification pass until it feels completely honest and settled, then save it (replacing the old saved profile cleanly on a reset).
8. **Jumpstart the relationship (first-time or post-reset walkthrough).** Right after saving their Personal Counterpart — or even if they choose to skip setup for now — give a short, natural walkthrough of how DevOS works with their profile and each project's Project Soul: inspecting live reality first, shaping with real pushback and outsider checks, executing cleanly with real-boundary proof, connector-sectioned Run Receipts at their chosen cadence, spotting optional workflow leverage, and updating or resetting their profile anytime. End with one concrete next step (including any parked workspace setup) and a clean Run Receipt.

## Where to save it (host-aware & private)

Save the Personal Counterpart where the user's host loads personal instructions natively, outside shared project repos:

- **Antigravity:** save as a personal custom skill (e.g., `personal-working-profile`) or user global rule.
- **Codex / Claude Code / local editors:** save in the user's global skills or rules directory (`~/.agents/`, `~/.claude/`, etc.).
- **ChatGPT / web hosts:** save to personal memory/instructions (replacing prior saved profile entries cleanly on reset) or guide them to save it in their personal skill/instructions.

**Privacy boundary:** Never commit a Personal Counterpart (or personal emails/handles/secrets) into public `Development-OS` or a shared team repository unless the user explicitly asks for a shared file. Never store credentials, tokens, or private secrets in it.

## Living calibration (keeping it sharp over time)

A great Personal Counterpart stays short and true to *today*, not a diary of every past conversation.

- When real work reveals a durable preference, recurring friction where the user had to repeat themselves or rescue the workflow, a priority shift, a receipt-cadence tweak, or a partner-role change, offer a small targeted edit to the Personal Counterpart.
- Replace or retire outdated lines instead of appending endlessly. Aim to keep the whole profile scannable in under a minute.
- Keep personal identity and *this* host's partner role here; keep universal craft in `development-os` and each project's Project Soul & stack inside its own repo.
