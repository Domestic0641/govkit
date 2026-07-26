## REMOVED Requirements

### Requirement: Governed change initiation
**Reason:** The umbrella planning capability is split so each independently
invoked action has one canonical specification.
**Migration:** Preserved under `change-initiation`.

### Requirement: Roadmap-derived scope and integration
**Reason:** This is initiation-specific behavior rather than a shared planning
umbrella contract.
**Migration:** Preserved under `change-initiation`.

### Requirement: Adaptive upstream planning workflow
**Reason:** Upstream route selection is owned by initiation.
**Migration:** Preserved under `change-initiation`.

### Requirement: Durable roadmap trace and mechanical status
**Reason:** Initial roadmap trace creation and activation are owned by
initiation.
**Migration:** Preserved under `change-initiation`.

### Requirement: Apply-readiness quality gate
**Reason:** Apply-readiness is the terminal quality gate of initiation.
**Migration:** Preserved under `change-initiation`.

### Requirement: Execution-approved initiation boundary
**Reason:** The boundary between pending planning and first execution is owned
by initiation.
**Migration:** Preserved under `change-initiation`.

### Requirement: Secondary outcome-preserving planning revision
**Reason:** Update is independently qualified and invoked and therefore needs a
focused capability.
**Migration:** Preserved and refined under `change-update`.

### Requirement: Durable approved revision record
**Reason:** Durable correction evidence belongs with the focused Update
capability.
**Migration:** Preserved under `change-update`.

### Requirement: Real planning-action acceptance
**Reason:** The predecessor-specific bootstrap exercise is delivery evidence,
not enduring planning behavior.
**Migration:** Historical observations remain in
`openspec/changes/archive/2026-07-26-add-change-planning-actions/`; enduring
real-use and human-acceptance rules remain in `governed-work` and the testing
and evidence standard.
