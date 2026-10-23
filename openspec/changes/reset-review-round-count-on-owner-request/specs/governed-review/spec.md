## MODIFIED Requirements

### Requirement: Bounded corrections converge in at most two batches
The review owner SHALL complete Stage 1 before mutation, disposition all findings into one consolidated batch, and perform the bounded recheck without a reviewer. It MAY permit one further batch only for a defect introduced or exposed by the first. The count SHALL run across baselines and sessions until a reset. At the limit Stage 2 SHALL route no correction and stop for requalification, an authority gap, or an owner decision packet unless the record holds the owner's decision to continue.

#### Scenario: Bounded recheck finds another defect
- **WHEN** the first bounded recheck finds a defect newly introduced or exposed by the consolidated batch
- **THEN** Stage 2 may route one follow-up batch and SHALL stop if another blocking cycle remains

#### Scenario: Limit reached
- **WHEN** Stage 2 in round 3 finds another blocking item
- **THEN** it routes no correction and returns an owner decision packet naming what is blocking, the corrections tried, the options and a recommendation

#### Scenario: New session does not reset the count
- **WHEN** a review continues without the owner in a different session or against a new baseline
- **THEN** it reads the earlier round sections and continues the same count

### Requirement: Each review round is recorded
Each Plan and Change Review round SHALL add one section to its record (`plan-review.md` or `findings.md`) before Stage 1, naming the round number, reviewed checkpoint and baseline, provenance, coverage, rigor and Stage 1 mode, and after Stage 2 the dispositions and route. Round 1 SHALL be the first round of a count and each later round in that count SHALL follow one correction. A reset SHALL NOT remove or renumber earlier sections.

#### Scenario: Next round reads the record
- **WHEN** a later round begins
- **THEN** its Preflight reads the earlier round sections and records its own section

#### Scenario: Earlier rounds remain after a reset
- **WHEN** a new count starts after rounds 1–3
- **THEN** the record keeps the earlier rounds 1–3 sections and adds the new count's round 1 section after them

## ADDED Requirements

### Requirement: An owner request after control returns starts a new count
After review returns control to the owner, owner direction on the review SHALL start a new count at round 1 in each review record of the change, headed with that direction and where it was recorded. Owner direction is a review request, feedback, approving or rejecting a correction, answering an owner decision packet or accepting a result. Only rounds the agent enters without owner direction SHALL count toward the limit; a routine status message or unrelated approval SHALL NOT reset it.

#### Scenario: Owner request after a stable return
- **WHEN** rounds 1–3 are recorded, review returned control to the owner, and the owner then asks for another review
- **THEN** the next round is recorded as round 1 of a new count headed with the owner's request, and no round-limit warning or stop applies

#### Scenario: Owner feedback after a limit stop
- **WHEN** review stopped at round 3 with an owner decision packet and the owner replies with feedback for review to assess
- **THEN** the next round is round 1 of a new count headed with the owner's feedback, not round 4

#### Scenario: Owner approves a correction in Plan Review
- **WHEN** `findings.md` holds rounds 1–3, Change Review routed a finding to Plan Review, and the owner approved the correction there, recorded in `plan-review.md`
- **THEN** the next Change Review round is round 1 of a new count headed with the owner's decision, and no round-limit warning or stop applies

#### Scenario: Owner answers a decision packet
- **WHEN** review stopped with an owner decision packet and the owner chooses an option other than only continuing past the limit
- **THEN** the next round is round 1 of a new count headed with the owner's decision

#### Scenario: Owner lets the agent keep correcting
- **WHEN** review stopped at round 3 and the owner's only decision is that the agent may continue its own corrections past the limit
- **THEN** the next round is round 4 of the same count under the owner's recorded decision
