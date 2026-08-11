## MODIFIED Requirements

### Requirement: Improvement capture develops one proportional dated proposal

The kit SHALL deliver an `osgk-improvement-capture` agent workflow and one
flexible canonical proposal template. The workflow SHALL investigate the
problem or opportunity, develop ideas and alternatives, and propose a solution
with depth proportional to uncertainty and consequence. A small defect MAY
receive a concise diagnosis and recommended fix. A complex opportunity MAY
compose read-only OpenSpec Explore for research, brainstorming, rationale,
architecture, phasing, trade-offs, and risks; that composition SHALL create no
OpenSpec artifact or lifecycle effect.

A proposal SHALL use `improvements/YYYY-MM-DD-<short-description>/` with
required `improvement.md`. Evidence SHALL normally be integrated there;
optional `evidence.md` MAY hold detailed observations or reproduction when
separation improves usability. Optional `support-brief.md` SHALL be open-ended
and MAY contain any detailed research, brainstorming, rationale, external
recommendations, architectural recommendations, suggested phasing,
alternatives, rejected paths, sources, or reconsideration conditions that
would overload the proposal. Sanitized `references/` MAY preserve source
material. Type—defect, documentation, usability, enhancement, or capability—and
likely owner—project, Governance Kit, or unresolved—SHALL be packet metadata,
not separate intake workflows.

The workflow SHALL first gather only minimum relevant read-only evidence,
sanitize it, and present its analysis, recommendation, and intended proposal
and optional support-brief content through the shared conversational pre-write
confirmation rule rather than reproducing complete proposed file content. Its
application SHALL label the proposal advisory, distinguish evidence,
assumptions, recommendations, and unresolved points, state non-promotion
boundaries, and disclose the exact owner, packet path, intended files,
create-or-enhance result, and local effects. It SHALL then stop for explicit
owner approval to capture the packet. After approval it SHALL author only the
agreed packet from the settled conversation and report the written paths and
result. This confirmation SHALL NOT establish protected planning meaning or
grant roadmap, change, or implementation authority. An unresolved proposal
SHALL state the minimum safe investigation and SHALL NOT be written merely to
force a destination.

#### Scenario: Project opportunity is captured
- **WHEN** evidence supports a project-owned usability or capability opportunity, the workflow has discussed its intended content and disclosed the exact packet effects, and the owner approves capture
- **THEN** the workflow authors one dated project-owned proposal from the settled conversation, reports the written paths and result, and creates no roadmap, change, or external effect

#### Scenario: Owner has not approved capture
- **WHEN** the workflow has discussed the intended proposal content but the owner has not explicitly approved the disclosed local capture effects
- **THEN** it stops without writing the packet and without requiring a complete Markdown or file-content preview

#### Scenario: Small defect receives a concise recommendation
- **WHEN** a well-supported defect has a narrow likely remedy and little material uncertainty
- **THEN** the workflow produces a concise diagnosis and recommendation without forcing a separate evidence file or extensive exploration

#### Scenario: Complex opportunity benefits from exploration
- **WHEN** an improvement has consequential uncertainty, several credible approaches, or useful architecture and phasing questions
- **THEN** the workflow may compose read-only Explore and preserve the resulting reasoning in the proposal or optional open-ended support brief without creating lifecycle scope

#### Scenario: Research needs durable support
- **WHEN** detailed evidence, research, brainstorming, architecture, phasing, alternatives, external recommendations, or reconsideration conditions would overload the main proposal
- **THEN** the packet preserves them in an optional evidence file, open-ended support brief, or sanitized references linked from the proposal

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

Before creating a project-owned packet, Improvement Capture SHALL inspect
active proposal metadata and only likely related packet content. It SHALL
recommend conversationally enhancing an existing packet when the observation
is duplicate or complementary, and SHALL assess credible fit with the
applicable active roadmap objective. A fit SHALL recommend Roadmap Develop or
follow an exact already-authorized handoff; it SHALL NOT automatically adopt or
promote the proposal. If more than one roadmap objective is a credible fit and
no exact relationship is already selected, the workflow SHALL report the
alternatives and stop for an owner or Roadmap Develop selection.

Roadmap Develop SHALL inspect active packets relevant to its objective and
SHALL support explicit owner requests to compare a named or criterion-bounded
proposal set. It SHALL shortlist by objective fit, user value, evidence,
dependencies, risk, overlap, and minimum sufficiency before loading detailed
support for credible candidates. Change Initiate SHALL inspect explicitly
linked or clearly relevant active packets and linked adopted archived packets,
consume their evidence and support to avoid duplicate exploration, and
revalidate current applicability. Adoption SHALL NOT copy packet detail into
the roadmap or change; those artifacts SHALL link the archived packet as
supporting evidence while owning their normal strategy or plan meaning.

#### Scenario: Related observation enhances an existing proposal
- **WHEN** a new observation duplicates or materially strengthens an active improvement proposal
- **THEN** the workflow discusses and recommends the enhancement to that packet rather than creating a competing proposal or reproducing complete proposed file content

#### Scenario: Project proposal fits an active roadmap objective
- **WHEN** a project-owned proposal credibly supports an active roadmap objective
- **THEN** the workflow reports the fit and recommends or follows an already-authorized Roadmap Develop handoff without adopting the proposal automatically

#### Scenario: More than one roadmap objective is a credible fit
- **WHEN** a project-owned proposal materially fits more than one active roadmap objective and no exact relationship is selected
- **THEN** the workflow reports the candidate relationships and stops for owner or Roadmap Develop selection without choosing or promoting one

#### Scenario: Owner requests a proposal portfolio review
- **WHEN** the owner asks Roadmap Develop to identify the best proposals for one selected objective or bounded selection criterion
- **THEN** Roadmap Develop compares the in-scope set proportionally, identifies duplicates and reinforcing ideas, and proposes dispositions before any protected roadmap write

#### Scenario: Roadmap adopts a proposal
- **WHEN** Roadmap Develop adopts an improvement into one roadmap item
- **THEN** the same roadmap workflow archives the intact packet with its roadmap link while preserving evidence and optional support material for later planning

#### Scenario: Change directly adopts a proposal
- **WHEN** Change Initiate adopts an authorized standalone project improvement
- **THEN** the same planning workflow archives the intact packet with its change link and does not treat the packet itself as an approved plan

#### Scenario: Adopted proposal supplies planning context
- **WHEN** Change Initiate receives a roadmap-linked archived proposal with evidence, research, or architectural recommendations
- **THEN** initiation reuses the applicable support, revalidates current claims, and avoids duplicate exploration without treating advisory content as approved plan meaning

#### Scenario: Proposal is deferred
- **WHEN** an owner decides an improvement may be useful later but gives it no terminal or transfer disposition
- **THEN** it remains an active deferred packet and creates no roadmap item or change
