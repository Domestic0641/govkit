## RENAMED Requirements

- FROM: `### Requirement: Corrections beyond the approved result stop for an owner decision`
- TO: `### Requirement: Corrections beyond the approved result escalate to Plan Review`

## MODIFIED Requirements

### Requirement: Execution qualifies one bounded effect envelope at entry
At execution entry, execution SHALL read the plan's effect envelope. The
owner's confirmation of the plan's protected meaning, or of a later
protected-meaning correction, SHALL be the grant for every effect inside it,
including environment-readiness work and allowed retries, and execution SHALL
NOT request approval for them. Local delivery inside the approved paths SHALL
need no entry. An effect outside the envelope SHALL NOT be performed and SHALL
be escalated to Plan Review Stage 2.

#### Scenario: Local delivery needs no extra grant
- **WHEN** the plan's effects are limited to editing, building, testing and recording inside its approved paths
- **THEN** execution begins without an approval request

#### Scenario: A confirmed envelope covers a remote effect
- **WHEN** a task runs tests on a remote host that the confirmed envelope lists for that kind of effect, within its limits
- **THEN** execution performs it, and any allowed rerun, without asking the owner

#### Scenario: A covered effect recurs
- **WHEN** a later task repeats an operation already inside the envelope
- **THEN** execution performs it without another approval request

#### Scenario: A new effect appears mid-execution
- **WHEN** a task needs an effect outside the envelope
- **THEN** execution does not perform it, continues independent work, and escalates the need to Plan Review Stage 2 rather than to the owner

### Requirement: Corrections beyond the approved result escalate to Plan Review
Execution SHALL stop the affected work when a correction creates a new
result, expands beyond the listed files or directly related rules, or
importantly changes architecture, public behavior, permissions, risk,
destructive effects, or effects outside the envelope. It SHALL escalate that
correction to Plan Review Stage 2, which decides whether the owner is needed.

#### Scenario: A correction exceeds the existing approval
- **WHEN** a correction would introduce a new capability, an effect outside the envelope, a permission, a destructive operation, or importantly different risk
- **THEN** execution preserves safe in-scope progress and escalates the exact correction to Plan Review Stage 2 before making that change

### Requirement: Execution authority and continuation are recorded separately
Execution authority and same-session continuation SHALL be recorded and
checked separately. A stable Plan Review result SHALL NOT itself authorize
execution. The owner's confirmation of protected planning meaning SHALL
authorize execution of the stable reviewed plan unless the owner withheld it
at confirmation, and Plan Review SHALL then start execution in a fresh session
without another owner question.

#### Scenario: Plan is stable under confirmed execution authority
- **WHEN** Plan Review returns a stable plan whose recorded confirmation includes execution
- **THEN** Plan Review launches Change Execute without asking the owner

#### Scenario: Plan is stable but continuation is deferred
- **WHEN** Plan Review returns a stable plan whose recorded confirmation withheld execution (plan-only)
- **THEN** control returns to the owner without starting Change Execute

## ADDED Requirements

### Requirement: Execute recovers within the envelope before escalating
When an attempt fails, execution SHALL apply the recovery standard. For a
live, paid, external, shared or long run, or an envelope effect, it MAY make up
to 2 corrections against the same blocker, inside the plan and envelope; a
failure that moves further or a genuinely new blocker SHALL start a new count.
Each correction SHALL state the believed cause, a new approach not tried
before, and why it should now succeed.

#### Scenario: A justified correction succeeds
- **WHEN** a remote test fails because a dependency is missing and the envelope covers environment setup on that host
- **THEN** execution installs it, confirms with the fastest faithful check, reruns the test and continues without asking anyone

#### Scenario: A retry without a new reason
- **WHEN** a correction failed and execution has no new cause or approach
- **THEN** execution makes no further attempt and escalates

#### Scenario: The same failure returns
- **WHEN** the same failure returns after a correction aimed at it
- **THEN** execution stops recovery even though a second correction remains in the allowance

### Requirement: Local fix loops are not capped by count
Cheap, fast local loops SHALL follow the recovery standard's progress and stop
rules and SHALL NOT escalate merely because a numeric allowance was reached.

#### Scenario: A local build keeps improving
- **WHEN** each local fix moves a build or check failure further
- **THEN** execution keeps correcting without counting toward the allowance

### Requirement: Safety failures stop at once and escalate to Plan Review
A privacy, safety, containment or permission failure SHALL stop the affected
work at once, without retry, and SHALL be escalated to Plan Review Stage 2 as
a safety escalation with the evidence. Execution SHALL NOT return it to the
owner directly.

#### Scenario: Private data is exposed
- **WHEN** a task's output reveals that private data reached an unintended place
- **THEN** execution stops that work, records the evidence and starts Plan Review Stage 2 marked as a safety escalation, without retrying

### Requirement: Execute stops recovery early when it is not working
Execution SHALL stop before using both corrections when the recovery
standard's stop rules apply or no credible new approach exists, including when
the cause is unknown. The allowance SHALL be a ceiling, not a quota.

#### Scenario: Unknown cause
- **WHEN** a correction failed and the cause of the failure is still unknown
- **THEN** execution makes no further attempt and escalates

### Requirement: Readiness gaps covered by the envelope are ordinary defects
A missing prerequisite that the envelope's environment-readiness work covers
SHALL be prepared and verified as an ordinary defect, not treated as a stop.

#### Scenario: Release files are missing on the remote host
- **WHEN** a remote task fails because release files are absent and the envelope covers copying them to that host
- **THEN** execution copies them, verifies with the fastest faithful check and continues

### Requirement: Execute escalates only to Plan Review Stage 2
When recovery stops, or a fix would go outside the plan or its envelope,
execution SHALL record what failed, each correction and its result, the best
explanation, the options and a recommendation in `evidence.md`, checkpoint,
and launch Plan Review Stage 2 in a fresh session under the plan's confirmed
execution authority, without asking the owner. Execution SHALL NOT return a
decision to the owner directly; only a launch that cannot start returns its
manual packet.

#### Scenario: Recovery is exhausted
- **WHEN** two justified corrections leave the failure at the same point
- **THEN** execution records the escalation, checkpoints and starts Plan Review Stage 2 with that record, and the owner is not asked

#### Scenario: The launch cannot start
- **WHEN** the session-handoff helper cannot start the Plan Review session
- **THEN** execution returns the complete manual packet with the reason

### Requirement: Only the envelope grants effects beyond local delivery
A plan without an effect envelope SHALL grant local delivery only. A passed
check, a confirmed frame or plan prose outside the envelope SHALL NOT be a
grant.

#### Scenario: A plan approved before envelopes existed
- **WHEN** an older plan has no effect envelope and a task needs a remote effect
- **THEN** execution does not perform it and escalates it to Plan Review Stage 2
