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

## Bounded correction re-review

- **Entry:** Human-directed completion request routed through the retained
  Change Review prerequisite.
- **Baseline:** Delivery checkpoint `411ab9a`; earlier isolated findings at
  provisional checkpoint `1d511239` supplied the bounded correction scope.
- **Coverage:** Bounded. The correction changes only private input/result
  identity binding, clean-install classification order, and their dependent
  tests. Protected outcome, public payload, installed state, collision
  boundary, roadmap status, and release boundary remain unchanged.
- **Stage 1:** Context-integrated verification, as required for a bounded
  correction return. The original blob and planned result hash are private,
  recomputed around mutation, excluded from the public plan and durable state,
  and covered by exact-prefix, drift, current-installation, marker, link,
  transform, and unrelated-collision tests.
- **Stage 2:** Findings 1 and 2 are resolved. No new correction, plan change,
  roadmap effect, or separate outcome is required.
- **Result:** Stable and ready for Human Acceptance 1. Completion remains
  ineligible until that post-review acceptance is explicit and recorded.
