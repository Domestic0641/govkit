## MODIFIED Requirements

### Requirement: Change Review Preflight stops at the round limit
Before classifying coverage, Change Review Preflight SHALL count the round sections in the current count in `findings.md`, as the review standard defines it, including resets from owner direction recorded in `findings.md` or `plan-review.md`. When the new round would be round 4 or later and the owner has not decided to continue, it SHALL stop with an owner decision packet and start no reviewer or correction.

#### Scenario: Round 4 would begin
- **WHEN** `findings.md` already holds rounds 1–3 and another blocking finding remains
- **THEN** Change Review stops with an owner decision packet and starts no reviewer or correction

#### Scenario: Owner decision recorded in Plan Review
- **WHEN** `findings.md` holds rounds 1–3 and the owner approved the routed correction in `plan-review.md` after control returned
- **THEN** Preflight starts a new count at round 1 under a heading citing that decision and gives no round-limit warning

#### Scenario: Owner feedback after control returns
- **WHEN** `findings.md` holds rounds 1–3, Change Review returned control to the owner, and the owner gives feedback for review to assess
- **THEN** Preflight starts a new count at round 1 under a heading naming the owner's feedback and gives no round-limit warning
