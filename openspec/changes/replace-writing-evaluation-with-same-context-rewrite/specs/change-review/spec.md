## ADDED Requirements

### Requirement: Change Review rewrites consequential owner-facing results
Before presenting a substantial delivery assessment, correction recommendation,
Human Acceptance request, or handoff, the presiding Change Review agent SHALL
invoke the same-context rewrite over its material explanation. The rewrite
SHALL preserve findings, dispositions, evidence, limitations, authority,
acceptance IDs, expected observations, routes, and stops and SHALL NOT establish
review success or Human Acceptance.

#### Scenario: Human Acceptance is presented
- **WHEN** Change Review has reached a stable acceptance-ready result
- **THEN** the presiding agent rewrites the substantive explanation before presenting the unchanged acceptance obligations
