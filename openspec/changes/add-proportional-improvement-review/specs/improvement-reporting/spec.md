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
confirmation rule rather than reproducing complete proposed file content.
Before presenting that confirmation, it SHALL complete the proportional
context-integrated review defined by this capability and reconcile every
material finding or stop for the unresolved owner decision. Its application of
the confirmation rule SHALL label the proposal advisory, distinguish evidence,
assumptions, recommendations, and unresolved points, state non-promotion
boundaries, and disclose the exact owner, packet path, intended files,
create-or-enhance result, and local effects. It SHALL then stop for explicit
owner approval to capture the reviewed result. After approval it SHALL author
only the agreed packet from the settled conversation, verify that the written
packet matches the reviewed and approved result, and report the written paths
and result. If that fidelity check finds a material mismatch, the workflow
SHALL stop every later or external effect, report the exact residual local
state, and perform another material write only to reconcile safely to the
already approved packet when existing authority covers it or after a new exact
owner decision. This confirmation and review SHALL NOT establish protected planning
meaning or grant roadmap, change, or implementation authority. An unresolved
proposal SHALL state the minimum safe investigation and SHALL NOT be written
merely to force a destination.

#### Scenario: Project opportunity is captured
- **WHEN** evidence supports a project-owned usability or capability opportunity, proportional context-integrated review has no unresolved material finding, the workflow has discussed its reviewed intended content and disclosed the exact packet effects, and the owner approves capture
- **THEN** the workflow authors one dated project-owned proposal from the settled reviewed conversation, verifies and reports the written paths and result, and creates no roadmap, change, or external effect

#### Scenario: Owner has not approved capture
- **WHEN** the workflow has reviewed and discussed the intended proposal content but the owner has not explicitly approved the disclosed local capture effects
- **THEN** it stops without writing the packet and without requiring a complete Markdown or file-content preview

#### Scenario: Small defect receives a concise recommendation
- **WHEN** a well-supported defect has a narrow likely remedy and little material uncertainty
- **THEN** the workflow produces and concisely reviews a diagnosis and recommendation without forcing a separate evidence file or extensive exploration

#### Scenario: Complex opportunity benefits from exploration
- **WHEN** an improvement has consequential uncertainty, several credible approaches, or useful architecture and phasing questions
- **THEN** the workflow may compose read-only Explore and preserve the resulting reasoning in the proposal or optional open-ended support brief without creating lifecycle scope or treating Explore as an isolated reviewer

#### Scenario: Research needs durable support
- **WHEN** detailed evidence, research, brainstorming, architecture, phasing, alternatives, external recommendations, or reconsideration conditions would overload the main proposal
- **THEN** the packet preserves them in an optional evidence file, open-ended support brief, or sanitized references linked from the proposal

#### Scenario: Ownership remains unresolved
- **WHEN** available evidence supports neither project nor Governance Kit ownership
- **THEN** the workflow returns the minimum safe investigation and stops without writing a packet or inventing another ownership class

## ADDED Requirements

### Requirement: Improvement capture performs proportional context-integrated review

Before local capture confirmation, Improvement Capture SHALL review the
developed advisory result in the presiding context by applying the same shared
material review assessment used by Roadmap, Plan, and Change Review. The shared
review standard SHALL remain the single owner of that assessment, and the
minimum-sufficiency standard SHALL remain the owner of simpler-complete-
alternative comparison. Improvement Capture SHALL reference and consume those
rules rather than duplicate them.

The shared assessment SHALL compare expected value and risk reduction with
introduced risk, implementation effort, routine operational overhead,
maintenance burden, reversibility, and the simplest credible complete
alternative when one exists. It SHALL make the resulting risk/reward judgment
explicit at depth proportional to its materiality. It SHALL NOT treat greater
automation, broader recovery, more files, or more controls as inherently more
complete when a simpler safe stop or bounded result reaches the required next
usable state.

Improvement Capture SHALL calibrate depth from the proposal's consequence,
uncertainty, evidence strength, privacy and transfer risk, reversibility,
dependencies, credible alternatives, and that risk/reward judgment. A narrow,
directly supported result SHALL receive concise verification. A consequential,
uncertain, option-rich, or potentially disproportionate result SHALL receive a
fuller challenge of the material proposal surface.

Every review SHALL inspect the applicable evidence and assumptions,
recommendation and likely value, credible alternatives, costs and risk/reward,
privacy and sanitization, ownership, related active proposals, roadmap fit,
boundaries, unresolved points, and intended packet and supporting material. The workflow
SHALL incorporate supported corrections that remain within the proposal being
developed. It SHALL stop for the owner when a material finding exposes more
than one consequential option, changes the intended result or effects, or
cannot be resolved from available authority and evidence. It SHALL not expand
the proposal merely to pursue a nonblocking opportunity.

Improvement Capture review SHALL always remain context-integrated. It SHALL
NOT dispatch an isolated reviewer or subagent, ask another context to review
the proposal, describe the result as independent, or make isolation depend on
proposal size, novelty, or rigor. Read-only Explore MAY deepen investigation
within the workflow but SHALL NOT become a review dispatch or create lifecycle
scope. Review SHALL create no separate review phase, review artifact, or
authority; material reasoning useful to the proposal SHALL be preserved in
the ordinary packet content after approval.

A post-write fidelity mismatch SHALL NOT authorize a broader repair. The
workflow SHALL stop remote draft-PR routing and every other later effect,
identify the divergent paths, files, content, boundaries, or effects, and
report the exact residual local state. It MAY reconcile the packet only to the
reviewed and approved result when the existing approval still covers that
exact safe write. Any materially different result, path, file set, or effect
SHALL require a new exact owner decision before another material write.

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
