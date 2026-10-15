# CLI agent actions: stable roadmap review baseline

The roadmap is **review-stable**. It retains completed CGF and selects Change
Initiate qualification/preparation plus reusable behavioral and efficiency
evaluation as Item 2. Item 2 now first delivers a minimal evaluation
capability: a native Pi session reader, including grouping by lifecycle
activity, and a behaviour-evidence procedure tied to specification requirements
and scenarios. The abandoned Telemetry V1/Phoenix dependency is removed. Later
actions and workers stay conditional; the kit-wide refactor exercise remains
deferred.

The [complete closed episode](review-history/2026-10-15-native-session-evaluation-review.md)
preserves owner authority, the confirmed explanation, placement, packet
adoption checks, Preflight, Stage 1, the wording correction, validation and the
previous review baseline. Earlier episodes are indexed in
[review history](review-history/README.md).

## Reviewed checkpoints and result

- **Authoring base:** `origin/main` `690b0e970832892d7d85f60bb56ce9d147b62569`.
- **Authoring reviewed:** `825b61f9`.
- **Corrected/rechecked:** `6992e0b2` (wording only).
- **Entry / coverage / rigor:** Automatic; bounded; Focused, context-integrated.
- **Findings:** R1 wording corrected. R2 historical anchors in two closed episodes and R3 pre-existing catalog drift on `origin/main` recorded without change.
- **Packets:** `establish-cross-agent-observability-and-provenance` and `standardize-agent-session-evidence-and-review` adopted and archived intact under `improvements/archive/2026-10-15-*/` with dispositions listing what was kept, rejected and deferred. `optimize-harness-context-compaction` received a link-only repair; it and `add-bounded-cheap-classifier` remain active and separate.
- **Validation:** links and anchors resolve; `git diff --check` passes; test suite has only the allowed agent-action-runtime failure plus the pre-existing catalog drift failure.

## Return and next action

Reviewed **unpublished** strategy on `roadmap/cli-agent-actions`. Next: obtain
separate owner approval to publish through a draft PR. Item 2 remains the sole
next candidate for separately authorized Change Initiate. No implementation,
standard edit, session capture or other successor work starts automatically.
