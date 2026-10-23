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
- **THEN** Plan Review records the missed prediction and stops for the owner before Stage 1, who either accepts the result or has the correction redone in a fresh planner
