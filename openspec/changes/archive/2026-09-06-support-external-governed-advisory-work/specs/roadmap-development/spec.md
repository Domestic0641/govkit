## ADDED Requirements

### Requirement: Roadmap Develop can consume external strategic development and review

When the owner selects the shared external-advisory route, Roadmap Develop
SHALL permit the external agent to perform eligible read-only repository,
roadmap, improvement, and change investigation; warranted research; objective
and outcome analysis; overlap, dependency, and sequencing analysis; comparison
of credible roadmap structures; an explicit smallest-complete-solution
challenge; proposed roadmap structure or correction; item ordering,
boundaries, dependencies, and next usable states; roadmap review findings and
recommendations; interactive owner discussion of strategic choices; candidate
protected roadmap meaning; and candidate roadmap or brief content. The skill
SHALL link to the canonical shared handoff procedure rather than copy either
that procedure or Roadmap Develop's substantive strategy and review rules into
the packet template.

Roadmap Develop SHALL retain current Governance qualification; local Git,
worktree, branch, unpublished, uncommitted, tooling, and diagnostic checks;
protected-meaning and mutation admission; actual roadmap, brief, and review-
record writes; validation; Stage 2 disposition; checkpointing; lifecycle
effects; and later governed routing. It SHALL treat applicable external
strategy and review as completed prior work and SHALL reopen only the affected
conclusion under the shared concrete-reason rule.

#### Scenario: External agent develops roadmap strategy
- **WHEN** an applicable packet contains repository-grounded objective, alternatives, dependencies, sequence, item boundaries, next usable states, candidate protected meaning, and proposed roadmap content
- **THEN** Roadmap Develop verifies current and local gaps and materializes the governed roadmap result without repeating unaffected strategic analysis

#### Scenario: External agent reviews an existing roadmap
- **WHEN** an applicable packet contains substantive read-only roadmap review findings and recommendations against the exact checkpoint
- **THEN** Roadmap Develop Review verifies applicability and local gaps, preserves unaffected review work, and retains presiding Stage 2 disposition and correction routing

#### Scenario: Packet uses proportional workflow-specific content
- **WHEN** one Roadmap Develop assignment does not require every possible strategy topic
- **THEN** the free-form workflow result includes only what the actual skill and assigned work require rather than populating a universal roadmap schema

#### Scenario: External-first strategy begins before a roadmap exists
- **WHEN** the owner starts directly with an external agent to develop a new strategic objective
- **THEN** the agent records the project-context checkpoint and candidate objective, and Roadmap Develop later qualifies and materializes applicable work without requiring a pre-existing roadmap artifact

## MODIFIED Requirements

### Requirement: Human Roadmap Develop Review entry is always bounded

In this retained requirement title, `bounded` describes context ownership for
human entry; it does not replace the separately recorded coverage result.

Roadmap Develop SHALL treat eligible Feedback, Direction, comments, and direct
review invocation as human Review entry. Human entry SHALL run Stage 1 in the
presiding context and SHALL NOT dispatch `stage-1-reviewer`, regardless of
coverage, unless the owner supplies applicable owner-operated external Stage 1
work. In that case, the presiding context SHALL retain Preflight, local gaps,
Stage 2, records, and correction routing while consuming the external
substantive work without redispatch or repeated unchanged semantic review.
Review SHALL still calibrate proportional rigor, inspect the complete necessary
strategic scope, preserve supplied human input for Stage 2, and record the
external source and limitations truthfully.

If the owner wants fresh-context review without supplying external prior work,
the workflow MUST explain that the owner can open a fresh session and invoke
Roadmap Develop Review there. That fresh session is itself the new presiding
context and MUST NOT redispatch the review.

Only automatic Review entry from frozen Roadmap Develop Authoring mutation MAY
select isolated Stage 1 under the shared Preflight criteria, and automatic
Verification-tier review SHALL remain context-integrated.

#### Scenario: Owner invokes Roadmap Develop Review directly
- **WHEN** the owner invokes Roadmap Develop Review for an existing roadmap target without applicable external Stage 1 work
- **THEN** the workflow uses bounded context-integrated Stage 1

#### Scenario: Owner supplies external Roadmap Develop Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact roadmap checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without redispatch or repeated unchanged review

#### Scenario: Owner asks the active session for independent review
- **WHEN** the owner asks a directly invoked Roadmap Develop Review session to dispatch an independent reviewer
- **THEN** the workflow does not dispatch one and provides the fresh-session instruction

#### Scenario: Owner manually opens a fresh review session
- **WHEN** the owner invokes Roadmap Develop Review in a manually opened fresh session without applicable external prior work
- **THEN** that session performs context-integrated Stage 1 itself without isolated dispatch and records coverage separately

#### Scenario: Owner directly requests first-roadmap review
- **WHEN** the owner directly invokes Roadmap Develop Review for an existing first roadmap
- **THEN** coverage is recorded as `new` and Stage 1 is context-integrated or consumes applicable external prior work under the shared rule

#### Scenario: Human input concerns effectively new strategy
- **WHEN** direct human input asks to review an existing effectively new strategy
- **THEN** the active session records `effectively new` coverage, applies the human-entry composition rule, and stops if target facts cannot be established

#### Scenario: Authoring hands off a new roadmap automatically
- **WHEN** Roadmap Develop automatically hands off a complete new roadmap
- **THEN** proportional automatic complete-pass routing applies

#### Scenario: Owner explicitly requests fresh roadmap review
- **WHEN** the owner asks the active review session for fresh independent roadmap review without supplying external prior work
- **THEN** it does not dispatch and directs the owner to invoke review in a manually opened fresh session
