## ADDED Requirements

### Requirement: Human Plan Review entry is always bounded

Plan Review SHALL treat eligible Feedback, Direction, comments, and direct
owner invocation as human entry. Human entry SHALL always run Stage 1 in the
presiding context and SHALL NOT dispatch `stage-1-reviewer`, regardless of
whether the target is a first complete plan, lacks a prior review baseline, or
would otherwise be effectively new, unless that same invocation explicitly
requests isolated, fresh, or sub-agent review. Plan Review SHALL still calibrate
proportional rigor, inspect the complete necessary scope, preserve supplied
human input for Stage 2, and record that the result is bounded rather than
independent.

Only automatic entry from a frozen Change Initiate or Change Update mutation
handoff MAY select isolated Stage 1 under the shared Preflight criteria.

#### Scenario: Owner directly requests first-plan review
- **WHEN** the owner invokes Plan Review for an eligible first complete Apply-ready plan
- **THEN** Plan Review selects bounded Stage 1 in the presiding context and dispatches no isolated reviewer

#### Scenario: Human input concerns an effectively new plan
- **WHEN** eligible human entry concerns a complete plan whose coverage would be effectively new under automatic entry
- **THEN** Plan Review expands bounded inspection and rigor as required without enabling isolation

#### Scenario: Initiation hands off the first plan automatically
- **WHEN** Change Initiate freezes its first complete plan and enters Plan Review automatically
- **THEN** Plan Review may select isolated Stage 1 under the shared first-result criteria

#### Scenario: Owner explicitly requests fresh plan review
- **WHEN** the direct human invocation instructs Plan Review to use isolated, fresh, or sub-agent review
- **THEN** Plan Review dispatches isolated read-only Stage 1 and gains no Change Update or execution authority
