# Intent
Items: provider-model-matrix

## Purpose
- model-selection: Today, switching providers across planners, reviewers, and workers requires duplicating whole `profile_sets` for every combination of providers. Pairing different providers for cross-model planning and review means maintaining combinatorial copies instead of defining each provider's models once.

## Ratings & models
Risk: high: Affects model selection and config validation across all hand-overs, preserves profile_sets and worker ceiling checks, reversible via git · raised: Shared-host CLI edits ~/.config/govkit/model-roles.yaml across projects and can launch a more expensive model; reverting this branch restores neither the host file nor spent money
Openness: middle: YAML schema, CLI subcommand, and precedence rules with profile_sets and direct overrides are settled in the plan
Reach: middle: Touches new model-matrix-core.mjs, config.mjs, models.mjs, govkit.mjs, capabilities/model-selection.md, docs/hand-over.md, and tests
Models: planner=medium.planner, plan-reviewer=medium.reviewer, delivery-reviewer=medium.planner, worker=executor, live-check=deepseek/deepseek-flash

## What changes
- Host and project model settings can define a provider matrix: each named provider maps the existing profiles (`executor`, `strong-executor`, `low`/`medium`/`high` `planner`/`reviewer`, and optionally `researcher`, which defaults to that provider's `executor` when omitted) to a model and effort.
- Active selection chooses which provider runs all planners, all reviewers, all workers, or any individual profile, with per-profile selections overriding group selections and direct slot overrides still winning on top.
- A `govkit models` command switches active providers by role group or individual profile in the host config without hand-editing YAML, and `govkit models` displays the active provider selections alongside resolved slots.
- Existing `profile_sets` and `active_set` configurations continue to work unchanged.

## Definition of Done
- `govkit models` shows the active provider selections (by group and any per-profile overrides) and each resolved slot's provider, model, and effort.
- Switching all planners or all reviewers to another provider (or overriding one profile like `high.reviewer`) takes one command and immediately changes what `govkit models` resolves, while unknown providers or missing profile entries are refused without editing the file.

## Not included
- Changing the nine profile names, removing `researcher`, or renaming `executor`/`strong-executor` to `worker`/`strong-worker` (tracked as a separate follow-up).
- Changing how difficulty ratings pick a tier (`low`, `medium`, `high`) or which role uses which slot (for example, `delivery-reviewer` continuing to use the tier's `planner` slot).
- Automatically rewriting `~/.config/govkit/model-roles.yaml` during install or tests (migrating the owner's host config to the new 3-provider matrix is handled explicitly on the owner's go-ahead).

## Depends on
- none

## Capability deltas
- model-selection: add Providers define a model matrix selectable by group or profile (4 scenarios)

## Actions that need a yes
- none: none known at intent

## Follow-ups taken up
- none

# Plan

## Executive summary
- Add a provider model matrix (`providers` and `active_providers`) to host (`~/.config/govkit/model-roles.yaml`) and project (`govkit.yaml`) model settings so each provider's models are defined once and selected by role group (`planners`, `reviewers`, `workers`) or individual profile.
- Add `govkit models provider <target> <provider|default>` (and `govkit models provider default` to clear all) to switch active providers in the host config without hand-editing YAML, and display active provider selections in `govkit models`.
- Keep existing `profile_sets`, `active_set`, direct `tiers`/`workers` overrides, and worker ceiling checks working unchanged.
- Left out: renaming profiles, changing rating-to-tier mapping, or modifying the owner's live `~/.config/govkit/model-roles.yaml`.

## Decisions

### YAML schema for `providers` and `active_providers`
- **Choice:** Add top-level `providers:` (mapping `<name>` to `{provider?, tiers?, workers?}`, where `provider` defaults to `<name>`, and `researcher` falls back to `executor` when omitted) and `active_providers:` (mapping `planners`, `reviewers`, `workers`, or any of the 9 canonical slot names to a defined `<name>`).
- **Why:** Reuses the existing `tiers`/`workers` slot structure, lets a matrix key be either a Paseo provider id (`claude`, `antigravity`) or a friendly alias (`openai` with `provider: pi`), and avoids combinatorial `profile_sets` copies.
- **Rejected:** Extending `profile_sets` with provider-merging syntax — mixes two concepts and complicates `active_set` validation.

### Precedence within a config level
- **Choice:** Within each level (host or project), merge in order: `active_set` → `active_providers` groups (`planners`, `reviewers`, `workers`) → `active_providers` per-profile overrides → direct top-level `tiers`/`workers` overrides. Across levels, `kit` < `host` < `project` fieldwise as today.
- **Why:** Matches the requirement that per-profile selections override group selections and direct slot overrides win on top, while preserving `profile_sets` compatibility.
- **Rejected:** Making `active_providers` mutually exclusive with `active_set` — unnecessary restriction when a clear merge order handles both cleanly.

### CLI subcommand for switching active providers
- **Choice:** `govkit models provider <target> <provider|default>` to set or clear one group/profile target, and `govkit models provider default` to clear all `active_providers`. Delete `active_providers` from the YAML object when empty so `renderReadableYaml` never writes `{}` (which `inlineMapAt` rejects on re-read).
- **Why:** Mirrors `govkit models use <set>` (`default` clears), validates before writing, and avoids the empty-map YAML round-trip trap identified in research `#444`.
- **Rejected:** Overloading `govkit models use` with 1- and 2-arg forms — ambiguous between set names and group/profile targets.

## Simpler alternatives considered
- Supporting `providers`/`active_providers` only in host config (not project `govkit.yaml`): rejected because the approved item explicitly requires both host and project model settings.
- Inlining matrix logic into `models-core.mjs` and `models.mjs`: rejected because both files are near their `code-limits.txt` limits and a dedicated pure `model-matrix-core.mjs` gives the matrix boundary one clear owner (`code-design` rules 1–2).

## Risks and assumptions
- Assumes: `renderReadableYaml` output for `providers` and `active_providers` parses back cleanly with `parseReadableYaml` and `inlineMapAt` as long as empty maps are omitted (checked: research `#444` inspected `yaml.mjs` and `models-core.mjs:22–26`).
- Risk: `modelsProvider` rewriting `model-roles.yaml` strips comments and custom formatting (same as `modelsUse`) → validate completely before writing, refuse without touching the file on any error, and cover round-trip re-read in tests.
- Risk: Existing `profile_sets`, `active_set`, or worker ceiling checks could regress → keep `resolveSlotsFrom` and `exceedsWorkerCeiling` contracts unchanged and run `models.test.mjs`, `provider.test.mjs`, and `launch.test.mjs`.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| provider-model-matrix | Providers define a model matrix selectable by group or profile | Resolving from a provider matrix | `govkit models` resolves each slot from the selected provider's `tiers`/`workers` (with `researcher` falling back to `executor`), per-profile overrides winning over groups, and direct overrides winning on top | proof |
| provider-model-matrix | Providers define a model matrix selectable by group or profile | Switching active providers from the CLI | `govkit models provider <target> <provider>` (or `default` to clear) updates host `model-roles.yaml` and reports the new selection; invalid provider, target, or missing profile refuses without editing the file | proof |
| provider-model-matrix | Providers define a model matrix selectable by group or profile | Invalid or incomplete provider selection | Model resolution refuses when `active_providers` at host or project level names an undefined provider, unknown group/profile, or provider missing a targeted slot, naming the file, selection, and what is missing | proof |
| provider-model-matrix | Providers define a model matrix selectable by group or profile | Displaying the active matrix and keeping profile sets working | `govkit models` prints active provider selections (group and per-profile) alongside each resolved slot's provider, model, and effort, while `profile_sets` and `active_set` continue to work unchanged | proof |

## Execution exceptions
- none

## Actions that need a yes
- none: all edits stay inside the `change/provider-model-matrix` branch and worktree; the owner's live `~/.config/govkit/model-roles.yaml` is not modified.

## Not included
- Changing the nine profile names, removing `researcher`, or renaming `executor`/`strong-executor` to `worker`/`strong-worker`.
- Changing how difficulty ratings pick a tier or which role uses which slot.
- Automatically rewriting `~/.config/govkit/model-roles.yaml` during install or tests.

## Parts affected
- `new: govkit/bin/lib/model-matrix-core.mjs`: Pure module owning `PROVIDER_GROUPS`, `providersOf`, `activeProvidersOf`, `matrixSlotsOf`, `applyActiveProvider`, and `formatActiveProviders` (no I/O) · used by: `govkit/bin/lib/models.mjs`, `govkit/bin/lib/config.mjs`, `tests/govkit/models.test.mjs`
- `govkit/bin/lib/config.mjs`: Allow and validate `providers` and `active_providers` in `govkit.yaml`, exposing resolved matrix slots · used by: `govkit/bin/lib/models.mjs`
- `govkit/bin/lib/models.mjs`: Wire host/project `providers` and `active_providers` into `hostSettings`, `projectSettings`, `modelsList`, and add `modelsProvider` · used by: `govkit/bin/govkit.mjs`, `tests/govkit/provider.test.mjs`
- `govkit/bin/govkit.mjs`: Add `models provider <target> <provider|default>` and `models provider default` dispatch and usage text · used by: CLI users, `tests/govkit/provider.test.mjs`
- `govkit/docs/hand-over.md`: Document `providers`, `active_providers`, precedence, and `govkit models provider` CLI · used by: owners configuring models
- `tests/govkit/models.test.mjs`: Unit tests for `model-matrix-core.mjs` · used by: fast test suite
- `tests/govkit/provider.test.mjs`: Integration and CLI tests for host/project matrix resolution, display, `profile_sets` compatibility, and `govkit models provider` · used by: fast test suite
- `tests/govkit/code-limits.txt`: Add line-count entry for `govkit/bin/lib/model-matrix-core.mjs` (and adjust `models.mjs`/`config.mjs`/`govkit.mjs` only if needed) · used by: `tests/govkit/code-limits.test.mjs`
- Evidence read: research `#444` (repo map of `models-core.mjs`, `models.mjs`, `config.mjs`, `govkit.mjs`, `yaml.mjs`, `capabilities/model-selection.md`, docs, and tests).

## What changes where

| Part | Where | What changes |
|---|---|---|
| `model-matrix-core.mjs` | new pure module | `PROVIDER_GROUPS`, `providersOf`, `activeProvidersOf`, `matrixSlotsOf`, `applyActiveProvider`, `formatActiveProviders` |
| `config.mjs` | `readConfig` | Allow `providers` and `active_providers` in `govkit.yaml`, validate via `model-matrix-core.mjs` |
| `models.mjs` | `hostSettings`, `projectSettings`, `modelsList`, `modelsProvider` | Merge `active_set` → `matrixSlots` → direct `tiers`/`workers`; display active providers; implement host switch |
| `govkit.mjs` | `models` dispatch & usage | Route `govkit models provider <target> <provider\|default>` and `govkit models provider default` |
| `govkit/docs/hand-over.md` | Models section | Document `providers`, `active_providers`, precedence, and `govkit models provider` |

## Kit text proof
not applicable: no kit cards, rules, preamble, or templates are changed.

## Research relied on
- `#444`: Mapped `models-core.mjs`, `models.mjs`, `config.mjs`, `govkit.mjs`, `yaml.mjs` (including the empty-map `{}` round-trip constraint), `capabilities/model-selection.md`, docs, and test files.

## Tasks

### Tests
- Pure provider-matrix validation and resolution (`providersOf`, `activeProvidersOf`, `matrixSlotsOf`, `applyActiveProvider`) · wrong group expansion, missing `researcher`→`executor` fallback, silent substitution on missing slot, or empty-map YAML write · in-process unit tests in `tests/govkit/models.test.mjs` · Task 1
- Host and project matrix resolution, precedence (`active_set` < groups < per-profile < direct overrides; project over host), invalid/incomplete refusals, and `modelsList` display · broken layer precedence or `profile_sets` regression · in-process tests in `tests/govkit/provider.test.mjs` · Task 2
- CLI `govkit models provider` switching, clearing, and no-write refusal on invalid input · corrupted host config or wrong CLI arity/dispatch · CLI subprocess tests in `tests/govkit/provider.test.mjs` · Task 3

### Documentation
- `govkit/docs/hand-over.md` · owners configuring models · user documentation · Document `providers` and `active_providers` YAML schema, precedence with `profile_sets` and direct overrides, and `govkit models provider` CLI · Task 4

### 1. Add pure provider-matrix module and unit tests
Realizes: Providers define a model matrix selectable by group or profile
Write: `new: govkit/bin/lib/model-matrix-core.mjs`, `tests/govkit/models.test.mjs`, `tests/govkit/code-limits.txt`
Read: `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/yaml.mjs`
Verify: command
Actions: none
- 1.1 `new: govkit/bin/lib/model-matrix-core.mjs`: Implement pure `PROVIDER_GROUPS`, `providersOf`, `activeProvidersOf`, `matrixSlotsOf`, `applyActiveProvider`, and `formatActiveProviders` with no I/O imports; `researcher` falls back to `executor` when omitted; `applyActiveProvider` deletes `active_providers` when empty.
- 1.2 `tests/govkit/models.test.mjs`: Add unit tests for valid matrix resolution (groups, per-profile override, `researcher` fallback, optional `provider` alias), invalid/incomplete refusals naming file, selection, and missing slot, and `applyActiveProvider` set/clear/clear-all/refuse.
- 1.3 `tests/govkit/code-limits.txt`: Add line-count entry for `govkit/bin/lib/model-matrix-core.mjs`.
Proof: `node --test tests/govkit/models.test.mjs tests/govkit/code-limits.test.mjs` passes with all new matrix unit tests green.
Where: a worker

### 2. Wire provider matrix into host/project config, resolution, display, and host switch
Realizes: Providers define a model matrix selectable by group or profile
Write: `govkit/bin/lib/config.mjs`, `govkit/bin/lib/models.mjs`, `tests/govkit/provider.test.mjs`, `tests/govkit/code-limits.txt`
Read: `new: govkit/bin/lib/model-matrix-core.mjs`, `govkit/bin/lib/models-core.mjs`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/config.mjs`: Allow and validate `providers` and `active_providers` in `govkit.yaml` using `model-matrix-core.mjs`, exposing `providers`, `activeProviders`, and `matrixSlots`.
- 2.2 `govkit/bin/lib/models.mjs`: Support `providers` and `active_providers` in `hostSettings` and `projectSettings` (merging `active_set` → `matrixSlots` → direct `tiers`/`workers`), print active provider selections in `modelsList`, and export `modelsProvider(ctx, {target, provider})`.
- 2.3 `tests/govkit/provider.test.mjs`: Add tests for host/project matrix resolution, precedence with `profile_sets` and direct overrides, invalid/incomplete refusals, `modelsList` output, and `modelsProvider` round-trip (including clearing last entry without leaving `{}`).
- 2.4 `tests/govkit/code-limits.txt`: Update limits for `config.mjs` or `models.mjs` only if needed.
Proof: `node --test tests/govkit/provider.test.mjs tests/govkit/launch.test.mjs tests/govkit/code-limits.test.mjs` passes.
Where: a worker

### 3. Add `govkit models provider` CLI subcommand and CLI tests
Realizes: Providers define a model matrix selectable by group or profile
Write: `govkit/bin/govkit.mjs`, `tests/govkit/provider.test.mjs`, `tests/govkit/code-limits.txt`
Read: `govkit/bin/lib/models.mjs`
Verify: command
Actions: none
- 3.1 `govkit/bin/govkit.mjs`: Dispatch `govkit models provider <target> <provider|default>` and `govkit models provider default` to `modelsProvider` and update usage text.
- 3.2 `tests/govkit/provider.test.mjs`: Add CLI tests running `govkit models provider` to switch groups and individual profiles, clear one target, clear all, verify `govkit models` output updates immediately, and verify invalid provider/target/missing-slot refuses without modifying the host file.
- 3.3 `tests/govkit/code-limits.txt`: Update limit for `govkit/bin/govkit.mjs` only if needed.
Proof: `node --test tests/govkit/provider.test.mjs tests/govkit/code-limits.test.mjs` passes.
Where: a worker

### 4. Update hand-over documentation for the provider matrix
Realizes: Providers define a model matrix selectable by group or profile
Write: `govkit/docs/hand-over.md`
Read: `new: govkit/bin/lib/model-matrix-core.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/govkit.mjs`
Verify: observation
Actions: none
- 4.1 `govkit/docs/hand-over.md`: Document `providers`, `active_providers`, precedence with `profile_sets` and direct overrides, and `govkit models provider` CLI usage under Models.
Proof: Inspect `govkit/docs/hand-over.md` against the implemented schema and CLI; run `node --test tests/govkit/models.test.mjs tests/govkit/provider.test.mjs`.
Where: a worker
Profile: strong-executor: Writes user-facing documentation wording.
