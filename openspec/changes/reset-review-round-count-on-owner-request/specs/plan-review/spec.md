## MODIFIED Requirements

### Requirement: Plan Review Preflight stops at the round limit
Before classifying coverage, Plan Review Preflight SHALL count the rounds in the current count as the review standard defines it, where a Plan Review entered for a Change Review finding starts its own count and an owner review request or owner feedback received after control returned starts a new count. When the new round would be round 4 or later and the owner has not decided to continue, it SHALL stop with an owner decision packet and start no reviewer or Change Update. Change Execute escalations SHALL keep their own per-blocker correction rule.

#### Scenario: Round 4 would begin
- **WHEN** `plan-review.md` already holds rounds 1–3 and another blocking finding remains
- **THEN** Plan Review stops with an owner decision packet naming what is blocking, the corrections tried, the options and a recommendation, and starts no reviewer or Change Update

#### Scenario: Change Review finding enters after an earlier round 3
- **WHEN** a Plan Review that reached stability at round 3 is entered again for a Change Review finding
- **THEN** Preflight starts a new count at round 1 under a heading naming the originating Change Review round and does not stop for the round limit

#### Scenario: Owner requests another Plan Review after round 3
- **WHEN** `plan-review.md` holds rounds 1–3, Plan Review returned control to the owner, and the owner asks for another review
- **THEN** Preflight starts a new count at round 1 under a heading naming the owner's request, gives no round-limit warning, and passes `--round 1` to any isolated dispatch
