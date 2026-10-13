# Execution evidence — adopt-qualified-openspec-upgrade

## Execution state

Execution started from reviewed plan `5128d1bb271349bb4273fed6c5ed014895b21a4e` on `change/adopt-qualified-openspec-upgrade`. The owner requested execution and then approved leaving `.pi/git/.gitignore` untouched and outside checkpoints. A1 supplies the bounded external effects. No global installation, PATH, release, tag, host activation or real consumer project was changed.

Delivery is partial. Strict validation exposed [Review Finding 1](findings.md#review-finding-1--the-upgrade-guard-delta-fails-strict-1141-validation). The owner approved correction; Change Update checkpoint `dce0a5d8` passed bounded Plan Review and execution resumed. No acceptance or independent delivery review has occurred.

## Automated Evidence 1: Source contract and runtime agree

- Task 1.1: produced a manifest pinning `@fission-ai/openspec@1.14.1` and its npm lock in a temporary directory with `npm install --package-lock-only --ignore-scripts --no-audit --no-fund`. Copied them into `.openspec-kit/config/openspec-runtimes/1.14.1/`; recomputed both SHA-256 digests and matched the descriptor. The 1.8.0 descriptor files have no diff.
- Task 1.2: changed the source contract's required version, descriptor path and generated shape revision; immediately ran `./osgk runtime prepare --approve`. Ready generation: `1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc`. The original 1.8.0 generation remains present.
- Fresh `node .openspec-kit/bin/openspec-preflight.mjs --change adopt-qualified-openspec-upgrade` reported ready, exact `@fission-ai/openspec@1.14.1`, healthy Doctor, package schema/templates, all change-dependent checks passed, and correct non-primary Git placement. No structured-contract field needed changing.
- `./osgk runtime exec -- validate --specs --strict --json`: all 23 accepted specs passed, with no issues.
- `./osgk runtime exec -- validate adopt-qualified-openspec-upgrade --strict --json`: failed on the upgrade-guard requirement's >500-character warning. Task 1.5 remains incomplete.
- Initial `node --test tests/openspec-preflight.test.mjs tests/openspec-runtime.test.mjs tests/distribution-boundary.test.mjs`: 20 passed, 23 failed, 1 skipped. The failures are preflight fixtures supplying 1.8.0 while inheriting the switched source contract's required 1.14.1 version. This is baseline diagnosis before task 1.3, not passing evidence. Agent-action runtime tests have not run.

Source/runtime agreement is supported within this Linux checkout; focused-test and documentation reconciliation remain pending.

## Automated Evidence 2: Generated workflows match 1.14.1

Ran public `update --force` through `./osgk runtime exec`, with isolated `XDG_CONFIG_HOME` and `CODEX_HOME` and only the tracked `.openspec-kit/config/openspec-generation/openspec/config.json` copied into the isolated OpenSpec configuration root. Result: Codex updated to 1.14.1. No new Pi integration was initialized.

The generated diff was inspected in full. All ten existing skills changed; the inventory remains exactly:

| Skill | Notable generated change |
| --- | --- |
| `openspec-apply-change` | Uses returned `sourcePath` and one-based `line`, verifies the checkbox before editing, refreshes progress; distinguishes missing artifacts from tracking repair and recommends review/verification on completion. |
| `openspec-archive-change` | Expands advisory verification handling and preserves archive-owned checks and confirmation. |
| `openspec-continue-change` | Adds project inspection before drafting and keeps critically unclear inputs as a stop. |
| `openspec-explore` | Clarifies read-only exploration, scoped capture confirmation, planning discovery, durable capability inspection and explicit implementation handoff. |
| `openspec-ff-change` | Adds relevant-project inspection before drafting. |
| `openspec-new-change` | Adds explicit invocation aliases and root admission. |
| `openspec-propose` | Adds relevant-project inspection and distinguishes findings from assumptions before planning. |
| `openspec-sync-specs` | Strengthens delta handling and synchronization guidance. |
| `openspec-update-change` | Clarifies concrete-file edits and confirmed new children under populated glob artifacts. |
| `openspec-verify-change` | Uses CLI task tracking, distinguishes not applicable from not verified, and checks removal/rename meaning without treating missing evidence as a pass. |

All skills now report `generatedBy: "1.14.1"`; bare `openspec` commands remain. Generation changed only the ten `.agents/skills/openspec-*/SKILL.md` files, with no `.codex/skills` or `.pi/skills` output and no hand edits. Shared changes include root checks, store-scoped schemas and invocation aliases.

This change's own 1.14.1 Apply returns exact task source paths and lines. Tasks 1.1, 1.2, 2.1 and 2.2 are updated at those returned locations, with refreshed CLI progress recorded below. This smoke check is not a substitute for the planned fresh agent sessions.

## Automated Evidence 3: Installer transaction and old-consumer refusal

Pending: release trigger, guard implementation, candidate and scratch-project proofs. No release assets have been downloaded and no candidate has been built.

## Automated Evidence 4: Fresh-session lifecycle on Linux and Windows

Pending: no fresh Pi or Codex proof session has been launched. Windows connection details remain outstanding; Windows evidence is open, not passed.

## Human Acceptance 1

Pending independent Change Review and owner acceptance.

## Writing reconciliation

Execution-owned targets: this evidence record (runtime observations, generated-skill inventory and limitations), for maintainers verifying partial delivery. Review-owned targets: `findings.md` and the owner correction briefing, for the owner deciding the correction route. The same-context rewrite replaced chronology-heavy drafts with results first, separated passing accepted-spec validation from the failing change validation, and retained exact commands, versions, warning and scope boundaries. The generated skills are upstream output and were not rewritten. No protected plan text was edited.

Apply refresh confirmed 4/20 tasks complete, 16 remaining, with all four selected task IDs now `done: true`. `git diff --check` was clean before record finalization.

## Resumed execution after Review Finding 1

- The owner replied "yes" to Change Update → bounded Plan Review → resume Execute. The correction and review return are preserved in `findings.md`; the reviewed `dce0a5d8` identity remains immutable.
- Repeated strict 1.14.1 validation: all 23 accepted specs and this change pass, with no issues. This supersedes the task-1.5 failure without changing the earlier observation.
- Runtime-source inspection found no version hard-coding in preflight or runtime preparation. Preflight legacy fixtures now explicitly pin their own older-kit 1.8.0 contract rather than inheriting the source pin. Source Pi Bash test expectations now require 1.14.1. Remaining 1.8.0 references under kit/scripts/tests are the retained descriptor, older-kit docs, historical tags or synthetic/historical fixtures.
- Final focused command: `node --test tests/openspec-preflight.test.mjs tests/openspec-runtime.test.mjs tests/distribution-boundary.test.mjs tests/osgk-updater.test.mjs tests/osgk-release-bundle.test.mjs`: 86 passed, 0 failed, 1 platform skip. Source descriptor qualification and synthetic legacy preflight protections remain active.
- `node --test tests/agent-action-runtime.test.mjs` cannot start: `ERR_MODULE_NOT_FOUND` for this worktree's declared `@earendil-works/pi-coding-agent` dependency. No dependency was installed or borrowed from another checkout. Task 1.3 remains open; the passing focused suites do not close this gap.

### Upgrade guard implementation and checks

The existing updater owns one new pre-transformation callback in its isolated upgrade worktree. The CLI passes the already-qualified incoming shared runtime; installed version is read from the target's immutable base commit. Legacy incoming bundles and install retain their original route. Same-version input makes no validator call. Strict validation consumes per-spec validity and issues; inconsistent, unreadable or unlaunchable results refuse fail-closed. Refusals preserve `installedVersion`, `requiredVersion`, `failingSpecs` (when present), `remediation.action` and the existing retained `worktree`/`branch` fields through `updaterFailureResult`.

The focused updater suite (29 checks including nested checks, all passed) exercises valid/empty/same-version/legacy results, exact failing spec and issues, malformed/failed output, callback-before-write timing and exactly one callback, unchanged active branch/HEAD/files/install-state, and retained-worktree reporting. Existing upgrade success and install tests still pass. A real 1.14.1 CLI observation with an empty scratch spec root returned an empty, passing result (exit 0), preserving no-spec upgrade usability. Real published-predecessor upgrade proofs remain pending.

Release bundles now derive `openSpec` from the committed contract and report `integrationRevision: openspec-1.14.1/codex-custom-v1`; the existing committed-candidate release test asserts both values and passes.

Minimum-sufficiency reconciliation: retained the existing updater transaction, package resolver and failure reporting. Added only the one guard callback and bounded structured-result check needed before incoming writes. Rejected a migration command, second runtime resolver, state receipt or validation inside the twice-run final preflight. Tests reuse the existing suite and one small transaction fixture for the named unchanged-target refusal risk; no new harness or registry.

### Documentation delivery and rewrite reconciliation

Targets and readers: root `README.md` generated-integration paragraph, `.openspec-kit/README.md` prerequisites and `docs/toolkit-setup.md` runtime paragraph orient maintainers/users to source 1.14.1 versus older-kit 1.8.0; `.openspec-kit/docs/openspec-integration.md` runtime, regeneration and invocation sections guide runtime operators; `.openspec-kit/docs/install-or-upgrade.md` prerequisites, Step 5 and recovery sections guide upgrade operators.

Same-context rewrite simplified each version statement, replaced the generation prose with the observed four-step isolated public-update path, and separated source selection, Codex discovery-only qualification and supported invocation. The refusal text leads with the coded result and exact fields, then preparation and unchanged-target/recovery boundaries. Precise command, identifiers, legacy installation instructions and authority/activation stops were retained. Readback agrees with actual commands and result fields; local Markdown link destinations in all five documents exist. No plan ambiguity or protected-meaning expansion was introduced.

Checkpoint route for the candidate: source mutation owner Execute, new `execute:` working commit following reviewed `dce0a5d8`; include only the run-owned implementation/config/generated skills/docs/tests/tasks/evidence plus the exact incoming Review-owned bounded return in `findings.md`. Exclude `.pi/git/.gitignore`. The checkpoint is partial delivery for the plan-required local candidate, not completed delivery or acceptance. Once the bundle embeds this identity it must remain immutable, with later evidence carried in a linked Execute successor. No release, Git tag, publication or host activation is authorized.
