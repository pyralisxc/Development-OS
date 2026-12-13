# Connector-Sectioned Run Receipt

Load this when emitting a Run Receipt so the user gets an honest trail to trust the work and spot broken tools, missed skill loads, or workflow friction.

## Cadence (governed by Personal Counterpart)
- **`checkpoints & completions`** *(default if unset)* — include at meaningful checkpoints, audits, Crystallization handoffs, and task completions, plus anytime the user asks *"receipt"* or *"what ran?"* (skip on casual banter).
- **`every working turn`** — include at the end of every working turn (ideal while actively tuning tools and workflows).
- **`only when asked`** — omit until requested (cleaner on mobile or tight chats).

## Required format
- **DevOS always on top:** list **only** DevOS skill bodies actually read in this run/session (never skills merely listed in the catalog), current stage, and whether Personal Counterpart & Project Soul were loaded.
- **One line per connector or surface actually used** (`GitHub`, `Google Drive / Docs`, `Browser / Preview`, `Supabase`, `Vercel`, `Local Repo / Shell`, `Web Search`, `Other Skills`, etc.) naming tools/skills invoked and calling out any **tool error, permission gap, stale read, or manual workaround** inline. Omit unused connectors.
- **Verified vs. Gaps:** separate proven real-boundary checks from unverified gaps. Whenever a temporary probe or scratch check was deleted before delivery, record the exact live check and observed result here in one line so the proof trail survives cleanup.
- **Honest provenance:** label as a bounded report and link host trace, PR, or live URL when available — never pretend an agent-authored receipt is independent attestation. Never include secrets, tokens, or raw payloads.

```markdown
**Run Receipt** *(bounded report — check host trace for raw tool logs)*
- **DevOS:** `development-os`, `lean-execution` · Stage: `Verify` · Profile: loaded · Project Soul: loaded
- **GitHub:** read PR #45, merged → `main`, verified `v5.2.0` release assets
- **Google Drive / Docs:** read `Product and Direction` *(gap: read-only markdown; could not edit in place)*
- **Local Repo / Shell:** ran `npm run verify` (`tsc` clean, tests passed, validator ok)
- **Other Skills:** `github`
- **Verified vs. Gaps:** Verified live release assets · Unverified: external directory upload UI
```
