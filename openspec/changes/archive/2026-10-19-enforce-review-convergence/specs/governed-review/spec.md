## MODIFIED Requirements

### Requirement: Bounded corrections converge in at most two batches
The review owner SHALL complete Stage 1 before mutation, disposition all findings into one consolidated batch, and perform the bounded recheck without a reviewer. It MAY permit one further batch only for a defect introduced or exposed by the first. The count SHALL run across baselines and sessions. At the limit Stage 2 SHALL route no correction and stop for requalification, an authority gap, or an owner decision packet unless the record holds the owner's decision to continue.

#### Scenario: Bounded recheck finds another defect
- **WHEN** the first bounded recheck finds a defect newly introduced or exposed by the consolidated batch
- **THEN** Stage 2 may route one follow-up batch and SHALL stop if another blocking cycle remains

#### Scenario: Limit reached
- **WHEN** Stage 2 in round 3 finds another blocking item
- **THEN** it routes no correction and returns an owner decision packet naming what is blocking, the corrections tried, the options and a recommendation

#### Scenario: New session does not reset the count
- **WHEN** a review continues in a different session or against a new baseline
- **THEN** it reads the earlier round sections and continues the same count

## ADDED Requirements

### Requirement: Correction coverage follows extent
A correction that changes protected meaning SHALL NOT be classified `effectively new` for that reason alone. A correction return SHALL be `bounded` when every changed surface and direct effect is known, including protected meaning changed with owner approval, and `effectively new` only for replacement-level reframing, extensive interacting modifications or cumulative effects.

#### Scenario: Small meaning correction returns
- **WHEN** Change Update returns an owner-approved correction that changed one requirement and its direct effects are known
- **THEN** Preflight records `bounded` coverage and Stage 1 stays in the presiding context

### Requirement: Each review round is recorded
Each Plan and Change Review round SHALL add one section to its record (`plan-review.md` or `findings.md`) before Stage 1, naming the round number, reviewed checkpoint and baseline, provenance, coverage, rigor and Stage 1 mode, and after Stage 2 the dispositions and route. Round 1 SHALL be the initial review and each later round SHALL follow one correction.

#### Scenario: Next round reads the record
- **WHEN** a later round begins
- **THEN** its Preflight reads the earlier round sections and records its own section
