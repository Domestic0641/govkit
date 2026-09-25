## MODIFIED Requirements

### Requirement: Uninterrupted approved execution

Execution SHALL complete all approved implementation, documentation, cleanup,
validation, evidence, and task work while no canonical stop applies. It SHALL
explicitly compose `openspec-apply-change` for installed task discovery and
implementation mechanics. It SHALL continue as far as safely possible, use
risk-justified checks, update task status only as work is proved, and create
one explicit-path provisional working commit at its safe terminal handoff.

Execution authority and same-session continuation SHALL be recorded and
checked separately. A stable Plan Review result SHALL NOT itself authorize
execution or override an instruction to return control before delivery.

After that checkpoint, Execute SHALL end execution work and automatically hand
the frozen result and exact scope packet to Change Review Preflight. Execute
SHALL NOT perform, launch, or certify Change Review itself, treat review as
execution work, or infer push, publication, deployment, destructive recovery,
or unrelated-path authority. A genuine blocker SHALL leave affected surfaces
unchanged until the proper owner or workflow resolves it; normal task progress
SHALL NOT create a partial-review route.

For an already-authorized same-context Change Review remediation, Execute MAY
include only the exact incoming Review-owned record paths and content changes
identified by the correction packet in the combined checkpoint path set after
Operations verifies their provenance, ownership, overlap, and safety. Execute
SHALL NOT edit Review dispositions or use this inclusion to add unrelated
paths. A transfer or other genuine reliance requiring exact intermediate state
SHALL retain its durable checkpoint before Execute continues. The corrected
delivery SHALL be committed before substantive Change Review.

#### Scenario: Approved work remains
- **WHEN** incomplete approved work remains and no canonical stop prevents progress
- **THEN** execution continues through the remaining work rather than pausing for convenience

#### Scenario: A genuine blocker limits progress
- **WHEN** a concrete safety, access, external-state, or inseparable-work condition prevents part of execution
- **THEN** execution completes other safe in-scope work and returns the exact blocker without entering partial review

#### Scenario: Execution completes
- **WHEN** all approved implementation and proof obligations are complete
- **THEN** execution checkpoints only its owned paths, plus any separately qualified incoming Review-owned record content for an authorized same-context remediation, and automatically hands the frozen result to Change Review Preflight without selecting review itself

#### Scenario: Plan is stable but continuation is deferred
- **WHEN** Plan Review returns a stable plan with execution permission retained for a later invocation but same-session continuation is not authorized
- **THEN** control returns without starting Change Execute

#### Scenario: Same-context remediation includes a qualified Review record
- **WHEN** Change Review routes an already-authorized remediation in the same qualified context with only identified Review-owned record changes
- **THEN** Execute edits only its delivery surfaces, Operations checks the combined checkpoint scope, and the corrected delivery is committed without an intermediate record-only checkpoint

#### Scenario: Remediation requires an exact transfer
- **WHEN** another session or environment must recover the intermediate Change Review record before remediation
- **THEN** Operations preserves and supplies the applicable checkpoint before Execute continues
