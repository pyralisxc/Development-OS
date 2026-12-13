# Subagents & Parallel Worker Hygiene

Load this before spawning subagents or coordinating parallel workers.

1. **Pass only what the role needs — withhold bias intentionally:**
   - **Outsider gut-check (`Shape → Challenge`):** withhold the Personal Counterpart and prior chat momentum; pass only the candidate concept, flow, or live UI and ask for an honest first-time reaction.
   - **Clean-context reviewer (`Build` Step 6):** withhold build chat history; pass only the diff/built artifact, the Crystal, and the 3-line Project Soul.
   - **Scoped builder worker:** pass only the assigned Crystal slice, repo rules, and explicit file/surface boundaries.
2. **One owner per slice:** Never let two parallel workers mutate the same files or write conflicting updates to the same living doc or tracker item.
3. **Write durable results before closing:** Keep long-running agent contexts lean — each worker writes its durable outcome (commit/PR, issue comment, doc update, or host Task/Brief handoff) to the canonical home before closing, returning only a tight summary and open forks.
