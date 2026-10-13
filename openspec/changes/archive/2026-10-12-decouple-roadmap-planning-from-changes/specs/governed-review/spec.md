## MODIFIED Requirements

### Requirement: Roadmap, Plan, and Change Review use symmetric two-stage finding handling

Roadmap Develop review mode, Plan Review, and Change Review SHALL each use two
explicit stages after Preflight. **Stage 1 — inspect and challenge** SHALL
inspect the scoped target and primary evidence; verify the claimed mutation or
result actually occurred; inspect completeness, correctness, omissions,
inaccuracies, unintended effects, unfinished work, unnecessary complexity,
redundancy, clarity, maintainability, compliance with project and kit
instructions, standards, and documentation, fidelity to underlying human
intent without over-literal or over-broad substitution, and governance
integrity including authority, scope, evidence, checkpoint, dependency, route,
and acceptance gaps; challenge assumptions, alternatives, risks, and affected
claims; and return only material findings and
limitations with a stable label, source, claim, evidence, confidence or
limitation, smallest remedy, and affected surface. Plan Review SHALL obtain
agent findings through its proportional review process. Change Review SHALL
explicitly compose upstream `openspec-verify-change`. Only an isolated Stage 1
SHALL run outside the presiding context.

Preflight SHALL preserve eligible human Feedback and qualified Direction and
send it directly to **Stage 2 — assess, decide, and route**. Stage 2 SHALL
preserve source and SHALL NOT collapse Feedback into Direction. For every human
or Stage 1 item it SHALL state the concern or alternative; verify the claim;
identify what the response would change and every requirement, behavior,
dependency, proof, or risk affected directly; recover relevant approved
decisions, evidence, rationale, assumptions, constraints, and rejected paths;
inspect current delivery evidence when relevant; classify `no change`, `local
correction`, `plan correction`, `strategic correction`, or `separate outcome`;
record `accept`, `reject`, `defer`, or `pending owner decision`; form one
governing response; determine available authority and any owner decision; and
produce the exact affected-surface set and lifecycle route.

For every accepted response that could change complete-plan or roadmap
meaning, Stage 2 SHALL also classify roadmap impact as `no roadmap change`,
`current-item roadmap update`, or `strategic roadmap change` and include that
result, its evidence, authority, exact roadmap paths, and route in the
governing recommendation.

`no change` SHALL record the reason and perform no mutation. `local
correction` SHALL route the exact same-owner mutation. `plan correction` SHALL
route Change Update and Plan Review. `strategic correction` SHALL route
Roadmap Develop. `separate outcome` SHALL route a distinct change or roadmap
item rather than expanding the reviewed target.

`no roadmap change` SHALL require no canonical roadmap edit. Any `current-item roadmap update` or `strategic roadmap change` SHALL use separately qualified Roadmap Develop, not a bundled change-lineage write. Only an actual material protected-plan/delivery correction SHALL require Change Update, Plan Review, authorized Change Execute and Change Review. Strategy-only revision SHALL not require those change corrections or automatically reclassify an initiated change; genuine authority and delivery stops remain.

Change Boundaries SHALL own only whether a proposed correction remains within
the current change, requires roadmap work, or has become a separate outcome.
Review Preflight SHALL own review-scope classification and Stage 1 selection.
Operations SHALL contain the detailed Git checkpoint procedure.

Stage 1 SHALL inspect existing evidence and identify gaps. Stage 2 SHALL decide
each gap's consequence, owner, invalidation, and route. Whole-plan review SHALL
assess every planned Automated Evidence and Human Acceptance label; bounded
review SHALL assess only affected labels. Plan Review SHALL explain later proof
and owner obligations without marking either passed. Change Review SHALL verify
actual results and present remaining Human Acceptance only after stable Stage
2.

Impact assessment and recommendation SHALL inform authority qualification but
SHALL NOT themselves grant authority. Stage 2 SHALL route a stable result,
bounded correction, exact owner decision, missing authority, or lifecycle
requalification only after this method is complete.

For a material accepted correction, Stage 2 SHALL trace changed protected meaning through the smallest materially affected authoritative owner set, including accepted scenarios, roadmap constraints, canonical documentation, evidence and acceptance claims, and prior conclusions. Unresolved authoritative contradiction SHALL prevent stable return.

#### Scenario: Human and agent findings concern the same defect
- **WHEN** Stage 2 receives human Feedback and a Stage 1 finding about the same surface
- **THEN** the wrapper preserves both sources and may record one evidence-backed disposition without treating either source as mutation authority

#### Scenario: Verify Change reports an implementation defect
- **WHEN** Change Review Stage 1 receives an upstream verification finding
- **THEN** it preserves that agent source and Stage 2 dispositions it with any human or review-workflow input

#### Scenario: Qualified human Direction is supplied
- **WHEN** Stage 2 receives Direction that exactly authorizes one correction
- **THEN** Stage 2 still verifies scope, protected meaning, consequences, and safety before routing mutation

#### Scenario: Finding is rejected after impact assessment
- **WHEN** verified evidence shows a received finding is incorrect, already satisfied, or would harm protected meaning
- **THEN** Stage 2 records `reject`, the evidence and recommendation, and no mutation

#### Scenario: Finding requires a material plan change
- **WHEN** impact assessment shows that the proposed correction changes a settled consequential plan element
- **THEN** Stage 2 records the complete affected-surface set and routes Change Update only after the exact authority is qualified

#### Scenario: Review has no material item
- **WHEN** Stage 1 returns no material finding and no supplied human item requires disposition or correction
- **THEN** the review owner skips the Stage 2 item loop, records any supplied nonblocking input, completes scoped validation and applicable evidence or acceptance-readiness checks, and returns the stable result

#### Scenario: Named finding is fixed but an affected owner conflicts
- **WHEN** the direct finding is fixed while another live authoritative owner retains the superseded rule
- **THEN** Stage 2 keeps the result unstable and routes the complete affected correction
