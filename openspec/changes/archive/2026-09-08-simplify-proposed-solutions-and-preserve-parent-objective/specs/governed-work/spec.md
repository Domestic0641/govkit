## ADDED Requirements

### Requirement: Supporting work remains tied to the objective that requires it
Supporting work SHALL continue to serve the roadmap objective or standalone owner objective that caused it to exist. It MAY use a separate OpenSpec change when combining it with the rest would create a material authority, safety, permission, rollback, recovery, delivery, risk, or proof problem. The separate change SHALL produce a coherent and safe result that can be implemented, reviewed, and proved honestly on its own, while preserving the original objective, discovery reason, relevant requirements, and stopping conditions.

Putting work in another change or internal mechanism SHALL NOT make it a separate objective. Treating it as a separate objective SHALL require useful value it provides now and explicit owner approval.

Work that is not useful on its own normally stays in the change that needs it.
It may be scheduled as a separate change only for one of the material reasons
above. That separate change must still deliver one coherent and safe result
that can be reviewed and proved honestly; it must not claim that the original
objective is complete.

The owning workflow SHALL consider the combined effect of corrections. If a series of fixes would materially change the approved architecture, infrastructure, permissions, responsibilities, operating burden, or lasting maintenance, it SHALL stop the affected work and send the plan back through the existing review and update route. A simpler approach must still retain the correctness, security, permission, recovery, compatibility, migration, documentation, and evidence needed for the result to succeed.

#### Scenario: Separately scheduled support still serves the original objective
- **WHEN** support work is moved to another change because a genuine authority, safety, recovery, delivery, risk, proof, or other accepted execution boundary makes combined delivery inappropriate
- **THEN** the separate change remains tied to the original objective and records why the work was needed and why it must be delivered separately

#### Scenario: Supporting work becomes its own objective
- **WHEN** supporting work provides useful value now, such as current users or immediate risk reduction, and the owner explicitly approves it as its own outcome
- **THEN** it may proceed independently of the objective that first caused it to exist

#### Scenario: Required complexity is retained
- **WHEN** a smaller candidate omits a safeguard needed for a correct, safe, usable, or honestly proved result
- **THEN** the candidate is rejected as incomplete rather than preferred as simpler
