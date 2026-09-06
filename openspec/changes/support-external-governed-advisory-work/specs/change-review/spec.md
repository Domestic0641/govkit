## ADDED Requirements

### Requirement: Change Review can consume external substantive delivery review

Under the shared external-advisory route, Change Review SHALL allow the
selected external agent to inspect the exact repository-visible delivery and
perform eligible read-only Stage 1 work, including implementation-versus-plan
assessment, architecture, defects, unnecessary complexity, outcome
achievement, repository-visible evidence, documentation and maintainability,
findings, and recommendations. The Change Review skill SHALL state this local
eligibility and its retained responsibilities, then link to the shared
handoff rule without copying it.

the presiding governed agent SHALL retain current qualification, local or runtime evidence
unavailable externally, Stage 2, acceptance, correction routing, records,
checkpointing, and all governed effects. It SHALL NOT repeat an applicable
external Stage 1 merely to reproduce the same findings.

#### Scenario: External agent reviews completed delivery
- **WHEN** the owner returns an applicable packet containing substantive Change Review Stage 1 work against the qualified delivery checkpoint
- **THEN** Change Review checks current and local gaps and proceeds through presiding Stage 2 without materially repeating the external semantic review

#### Scenario: Owner begins Change Review externally
- **WHEN** the owner starts directly with an external agent against an exact inspectable completed-delivery checkpoint
- **THEN** the returned packet may supply eligible Stage 1 work without a prior governed-agent-created review session or handoff

## MODIFIED Requirements

### Requirement: Human Change Review entry is always bounded

In this retained requirement title, `bounded` describes context ownership for
human entry; it does not replace the separately recorded coverage result.

Change Review SHALL treat eligible Feedback, Direction, comments, and direct
owner invocation as human entry. Human entry SHALL run Stage 1 in the presiding
context and SHALL NOT dispatch `stage-1-reviewer`, regardless of coverage,
unless the owner supplies applicable owner-operated external Stage 1 work. In
that case, the presiding context SHALL retain Preflight, local and runtime
evidence, Stage 2, records, and acceptance while consuming the external
substantive work without redispatch or repeated unchanged semantic review.
Change Review SHALL still compose Verify, inspect the complete necessary scope
and evidence, preserve supplied human input for Stage 2, and record the
external source and limitations truthfully.

If the owner wants fresh-context review without supplying external prior work,
the workflow MUST explain that the owner can open a fresh session and invoke
Change Review there. The new session performs context-integrated Stage 1 itself
and MUST NOT internally redispatch the review.

Automatic entry from a frozen Change Execute mutation handoff SHALL select
isolated read-only Stage 1 only for `new` or `effectively new` delivery and
SHALL keep reliably `bounded` correction or revision context-integrated.

#### Scenario: Owner invokes Change Review directly
- **WHEN** the owner invokes Change Review for an existing completed delivery without applicable external Stage 1 work
- **THEN** the workflow uses context-integrated Stage 1 and separately records the applicable coverage

#### Scenario: Owner supplies external Change Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact completed-delivery checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without redispatch or repeated unchanged review

#### Scenario: Owner requests independence in the active session
- **WHEN** the owner asks the directly invoked Change Review session to dispatch an independent reviewer
- **THEN** the workflow does not dispatch one and provides the fresh-session instruction

#### Scenario: Owner opens a fresh Change Review session
- **WHEN** the owner manually opens a fresh session and invokes Change Review without applicable external prior work
- **THEN** that session performs context-integrated Stage 1 itself without isolated dispatch and records coverage separately

#### Scenario: Owner directly requests first-delivery review
- **WHEN** the owner directly invokes Change Review for an existing first delivery
- **THEN** coverage is recorded as `new` and Stage 1 is context-integrated or consumes applicable external prior work under the shared rule

#### Scenario: Human input concerns an effectively new delivery
- **WHEN** direct human input asks to review an existing effectively new delivery
- **THEN** the active session records `effectively new` coverage, applies the human-entry composition rule, and stops if target facts cannot be established

#### Scenario: Execute hands off first delivery automatically
- **WHEN** Change Execute automatically hands off a complete first delivery
- **THEN** complete-pass Change Review uses one isolated Stage 1 reviewer

#### Scenario: Owner explicitly requests fresh delivery review
- **WHEN** the owner asks the active Change Review session for fresh independent review without supplying external prior work
- **THEN** it does not dispatch and directs the owner to invoke Change Review in a manually opened fresh session
