## Purpose

Provide a safe, copyable way to turn evidence from ordinary project use into a sanitized, issue-ready Governance Kit improvement report without automatic product or external effects.

## ADDED Requirements

### Requirement: Observed problems are classified before reporting

The reporting route SHALL classify an observed problem as owned by the
consumer project, Governance Kit, OpenSpec, harness or model, environment or
tooling, or unresolved. It SHALL distinguish a project-local idea, a product
issue-inbox candidate, a speculative Governance Kit idea, and approved active
roadmap work. Ambiguous ownership SHALL remain unresolved rather than being
silently attributed to the Governance Kit.

#### Scenario: Governance Kit ownership is supported
- **WHEN** sanitized evidence shows that installed Governance Kit behavior or documentation caused the observed problem
- **THEN** the route classifies it as a Governance Kit report candidate and explains the product surface and evidence supporting that classification

#### Scenario: Ownership remains ambiguous
- **WHEN** available evidence cannot distinguish the consumer project, Governance Kit, OpenSpec, harness or model, and environment or tooling
- **THEN** the report records unresolved ownership and the minimum safe evidence needed to investigate further

### Requirement: Issue-ready reports are privacy-bounded and reproducible

The route SHALL produce copyable issue-ready content containing a concise
outcome or problem statement, observed and expected behavior, sanitized
reproduction context, relevant versions or immutable identities, evidence,
impact, known limitations, and a proposed next investigation or acceptance
check. It SHALL remove credentials, personal data, private repository paths,
proprietary project content, unrelated logs, and any other detail unnecessary
to reproduce or assess the product claim. When safe sanitization would make
the claim unprovable, the report SHALL state that limitation instead of
including sensitive evidence.

#### Scenario: Project evidence contains sensitive detail
- **WHEN** an observed problem includes private paths, project names, data, credentials, or unrelated logs
- **THEN** the issue-ready report omits or generalizes those details while retaining only evidence necessary to assess the product claim

#### Scenario: Sanitization removes decisive evidence
- **WHEN** the decisive evidence cannot be shared safely in issue-ready form
- **THEN** the report states the limitation and does not claim reproducibility it cannot support

### Requirement: Reporting has no automatic external or lifecycle effect

Preparing a report SHALL NOT create or update an issue, send telemetry, modify
the consumer project or Governance Kit, add a backlog or roadmap item,
initiate a change, or authorize any external action. GitHub Issues SHALL be
described as the product improvement inbox, not as active roadmap strategy.
Every later external write or lifecycle transition SHALL require its own
qualified owner authority.

#### Scenario: Issue-ready content is complete
- **WHEN** the route finishes a sanitized report
- **THEN** it returns copyable content and stops without creating an issue, changing either repository, or promoting the report into governed scope
