# improvement-reporting Specification

## Purpose
Provide one privacy-bounded, evidence-backed proposal-development route for
project and Governance Kit defects, documentation findings, usability
opportunities, enhancements, and capabilities without automatic lifecycle or
external effects.

## Requirements

### Requirement: Improvement capture develops one proportional dated proposal
The kit SHALL deliver an `osgk-improvement-capture` agent workflow and one
flexible canonical proposal template. The workflow SHALL investigate the
problem or opportunity, develop ideas and alternatives, and propose a solution
with depth proportional to uncertainty and consequence.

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

### Requirement: Disposition archives the complete packet without losing support value
An active proposal SHALL remain under `improvements/` until it receives a
durable disposition. The workflow that adopts, transfers, rejects, resolves,
duplicates, or supersedes the proposal SHALL move the intact folder to
`improvements/archive/` and add `disposition.md` with the disposition, date,
authority, and any destination link. A deferred proposal SHALL remain active
unless the owner dispositions it. A partly used packet SHALL remain active as
a reconciled remainder.

#### Scenario: Related observation enhances an existing proposal
- **WHEN** a new observation duplicates or overlaps an active improvement proposal
- **THEN** the workflow enhances that packet by fully reconciling it with the observation and the current repository, and never creates a competing proposal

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
- **WHEN** Roadmap Develop takes all of an improvement's substance into its roadmap
- **THEN** the same roadmap workflow archives the intact packet with its roadmap link while preserving evidence and optional support material for later planning

#### Scenario: Change directly adopts a proposal
- **WHEN** Change Initiate takes all of an improvement's substance into its change plan
- **THEN** the same planning workflow archives the intact packet with its change link and does not treat the packet itself as an approved plan

#### Scenario: Adopted proposal supplies planning context
- **WHEN** Change Initiate receives a roadmap-linked archived proposal with evidence, research, or architectural recommendations
- **THEN** initiation reuses the applicable support, revalidates current claims, and avoids duplicate exploration without treating advisory content as approved plan meaning

#### Scenario: Proposal is deferred
- **WHEN** an owner decides an improvement may be useful later but gives it no terminal or transfer disposition
- **THEN** it remains an active deferred packet and creates no roadmap item or change

### Requirement: Improvement packets are privacy-bounded and non-promoting
Every packet and external preview SHALL distinguish direct evidence from
findings, desired outcome, likely value, alternatives, and recommendations. It
SHALL remove credentials, personal data, private repository paths and
identity, proprietary content, unrelated logs, and unnecessary detail. When
safe sanitization makes a claim unprovable, the packet SHALL state the
limitation rather than include sensitive evidence or claim reproducibility.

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
idea, research section, decision, source, and reconsideration trigger; map
each to one dated packet and optional support brief without semantic loss;
update affected links; and remove the legacy files and template only after
preservation checks pass.

#### Scenario: Legacy Future Ideas content is migrated
- **WHEN** the source project contains active Future Ideas entries and supporting research
- **THEN** every entry and support section is accounted for in dated improvement packets before the active files and distributable template are removed

#### Scenario: Historical record names Future Ideas
- **WHEN** an immutable or archived record accurately describes the former infrastructure
- **THEN** migration preserves that historical text and excludes it from current-route assertions

### Requirement: Improvement capture performs proportional context-integrated review
Before local capture confirmation, Improvement Capture SHALL review the
developed advisory result in the presiding context by applying the same shared
material review assessment used by Roadmap, Plan, and Change Review. The
shared review standard SHALL remain the single owner of that assessment, and
the minimum-sufficiency standard SHALL remain the owner of
simpler-complete-alternative comparison. Improvement Capture SHALL reference
and consume those rules rather than duplicate them.

#### Scenario: Narrow proposal receives concise verification
- **WHEN** the proposal is directly supported, low-consequence, reversible, and has no credible competing approach
- **THEN** the presiding workflow verifies the applicable review surfaces concisely and proceeds to confirmation when no material finding remains

#### Scenario: Consequential proposal receives fuller challenge
- **WHEN** consequence, uncertainty, weak evidence, privacy risk, dependencies, or credible alternatives make a concise verification insufficient
- **THEN** the same presiding context challenges every applicable material surface at proportionate depth without dispatching another reviewer

#### Scenario: Recommendation has disproportionate cost or risk
- **WHEN** a proposed mechanism adds implementation effort, routine operational overhead, maintenance burden, or introduced risk that its incremental value and risk reduction do not justify
- **THEN** the shared assessment rejects or narrows it in favor of the simplest credible complete alternative, including a safe stop/report result when sufficient

#### Scenario: Supported finding is corrected before confirmation
- **WHEN** review identifies a supported defect that remains within the proposal's intended result, boundaries, and authority
- **THEN** the workflow corrects the developed content, rechecks the affected review claims in context, and presents the corrected result for confirmation

#### Scenario: Review exposes a consequential owner choice
- **WHEN** a material finding exposes more than one consequential option or would change the intended result, files, effects, or authority
- **THEN** the workflow presents the decision and stops before capture confirmation or any packet write

#### Scenario: Review never becomes isolated
- **WHEN** any Improvement Capture proposal is reviewed, including a novel, complex, or high-consequence proposal
- **THEN** review remains in the presiding context, dispatches no reviewer or subagent, and makes no claim of independent assurance

#### Scenario: Written packet diverges from the reviewed approved result
- **WHEN** the post-write fidelity check finds a material difference in content, path, files, boundaries, or effects
- **THEN** the workflow stops later and remote effects, reports the exact residual local state, does not represent the packet as the approved reviewed result, and either reconciles only to that result under existing authority or obtains a new exact owner decision before another material write

#### Scenario: Capture preview exposes the minimum-sufficiency result
- **WHEN** Improvement Capture is ready to request exact capture approval
- **THEN** its preview states the credible baseline, material differences, removed or routed work, and reasons for retained complexity instead of reporting only a minimality conclusion

#### Scenario: Proposed improvement expands materially
- **WHEN** review, feedback, or evidence materially expands the proposed outcome, recommendation, proof, risk, operational burden, maintenance, or intended packet effects
- **THEN** Improvement Capture reapplies and emits the affected comparison before requesting exact capture approval

### Requirement: Shared improvement proposal procedure has one canonical owner

The Kit SHALL define one shared improvement-proposal standard as the canonical
procedural owner for rules used across Improvement Capture, Roadmap Develop,
and Change Initiate. The owner-facing guide SHALL describe the human journey
without duplicating the complete internal mutation, recovery, checkpoint, and
handoff procedure. Each consuming skill SHALL reference the applicable shared
rule anchors and retain its workflow-specific authority and safety invariants.

#### Scenario: A maintainer locates a shared improvement rule
- **WHEN** a rule for classification, packet topology, advisory state,
  relevance, adoption, disposition, cleanup, or validation applies to more
  than one improvement workflow
- **THEN** its complete procedural definition is found in the shared standard,
  while the guide and skills link to it for their respective audiences

#### Scenario: A consumer applies the refactored procedure
- **WHEN** Capture, Roadmap Develop, or Change Initiate handles an improvement
  packet after the documentation refactor
- **THEN** classification, privacy, collision, authorization, non-promotion,
  fidelity, adoption, disposition, and fail-closed cleanup behavior remains
  enforceable through the shared rule and the consumer's retained local rules

### Requirement: Improvement disposition closes the active source directory
When an authorized workflow dispositions an active improvement packet, it
SHALL verify that the exact active source directory no longer exists after the
intact packet and required disposition record have been created at the archive
destination.

#### Scenario: Disposition leaves an empty source directory
- **WHEN** an authorized disposition has created the archive packet but the
  selected `improvements/features/<short-description>/` or
  `improvements/bugs/<short-description>/` directory still exists
- **THEN** the workflow removes that empty source directory, verifies its
  absence, and only then reports and checkpoints the completed disposition

#### Scenario: Source directory cannot be removed safely
- **WHEN** the selected active source directory remains nonempty or cannot be
  removed after the archive packet is created
- **THEN** the workflow reports the exact residual state and stops without
  claiming a completed disposition

### Requirement: Improvement capture develops evidence-grounded opportunities
Improvement Capture SHALL apply the shared evidence-driven exploration
contract when premise uncertainty, consequence, weak evidence, or credible
alternatives can materially change an opportunity. It SHALL preserve the
useful problem, audience, desired outcome, evidence meanings, counterevidence,
alternatives, recommendation, and limitations proportionately in the packet or
its permitted support brief while keeping that packet advisory.

#### Scenario: Consequential opportunity has competing responses
- **WHEN** an improvement could plausibly be addressed by no action, reuse, a minimal correction, or a durable capability
- **THEN** capture develops and narrows the credible responses through applicable evidence before recommending one

#### Scenario: Exploration strengthens a proposal
- **WHEN** evidence supports a more precise opportunity or preferred response
- **THEN** the packet records the basis and limitations without treating the result as roadmap, change, implementation, or experiment authority

#### Scenario: External source reveals another credible response
- **WHEN** proportional source discovery exposes a credible response absent from the initial opportunity framing
- **THEN** capture compares that response before recommending a route and records how the source changed the option set

### Requirement: Improvement Capture evaluates the approved written packet before checkpoint
Before capture approval, Improvement Capture SHALL retain its proportional
context-integrated use of the shared Stage 1 material assessment and apply
applicable Documentation requirements to the intended proposal presentation.
The Improvement Proposal standard SHALL remain canonical for packet need,
classification, ownership, privacy, proportionality, advisory status, roadmap
relationship, and capture boundaries. Capture SHALL NOT dispatch an isolated
lifecycle reviewer or Fresh Reader.

#### Scenario: Approved packet writing receives producer evaluation
- **WHEN** Capture writes an approved improvement packet with a new `improvement.md` and materially revised evidence or support writing
- **THEN** it evaluates and corrects those actual durable surfaces before checkpoint, then runs existing fidelity validation without dispatching Fresh Reader

#### Scenario: Writing correction changes approved meaning
- **WHEN** a proposed documentation correction would materially change the approved recommendation, evidence meaning, ownership, boundaries, roadmap fit, files, or effects
- **THEN** Capture stops for its existing exact owner-decision route before applying that correction or checkpointing the packet as ready

### Requirement: Approved improvement writing receives same-context rewrite
After writing an approved new or materially revised improvement packet and
before checkpoint, Improvement Capture SHALL invoke the same-context rewrite
over the actual authorized writing. It MAY correct the text only while approved
meaning remains unchanged and SHALL use its existing owner-decision stop for a
possible meaning change. It SHALL dispatch no writing reviewer.

#### Scenario: Approved packet is ready for checkpoint
- **WHEN** Capture has written materially new or revised approved packet content
- **THEN** it rewrites and reconciles the actual target passages before fidelity validation and checkpoint

### Requirement: New improvement-capture identity consumes shared duplicate admission
Improvement Capture SHALL consume governed-work's New governed target creation requires fresh GitHub duplicate evidence after exact owning repository and identity resolution and before the first new intake branch or packet write. Improvement Capture SHALL use one shared observation procedure rather than a workflow-specific scanner.

#### Scenario: New identity reaches first effect
- **WHEN** Improvement Capture would perform a first new intake branch or packet write
- **THEN** the shared fresh repository/ref/PR prerequisite passes first or creation stops with its bounded diagnostic

#### Scenario: Existing identity continues
- **WHEN** Improvement Capture continues a qualified existing identity without creating a new canonical target
- **THEN** no creation scan is required and existing permission/source checks remain independent

#### Scenario: GitHub-only intake creates a new identity
- **WHEN** a separately authorized existing remote-only Improvement Capture actor reaches preparatory Git-object or branch-ref creation
- **THEN** equivalent supported API observation satisfies the shared governed-work contract before that effect, with separate capture and remote-effect approvals retained

#### Scenario: Remote intake lacks necessary duplicate evidence
- **WHEN** the GitHub-only actor lacks equivalent complete attributable API coverage
- **THEN** creation stops before Git-object/ref effects, without bypassing the prerequisite or changing the supported intake capability

### Requirement: Capture depth scales from concise diagnosis to read-only exploration
A small bug MAY receive a concise diagnosis and recommended fix. A complex
feature opportunity MAY compose read-only OpenSpec Explore for research,
brainstorming, rationale, architecture, phasing, trade-offs, and risks; that
composition SHALL create no OpenSpec artifact or lifecycle effect.

#### Scenario: Small defect receives a concise recommendation
- **WHEN** a well-supported bug has a narrow likely remedy and little material uncertainty
- **THEN** the workflow gives a concise natural diagnosis, recommendation, and capture boundary without padding the confirmation to match the packet template

#### Scenario: Complex opportunity benefits from exploration
- **WHEN** an improvement has consequential uncertainty, several credible approaches, or useful architecture and phasing questions
- **THEN** the workflow may compose read-only Explore and explains the material resulting evidence, options, recommendation, and limitations at sufficient depth before capture approval

### Requirement: Active proposals use one classified date-free packet path
An active proposal SHALL use exactly one of
`improvements/features/<short-description>/` or
`improvements/bugs/<short-description>/`, with required `improvement.md` and
no date in its folder name or active proposal metadata.

#### Scenario: Feature opportunity is captured
- **WHEN** evidence supports a project-owned idea for new or improved behavior, capability, workflow, documentation, or usability, proportional context-integrated review has no unresolved material finding, and the owner approves the disclosed capture
- **THEN** the workflow authors the reviewed proposal at `improvements/features/<short-description>/` without an active date and creates no roadmap, change, or external effect

#### Scenario: Bug is captured
- **WHEN** evidence supports incorrect, broken, misleading, or regressed behavior or documentation and the owner approves the disclosed capture
- **THEN** the workflow authors the reviewed proposal at `improvements/bugs/<short-description>/` without an active date and creates no roadmap, change, or external effect

### Requirement: Improvements are classified as feature or bug by intended result
`feature` SHALL mean an idea for new or improved behavior, capability,
workflow, documentation, or usability. `bug` SHALL mean incorrect, broken,
misleading, or regressed behavior or documentation. The workflow SHALL
classify documentation and usability observations by that intended result
rather than create parallel classes. It SHALL NOT create a third active
classification unless a later authorized change establishes one from evidence
that the two-class model is insufficient.

#### Scenario: Documentation or usability observation is classified by intent
- **WHEN** an observation concerns documentation or usability
- **THEN** the workflow classifies an intended improvement or new behavior as `feature` and a correction of faulty or misleading behavior as `bug` rather than creating another active class

### Requirement: Active packet slugs are unique and collisions stop capture
Active packet slugs SHALL be unique across `improvements/features/` and `improvements/bugs/`. Capture SHALL stop before writing when either class already contains the proposed slug; it SHALL NOT silently overwrite, merge, or invent another identity.

#### Scenario: Active slug already exists in either class
- **WHEN** a proposed active packet slug already exists under `features/` or `bugs/`
- **THEN** capture stops before writing and requests an exact distinct identity rather than overwriting, merging, or creating a cross-class duplicate

### Requirement: Packet evidence and optional support files hold detail that would overload the proposal
Evidence SHALL normally be integrated in `improvement.md`; optional
`evidence.md` MAY hold detailed observations or reproduction when separation
improves usability. Optional `support-brief.md` SHALL be open-ended and MAY
contain detailed research, brainstorming, rationale, external recommendations,
architectural recommendations, suggested phasing, alternatives, rejected
paths, sources, or reconsideration conditions that would overload the
proposal.

#### Scenario: Research needs durable support
- **WHEN** detailed evidence, research, brainstorming, architecture, phasing, alternatives, external recommendations, or reconsideration conditions would overload the main proposal
- **THEN** the packet preserves them in an optional evidence file, open-ended support brief, or sanitized references linked from the proposal

### Requirement: Packets record classification and ownership metadata and may keep sanitized references
Sanitized `references/` MAY preserve source material. The packet SHALL record
its classification—`feature` or `bug`—and likely owner—project, Governance
Kit, or unresolved—as metadata without creating separate intake workflows.

#### Scenario: Research needs durable support
- **WHEN** detailed evidence, research, brainstorming, architecture, phasing, alternatives, external recommendations, or reconsideration conditions would overload the main proposal
- **THEN** the packet preserves them in an optional evidence file, open-ended support brief, or sanitized references linked from the proposal

#### Scenario: Ownership remains unresolved
- **WHEN** available evidence supports neither project nor Governance Kit ownership
- **THEN** the workflow returns the minimum safe investigation and stops without writing a packet or inventing another ownership class

### Requirement: Capture gathers sanitized evidence and links the shared confirmation rule
The workflow SHALL first gather only minimum relevant read-only evidence and
sanitize it. It SHALL consume and link to the shared conversational
durable-write confirmation rule rather than reproduce that rule in its own
skill.

#### Scenario: Improvement Capture remains a thin confirmation consumer
- **WHEN** the shared durable-write confirmation contract changes
- **THEN** Improvement Capture consumes and links that canonical rule while adding only its advisory, privacy, ownership, classification, packet, and checkpoint responsibilities

### Requirement: Capture completes context-integrated review before explaining the result
Before presenting a capture confirmation, Improvement Capture SHALL complete
the proportional context-integrated review defined by this capability and
reconcile every material finding or stop for the unresolved owner decision. It
SHALL then explain the reviewed advisory result naturally and conversationally
at the depth needed for the owner to understand and approve the intended
durable proposal.

#### Scenario: Complex opportunity benefits from exploration
- **WHEN** an improvement has consequential uncertainty, several credible approaches, or useful architecture and phasing questions
- **THEN** the workflow may compose read-only Explore and explains the material resulting evidence, options, recommendation, and limitations at sufficient depth before capture approval

#### Scenario: Small defect receives a concise recommendation
- **WHEN** a well-supported bug has a narrow likely remedy and little material uncertainty
- **THEN** the workflow gives a concise natural diagnosis, recommendation, and capture boundary without padding the confirmation to match the packet template

### Requirement: The capture explanation adapts to the reader and distinguishes its content
The explanation's structure, order, headings, and length SHALL adapt to the
user and proposal rather than copy the packet template or follow fixed
confirmation prose. The explanation SHALL distinguish evidence, assumptions,
recommendations, alternatives, unresolved points, likely value, ownership,
roadmap fit, boundaries, and limitations whenever applicable.

#### Scenario: Small defect receives a concise recommendation
- **WHEN** a well-supported bug has a narrow likely remedy and little material uncertainty
- **THEN** the workflow gives a concise natural diagnosis, recommendation, and capture boundary without padding the confirmation to match the packet template

#### Scenario: Metadata cannot replace proposal meaning
- **WHEN** the capture requires material evidence, alternatives, privacy limitations, or unresolved points for informed approval
- **THEN** the workflow explains them in the conversational body and uses the metadata footer only to summarize the authorization boundary

### Requirement: The capture explanation identifies exact effects and labels the proposal advisory
The capture explanation SHALL identify the exact owner, classification, active
packet path, intended files, create-or-enhance result, privacy or
reproducibility limitations, and local effects without reproducing the
complete proposed files. It SHALL label the proposal advisory and state that
capture grants no roadmap, change, implementation, or external authority.

#### Scenario: Feature opportunity is captured
- **WHEN** evidence supports a project-owned idea for new or improved behavior, capability, workflow, documentation, or usability, proportional context-integrated review has no unresolved material finding, and the owner approves the disclosed capture
- **THEN** the workflow authors the reviewed proposal at `improvements/features/<short-description>/` without an active date and creates no roadmap, change, or external effect

#### Scenario: Project opportunity is captured
- **WHEN** evidence supports a project-owned feature or bug, proportional context-integrated review has no unresolved material finding, the workflow has naturally explained the reviewed intended content and exact packet effects, and the owner approves capture
- **THEN** the workflow authors one classified, date-free project-owned proposal from the settled reviewed conversation, verifies and reports the written paths and result, and creates no roadmap, change, or external effect

### Requirement: A metadata footer summarizes the capture boundary without replacing content
A brief metadata footer SHALL summarize scope, authority, intended mutation
surfaces, excluded authority, and the local capture/checkpoint sequence,
including the proposed `improvement:` commit message. The footer SHALL NOT
replace material evidence, recommendation, boundary, or limitation content.

#### Scenario: Metadata cannot replace proposal meaning
- **WHEN** the capture requires material evidence, alternatives, privacy limitations, or unresolved points for informed approval
- **THEN** the workflow explains them in the conversational body and uses the metadata footer only to summarize the authorization boundary

### Requirement: Capture stops for approval and then authors only the agreed packet
The workflow SHALL stop for explicit owner approval to capture the reviewed
result. After approval it SHALL author only the agreed packet from the settled
conversation, verify that the written packet matches the reviewed and approved
result, and report the written paths and result.

#### Scenario: Owner has not approved capture
- **WHEN** the workflow has reviewed and explained the intended proposal content but the owner has not explicitly approved the disclosed local capture effects
- **THEN** it stops without writing the packet and without requiring a complete Markdown or file-content preview

#### Scenario: Project opportunity is captured
- **WHEN** evidence supports a project-owned feature or bug, proportional context-integrated review has no unresolved material finding, the workflow has naturally explained the reviewed intended content and exact packet effects, and the owner approves capture
- **THEN** the workflow authors one classified, date-free project-owned proposal from the settled reviewed conversation, verifies and reports the written paths and result, and creates no roadmap, change, or external effect

### Requirement: A post-write fidelity mismatch stops later effects
If the post-write fidelity check finds a material mismatch, the workflow SHALL
stop every later or external effect, report the exact residual local state,
and perform another material write only to reconcile safely to the already
approved packet when existing authority covers it or after a new exact owner
decision.

#### Scenario: Written packet differs from approval
- **WHEN** the post-write fidelity check finds a material mismatch with the approved packet
- **THEN** the workflow stops later and external effects, reports the exact residual local state, and writes again only to reconcile to the approved packet under existing authority or a new exact owner decision

### Requirement: Capture confirmation grants no authority and unresolved proposals are not written
Improvement Capture confirmation and review SHALL NOT establish protected
planning meaning or grant roadmap, change, or implementation authority. An
unresolved proposal SHALL state the minimum safe investigation and SHALL NOT
be written merely to force a destination.

#### Scenario: Ownership remains unresolved
- **WHEN** available evidence supports neither project nor Governance Kit ownership
- **THEN** the workflow returns the minimum safe investigation and stops without writing a packet or inventing another ownership class

### Requirement: Disposition archives the intact packet under a dated archive path
When an authorized workflow dispositions an active packet, it SHALL move the
intact packet from its classification folder to
`improvements/archive/YYYY-MM-DD-<short-description>/`, using the disposition
date and adding the existing required `disposition.md`. It SHALL preserve the
packet classification and content, update affected links, and SHALL NOT
rewrite or reorganize already archived packets merely to conform to the active
layout.

#### Scenario: Active packet is archived
- **WHEN** an authorized workflow dispositions an active feature or bug packet on a known date
- **THEN** it moves the intact packet to `improvements/archive/YYYY-MM-DD-<short-description>/`, adds the disposition record, preserves classification, and updates affected links

#### Scenario: Existing archives remain stable
- **WHEN** the two-class active layout is introduced
- **THEN** existing archived packets remain at their current paths and are not reorganized solely to match the new active layout

### Requirement: Capture inspects related packets and recommends enhancement and roadmap fit
Before creating a packet, Improvement Capture SHALL compare the observation's
meaning with every active packet's title and summary and with active roadmap
items and changes. On overlap it SHALL propose a fully reconciling
enhancement, never a new packet. Unclear or conflicting multi-owner overlap
SHALL stop for the owner, recommending a route when supportable. Capture SHALL record the
compared candidates and reasons by agent judgment, not a classifier, and
SHALL assess roadmap fit.

#### Scenario: Related observation enhances an existing proposal
- **WHEN** a new observation duplicates or overlaps an active improvement proposal
- **THEN** the workflow enhances that packet by fully reconciling it with the observation and the current repository, and never creates a competing proposal

#### Scenario: Overlap is unclear
- **WHEN** Capture cannot tell whether an observation belongs in an existing active packet
- **THEN** it stops for the owner's decision with the compared candidates and its reasoning, and writes nothing

#### Scenario: Observation overlaps more than one owner
- **WHEN** an observation clearly overlaps an active packet and an active roadmap item or change, and their routes conflict
- **THEN** Capture names each part and its owner, recommends splitting, consolidating or routing to one owner with reasons and the main alternative, treats the choice as strategic, and stops for the owner or Roadmap Develop without writing

#### Scenario: No overlap is found
- **WHEN** Capture finds no overlapping active packet, roadmap item or change
- **THEN** the capture records which candidates it compared and why it concluded there is no overlap

#### Scenario: Project proposal fits an active roadmap objective
- **WHEN** a project-owned proposal credibly supports an active roadmap objective
- **THEN** the workflow reports the fit and recommends or follows an already-authorized Roadmap Develop handoff without adopting the proposal automatically

### Requirement: Roadmap fit is recommended and never adopted automatically
A fit SHALL recommend Roadmap Develop or follow an exact already-authorized
handoff; it SHALL NOT automatically adopt or promote the proposal. If more
than one roadmap objective is a credible fit and no exact relationship is
already selected, the workflow SHALL report the alternatives and stop for an
owner or Roadmap Develop selection.

#### Scenario: Project proposal fits an active roadmap objective
- **WHEN** a project-owned proposal credibly supports an active roadmap objective
- **THEN** the workflow reports the fit and recommends or follows an already-authorized Roadmap Develop handoff without adopting the proposal automatically

#### Scenario: More than one roadmap objective is a credible fit
- **WHEN** a project-owned proposal materially fits more than one active roadmap objective and no exact relationship is selected
- **THEN** the workflow reports the candidate relationships and stops for owner or Roadmap Develop selection without choosing or promoting one

### Requirement: Roadmap Develop inspects and shortlists relevant packets
Roadmap Develop SHALL scan the titles and summaries of all active packets
during discovery, read relevant ones in full, and record which it used and
which it judged unrelated. It SHALL support explicit owner requests to compare
a named or criterion-bounded proposal set. It SHALL shortlist by objective
fit, user value, evidence, dependencies, risk, overlap, and minimum
sufficiency before loading detailed support for credible candidates.

#### Scenario: Owner requests a proposal portfolio review
- **WHEN** the owner asks Roadmap Develop to identify the best proposals for one selected objective or bounded selection criterion
- **THEN** Roadmap Develop compares the in-scope set proportionally, identifies duplicates and reinforcing ideas, and proposes dispositions before any protected roadmap write

### Requirement: Change Initiate reuses adopted packets and adoption links without copying detail
Change Initiate SHALL scan the titles and summaries of all active packets,
read relevant ones in full, inspect linked adopted archived packets, reuse
their evidence and support, revalidate current applicability, and record which
packets it used and which it judged unrelated. Adoption SHALL NOT copy packet
detail into the roadmap or change; those artifacts SHALL link the packet as
supporting evidence while owning their strategy or plan meaning.

#### Scenario: Adopted proposal supplies planning context
- **WHEN** Change Initiate receives a roadmap-linked archived proposal with evidence, research, or architectural recommendations
- **THEN** initiation reuses the applicable support, revalidates current claims, and avoids duplicate exploration without treating advisory content as approved plan meaning

#### Scenario: Roadmap adopts a proposal
- **WHEN** Roadmap Develop takes all of an improvement's substance into its roadmap
- **THEN** the same roadmap workflow archives the intact packet with its roadmap link while preserving evidence and optional support material for later planning

#### Scenario: Change directly adopts a proposal
- **WHEN** Change Initiate takes all of an improvement's substance into its change plan
- **THEN** the same planning workflow archives the intact packet with its change link and does not treat the packet itself as an approved plan

### Requirement: A local Kit packet checkpoint continues directly to publication approval
A successful local packet checkpoint for a Governance Kit packet SHALL be an
intermediate capture state: the workflow SHALL proceed directly to the exact
remote preview and SHALL NOT report the capture workflow as complete while the
publication decision remains unresolved.

#### Scenario: Local capture continues to publication approval
- **WHEN** a Governance Kit packet has received its approved local checkpoint and its remote publication decision remains unresolved
- **THEN** the workflow immediately presents the exact remote preview and returns `Approval required` rather than `Complete`

### Requirement: Kit intake cleanup keeps its own qualification and approval
Cleanup SHALL also retain its own applicable qualification and approval except
for the narrow standing local terminal-hygiene authority defined by
`Improvement intake reconciles terminal local residue conservatively`.

#### Scenario: Kit intake cleanup is proposed
- **WHEN** cleanup of Kit intake state falls outside the standing terminal-hygiene authority
- **THEN** it receives its own applicable qualification and approval before any effect

### Requirement: The intake terminal-hygiene carve-out excludes remote and unsafe state
The standing local terminal-hygiene carve-out for Kit intake applies only to
exact OSGK-owned intake after current terminal integration evidence and every
conservative local predicate pass; it SHALL NOT authorize remote deletion,
misroute cleanup, active intake, closed-unmerged unique work, ambiguous,
divergent, dependency-bearing or recovery-bearing state, packet-content
mutation, or lifecycle mutation.

#### Scenario: Terminal hygiene meets unsafe intake state
- **WHEN** terminal-hygiene cleanup meets remote, active, unique, ambiguous, divergent, dependency-bearing, or recovery-bearing intake state
- **THEN** the carve-out does not authorize removing or mutating it

### Requirement: Unqualified Kit routes return a sanitized manual handoff
When the canonical checkout, packet identity, branch relationship, duplicate
state, or authorized remote route is unavailable, ambiguous, or conflicting,
the workflow SHALL return a sanitized manual handoff and stop without creating
or enhancing a competing active packet in the originating project.

#### Scenario: Canonical route cannot be qualified
- **WHEN** the canonical checkout, active packet identity, branch relationship, or authorized remote route is unavailable, ambiguous, or conflicting
- **THEN** the workflow returns a sanitized manual handoff and stops without creating or enhancing a competing active proposal

### Requirement: Improvement packets grant no lifecycle authority
Packet presence, local preservation, archival, transfer and verified integration SHALL
grant no roadmap, change, implementation, acceptance, release or deployment
authority, nor authority for a later integration or publication. Each later lifecycle action requires its
own qualified owner authority.

#### Scenario: Proposal is durable but unadopted
- **WHEN** an active proposal has been recorded but no roadmap or change owner adopts it
- **THEN** it remains evidence-backed intake and creates no active scope

### Requirement: Accurate historical Future Ideas text stays unchanged
Historical archive text SHALL remain unchanged when it is accurate evidence of
the former mechanism.

#### Scenario: Historical record names Future Ideas
- **WHEN** an immutable or archived record accurately describes the former infrastructure
- **THEN** migration preserves that historical text and excludes it from current-route assertions

### Requirement: Capture shows a minimum-sufficiency comparison before approval
Before asking for exact capture approval, Improvement Capture SHALL apply the
minimum-sufficiency comparison to the proposed improvement outcome and
recommendation and SHALL show a brief reviewable result. The result SHALL name
the credible smallest-complete baseline, material differences, work removed or
routed, and concrete reasons for retained complexity. It MAY omit categories
with no material result.

#### Scenario: Capture preview exposes the minimum-sufficiency result
- **WHEN** Improvement Capture is ready to request exact capture approval
- **THEN** its preview states the credible baseline, material differences, removed or routed work, and reasons for retained complexity instead of reporting only a minimality conclusion

### Requirement: Bare minimality claims fail and material expansion requires a renewed comparison
A bare assertion that the procedure ran or that the proposal is minimal SHALL NOT satisfy Improvement Capture's minimum-sufficiency comparison. When review, feedback, or evidence materially expands the proposed outcome, recommendation, proof, risk, operational burden, maintenance, or intended packet effects, Improvement Capture SHALL reapply and show the affected comparison before asking for approval.

#### Scenario: Proposed improvement expands materially
- **WHEN** review, feedback, or evidence materially expands the proposed outcome, recommendation, proof, risk, operational burden, maintenance, or intended packet effects
- **THEN** Improvement Capture reapplies and emits the affected comparison before requesting exact capture approval

#### Scenario: Capture preview exposes the minimum-sufficiency result
- **WHEN** Improvement Capture is ready to request exact capture approval
- **THEN** its preview states the credible baseline, material differences, removed or routed work, and reasons for retained complexity instead of reporting only a minimality conclusion

### Requirement: The shared assessment compares value and risk with the simplest complete alternative
The shared assessment SHALL compare expected value and risk reduction with
introduced risk, implementation effort, routine operational overhead,
maintenance burden, reversibility, and the simplest credible complete
alternative when one exists.

#### Scenario: Recommendation has disproportionate cost or risk
- **WHEN** a proposed mechanism adds implementation effort, routine operational overhead, maintenance burden, or introduced risk that its incremental value and risk reduction do not justify
- **THEN** the shared assessment rejects or narrows it in favor of the simplest credible complete alternative, including a safe stop/report result when sufficient

### Requirement: Capture review depth is proportional
Improvement Capture SHALL apply the shared assessment at proportional depth. A
narrow, directly supported result SHALL receive concise verification. A
consequential, uncertain, option-rich, or potentially disproportionate result
SHALL receive a fuller challenge of the material proposal surface.

#### Scenario: Narrow proposal receives concise verification
- **WHEN** the proposal is directly supported, low-consequence, reversible, and has no credible competing approach
- **THEN** the presiding workflow verifies the applicable review surfaces concisely and proceeds to confirmation when no material finding remains

#### Scenario: Consequential proposal receives fuller challenge
- **WHEN** consequence, uncertainty, weak evidence, privacy risk, dependencies, or credible alternatives make a concise verification insufficient
- **THEN** the same presiding context challenges every applicable material surface at proportionate depth without dispatching another reviewer

### Requirement: Capture review inspects capture-specific surfaces and incorporates supported corrections
In addition to the shared assessment, every review SHALL inspect the
Improvement Capture-specific privacy and sanitization, ownership, related
active proposals, roadmap fit, boundaries, unresolved points, and intended
packet and supporting material. The workflow SHALL incorporate supported
corrections that remain within the proposal being developed.

#### Scenario: Supported finding is corrected before confirmation
- **WHEN** review identifies a supported defect that remains within the proposal's intended result, boundaries, and authority
- **THEN** the workflow corrects the developed content, rechecks the affected review claims in context, and presents the corrected result for confirmation

### Requirement: Capture stops for consequential findings and does not expand for nonblocking opportunities
Improvement Capture SHALL stop for the owner when a material finding exposes
more than one consequential option, changes the intended result or effects, or
cannot be resolved from available authority and evidence. It SHALL not expand
the proposal merely to pursue a nonblocking opportunity.

#### Scenario: Review exposes a consequential owner choice
- **WHEN** a material finding exposes more than one consequential option or would change the intended result, files, effects, or authority
- **THEN** the workflow presents the decision and stops before capture confirmation or any packet write

### Requirement: Capture review stays in the presiding context
Improvement Capture review SHALL always remain context-integrated. It SHALL
NOT dispatch an isolated reviewer or subagent, ask another context to review
the proposal, describe the result as independent, or make isolation depend on
proposal size, novelty, or rigor.

#### Scenario: Review never becomes isolated
- **WHEN** any Improvement Capture proposal is reviewed, including a novel, complex, or high-consequence proposal
- **THEN** review remains in the presiding context, dispatches no reviewer or subagent, and makes no claim of independent assurance

### Requirement: Capture exploration and review create no review dispatch phase or artifact
Read-only Explore MAY deepen investigation within the workflow but SHALL NOT
become a review dispatch or create lifecycle scope. Review SHALL create no
separate review phase, review artifact, or authority; material reasoning
useful to the proposal SHALL be preserved in the ordinary packet content after
approval.

#### Scenario: Review never becomes isolated
- **WHEN** any Improvement Capture proposal is reviewed, including a novel, complex, or high-consequence proposal
- **THEN** review remains in the presiding context, dispatches no reviewer or subagent, and makes no claim of independent assurance

#### Scenario: Consequential proposal receives fuller challenge
- **WHEN** consequence, uncertainty, weak evidence, privacy risk, dependencies, or credible alternatives make a concise verification insufficient
- **THEN** the same presiding context challenges every applicable material surface at proportionate depth without dispatching another reviewer

### Requirement: A post-write fidelity mismatch stops routing without broader repair
A post-write fidelity mismatch SHALL NOT authorize a broader repair. The
workflow SHALL stop direct integration/publication routing and every other later effect,
identify the divergent paths, files, content, boundaries, or effects, and
report the exact residual local state.

#### Scenario: Written packet diverges from the reviewed approved result
- **WHEN** the post-write fidelity check finds a material difference in content, path, files, boundaries, or effects
- **THEN** the workflow stops later and remote effects, reports the exact residual local state, does not represent the packet as the approved reviewed result, and either reconciles only to that result under existing authority or obtains a new exact owner decision before another material write

### Requirement: Fidelity reconciliation stays within the approved result
Improvement Capture MAY reconcile the packet only to the reviewed and approved
result when the existing approval still covers that exact safe write. Any
materially different result, path, file set, or effect SHALL require a new
exact owner decision before another material write.

#### Scenario: Written packet diverges from the reviewed approved result
- **WHEN** the post-write fidelity check finds a material difference in content, path, files, boundaries, or effects
- **THEN** the workflow stops later and remote effects, reports the exact residual local state, does not represent the packet as the approved reviewed result, and either reconciles only to that result under existing authority or obtains a new exact owner decision before another material write

### Requirement: A remaining source directory makes a disposition incomplete for every dispositioning workflow
A dispositioning workflow SHALL treat a remaining source directory, including
an empty untracked directory, as an incomplete disposition; it SHALL repair
the incomplete move or stop with the residual state before reporting success
or checkpointing the disposition. Source-directory closure applies equally to
Improvement Capture, Roadmap Develop, and Change Initiate, without changing
historical archives.

#### Scenario: Disposition leaves an empty source directory
- **WHEN** an authorized disposition has created the archive packet but the
  selected `improvements/features/<short-description>/` or
  `improvements/bugs/<short-description>/` directory still exists
- **THEN** the workflow removes that empty source directory, verifies its
  absence, and only then reports and checkpoints the completed disposition

#### Scenario: Source directory cannot be removed safely
- **WHEN** the selected active source directory remains nonempty or cannot be
  removed after the archive packet is created
- **THEN** the workflow reports the exact residual state and stops without
  claiming a completed disposition

### Requirement: Capture preserves the decision influence of external sources
When external sources materially shape the opportunity, capture SHALL preserve
their role and the premise, alternative, rejection, or recommendation they
affected, without representing external support as local project proof.

#### Scenario: External source reveals another credible response
- **WHEN** proportional source discovery exposes a credible response absent from the initial opportunity framing
- **THEN** capture compares that response before recommending a route and records how the source changed the option set

### Requirement: External advisors may develop complete candidate proposals without writing the canonical packet
External advisory MAY develop a substantively complete candidate proposal
specification, including the observation or problem, evidence, alternatives,
recommendation, likely value, boundaries, ownership, roadmap relationship,
risks, and revisit conditions. It SHALL preserve the existing approval
boundary and SHALL NOT write the complete proposed final canonical improvement
packet before capture approval; owner-visible preview of proposed contents is
not that canonical write.

#### Scenario: External advisor develops complete candidate substance
- **WHEN** an applicable external result develops the problem, evidence, alternatives, recommendation, value, boundaries, ownership, roadmap relationship, risks, and revisit conditions
- **THEN** Improvement Capture may use that complete candidate specification as prior work while withholding the complete final canonical packet until owner capture approval

### Requirement: Capture applies producer evaluation to the written packet before checkpoint
After the approved packet is written and before it is represented as ready for
checkpoint, Capture SHALL apply Documentation's proportional producer
evaluation to actual new or materially revised `improvement.md`,
`evidence.md`, `support-brief.md`, and other approved durable packet writing.
It MAY correct factual, comprehension, organization, relationship, navigation,
or unnecessary-duplication defects within approved proposal meaning and
Capture's authority.

#### Scenario: Approved packet writing receives producer evaluation
- **WHEN** Capture writes an approved improvement packet with a new `improvement.md` and materially revised evidence or support writing
- **THEN** it evaluates and corrects those actual durable surfaces before checkpoint, then runs existing fidelity validation without dispatching Fresh Reader

### Requirement: Meaning-changing packet corrections use the owner-decision stop
If correction could materially change recommendation, evidence meaning,
outcome, ownership, classification, boundaries, roadmap fit, intended files or
effects, or another approved decision, Capture SHALL use its existing exact
owner-decision stop before continuing to fidelity validation and
checkpointing.

#### Scenario: Writing correction changes approved meaning
- **WHEN** a proposed documentation correction would materially change the approved recommendation, evidence meaning, ownership, boundaries, roadmap fit, files, or effects
- **THEN** Capture stops for its existing exact owner-decision route before applying that correction or checkpointing the packet as ready

### Requirement: Improvement duplication clearance leaves offline continuation and safeguards intact
Existing qualified target work SHALL remain offline with no routine scan; duplication clearance SHALL grant no capture, strategy, write, publication or lifecycle authority. Existing local collision, privacy and owner-approval safeguards SHALL remain applicable.

#### Scenario: Existing identity continues
- **WHEN** Improvement Capture continues a qualified existing identity without creating a new canonical target
- **THEN** no creation scan is required and existing permission/source checks remain independent

### Requirement: Canonical local capture integrates through one disclosed approval
Improvement Capture SHALL qualify the canonical repository and exact packet identity before naming or writing paths. Kit-owned packets SHALL target Domestic0641/openspec-governance-kit, without project-local fallback. One exact preview/approval MAY cover write, improvement checkpoint, direct integration, push and safe cleanup; changed scope or effects SHALL require renewed approval.

#### Scenario: Kit packet origin does not change destination
- **WHEN** a Kit-owned observation originates in a consumer or the Kit repository
- **THEN** the workflow qualifies canonical source identity, uses a dedicated improvement branch and never queues unpublished capture on local default

#### Scenario: Approved sequence completes
- **WHEN** the owner approves the exact packet, paths, repository, branch, checkpoint and conditional integration/publication/cleanup sequence
- **THEN** Capture validates fidelity, checkpoints and invokes osgk integrate without a second routine approval or PR

#### Scenario: Only local capture is approved
- **WHEN** authority excludes integration or remote effects
- **THEN** only the approved local effects occur and the remaining exact decision is returned

#### Scenario: Canonical route is unavailable
- **WHEN** source identity, access, branch relationship or direct-eligible policy cannot be qualified
- **THEN** Capture returns a sanitized manual handoff or retained-state stop without competing packet, fork PR or inferred credentials

#### Scenario: Preview changes
- **WHEN** meaning, scope, repository or disclosed effects change after approval
- **THEN** Capture stops before the changed effect and asks for exact revised authority

### Requirement: Intake identity and enhancement history remain exact
Capture SHALL inspect the originating and canonical repositories for one exact active packet and qualified dedicated branch. New identities SHALL pass duplicate admission; enhancement SHALL require exactly one canonical active packet and create a new improvement checkpoint, never amend prior packet history. Conflicting historical intake state SHALL stop before mutation.

#### Scenario: New packet is unique
- **WHEN** duplicate admission finds no same-kind identity
- **THEN** Capture may create only the approved packet on its dedicated branch

#### Scenario: Pending enhancement has one branch
- **WHEN** one canonical active packet and one qualified pending intake branch identify the enhancement
- **THEN** Capture reuses only that exact branch and makes a successor checkpoint

#### Scenario: Integrated packet is enhanced
- **WHEN** the packet is on verified default and no pending intake branch matches
- **THEN** Capture starts a dedicated enhancement branch from verified default

#### Scenario: Candidates conflict
- **WHEN** packet, slug, repository, branch or legacy PR evidence conflicts or has multiple candidates
- **THEN** Capture stops with sanitized exact residual identities and no duplicate write

### Requirement: External capture returns complete advisory substance manually
GitHub-only and fork-only external Capture advisors SHALL return a complete sanitized manual packet to the qualified local workflow, without canonical packet, Git object, branch, commit, push or PR effects. Applicable external investigation SHALL be reused; the local receiver SHALL retain qualification, privacy, fidelity, approval, validation and checkpoint duties.

#### Scenario: External candidate is ready
- **WHEN** the advisor has complete problem, evidence, alternatives, recommendation, boundaries and candidate proposal substance
- **THEN** it returns that substance manually as advisory prior work and claims no canonical checkpoint or publication

#### Scenario: Owner approves external substance
- **WHEN** the owner approves preservation of an external candidate
- **THEN** the qualified local receiver realizes settled substance without repeating unaffected investigation and performs its own exact write/integration gates

#### Scenario: External actor has credentials or old intake direction
- **WHEN** a GitHub-only actor could create repository objects or has historical two-step PR intake instructions
- **THEN** it does not use that retired route and returns a manual handoff

#### Scenario: Receipt is consumed
- **WHEN** the local workflow receives an external packet
- **THEN** receipt supplies no adoption, implementation, acceptance, release or deployment authority

### Requirement: Capture cleanup uses the shared safe command
Capture SHALL invoke branch-cleanup sweep at run entry under applicable authority and after verified integration. Missing effect authority SHALL permit inventory only until the disclosed approval. Unsafe or uncertain historical state SHALL remain with reasons; unrelated capture SHALL not be blocked by retained residue. Remote deletion SHALL require exact or applicable standing authority.

#### Scenario: Manually merged intake remains
- **WHEN** entry sweep finds a contained clean unoccupied eligible intake with every current safety predicate satisfied
- **THEN** the shared command removes and verifies it idempotently

#### Scenario: Uncertain intake remains
- **WHEN** an old intake is open, unique, dirty, divergent, occupied, dependency-bearing or recovery-bearing, or integration is not proved
- **THEN** it is retained with the reason; PR closure alone is not integration proof

#### Scenario: Facts move during cleanup
- **WHEN** the expected tip or another qualifying fact changes
- **THEN** the affected removal stops without force or blind retry

#### Scenario: Integration is verified
- **WHEN** Capture has verified direct publication
- **THEN** it runs shared cleanup and reports publication separately from every retained or failed cleanup effect

### Requirement: Misrouted packets are corrected canonical first
Correction of a misrouted Kit packet SHALL first establish and verify the approved canonical checkpoint and direct integration. Only separately approved history-preserving removal of the wrong active copy and its exact publication MAY follow. A withheld or failed step SHALL preserve completed state and identify every residual copy and effect.

#### Scenario: Canonical correction succeeds
- **WHEN** the qualified canonical result has been integrated and read back
- **THEN** only separate exact cleanup authority permits removal of the wrong active copy

#### Scenario: Correction stops partway
- **WHEN** canonical authority, integration, wrong-copy cleanup or its publication is withheld or fails
- **THEN** the workflow retains completed state, reports both locations and does not blindly retry

### Requirement: Capture integration does not promote advisory scope
A captured or integrated improvement packet SHALL remain advisory. Capture SHALL NOT use Issues for intake, activate roadmap/change scope, implement, accept, release or deploy the proposal. Canonical privacy, fidelity, classification and producer-evaluation rules SHALL remain required.

#### Scenario: Packet reaches default
- **WHEN** approved capture integrates successfully
- **THEN** the packet remains advisory and any adoption or implementation requires its own qualified workflow

### Requirement: Caller binds assessed default and cleanup release evidence
Capture SHALL pass its caller-assessed default tip to integration. Historical entry-sweep candidates SHALL require exact owner release batched into the existing approval, while final same-operation cleanup uses creator release. Missing or conflicting release SHALL retain state.

#### Scenario: Caller supplies exact integration and cleanup inputs
- **WHEN** an approved capture is ready for integration
- **THEN** the caller supplies its assessed default and current exact release evidence, and does not turn changed or unknown facts into approval

### Requirement: Consumers preserve corrected release and approval inputs
Consumers SHALL use canonical repository/common-directory release identity across worktrees, qualify native creator/owner evidence under the shared absence rule, and preserve caller/primary protection. Unknown provider facts SHALL retain state.

#### Scenario: Caller supplies corrected shared inputs
- **WHEN** the approved consumer reaches integration or cleanup
- **THEN** it supplies the bound independent scope and release inputs, or retains/stops on unmet qualification without a broader effect

### Requirement: Planning dispositions every packet whose substance it uses
When Roadmap Develop or Change Initiate takes any part of an active
improvement packet's substance into its plan, that same workflow SHALL
disposition the packet in its own planning checkpoint: archive it when fully
used, or rewrite it as a reconciled remainder when partly used. The confirmed
protected plan SHALL name each used packet and its intended result; that
confirmation covers the disposition. Using a packet's substance while leaving
it unchanged and active SHALL NOT be permitted.

#### Scenario: Plan fully uses a packet
- **WHEN** a confirmed roadmap or change plan takes in all of an active packet's remaining substance
- **THEN** the same workflow archives the intact packet with `disposition.md` and links the archive from the plan in its own planning checkpoint

#### Scenario: Plan partly uses a packet
- **WHEN** a confirmed roadmap or change plan takes in only part of an active packet's substance
- **THEN** the packet stays active and the same workflow rewrites it to record what was taken on, with a link, and what remains, revalidated against the current repository, in its own planning checkpoint

#### Scenario: Partly used packet rewrite is previewed
- **WHEN** planning proposes to rewrite a partly used packet
- **THEN** the confirmation preview summarizes what is taken on, removed and corrected, and the rewrite passes the existing privacy, fidelity and meaning-change checks

#### Scenario: Packet changed on the default branch after planning began
- **WHEN** a used packet on the default branch differs from the planning base before the planning work integrates
- **THEN** the workflow stops before integration and reconciles the packet again

#### Scenario: Packet is related but not used
- **WHEN** planning judges an active packet related or unrelated but takes none of its substance
- **THEN** the packet remains unchanged and the plan records that judgment

#### Scenario: Plan confirmation omits a used packet
- **WHEN** planning would use a packet's substance that the confirmed protected meaning did not name with its intended result
- **THEN** the workflow returns to confirmation before writing the plan or changing the packet

### Requirement: Enhancement fully reconciles the existing packet
When Improvement Capture enhances an existing packet, it SHALL rewrite that
packet so it is current as a whole: the new observation SHALL be integrated
into the existing proposal, and the existing claims, evidence and
recommendations SHALL be rechecked against the current repository and
corrected or removed. Appending the new observation without reconciling the
existing content SHALL NOT count as an enhancement.

#### Scenario: Overlapping observation enhances a stale packet
- **WHEN** a new observation overlaps an active packet whose existing claims no longer match the repository
- **THEN** Capture's approved enhancement integrates the observation and corrects or removes the stale claims rather than appending a new section
