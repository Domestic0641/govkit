## Purpose

Provide one privacy-bounded, evidence-backed intake for project and Governance
Kit defects, documentation findings, usability opportunities, enhancements,
and capability proposals without automatic lifecycle or external effects.

## ADDED Requirements

### Requirement: Improvement capture uses one dated durable packet

The kit SHALL deliver an `osgk-improvement-capture` agent workflow and
canonical packet templates. A proposal SHALL use
`improvements/YYYY-MM-DD-<short-description>/` with `improvement.md` and
`evidence.md`, plus optional `support-brief.md` and sanitized `references/`
when research, ideas, external recommendations, alternatives, or supporting
material would otherwise be lost. Type—defect, documentation, usability,
enhancement, or capability—and likely owner—project, Governance Kit, or
unresolved—SHALL be packet metadata, not separate intake workflows.

The workflow SHALL first gather only minimum relevant read-only evidence,
sanitize it, preview the exact owner, packet path, files, and effects, and stop
for owner approval before any local or GitHub write. An unresolved proposal
SHALL state the minimum safe investigation and SHALL NOT be written merely to
force a destination.

#### Scenario: Project opportunity is captured
- **WHEN** evidence supports a project-owned usability or capability opportunity and the owner approves the previewed local packet write
- **THEN** the workflow creates one dated project-owned proposal folder with separated evidence and no roadmap, change, or external effect

#### Scenario: Research needs durable support
- **WHEN** an improvement has material research, alternatives, external recommendations, or reconsideration conditions that would overload the main proposal
- **THEN** the packet preserves them in an optional support brief or sanitized references linked from the proposal

#### Scenario: Ownership remains unresolved
- **WHEN** available evidence supports neither project nor Governance Kit ownership
- **THEN** the workflow returns the minimum safe investigation and stops without writing a packet or inventing another ownership class

### Requirement: Disposition archives the complete packet without losing support value

An active proposal SHALL remain under `improvements/` until it receives a
durable disposition. The workflow that adopts, transfers, rejects, resolves,
duplicates, or supersedes the proposal SHALL move the intact folder to
`improvements/archive/` and add `disposition.md` containing the disposition,
date, authority, and destination link when one exists. A merely deferred
proposal SHALL remain active unless the owner explicitly dispositions it.

Roadmap Develop SHALL inspect only active packets relevant to its objective.
Change Initiate SHALL inspect only explicitly linked or clearly relevant
packets. Adoption SHALL NOT copy packet detail into the roadmap or change;
those artifacts SHALL link the archived packet as supporting evidence while
owning their normal strategy or plan meaning.

#### Scenario: Roadmap adopts a proposal
- **WHEN** Roadmap Develop adopts an improvement into one roadmap item
- **THEN** the same roadmap workflow archives the intact packet with its roadmap link while preserving evidence and optional support material for later planning

#### Scenario: Change directly adopts a proposal
- **WHEN** Change Initiate adopts an authorized standalone project improvement
- **THEN** the same planning workflow archives the intact packet with its change link and does not treat the packet itself as an approved plan

#### Scenario: Proposal is deferred
- **WHEN** an owner decides an improvement may be useful later but gives it no terminal or transfer disposition
- **THEN** it remains an active deferred packet and creates no roadmap item or change

### Requirement: Governance Kit proposals enter the maintenance repository through an authorized draft pull request

When sanitized evidence supports Governance Kit ownership, the workflow SHALL
prepare the exact dated packet, destination
`Domestic0641/openspec-governance-kit`, branch, commit, and draft-pull-request
preview. Only a separate exact owner authorization for that content and those
effects may create the branch, commit, push, and draft PR. The route SHALL NOT
use GitHub Issues, push directly to the default branch, merge the PR, activate
roadmap or change scope, or assume credentials, integration availability, or
write access. When direct repository write access is unavailable, an
authorized fork branch and draft PR MAY provide the same proposal route.

#### Scenario: Kit proposal is previewed without submission authority
- **WHEN** a sanitized Kit-owned packet exists but exact GitHub-write authority is absent
- **THEN** the workflow returns the destination, files, branch, commit, and draft-PR preview and stops without any GitHub write

#### Scenario: Exact draft-PR submission is authorized
- **WHEN** the owner authorizes the previewed Kit packet, destination, branch, commit, push, and draft PR
- **THEN** the workflow performs only those effects, returns the draft-PR link, and does not merge or activate lifecycle scope

### Requirement: Improvement packets are privacy-bounded and non-promoting

Every packet and external preview SHALL distinguish direct evidence from
findings, desired outcome, likely value, alternatives, and recommendations.
It SHALL remove credentials, personal data, private repository paths and
identity, proprietary content, unrelated logs, and unnecessary detail. When
safe sanitization makes a claim unprovable, the packet SHALL state the
limitation rather than include sensitive evidence or claim reproducibility.

Capture, local preservation, archival, transfer, and draft-PR submission SHALL
grant no roadmap, change, implementation, acceptance, merge, release,
publication, or deployment authority. Each later lifecycle action requires its
own qualified owner authority.

#### Scenario: Sensitive evidence cannot be transferred
- **WHEN** decisive project evidence cannot be safely included in a Kit proposal
- **THEN** the Kit packet records the limitation and omits the evidence rather than transferring private material

#### Scenario: Proposal is durable but unadopted
- **WHEN** an active proposal has been recorded but no roadmap or change owner adopts it
- **THEN** it remains evidence-backed intake and creates no active scope

### Requirement: Future Ideas infrastructure is removed through lossless migration

The release SHALL replace the distributable Future Ideas template and every
current project Future Ideas file, support brief, route, link, and current
terminology with improvement packets. Migration SHALL inventory every legacy
idea, research section, decision, source, and reconsideration trigger; map each
to one dated packet and optional support brief without semantic loss; update
affected links; and remove the legacy files and template only after
preservation checks pass. Historical archive text SHALL remain unchanged when
it is accurate evidence of the former mechanism.

#### Scenario: Legacy Future Ideas content is migrated
- **WHEN** the source project contains active Future Ideas entries and supporting research
- **THEN** every entry and support section is accounted for in dated improvement packets before the active files and distributable template are removed

#### Scenario: Historical record names Future Ideas
- **WHEN** an immutable or archived record accurately describes the former infrastructure
- **THEN** migration preserves that historical text and excludes it from current-route assertions
