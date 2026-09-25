## MODIFIED Requirements

### Requirement: Findings and owner-controlled correction routing

Change Review SHALL preserve material human input, Verify output, and review-
workflow findings with distinct sources, record governing dispositions in
`findings.md`, and record proof in `evidence.md`. Feedback and findings SHALL
remain advisory; qualified Direction and presiding-workflow authority SHALL be
assessed separately. Eligible human input SHALL enter Stage 2 directly; Verify
output and review-workflow discoveries SHALL enter as Stage 1 findings.

For each warranted correction, Change Review SHALL classify protected-plan
effect, consequence, authority, and lifecycle route:

- implementation-only correction within stable plan and existing authority
  SHALL route to Change Execute and return automatically to Change Review;
- planning-artifact correction SHALL route through Change Update, automatic
  proportional Plan Review, and then Change Execute only after a stable plan
  and applicable execution authority, after which the corrected delivery SHALL
  return to this originating Change Review;
- an exact current-item roadmap update MAY travel with Change Update only when
  its existing roadmap path is explicitly authorized, the strategic boundary
  is preserved, and Plan Review verifies the roadmap and plan together;
- strategic roadmap change SHALL route Roadmap Develop -> Change Update -> Plan
  Review -> Change Execute -> Change Review, stopping before Change Execute if
  execution authority is unavailable and never bypassing it; and
- an independent outcome SHALL route to a separate change.

Change Review findings SHALL NOT directly launch another review context. A
mutation workflow SHALL check its own work and return facts; Preflight selects
the review scope and Stage 2 decides stability.


When a finding disproves a shared contract assumption, Stage 2 SHALL identify materially affected adjacent obligations and replacement-proof consequences before defining the remediation batch.

#### Scenario: Owner requests assessment
- **WHEN** completed delivery receives owner Feedback without correction Direction
- **THEN** Change Review records and assesses it and recommends no change or one exact correction without treating Feedback as authority

#### Scenario: Supplied feedback is already satisfied
- **WHEN** verification shows the approved plan and implementation satisfy the input
- **THEN** Change Review records evidence and dispositions no correction

#### Scenario: Review discovers an implementation defect
- **WHEN** Stage 1 finds delivery that does not match the approved plan
- **THEN** Stage 2 records the finding and routes correction only when authority is qualified

#### Scenario: Existing execution authority covers the defect
- **WHEN** the correction is exact, bounded, and already authorized by the presiding execution phase
- **THEN** Change Review routes Change Execute without asking for redundant authority

#### Scenario: Correction requires a planning edit
- **WHEN** an accepted response requires planning artifacts to change
- **THEN** Change Review routes Change Update and waits for automatic Plan Review before Change Execute

#### Scenario: Feedback changes protected plan meaning
- **WHEN** input would materially change a settled consequential plan element
- **THEN** Change Review presents impact, recommendation, authority need, and lifecycle route before mutation

#### Scenario: Evidence resolves possible human judgment
- **WHEN** evidence, standards, and prior owner decisions determine one authorized response
- **THEN** Change Review resolves the item without requesting another owner choice

#### Scenario: Remediation completes
- **WHEN** Change Execute returns its amended working commit and factual scope packet
- **THEN** Change Review Preflight classifies the delivery as bounded, effectively new, or unbounded relative to its review baseline and selects the next review scope

#### Scenario: Follow-up correction follows bounded review
- **WHEN** bounded Change Review finds a defect newly introduced or exposed by the consolidated batch
- **THEN** one follow-up delivery batch may return while unaffected claims remain valid, after which another blocking cycle stops

#### Scenario: Owner responds after a stop
- **WHEN** the owner supplies a decision, approval, changed direction, decline, or deferral
- **THEN** the response re-enters Stage 2 assessment or Governance qualification before mutation

#### Scenario: Counterexample affects a shared assumption
- **WHEN** the named example disproves a claim used by adjacent accepted obligations
- **THEN** Stage 2 includes those obligations and replacement proof in the correction route

### Requirement: Change Review assesses delivered evidence against frozen claims
Change Review SHALL compare delivered observations with the plan's frozen
claims, conditions, evidence meanings, decision criteria, and limitations. It
SHALL distinguish implementation correctness from outcome or value evidence,
report support only within observed conditions, and preserve contradicted,
inconclusive, or superseded results as useful evidence without promoting a new
hypothesis or next action automatically.

For material external evidence, Change Review SHALL distinguish the external
basis, applicability assessment, local reproduction, and local observation and
shall accept a local claim only to the extent supported by the delivered
project evidence and tested conditions.


A material counterexample to a shared contract assumption SHALL invalidate its affected broad claim. Repairing the named example alone SHALL NOT restore that claim. Review SHALL identify the authoritative expectation, affected obligations, distinguishing replacement proof, and unaffected reusable evidence.

#### Scenario: Delivery satisfies requirements but value evidence is absent
- **WHEN** implementation and contract checks pass but the predicted practical outcome was not observed
- **THEN** Change Review may verify delivery while leaving the value claim unresolved and preventing unsupported acceptance language

#### Scenario: Experiment result is technically invalid
- **WHEN** qualification, containment, execution, scoring, or evidence-path failure invalidates an experimental generation
- **THEN** Change Review records the invalid limitation and does not infer a treatment conclusion from component or apparatus proof

#### Scenario: Evidence supports the claim only in tested conditions
- **WHEN** qualified observations support the frozen claim for the tested cases but do not establish broader generality
- **THEN** Change Review records `supported within tested conditions` and preserves the untested boundary

#### Scenario: External evidence remains stronger than local proof
- **WHEN** authoritative or independently corroborated external evidence supports a general claim but delivery did not establish its applicability or effect in the project
- **THEN** Change Review preserves the external support while leaving the local claim unresolved

#### Scenario: Named example is repaired but shared claim remains unproved
- **WHEN** remediation fixes the observed case without replacement proof for the affected shared contract
- **THEN** Change Review retains the narrow repair evidence and withholds broad acceptance readiness

### Requirement: Change Review completes correction and acceptance records without artificial checkpoint exhaustion

Change Review SHALL distinguish immutable checkpoint identity from remote availability and from the lifecycle's need to record a later explicit Human Acceptance result. It SHALL keep a correction successor local while known review or acceptance records remain pending unless a qualified remote consumer requires that exact intermediate tip. When an intermediate successor is already published or otherwise immutable, Change Review SHALL preserve it and create the normal linked record or correction checkpoint required to finish the authorized lifecycle; it SHALL NOT characterize that continuation as an override of checkpoint safety merely because an earlier successor exists.


An authorized same-context Stage 2-to-Execute remediation SHALL NOT require a record-only durable predecessor absent an exact intermediate identity need. Corrected delivery SHALL be committed before substantive re-review. Later stable or Human Acceptance records MAY use legitimate successors.

#### Scenario: Corrected delivery still awaits Human Acceptance
- **WHEN** bounded re-review passes but a known Human Acceptance result remains outstanding and no remote consumer needs the intermediate corrected tip
- **THEN** Change Review keeps the successor local, obtains and records the acceptance result, and publishes only the later tip when remote reliance requires it

#### Scenario: Published successor later receives acceptance
- **WHEN** a correction successor is already immutable and the owner supplies the required Human Acceptance result
- **THEN** Change Review preserves the successor and checkpoints the acceptance record through the ordinary governed lineage without requesting an exceptional override

#### Scenario: Local isolated reviewer inspects the checkpoint
- **WHEN** an isolated reviewer can read the exact checkpoint in the same repository and no cross-machine dependency exists
- **THEN** review reliance preserves the checkpoint identity while publication remains unnecessary

#### Scenario: Same-context delivery remediation converges
- **WHEN** Stage 2 authorizes remediation in the same context without durable intermediate transfer
- **THEN** Review and Execute preserve path ownership and return one committed correction target to substantive re-review

### Requirement: Change Review can consume external substantive delivery review

Under the External Advisory route, Change Review SHALL allow the
selected external advisory agent to inspect the exact repository-visible delivery and
perform eligible read-only Stage 1 work, including implementation-versus-plan
assessment, architecture, defects, unnecessary complexity, outcome
achievement, repository-visible evidence, documentation and maintainability,
findings, and recommendations. The Change Review skill SHALL state this local
eligibility and its retained responsibilities, then link to the shared
handoff rule without copying it.

the presiding governed agent SHALL retain current qualification, local or runtime evidence
unavailable externally, Stage 2, acceptance, correction routing, records,
checkpointing, and all governed effects. It SHALL NOT repeat an applicable
external Stage 1 merely to reproduce the same findings.

Supported material external findings SHALL be remediation-ready when
proportionate to the defect and inspectable evidence. They SHALL distinguish
the applicable defect class and identify the affected remediation surface. As
applicable, they SHALL identify the violated or unsupported plan or
requirement, visible implementation surface, intended remediation, affected
and preserved surfaces, evidence to repeat or preserve, remaining host or
runtime checks, and the likely Execute, Change Update, or roadmap consequence.
They SHALL NOT manufacture irrelevant categories or claim final routing
authority.

When inspectable evidence supports it, external Change Review SHALL precompute remediation for affected implementation, tests, evidence, documentation, or defective plan meaning while preserving defect-class distinctions. It SHALL name valid surfaces, evidence to repeat, exact host checks, and likely downstream route. Stage 2 retains disposition, and accepted remediation realization SHALL remain prior work unless explicitly changed.

An external Change Review Stage 1 response SHALL present a plain-language, scan-first `# Executive Summary` before its complete remediation-ready `# External Governed Work Packet`. It SHALL begin with the overall delivery assessment and then summarize each material finding in concise point form, including the finding, what it means, why it matters, recommended remediation, and risks or practical implications. It SHALL identify defect class, preserved delivery, material runtime or local checks, and the likely governed route succinctly without duplicating the detailed packet or claiming Stage 2 authority.

Change Review SHALL carry accepted implementation-only remediation with affected and preserved surfaces, exact work, test and document effects, host checks, and completion proof. A correction to protected meaning, task decomposition, document architecture, or evidence strategy SHALL route through Change Update with specific plan edits, draft locators, and proof consequences, rather than a finding label alone.

#### Scenario: External agent reviews completed delivery
- **WHEN** the owner returns an applicable packet containing substantive Change Review Stage 1 work against the qualified delivery checkpoint
- **THEN** Change Review checks current and local gaps and proceeds through presiding Stage 2 without materially repeating the external semantic review

#### Scenario: Owner begins Change Review externally
- **WHEN** the owner starts directly with an external advisory agent against an exact inspectable completed-delivery checkpoint
- **THEN** the returned packet may supply eligible Stage 1 work without a prior governed-agent-created review session or handoff

#### Scenario: External finding is remediation-ready
- **WHEN** inspectable evidence supports an implementation defect against an adequate stable plan
- **THEN** the finding identifies the violated plan, affected and preserved implementation surfaces, remediation meaning, evidence consequences, remaining local checks, and likely Execute route without claiming Stage 2 authority

#### Scenario: External finding exposes a plan defect
- **WHEN** the visible delivery conforms to a stable plan but the plan cannot produce the intended outcome
- **THEN** the finding identifies the plan defect and likely Change Update consequence instead of inventing an implementation workaround

#### Scenario: Accepted delivery finding carries remediation detail
- **WHEN** Stage 2 accepts an external finding whose remediation is supportable from inspected evidence
- **THEN** the downstream workflow receives concrete affected and preserved surfaces, proposed fix, evidence consequences, and remaining checks without inventing the remedy anew

#### Scenario: External Change Review is owner-readable
- **WHEN** external Change Review Stage 1 completes
- **THEN** its response presents a faithful Executive Summary first and the complete remediation-ready External Governed Work Packet second

#### Scenario: External Change Review summary is scan-first
- **WHEN** external Change Review Stage 1 returns one or more material findings
- **THEN** the Executive Summary presents the overall conclusion first and one concise point-form block per finding covering its meaning, importance, remediation, and practical risks before the complete remediation-ready packet
