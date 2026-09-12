## ADDED Requirements

### Requirement: Frame confirmation reuses a minimal neutral binding subset

The qualification fact substrate SHALL expose only the observable repository,
worktree, Git, runtime, session, and current-input bindings admitted for frame
confirmation. Each definition SHALL retain a stable identity, value contract,
supplier, source, limitation, freshness rule, and failure behavior. The
existing Plan Review Preflight policy and its fresh-only production contract
SHALL remain independently supported.

#### Scenario: Immutable and volatile observations are supplied
- **WHEN** frame confirmation assembles its admitted facts
- **THEN** immutable identities may be reused when their exact dependencies match while HEAD, branch, worktree state, and other volatile values are freshly observed at consequential boundaries

#### Scenario: Semantic value is requested as a fact
- **WHEN** a definition attempts to represent authority, lifecycle readiness, action admission, plan quality, or acceptance as a mechanical fact
- **THEN** manifest validation rejects that definition and preserves the value as an agent determination under its canonical procedure

### Requirement: Observation provenance controls reuse

Every supplied frame-confirmation observation SHALL identify its definition,
supplier, observed value, target bindings, source, limitations, and the
dependencies that determine applicability. A timestamp or matching field name
alone SHALL NOT make an observation reusable.

#### Scenario: Observation dependencies still match
- **WHEN** an immutable observation and every declared applicability dependency match the current action context
- **THEN** the runtime may preserve that observation with its original provenance and limitation

#### Scenario: Supplier or dependency is unavailable
- **WHEN** a required supplier fails or applicability cannot be established
- **THEN** the result is unknown or conflicting as appropriate and frame confirmation receives the unresolved condition instead of a fabricated fact

### Requirement: Certified determinations remain distinct from observations

The runtime SHALL transport the agent's qualified frame and routing result as a
semantic determination with its governing rule and evidence references. It
SHALL NOT promote that result into the fact catalog or infer its truth from
schema validity. A selected candidate action SHALL remain distinct from an
action admitted by its own genuinely action-specific gate.

#### Scenario: Action-specific evidence contradicts the frame
- **WHEN** a selected action observes evidence that contradicts a certified target, relationship, routing, or authority determination
- **THEN** the action returns the affected determination for Governance requalification and does not silently override or duplicate it

#### Scenario: Candidate action has not passed admission
- **WHEN** frame confirmation recommends a compatible action but its specific gate has not run or passed
- **THEN** the result identifies a candidate route and does not report the action as entered or performed
