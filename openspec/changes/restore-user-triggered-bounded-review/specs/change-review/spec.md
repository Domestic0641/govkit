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

Only automatic entry from a frozen Change Execute mutation handoff MAY select
isolated Stage 1 under the shared Preflight criteria.

#### Scenario: Owner directly requests first-delivery review
- **WHEN** the owner invokes Change Review for an eligible first completed delivery
- **THEN** Change Review selects bounded Stage 1 in the presiding context and dispatches no isolated reviewer

#### Scenario: Human input concerns an effectively new delivery
- **WHEN** eligible human entry concerns a completed delivery whose coverage would be effectively new under automatic entry
- **THEN** Change Review expands bounded verification as required without enabling isolation

#### Scenario: Execute hands off first delivery automatically
- **WHEN** Change Execute freezes its first completed delivery and enters Change Review automatically
- **THEN** Change Review may select isolated Stage 1 under the shared first-result criteria

#### Scenario: Owner explicitly requests fresh delivery review
- **WHEN** the direct human invocation instructs Change Review to use isolated, fresh, or sub-agent review
- **THEN** Change Review dispatches isolated read-only Stage 1 and gains no planning or implementation authority
