 ## ADDED Requirements

### Requirement: Change Review rewrites consequential owner-facing results
Before presenting a substantial delivery assessment, correction recommendation,
Human Acceptance request, or handoff, the presiding Change Review agent SHALL
invoke the same-context rewrite over its material explanation. The rewrite
SHALL preserve findings, dispositions, evidence, limitations, authority,
acceptance IDs, expected observations, routes, and stops and SHALL NOT establish
review success or Human Acceptance. The presented result SHALL contain only the
rewritten assessment, not operation metadata or reconciliation unless the
operation itself is under review.

#### Scenario: Human Acceptance is presented
- **WHEN** Change Review has reached a stable acceptance-ready result
- **THEN** the presiding agent rewrites the substantive explanation before presenting the unchanged acceptance obligations

## MODIFIED Requirements

### Requirement: Independent documentation audit
Review SHALL independently compare the approved documentation plan, delivered
implementation, affected canonical documentation, direct links and copies, and
execution evidence under the universal documentation standard, default map,
and applicable project map.

For every plan entry it SHALL assess completeness, factual and behavioral
accuracy, canonical ownership, placement, audience fit, clarity, concision,
coherence, link integrity, progressive disclosure, stale or contradictory
content, and material duplication. It SHALL verify that reasoned `NONE`
entries and deferrals remain truthful and that documentation management did
not mutate lifecycle artifacts outside their owners.

For changed instructions, review SHALL apply the shared documentation
requirements to actual passages and record its own independent result. For
materially new or revised documentation, review SHALL verify the delivered
passages and execution's same-context rewrite reconciliation without treating
that producer record as independent review evidence. Review SHALL NOT rerun the
producer operation as a substitute for assessment. It SHALL independently
check each passage against its reader and purpose and challenge whether a
materially simpler faithful explanation remains. Any remaining comprehension
defect SHALL be recorded and routed rather than silently rewritten or applied.

Review SHALL record findings and evidence only. It SHALL NOT edit planning,
implementation, or documentation, and a documentation defect SHALL follow the
same implementation, Update, roadmap, or separate-change routing as any other
finding.

#### Scenario: Documentation result passes
- **WHEN** every scope element is covered and the delivered canonical content and affected references satisfy the applicable standards and plan
- **THEN** review records a documentation pass, evidence, limitations, and acceptance readiness without editing the result

#### Scenario: Content is complete but duplicated
- **WHEN** two apparent canonical surfaces repeat the same durable instruction
- **THEN** review records a finding identifying the proper owner, duplicated copies, effect, and smallest correction route

#### Scenario: Plan claims no documentation impact incorrectly
- **WHEN** implementation creates durable user or agent knowledge but its plan entry says `NONE`
- **THEN** review treats the plan as materially defective and routes an exact Update and remediation proposal

#### Scenario: Review finds a writing defect
- **WHEN** documentation is inaccurate, unclear, verbose, misplaced, stale, incoherent, or missing a required consumer link
- **THEN** review records the affected standard and evidence and does not self-remediate

#### Scenario: A passage needs hidden context
- **WHEN** an unfamiliar intended reader cannot explain the purpose, actor, action, or next step without reading unrelated planning records
- **THEN** review records a writing defect with the unclear passage and the missing explanation

#### Scenario: A shared rule is copied
- **WHEN** several surfaces restate a reusable rule instead of keeping one owner and local links
- **THEN** review records the duplication, canonical owner, affected copies, and smallest correction route
