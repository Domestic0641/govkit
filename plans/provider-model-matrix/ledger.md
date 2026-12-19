# Plan ledger: provider-model-matrix
phase1-ratings: risk=middle openness=middle reach=middle

---

entry: 1
kind: approval
record: plan-ledger
plan: provider-model-matrix
action: planning
route: plan written
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: Yes
base: ddb3dd3ce
summary: Add a provider model matrix (`providers` and `active_providers`) to host (`~/.config/govkit/model-roles.yaml`) and project (`govkit.yaml`) model settings so eac
approved: meaning
checked: 2026-12-19T05:10:34.904Z
recorded: 2026-12-19T05:12:41.684Z


## Approved
artifact: plans/provider-model-matrix/change.md
intent: sha256:de5f989a57a5a4cf3636b9ed7a3d3972727c3163a9d26d340e42824a95e02a9f
ratings: sha256:fd4fea30fe09414a7fa405864a1b1011e62cff27919a1e4b32908f4c14bc12e3
plan.meaning: sha256:ed383e5762896fb0007fd8b5a7f0b359936e60c913503eb84dbc8d5d88c792bc
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
## Shown to the owner
### How it will be built

- Add a provider model matrix (`providers` and `active_providers`) to host (`~/.config/govkit/model-roles.yaml`) and project (`govkit.yaml`) model settings so each provider's models are defined once and selected by role group (`planners`, `reviewers`, `workers`) or individual profile.
- Add `govkit models provider <target> <provider|default>` (and `govkit models provider default` to clear all) to switch active providers in the host config without hand-editing YAML, and display active provider selections in `govkit models`.
- Keep existing `profile_sets`, `active_set`, direct `tiers`/`workers` overrides, and worker ceiling checks working unchanged.
- Left out: renaming profiles, changing rating-to-tier mapping, or modifying the owner's live `~/.config/govkit/model-roles.yaml`.

### Simpler alternatives considered

- Supporting `providers`/`active_providers` only in host config (not project `govkit.yaml`): rejected because the approved item explicitly requires both host and project model settings.
- Inlining matrix logic into `models-core.mjs` and `models.mjs`: rejected because both files are near their `code-limits.txt` limits and a dedicated pure `model-matrix-core.mjs` gives the matrix boundary one clear owner (`code-design` rules 1–2).

### Not included

- Changing the nine profile names, removing `researcher`, or renaming `executor`/`strong-executor` to `worker`/`strong-worker`.
- Changing how difficulty ratings pick a tier or which role uses which slot.
- Automatically rewriting `~/.config/govkit/model-roles.yaml` during install or tests.

### Risks and assumptions

- Assumes: `renderReadableYaml` output for `providers` and `active_providers` parses back cleanly with `parseReadableYaml` and `inlineMapAt` as long as empty maps are omitted (checked: research `#444` inspected `yaml.mjs` and `models-core.mjs:22–26`).
- Risk: `modelsProvider` rewriting `model-roles.yaml` strips comments and custom formatting (same as `modelsUse`) → validate completely before writing, refuse without touching the file on any error, and cover round-trip re-read in tests.
- Risk: Existing `profile_sets`, `active_set`, or worker ceiling checks could regress → keep `resolveSlotsFrom` and `exceedsWorkerCeiling` contracts unchanged and run `models.test.mjs`, `provider.test.mjs`, and `launch.test.mjs`.

Workers: 0 executor, 1 strong-executor
- task 4: strong-executor — Writes user-facing documentation wording.

### The ratings

- Risk: middle: Affects model selection and config validation across all hand-overs, preserves profile_sets and worker ceiling checks, reversible via git
- Openness: middle: YAML schema, CLI subcommand, and precedence rules with profile_sets and direct overrides are settled in the plan
- Reach: middle: Touches new model-matrix-core.mjs, config.mjs, models.mjs, govkit.mjs, capabilities/model-selection.md, docs/hand-over.md, and tests

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
