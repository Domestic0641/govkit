## MODIFIED Requirements

### Requirement: Presiding review can consume owner-operated external Stage 1 work

Roadmap Develop Review, Plan Review, and Change Review SHALL apply the External
Advisory standard and Review & Response's external Stage 1 composition when the owner elects to have an external advisory agent
perform eligible substantive Stage 1 work against an exact externally
inspectable checkpoint. This route SHALL reuse the existing frozen and
contained read-only reviewer architecture where applicable and SHALL NOT
create a parallel review lifecycle, a second Stage 2, or a new authority
source.

On return, Preflight SHALL verify the packet's workflow, target, repository,
checkpoint, scope, evidence, limitations, and current applicability. A human
entry that consumes prior external Stage 1 work SHALL remain presided in the
current context: the presiding governed agent SHALL perform the required applicability and local-gap
determinations and SHALL NOT internally redispatch or repeat the packet's
unchanged substantive inspection. The review record SHALL identify the
external source and limitations truthfully and SHALL NOT describe the result
as an internally isolated OSGK reviewer run.

The presiding review SHALL retain Preflight, coverage and rigor
classification, current applicability, material local or runtime evidence,
Stage 2 assessment and disposition, records, correction routing, acceptance
responsibilities, checkpointing, and all governed effects. It SHALL reopen a
packet conclusion only under the shared concrete-reason rule and only to the
affected extent.

An external Stage 1 finding MAY include proportionate correction or remediation realization, affected and preserved artifact or implementation surfaces, evidence invalidated and preserved, and consequential host-validation dependencies. That detail SHALL remain advisory. The presiding review SHALL retain all Stage 2 disposition, authority, routing, record, stability, and acceptance responsibilities.

Stage 2 SHALL assess supplied realization with its finding. Realization accepted
by Stage 2 SHALL remain part of the accepted result unless Stage 2 explicitly
rejects, narrows, or supersedes it. Any material divergence and its evidence
consequences SHALL be recorded for the downstream correction or remediation
workflow.

External Stage 1 SHALL normally extend a supported material finding into proportionate prospective correction or remediation when inspectable evidence permits useful detail. It SHALL identify affected and preserved surfaces, proposed replacement meaning or mutations, evidence consequences, and exact host checks; it SHALL stop only at genuinely unavailable facts. Stage 2 SHALL assess finding and realization together, and accepted realization SHALL survive downstream unless Stage 2 explicitly rejects, narrows, or supersedes it. For external Plan Review and Change Review Stage 1, the returned response SHALL present `# Executive Summary` immediately before the complete `# External Governed Work Packet`. The summary SHALL faithfully convey the same material findings and practical implications and SHALL NOT be a packet field, second finding set, review stage, Stage 2 disposition, durable canonical record, or authority grant. This presentation rule SHALL NOT add a mandatory preface for Change Initiate, Roadmap Develop authoring, Improvement Capture, or Roadmap Review.

When that external review result is considered for remote publication, the owner-visible preview SHALL show a faithful Executive Summary and the entire exact agent-facing packet proposed for publication. The Issue's substantive response SHALL contain the complete packet with minimal assignment and provenance framing, without duplicating the owner briefing or including owner-only publication negotiation and state-dependent preview text. Summary and packet SHALL derive from one finding set. Publication SHALL NOT grant Stage 2 disposition or correction authority; the shared External Advisory and Operations rules own the publication effect.

Review skills SHALL expose a stable substantive `Stage 1 — inspect and challenge` section separate from local Preflight and reviewer setup. The external advisor SHALL perform only that substantive Stage 1 and triggered read-only methods. Stage 2 SHALL preserve the actual accepted or narrowed correction, document draft, task and evidence effects, and explicit divergence before routing downstream.

#### Scenario: Owner returns external Stage 1 work
- **WHEN** the owner supplies an applicable External Governed Work Packet for Roadmap Develop Review, Plan Review, or Change Review and directs the presiding governed workflow to continue
- **THEN** Preflight validates its applicability, the presiding governed agent fills material local gaps, and Stage 2 consumes the substantive result without repeating unchanged Stage 1 work

#### Scenario: Packet does not match the reviewed checkpoint
- **WHEN** the returned packet inspected a checkpoint that does not contain the qualified review target
- **THEN** Preflight rejects formal reliance on that result and reopens only the review work affected by the mismatch

#### Scenario: Stage 2 authority remains local
- **WHEN** the external result contains findings and owner discussion
- **THEN** the presiding workflow retains current impact assessment, disposition, authority, routing, record, and acceptance responsibilities

#### Scenario: External Stage 1 begins before the presiding session
- **WHEN** the owner starts eligible Plan Review or Change Review Stage 1 directly with an external advisory agent
- **THEN** the later presiding review applies the same Preflight, local-gap, truthful-attribution, and Stage 2 composition as for governed-agent-first external work

#### Scenario: External finding includes realization detail
- **WHEN** an external Stage 1 reviewer can support a material finding and a proportionate correction or remediation shape from inspectable evidence
- **THEN** the finding identifies affected and preserved surfaces, evidence consequences, and remaining host checks without claiming Stage 2 or mutation authority

#### Scenario: Stage 2 accepts finding realization
- **WHEN** Stage 2 accepts an external finding and its supported correction or remediation realization
- **THEN** the downstream workflow consumes that realization as prior work together with explicit Stage 2 divergences rather than redesigning it silently

#### Scenario: External reviewer supplies a usable correction
- **WHEN** inspectable evidence supports both a material finding and concrete correction detail
- **THEN** Stage 1 supplies the conditional mutation prescription before Stage 2

#### Scenario: Owner summary reflects the full result
- **WHEN** external Plan Review or Change Review Stage 1 returns a substantial result
- **THEN** `# Executive Summary` appears immediately before the complete packet and faithfully summarizes every material finding, likely fix, preserved work, and important uncertainty

#### Scenario: Stage 2 narrows one prescription
- **WHEN** Stage 2 accepts a finding but narrows one proposed correction
- **THEN** the record states that divergence and downstream work preserves unaffected accepted realization

#### Scenario: Summary and packet agree
- **WHEN** a material finding appears in the complete external Plan or Change Review packet
- **THEN** its practical meaning appears in the preceding Executive Summary without changing disposition or evidence

#### Scenario: Roadmap Review keeps its return contract
- **WHEN** external Roadmap Review returns Stage 1 work
- **THEN** it follows its existing review composition without inheriting the Plan/Change-specific mandatory Executive Summary envelope
