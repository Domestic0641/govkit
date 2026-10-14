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
`improvements/archive/` and add `disposition.md` containing the disposition,
date, authority, and destination link when one exists. A merely deferred
proposal SHALL remain active unless the owner explicitly dispositions it.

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

### Requirement: Governance Kit proposals enter the maintenance repository through an authorized draft pull request
When sanitized evidence supports Governance Kit ownership, the workflow SHALL
resolve and validate the canonical Governance Kit source checkout for
`Domestic0641/openspec-governance-kit` before naming capture paths, requesting
durable-write approval, or writing a new or enhanced packet. Repository-owned
canonical source identity SHALL take precedence over local remote names,
paths, branch names, packet text, or remembered state.

#### Scenario: New Kit-owned proposal is routed before capture
- **WHEN** ownership classification identifies a new sanitized proposal as Governance Kit-owned
- **THEN** the workflow qualifies the canonical Kit checkout and dedicated intake route before naming or writing the active packet and creates no project-local active fallback

#### Scenario: Existing Kit-owned proposal is enhanced through its canonical intake
- **WHEN** an approved observation materially strengthens a canonical Governance Kit-owned proposal with exactly one matching open draft pull request
- **THEN** the workflow uses the existing dedicated branch and draft pull request for the enhancement checkpoint and update preview

#### Scenario: Merged Kit-owned packet receives a later enhancement
- **WHEN** an approved observation materially strengthens exactly one canonical active packet on the default branch and no matching open draft pull request exists
- **THEN** the workflow uses a new dedicated enhancement branch and prepares a new draft-pull-request preview without requiring the earlier intake pull request to remain open

#### Scenario: Kit-local discovery still uses dedicated intake
- **WHEN** a Governance Kit-owned proposal is discovered while working in the canonical Kit repository
- **THEN** the workflow uses a dedicated intake branch and draft pull request rather than committing the active packet to the local default branch

#### Scenario: Local capture continues to publication approval
- **WHEN** a Governance Kit packet has received its approved local checkpoint and its remote publication decision remains unresolved
- **THEN** the workflow immediately presents the exact remote preview and returns `Approval required` rather than `Complete`

#### Scenario: Kit proposal is previewed without submission authority
- **WHEN** a sanitized Kit-owned packet is ready for preview but exact authorization for the push-and-draft-pull-request sequence is absent, whether or not separately authorized local capture has completed
- **THEN** the workflow returns the destination, files, branch, commit, and draft-pull-request preview, performs at most the separately authorized local effects, reports `Approval required`, and stops without a GitHub write

#### Scenario: Exact draft-PR submission is authorized
- **WHEN** the owner authorizes the unchanged previewed ordered branch-push and draft-pull-request create-or-update sequence
- **THEN** the workflow performs only that ordered sequence, returns the draft-pull-request link, and does not merge or activate lifecycle scope

#### Scenario: Publication details change after approval
- **WHEN** the push target, branch, draft-pull-request create-or-update effect, title, body, or another disclosed remote detail changes after authorization
- **THEN** the workflow stops before the changed effect and requests exact authorization for a revised preview

#### Scenario: Direct write access is unavailable
- **WHEN** the canonical repository is known but direct branch write permission is unavailable
- **THEN** the workflow previews exact fork head and canonical base identities plus the maintainer-edit setting and uses them only when the fallback and each remote or permission effect is separately approved

#### Scenario: Intake candidates conflict
- **WHEN** packet, repository, base, head, branch, or pull-request evidence identifies more than one candidate or contains a conflict
- **THEN** the workflow stops with a sanitized manual handoff and performs no packet mutation or remote effect

#### Scenario: Canonical route cannot be qualified
- **WHEN** the canonical checkout, active packet identity, branch relationship, or authorized remote route is unavailable, ambiguous, or conflicting
- **THEN** the workflow returns a sanitized manual handoff and stops without creating or enhancing a competing active proposal

#### Scenario: Existing packet is misrouted
- **WHEN** a Governance Kit-owned packet already exists as an active proposal in the wrong repository
- **THEN** correction validates the canonical checkpoint, authorized push, and open draft pull request before a separately authorized history-preserving cleanup commit removes only the wrong active copy

#### Scenario: Misroute correction stops partway
- **WHEN** canonical remote authority, canonical remote effect, cleanup authority, or cleanup push is withheld or fails
- **THEN** the workflow preserves the last completed state and stops with the exact canonical and wrong-repository residual locations and effects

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

### Requirement: Improvement Capture can consume external advisory development
When the owner selects the External Advisory route, Improvement Capture SHALL
permit the external advisory agent to perform eligible read-only problem and
opportunity analysis, repository investigation, research, related proposal and
roadmap assessment, alternative comparison, recommendation development,
smallest-complete-solution challenge, candidate proposal development, and
proportional self-challenge. The skill SHALL link to the External Advisory
standard rather than repeat it.

#### Scenario: External agent develops a candidate proposal
- **WHEN** an applicable External Governed Work Packet contains the completed investigation, alternatives, recommendation, and candidate proposal for Improvement Capture
- **THEN** the presiding governed agent verifies current local and capture-specific gaps and develops the final fidelity and approval presentation without redoing the unaffected investigation

#### Scenario: Capture responsibility remains local
- **WHEN** the owner wants the externally developed proposal preserved but has not authorized the external Improvement Capture intake exception
- **THEN** Improvement Capture still performs its local privacy, fidelity, approval, write, validation, checkpoint, and external-effect gates

#### Scenario: External-first capture begins from a new opportunity
- **WHEN** the owner starts directly with an external advisory agent and no improvement artifact exists yet
- **THEN** the agent develops eligible advisory content against the recorded repository checkpoint and the presiding governed agent later performs normal capture routing, fidelity, and approval checks without repeating unaffected investigation, unless the owner separately authorizes the bounded external intake

#### Scenario: External advisor develops complete candidate substance
- **WHEN** an applicable external result develops the problem, evidence, alternatives, recommendation, value, boundaries, ownership, roadmap relationship, risks, and revisit conditions
- **THEN** Improvement Capture may use that complete candidate specification as prior work while withholding the complete final canonical packet until owner capture approval

#### Scenario: Approved candidate is faithfully realized
- **WHEN** the owner approves capture of applicable externally developed proposal substance
- **THEN** the presiding agent follows its approved local write route; a GitHub-only external Improvement Capture advisor prepares the settled substance without reopening unaffected analysis or making a GitHub effect before separate remote Direction, while retaining privacy, fidelity, validation, and checkpoint duties

#### Scenario: External capture has no owner Direction
- **WHEN** an external Improvement Capture advisor has a complete candidate packet but no exact owner capture confirmation
- **THEN** the advisor presents the reviewed capture preview and makes no packet, branch, commit, push, or draft-PR effect

#### Scenario: External new intake is approved in two steps
- **WHEN** the owner confirms the exact packet without repository mutation and separately approves the unchanged remote preview for a unique new packet
- **THEN** a GitHub-only advisor creates the disclosed dedicated branch and approved packet, makes the approved-path commit, publishes non-force, creates the draft PR, fully verifies the result, and returns an advisory-only receipt

#### Scenario: GitHub-only capture confirmation has no remote effect
- **WHEN** the owner confirms an external advisor's exact packet capture preview but has not given separate remote Direction
- **THEN** the advisor has no GitHub branch, packet, commit, ref, PR, or other repository-object effect and reports only the approved proposal and proposed checkpoint

#### Scenario: External enhancement has exactly one intake
- **WHEN** one canonical active packet and one matching open draft pull request identify an approved enhancement
- **THEN** the advisor uses that same intake branch and draft pull request under the existing procedure and verifies the updated result

#### Scenario: External intake becomes ambiguous or changes after approval
- **WHEN** the packet identity or draft-PR match is conflicting, the preview changes, or a push, PR, or verification result is uncertain
- **THEN** the advisor stops further effects, reports exact residual state, and obtains new Direction where required without creating a duplicate intake or blindly retrying

#### Scenario: External intake does not adopt its proposal
- **WHEN** an exactly approved external Improvement Capture draft PR is verified
- **THEN** its receipt remains advisory input and only a separately qualified governed workflow may adopt, implement, accept, merge, release, or deploy the proposal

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

### Requirement: Improvement intake reconciles terminal local residue conservatively
Improvement Capture or one bounded shared maintenance operation SHALL derive
current local state on demand and may remove an OSGK-created improvement
worktree and local branch only when terminal integration is proved. The
expected tip SHALL remain unchanged, every destructive predicate SHALL be
rechecked, and the worktree and branch SHALL be clean, unoccupied,
unambiguous, nondivergent, and carry no unique, dependency, or recovery value.

#### Scenario: Exact merged intake converges
- **WHEN** exact commit containment or an exact verified merged-pull-request record proves qualified integration and every local cleanup predicate still holds
- **THEN** its local worktree and branch may be removed safely and rerunning reconciliation reports no further effect

#### Scenario: Closed intake is not treated as merged
- **WHEN** an improvement pull request is closed without an exact verified merged state and qualified integration result
- **THEN** reconciliation retains its local state and does not infer integration from closure

#### Scenario: Active or unique intake is retained
- **WHEN** the draft pull request remains open or the closed-unmerged head contains unique work
- **THEN** reconciliation retains the worktree and branch with the reason

#### Scenario: Cleanup race cancels removal
- **WHEN** the branch tip or another qualifying fact changes after inspection
- **THEN** destructive cleanup is cancelled and the state is retained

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
Before creating a project-owned packet, Improvement Capture SHALL inspect
active proposal metadata and only likely related packet content. It SHALL
recommend conversationally enhancing an existing packet when the observation
is duplicate or complementary, and SHALL assess credible fit with the
applicable active roadmap objective.

#### Scenario: Related observation enhances an existing proposal
- **WHEN** a new observation duplicates or materially strengthens an active improvement proposal
- **THEN** the workflow discusses and recommends the enhancement to that packet rather than creating a competing proposal or reproducing complete proposed file content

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
Roadmap Develop SHALL inspect active packets relevant to its objective and
SHALL support explicit owner requests to compare a named or criterion-bounded
proposal set. It SHALL shortlist by objective fit, user value, evidence,
dependencies, risk, overlap, and minimum sufficiency before loading detailed
support for credible candidates.

#### Scenario: Owner requests a proposal portfolio review
- **WHEN** the owner asks Roadmap Develop to identify the best proposals for one selected objective or bounded selection criterion
- **THEN** Roadmap Develop compares the in-scope set proportionally, identifies duplicates and reinforcing ideas, and proposes dispositions before any protected roadmap write

### Requirement: Change Initiate reuses adopted packets and adoption links without copying detail
Change Initiate SHALL inspect explicitly linked or clearly relevant active
packets and linked adopted archived packets, consume their evidence and
support to avoid duplicate exploration, and revalidate current applicability.
Adoption SHALL NOT copy packet detail into the roadmap or change; those
artifacts SHALL link the archived packet as supporting evidence while owning
their normal strategy or plan meaning.

#### Scenario: Adopted proposal supplies planning context
- **WHEN** Change Initiate receives a roadmap-linked archived proposal with evidence, research, or architectural recommendations
- **THEN** initiation reuses the applicable support, revalidates current claims, and avoids duplicate exploration without treating advisory content as approved plan meaning

#### Scenario: Roadmap adopts a proposal
- **WHEN** Roadmap Develop adopts an improvement into one roadmap item
- **THEN** the same roadmap workflow archives the intact packet with its roadmap link while preserving evidence and optional support material for later planning

#### Scenario: Change directly adopts a proposal
- **WHEN** Change Initiate adopts an authorized standalone project improvement
- **THEN** the same planning workflow archives the intact packet with its change link and does not treat the packet itself as an approved plan

### Requirement: Unqualified Kit identity stops capture for every origin
The workflow SHALL stop when the repository-owned canonical Kit source identity is missing, stale, conflicting, or does not resolve exactly to the named repository. The canonical Kit destination rule SHALL apply equally when the observation originates in a consuming project or in the canonical Kit repository.

#### Scenario: Canonical route cannot be qualified
- **WHEN** the canonical checkout, active packet identity, branch relationship, or authorized remote route is unavailable, ambiguous, or conflicting
- **THEN** the workflow returns a sanitized manual handoff and stops without creating or enhancing a competing active proposal

#### Scenario: Kit-local discovery still uses dedicated intake
- **WHEN** a Governance Kit-owned proposal is discovered while working in the canonical Kit repository
- **THEN** the workflow uses a dedicated intake branch and draft pull request rather than committing the active packet to the local default branch

### Requirement: Kit intake requires agreeing packet and pull-request identity
The workflow SHALL inspect both the originating and canonical repositories for
the active packet identity and matching open draft pull requests. Packet path
and slug, canonical repository, pull-request base repository and branch, and
pull-request head repository and branch SHALL agree. Multiple packet
identities, multiple matching pull requests, or conflicting packet or
pull-request evidence SHALL stop for a sanitized manual handoff without
mutation.

#### Scenario: Intake candidates conflict
- **WHEN** packet, repository, base, head, branch, or pull-request evidence identifies more than one candidate or contains a conflict
- **THEN** the workflow stops with a sanitized manual handoff and performs no packet mutation or remote effect

### Requirement: Kit intake reuses its exact dedicated draft pull request
A new packet with no packet or pull-request match MAY receive a new intake. A
later approved enhancement SHALL require exactly one canonical active packet.
When exactly one matching open draft pull request exists, the enhancement
SHALL reuse its dedicated intake branch and pull request.

#### Scenario: Existing Kit-owned proposal is enhanced through its canonical intake
- **WHEN** an approved observation materially strengthens a canonical Governance Kit-owned proposal with exactly one matching open draft pull request
- **THEN** the workflow uses the existing dedicated branch and draft pull request for the enhancement checkpoint and update preview

#### Scenario: New Kit-owned proposal is routed before capture
- **WHEN** ownership classification identifies a new sanitized proposal as Governance Kit-owned
- **THEN** the workflow qualifies the canonical Kit checkout and dedicated intake route before naming or writing the active packet and creates no project-local active fallback

### Requirement: A merged Kit packet enhancement uses a new dedicated draft pull request
When the canonical active packet is present on the default branch and no
matching open draft pull request exists, the enhancement SHALL use a new
dedicated branch and draft pull request based on the current default branch.

#### Scenario: Merged Kit-owned packet receives a later enhancement
- **WHEN** an approved observation materially strengthens exactly one canonical active packet on the default branch and no matching open draft pull request exists
- **THEN** the workflow uses a new dedicated enhancement branch and prepares a new draft-pull-request preview without requiring the earlier intake pull request to remain open

### Requirement: Kit enhancements create new checkpoints and never queue on the default branch
Each approved enhancement SHALL create a new local `improvement:` checkpoint
rather than amend an earlier packet checkpoint. Neither a new packet nor an
enhancement SHALL use local default-branch history as an unpublished intake
queue.

#### Scenario: Kit-local discovery still uses dedicated intake
- **WHEN** a Governance Kit-owned proposal is discovered while working in the canonical Kit repository
- **THEN** the workflow uses a dedicated intake branch and draft pull request rather than committing the active packet to the local default branch

### Requirement: Kit intake previews exact remote effects separately from local authority
For each new packet or enhancement, the workflow SHALL prepare an exact
preview of repository, classified date-free packet paths, branch, commit, push
target, and draft-pull-request title, body, and create-or-update effect. Local
packet write and checkpoint authority SHALL remain distinct from remote
authorization.

#### Scenario: Kit proposal is previewed without submission authority
- **WHEN** a sanitized Kit-owned packet is ready for preview but exact authorization for the push-and-draft-pull-request sequence is absent, whether or not separately authorized local capture has completed
- **THEN** the workflow returns the destination, files, branch, commit, and draft-pull-request preview, performs at most the separately authorized local effects, reports `Approval required`, and stops without a GitHub write

### Requirement: A local Kit packet checkpoint continues directly to publication approval
A successful local packet checkpoint for a Governance Kit packet SHALL be an
intermediate capture state: the workflow SHALL proceed directly to the exact
remote preview and SHALL NOT report the capture workflow as complete while the
publication decision remains unresolved.

#### Scenario: Local capture continues to publication approval
- **WHEN** a Governance Kit packet has received its approved local checkpoint and its remote publication decision remains unresolved
- **THEN** the workflow immediately presents the exact remote preview and returns `Approval required` rather than `Complete`

### Requirement: One exact authorization covers the previewed push and draft-PR sequence
The workflow SHALL treat one separate exact owner authorization as sufficient
for the unchanged, already-previewed ordered sequence of branch push followed
by draft-pull-request creation or update. If that authorization is absent, the
workflow SHALL return `Approval required` with the exact preview. Changed
remote details, fork maintainer edits, merge, and lifecycle effects SHALL
retain their own applicable qualification and approval.

#### Scenario: Exact draft-PR submission is authorized
- **WHEN** the owner authorizes the unchanged previewed ordered branch-push and draft-pull-request create-or-update sequence
- **THEN** the workflow performs only that ordered sequence, returns the draft-pull-request link, and does not merge or activate lifecycle scope

#### Scenario: Publication details change after approval
- **WHEN** the push target, branch, draft-pull-request create-or-update effect, title, body, or another disclosed remote detail changes after authorization
- **THEN** the workflow stops before the changed effect and requests exact authorization for a revised preview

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

### Requirement: Kit intake never uses Issues or direct default-branch effects
The route SHALL NOT use GitHub Issues, push directly to the default branch,
merge the pull request, activate roadmap or change scope, or assume
credentials, integration availability, source identity, or write access.

#### Scenario: Exact draft-PR submission is authorized
- **WHEN** the owner authorizes the unchanged previewed ordered branch-push and draft-pull-request create-or-update sequence
- **THEN** the workflow performs only that ordered sequence, returns the draft-pull-request link, and does not merge or activate lifecycle scope

### Requirement: Fork intake previews fork identities and gates maintainer edits separately
When direct repository write access is unavailable, an authorized fork branch
and draft pull request MAY provide the same intake route. Its preview SHALL
name the fork owner and head repository and branch, the canonical base
repository and branch, and whether maintainer edits are enabled. Enabling
maintainer edits SHALL be a separate explicit authorization because it can
expand who may modify the fork branch and its workflows.

#### Scenario: Direct write access is unavailable
- **WHEN** the canonical repository is known but direct branch write permission is unavailable
- **THEN** the workflow previews exact fork head and canonical base identities plus the maintainer-edit setting and uses them only when the fallback and each remote or permission effect is separately approved

### Requirement: Unqualified Kit routes return a sanitized manual handoff
When the canonical checkout, packet identity, branch relationship, duplicate
state, or authorized remote route is unavailable, ambiguous, or conflicting,
the workflow SHALL return a sanitized manual handoff and stop without creating
or enhancing a competing active packet in the originating project.

#### Scenario: Canonical route cannot be qualified
- **WHEN** the canonical checkout, active packet identity, branch relationship, or authorized remote route is unavailable, ambiguous, or conflicting
- **THEN** the workflow returns a sanitized manual handoff and stops without creating or enhancing a competing active proposal

### Requirement: Misrouted Kit packets are corrected canonical-first with separate cleanup authority
When a Kit-owned packet is already active in the wrong repository, correction
SHALL first establish the canonical copy through a validated canonical local
checkpoint and, under separate remote authorization, a successful branch push
and open draft pull request. Only then may separate exact cleanup authority
create a history-preserving commit removing the wrong active packet path; any
cleanup push SHALL receive another exact preview and authorization.

#### Scenario: Existing packet is misrouted
- **WHEN** a Governance Kit-owned packet already exists as an active proposal in the wrong repository
- **THEN** correction validates the canonical checkpoint, authorized push, and open draft pull request before a separately authorized history-preserving cleanup commit removes only the wrong active copy

### Requirement: Interrupted misroute correction preserves completed state
Withheld or failed canonical push, draft-pull-request, cleanup, or
cleanup-push authority or effect SHALL leave the completed earlier state
intact and stop with the exact residual locations and effects.

#### Scenario: Misroute correction stops partway
- **WHEN** canonical remote authority, canonical remote effect, cleanup authority, or cleanup push is withheld or fails
- **THEN** the workflow preserves the last completed state and stops with the exact canonical and wrong-repository residual locations and effects

### Requirement: Improvement packets grant no lifecycle authority
Capture, local preservation, archival, transfer, and draft-PR submission SHALL
grant no roadmap, change, implementation, acceptance, merge, release,
publication, or deployment authority. Each later lifecycle action requires its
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
workflow SHALL stop remote draft-PR routing and every other later effect,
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

### Requirement: Improvement Capture retains final local duties without repeating external work
By default, Improvement Capture SHALL retain current repository qualification,
privacy and fidelity checks, final same-context responsibility for the exact
proposed capture, owner capture approval, repository writes, validation,
checkpointing, and any separately approved draft-pull-request effect.
Retaining those duties SHALL NOT require the presiding governed agent to
repeat applicable external investigation or proposal development.

#### Scenario: Capture responsibility remains local
- **WHEN** the owner wants the externally developed proposal preserved but has not authorized the external Improvement Capture intake exception
- **THEN** Improvement Capture still performs its local privacy, fidelity, approval, write, validation, checkpoint, and external-effect gates

#### Scenario: External agent develops a candidate proposal
- **WHEN** an applicable External Governed Work Packet contains the completed investigation, alternatives, recommendation, and candidate proposal for Improvement Capture
- **THEN** the presiding governed agent verifies current local and capture-specific gaps and develops the final fidelity and approval presentation without redoing the unaffected investigation

### Requirement: External Improvement Capture advisors may perform intake only after two exact approvals
As a bounded exception, an external Improvement Capture advisor MAY perform the capture and intake steps retained by Improvement Capture directly only after exact owner confirmation of the reviewed packet and a separate exact Direction for the unchanged remote preview. The separate remote Direction SHALL authorize only the disclosed GitHub branch, packet, approved-path commit, publication, and draft-PR sequence, including its preparatory Git objects.

#### Scenario: External new intake is approved in two steps
- **WHEN** the owner confirms the exact packet without repository mutation and separately approves the unchanged remote preview for a unique new packet
- **THEN** a GitHub-only advisor creates the disclosed dedicated branch and approved packet, makes the approved-path commit, publishes non-force, creates the draft PR, fully verifies the result, and returns an advisory-only receipt

#### Scenario: External capture has no owner Direction
- **WHEN** an external Improvement Capture advisor has a complete candidate packet but no exact owner capture confirmation
- **THEN** the advisor presents the reviewed capture preview and makes no packet, branch, commit, push, or draft-PR effect

### Requirement: GitHub-only capture confirmation makes no repository effect
For a GitHub-only advisor, capture confirmation SHALL make no GitHub
repository effect: the pre-write preview MAY display the complete proposed
packet contents to the owner but SHALL NOT write the canonical packet, and
SHALL identify a proposed checkpoint rather than claim an existing local
checkpoint.

#### Scenario: GitHub-only capture confirmation has no remote effect
- **WHEN** the owner confirms an external advisor's exact packet capture preview but has not given separate remote Direction
- **THEN** the advisor has no GitHub branch, packet, commit, ref, PR, or other repository-object effect and reports only the approved proposal and proposed checkpoint

### Requirement: External intake uses the existing intake identity and result
The advisor SHALL use the existing improvement-proposal intake identity and
result, not a parallel publication route: verified canonical repository and
default base, unique slug and exact packet identity, new or unambiguous
exact-one enhancement, dedicated `improvement/<slug>` branch, one
approved-path `improvement:` commit, non-force publication, one
draft-pull-request create or update, and full remote read-back.

#### Scenario: External new intake is approved in two steps
- **WHEN** the owner confirms the exact packet without repository mutation and separately approves the unchanged remote preview for a unique new packet
- **THEN** a GitHub-only advisor creates the disclosed dedicated branch and approved packet, makes the approved-path commit, publishes non-force, creates the draft PR, fully verifies the result, and returns an advisory-only receipt

#### Scenario: External enhancement has exactly one intake
- **WHEN** one canonical active packet and one matching open draft pull request identify an approved enhancement
- **THEN** the advisor uses that same intake branch and draft pull request under the existing procedure and verifies the updated result

### Requirement: External advisors verify GitHub route capability before effect
Before effect, the advisor SHALL verify that its available GitHub route can
create the Git tree and commit from the verified default base or exact
matching intake head, safely create or advance only the dedicated ref by
non-force fast-forward, and create or update the draft PR. Missing capability,
stale head, or unsafe concurrent ownership SHALL stop without overwrite.
Partial remote Git-object, ref, or PR effects SHALL be reported exactly
without blind retry.

#### Scenario: External intake becomes ambiguous or changes after approval
- **WHEN** the packet identity or draft-PR match is conflicting, the preview changes, or a push, PR, or verification result is uncertain
- **THEN** the advisor stops further effects, reports exact residual state, and obtains new Direction where required without creating a duplicate intake or blindly retrying

### Requirement: Capture confirmation authorizes no remote effect and failures stop without retry
Capture confirmation SHALL NOT authorize any remote effect. Changed preview, duplicate or ambiguous identity, withheld authority, failed effect, or incomplete verification SHALL stop under the separately authorized remote Improvement Capture intake procedure with exact residual state and no blind retry.

#### Scenario: External capture has no owner Direction
- **WHEN** an external Improvement Capture advisor has a complete candidate packet but no exact owner capture confirmation
- **THEN** the advisor presents the reviewed capture preview and makes no packet, branch, commit, push, or draft-PR effect

#### Scenario: External intake becomes ambiguous or changes after approval
- **WHEN** the packet identity or draft-PR match is conflicting, the preview changes, or a push, PR, or verification result is uncertain
- **THEN** the advisor stops further effects, reports exact residual state, and obtains new Direction where required without creating a duplicate intake or blindly retrying

### Requirement: External receipts stay advisory and other external advisors stay read-only
The external receipt SHALL remain advisory only and SHALL grant no
default-branch write, merge, roadmap or change adoption, implementation,
acceptance, release, deployment, cleanup, or generic external write authority.
Roadmap Develop, Change Initiate, Plan Review, and Change Review external
advisors SHALL remain read-only.

#### Scenario: External intake does not adopt its proposal
- **WHEN** an exactly approved external Improvement Capture draft PR is verified
- **THEN** its receipt remains advisory input and only a separately qualified governed workflow may adopt, implement, accept, merge, release, or deploy the proposal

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

### Requirement: Approved candidates are realized locally while GitHub-only effects wait for Direction
After approval, the presiding agent SHALL faithfully realize applicable
settled substance under its local route. A GitHub-only external Improvement
Capture advisor MAY prepare the approved content privately but SHALL defer
every GitHub packet, branch, commit, ref, and PR effect until separate remote
Direction, while retaining privacy, fidelity, and host-gap checks.

#### Scenario: Approved candidate is faithfully realized
- **WHEN** the owner approves capture of applicable externally developed proposal substance
- **THEN** the presiding agent follows its approved local write route; a GitHub-only external Improvement Capture advisor prepares the settled substance without reopening unaffected analysis or making a GitHub effect before separate remote Direction, while retaining privacy, fidelity, validation, and checkpoint duties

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

### Requirement: Intake terminal integration is proved by containment or a verified merge
Terminal integration of an improvement intake SHALL be proved either by
containment of the exact intake head in qualified integration or by an exact
verified merged-pull-request record whose repository, head ref, recorded head
SHA, qualified base, and merged state agree with the expected intake and whose
integration result is present in qualified base history.

#### Scenario: Exact merged intake converges
- **WHEN** exact commit containment or an exact verified merged-pull-request record proves qualified integration and every local cleanup predicate still holds
- **THEN** its local worktree and branch may be removed safely and rerunning reconciliation reports no further effect

#### Scenario: Closed intake is not treated as merged
- **WHEN** an improvement pull request is closed without an exact verified merged state and qualified integration result
- **THEN** reconciliation retains its local state and does not infer integration from closure

### Requirement: Uncertain intake state is retained and local hygiene grants no remote authority
Open draft pull requests, closed-unmerged unique work, and any unsafe or
uncertain state SHALL be retained. The standing intake local-hygiene authority
SHALL NOT authorize remote deletion, and reconciliation failure SHALL NOT
block unrelated intake or development.

#### Scenario: Active or unique intake is retained
- **WHEN** the draft pull request remains open or the closed-unmerged head contains unique work
- **THEN** reconciliation retains the worktree and branch with the reason

#### Scenario: Cleanup race cancels removal
- **WHEN** the branch tip or another qualifying fact changes after inspection
- **THEN** destructive cleanup is cancelled and the state is retained

#### Scenario: Closed intake is not treated as merged
- **WHEN** an improvement pull request is closed without an exact verified merged state and qualified integration result
- **THEN** reconciliation retains its local state and does not infer integration from closure

### Requirement: Improvement duplication clearance leaves offline continuation and safeguards intact
Existing qualified target work SHALL remain offline with no routine scan; duplication clearance SHALL grant no capture, strategy, write, publication or lifecycle authority. Existing local collision, privacy and owner-approval safeguards SHALL remain applicable.

#### Scenario: Existing identity continues
- **WHEN** Improvement Capture continues a qualified existing identity without creating a new canonical target
- **THEN** no creation scan is required and existing permission/source checks remain independent

