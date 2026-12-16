# Live Project Audit Playbook (`Inspect`)

> **Natural consequence:** Auditing from stale docs, mocks, or half-connected surfaces hides the exact broken promises real users hit first; walking live reality read-only — and naming every surface you couldn't reach — surfaces the truth before anyone builds on sand.
> *"For a successful technology, reality must take precedence over public relations, for Nature cannot be fooled."* — Richard P. Feynman, Appendix F, Rogers Commission Report (1986)

Load this before auditing an existing codebase, live app, workflow, or marketing surface.

1. **Map access, auth & role tiers first (Phase 1):** Before running blind browser clicks or guessing from partial connectors, check what *this* surface can actually see vs. what needs a code or browser worker — and list the reachable user tiers (guest, signed-in, owner/admin, live provider/connector states). Name every blocked or unverified surface upfront instead of faking coverage.
2. **Walk live reality read-only:** Open the running app, live site, git history, or actual workflow before relying on static code lint or old docs. Note how it actually feels to a real user today, and separate **surface/state checks** (connectors, deploys, saved data) from **code checks** and **hands-on UX feel**.
3. **Respect the read-only boundary:** An audit is never permission to edit files, open PRs, or mutate external systems.
4. **Play back what is true and confirm accuracy:** Summarize the current state plainly — `Inspect` is done when the user agrees your playback matches reality.
5. **Group findings cleanly (never dump a wall of lint):**
   - **Broken promises & blockers** — broken user flows, trust killers, data/auth/billing hazards, or **Project Soul vs. live reality vs. public-promise contradictions** (claims that outrun what works today).
   - **Spark & flow opportunities** — rough corners, confusing flows, or high-leverage UX/copy improvements.
   - **Cleanup & debt** — stale docs, dead paths, or complexity worth pruning later.
6. **Hand off cleanly into `Shape` or `Build`:** Offer 2–3 focused entry points so the user can pick **one** slice to explore, shape, or fix next.
