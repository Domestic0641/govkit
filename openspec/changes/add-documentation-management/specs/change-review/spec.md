## ADDED Requirements

### Requirement: Independent documentation audit
After declaring review state and review-only paths, Review SHALL select
`manage-documentation`'s independent-audit operation. It SHALL independently
compare the approved documentation plan, delivered implementation, affected
canonical documentation, plausible consumers identified by focused search,
and execution evidence under the universal documentation standard, default
map, applicable project overlay, and project-owned rules.

For every plan entry it SHALL apply the shared documentation quality contract,
verify that reasoned `NONE` entries and deferrals remain truthful, and verify
that documentation management did not mutate lifecycle artifacts outside
their owners.

Review SHALL record findings and evidence only. It SHALL NOT edit planning,
implementation, or documentation, and a documentation defect SHALL follow the
same implementation, Update, roadmap, or separate-change routing as any other
finding.

#### Scenario: Documentation result passes
- **WHEN** every scope element is covered and the delivered canonical content and consumers satisfy the applicable standards and plan
- **THEN** review records a documentation pass, evidence, limitations, and acceptance readiness without editing the result

#### Scenario: Content is complete but duplicated
- **WHEN** two apparent canonical surfaces repeat the same durable instruction
- **THEN** review records a finding identifying the proper owner, duplicated consumers, consequence, and smallest correction route

#### Scenario: Plan claims no documentation impact incorrectly
- **WHEN** implementation creates durable user or agent knowledge but its plan entry says `NONE`
- **THEN** review treats the plan as materially defective and routes an exact Update and remediation proposal

#### Scenario: Review finds a writing defect
- **WHEN** documentation is inaccurate, unclear, verbose, misplaced, stale, incoherent, or missing a required consumer link
- **THEN** review records the affected standard and evidence and does not self-remediate
