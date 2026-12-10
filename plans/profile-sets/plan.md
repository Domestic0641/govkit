# Plan: profile-sets

Items: profile-sets
Risk: low: Additive profile_sets/active_set and models use in models.mjs, config.mjs, govkit.mjs, docs and tests
Openness: low: Additive profile_sets/active_set and models use in models.mjs, config.mjs, govkit.mjs, docs and tests
Reach: low: Additive profile_sets/active_set and models use in models.mjs, config.mjs, govkit.mjs, docs and tests

## Parts affected
- `govkit/bin/lib/config.mjs`: add `profile_sets` and `active_set` parsing and validation to `govkit.yaml` · used by: `govkit/bin/lib/models.mjs`
- `govkit/bin/lib/models.mjs`: support `profile_sets` and `active_set` in host and project settings, show active set in `modelsList`, and export `modelsUse` to switch `active_set` in the host file · used by: `govkit/bin/govkit.mjs`, `govkit/bin/lib/launch.mjs`
- `govkit/bin/govkit.mjs`: wire `govkit models use <set>` in CLI parsing, dispatch, and `USAGE` · used by: `bin/govkit`
- `govkit/docs/hand-over.md`: document `profile_sets`, `active_set`, and `govkit models use <set>` under "Models" · used by: owners and agents configuring models
- `tests/govkit/provider.test.mjs`: add tests for `profile_sets`, `active_set`, mixed-provider sets, `modelsList` active-set display, and `govkit models use <set>` / `default` / unknown-set refusal · used by: `govkit.yaml` project check
- Evidence read: `govkit/bin/lib/models.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/govkit.mjs`, and follow-up `support-per-provider-profile-sets-and-an-20261210`.

## Actions that need a yes
- none: all edits stay on the change's own branch and no action on the always-needs-a-yes list is needed.

## Kit text proof
not applicable: no kit text changes.

## Tasks

### 1. Add `profile_sets`, `active_set`, and `govkit models use`
Realizes: The ratings pick each role's profile
Read: `govkit/bin/lib/config.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/govkit.mjs`, `tests/govkit/provider.test.mjs`
Actions: none
- 1.1 `govkit/bin/lib/config.mjs`: add `'profile_sets'` and `'active_set'` to `TOP`; parse and validate `profile_sets` (mapping of set name to valid profile entries) and `active_set` (non-empty string that must exist in `profile_sets`); return `profileSets` and `activeSet` from `parseConfig`.
- 1.2 `govkit/bin/lib/models.mjs`: support `profile_sets` and `active_set` in `hostSettings` and `projectSettings` (layering top-level `profiles` on top of the active set's profiles at each level); show the active set in `modelsList` when one is in use; export `modelsUse(ctx, {set})` to set or clear (`default`) `active_set` in the host's `model-roles.yaml`, refusing an unknown set name without modifying the file.
- 1.3 `govkit/bin/govkit.mjs`: accept `govkit models use <set>`, forward to `modelsUse`, and update `USAGE`.
- 1.4 `tests/govkit/provider.test.mjs`: add tests for `profile_sets` and `active_set` in `config.mjs` and `models.mjs` (including mixed `pi` + `antigravity` sets, top-level `profiles` layering, unknown `active_set` refusal, `modelsList` output) and `govkit models use <set>` / `default` / unknown-set refusal.
Proof: `node --test tests/govkit/provider.test.mjs tests/govkit/models.test.mjs` exits 0 with 0 failures.
Where: a worker

### 2. Document `profile_sets`, `active_set`, and `govkit models use`
Realizes: The ratings pick each role's profile
Read: `govkit/docs/hand-over.md`
Actions: none
- 2.1 `govkit/docs/hand-over.md`: document `profile_sets`, `active_set`, and `govkit models use <set>` / `default` under "Models".
Proof: Inspect the updated Models section of govkit/docs/hand-over.md against models.mjs, config.mjs, and govkit.mjs to confirm accuracy.
Where: a worker
