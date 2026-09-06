## ADDED Requirements

### Requirement: Plan Review can consume external substantive plan review

Under the shared external-advisory route, Plan Review SHALL allow the selected
external agent to inspect the exact plan checkpoint and perform eligible
read-only Stage 1 work, including owner-objective and roadmap alignment,
completeness, architecture, a credible simpler complete alternative,
evidence and testing proportionality, outcome preservation, documentation and
usability, findings, and limitations. The Plan Review skill SHALL state this
local eligibility and its retained responsibilities, then link to the shared
handoff rule without copying it.

the presiding governed agent SHALL retain current Preflight applicability, local evidence unavailable
externally, Stage 2 disposition and routing, review records, checkpointing, and
plan-stability decisions. It SHALL NOT repeat an applicable external Stage 1
merely to reproduce the same findings.

#### Scenario: External agent reviews a complete plan
- **WHEN** the owner returns an applicable packet containing substantive Plan Review Stage 1 work against the qualified plan checkpoint
- **THEN** Plan Review checks current and local gaps and proceeds through presiding Stage 2 without materially repeating the external semantic review

#### Scenario: Owner begins Plan Review externally
- **WHEN** the owner starts directly with an external agent against an exact inspectable complete-plan checkpoint
- **THEN** the returned packet may supply eligible Stage 1 work without a prior governed-agent-created review session or handoff

## MODIFIED Requirements

### Requirement: Human Plan Review entry is always bounded

In this retained requirement title, `bounded` describes context ownership for
human entry; it does not replace the separately recorded coverage result.

Plan Review SHALL treat eligible Feedback, Direction, comments, and direct
owner invocation as human entry. Human entry SHALL run Stage 1 in the presiding
context and SHALL NOT dispatch `stage-1-reviewer`, regardless of coverage,
unless the owner supplies applicable owner-operated external Stage 1 work. In
that case, the presiding context SHALL retain Preflight, local-gap inspection,
Stage 2, records, and stability while consuming the external substantive work
without redispatch or repeated unchanged semantic review. Plan Review SHALL
still calibrate proportional rigor, inspect the complete necessary scope,
preserve supplied human input for Stage 2, and record the external source and
limitations truthfully.

If the owner wants fresh-context review without supplying external prior work,
the workflow MUST explain that the owner can open a fresh session and invoke
Plan Review there. The new session performs context-integrated Stage 1 itself
and MUST NOT internally redispatch the review.

Only automatic entry from a frozen Change Initiate or Change Update mutation
handoff MAY select isolated Stage 1 under the shared Preflight criteria, and
automatic Verification-tier review SHALL remain context-integrated.

#### Scenario: Owner invokes Plan Review directly
- **WHEN** the owner invokes Plan Review for an existing complete plan without applicable external Stage 1 work
- **THEN** the workflow uses context-integrated Stage 1 and separately records the applicable coverage

#### Scenario: Owner supplies external Plan Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact complete-plan checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without redispatch or repeated unchanged review

#### Scenario: Owner requests independence in the active session
- **WHEN** the owner asks the directly invoked Plan Review session to dispatch an independent reviewer
- **THEN** the workflow does not dispatch one and provides the fresh-session instruction

#### Scenario: Owner opens a fresh Plan Review session
- **WHEN** the owner manually opens a fresh session and invokes Plan Review without applicable external prior work
- **THEN** that session performs context-integrated Stage 1 itself without isolated dispatch and records coverage separately

#### Scenario: Owner directly requests first-plan review
- **WHEN** the owner directly invokes Plan Review for an existing first plan
- **THEN** coverage is recorded as `new` and Stage 1 is context-integrated or consumes applicable external prior work under the shared rule

#### Scenario: Human input concerns an effectively new plan
- **WHEN** direct human input asks to review an existing effectively new plan
- **THEN** the active session records `effectively new` coverage, applies the human-entry composition rule, and stops if target facts cannot be established

#### Scenario: Initiation hands off the first plan automatically
- **WHEN** Change Initiate automatically hands a complete first plan to Plan Review
- **THEN** the proportional automatic complete-pass routing rules apply

#### Scenario: Owner explicitly requests fresh plan review
- **WHEN** the owner asks the active Plan Review session for fresh independent review without supplying external prior work
- **THEN** it does not dispatch and directs the owner to invoke Plan Review in a manually opened fresh session
