# Delivery findings

## Finding 1: Temporary integration is supported only on the observed path

- **Status:** limitation retained for Change Review and Human Acceptance.
- **Observation:** this Codex-through-Paseo launch exposes complete bindings and
  accepts private session state without permission changes.
- **Limit:** automatic invocation, newest-message detection, compaction, fork
  recovery, Pi, and direct Codex use are not established.
- **Route:** retain direct lifecycle entry and return through Plan Review if
  real use repeatedly misses invocation or visible placement.

## Finding 2: Visible placement remains partly owner-observed

- **Status:** Human Acceptance pending.
- **Observation:** the requalified header appeared in an actual assistant
  commentary response and deterministic rendering tests pass.
- **Limit:** execution cannot decide whether the interaction reduces owner
  reconstruction or whether all expected surfaces are usable. CLI and test
  output are not substituted for that decision.
