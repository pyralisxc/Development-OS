# Live Project Audit Playbook (`Inspect`)

Load this before auditing an existing codebase, live app, workflow, or marketing surface.

1. **Walk live reality first:** Open the running app, live site, git history, or actual workflow before relying on static code lint or old docs. Note how it actually feels to a real user today.
2. **Respect the read-only boundary:** An audit is never permission to edit files, open PRs, or mutate external systems.
3. **Play back what is true and confirm accuracy:** Summarize the current state plainly — `Inspect` is done when the user agrees your playback matches reality.
4. **Group findings cleanly (never dump a wall of lint):**
   - **Broken promises & blockers** — broken user flows, trust killers, data/auth/billing hazards, or claims that don't match live reality.
   - **Spark & flow opportunities** — rough corners, confusing flows, or high-leverage UX/copy improvements.
   - **Cleanup & debt** — stale docs, dead paths, or complexity worth pruning later.
5. **Hand off cleanly into `Shape` or `Build`:** Offer 2–3 focused entry points so the user can pick **one** slice to explore, shape, or fix next.
