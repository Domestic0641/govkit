## MODIFIED Requirements

### Requirement: Improvement capture develops one proportional dated proposal

The kit SHALL deliver an `osgk-improvement-capture` agent workflow and one
flexible canonical proposal template. The workflow SHALL investigate the
problem or opportunity, develop ideas and alternatives, and propose a solution
with depth proportional to uncertainty and consequence. A small bug MAY receive
a concise diagnosis and recommended fix. A complex feature opportunity MAY
compose read-only OpenSpec Explore for research, brainstorming, rationale,
architecture, phasing, trade-offs, and risks; that composition SHALL create no
OpenSpec artifact or lifecycle effect.

An active proposal SHALL use exactly one of
`improvements/features/<short-description>/` or
`improvements/bugs/<short-description>/`, with required `improvement.md` and no
date in its folder name or active proposal metadata. `feature` SHALL mean an
idea for new or improved behavior, capability, workflow, documentation, or
usability. `bug` SHALL mean incorrect, broken, misleading, or regressed
behavior or documentation. The workflow SHALL classify documentation and
usability observations by that intended result rather than create parallel
classes. It SHALL NOT create a third active classification unless a later
authorized change establishes one from evidence that the two-class model is
insufficient. Active packet slugs SHALL be unique across both classification
folders. Capture SHALL stop before writing when either class already contains
the proposed slug; it SHALL NOT silently overwrite, merge, or invent another
identity.

Evidence SHALL normally be integrated in `improvement.md`; optional
`evidence.md` MAY hold detailed observations or reproduction when separation
improves usability. Optional `support-brief.md` SHALL be open-ended and MAY
contain detailed research, brainstorming, rationale, external recommendations,
architectural recommendations, suggested phasing, alternatives, rejected
paths, sources, or reconsideration conditions that would overload the
proposal. Sanitized `references/` MAY preserve source material. The packet
SHALL record its classification—`feature` or `bug`—and likely owner—project,
Governance Kit, or unresolved—as metadata without creating separate intake
workflows.

The workflow SHALL first gather only minimum relevant read-only evidence and
sanitize it. It SHALL consume and link to the shared conversational durable-
write confirmation rule rather than reproduce that rule in its own skill.
Before presenting a capture confirmation, it SHALL complete the proportional
context-integrated review defined by this capability and reconcile every
material finding or stop for the unresolved owner decision. It SHALL then
explain the reviewed advisory result naturally and conversationally at the
depth needed for the owner to understand and approve the intended durable
proposal. The explanation's structure, order, headings, and length SHALL adapt
to the user and proposal rather than copy the packet template or follow fixed
confirmation prose.

The explanation SHALL distinguish evidence, assumptions, recommendations,
alternatives, unresolved points, likely value, ownership, roadmap fit,
boundaries, and limitations whenever applicable. It SHALL identify the exact
owner, classification, active packet path, intended files, create-or-enhance
result, privacy or reproducibility limitations, and local effects without
reproducing the complete proposed files. It SHALL label the proposal advisory
and state that capture grants no roadmap, change, implementation, or external
authority. A brief metadata footer SHALL summarize scope, authority, intended
mutation surfaces, excluded authority, and the local capture/checkpoint
sequence, including the proposed `improvement:` commit message. The footer
SHALL NOT replace material evidence, recommendation, boundary, or limitation
content.

The workflow SHALL stop for explicit owner approval to capture the reviewed
result. After approval it SHALL author only the agreed packet from the settled
conversation, verify that the written packet matches the reviewed and approved
result, and report the written paths and result. If that fidelity check finds
a material mismatch, the workflow SHALL stop every later or external effect,
report the exact residual local state, and perform another material write only
to reconcile safely to the already approved packet when existing authority
covers it or after a new exact owner decision. This confirmation and review
SHALL NOT establish protected planning meaning or grant roadmap, change, or
implementation authority. An unresolved proposal SHALL state the minimum safe
investigation and SHALL NOT be written merely to force a destination.

When an authorized workflow dispositions an active packet, it SHALL move the
intact packet from its classification folder to
`improvements/archive/YYYY-MM-DD-<short-description>/`, using the disposition
date and adding the existing required `disposition.md`. It SHALL preserve the
packet classification and content, update affected links, and SHALL NOT rewrite
or reorganize already archived packets merely to conform to the active layout.

#### Scenario: Feature opportunity is captured
- **WHEN** evidence supports a project-owned idea for new or improved behavior, capability, workflow, documentation, or usability, proportional context-integrated review has no unresolved material finding, and the owner approves the disclosed capture
- **THEN** the workflow authors the reviewed proposal at `improvements/features/<short-description>/` without an active date and creates no roadmap, change, or external effect

#### Scenario: Project opportunity is captured
- **WHEN** evidence supports a project-owned feature or bug, proportional context-integrated review has no unresolved material finding, the workflow has naturally explained the reviewed intended content and exact packet effects, and the owner approves capture
- **THEN** the workflow authors one classified, date-free project-owned proposal from the settled reviewed conversation, verifies and reports the written paths and result, and creates no roadmap, change, or external effect

#### Scenario: Bug is captured
- **WHEN** evidence supports incorrect, broken, misleading, or regressed behavior or documentation and the owner approves the disclosed capture
- **THEN** the workflow authors the reviewed proposal at `improvements/bugs/<short-description>/` without an active date and creates no roadmap, change, or external effect

#### Scenario: Small defect receives a concise recommendation
- **WHEN** a well-supported bug has a narrow likely remedy and little material uncertainty
- **THEN** the workflow gives a concise natural diagnosis, recommendation, and capture boundary without padding the confirmation to match the packet template

#### Scenario: Documentation or usability observation is classified by intent
- **WHEN** an observation concerns documentation or usability
- **THEN** the workflow classifies an intended improvement or new behavior as `feature` and a correction of faulty or misleading behavior as `bug` rather than creating another active class

#### Scenario: Owner has not approved capture
- **WHEN** the workflow has reviewed and explained the intended proposal content but the owner has not explicitly approved the disclosed local capture effects
- **THEN** it stops without writing the packet and without requiring a complete Markdown or file-content preview

#### Scenario: Complex opportunity benefits from exploration
- **WHEN** an improvement has consequential uncertainty, several credible approaches, or useful architecture and phasing questions
- **THEN** the workflow may compose read-only Explore and explains the material resulting evidence, options, recommendation, and limitations at sufficient depth before capture approval

#### Scenario: Research needs durable support
- **WHEN** detailed evidence, research, brainstorming, architecture, phasing, alternatives, external recommendations, or reconsideration conditions would overload the main proposal
- **THEN** the packet preserves them in an optional evidence file, open-ended support brief, or sanitized references linked from the proposal

#### Scenario: Ownership remains unresolved
- **WHEN** available evidence supports neither project nor Governance Kit ownership
- **THEN** the workflow returns the minimum safe investigation and stops without writing a packet or inventing another ownership class

#### Scenario: Metadata cannot replace proposal meaning
- **WHEN** the capture requires material evidence, alternatives, privacy limitations, or unresolved points for informed approval
- **THEN** the workflow explains them in the conversational body and uses the metadata footer only to summarize the authorization boundary

#### Scenario: Improvement Capture remains a thin confirmation consumer
- **WHEN** the shared durable-write confirmation contract changes
- **THEN** Improvement Capture consumes and links that canonical rule while adding only its advisory, privacy, ownership, classification, packet, and checkpoint responsibilities

#### Scenario: Active packet is archived
- **WHEN** an authorized workflow dispositions an active feature or bug packet on a known date
- **THEN** it moves the intact packet to `improvements/archive/YYYY-MM-DD-<short-description>/`, adds the disposition record, preserves classification, and updates affected links

#### Scenario: Existing archives remain stable
- **WHEN** the two-class active layout is introduced
- **THEN** existing archived packets remain at their current paths and are not reorganized solely to match the new active layout

#### Scenario: Active slug already exists in either class
- **WHEN** a proposed active packet slug already exists under `features/` or `bugs/`
- **THEN** capture stops before writing and requests an exact distinct identity rather than overwriting, merging, or creating a cross-class duplicate

### Requirement: Governance Kit proposals enter the maintenance repository through an authorized draft pull request

When sanitized evidence supports Governance Kit ownership, the workflow SHALL
prepare the exact classified, date-free active packet, destination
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
