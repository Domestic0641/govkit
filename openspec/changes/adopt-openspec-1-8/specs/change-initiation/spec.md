## MODIFIED Requirements

### Requirement: Adaptive upstream planning workflow
Initiation SHALL use the exact-version- and contract-preflighted OpenSpec runtime's status
and artifact instructions and separate exploration from artifact-generation cadence. It
SHALL use Propose for a clear new change, Explore when consequential ambiguity
can change the plan, New plus Continue only when an artifact-level decision can
change downstream artifacts, and Fast-forward when a partial plan has a clear
remainder.

Initiation SHALL use schema-reported concrete paths and action context and
SHALL treat `isPlanningComplete` as the canonical planning-completion field.
For a change that preserves every accepted behavior contract, initiation MAY
set `skip_specs: true` only after recording the no-spec rationale and SHALL
create no delta files. If requirements change or remain uncertain, it SHALL
omit or remove that marker and create the required deltas. Once the first plan
is complete, later reassessment of that classification belongs to Change Update
and Plan Review rather than silent initiation edits.

Every route SHALL read completed dependencies, apply current project context
and artifact rules without copying them as boilerplate, create or explicitly
skip every Apply-required artifact according to valid metadata, reconcile
feedback across affected artifacts, and reach the same complete-plan quality
gate without ceremonial intermediate stops.

#### Scenario: Clear plan uses the default route
- **WHEN** outcome, boundaries, architecture, and proof are already resolved
- **THEN** initiation uses the complete-plan route and internally checks every schema-reported artifact before handoff

#### Scenario: Exploration resolves uncertainty
- **WHEN** Explore resolves the material questions and no artifact-level decision remains
- **THEN** initiation may use the complete-plan route rather than imposing incremental generation

#### Scenario: Artifact decision has value
- **WHEN** a consequential decision must be settled before downstream artifacts can be correct
- **THEN** initiation uses an incremental route and returns control only for that material decision

#### Scenario: Remaining artifacts become clear
- **WHEN** a partial plan exists and every remaining Apply-required artifact is clear
- **THEN** initiation fast-forwards the remaining artifact graph before the quality gate

#### Scenario: Behavior-preserving work skips specs
- **WHEN** the qualified outcome changes implementation or documentation but no accepted behavior contract
- **THEN** initiation records the rationale, sets valid `skip_specs: true`, and treats the schema-reported skipped specs artifact as satisfied without creating delta files

#### Scenario: Spec impact is discovered after skipping
- **WHEN** planning before first-plan completion establishes that an accepted requirement or scenario changes
- **THEN** initiation removes `skip_specs`, creates coherent delta specifications, and revalidates the complete plan

#### Scenario: Spec impact changes after first-plan completion
- **WHEN** feedback or later evidence changes the spec-impact classification of a complete plan
- **THEN** initiation does not mutate the completed plan and the correction routes through Change Update and Plan Review

#### Scenario: Planning graph reports completion
- **WHEN** every Apply-required artifact is `done` or validly `skipped` and `isPlanningComplete` is true
- **THEN** initiation may prepare the complete first-plan packet without inferring completion from familiar filenames
