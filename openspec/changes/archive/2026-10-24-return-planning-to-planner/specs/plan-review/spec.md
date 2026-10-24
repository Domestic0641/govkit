## RENAMED Requirements

- FROM: `### Requirement: Human Plan Review entry is always bounded`
- TO: `### Requirement: Human Plan Review entry uses one isolated Stage 1`

- FROM: `### Requirement: Human plan entry runs Stage 1 in the presiding context unless external work is supplied`
- TO: `### Requirement: Human plan entry dispatches from the presiding session unless external work is supplied`

## MODIFIED Requirements

### Requirement: Plan Review Stage 2 dispositions possible plan changes from Change Review
A possible plan change from Change Review SHALL enter Plan Review Stage 2 in the change's planner, returned to or fresh. Stage 2 SHALL decide whether the plan needs an update and whether it changes protected meaning. A protected-meaning change SHALL go to the owner before Change Update; a correction within it SHALL go to Change Update directly. The route SHALL continue through Plan Review, Change Execute and the originating Change Review.

#### Scenario: Meaning-changing plan correction from Change Review
- **WHEN** Plan Review Stage 2 in the planner session accepts a correction that changes protected meaning
- **THEN** it proposes the correction to the owner and routes Change Update only after approval

#### Scenario: Correction within protected meaning from Change Review
- **WHEN** the accepted correction stays within protected meaning
- **THEN** Plan Review Stage 2 routes Change Update without an owner question

### Requirement: Plan Review receives Execute escalations in Stage 2
An escalation from Change Execute SHALL enter Plan Review Stage 2 in the change's planner through the helper's return route, or in a fresh planner when the route falls back. Stage 2 SHALL read the escalation record, add a round section to `plan-review.md` naming it, and disposition it like any Plan Review item. Plan Review SHALL be the only workflow that returns an execution problem to the owner, and only when the fix would change protected meaning or a true blocker remains.

#### Scenario: Owner is asked only after correction cycles
- **WHEN** an escalation's blocker cannot be fixed within protected meaning
- **THEN** Plan Review returns it to the owner only after its correction cycles leave a true blocker

#### Scenario: Correction size decides the session
- **WHEN** Stage 2 routes the escalation's correction to Change Update
- **THEN** a `bounded` correction runs in the same planner, and an `effectively new` one uses a fresh planner only after the owner's yes

#### Scenario: Escalation is fixable within protected meaning
- **WHEN** Execute escalates a failure whose fix is a task or setup correction inside the envelope
- **THEN** Plan Review corrects through Change Update and bounded Plan Review in the same planner, then starts Change Execute, without asking the owner

#### Scenario: A safety escalation arrives
- **WHEN** Execute escalates a privacy, safety, containment or permission failure
- **THEN** Stage 2 first decides whether it is a real safety issue; it treats a non-issue as an ordinary blocker, corrects a real one within protected meaning when a safe fix exists, and otherwise returns it to the owner promptly with the evidence

#### Scenario: Escalation needs protected meaning to change
- **WHEN** the only credible fix changes a requirement, boundary, acceptance criterion or the envelope
- **THEN** Plan Review proposes that change to the owner with the escalation evidence

#### Scenario: Bounded prediction turns out effectively new
- **WHEN** Preflight after Change Update classifies the result as `effectively new` while Stage 2 expected `bounded`
- **THEN** Plan Review records the missed prediction and stops for the owner before Stage 1, who either accepts the result, which also approves its isolated review, or has the correction redone in a fresh planner

### Requirement: Human Plan Review entry uses one isolated Stage 1
Plan Review SHALL treat eligible Feedback, Direction, comments, and direct owner invocation as human entry. A direct owner request for Plan Review SHALL dispatch one isolated read-only Stage 1 from the current session under the shared owner-requested review rule, unless the owner supplies applicable external Stage 1 work or asks for an in-context review. Feedback and comments alone SHALL NOT dispatch a reviewer.

#### Scenario: Owner invokes Plan Review directly
- **WHEN** the owner invokes Plan Review for an existing complete plan without applicable external Stage 1 work
- **THEN** the current session dispatches one isolated Stage 1 and separately records the applicable coverage

#### Scenario: Owner supplies external Plan Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact complete-plan checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without redispatch or repeated unchanged review

#### Scenario: Owner requests independence in the active session
- **WHEN** the owner asks the active Plan Review session to dispatch an independent reviewer
- **THEN** that session dispatches one isolated reviewer and does not send the owner to a fresh session

#### Scenario: Owner opens a fresh Plan Review session
- **WHEN** the owner opens a fresh session and invokes Plan Review without applicable external prior work
- **THEN** that session dispatches one isolated Stage 1 and records coverage separately

#### Scenario: Owner directly requests first-plan review
- **WHEN** the owner directly invokes Plan Review for an existing first plan
- **THEN** coverage is recorded as `new` and the current session dispatches one isolated Stage 1 or consumes applicable external prior work

#### Scenario: Human input concerns an effectively new plan
- **WHEN** direct human input asks to review an existing effectively new plan
- **THEN** the active session records `effectively new` coverage, dispatches one isolated Stage 1, and stops if target facts cannot be established

#### Scenario: Initiation hands off the first plan automatically
- **WHEN** Change Initiate automatically hands a complete first plan to Plan Review
- **THEN** the proportional automatic complete-pass routing rules apply

#### Scenario: Owner explicitly requests fresh plan review
- **WHEN** the owner asks the active Plan Review session for fresh independent review without supplying external prior work
- **THEN** it dispatches one isolated Stage 1 from that session

### Requirement: Human plan entry dispatches from the presiding session unless external work is supplied
For human entry, the presiding session SHALL dispatch the owner-requested isolated Stage 1 itself, or run Stage 1 in context when the owner asks, unless the owner supplies applicable owner-operated external Stage 1 work. In every case the presiding context SHALL retain Preflight, local-gap inspection, stability, Stage 2 and records, and SHALL consume external work without redispatch or repeated unchanged semantic review.

#### Scenario: Owner invokes Plan Review directly
- **WHEN** the owner invokes Plan Review for an existing complete plan without applicable external Stage 1 work
- **THEN** the presiding session dispatches one isolated Stage 1 and separately records the applicable coverage

#### Scenario: Owner supplies external Plan Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact complete-plan checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without redispatch or repeated unchanged review

### Requirement: Automatic plan coverage selects bounded or isolated Stage 1 by rigor
For automatic entry, a plan with `new` coverage SHALL remain bounded when proportional rigor is Verification and MAY use one context-isolated read-only Stage 1 only when rigor is Focused, Deep, or Adversarial. A later plan SHALL use isolated Stage 1 only with the owner's yes that it is `effectively new`; the Stage 2 yes approving an effectively new correction SHALL count.

#### Scenario: Simple first complete plan arrives
- **WHEN** Change Initiate automatically hands off a reconciled first complete Apply-ready plan, Preflight records `new` coverage, and proportional factors select Verification
- **THEN** Plan Review Preflight selects bounded Stage 1 and dispatches no reviewer

#### Scenario: Higher-rigor first complete plan arrives
- **WHEN** Change Initiate automatically hands off a reconciled first plan with `new` coverage and proportional factors select Focused, Deep, or Adversarial rigor
- **THEN** Plan Review Preflight selects isolated read-only Stage 1 and records proportional rigor

#### Scenario: Update makes the plan effectively new
- **WHEN** Preflight judges a Change Update return replacement-level relative to the plan baseline
- **THEN** it dispatches an isolated reviewer citing the owner's Stage 2 yes for that correction, or else states why and asks the owner first; without a yes Stage 1 stays bounded
