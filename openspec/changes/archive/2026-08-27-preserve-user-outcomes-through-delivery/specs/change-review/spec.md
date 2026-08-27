## MODIFIED Requirements

### Requirement: Change Review resolves delivered evidence and Human Acceptance

For a whole-delivery review, Stage 1 SHALL independently verify the actual
result and limitation for every stable Automated Evidence label. For bounded
review it SHALL inspect only affected labels and repeat prior proof only when a
changed surface alters evidence or assumptions that proof relied on. Execution-produced
evidence SHALL be input, not self-certification, and every proof gap SHALL
enter Stage 2 for impact assessment and disposition.

For every governed change, Change Review SHALL explain what every material task,
diagnostic-arm, apparatus, evidence, negative,
`not applicable`, inconclusive, and technical-stop result to the parent
outcome before acceptance readiness. It SHALL verify that work required by the
approved plan is complete and that any discovery requiring a plan, scope, or
authority change followed its existing governed route. When user workflow or
burden is material, it SHALL verify the recorded result of the planned check
starting where the real user or operator starts. Tests of individual parts
SHALL NOT stand as complete proof of the promised workflow or burden result.

Unexpected missing requirements, work shifted back to the user, returned
workarounds, burden-shifting safeguards, and acceptance paths that bypass the
important interaction SHALL enter Stage 2 when they may show that the design
or plan does not preserve the confirmed outcome. Review SHALL preserve every existing security, permission,
privacy, recovery, refusal, and experiment-integrity requirement while
assessing that conflict.

Change Review SHALL NOT declare acceptance readiness when the evidence does not
show that the confirmed outcome was achieved. It SHALL NOT declare readiness
when delivery shifts system-owned work to the user or when evidence that may
invalidate the plan remains unresolved. After Stage 2 has no blocking finding,
required correction, pending decision, stale affected claim, or such unresolved
matter, Change Review SHALL determine acceptance readiness
and present every remaining Human Acceptance label with its claim, high-level
relevant evidence, requested observation or decision, expected result, and
safe alternatives. It SHALL accept one combined owner response or guide the
owner one label at a time, preserve unaffected earlier results, repeat only
invalidated observations, and SHALL NOT infer acceptance. These are the
delivery-time obligations previewed by Plan Review.

#### Scenario: Automated Evidence is complete
- **WHEN** Stage 1 independently verifies every planned automated claim and its limitations and Stage 2 has no blocking item
- **THEN** it records those results and opens only the remaining Human Acceptance obligations

#### Scenario: Automated Evidence is inadequate
- **WHEN** an execution-produced result does not prove its stable Automated Evidence claim
- **THEN** Stage 1 records a proof gap and Stage 2 dispositions it before opening Human Acceptance

#### Scenario: Human Acceptance remains
- **WHEN** review passes and one or more owner-visible claims remain unresolved
- **THEN** Change Review presents all remaining labels and lets the owner respond together or request guided handling

#### Scenario: Prior acceptance remains valid after remediation
- **WHEN** remediation does not change a claim, behavior, evidence, risk, or owner-visible consequence
- **THEN** Change Review preserves that result and repeats only invalidated Human Acceptance

#### Scenario: Negative branch does not satisfy the parent outcome
- **WHEN** a diagnostic branch reports an honest negative or inconclusive
  result but the confirmed parent outcome remains unobserved
- **THEN** Change Review preserves the branch result, records the unresolved
  parent mapping, and does not open acceptance as though the outcome passed

#### Scenario: Review maps a non-workflow terminal result
- **WHEN** a governed policy or documentation change ends with a partial or
  negative result and has no material workflow promise
- **THEN** Change Review maps that result to the confirmed intended outcome
  without requiring an unrelated burden statement or user-workflow check

#### Scenario: Workflow check exposes returned burden
- **WHEN** the confirmed primary interaction reintroduces a workaround or asks
  the user for reproducible state
- **THEN** Change Review treats the observation as evidence that the design may
  not preserve the outcome and routes the affected plan or delivery correction before
  acceptance readiness

#### Scenario: Prerequisite cannot be repaired under current authority
- **WHEN** a necessary prerequisite may be technically repairable but current
  authority or safety does not permit the repair
- **THEN** Change Review preserves the limitation and routes the existing stop
  or owner decision without expanding delivery scope
