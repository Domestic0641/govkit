## MODIFIED Requirements

### Requirement: Improvement capture performs proportional context-integrated review

Before local capture confirmation, Improvement Capture SHALL review the
developed advisory result in the presiding context by applying the same shared
material review assessment used by Roadmap, Plan, and Change Review. The shared
review standard SHALL remain the single owner of that assessment, and the
minimum-sufficiency standard SHALL remain the owner of simpler-complete-
alternative comparison. Improvement Capture SHALL reference and consume those
rules rather than duplicate them.

Before asking for exact capture approval, Improvement Capture SHALL apply the
minimum-sufficiency comparison to the proposed improvement outcome and
recommendation and SHALL show a brief reviewable result. The result SHALL name
the credible smallest-complete baseline, material differences, work
removed or routed, and concrete reasons for retained complexity. It MAY omit
categories with no material result. A bare assertion that the procedure ran or
that the proposal is minimal SHALL NOT satisfy this requirement. When review,
feedback, or evidence materially expands the proposed outcome, recommendation,
proof, risk, operational burden, maintenance, or intended packet effects,
Improvement Capture SHALL reapply and show the affected comparison before
asking for approval.

The shared assessment SHALL compare expected value and risk reduction with
introduced risk, implementation effort, routine operational overhead,
maintenance burden, reversibility, and the simplest credible complete
alternative when one exists.

Improvement Capture SHALL apply the shared assessment at proportional depth. A
narrow, directly supported result SHALL receive concise verification. A
consequential, uncertain, option-rich, or potentially disproportionate result
SHALL receive a fuller challenge of the material proposal surface.

In addition to the shared assessment, every review SHALL inspect the
Improvement Capture-specific privacy and sanitization, ownership, related
active proposals, roadmap fit, boundaries, unresolved points, and intended
packet and supporting material. The workflow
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

#### Scenario: Capture preview exposes the minimum-sufficiency result
- **WHEN** Improvement Capture is ready to request exact capture approval
- **THEN** its preview states the credible baseline, material differences, removed or routed work, and reasons for retained complexity instead of reporting only a minimality conclusion

#### Scenario: Proposed improvement expands materially
- **WHEN** review, feedback, or evidence materially expands the proposed outcome, recommendation, proof, risk, operational burden, maintenance, or intended packet effects
- **THEN** Improvement Capture reapplies and emits the affected comparison before requesting exact capture approval
