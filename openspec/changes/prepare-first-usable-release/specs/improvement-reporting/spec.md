## Purpose

Provide a safe, copyable way to turn evidence from ordinary project use into a sanitized, issue-ready Governance Kit improvement report without automatic product or external effects.

## ADDED Requirements

### Requirement: A discoverable agent workflow prepares the canonical handoff

The kit SHALL deliver an `osgk-improvement-capture` agent workflow. The concise
human guide SHALL explain when to ask for capture, the expected result,
privacy/no-write boundary, and later authorization. The skill SHALL own request
qualification and preparation; the canonical template SHALL own packet shape.
The workflow SHALL gather only the minimum relevant read-only evidence,
sanitize the input, distinguish evidence from findings and recommendations,
and, only for supported Governance Kit ownership, return a copyable packet
containing `Domestic0641/openspec-governance-kit`, proposed issue title and
body, optional labels only when supported, and limitations.

The returned handoff SHALL explain a manual copy route and, when an appropriate
GitHub integration is available, the exact separately authorized submission
route. It SHALL stop before either route writes externally and SHALL NOT assume
GitHub credentials, connector availability, or permission.

#### Scenario: Agent prepares a Governance Kit maintenance packet
- **WHEN** an owner asks the installed agent to capture evidence of a likely Governance Kit problem
- **THEN** the workflow returns a sanitized canonical packet and exact non-writing maintenance-repository handoff without requiring the owner to discover a documentation file first

#### Scenario: Owner asks how to submit the prepared packet
- **WHEN** a complete packet exists but no separate external-write authority has been qualified
- **THEN** the workflow explains the manual and available-integration routes, identifies the proposed destination and content, and stops without creating or updating a GitHub issue

### Requirement: Observed problems are classified before reporting

The reporting route SHALL classify supported evidence as Governance Kit-owned
or project-owned. A Governance Kit-owned observation may produce the official
Kit packet. A project-owned observation SHALL remain with the project's
current operational or lifecycle owner and SHALL NOT automatically become a
future idea, roadmap item, or change. When the evidence cannot support either
classification, the route SHALL stop as unresolved, name the minimum safe
investigation, and SHALL NOT prepare an official Kit handoff.

#### Scenario: Governance Kit ownership is supported
- **WHEN** sanitized evidence shows that installed Governance Kit behavior or documentation caused the observed problem
- **THEN** the route classifies it as a Governance Kit report candidate and explains the product surface and evidence supporting that classification

#### Scenario: Project ownership is supported
- **WHEN** sanitized evidence shows that project behavior, configuration, or policy caused the observation rather than installed Governance Kit behavior
- **THEN** the route identifies the project-owned route and stops without a Kit repository handoff or automatic future-idea, roadmap, or change promotion

#### Scenario: Ownership remains ambiguous
- **WHEN** available evidence supports neither Governance Kit nor project ownership
- **THEN** the route stops without an official Kit packet and identifies the minimum safe evidence needed to investigate further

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
