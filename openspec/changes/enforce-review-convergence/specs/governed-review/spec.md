## MODIFIED Requirements

### Requirement: Bounded corrections converge in at most two batches
The review owner SHALL complete Stage 1 before mutation, disposition all
findings into one consolidated correction batch, and the presiding review
owner SHALL perform the bounded recheck without a reviewer. Convergence SHALL
follow the recovery standard: each correction plus re-review is a retry, at
most two such cycles follow the initial review unless the plan sets a lower
allowance, the second only for a defect newly introduced or exposed by the
first, and recovery's earlier stops apply.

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
Each review SHALL record its own round and correction cycle in its own review record, Plan Review in `plan-review.md` and Change Review in `findings.md`, and Stage 2 SHALL read them before routing a correction. At the allowance or an earlier recovery stop, Stage 2 SHALL NOT route another correction and SHALL return an owner decision packet reporting what failed, each correction tried and its result, the options and a recommendation. Only a recorded owner decision SHALL admit another cycle.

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

#### Scenario: Admission refusal is not an external fallback
- **WHEN** the helper refuses a start for coverage, round, baseline or the convergence limit
- **THEN** the result carries only the refusal reason, with no external-reviewer handoff or packet

### Requirement: A session launched for a review performs fresh-session Stage 1
An automatic launch through the session-handoff helper for a review whose Preflight selected isolated Stage 1 SHALL satisfy isolation by its fresh context for that review's first Stage 1 only. The session SHALL be launched with the Stage 1 role pair under normal launch approval, perform Stage 1 itself, record it as fresh-session Stage 1, preside over Stage 2 in the same context, and SHALL NOT start another reviewer for it.

#### Scenario: Planner session continues an isolated Change Review
- **WHEN** a session launched from Execute reads a recorded Preflight that selected isolated Stage 1
- **THEN** it performs fresh-session Stage 1 and Stage 2 itself, records the session and model, and starts no contained reviewer

#### Scenario: Launch uses the reviewer model
- **WHEN** the Execute session offers that launch
- **THEN** it offers the `stage-1-change-review` role pair through the Stage 1 role selection, applies `launch-approval`, and names the external reviewer as the alternative

#### Scenario: Later Stage 1 in the launched session
- **WHEN** the launched session applies a correction and its follow-up review has `new` or `effectively new` coverage
- **THEN** that Stage 1 follows the normal isolated route and is not recorded as fresh-session Stage 1

#### Scenario: Human-requested fresh session
- **WHEN** the owner asks for a fresh session for a review
- **THEN** that session stays context-integrated and is not fresh-session Stage 1

### Requirement: Launched review sessions replace the local-or-external question
When Preflight selects isolation and a launch for the review is offered, the launch offer SHALL replace the local-or-external question and SHALL name the external reviewer as the alternative. The contained `pi-reviewer` and its question SHALL still apply to a dispatch from a session not launched for the review.

#### Scenario: Owner prefers external at the launch offer
- **WHEN** the owner declines the launch and chooses the external reviewer
- **THEN** review prepares the External Advisory handoff and starts no session
