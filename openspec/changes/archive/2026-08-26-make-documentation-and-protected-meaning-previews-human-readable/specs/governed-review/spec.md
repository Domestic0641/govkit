## MODIFIED Requirements

### Requirement: Protected planning meaning requires one canonical pre-write confirmation

The planning standard SHALL own one canonical confirmation contract used by
the workflows that establish or change protected roadmap or plan meaning.
The contract SHALL define required decision content and confirmation
semantics, but SHALL NOT prescribe fixed headings, field order, artifact-
template correspondence, one presentation structure, or one standard length.

The workflow that owns the user's decision SHALL present the proposed meaning
as a natural, conversational explanation adapted to the user's inferred
intent, familiarity, expectations, and the decision's complexity, novelty,
uncertainty, risk, and consequence. It SHALL use the clearest suitable
structure for the case, including prose, sections, lists, comparisons, or a
combination. The explanation SHALL contain enough applicable detail for the
owner to understand and confidently confirm or correct:

- the practical recommendation, intended outcome, and why it is proposed;
- direct evidence, assumptions, recommendations, unresolved points, credible
  alternatives, and limitations when they materially affect the decision;
- the protected meaning that changes and the meaning, boundaries, and
  non-goals that remain unchanged;
- the governing roadmap objective and item or legitimate standalone owner
  objective;
- affected artifacts and direct dependency, risk, documentation, evidence,
  acceptance, roadmap, and other material consequences; and
- the exact owner decision, planning effects, mutation surfaces, excluded
  authority, and proposed lifecycle sequence.

The explanation SHALL end with a brief, consistently ordered metadata footer
that identifies scope, authority, intended mutation surfaces, excluded
authority, and sequence. Before approval the sequence SHALL be labeled
`Requested sequence`; `Authorized sequence` SHALL be used only when exact
earlier Direction already supplies that authority or in the preserved
post-confirmation record. The footer SHALL supplement rather than replace the
decision explanation. Material paths, consequences, uncertainty, or exclusions
SHALL remain in the conversational explanation when moving them to the footer
would make the decision harder to understand. A complete impact inventory
without the governing recommendation and requested owner decision SHALL NOT be
sufficient.

Before the first roadmap/support write, change scaffold or planning-artifact
write, or complete-plan correction, the workflow SHALL stop for owner
confirmation or revision unless an earlier exact Direction already confirms
the complete applicable meaning and sequence. Approval authorizes only the
stated planning writes and SHALL NOT authorize implementation, external
effects, acceptance, or a later unnamed phase. The workflow SHALL preserve the
exact explanation, confirmation source, and authorized sequence in its existing
lifecycle-appropriate record and frozen scope packet; it SHALL NOT create a
separate confirmation artifact. Roadmap Develop, Change Initiate, and Change
Update SHALL each consume and link to this canonical planning-standard rule
while stating only its phase-specific timing and consequence.

When Feedback, a broad correction request, or an agent interpretation could
change protected meaning, the presiding Review Stage 2 SHALL prepare and
present the adaptive explanation before routing Change Update. It SHALL
preview each intended correction concretely, including what changes, which
surfaces and consequences it affects, what protected meaning remains stable,
and the exact owner decision and route. The governing explanation SHALL precede
and remain distinct from its supporting impact detail, authorization summary,
state declaration, and footer. Change Update SHALL normally consume that exact
authorized correction and inherited confirmation without briefing the owner
again. An incomplete review-origin correction packet SHALL fail Update
admission and return to its presiding Review Stage 2 or Governance
requalification without an Update-owned briefing. Update SHALL present the
adaptive explanation only when an exact direct Governance route designates
Update as the confirmation presenter. Feedback or general direction such as
“address these comments” SHALL NOT by itself approve the interpreted result.

The canonical governance state declaration and final lifecycle footer SHALL
remain separate frame-reporting controls. Their fixed operational structure
SHALL NOT dictate the structure of the protected-meaning explanation, and their
presence SHALL NOT justify omitting material confirmation content. Lifecycle
consumers SHALL state only local timing, emphasis, and return route and SHALL
link to this complete shared method.

#### Scenario: Simple initiation is explained concisely
- **WHEN** a directly supported, low-complexity change has few material consequences and no credible unresolved alternative
- **THEN** Change Initiate presents a short natural explanation containing every applicable decision detail and the brief authorization footer without padding it to a fixed template

#### Scenario: Complex initiation receives sufficient detail
- **WHEN** a proposed change contains consequential design choices, uncertainty, dependencies, or several credible alternatives
- **THEN** Change Initiate explains those matters at the depth needed for informed agreement without being constrained to fixed headings, order, or length

#### Scenario: Change initiation would establish protected meaning
- **WHEN** Change Initiate has completed read-only outcome and roadmap qualification but has not run mutation admission, created a change scaffold, or written a planning artifact
- **THEN** it presents the adaptive change-framing explanation and requested-sequence footer and stops for owner confirmation unless exact prior Direction already covers the complete meaning and sequence; after confirmation it runs the required admission immediately before its admitted mutation

#### Scenario: Roadmap authoring emphasizes strategy
- **WHEN** Roadmap Develop is ready to establish or revise protected strategy
- **THEN** its adaptive explanation makes the objective, sequencing rationale, dependencies, boundaries, and next usable states understandable before the first protected write

#### Scenario: Roadmap authoring would establish protected strategy
- **WHEN** Roadmap Develop is ready to write new or corrected protected roadmap meaning
- **THEN** it presents the same adaptive canonical explanation at the strategy boundary before the first roadmap or support-surface write

#### Scenario: Review proposes a protected-meaning correction
- **WHEN** Review Stage 2 determines that a finding warrants a correction that changes protected meaning
- **THEN** review presents the practical recommendation, concrete before-and-after meaning, affected and preserved surfaces, material consequences and uncertainty, exact owner decision, and correction-and-review route before requesting confirmation or routing any mutation lacking exact prior authority

#### Scenario: Complete impact inventory lacks a governing explanation
- **WHEN** a preview lists every affected requirement and file but does not explain the practical recommendation or owner decision
- **THEN** the inventory is supporting detail and cannot by itself satisfy the confirmation requirement

#### Scenario: Owner corrects the preview
- **WHEN** the owner says that a preview misstates the desired outcome, changed meaning, stable boundary, consequence, or route
- **THEN** the workflow revises the explanation and seeks confirmation of the corrected meaning before any protected write

#### Scenario: Update inherits complete correction authority
- **WHEN** Change Update receives an exact correction packet containing the complete confirmed meaning and Update-to-Plan-Review sequence
- **THEN** Update performs its admission checks and correction without presenting a redundant confirmation

#### Scenario: Update detects incomplete inherited authority
- **WHEN** Change Update's admission check finds that the inherited packet does not cover the complete meaning or Update/Review sequence
- **THEN** Update stops without mutation or briefing and returns the defect to the presiding Review Stage 2 or Governance requalification

#### Scenario: Direct Governance route designates Update as presenter
- **WHEN** an exact qualified Governance route requires owner confirmation and explicitly assigns its presentation to Change Update
- **THEN** Update presents the adaptive explanation and stops for confirmation before mutation

#### Scenario: Broad feedback has consequential interpretations
- **WHEN** addressing owner feedback requires the agent to choose new protected behavior, ownership, authority, architecture, or lifecycle meaning
- **THEN** the presiding review presents the adaptive decision explanation and stops before Change Update until the owner approves or revises it

#### Scenario: Owner approves an exact correction sequence
- **WHEN** the owner confirms the proposed protected meaning and explicitly authorizes named later workflow steps
- **THEN** the workflow records and reuses only that exact meaning and sequence without requesting redundant approval while no new material choice appears

#### Scenario: Administrative controls remain distinct
- **WHEN** a protected-meaning confirmation is followed by a canonical state declaration or later final footer
- **THEN** each control retains its own purpose and the confirmation remains a natural decision explanation rather than adopting the administrative control's rigid structure

#### Scenario: Pre-approval sequence is not represented as authorized
- **WHEN** the workflow presents a confirmation because the proposed lifecycle sequence has not yet received exact approval
- **THEN** the metadata footer labels it `Requested sequence` and does not imply authority that the confirmation is seeking
