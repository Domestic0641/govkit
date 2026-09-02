## Why

Roadmap-linked Change Initiate can omit the selected item's already-defined
mechanical activation from its initial authority and planning checkpoint. That
creates an avoidable second approval prompt and can leave an otherwise complete
plan in a roadmap state that blocks the intended next lifecycle action.

The owner confirmed on 2026-09-02 that the correction must use the minimum
possible solution surface and proportional, minimal testing. This is a
standalone, change-driven correction because no active roadmap owns the
regression. Planning approval does not authorize implementation.

## What Changes

- Amend only the Change Initiate skill contract so its protected-meaning
  confirmation, authority declaration, completed-plan procedure, write
  boundary, and checkpoint instructions consistently include the selected
  item's unambiguous `Ready` to `Active` transition and canonical
  `change-execute <change>` pointer.
- Extend the existing first-usable-release contract test with focused static
  assertions over those instruction surfaces.
- Preserve ambiguity stops, roadmap strategy ownership, standalone behavior,
  and the separate owner direction required for Change Execute.
- Adopt the source improvement packet intact at
  `improvements/archive/2026-09-02-change-initiate-roadmap-activation-authority/`
  and record its disposition and this change link.
- Do not add a test harness, fixture system, controlled experiment, runtime
  implementation, broader documentation rewrite, or unrelated cleanup.

The confirmed sequence is: create and validate this complete plan, archive and
link the exact advisory packet, checkpoint the initiation, and enter Plan
Review Preflight. Implementation remains a later separately authorized action.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The accepted `change-initiation` specification and roadmap standard
already require the behavior. This change corrects the skill's projection of
that contract, so `.openspec.yaml` sets `skip_specs: true` and no delta
specification is created.

## Impact

Implementation is limited to
`.agents/skills/osgk-change-initiate/SKILL.md` and the existing
`tests/first-usable-release.test.mjs`. Validation is limited to the focused
test, directly affected structural/distribution checks where necessary,
strict OpenSpec validation, and `git diff --check`.

The source improvement packet remains advisory support after archival; this
proposal is the canonical detailed plan.
