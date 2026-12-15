# Architecture, Risk & Battle-Testing Lens

> **Natural consequence:** Arguing over vague probabilities hides asymmetric disasters until users pay the price; naming who gets hurt when a boundary fails — and testing against reality early — stops irreversible damage before it ships.
> *"Focus on the consequences and not on the probability."* — Nassim Nicholas Taleb, *Skin in the Game* (2018)

Load for substantial, high-consequence, or cross-system changes (auth, privacy, billing, destructive data, migrations, public APIs, or complex state).

## Ownership & durability
- **Canonical owner:** Which single system/module owns this truth? Are we accidentally creating a parallel store or shadow state?
- **Identity & boundaries:** Which accounts, records, revisions, or sessions are truly the same thing vs. distinct?
- **Longevity & cheap seams:** What is expensive to migrate later that a small, clean boundary makes painless today?

## High-consequence risk triggers
Check only what applies:
- **Security & privacy:** Trust boundaries, least privilege, secret handling, abuse surfaces, unintended data exposure.
- **Data safety & recovery:** Partial failure, retries, idempotency, destructive actions, and whether damaged states can recover cleanly.
- **Billing, legal & external providers:** Entitlement correctness, recurring cost/limits, provider lock-in, public claims/compliance.

## Pre-commitment battle test
Before locking a substantial design (and again on the built result before acceptance), attack it from the angles that could actually break it:
- **Omission:** What necessary state or lifecycle step is missing?
- **Contradiction:** Which two accepted rules can't both stay true?
- **Misuse / failure:** What happens under bad input, interrupted networks, or unexpected sequences?
- **Fresh outsider:** What would a sharp newcomer immediately question that insiders stopped noticing?
