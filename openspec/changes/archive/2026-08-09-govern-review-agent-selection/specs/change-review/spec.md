## MODIFIED Requirements

### Requirement: Human Change Review entry is always bounded

In this retained requirement title, `bounded` describes context ownership for
human entry; it does not replace the separately recorded coverage result.

Change Review SHALL treat eligible Feedback, Direction, comments, and direct
owner invocation as human entry. Human entry SHALL always run Stage 1 in the
presiding context and SHALL NOT dispatch `stage-1-reviewer`, regardless of
whether coverage is `new`, `bounded`, or `effectively new`, including when the
owner asks that session for independence. Change Review SHALL still compose
Verify, inspect the complete necessary scope and evidence, preserve supplied
human input for Stage 2, and record that the result is context-integrated
rather than independent.

If the owner wants fresh-context review, the workflow MUST explain that the
owner can open a fresh session and invoke Change Review there. The new session
performs context-integrated Stage 1 itself and MUST NOT internally redispatch
the review.

Automatic entry from a frozen Change Execute mutation handoff SHALL select
isolated read-only Stage 1 only for `new` or `effectively new` delivery and
SHALL keep reliably `bounded` correction or revision context-integrated.

#### Scenario: Owner invokes Change Review directly

- **WHEN** the owner invokes Change Review for an existing completed delivery
- **THEN** the workflow uses context-integrated Stage 1 and separately records
  the applicable coverage

#### Scenario: Owner requests independence in the active session

- **WHEN** the owner asks the directly invoked Change Review session to
  dispatch an independent reviewer
- **THEN** the workflow does not dispatch one and provides the fresh-session
  instruction

#### Scenario: Owner opens a fresh Change Review session

- **WHEN** the owner manually opens a fresh session and invokes Change Review
- **THEN** that session performs context-integrated Stage 1 itself without
  isolated dispatch and records coverage separately

#### Scenario: Owner directly requests first-delivery review

- **WHEN** the owner directly invokes Change Review for an existing first
  delivery
- **THEN** coverage is recorded as `new` and Stage 1 is context-integrated

#### Scenario: Human input concerns an effectively new delivery

- **WHEN** direct human input asks to review an existing effectively new
  delivery
- **THEN** the active session remains context-integrated, records `effectively
  new` coverage, and stops if target facts cannot be established

#### Scenario: Execute hands off first delivery automatically

- **WHEN** Change Execute automatically hands off a complete first delivery
- **THEN** complete-pass Change Review uses one isolated Stage 1 reviewer

#### Scenario: Owner explicitly requests fresh delivery review

- **WHEN** the owner asks the active Change Review session for fresh independent
  review
- **THEN** it does not dispatch and directs the owner to invoke Change Review
  in a manually opened fresh session
