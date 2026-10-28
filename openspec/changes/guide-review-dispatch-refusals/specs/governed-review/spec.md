## MODIFIED Requirements

### Requirement: Correction coverage follows extent
A correction SHALL be `bounded` unless it replaces the result or its framing; size, the number of edited requirements and protected-meaning changes approved by the owner SHALL NOT make it `effectively new`. Coverage SHALL be fixed when Stage 2 routes the correction, before it is made. The agent MAY only propose `effectively new`, with its reason; it SHALL take effect only after the owner's yes, which also approves the isolated review that follows.

#### Scenario: Small meaning correction returns
- **WHEN** Change Update returns an owner-approved correction that changed one requirement and its direct effects are known
- **THEN** Preflight records `bounded` coverage and Stage 1 stays in the presiding context

#### Scenario: Several requirements are aligned with an approved decision
- **WHEN** a correction edits several requirements only to match behaviour the plan already decided
- **THEN** Preflight records `bounded` and does not propose `effectively new`

#### Scenario: Correction already made in the presiding session
- **WHEN** Stage 2 routed a correction as bounded and the presiding session has made it
- **THEN** the next round is `bounded`, and the agent does not reclassify it as `effectively new`

### Requirement: The review helper starts a reviewer only for isolated coverage
The review helper SHALL refuse to start any isolated reviewer, local or external, unless the request states coverage `new` or `effectively-new`. A missing, `bounded` or `unbounded` coverage SHALL be refused with `review-coverage-not-isolated` before any other review check or option error, and no session SHALL start. A guard refusal SHALL carry no reviewer packet and no external-reviewer fallback, and SHALL state the value received, the accepted values and the recovery step.

#### Scenario: Bounded correction asks for a reviewer
- **WHEN** the helper is asked to start a review with coverage `bounded`
- **THEN** it refuses with `review-coverage-not-isolated` and starts no session

#### Scenario: Coverage is missing
- **WHEN** the helper is asked to start a review without a coverage value
- **THEN** it refuses with `review-coverage-not-isolated` and starts no session

#### Scenario: External reviewer requested for a bounded round
- **WHEN** the helper is asked for the external reviewer route with coverage `bounded`
- **THEN** it refuses with `review-coverage-not-isolated`, returns no reviewer packet and no external-reviewer flag, and does not return the external fallback

#### Scenario: Refusal tells the agent how to recover
- **WHEN** the helper refuses a review for coverage or round
- **THEN** the result names the value received, the accepted values and the next step, and an unknown coverage value gets this refusal rather than a usage error

#### Scenario: Unsupported coverage with another malformed option
- **WHEN** `start --kind plan` is given `--coverage revision` together with an unknown option or an option missing its value, and no owner request
- **THEN** it refuses with `review-coverage-not-isolated` and its recovery step, not a usage error, and starts no session

## ADDED Requirements

### Requirement: Effectively new coverage needs an explicit owner question
The agent SHALL propose `effectively new` only as an explicit owner question that names that coverage and what the correction replaces and, in Plan Review, the fresh planner that makes the Change Update. A yes to corrections, findings or other decisions that does not answer that question SHALL NOT approve `effectively new`.

#### Scenario: General owner yes
- **WHEN** the owner answers "Yeah" to a message presenting corrections that did not ask about `effectively new` coverage
- **THEN** the agent records approval of the corrections only, and the next round stays `bounded`

#### Scenario: Explicit question approved
- **WHEN** Stage 2 asks whether a correction that replaces the plan's framing is effectively new, with a fresh planner, and the owner says yes
- **THEN** the agent records `effectively new` and cites that yes as the owner decision

### Requirement: Review-helper refusals never change coverage
A review-helper refusal, limitation or usage text SHALL NOT change recorded or proposed coverage. Coverage SHALL be recorded only as `new`, `bounded`, `effectively new` or `unbounded`. A bounded round SHALL be reviewed in the presiding session without a helper call.

#### Scenario: Helper refuses a bounded round
- **WHEN** the review helper refuses to start a reviewer for a bounded round
- **THEN** the agent keeps `bounded`, runs Stage 1 in the presiding session, and neither records nor proposes `effectively new` because of the refusal

#### Scenario: Unrecognised coverage word
- **WHEN** an agent considers recording a correction round as `revision`
- **THEN** it records `bounded` instead

### Requirement: The review helper names malformed options
When an option is unknown or has no value, and no coverage refusal applies, the helper SHALL refuse with `unknown-option` or `option-missing-value`, naming the option, with a recovery step, the usage text in its own field and the selected implementation. An option name SHALL NOT be read as another option's value. The usage text SHALL say a bounded round is reviewed in the presiding session.

#### Scenario: Unknown option on a valid review request
- **WHEN** `start --kind plan --coverage new --round 1` also carries `--reason x`
- **THEN** the helper refuses with `unknown-option` naming `--reason`, with a recovery step, the usage text and implementation `paseo-review`, and starts no session

#### Scenario: Option followed by another option
- **WHEN** a request contains `--round --owner-decision x`
- **THEN** the helper refuses with `option-missing-value` naming `--round`
