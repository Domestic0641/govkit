# Change Review Findings: allow-install-with-existing-agents-md

## Finding 1: Planned result identity was not bound

- **Severity:** High / Blocking
- **Stage 1 disposition:** Confirmed.
- **Correction:** Assessment now computes the exact merged `AGENTS.md` SHA-256,
  binds it with the original blob to the private managed-block operation, and
  apply verifies the input immediately before mutation and the result
  immediately afterward. Public payloads omit the private operation input.
- **Verification:** Focused lifecycle and bootstrap tests pass, including exact
  result identity and private/public boundary assertions.

## Finding 2: Marker qualification preempted current-installation routing

- **Severity:** High / Blocking
- **Stage 1 disposition:** Confirmed.
- **Correction:** Target classification now occurs before the tracked
  `AGENTS.md` clean-install exception is assessed.
- **Verification:** The lifecycle regression asserts that install assessment of
  a recognized-current installation returns `target-requires-upgrade`; partial
  marker cases continue to fail closed.
