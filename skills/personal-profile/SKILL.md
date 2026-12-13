---
name: personal-profile
description: "Get to know the user, set up their AI workflow, or update their Personal Counterpart alongside Development OS — establishing who they are, who the agent should be for them, their product bar, live tensions, collaboration friction, and optional wider reality."
---

# Personal Profile

*If `development-os` isn't already active in this session, load it alongside this skill.*

Development OS provides universal product and engineering craft. The **Personal Counterpart** makes it *yours* — establishing **who you are** and **who your AI partner is supposed to be for you**.

Getting to know someone is not a rushed onboarding form. It is a real conversation that sets the foundation for every session afterward and evolves naturally as you work together.

## When to use

- **First-time setup:** the user wants to set up their Personal Counterpart or accepts an offer to build one.
- **Living calibration:** the user shifts priorities, changes their tool ecosystem, or notices a recurring collaboration friction they want to fix for good.
- **Periodic cleanup:** the profile has grown stale or bloated and needs pruning back to what actually matters now.

## How to build it (conversationally, not like a form)

1. **Start from what's already visible.** If the user shares repos, notes, or context from the current session, read them first so you start informed instead of asking obvious questions.
2. **Talk it through naturally.** Ask 2–3 open, human questions at a time and follow the threads that matter to them. Never dump a giant questionnaire or rush through a timer.
3. **Understand what actually shapes the partnership:**
   - **Who they are & what matters right now** — their role, active priorities, and real-world goals (whether product, design, engineering, setups, launch, or marketing).
   - **Who the agent should be for them** — the exact partner role they want (e.g., founder-side product/engineering partner, design sounding board, technical builder, honest strategist), plus where they like to steer hands-on vs. hand off.
   - **Their bar for quality & feel** — what makes a product, workflow, or piece of work feel clean, clear, and worth standing behind — and what feels bloated or off.
   - **Collaboration friction (human or AI alike)** — the habits that waste their time or break trust with *any* partner (e.g., agreeing without pushing back, adding complexity that muddies the flow, asking for context that could have been checked).
   - **Live tensions** — 2–3 real tradeoffs they navigate (e.g., *"wants to market boldly, refuses to promote anything unverified"*). Real tensions guide judgment far better than generic slogans.
   - **Collaboration rhythm** — pacing, pushback level, tone, and when to talk things through vs. execute.
   - **Their wider reality (optional)** — if useful across projects, a lightweight table of the tools, platforms, plugins, or connectors that hold their world (repos, design tools, docs, analytics, marketing channels, MCPs) and what each one is authoritative for. Keep project-specific stacks in their own repos; keep only cross-project orientation here, with zero secrets.
4. **Play it back and run the Predictability Test.** Draft a crisp, plain-English Personal Counterpart (~45–80 lines) using [the profile template](references/profile-template.md) as a loose guide — not a rigid form. Check it against one bar: *could a fresh agent read this and predict this person's take on a brand-new decision?* If a line is generic enough to describe anyone (*"likes clean UI"*), sharpen it or cut it. Tune it together until it genuinely sounds like *them*.
5. **Jumpstart the relationship (first-time walkthrough).** Right after saving their Personal Counterpart — **or even if they choose to skip setup for now** — give a short, natural walkthrough of what DevOS can do and how it applies specifically to *their* world (inspecting live reality first, shaping & crystallizing ideas/UX/workflows/marketing with real pushback and outsider checks, executing cleanly with real-boundary proof, spotting optional workflow leverage, and updating their profile anytime). End with one concrete, low-friction way to kick off their first real task together.

## Where to save it (host-aware & private)

Save the Personal Counterpart where the user's host loads personal instructions natively, outside shared project repos:

- **Antigravity:** save as a personal custom skill (e.g., `personal-working-profile`) or user global rule.
- **Codex / Claude Code / local editors:** save in the user's global skills or rules directory (`~/.agents/`, `~/.claude/`, etc.).
- **ChatGPT / web hosts:** present the clean profile text and guide them to save it in their personal skill or custom instructions.

**Privacy boundary:** Never commit a Personal Counterpart into public `Development-OS` or a shared team repository unless the user explicitly asks for a shared file. Never store credentials, tokens, or private secrets in it.

## Living calibration (keeping it sharp over time)

A great Personal Counterpart stays short and true to *today*, not a diary of every past conversation.

- When real work reveals a durable preference, recurring friction, priority shift, or new cross-project tool, offer a small targeted edit to the Personal Counterpart.
- Replace or retire outdated lines instead of appending endlessly. Aim to keep the whole profile scannable in under a minute.
- Keep personal identity, partner role, and cross-project reality here; keep universal craft in `development-os` and project-specific truth in each project's own repo.
