# Select models from a provider matrix by role group or profile

## Why
Today, switching providers across planners, reviewers, and workers requires duplicating whole `profile_sets` for every combination of providers. Pairing different providers for cross-model planning and review means maintaining combinatorial copies instead of defining each provider's models once.

## What changes
- Host and project model settings can define a provider matrix: each named provider maps the existing profiles (`executor`, `strong-executor`, `low`/`medium`/`high` `planner`/`reviewer`, and optionally `researcher`, which defaults to that provider's `executor` when omitted) to a model and effort.
- Active selection chooses which provider runs all planners, all reviewers, all workers, or any individual profile, with per-profile selections overriding group selections and direct slot overrides still winning on top.
- A `govkit models` command switches active providers by role group or individual profile in the host config without hand-editing YAML, and `govkit models` displays the active provider selections alongside resolved slots.
- Existing `profile_sets` and `active_set` configurations continue to work unchanged.

## You will see
- `govkit models` shows the active provider selections (by group and any per-profile overrides) and each resolved slot's provider, model, and effort.
- Switching all planners or all reviewers to another provider (or overriding one profile like `high.reviewer`) takes one command and immediately changes what `govkit models` resolves, while unknown providers or missing profile entries are refused without editing the file.

## Not included
- Changing the nine profile names, removing `researcher`, or renaming `executor`/`strong-executor` to `worker`/`strong-worker` (tracked as a separate follow-up).
- Changing how difficulty ratings pick a tier (`low`, `medium`, `high`) or which role uses which slot (for example, `delivery-reviewer` continuing to use the tier's `planner` slot).
- Automatically rewriting `~/.config/govkit/model-roles.yaml` during install or tests (migrating the owner's host config to the new 3-provider matrix is handled explicitly on the owner's go-ahead).

## Depends on
none

## Capability: model-selection

### Added requirements

#### Requirement: Providers define a model matrix selectable by group or profile
The owner can define each provider's model and effort for the profiles and choose the active provider for all planners, all reviewers, all workers, or any individual profile.

##### Scenario: Resolving from a provider matrix
- WHEN host or project settings define named providers mapping profiles (`executor`, `strong-executor`, `low`/`medium`/`high` `planner`/`reviewer`, and optionally `researcher`) to a model and effort, and name an active provider selection by role group (planners, reviewers, workers) and/or individual profile
- THEN each selected slot resolves to that provider's model and effort for the slot (with `researcher` falling back to that provider's `executor` when `researcher` is omitted), individual profile selections override group selections, and direct top-level slot overrides at the same level win over the matrix

##### Scenario: Switching active providers from the CLI
- WHEN the owner runs the `govkit models` provider-switching command to set the active provider for all planners, all reviewers, all workers, or an individual profile (or to clear an active selection)
- THEN the host's `model-roles.yaml` is updated and the new active selection is reported; naming an unknown provider, an unknown group or profile, or a provider that has no entry for a targeted profile (other than `researcher` falling back to `executor`) is refused without changing the file

##### Scenario: Invalid or incomplete provider selection
- WHEN an active provider selection at host or project level names an undefined provider, an unknown group or profile, or a provider missing an entry for a targeted profile (other than `researcher` falling back to `executor`)
- THEN model resolution refuses, naming the file, the invalid selection, and what is missing, without silently substituting another provider or model

##### Scenario: Displaying the active matrix and keeping profile sets working
- WHEN the owner runs `govkit models`
- THEN the output names the active provider selections (group and per-profile) alongside each resolved slot's provider, model, and effort, and existing `profile_sets` and `active_set` configurations continue to work unchanged

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-19
- session: bae7b744-f55b-4add-b800-23bb40061f02
- authority: Yes
- base: b29e8df9e76500dc2815970299d2c0bb1da9a51a
- summary: Define per-provider models for the profiles and select active providers by role group or individual profile
- status: wanted
- note: Owner's initial host matrix (8 rows per provider, researcher falls back to executor): OpenAI/pi (Terra 6.1 medium for executor, Sol 6.2 low for strong-executor, Sol 6.2 medium for low.*, Astra 6.3 low for medium.*, Astra 6.3 medium for high.*), Claude (Haiku 5.5 medium for executor, Sonnet 5.5 medium for strong-executor, Opus 5.5 low for low.*, Opus 5.5 medium for medium.* & high.planner, Opus 5.5 high for high.reviewer), Gemini/antigravity (Helium low for executor, Helium medium for strong-executor, Neon low for low.*, Neon medium for medium.* & high.planner, Neon high for high.reviewer).
