## ADDED Requirements

### Requirement: Presiding review can consume owner-operated external Stage 1 work

Roadmap Develop Review, Plan Review, and Change Review SHALL apply the shared
external-advisory handoff procedure when the owner elects to have an external owner-operated agent
perform eligible substantive Stage 1 work against an exact externally
inspectable checkpoint. This route SHALL reuse the existing frozen and
contained read-only reviewer architecture where applicable and SHALL NOT
create a parallel review lifecycle, a second Stage 2, or a new authority
source.

On return, Preflight SHALL verify the packet's workflow, target, repository,
checkpoint, scope, evidence, limitations, and current applicability. A human
entry that consumes prior external Stage 1 work SHALL remain presided in the
current context: Codex SHALL perform the required applicability and local-gap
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

#### Scenario: Owner returns external Stage 1 work
- **WHEN** the owner supplies an applicable External Governed Work Packet for Roadmap Develop Review, Plan Review, or Change Review and directs the presiding Codex workflow to continue
- **THEN** Preflight validates its applicability, Codex fills material local gaps, and Stage 2 consumes the substantive result without repeating unchanged Stage 1 work

#### Scenario: Packet does not match the reviewed checkpoint
- **WHEN** the returned packet inspected a checkpoint that does not contain the qualified review target
- **THEN** Preflight rejects formal reliance on that result and reopens only the review work affected by the mismatch

#### Scenario: Stage 2 authority remains local
- **WHEN** the external result contains findings and owner discussion
- **THEN** the presiding workflow retains current impact assessment, disposition, authority, routing, record, and acceptance responsibilities
