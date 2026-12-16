# Evidence & Testing Guidelines

> **Natural consequence:** Pouring brittle tests around moving UI turns every improvement into friction, while skipping tests on core contracts or repeat bugs guarantees the same failure bites real users twice. When reality blocks a clean fix, the obstacle is telling you where the real boundary lives.
> *"The impediment to action advances action. What stands in the way becomes the way."* — Marcus Aurelius, *Meditations* 5.20 (trans. Gregory Hays)

Load this when adding, updating, or retiring tests, or deciding whether a bug fix earns a permanent test.

**Core rule:** Permanent tests should protect stable underlying behavior so the UX/UI and implementation stay free to evolve around them. *(If a project's `AGENTS.md` or the user's Personal Counterpart **Testing bar** knob sets a stricter rule, follow that stricter rule.)*

## 1. When a test earns permanence
First check whether a cleaner design (stronger types, schema validation, single source of truth) eliminates the bug class outright. Otherwise, keep a permanent test only when all three hold:
- **Real harm, core contract, or repeat/live-user bug:** Breaking this guarantee would hurt users, corrupt or lose data, breach auth/privacy/security, break billing/entitlements, break migrations/file formats/public contracts, break a core user promise — or it fixes a bug that **came back a second time** after a prior fix or **hit real users in production**. *(For first-time one-off bugs on moving features or early UI flows: reproduce → fix the canonical owner → verify live at the real boundary → delete the temporary repro probe, note the live check in the Radio Check / Run Receipt, and record a 1-sentence root cause in the commit/PR message or the project's shared tracker/issue so future sessions recognize a repeat bug instead of pouring permanent test cement around moving parts.)*
- **Survives UI & refactor churn:** Asserts stable behavior underneath or an end-to-end user outcome — never CSS layout, internal helper names, exact DOM structure, or brittle snapshots that shatter when you polish the UI.
- **Non-redundant:** Don't stack overlapping unit tests on top of one clean contract or boundary test.

## 2. Three distinct evidence lanes (never mix them)
- **Temporary probes (delete when done):** One-off repro scripts, debug logs, diagnostic checks, scratch fixtures. Use freely; always remove before delivery and record the live check + observed result in one line of the Radio Check / Run Receipt so the proof trail survives cleanup.
- **Durable guardrails (keep permanently — be selective):** Fast, refactor-proof tests protecting behavior underneath (auth, data safety, billing, serialization/exports, migrations, core state invariants, repeat or live-user behavior bugs, and a small set of critical end-to-end outcome checks).
- **Live boundary acceptance (don't automate taste):** Visual feel, layout polish, tactile UX, marketing honesty, and live provider behavior belong to real app/preview inspection and human eyes — not brittle UI snapshot suites.

## 3. Tests are evidence, never product authority
Never bend accepted product behavior around an obsolete test just to make CI green.
