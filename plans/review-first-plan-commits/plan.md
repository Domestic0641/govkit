# Plan: review-first-plan-commits

Items: review-first-plan-commits
Risk: middle: Reversible handoff wording; verified at the outgoing prompt with no changes to approval or review guards. · The changed test file measured 71.4 s against its 60 s limit; the owner approved moving off the simple path to apply a one-time exception without widening scope. · set by the owner: Yes
Openness: low: The owner chose the planning card as the only source of stops and routes.
Reach: middle: One generated planner handoff and its existing focused checks.

## Parts affected
- `govkit/bin/lib/hand.mjs`: make the generated planner prompt carry scope and owner restrictions while deferring workflow to the planning card · used by: the receiving planner at handoff.
- `tests/govkit/hand-packets.test.mjs`: check the outgoing prompt for simple and review-first work · used by: the project check.
- Evidence read: the recorded item, the current prompt generator, and the fake-launcher prompt checks (including the openness-low, beyond-simple case).

## Actions that need a yes
- none: only a local handoff wording change and focused checks using the fake launcher.

## Kit text proof
not applicable: no kit text changes (no cards, rules, templates or standards change).

## Tasks

### 1. Defer planner workflow to the planning card
Realizes: review-first-plan-commits
Read: `govkit/bin/lib/hand.mjs`, `tests/govkit/hand-packets.test.mjs`
Actions: none
- 1.1 `tests/govkit/hand-packets.test.mjs`: adapt the existing fake-launcher checks so a review-first prompt with the old blanket commit ban fails, and both paths preserve the item scope, owner words and runnable planning-card command without prescribing their own routes. Replace assertions that require the duplicated simple-path instructions; do not pin replacement prose. The existing fake launcher is the boundary for witnessing what is sent.
- 1.2 `govkit/bin/lib/hand.mjs`: preserve the workspace boundary, item scope, recorded owner words and Phase 1 ratings; have the receiver read the brief and start the planning card. Remove the generated brief’s competing route instructions and blanket commit ban; the card controls review-first recording, the approval ask and when work may start. Leave supplied briefs, approval and review guards, and other notices unchanged.
Proof: `node --test --test-name-pattern='planner: (at the yes|simple work gets)' tests/govkit/hand-packets.test.mjs` passes both outgoing-handoff cases without starting real sessions.
Where: a worker
Profile: strong-architect: scope-sensitive final handoff wording; use the owner's recorded execution model choice.
