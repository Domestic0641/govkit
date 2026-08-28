## Why

Isolated lifecycle review currently derives its reviewer from the producing
agent's configuration. The owner needs to choose that reviewer explicitly,
either in the controlling approved plan for later automatic use or when an
eligible isolated review is about to run, while runtime evidence remains
truthful about what was selected, requested, and actually observed.

## What Changes

- Make an explicit owner choice the only authority for the model and reasoning
  used by isolated lifecycle Stage 1 review.
- Resolve a supported choice after Preflight selects isolation, using current
  owner Direction first, the controlling approved plan second, and one owner
  question otherwise.
- Add an optional, owner-readable plan surface for the isolated Stage 1
  reviewer model and reasoning; a missing choice creates no default.
- Remove the producer-to-reviewer selection ladder and all active lifecycle
  dependence on producer configuration. Remove the unreliable current-config
  helper because no active operational consumer remains.
- Keep owner-selected, harness-requested, and independently observed actual
  configuration distinct, including plan/checkpoint provenance and unavailable
  actual values.
- Keep Documentation Fresh Reader separate and automatic at its existing fixed
  Codex request of `gpt-5.6-terra` with low reasoning.
- Keep lifecycle consumers thin by retaining one canonical selection owner and
  no generic worker framework or duplicated dispatch algorithm.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-review`: Replace producer-derived isolated lifecycle reviewer
  selection with explicit owner selection, including optional controlling-plan
  configuration, precedence, applicability, validation, provenance, override,
  and truthful runtime evidence while preserving the separate Fresh Reader
  profile.

## Impact

The change affects the canonical isolated-agent profile standard, shared
review routing and contained-packet rules, the
owner-readable complete-plan surface, thin Plan Review, Change Review, and
Roadmap Review consumers, governed-review and documentation requirements, and
focused selection/Fresh Reader tests. Supported lifecycle choices and the
fixed Fresh Reader request remain in the human-readable canonical standard;
the redundant profile JSON and unreliable current-config helper are removed.

This is a standalone owner objective. It does not alter the deterministic
action-packet roadmap, initiate Item 2, rewrite the historical Paseo
qualification, perform Human Acceptance, archive, push, or publish.
