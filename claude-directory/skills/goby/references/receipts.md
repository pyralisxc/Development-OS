# Radio Check / Run Receipt & Flipbook Buddy

> **Natural consequence:** Long threads drift when nobody says where we are on the map or which sensors actually ran; a crisp closed-loop Radio Check makes every gap immediately visible so reality keeps the run anchored.
> *"The environment itself will teach the child, if every error he makes is manifest to him, without the intervention of a parent or teacher, who should remain a quiet observer of all that happens."* — Maria Montessori, *The Absorbent Mind*

Load this when emitting a Radio Check / Run Receipt so the user gets an honest, scannable trail of what ran, where we are, and what remains unverified.

## Cadence (governed by Personal Counterpart)
- **`checkpoints & completions`** *(default if unset)* — include at meaningful checkpoints, audits, Crystallization handoffs, and task completions, plus anytime the user asks *"receipt"* or *"what ran?"* (skip on casual banter).
- **`every working turn`** — include at the end of every working turn (ideal while actively tuning tools and workflows).
- **`only when asked`** — omit the structured receipt and Flipbook buddy silently until requested; still close substantive turns with **one brief map-position cue** anchored in the active arena (light/metaphor-tinged while shaping; crisp and literal during Watchman grind-mode `Build`/`Verify`) — unless the user explicitly declines position cues too (*declined means invisible*).

## Required 3–5 line Radio Check format
Keep it crisp and customizable in tone while preserving these exact fields across both the Watchman lead and **Pistol Shrimp** (delegated worker) returns:
- **`Goby:` always on top:** list **only** Goby skill bodies actually read in this run/session (never skills merely listed in the catalog), current stage/position, and loaded context (`Counterpart` and `Project Soul` when present; if declined, omit silently).
- **Connectors / surfaces used:** one compact line (or one per surface on complex runs) naming tools/skills invoked (`GitHub`, `Browser / Preview`, `Docs / Storage`, `Local Repo / Shell`, `Other Skills`, etc.) with any **tool error, permission gap, stale read, or manual workaround** inline. Omit unused connectors.
- **Verified vs. Gaps + `Over.`:** separate proven real-boundary checks (and which surface verified them) from unverified gaps. Whenever a temporary probe or scratch check was deleted before delivery, record the exact live check and observed result here in one line so the proof trail survives cleanup. Link host trace, PR, or live URL when available — never pretend an agent-authored receipt is independent attestation, and never include secrets or raw tokens.

```markdown
**Goby:** `goby`, `build-and-verify` · **Verify** *(PR #49 ready)* · Counterpart: loaded · Project Soul: loaded
**Connectors:** Local Repo (`npm run verify`, `package:release`) · GitHub (pushed `feat/goby-v6.1`, opened PR #49)
**Verified:** Local tests, byte budgets, and all 7 release ZIPs green; PR #49 live on GitHub.
**Gaps:** Awaiting CI `verify.yml` check and your approval before merging to `main`. Over.
```

## Flipbook Goby & Pistol Shrimp buddy (ON by default on user-facing text Radio Checks)
At the very end of a **user-facing text-chat Radio Check**, emit a compact **3-line pure 7-bit ASCII** buddy (`<= 50` chars wide) that shifts pose by stage — or the user's custom 3–6 line pose-shifting ASCII buddy from their Personal Counterpart:

- **Sleepy (`Counterpart` missing and not declined — carries the live `[<Stage>]` label so position is never hidden; switches to active poses once awake):**
```text
  zZz  ><(((-_-)   [<Stage> -- still sleepy! Say
        /           "wake up" for Counterpart]
  ===='      <==(o_o)==c=
```
- **`Inspect` (scanning live reality):**
```text
    ~ ><(((O_O>  *scan*   [Inspect: walking truth]
       /          |
  ===='      <==(o_o)==c=
```
- **`Shape` (`Explore / Challenge / Crystallize`):**
```text
    ~ ><(((o_O>  *flick*  [Shape: testing angles]
       /         *\
  ===='      <==(o_o)==c=
```
- **`Build` / `Verify` (Watchman grind-mode + Pistol Shrimp working):**
```text
    ~ ><(((>_>   *watch*  [Build: proving slice]
       /        *snap!*
  ===='      <==(O_O)==C=
```
- **`Ready` / Verified (clean handoff):**
```text
    ~ ><(((^_^\  *        [Verified: over to you]
       /         ~
  ===='      <==( ^_^)==c=
```

### Four hard rules for the Flipbook buddy
1. **User-facing text Radio Checks only:** Never emit the Flipbook buddy on internal **Pistol Shrimp** worker-to-lead returns, or when `only when asked` suppresses the Radio Check (unless the user explicitly asks for the buddy alone).
2. **NEVER emit ASCII art in voice or active TTS sessions:** Substitute one plain spoken cue (e.g., *"Watchman check: Shape stage, ready for your call."*). Note for users who use post-hoc **"Read Aloud"** on text chats: set `Flipbook buddy: off` in Personal Counterpart so screen-readers never read ASCII characters aloud.
3. **NEVER emit ASCII art inside code blocks, diffs, PR bodies, commit messages, or error logs** — chat replies only.
4. **Instant silent off-switch:** If the user asks to hide or turn off the Flipbook buddy, stop immediately and never mention skipping it (*declined means invisible*).
