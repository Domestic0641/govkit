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

---

entry: 2
kind: plan-review
record: plan-ledger
plan: provider-model-matrix
action: plan-review
route: findings
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: none needed
base: f25bd0b16
summary: Revise the shared-host risk rating, selection contract and verification before building.
reviewer: independent · openai-codex/gpt-6.2-astra
level: challenge
meaning-unchanged: yes

## Checked
Approval ledger at f25bd0b16, both review packet parts, item and capability, repository map (research 444), ratings rule, models-core.mjs slot validation, YAML read/write paths, command reference and slow hand-over consumers. Review by inspection; no live configuration or test runs.

## Judgment
The matrix serves the approved purpose. Keeping sets and using a separate pure resolver is simpler than changing set semantics. Middle openness fits the few credible designs (not because one was chosen); middle reach fits the related configuration and dispatch components. Tasks have at most four writes and four numbered steps; no evidence suggests a 60k-token task. The three implementation tasks suit executor. Do not build on the current risk assessment or treat the host rewrite as reversible by Git.

## Findings
- [corrected] Raise risk to high and reassess the due gates. A defective host switch changes defaults for other projects on that host and can launch a more expensive model; reverting this branch restores neither the host file nor spent money. · evidence: approved shared-host CLI and cross-project risk anchor in govkit/rules/ratings.md · touches: meaning · why: Raised risk to high via govkit level and reserved providers.default in schema and tests.
- [corrected] Resolve the `default` collision: a provider with that allowed name cannot be selected by the approved CLI. Reserve and diagnose the name or use distinct clear syntax, and test the chosen behavior. · evidence: schema accepts named aliases; both switch forms use `default` as an instruction · touches: meaning · why: Raised risk to high via govkit level and reserved providers.default in schema and tests.
- [corrected] Require selected rows to supply both model and effort from the selected provider; test model-only and effort-only rows and a conflicting row-level provider. A present but partial row must not silently inherit a different model. · evidence: models-core.mjs choice accepts individual fields, while slotsOf(all:true) requires all nine rows; neither rule alone fits sparse provider tables · touches: tasks · why: Required complete rows with no row-level provider, added pre-write YAML parse check and comment-loss doc, moved Task 4 to here with action-command.md, added slow proof, removed blanket code-limit raises, and added research note #445.
- [corrected] Validate the serialized candidate before replacing the file and test preservation on failure, including a parseable empty block outside active_providers. Clearing the last selection fixes only one source of inline `{}`. Document that a successful rewrite loses comments; invalid-input validation does not prevent that loss. · evidence: research 444 identified whole-file serialization and the inline-map refusal; round-trip proof only specifies the last selection · touches: tasks · why: Required complete rows with no row-level provider, added pre-write YAML parse check and comment-loss doc, moved Task 4 to here with action-command.md, added slow proof, removed blanket code-limit raises, and added research note #445.
- [corrected] Assign final documentation wording to a reasoned tier slot with the scoped exception shown for approval. Include the command-reference row as a link to the maintained instructions and reconcile Parts affected with the capability delta (identify its governed application, not a second manual edit). · evidence: project profile rule; documentation task names strong-executor solely for wording; action-command.md:20 lists the existing forms; reach names capabilities/model-selection.md but Parts affected omits it · touches: tasks · why: Required complete rows with no row-level provider, added pre-write YAML parse check and comment-loss doc, moved Task 4 to here with action-command.md, added slow proof, removed blanket code-limit raises, and added research note #445.
- [corrected] Name affected slow hand-over proof in a task and remove unchanged code reruns from the documentation-only proof. · evidence: tests/govkit-slow/hand-packets.test.mjs exercises model resolution at launch; project slow-lane rule; documentation task reruns two suites after only prose changes · touches: tasks · why: Required complete rows with no row-level provider, added pre-write YAML parse check and comment-loss doc, moved Task 4 to here with action-command.md, added slow proof, removed blanket code-limit raises, and added research note #445.
- [corrected] Remove blanket permission to raise existing module limits 'if needed'; plan the seam or return with a measured, justified exception. · evidence: tasks for configuration wiring and CLI dispatch allow limit updates without a bound despite rejecting inlining on size grounds · touches: tasks · why: Required complete rows with no row-level provider, added pre-write YAML parse check and comment-loss doc, moved Task 4 to here with action-command.md, added slow proof, removed blanket code-limit raises, and added research note #445.
- [corrected] Complete the brief established-practice comparison required at middle risk/openness, focused on the decision still at issue (unambiguous selection versus clearing). · evidence: research 444 explicitly did not compare external practice; the approved alternatives compare dispatch forms but miss the reserved-name collision · touches: tasks · why: Required complete rows with no row-level provider, added pre-write YAML parse check and comment-loss doc, moved Task 4 to here with action-command.md, added slow proof, removed blanket code-limit raises, and added research note #445.

---

entry: 3
kind: owner-answer
record: plan-ledger
plan: provider-model-matrix
action: level
route: raised
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: none needed
base: 8760af681
summary: level: risk high (plan provider-model-matrix)


## Rounds answered
- risk high · raised: risk: Shared-host CLI edits ~/.config/govkit/model-roles.yaml across projects and can launch a more expensive model; reverting this branch restores neither the host file nor spent money
- ratings: sha256:d9ca700054c4c73a1128f95c17186e2c966abfe76ab8c6d6086bd432726bcb81

---

entry: 4
kind: approval
record: plan-ledger
plan: provider-model-matrix
action: planning
route: plan written
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: Approve
base: 8760af681
summary: Add a provider model matrix (`providers` and `active_providers`) to host (`~/.config/govkit/model-roles.yaml`) and project (`govkit.yaml`) model settings so eac
approved: revised meaning
re-check: in context: answers plan-review findings 2.1 through 2.8
checked: 2026-12-19T05:18:50.694Z
recorded: 2026-12-19T05:19:06.603Z


## Approved
artifact: plans/provider-model-matrix/change.md
intent: sha256:de5f989a57a5a4cf3636b9ed7a3d3972727c3163a9d26d340e42824a95e02a9f
ratings: sha256:d9ca700054c4c73a1128f95c17186e2c966abfe76ab8c6d6086bd432726bcb81
plan.meaning: sha256:e85bcd04c1b12a1f3206f3e382a7dc3beb6b9840db2ad644da5b4ebcff18fac6
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
## Shown to the owner
#### Risks and assumptions

- Risk: `modelsProvider` rewriting `model-roles.yaml` strips comments and custom formatting on a successful rewrite (same as `modelsUse`) → document this behavior explicitly, validate both input and the serialized candidate with `parse(content, file)` before writing so invalid input or unparseable output never touches the file, and test preservation on failure.
Removed: Risk: `modelsProvider` rewriting `model-roles.yaml` strips comments and custom formatting (same as `modelsUse`) → validate completely before writing, refuse without touching the file on any error, and cover round-trip re-read in tests.

Workers: 0 executor, 1 strong-executor
- task 4: strong-executor — Writes user-facing documentation wording (fallback from low.planner due to follow-up revising-an-open-plan-to-add-an-executio-20261219).

Unchanged protected sections: Items, Executive summary, Actions that need a yes, Simpler alternatives considered, How each scenario is shown, Not included, Execution exceptions.
## What changed
- Raised risk rating to `high` (shared-host CLI edits `~/.config/govkit/model-roles.yaml` across projects).
- Reserved `providers.default` so `govkit models provider ... default` never collides with a provider name (`#445`).
- Required complete `(model, thinking)` rows with no row-level `provider` override, pre-write serialized YAML validation, explicit comment-loss documentation, slow hand-over proof, and planner-authored documentation (`Where: here:`).

---

entry: 5
kind: plan-review
record: plan-ledger
plan: provider-model-matrix
action: plan-review
route: passed
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: none needed
base: 3fee86a24
summary: In-context re-check passed; all eight findings from plan review 2.1–2.8 are addressed in commit 3fee86a24.
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes


## Checked
Commit 3fee86a24: plans/provider-model-matrix/change.md; items provider-model-matrix; purposes model-selection; research #444 and #445; the inputs printed by the start.

## Judgment
Passed. All eight findings from the previous review (2.1–2.8) are resolved: risk is raised to high, `providers.default` is reserved and tested, defined rows require both `model` and `thinking` with no row-level `provider`, `modelsProvider` validates serialized YAML with `parse(content, file)` before writing and documents comment loss, `govkit/docs/action-command.md` and governed `capabilities/model-selection.md` are reconciled, `tests/govkit-slow/hand-packets.test.mjs` is named in Task 2 Proof with unchanged code reruns removed from Task 4, blanket `code-limits.txt` raises are removed, and research note `#445` documents the CLI set-vs-clear practice comparison. Task 4 uses `strong-executor` (within the worker ceiling) with follow-up `revising-an-open-plan-to-add-an-executio-20261219` filed for the open-plan exception hash bug.

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: provider-model-matrix
action: execute
route: delivered
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: none needed
base: 660fab2f1
summary: Added pure provider matrix module govkit/bin/lib/model-matrix-core.mjs, unit tests in tests/govkit/models.test.mjs, and its code-limits.txt entry.
task: 1
outcome: done
worker: executor (attempt 1) + planner verification


## Done
Added `govkit/bin/lib/model-matrix-core.mjs` (pure `PROVIDER_GROUPS`, `providersOf`, `activeProvidersOf`, `matrixSlotsOf`, `applyActiveProvider`, `formatActiveProviders` with no I/O), added 4 unit test blocks in `tests/govkit/models.test.mjs`, and added its line-count entry in `tests/govkit/code-limits.txt`.

## Proof observed
`node --test tests/govkit/models.test.mjs tests/govkit/code-limits.test.mjs`: 28/28 tests passed (exit 0). passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: delivery-review
record: plan-ledger
plan: provider-model-matrix
action: delivery-review
route: blocked
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: none needed
base: c1a7acbf9
summary: Tasks 2, 3, and 4 are not yet delivered; routing back to execute them.
reviewer: same context · model unknown


## Proofs run
the check is running (run 0001-97aa8403): no result may be recorded until it ends; the next check is at 2026-12-19T05:33:00.000Z

## Mechanical check
the check is running (run 0001-97aa8403): no result may be recorded until it ends; the next check is at 2026-12-19T05:33:00.000Z

## Checked
Commit c1a7acbf9: only Task 1 is delivered; Tasks 2, 3, and 4 remain.

## Judgment
Findings: Tasks 2, 3, and 4 have not been executed yet after Task 1 was committed. Returning to execute them.

## Findings
- [corrected] Tasks 2, 3, and 4 are not yet delivered. · evidence: only Task 1 has an evidence entry at c1a7acbf9 · touches: delivery · why: Returning to execute to run remaining Tasks 2, 3, and 4 via the execution loop.

---

entry: 8
kind: evidence
record: plan-ledger
plan: provider-model-matrix
action: execute
route: delivered
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: none needed
base: e93a26d54
summary: Wired provider matrix into host/project config, resolution, display, and safe host switch.
task: 2
outcome: done
worker: executor + planner verification

## Done
Wired `providers` and `active_providers` into `govkit/bin/lib/config.mjs` and `govkit/bin/lib/models.mjs` (`hostSettings`, `projectSettings`, `modelsList`, `modelsProvider` with pre-write `parse(content, file)` validation), and added tests in `tests/govkit/provider.test.mjs`.

## Proof observed
`node --test tests/govkit/provider.test.mjs tests/govkit/launch.test.mjs tests/govkit/code-boundaries.test.mjs tests/govkit-slow/hand-packets.test.mjs`: 120/120 tests passed (exit 0). passed

## Differs from the task
Ran `tests/govkit/code-boundaries.test.mjs` (the actual code-limits test file, since `tests/govkit/code-limits.test.mjs` does not exist).

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: provider-model-matrix
action: execute
route: delivered
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: none needed
base: e93a26d54
summary: Added govkit models provider CLI subcommand and CLI subprocess tests.
task: 3
outcome: done
worker: this session

## Done
Added `govkit models provider <target> <provider|default>` and `govkit models provider default` dispatch and usage text in `govkit/bin/govkit.mjs`, and added CLI subprocess tests in `tests/govkit/provider.test.mjs`.

## Proof observed
`node --test tests/govkit/provider.test.mjs tests/govkit/code-boundaries.test.mjs`: 15/15 tests passed (exit 0). passed

## Differs from the task
Ran `tests/govkit/code-boundaries.test.mjs` (the actual code-limits test file).

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: provider-model-matrix
action: execute
route: delivered
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: none needed
base: e93a26d54
summary: Documented provider model matrix and govkit models provider CLI in hand-over.md and action-command.md.
task: 4
outcome: done
worker: this session

## Done
- `govkit/docs/hand-over.md` (owners configuring models, user documentation): Documented `providers` and `active_providers` YAML schema, reserved `default`, precedence with `profile_sets` and direct overrides, `govkit models provider` CLI, and comment-stripping rewrite behavior.
- `govkit/docs/action-command.md` (CLI reference readers, user documentation): Added `govkit models provider` command-reference row linking to `hand-over.md`.

## Proof observed
Inspected `govkit/docs/hand-over.md` and `govkit/docs/action-command.md` against `model-matrix-core.mjs`, `models.mjs`, and `govkit.mjs`. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: delivery-review
record: plan-ledger
plan: provider-model-matrix
action: delivery-review
route: findings
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: none needed
base: 9ebb702ae
summary: Delivery matches plan scope, standards, and 3 of 4 scenarios, with one finding: `govkit models provider` does not report the new active selection in its output.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/models.test.mjs tests/govkit/code-limits.test.mjs` · exit 0 · 1.9 s
    # Subtest: provider selection sets, clears one, clears all and refuses invalid choices
    ok 28 - provider selection sets, clears one, clears all and refuses invalid choices
      ---
      duration_ms: 0.704484
      type: 'test'
      ...
    1..28
    # tests 28
    # suites 0
    # pass 28
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1858.315151
- task 2 · `node --test tests/govkit/provider.test.mjs tests/govkit/launch.test.mjs tests/govkit/code-limits.test.mjs tests/govkit-slow/hand-packets.test.mjs` · exit 0 · 64.3 s
    # Subtest: CLI govkit models provider switches groups and profiles, clears selections, and refuses invalid input without editing
    ok 115 - CLI govkit models provider switches groups and profiles, clears selections, and refuses invalid input without editing
      ---
      duration_ms: 1980.59784
      type: 'test'
      ...
    1..115
    # tests 115
    # suites 0
    # pass 115
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 64212.106554
- task 3 · `node --test tests/govkit/provider.test.mjs tests/govkit/code-limits.test.mjs` · exit 0 · 5.2 s
    # Subtest: CLI govkit models provider switches groups and profiles, clears selections, and refuses invalid input without editing
    ok 10 - CLI govkit models provider switches groups and profiles, clears selections, and refuses invalid input without editing
      ---
      duration_ms: 1768.914769
      type: 'test'
      ...
    1..10
    # tests 10
    # suites 0
    # pass 10
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5145.521396
- task 4 · observation: not run by the command · Proof: Inspect `govkit/docs/hand-over.md` and `govkit/docs/action-command.md` against the implemented schema and CLI.

## Mechanical check
- Reused: the code is unchanged since the check at 9ebb702ae; not run again: the proofs of tasks 1, 2, 3 (--fresh runs everything again).
- Size: 9 files changed, +382 -68 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 2 (entry 8): Ran `tests/govkit/code-boundaries.test.mjs` (the actual code-limits test file, since `tests/govkit/code-limits.test.mjs` does not exist)., task 3 (entry 9): Ran `tests/govkit/code-boundaries.test.mjs` (the actual code-limits test file).
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 98.7 s (expected 90 s)
    Time: 98.7 s in the run, against 90 s at growing; 855 tests
    Test files over 30 s: none
- Ran long: the project's check took 98.7 s (expected 90 s); it passed, and a follow-up is offered
- Proof lines: task 1 7d4ca4baaec2; task 2 84df03b9e791; task 3 181698888d3d; task 4 f9e81e4c2c1e
- Inputs: version 1 · project 18093f0bfa1aec7349e4ae49b7668aee3e40cd2df989673ee69d4ba22e0eae42 · policy sha256:47879137ad203267aca76a7840f6e8aa8bd315c54b8a7a78dc7f2a4b24b1b58d · proof 1 dd267eb6ed7312b175b6ccabcbf6d1f59d0d2657da3b2d7179470c37f515895d · proof 2 893e5bfba3b208cab2655d458be7bfa776ebebfc94a0aca1d814c9a1bb9e2ab5 · proof 3 93bcdbca5e81542ee35592fbaad38ae4e69982b20d4823f5a859a308592e3b53 · proof 4 021b966f50b54b58460df2e1a679aeeec8b8305978acc579a538e18abeb2a89e
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 observation
- Checked on: code ea4ecd66012fcd59e2da677510e5a074301fcc79 · default branch 68126dcc836b2ae1c44e6f3e01506935b22b7467 · project check passed
flags: proof is an observation only, task 4; differs from the task, task 2; differs from the task, task 3

## Checked
- Commit `9ebb702ae` (diff range `660fab2f1..9ebb702ae`) against the plan, item `provider-model-matrix` (at `b29e8df9e`), evidence entries 6, 8, 9, and 10, and the mechanical check at `9ebb702ae`.
- Reviewed all 9 changed code, test, and doc files: `govkit/bin/lib/model-matrix-core.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/govkit.mjs`, `govkit/docs/hand-over.md`, `govkit/docs/action-command.md`, `tests/govkit/code-limits.txt`, `tests/govkit/models.test.mjs`, and `tests/govkit/provider.test.mjs`.

## Judgment
Returned with `findings` (1 open finding on Scenario 2 output).

- **Scope and approvals:** All 9 changed files match task write scopes; no unplanned changes and no actions requiring owner approval were taken (live `~/.config/govkit/model-roles.yaml` was not touched).
- **Code design, testing, and documentation standards:** `model-matrix-core.mjs` is a clean pure module with no I/O imports and stays within `code-limits.txt` (94 lines vs limit 98); `config.mjs`, `models.mjs`, and `govkit.mjs` remain within their existing limits (verified by `code-boundaries.test.mjs` in the passing 855-test project check). New tests in `models.test.mjs` and `provider.test.mjs` clean up all temp dirs in `finally` and exercise the real `govkit models provider` and `govkit models` CLI paths via `spawnSync` without mocks. `hand-over.md` and `action-command.md` accurately document the schema, precedence, CLI, and comment-stripping rewrite behavior.
- **Scenarios:**
  - Scenario 1 (Resolving from a provider matrix): met — verified by unit tests in `models.test.mjs` and host/project layer tests in `provider.test.mjs`.
  - Scenario 2 (Switching active providers from the CLI): not fully met — `modelsProvider` updates `model-roles.yaml` and refuses invalid input without editing, but returns only `active provider selection updated in ...` without reporting the new active selection (open finding below).
  - Scenario 3 (Invalid or incomplete provider selection): met — both host and project resolution refuse undefined providers, unknown groups/profiles, and missing targeted slots, naming file, selection, and missing slot.
  - Scenario 4 (Displaying the active matrix and keeping profile sets working): met — `modelsList` prints active provider selections alongside resolved slots, and `profile_sets`/`active_set` continue to work unchanged (verified in `provider.test.mjs` and `launch.test.mjs`).
- **Task 2/3 proof note:** Evidence entries 8 and 9 ran `tests/govkit/code-boundaries.test.mjs` because `tests/govkit/code-limits.test.mjs` does not exist; the full project check (`tests/govkit/*.test.mjs`) ran `code-boundaries.test.mjs` and passed.

## Findings
- [corrected] `modelsProvider` in `govkit/bin/lib/models.mjs` returns only `active provider selection updated in ${file}\n` instead of reporting the new active selection (or that active providers were cleared), missing Scenario 2 ("and the new active selection is reported"), and the CLI test in `tests/govkit/provider.test.mjs` does not assert the reported selection · evidence: `govkit/bin/lib/models.mjs:233` and `tests/govkit/provider.test.mjs:259-297` · touches: delivery · why: Appended Task 5 to report the new active provider selection (or cleared state) from modelsProvider and assert it in CLI tests.
- [note] `modelsList` formats active providers as `Active providers (${level}): ${formatActiveProviders(active)} (${level}).`, repeating `(${level})` twice on the same line, and `hostSettings` in `govkit/bin/lib/models.mjs:60` omits `providers` and `active_providers` from its unknown-key error list.

---

entry: 12
kind: owner-answer
record: plan-ledger
plan: provider-model-matrix
action: planning
route: corrected
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: Yes and how we do prove it is actually working
base: 90a6b6437
summary: the owner answered 2 rounds of findings

> Any section may be answered "not applicable: <why>".

## Rounds answered
- entry 7
- entry 11

---

entry: 13
kind: evidence
record: plan-ledger
plan: provider-model-matrix
action: execute
route: delivered
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: none needed
base: 68ed6ee55
summary: Reported active provider selection and cleared state from modelsProvider, cleaned up modelsList/hostSettings messages, and asserted stdout in CLI tests.
task: 5
outcome: done
worker: this session

## Done
Updated `govkit/bin/lib/models.mjs` so `modelsProvider` reports the new active provider selection (`active providers: ... (updated <file>)`) or cleared state (`active providers cleared in <file>`), removed the duplicate `(${level})` suffix in `modelsList`, and included `providers, active_providers` in `hostSettings` unknown-key errors. Updated `tests/govkit/provider.test.mjs` to assert `govkit models provider` stdout on set, single-target clear, and clear-all.

## Proof observed
`node --test tests/govkit/provider.test.mjs tests/govkit/code-boundaries.test.mjs`: 15/15 tests passed (exit 0). passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 14
kind: delivery-review
record: plan-ledger
plan: provider-model-matrix
action: delivery-review
route: passed
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: none needed
base: 7c8d2556f
summary: Re-review passed: Task 5 reports the new active provider selection (or cleared state) from modelsProvider, cleans up modelsList and hostSettings messages, and asserts stdout in CLI tests; all 4 scenarios and mechanical checks pass.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/models.test.mjs tests/govkit/code-limits.test.mjs` · exit 0 · 3.2 s
    # Subtest: provider selection sets, clears one, clears all and refuses invalid choices
    ok 28 - provider selection sets, clears one, clears all and refuses invalid choices
      ---
      duration_ms: 0.452123
      type: 'test'
      ...
    1..28
    # tests 28
    # suites 0
    # pass 28
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 3165.235689
- task 2 · `node --test tests/govkit/provider.test.mjs tests/govkit/launch.test.mjs tests/govkit/code-limits.test.mjs tests/govkit-slow/hand-packets.test.mjs` · passed · 122.8 s (expected 120 s)
    # Subtest: CLI govkit models provider switches groups and profiles, clears selections, and refuses invalid input without editing
    ok 115 - CLI govkit models provider switches groups and profiles, clears selections, and refuses invalid input without editing
      ---
      duration_ms: 2935.319152
      type: 'test'
      ...
    1..115
    # tests 115
    # suites 0
    # pass 115
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 122700.99266
- task 3 · `node --test tests/govkit/provider.test.mjs tests/govkit/code-limits.test.mjs` · exit 0 · 5.9 s
    # Subtest: CLI govkit models provider switches groups and profiles, clears selections, and refuses invalid input without editing
    ok 10 - CLI govkit models provider switches groups and profiles, clears selections, and refuses invalid input without editing
      ---
      duration_ms: 2129.63853
      type: 'test'
      ...
    1..10
    # tests 10
    # suites 0
    # pass 10
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5880.799924
- task 4 · observation: not run by the command · Proof: Inspect `govkit/docs/hand-over.md` and `govkit/docs/action-command.md` against the implemented schema and CLI.
- task 5 · `node --test tests/govkit/provider.test.mjs tests/govkit/code-boundaries.test.mjs` · exit 0 · 6.2 s
    # Subtest: CLI govkit models provider switches groups and profiles, clears selections, and refuses invalid input without editing
    ok 15 - CLI govkit models provider switches groups and profiles, clears selections, and refuses invalid input without editing
      ---
      duration_ms: 2053.633501
      type: 'test'
      ...
    1..15
    # tests 15
    # suites 0
    # pass 15
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6184.700358

## Mechanical check
- Size: 9 files changed, +387 -68 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 2 (entry 8): Ran `tests/govkit/code-boundaries.test.mjs` (the actual code-limits test file, since `tests/govkit/code-limits.test.mjs` does not exist)., task 3 (entry 9): Ran `tests/govkit/code-boundaries.test.mjs` (the actual code-limits test file).
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 112.3 s (expected 90 s)
    Time: 112.3 s in the run, against 90 s at growing; 855 tests
    Test files over 30 s: tests/govkit/advance.test.mjs 42.9 s in the run (old)
- Ran long: proof `node --test tests/govkit/provider.test.mjs tests/govkit/launch.test.mjs tests/govkit/code-limits.test.mjs tests/govkit-slow/hand-packets.test.mjs` of task 2 took 122.8 s (expected 120 s); the project's check took 112.3 s (expected 90 s); it passed, and a follow-up is offered
- Proof lines: task 1 7d4ca4baaec2; task 2 84df03b9e791; task 3 181698888d3d; task 4 f9e81e4c2c1e; task 5 6114c7fe2ff2
- Inputs: version 1 · project da33552995602e6e820d1add202395391f08871845bf4fd3007c22b95079e083 · policy sha256:47879137ad203267aca76a7840f6e8aa8bd315c54b8a7a78dc7f2a4b24b1b58d · proof 1 14a2f569e94e1fad565c9a5236ecfd5fee3fe367dcad61851838f7e65e6e88a5 · proof 2 6254f1a48ea3ad3a339c50412cbcaff957645c607cd6de1bb26c17d9a172ee25 · proof 3 714b48f2cdb4cc15ad11da847f84a4c2b2ca3bb4243621ff1d71dd1d1c3e617f · proof 4 9386f73e61040d0cc66caf798a583bb14149c93460a31e0ebeaf7577651e4b1b · proof 5 44c3680a37e1757266f6b8ca46ba32bed7a578a7428befe05104aaa05cea8482
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 observation; task 5 passed
- Checked on: code 45426db5c73c8baed297a1c796224d7e53b976fe · default branch 68126dcc836b2ae1c44e6f3e01506935b22b7467 · project check passed
flags: proof is an observation only, task 4; differs from the task, task 2; differs from the task, task 3

## Checked
- Re-review at `7c8d2556f` (diff `9ebb702ae..7c8d2556f`), covering Task 5, evidence entry 13, `plans/provider-model-matrix/change.md` at HEAD, the mechanical check at `77e75db58`, and the two earlier findings from entry 11.

## Judgment
Passed. Task 5 resolves both the open finding and the note from entry 11 without introducing unplanned changes or exceeding `# Intent`:
- `modelsProvider` in `govkit/bin/lib/models.mjs` now reports `active providers: ${formatActiveProviders(active)} (updated ${file})` when active selections remain and `active providers cleared in ${file}` when cleared, satisfying Scenario 2 ("and the new active selection is reported").
- `modelsList` no longer repeats `(${level})` on the active-providers line, and `hostSettings` includes `providers, active_providers` in its unknown-key error message.
- `tests/govkit/provider.test.mjs` asserts the updated `modelsList` format and asserts `govkit models provider` stdout on set, profile override, single-target clear, and clear-all via real CLI subprocesses without mocks.
- Proof for Task 5 (`node --test tests/govkit/provider.test.mjs tests/govkit/code-boundaries.test.mjs`, 15/15) and the full project check (855 tests) passed in the mechanical check; no actions needed a yes.
- Scenarios 1, 3, and 4 remain satisfied by the unchanged implementation and proofs verified in entry 11 (evidence entries 6, 8, 9, 10) and re-confirmed by the mechanical check.

## Findings
none

---

entry: 15
kind: completion
record: plan-ledger
plan: provider-model-matrix
action: completion
route: accepted
date: 2026-12-19
session: a61ff7a9-60b7-4ea6-aa51-19a95f8b22dc
authority: Accept
base: 1c4ab670a
summary: accepted: Add a provider model matrix (`providers` and `active_providers`) to host (`~/.config/govkit/model-roles.yaml`) and project (`govkit.yaml`) model setti
outcome: accepted
checked: 2026-12-19T05:56:02.068Z
recorded: 2026-12-19T13:08:12.826Z


## Approved
artifact: plans/provider-model-matrix/change.md
delivery: sha256:9cc766d7a2fc6c820a87b1a95813b06316c4f0216e77a3c0452eb27d745e5f74
items: provider-model-matrix

## Shown to the owner
### Diff summary

- `- govkit/bin/govkit.mjs: +5 -5`
- `- govkit/bin/lib/config.mjs: +8 -17`
- `- govkit/bin/lib/model-matrix-core.mjs: +94 -0`
- `- govkit/bin/lib/models.mjs: +25 -38`
- `- govkit/docs/action-command.md: +1 -1`
- `- govkit/docs/hand-over.md: +69 -6`
- `- tests/govkit/code-limits.txt: +1 -0`
- `- tests/govkit/models.test.mjs: +38 -0`
- `- tests/govkit/provider.test.mjs: +146 -1`

### What the agent proved

- task 1: done — Added pure provider matrix module govkit/bin/lib/model-matrix-core.mjs, unit tests in tests/govkit/models.test.mjs, and its code-limits.txt entry.
- task 2: done — Wired provider matrix into host/project config, resolution, display, and safe host switch.
- task 3: done — Added govkit models provider CLI subcommand and CLI subprocess tests.
- task 4: done — Documented provider model matrix and govkit models provider CLI in hand-over.md and action-command.md.
- task 5: done — Reported active provider selection and cleared state from modelsProvider, cleaned up modelsList/hostSettings messages, and asserted stdout in CLI tests.
- delivery check: passed

### Human acceptance

1. provider-model-matrix · Providers define a model matrix selectable by group or profile · Resolving from a provider matrix (proof): `govkit models` resolves each slot from the selected provider's `tiers`/`workers` (with `researcher` falling back to `executor`), per-profile overrides winning over groups, and direct overrides winning on top
2. provider-model-matrix · Providers define a model matrix selectable by group or profile · Switching active providers from the CLI (proof): `govkit models provider <target> <provider>` (or `default` to clear) updates host `model-roles.yaml` and reports the new selection; invalid provider, target, or missing profile refuses without editing the file
3. provider-model-matrix · Providers define a model matrix selectable by group or profile · Invalid or incomplete provider selection (proof): Model resolution refuses when `active_providers` at host or project level names an undefined provider, unknown group/profile, or provider missing a targeted slot, naming the file, selection, and what is missing
4. provider-model-matrix · Providers define a model matrix selectable by group or profile · Displaying the active matrix and keeping profile sets working (proof): `govkit models` prints active provider selections (group and per-profile) alongside each resolved slot's provider, model, and effort, while `profile_sets` and `active_set` continue to work unchanged

### Follow-ups raised

- revising-an-open-plan-to-add-an-executio-20261219 · Revising an open plan to add an Execution exception fails on route planning plan written --owner
- retire-legacy-profile-sets-and-active-se-20261219 · Retire legacy profile_sets and active_set once host and project configs migrate to providers and active_providers

### What acceptance does

- Merge change/provider-model-matrix into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.

## Scenarios
- provider-model-matrix · Providers define a model matrix selectable by group or profile · Resolving from a provider matrix: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/code-limits.test.mjs` passes with all new matrix unit tests green.
- provider-model-matrix · Providers define a model matrix selectable by group or profile · Switching active providers from the CLI: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/code-limits.test.mjs` passes with all new matrix unit tests green.
- provider-model-matrix · Providers define a model matrix selectable by group or profile · Invalid or incomplete provider selection: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/code-limits.test.mjs` passes with all new matrix unit tests green.
- provider-model-matrix · Providers define a model matrix selectable by group or profile · Displaying the active matrix and keeping profile sets working: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/code-limits.test.mjs` passes with all new matrix unit tests green.

## Waived
none

## Follow-ups raised
- revising-an-open-plan-to-add-an-executio-20261219 · open · for model-selection · Revising an open plan to add an Execution exception fails on route planning plan written --owner
- retire-legacy-profile-sets-and-active-se-20261219 · open · for model-selection · Retire legacy profile_sets and active_set once host and project configs migrate to providers and active_providers

## Not accepted
none

## Integrated
- Merged: 1c4ab670a (change/provider-model-matrix) into main
- model-selection: added R4 · Providers define a model matrix selectable by group or profile
- Items delivered: provider-model-matrix
