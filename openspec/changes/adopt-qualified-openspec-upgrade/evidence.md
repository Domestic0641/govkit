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

Completed Linux candidate and published-predecessor upgrade proofs are recorded below. Earlier implementation-only observations remain historical.

## Automated Evidence 4: Fresh-session lifecycle on Linux and Windows

Fresh Linux Codex discovery passed. Fresh Linux Pi runtime selection passed, but the lifecycle journey stopped at creation admission; see the results below. Windows connection details remain outstanding; Windows evidence is open, not passed.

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

## Candidate and real Linux upgrade proofs

Task 3.4: built local candidate `v2.0.1` from immutable source checkpoint `7fc9a9039491fd21cde34f9fd01d76428db6c48b`. This label is not a created Git tag or published release. Bundle SHA-256: `9239ae65583539bfd6f137ccf059c07786a88c091b62b9490463c40f9ecd3c04`; manifest SHA-256: `2331d5b2dab3b06efb71d423f4f6cf0af96d25f286acafc4b4571732cd4e898b`. Downloaded and verified the published `v2.0.0` and `v1.17.0` bundles within A1.

Task 3.5: installed published `v2.0.0` in a remote-less scratch repository with valid accepted specifications, then used the documented candidate upgrade route. Result: `prepared`, branch `osgk/upgrade-2.0.1-fa78c5`, worktree `/tmp/osgk-upgrade-RRc3BN`, commit `a1f102e59e4c52e934f66c648260208807775c05`, regenerated ten 1.14.1 skills. Fresh bootstrap preflight in that worktree reports `ready`, exact 1.14.1, and healthy Doctor; it does not grant lifecycle mutation permission. The active target remains on `main` at `3abb592bb773ecf03abeaca400d1bde7e6d7eb67`; branch, HEAD, status and hashes of all 142 target files are unchanged.

Task 3.6: a second published-v2.0.0 target contains accepted spec `sample`, which passes strict 1.8.0 but fails strict 1.14.1 on the >500-character requirement warning. Candidate upgrade refused with `incoming-spec-validation-failed`, installed version `1.8.0`, required version `1.14.1`, spec `sample`, the exact warning and separate governed-preparation remediation. It retained branch `osgk/upgrade-2.0.1-a3b944` and worktree `/tmp/osgk-upgrade-AQmXyQ`. Active target `main`, HEAD `63d19394aa54d11b22dcf257839193287557f078`, status and hashes of all 142 files remained unchanged, including installed state and specifications.

Raw local artifacts are under `/tmp/osgk-upgrade-proof-Qimx9g`: candidate result/archive, published verification records, per-runtime validation, upgrade outputs and unchanged-target comparisons. These temporary artifacts are recoverable during this host session, not committed durable attachments; the identities and material outcomes above are preserved here.

## Fresh Linux sessions: passing discovery, incomplete lifecycle

Task 5.2: one fresh ephemeral Codex session, read-only sandbox, in `/tmp/osgk-upgrade-RRc3BN` reported all ten `openspec-*` skills from its automatically supplied catalog, with their exact project paths. No filesystem listing, commands, lifecycle mutation or bare OpenSpec execution occurred. This establishes discovery only, not Codex execution compatibility. Output: `codex-discovery.jsonl` in the proof directory.

Task 5.1: one fresh Pi process used process-only project trust, offline resource acquisition, no MCP, no persisted session, and the candidate's ordinary project-local extension discovery. Bare `openspec --version` returned `1.14.1`; package-aware bootstrap preflight was ready with `@fission-ai/openspec@1.14.1` and generation `1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc`. All ten generated skills were discovered. The process stopped before scaffolding `scratch-openspec-smoke`: the mandatory new-target duplication check could not qualify an owning GitHub repository for this A1-required remote-less scratch repository. No files or commits changed. Planning, Apply, sourcePath/line editing, strict change validation and Change Review were not reached. Task 5.1 remains open, not passed. Output: `pi-candidate-session.jsonl` in the proof directory. No platform safeguard or duplicate check was waived.

Task 4.1 remains open. The published-v1.17.0 target is installed, but current compatibility preflight reports `indeterminate`, reason `compatible-osgk-protocol-invalid`, old protocol `osgk-isolated-review-v2`; actual loading remains unobserved. No fresh legacy session has been launched, and this diagnostic does not prove a legacy bare-command failure.

Tasks 5.3–5.5 remain open: no qualified Windows connection or remote-development tools were available. Task 1.3 remains open for the missing worktree SDK dependency. No dependency installation, global settings/PATH change, release, publication, host extension activation or real consumer mutation occurred. Session budget consumed: one Linux Pi and one Linux Codex session.

### Record reconciliation and successor checkpoint

Same-context rewrite targets were these candidate/session results, the findings assessment and the owner briefing. For maintainers and the owner, the rewrite leads with actual outcomes, separates discovery/runtime selection from unreached lifecycle proof, and preserves hashes, identifiers, limits and stops. Generated output and reviewed plan meaning were not edited.

The candidate source identity is embedded and relied upon; do not amend it. This run's terminal `execute:` evidence successor contains only `tasks.md`, `evidence.md` and the exact Review-owned finding below. It links to `7fc9a9039491fd21cde34f9fd01d76428db6c48b`; unrelated `.pi/git/.gitignore` stays excluded. No acceptance, independent Change Review or completion is claimed.
