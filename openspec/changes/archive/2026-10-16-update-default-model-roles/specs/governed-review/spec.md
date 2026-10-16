## RENAMED Requirements

- FROM: `### Requirement: The planner role makes local the stated default`
- TO: `### Requirement: The review role makes local the stated default`

## MODIFIED Requirements

### Requirement: Only the owner selects reviewer configuration by precedence
Only the owner SHALL select the reviewer route and a local reviewer's pair, directly or through model roles and `launch-approval`. After Preflight selects isolation, precedence SHALL be the controlling plan, then current owner Direction, then the role covering the review kind's Stage 1 key under the `launch-approval` setting, which under `always-ask` still asks, then one exact owner question. No agent recommendation, producer lookup or provider default SHALL select a reviewer.

#### Scenario: A controlling plan selects one pair
- **WHEN** automatic isolation is eligible and the controlling plan records a still-supported `local` choice with a pair, or an `external` choice
- **THEN** review uses that choice without reconfirmation and records its plan/checkpoint provenance

#### Scenario: No applicable pair exists
- **WHEN** neither controlling plan, applicable Direction nor a setting that permits launch without a question supplies the route and, for local, an exact pair
- **THEN** review asks the owner and dispatches nothing until the decision exists

#### Scenario: A previous plan or producer suggests a pair
- **WHEN** superseded plan choices, producer values including xhigh, or earlier thread transitions are available
- **THEN** none selects or raises/caps reviewer settings; unknown producer state does not block an otherwise qualified owner choice

### Requirement: Isolated Stage 1 asks local or external and the workflow chooses the local mechanism
Review Preflight SHALL decide isolation under the existing coverage and rigor rules without asking the owner. When it selects isolation and no plan, Direction or question-free setting answers, review SHALL ask one question offering a local or an external reviewer, stating local as the default only when the review role supplies a pair. Local SHALL use the contained `pi-reviewer` session; external SHALL use the External Advisory handoff. The owner SHALL NOT choose the local mechanism.

#### Scenario: The question recommends a local pair
- **WHEN** review asks the local-or-external question
- **THEN** it states the review role's default-tier pair when one is usable, otherwise recommends one pair with a short reason based on the review's cognitive demand, and lists other available pairs

#### Scenario: Owner chooses a local reviewer
- **WHEN** Preflight selects isolated Stage 1, no plan or Direction answer applies, and the owner chooses a local reviewer with a model and reasoning pair
- **THEN** one contained `pi-reviewer` session in the change workspace receives only the frozen packet with that pair, and its single labeled result returns to the presiding agent

#### Scenario: Owner chooses an external reviewer
- **WHEN** the owner chooses an external reviewer
- **THEN** review prepares the External Advisory handoff and starts no session

#### Scenario: Preflight selects context-integrated review
- **WHEN** Preflight selects context-integrated Stage 1
- **THEN** no local-or-external question is asked and no reviewer starts

### Requirement: The review role makes local the stated default
When no controlling plan entry or applicable Direction answers and the role covering the review kind's Stage 1 key (`stage-1-plan-review` or `stage-1-change-review`) has a usable default tier, review SHALL state a local review with that pair, role, tier and reason. Under `always-ask` it SHALL offer external as the alternative and wait for a yes; under `ask-on-escalation` it SHALL dispatch; under `always-external` it SHALL use the External Advisory handoff.

#### Scenario: Always-ask reviewer launch
- **WHEN** Preflight selects isolated Stage 1, no plan or Direction answer applies, the review role is usable and the setting is `always-ask`
- **THEN** review states the local pair, offers external, and dispatches only after the owner's yes

### Requirement: Reviewer escalation needs owner approval
A review-role tier above default for isolated review SHALL need owner approval under every setting. The agent MAY recommend it from its situational judgment of the review.

#### Scenario: Agent recommends reviewer escalation
- **WHEN** the agent judges that a review warrants a review-role tier above default
- **THEN** it names the reason and the tier's options and dispatches the escalated pair only after owner approval
