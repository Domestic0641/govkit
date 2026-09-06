## ADDED Requirements

### Requirement: Shared review applies Documentation by lifecycle target

When documentation is material to a Stage 1 target, the shared Review &
Response method SHALL apply documentation questions appropriate to that target
without creating a separate review lens or stage.

For a planning target, review SHALL separately assess the prospective
documentation responsibility and proposed result—including durable need,
audience and task, canonical owner and location, consumers and justified local
content, structure and relationships, navigation, followability, actions,
tasks, and proof—and the actual planning artifacts that already exist. It SHALL
apply applicable Documentation requirements to those artifacts and Planning's
owner-readable contract where they carry protected planning meaning. Neither
part SHALL be treated as proof of the other.

For a delivered target, review SHALL first establish the approved
documentation baseline from the Documentation Plan, tasks, proof obligations,
accepted requirements, and reviewed corrections, and verify that every action
and owner-consumer relationship was delivered. It SHALL then independently
inspect the smallest complete actual documentation surface set against all
applicable Documentation requirements. Task completion, resolved links, a
named owner, Fresh Reader evidence, or conformity with a flawed plan SHALL NOT
substitute for normative surface assessment.

Lifecycle review SHALL assess the actual result. It SHALL NOT rerun producer
evaluation as the producer, claim hidden producer process, dispatch Fresh
Reader merely because documentation is affected, treat Fresh Reader as the
lifecycle reviewer, or infer Human Acceptance. Stage 2 SHALL use the existing
classification and routes for implementation, plan, or strategic defects.

#### Scenario: Planning decision and planning artifact differ
- **WHEN** a Documentation Plan is substantively correct but the planning artifacts that contain it are materially opaque to the owner
- **THEN** review records an actual planning-artifact defect separately from the prospective documentation-governance result

#### Scenario: Delivered result conforms to a flawed plan
- **WHEN** delivery conforms to the approved Documentation Plan but the actual procedure materially violates an applicable Documentation requirement
- **THEN** review records the normative documentation defect and Stage 2 determines whether it exposes a plan defect or an implementation-only defect

#### Scenario: Documentation change does not mandate Fresh Reader
- **WHEN** documentation is material to lifecycle review
- **THEN** review inspects the applicable decision, baseline, and actual artifacts without dispatching Fresh Reader solely because documentation is affected
