## MODIFIED Requirements

### Requirement: Human Plan Review entry is always bounded

In this retained requirement title, `bounded` describes context ownership for
human entry; it does not replace the separately recorded coverage result.

Plan Review SHALL treat eligible Feedback, Direction, comments, and direct
owner invocation as human entry. Human entry SHALL always run Stage 1 in the
presiding context and SHALL NOT dispatch `stage-1-reviewer`, regardless of
whether coverage is `new`, `bounded`, or `effectively new`, including when the
owner asks that session for independence. Plan Review SHALL still calibrate
proportional rigor, inspect the complete necessary scope, preserve supplied
human input for Stage 2, and record that the result is context-integrated
rather than independent.

If the owner wants fresh-context review, the workflow MUST explain that the
owner can open a fresh session and invoke Plan Review there. The new session
performs context-integrated Stage 1 itself and MUST NOT internally redispatch
the review.

Only automatic entry from a frozen Change Initiate or Change Update mutation
handoff MAY select isolated Stage 1 under the shared Preflight criteria, and
automatic Verification-tier review SHALL remain context-integrated.

#### Scenario: Owner invokes Plan Review directly

- **WHEN** the owner invokes Plan Review for an existing complete plan
- **THEN** the workflow uses context-integrated Stage 1 and separately records
  the applicable coverage

#### Scenario: Owner requests independence in the active session

- **WHEN** the owner asks the directly invoked Plan Review session to dispatch
  an independent reviewer
- **THEN** the workflow does not dispatch one and provides the fresh-session
  instruction

#### Scenario: Owner opens a fresh Plan Review session

- **WHEN** the owner manually opens a fresh session and invokes Plan Review
- **THEN** that session performs context-integrated Stage 1 itself without
  isolated dispatch and records coverage separately

#### Scenario: Owner directly requests first-plan review

- **WHEN** the owner directly invokes Plan Review for an existing first plan
- **THEN** coverage is recorded as `new` and Stage 1 is context-integrated

#### Scenario: Human input concerns an effectively new plan

- **WHEN** direct human input asks to review an existing effectively new plan
- **THEN** the active session remains context-integrated, records `effectively
  new` coverage, and stops if target facts cannot be established

#### Scenario: Initiation hands off the first plan automatically

- **WHEN** Change Initiate automatically hands a complete first plan to Plan
  Review
- **THEN** the proportional automatic complete-pass routing rules apply

#### Scenario: Owner explicitly requests fresh plan review

- **WHEN** the owner asks the active Plan Review session for fresh independent
  review
- **THEN** it does not dispatch and directs the owner to invoke Plan Review in
  a manually opened fresh session
