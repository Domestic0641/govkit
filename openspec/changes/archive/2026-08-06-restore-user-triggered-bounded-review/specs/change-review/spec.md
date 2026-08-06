## MODIFIED Requirements

### Requirement: Independent review qualification

`change-review` SHALL run only after Change Execute checkpoints first completed
delivery or a later correction and hands it off automatically, or after an
eligible human review entry. It SHALL qualify one exact change from durable
artifacts and SHALL inspect the approved plan, roadmap trace when current,
tasks, implementation, evidence and limitations, prior review and findings,
Git scope, standards, changed and affected surfaces, returned mutation facts,
and review-owned paths.

Automatic entry from Change Execute SHALL use one isolated read-only Stage 1
when Preflight records `new` or `effectively new` delivery coverage. It SHALL
use context-integrated Stage 1 when Preflight records a reliably `bounded`
execution correction or revision. `Unbounded` coverage SHALL stop for
requalification. Human entry SHALL follow the explicit human-entry rule and
exception. Repository state alone SHALL NOT activate either mode, and review
SHALL NOT inherit implementation mutation authority.

#### Scenario: First delivery enters automatic review
- **WHEN** Change Execute automatically hands off first delivery
- **THEN** isolated Stage 1 reconstructs the result independently and declares read-only authority while Stage 2 retains record and checkpoint ownership

#### Scenario: Bounded remediation enters automatic review
- **WHEN** Change Execute returns complete mutation facts and Preflight classifies them as bounded
- **THEN** Change Review keeps Stage 1 context-integrated over every changed surface plus dependent context and evidence and dispatches no reviewer

#### Scenario: Implementation is incomplete
- **WHEN** qualification finds incomplete required execution or correction work
- **THEN** review reports the unmet prerequisite and recommends that the owner invoke Change Execute, unless already-qualified execution authority permits the presiding workflow to route that exact correction automatically

#### Scenario: Correction identity is unreliable
- **WHEN** the checkpoint or affected-surface set cannot support bounded review
- **THEN** Change Review refuses a bounded pass and routes requalification or isolated Stage 1 as the qualified Preflight result requires

### Requirement: Eligible owner-requested delivery review always runs

An owner SHALL be able to trigger Change Review for one lifecycle-eligible
completed delivery whether or not a mutation caused entry or a prior review
checkpoint exists. Preflight SHALL record `human` provenance, preserve supplied
input for Stage 2, and run complete proportional Stage 1 in the presiding
context without calling it independent. Only an isolated/fresh/sub-agent
instruction in that same invocation SHALL select one isolated read-only Stage
1, and it SHALL grant no planning, implementation, acceptance, or completion
mutation authority.

Change Review SHALL produce review-owned findings, impact assessments,
recommendations, dispositions, evidence, and governed-run checkpointing. Unless
separate exact authority exists, Stage 2 SHALL stop for owner approval before
routing Change Update or Change Execute.

#### Scenario: Owner requests review of completed delivery
- **WHEN** completed delivery is lifecycle-eligible and the owner requests review without a new execution mutation
- **THEN** Change Review sends supplied input to Stage 2, runs context-integrated Stage 1, and records findings and recommendations under the complete review contract

#### Scenario: Manual delivery review recommends remediation
- **WHEN** owner-requested delivery review finds a warranted correction without mutation authority
- **THEN** Stage 2 records the impact and recommendation and stops for exact owner approval

#### Scenario: Review is requested during active execution
- **WHEN** the owner requests Change Review before execution has produced complete reviewable delivery
- **THEN** the request remains with Change Execute rather than manufacturing a completed-delivery target

#### Scenario: Owner explicitly requests isolated delivery review
- **WHEN** the eligible human invocation requests isolated, fresh, or sub-agent review
- **THEN** Change Review dispatches one isolated read-only Stage 1 without gaining mutation authority

## ADDED Requirements

### Requirement: Human Change Review entry is always bounded

Change Review SHALL treat eligible Feedback, Direction, comments, and direct
owner invocation as human entry. Human entry SHALL always run Stage 1 in the
presiding context and SHALL NOT dispatch `stage-1-reviewer`, regardless of
whether the target is a first completed delivery, lacks a prior review
baseline, or would otherwise be effectively new, unless that same invocation
explicitly requests isolated, fresh, or sub-agent review. Change Review SHALL still
compose Verify, inspect the complete necessary scope and evidence, preserve
supplied human input for Stage 2, and record that the result is bounded rather
than independent.

Automatic entry from a frozen Change Execute mutation handoff SHALL select
isolated read-only Stage 1 only for `new` or `effectively new` delivery and
SHALL keep reliably `bounded` correction or revision context-integrated.

#### Scenario: Owner directly requests first-delivery review
- **WHEN** the owner invokes Change Review for an eligible first completed delivery
- **THEN** Change Review selects bounded Stage 1 in the presiding context and dispatches no isolated reviewer

#### Scenario: Human input concerns an effectively new delivery
- **WHEN** eligible human entry concerns a completed delivery whose coverage would be effectively new under automatic entry
- **THEN** Change Review expands bounded verification as required without enabling isolation

#### Scenario: Execute hands off first delivery automatically
- **WHEN** Change Execute freezes its first completed delivery and enters Change Review automatically
- **THEN** Change Review records `new` coverage and dispatches one isolated read-only Stage 1

#### Scenario: Owner explicitly requests fresh delivery review
- **WHEN** the direct human invocation instructs Change Review to use isolated, fresh, or sub-agent review
- **THEN** Change Review dispatches isolated read-only Stage 1 and gains no planning or implementation authority
