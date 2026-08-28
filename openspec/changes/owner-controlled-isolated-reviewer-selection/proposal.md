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
  dependence on producer configuration while preserving independent runtime
  diagnostics and evidence uses.
- Keep owner-selected, harness-requested, and independently observed actual
  configuration distinct, including plan/checkpoint provenance and unavailable
  actual values.
- Keep Documentation Fresh Reader separate and automatic, but change its fixed
  Codex request from Terra low to `gpt-5.6-terra` with medium reasoning.
- Keep lifecycle consumers thin by retaining one canonical selection owner and
  no generic worker framework or duplicated dispatch algorithm.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-review`: Replace producer-derived isolated lifecycle reviewer
  selection with explicit owner selection, including optional controlling-plan
  configuration, precedence, applicability, validation, provenance, override,
  and truthful runtime evidence; update the separate Fresh Reader profile.
- `documentation-management`: Change the fixed Codex Fresh Reader request from
  Terra low to Terra medium while preserving its separate automatic,
  fresh-context, read-only comprehension contract and unavailable-reader
  behavior.

## Impact

The change affects the canonical isolated-agent profile standard and
configuration, shared review routing and contained-packet rules, the
owner-readable complete-plan surface, thin Plan Review, Change Review, and
Roadmap Review consumers, governed-review and documentation requirements, and
focused selection/Fresh Reader tests. It preserves
`.openspec-kit/bin/codex-current-config.mjs` for qualified diagnostics and
runtime-evidence consumers while removing its reviewer-selection coupling.

This is a standalone owner objective. It does not alter the deterministic
action-packet roadmap, initiate Item 2, rewrite the historical Paseo
qualification, perform Human Acceptance, archive, push, or publish.
