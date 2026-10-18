## MODIFIED Requirements

### Requirement: Bounded corrections converge in at most two batches
The review owner SHALL complete Stage 1 before mutation, disposition all
findings into one consolidated correction batch, and the presiding review
owner SHALL perform the bounded recheck without a reviewer. Convergence SHALL
follow the recovery standard: each correction plus re-review is a retry, at
most two such cycles follow the initial review unless the plan sets a lower
allowance, and recovery's earlier stops apply.

#### Scenario: Bounded recheck finds another defect
- **WHEN** the first bounded recheck finds a defect newly introduced or exposed by the consolidated batch
- **THEN** Stage 2 may route one follow-up batch and SHALL stop if another blocking cycle remains

### Requirement: The isolated review packet is the contract and the review identity
The helper SHALL compose the isolated Stage 1 packet as the full contract, then a review identity block built from structured fields, then any owner feedback to assess, verbatim. The identity block SHALL state the validated result shape and SHALL point to earlier dispositions without summarizing them. The packet SHALL add no other instructions or return formats.

#### Scenario: Identity fields
- **WHEN** the helper composes the identity block
- **THEN** it names the review kind, change, branch, checkpoint, round, the review-record path as earlier dispositions, the baseline when given, and the fixed sentence that settled dispositions in that record are not reopened without new evidence

#### Scenario: Read-only reviewer receives the delivery diff
- **WHEN** an isolated review with a baseline is started
- **THEN** the helper writes `git diff --stat` and the full `git diff <baseline>..<checkpoint>` of the reviewed worktree to one private file outside the worktree, names its path in the identity block so the reviewer can read it without affecting the post-check, and deletes it when the review ends

#### Scenario: Review diff cannot be written
- **WHEN** writing the baseline diff fails
- **THEN** the helper refuses before any Paseo command and starts nothing

#### Scenario: Presiding agent adds instructions
- **WHEN** a review request carries free text other than owner feedback to assess
- **THEN** the helper refuses before any Paseo command and starts nothing

#### Scenario: Reviewer is told the validated shape
- **WHEN** the helper composes a local or external isolated packet
- **THEN** the identity block names the result markers and the expected Limitations section, so every shape rule the helper validates appears in the packet

#### Scenario: Reviewer omits limitations
- **WHEN** the collected result has findings but no limitations section
- **THEN** the result is returned with a validation report naming the missing section, and the presiding agent's usability decision governs whether it is admitted or the external-reviewer handoff applies

#### Scenario: Re-review reviewer sees earlier dispositions
- **WHEN** an isolated review is started at round 2 or later
- **THEN** the identity block names the round, the baseline, the review-record path and the no-reopen sentence

## ADDED Requirements

### Requirement: Review rounds are recorded and the convergence stop returns an owner packet
Each Preflight SHALL record the round and correction cycle in the review record, and Stage 2 SHALL read them before routing a correction. At the allowance or an earlier recovery stop, Stage 2 SHALL NOT route another correction and SHALL return an owner decision packet reporting what failed, each correction tried and its result, the options and a recommendation. Only a recorded owner decision SHALL admit another cycle.

#### Scenario: Allowance is reached
- **WHEN** Stage 2 at correction cycle 2 finds another blocking finding and no owner decision to continue is recorded
- **THEN** it routes no Change Update and returns the owner decision packet

#### Scenario: Same finding returns
- **WHEN** a finding returns after a correction aimed at it, at correction cycle 1
- **THEN** Stage 2 stops for an owner decision without using the remaining allowance

### Requirement: The review helper admits isolated dispatch only for new coverage within the allowance
The session-handoff helper SHALL require recorded coverage and round for every isolated review start, local or external, and SHALL refuse before any Paseo command, starting nothing, when coverage or round is missing, when coverage is `bounded` or `unbounded`, when round is 2 or later without a baseline, or when round is 4 or later without an owner decision to continue.

#### Scenario: Bounded re-review is requested as isolated
- **WHEN** a start request carries `bounded` coverage
- **THEN** the helper refuses with a reason stating that bounded review stays in context and starts nothing

#### Scenario: Re-review lacks a baseline
- **WHEN** a start request carries round 2 or later and no baseline
- **THEN** the helper refuses and starts nothing

#### Scenario: Round beyond the allowance
- **WHEN** a start request carries round 4 or later without an owner decision to continue
- **THEN** the helper refuses with a convergence-limit reason and starts nothing

#### Scenario: First automatic review
- **WHEN** a start request carries `new` coverage at round 1
- **THEN** the helper admits it and proceeds to profile selection

### Requirement: A session launched for a review performs its own Stage 1
A session launched through the session-handoff helper to carry out or continue a review whose Preflight selected isolated Stage 1 SHALL be that isolated context. It SHALL perform Stage 1 read-only itself, record it as isolated Stage 1, preside over Stage 2, and SHALL NOT start another reviewer.

#### Scenario: Planner session continues an isolated Change Review
- **WHEN** a fresh planner session launched from Execute reads a recorded Preflight that selected isolated Stage 1
- **THEN** it performs Stage 1 itself, records it as isolated, presides over Stage 2 and starts no contained reviewer
