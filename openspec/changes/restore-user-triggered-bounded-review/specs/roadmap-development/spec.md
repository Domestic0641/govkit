## ADDED Requirements

### Requirement: Human Roadmap Develop Review entry is always bounded

Roadmap Develop SHALL treat eligible Feedback, Direction, comments, and direct
review invocation as human Review entry. Human entry SHALL always run Stage 1
in the presiding context and SHALL NOT dispatch `stage-1-reviewer`, regardless
of whether the target is a first roadmap, lacks a prior review baseline, or
would otherwise be effectively new, unless that same invocation explicitly
requests isolated, fresh, or sub-agent review. Review SHALL still calibrate proportional
rigor, inspect the complete necessary strategic scope, preserve supplied human
input for Stage 2, and record that the result is bounded rather than
independent.

Only automatic Review entry from frozen Roadmap Develop Authoring mutation MAY
select isolated Stage 1 under the shared Preflight criteria.

#### Scenario: Owner directly requests first-roadmap review
- **WHEN** the owner invokes Roadmap Develop Review for an eligible first roadmap
- **THEN** Review selects bounded Stage 1 in the presiding context and dispatches no isolated reviewer

#### Scenario: Human input concerns effectively new strategy
- **WHEN** eligible human entry concerns a roadmap whose coverage would be effectively new under automatic entry
- **THEN** Review expands bounded inspection and rigor as required without enabling isolation

#### Scenario: Authoring hands off a new roadmap automatically
- **WHEN** Roadmap Develop Authoring freezes a new roadmap and enters Review automatically
- **THEN** Review may select isolated Stage 1 under the shared first-result criteria

#### Scenario: Owner explicitly requests fresh roadmap review
- **WHEN** the human invocation instructs Roadmap Develop Review to use isolated, fresh, or sub-agent review
- **THEN** Review dispatches isolated read-only Stage 1 and gains no roadmap mutation authority
