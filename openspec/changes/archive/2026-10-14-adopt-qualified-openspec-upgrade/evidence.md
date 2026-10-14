# Execution evidence — adopt-qualified-openspec-upgrade

## Execution state

**Current status:** All 20 tasks were completed at `6db48302`; records at `9f5981f0` were reviewed through the manually returned external Stage 1 packet and local Stage 2 below. Human Acceptance remains pending. The original execution observations below are historical, not current status.

Execution started from reviewed plan `5128d1bb271349bb4273fed6c5ed014895b21a4e` on `change/adopt-qualified-openspec-upgrade`. The owner requested execution and then approved leaving `.pi/git/.gitignore` untouched and outside checkpoints. A1 supplies the bounded external effects. No global installation, PATH, release, tag, host activation or real consumer project was changed.

Delivery is partial. Strict validation exposed [Review Finding 1](findings.md#review-finding-1--the-upgrade-guard-delta-fails-strict-1141-validation). The owner approved correction; Change Update checkpoint `dce0a5d8` passed bounded Plan Review and execution resumed. No acceptance or independent delivery review has occurred.

## Automated Evidence 1: Source contract and runtime agree

**Current status: supported within tested conditions.** Task 1.5 subsequently passed (23 accepted specs and this change, strict 1.14.1). Focused tests subsequently passed 86/0/1 without the local SDK and 149/0/1 with it; the remaining skip is Windows-store ACL coverage on Linux. Preserve the initial failures below as historical; see the resumed-execution and SDK results.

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

**Current status: supported within tested conditions.** Linux published-v2.0.0 upgrade preparation passed; strict-spec refusal left targets unchanged on Linux and Windows. A5 passed global 1.8.0 version, inventory and strict accepted-spec validation in the unchanged v1.17.0 fixture. Legacy coverage is manual-only: no current-extension compatibility, automatic Governance, session continuity or successful change-scoped status claim.

Completed Linux candidate and published-predecessor upgrade proofs are recorded below. Earlier implementation-only observations remain historical.

## Automated Evidence 4: Fresh-session lifecycle on Linux and Windows

**Current status: supported for the review handoff only.** Linux A4 recovery reused the A3 plan and partial delivery; Windows used complete file-backed input. Both reached actual Change Review Preflight (`7d7ff510`, `c5fb5d51`) with the exact 22-byte output including final LF. Neither reached acceptance or completion. Codex coverage is discovery only. A2/A3 GitHub prerequisites were waived, not passed. The blocked-state paragraph below is historical.

Fresh Linux Codex discovery passed. Fresh Linux Pi runtime selection passed, but the lifecycle journey stopped at creation admission; see the results below. Windows connection details remain outstanding; Windows evidence is open, not passed.

## Human Acceptance 1

**Accepted.** After stable Stage 2 and an explanation of the limitations, the owner said “Approve and complete.” This accepts the source 1.14.1 result with A5 manual-only legacy coverage, D1 Codex discovery-only qualification, A2/A3 waived-not-passed GitHub prerequisites, Linux reused partial-delivery provenance and review-handoff-only smoke results. It separately authorizes completion subject to its own guards; no excluded capability or additional proof is inferred.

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

## Windows continuation: preparation and refusal pass; lifecycle remains blocked

This run resumes evidence checkpoint `f9929557bfcfa4996516e96ae6df62cbe60b3dca` under the owner's Windows continuation and A1. Local branch, registered non-primary worktree and actual Paseo startup directory matched. Fresh 1.14.1 preflight, Status and Apply instructions passed; initial progress was 14/20. Only this record and task-status checkboxes are changed. Review Finding 2 and reviewed plan meaning are unchanged.

### Task 5.3: qualified host, source and runtime

The `rdp` remote-development MCP connection is usable. Private configuration's expected daemon matched the authenticated daemon and configured target on actual command results; observed Windows hostname was `BIAPRDAPP1`. No credentials were printed or copied. Initial directory inspection returned `NO_SESSION`; the subsequent hostname command established a usable session. Node reported 24.13.0, Git 2.52.0.windows.1 and Pi 0.99.1.

Used A1's ordinary non-force branch-push route: pushed only `change/adopt-qualified-openspec-upgrade` to canonical origin, then independently observed remote tip `f9929557bfcfa4996516e96ae6df62cbe60b3dca`. A new source clone under the MCP session directory received that exact tip, checked out immutable candidate source `7fc9a9039491fd21cde34f9fd01d76428db6c48b` detached, and had clean status. This is a proof source checkout, not a new governed change workspace.

Repository-root `osgk.cmd runtime prepare --approve` succeeded. Receipt: version `1.14.1`, generation `1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc`, descriptor digest `9021c4ef58fcb143b01812dedce941f1cfa6c152e08b8b9c77472f789b16aef4`. Package and CLI digests match Automated Evidence 1. The existing `1.8.0-41596b5d1cd17f78a79ef49a6ed0f94636bc54e6fb6e8e5888cc837c8d5d22f1` directory remains, and its actual CLI was used successfully below. No global installation, persistent PATH change or ACL repair occurred.

Reused the surviving Linux candidate archive after recomputing its recorded SHA-256. Transferred base64 text with MCP size/hash readback, decoded on Windows, and independently matched the original bundle hash. The updater's candidate-tuple verification checked the recorded manifest hash, source commit and local `v2.0.1` label. No archive was rebuilt, Git tag created or release published. The published-v2.0.0 archive previously verified on Linux was transferred the same way; Windows matched SHA-256 `2aade90fc29ee3d86905f74a9d490be196e3c041e2a1179590fc8585f3e786b9` and manifest `003350b545ee34cd5d7dbc705a35e08d3083be31f5c2fdd603085551a4888cf3`, source `4d04d88a2291ddfd5a68d9c8fa5b2339336ce967`.

### Task 5.4: installation and fresh Pi observations only

From the qualified source root, `osgk.cmd install --target <scratch> --prepare --candidate <archive>` with the full recorded candidate tuple returned `prepared`. Target repository has no remotes. Prepared branch: `osgk/install-2.0.1-4b1b58`; commit `f7ce62d5c31f796fb88694d15b80bfdad2e182b8`; worktree `<MCP-session>/tmp/osgk-install-YrJlb6`. Installation preparation is not integration or lifecycle acceptance.

One fresh ephemeral Pi session in that prepared worktree used process-only `--approve`, offline resource acquisition, existing owner authentication and ordinary project-local extension discovery. No host extension activation, persistent trust edit or dependency installation occurred. Enabled tools were read/bash; MCP tools were excluded. The session discovered all ten generated `openspec-*` skills, ran unchanged bare `openspec --version` → `1.14.1` and `openspec list --json` → no active changes, and ran package-aware bootstrap preflight for `scratch-openspec-smoke` → ready, exact package/generation above, healthy Doctor. Bootstrap explicitly reported `mutationAuthorized: false`. No manual runtime prelude or explicit runtime-exec substitution was used by the session. Exit 0; project status remained clean and HEAD/branch unchanged.

The first Pi launch was rejected before a session started because Windows Pi 0.99.1 lacks `--no-mcp`. After inspecting that host's supported interface and absence of MCP configuration, the launch used supported tool exclusion instead. Budget accounting: two Windows Pi process invocations, one pre-session CLI rejection and one completed fresh session; no extra-after-fix allowance is assumed or consumed. Do not launch more proof sessions until remaining budget and proof eligibility are qualified. Linux remains at one Pi and one Codex session.

Task 5.4 remains unchecked. Finding 2 prohibits smoke creation in remote-less scratch repositories; this run deliberately did not attempt it. Planning, Apply, sourcePath/line editing, strict change validation and review handoff remain unverified. No waiver or plan correction was inferred. Any required proof-method correction still needs Plan Review Stage 2 → owner-approved Change Update → bounded Plan Review before resumed execution.

### Task 5.5: real Windows strict-spec refusal

Installed the verified published-v2.0.0 bundle through the same source launcher into a second remote-less scratch repository; prepared branch `osgk/install-2.0.0-f34ebc`, commit `81c59a90b80fb15ac5558d4d601a434f9d0427cd`. Fast-forwarded only that disposable target and committed accepted spec `sample` with a >500-character requirement. Initial fixture qualification exposed a too-short Purpose that failed both validators. Extended only that scratch Purpose and reran; the initial attempt is not the passing cross-version proof.

Final `validate --specs --strict --json` results from the actual retained packages:

- 1.8.0: exit 0, `sample.valid: true`; long requirement is INFO.
- 1.14.1: exit 1, `sample.valid: false`; WARNING at `requirements[0]`: `Requirement text is very long (>500 characters). Move examples and edge cases into scenarios, or split it into separate requirements that each state one behavior.`

Candidate `osgk.cmd upgrade --target <scratch> --prepare` with the same verified tuple exited 1, code `incoming-spec-validation-failed`, installed version `1.8.0`, required version `1.14.1`, failing spec `sample` and that exact issue. Remediation: `Prepare the failing accepted specs in a separate governed change on the target, then rerun the upgrade. The updater never edits target specifications.`

Refusal retained branch `osgk/upgrade-2.0.1-8ceffb` and worktree `<MCP-session>/tmp/osgk-upgrade-qfz11z`; independent Git worktree/branch inspection and filesystem existence confirmed retention at target base `048f4f0029157a404108dc333dc0cc37817282dd`. Active target remained `main` at that HEAD, clean, remote-less, with identical hashes for all 143 files, including specs, installed state and runtime-selection contract. Before/after snapshot files have the identical SHA-256 `2de9c63eda13380a6858950b7b01da780e0924933846b0fa495e96c96c417bfb`. No incoming files were applied to the active target.

### Retention, limitations and checkpoint

Temporary Windows source, archives, scratch repositories, prepared/refused worktrees and raw outputs remain under the MCP session directory ending `session-8984d8f6ea34a245`; no cleanup is claimed. This includes the initial fixture's retained refusal worktree `tmp/osgk-upgrade-JOndSv`. These paths are recovery material, not durable evidence attachments. Sanitized locators above omit the Windows account path. Selected raw results were retrieved with complete-byte SHA-256 verification to `/home/ubuntu/.cache/paseo-windows/rdp/out/upgrade-proof/`: candidate installation, final strict validation, refusal, unchanged-target snapshots and Pi output. Original Pi JSONL retrieval hash: `6228f57d040197ca7e319b69b338b34c4957bc2e941fb4a0979a4e5c286dafcf`.

Earlier command setup failures were corrected without changing the candidate: an initial command-processor invocation did not resolve the launcher; a direct runtime invocation from the session root refused `runtime_project_unqualified`. Explicit source-root invocation then succeeded. PortableGit's existing tar directory was added only to the proof subprocess environment; no host PATH or execution policy was changed. A verbose Pi-output inspection hit its output cap; a bounded extraction and complete-file retrieval supplied the actual results instead.

Same-context rewrite covered this Windows record and the owner handoff: replaced command chronology with task outcomes, separated successful runtime/discovery proof from blocked lifecycle proof, and retained exact identities, failures, privacy limits and stops. Task edits change only the two verified completion checkboxes. No findings disposition or protected plan text changed.

Checkpoint route: owner continuation → Execute; mutation owner Execute; terminal evidence successor `execute: record Windows preparation and strict-spec refusal`, parent `f9929557bfcfa4996516e96ae6df62cbe60b3dca`, candidate dependency `7fc9a9039491fd21cde34f9fd01d76428db6c48b`. Preserve both predecessors unchanged. Stage only this change's `evidence.md` and `tasks.md`; exclude `.pi/git/.gitignore` and `.pi/mcp.json`, whose bytes were independently unchanged. This successor is local evidence, not completed delivery, independent Change Review or acceptance. Tasks 1.3, 4.1, 5.1 and 5.4 remain open; no SDK dependency installation or proof-method correction is authorized.


## Finding 2 proof-method correction

The owner approved the exact test-only exception in [design A2](design.md#test-only-duplication-prerequisite-exception-a2), followed by Change Update → bounded Plan Review → resumed Execute within remaining A1 session budget. Owning-GitHub and GitHub-wide duplication prerequisites are **waived**, not passed, only for `scratch-openspec-smoke` creation in the disposable candidate repositories on Linux and Windows. Local collision, placement and lifecycle safeguards remain. Production rules and immutable candidate identities are unchanged. This proof will not establish GitHub duplication coverage.

This correction does not change the earlier observed session failures or complete tasks 5.1/5.4. Existing runtime/discovery, upgrade and refusal evidence remains valid. Linux usage is one Pi and one Codex session; Windows has one completed Pi session and one CLI rejection before session startup. Qualify remaining budget before any new launch; no extra-after-fix allowance is assumed. SDK dependency installation remains outside approved effects. The exact approval, changed/preserved meaning and correction checkpoint route are recorded in [Finding 2](findings.md#confirmed-correction-packet-and-change-update-result).


## A2 lifecycle attempts: prerequisite waived, separate setup blocked

Change Update checkpoint `855559d609afb0449eb227d13152234c82b8cb75` passed bounded Plan Review; the exact Review return is preserved in `findings.md`. Execute resumed only tasks 5.1/5.4. Confirmatory claim and conditions were fixed before launch: unchanged candidate, ordinary project-discovered extension, generated bare OpenSpec through native Bash, exact smoke-file scope, actual planning/Apply/strict validation/review handoff, no manual runtime prelude; missing gates or unreached stages mean incomplete proof, never a pass. A2's GitHub prerequisites are waived, not passed. No production rule or candidate was edited.

### Linux task 5.1

The second fresh Pi session ran from candidate upgrade worktree `/tmp/osgk-upgrade-RRc3BN`, unchanged HEAD `a1f102e59e4c52e934f66c648260208807775c05`. It established the correct new smoke-target frame, discovered all ten generated skills, ran bare `openspec --version` → `1.14.1`, and passed bootstrap preflight with `@fission-ai/openspec@1.14.1`, generation `1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc`. It recognized A2's exact waivers, then stopped before its first planning write: new change lineage must start from qualified default `main`, but local `main` at `3abb592bb773ecf03abeaca400d1bde7e6d7eb67` still lacks the candidate. It did not move that ref or substitute the upgrade branch as the creation base. No smoke branch, scaffold, task checkbox or review handoff exists; independent status remains clean. Raw output: `/tmp/osgk-upgrade-proof-Qimx9g/pi-linux-a2.jsonl`, 2,181,446 bytes, SHA-256 `2bba06ee6800cb1cfdc4302572ef7dca4855679f12859a5bc056d6bf69350cf9`. This supports runtime/bootstrap behavior under the tested conditions, not lifecycle completion.

### Windows task 5.4

The second completed fresh Pi session ran on the requalified `BIAPRDAPP1` connection in the existing candidate-installed worktree, with the verified A2 prompt. It selected the parent target `adopt-qualified-openspec-upgrade` with Execute entry instead of the requested new `scratch-openspec-smoke` target with Initiate entry. Frame qualification returned `target-entry-incompatible`; it stopped immediately. This is a proof invocation/interpretation failure, not an observed generated OpenSpec or runtime failure. Exit 0 only reports process completion, not proof success. Original candidate installation HEAD `f7ce62d5c31f796fb88694d15b80bfdad2e182b8` and branch remain unchanged and clean. No smoke artifacts or branch exist. Retrieved complete output: `/home/ubuntu/.cache/paseo-windows/rdp/out/upgrade-proof/pi-windows-a2.jsonl`, 383,402 bytes, SHA-256 `0842b775860ac63121e5de7c05d43ffd840fc918a6d76c62c2486e8463a05411`.

### Budget, retention and truthful scope

Two fresh Pi sessions have now completed on each host. Windows also had the earlier unsupported-flag CLI rejection before session startup. Linux has used one Codex discovery session. No A1 extra-after-ordinary-fix session has been used or assumed as already granted for a particular correction. Do not retry unchanged setup. The observed placement mismatch also exists on Windows: disposable `main` is `d5bc8fa1dd8bf6aa010f699e4d6b58ae7e662139`, while the candidate is only on its prepared install branch. Read-only ancestor checks show both local defaults could fast-forward to their prepared candidate commits, but no merge, ref movement or fixture integration was performed. That result establishes technical eligibility only, not authority. Temporary fixtures and proof output are retained; no cleanup is claimed.

Tasks 5.1/5.4 remain open, progress 16/20. Tasks 1.3 and 4.1 remain blocked/unproved as previously recorded. No SDK installation, production change, host activation, remote publication, acceptance or completed delivery is claimed. [Finding 3](findings.md#review-finding-3--prepared-candidate-is-not-the-scratch-default-base) preserves the next decision; Finding 2's approved prerequisite correction remains valid and is not reopened.

Writing reconciliation: rewrote the actual Linux/Windows attempt descriptions from launch chronology into observed outcome, unchanged state and unreached proof; retained runtime, hashes, exact error, budget and limits. Findings separates the accepted A2 correction from the newly exposed fixture prerequisite. Owner handoff leads with the remaining practical decision, not a runtime-failure claim.

Checkpoint action: owner-approved continuation → Execute attempts → automatic Plan Review Stage 2 assessment. Mutation owner Execute; successor message `execute: record waived-prerequisite smoke attempts`, containing only this evidence and exact Review-owned `findings.md` return/assessment. Preserve reviewed `855559d6` and all earlier immutable candidate/evidence identities; no amendment. Qualified same-context overlap is exactly these two paths; unrelated `.pi/git/.gitignore` and ignored `.pi/mcp.json` remain untouched and excluded. No separate automatic review commit or push is authorized. Stop dependent lifecycle proof for the missing fixture authority.


## Finding 3 fixture correction authority

The owner approved the exact [A3 local fixture integration and finite retries](design.md#disposable-candidate-fixture-correction-a3), followed by Change Update → bounded Plan Review → fixture correction → bounded retries. Only the two disposable defaults may fast-forward to their existing prepared candidate commits; proof starts in the canonical native smoke worktree. GitHub publication/PR prerequisites are **waived**, not passed, for this fixture setup. A2 remains unchanged. Each next proof session consumes that host's one existing A1 ordinary-fix allowance; no additional budget is granted. No fixture mutation or new retry has occurred at this correction point. Prior evidence and immutable candidate identities remain valid; tasks 5.1/5.4 remain open. Exact authority and writing/checkpoint reconciliation are preserved in [Finding 3's Update result](findings.md#finding-3-confirmed-correction-and-update-result).


## A3 fixture integration and final authorized retries

**Result: fixture correction completed; lifecycle proof incomplete on both hosts.** After stable bounded Plan Review of `962afff9247f31beb7f21576ebd097d568527418`, Execute applied only the approved local fixture transitions and used exactly one ordinary-fix Pi session per host. Both processes exited 0; neither reached Change Review Preflight. Tasks 5.1/5.4 remain pending and parent progress remains 16/20. Process success is not workflow success.

### Approved fixture effects

Linux default `/tmp/osgk-upgrade-proof-Qimx9g/ready` fast-forwarded from `3abb592bb773ecf03abeaca400d1bde7e6d7eb67` to prepared candidate `a1f102e59e4c52e934f66c648260208807775c05`. Its canonical native worktree is `/tmp/osgk-linux-smoke-a3`, branch `change/scratch-openspec-smoke`. Windows disposable `candidate-target` default fast-forwarded from `d5bc8fa1dd8bf6aa010f699e4d6b58ae7e662139` to prepared candidate `f7ce62d5c31f796fb88694d15b80bfdad2e182b8`; its canonical native worktree is session-relative `tmp/scratch-openspec-smoke-a3` on the same smoke branch. Cleanliness, exact commits, ancestry and branch/path collisions were checked before effects. No force, PR, publication, candidate rebuild or source-default movement occurred.

The intended common launch prompt is `/tmp/osgk-upgrade-proof-Qimx9g/a3-proof-prompt.txt`, 4,401 characters, SHA-256 `24885f0bc75a46430d33dfbfbec600d6b93141bafd5f919c345b0ca6d76b0efd`. It explicitly selects smoke/Initiate, carries A2/A3 authority and stops, and preserves the original exact string `OpenSpec 1.14.1 smoke\n`. Conditions and success criteria remain those frozen before launch; partial observations below do not replace full lifecycle proof.

### Linux task 5.1: planning and Apply observed; handoff blocked

The fresh native Pi session received the entire intended prompt. It discovered all ten generated skills, ran bare OpenSpec 1.14.1 and passed bootstrap plus ordinary preflights with package `@fission-ai/openspec@1.14.1`, generation `1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc`. It created proposal/design/spec/tasks and checkpointed the plan at `00cedbd5a905d8401d43db6158aff57b6376cf43`. Actual context-integrated Verification Plan Review recorded a stable result at successor `42a4c507c38d822331bd46f0f395e3ee7973a720`; no isolated reviewer or independent context is claimed. Execute admission then passed against the unchanged reviewed plan.

Generated Apply returned sourcePath `/tmp/osgk-linux-smoke-a3/openspec/changes/scratch-openspec-smoke/tasks.md`, one-based line 5. The session wrote root `smoke.txt`, compared its complete buffer against `Buffer.from("OpenSpec 1.14.1 smoke\n", "utf8")`, marked the returned checkbox and refreshed progress to 1/1. The comparison succeeded: 22 bytes, hex `4f70656e5370656320312e31342e3120736d6f6b650a`. Parent read-only inspection independently confirmed exact bytes and SHA-256 `0462c1e82db3309b11482a12ae6ad1f11ab5a51e67a2aa93387d9cd92bd3ce2d`.

The session's authored plan and review incorrectly described that string as 20 bytes. On observing the contradiction, it stopped, restored the exact checkbox to pending and refreshed final progress to 0/1. Bare strict validation returned `Change 'scratch-openspec-smoke' is valid` even with this semantic contradiction; it does not prove plan correctness. The initial context-integrated Plan Review missed the numeric defect. No delivery checkpoint or Change Review handoff occurred. Final smoke HEAD is `42a4c507`; disposable main remains `a1f102e5`. Only root `smoke.txt` and change-local `evidence.md` are untracked; the task is restored to its committed pending state. Those files and the plan/review commits are retained unchanged for recovery. Any later scratch-plan correction must use its owning Stage 2 → Change Update → Plan Review route; no repair is inferred from the byte equality.

Linux raw JSONL: `/tmp/osgk-upgrade-proof-Qimx9g/pi-linux-a3.jsonl`, 6,131,907 bytes, SHA-256 `ef0bf13ed7ee6cf71f9c4aa0d084e6e7cfc2653d75040195378ae89889d5e98d`. Adjacent process/result records report exit 0 and the canonical cwd. This supports runtime, planning, Apply location/progress mechanics and exact-byte output within tested conditions; full task 5.1 remains inconclusive because corrected-plan completion and review handoff were not reached.

### Windows task 5.4: incomplete prompt delivery, no lifecycle writes

The fresh Pi process completed on authenticated host `BIAPRDAPP1` in the canonical smoke worktree. The recorded user message contains only the first 320 characters of the intended 4,401-character prompt: the opening smoke-target/Initiate paragraph. The remaining outcome, exact file content and authority detail did not reach the agent. It asked for missing specifics and made no project writes. Earlier wording that the hosts used an identical prompt means intended input only; transcript inspection disproves identical delivered input. The exact shell/launcher mechanism causing truncation has not been separately established. This is a failed proof invocation, not evidence of an OpenSpec runtime defect or refusal of fully delivered approval.

Independent remote inspection confirms clean status, HEAD and main both `f7ce62d5c31f796fb88694d15b80bfdad2e182b8`, canonical smoke branch and absent `openspec/changes/scratch-openspec-smoke`. Retrieved UTF-16 transcript: `/home/ubuntu/.cache/paseo-windows/rdp/out/upgrade-proof/pi-windows-a3.jsonl`, 4,167,608 bytes, SHA-256 `08946684a1ba208954911fec0cc546539cae64351ec8786af5f8b5b3a975e442`. Completed launch request `af6613fa-5b4d-43c3-9936-0e04a264dd8d`; bounded final inspection request `509e3262-974d-4b5a-8eb9-829aed3fe575`. Neither process exit 0 nor clean state establishes task 5.4's required journey.

### Stop, preserved evidence and parent-relative reassessment

Each host has consumed two original fresh Pi sessions and its one A1 ordinary-fix retry. Windows also had a pre-start unsupported-option rejection; Linux retains its one Codex discovery session. No additional session, continuation launch, scratch-plan repair or fixture cleanup is authorized or performed. A2 GitHub ownership/duplication and A3 publication/PR prerequisites remain **waived, not passed**; all production safeguards and immutable candidate/archive identities remain unchanged. Tasks 1.3 and 4.1 remain unproved; no SDK installation, host activation, publication, acceptance or completed delivery is claimed.

Parent-relative reset: the unresolved decision is whether the unchanged candidate supports the required generated-workflow lifecycle on both hosts. Linux now supplies decision-bearing planning/Apply observations, but Windows supplies no new lifecycle proof. Repeated setup repairs have consumed the finite allowance. Existing runtime/install/refusal and generated-skill evidence remains usable because its basis is unchanged; rerunning it would not close the missing handoff. Stop rather than enlarge apparatus or silently replace the promised journey with CLI probes. Any further attempt requires an explicit budget decision and a bounded correction addressing complete Windows prompt delivery and the scratch plan's numeric error. Do not reopen settled A2/A3 waivers or count partial proof as completed delivery.

Writing reconciliation: targets were this evidence section, the linked findings stop assessment and the owner handoff, for owner/reviewer understanding of actual effects and remaining authority. Replaced a chronological launch account with result → fixture effects → per-host observations → stop. Distinguished intended from delivered prompt, exact bytes from incorrect numeric prediction, and transient 1/1 from final 0/1. Retained hashes, identifiers, immutable review return, waiver labels and restrictions; no protected plan was rewritten.

Checkpoint route: same-context bounded Plan Review return → Execute evidence recording → concrete budget stop. Mutation owner Execute; one new local `execute:` successor containing only `evidence.md` and the exact qualified `findings.md` Review return plus observed-result assessment. Preserve relied-upon `962afff9`, candidate and earlier checkpoints; no amendment or push. Exclude unrelated `.pi/git/.gitignore` and ignored `.pi/mcp.json`. Strict parent change validation and exact-scope checks precede the evidence-only checkpoint. This is partial-delivery evidence, not an automatic completed-delivery Change Review entry.


## Finding 4 bounded recovery authorization

The owner approved at most one additional Pi session per host for the stated Linux 20→22-byte scratch-plan correction through Update/Review and complete Windows prompt delivery, preserving every existing restriction. [Design A4](design.md#bounded-lifecycle-recovery-a4) owns setup and launch accounting. Earlier allowance exhaustion and failed observations remain historical facts, not passes. Linux's exact bytes remain unchanged; Windows must receive complete authority and outcome instructions. No A4 session has been launched at this correction point. Progress remains 16/20; SDK task 1.3 and legacy task 4.1 are not newly authorized. Exact authority, changed/preserved scope, writing reconciliation and successor route are in [Finding 4's Update result](findings.md#finding-4-confirmed-correction-and-update-result).


## A4 recovery results: Linux and Windows reach review handoff

**Tasks 5.1 and 5.4 are complete within their tested conditions.** The corrected parent plan `cb2e9bb27928261d31ff5cfae1f7b9a3d28a3155` passed bounded Plan Review before Execute. Exactly one fresh A4 Pi session ran per host, both exited 0 and actually reached Change Review Preflight. Neither dispatched delivery Stage 1, accepted work, completed or archived a change. This completes the requested handoff proof, not independent delivery review or overall upgrade qualification. Earlier stopped attempts remain historical; they are not reclassified as passes.

### Common observations and limits

Both sessions discovered all ten generated skills listed under Automated Evidence 2, used installed planning/Apply skills and unchanged bare `openspec` commands through native Bash, and reported `@fission-ai/openspec@1.14.1`, generation `1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc`. Bootstrap/ordinary admission was used at the appropriate new/existing-change boundary. Transcript command inspection found no runtime-exec substitution. No manual runtime PATH/prelude, patched skill, explicit extension injection or host activation supplied the result.

Both produced or retained exactly `Buffer.from("OpenSpec 1.14.1 smoke\n", "utf8")`: 22 bytes, hex `4f70656e5370656320312e31342e3120736d6f6b650a`, SHA-256 `0462c1e82db3309b11482a12ae6ad1f11ab5a51e67a2aa93387d9cd92bd3ce2d`. Parent read-only checks independently confirmed the files and final clean checkpoint/default identities. Each sole task was checked only after whole-buffer comparison, at the generated `sourcePath` and one-based line 5; refreshed Apply reported total 1, complete 1, remaining 0, `state: all_done`. Strict change validation and `git diff --check` passed. The receiving Change Review actually performed Preflight on the committed delivery; both classified coverage as new delivery and stopped before isolated Stage 1. No reviewer configuration was selected, invented or bypassed. Independent delivery review and Human Acceptance remain pending.

A2 owning-GitHub/duplication and A3 publication/PR prerequisites remain **waived, not passed**. This evidence has no GitHub uniqueness, PR/integration, release, acceptance or real-consumer coverage. Defaults remain at the approved candidate commits; no new fixture integration, source-default movement, production-rule change, candidate rebuild, SDK installation, global setting or publication occurred.

### Linux task 5.1: numeric correction and retained-history recovery

Canonical worktree `/tmp/osgk-linux-smoke-a3`, branch `change/scratch-openspec-smoke`, immutable main/base `a1f102e59e4c52e934f66c648260208807775c05`. Startup HEAD `42a4c507c38d822331bd46f0f395e3ee7973a720`, with exactly the admitted untracked partial `smoke.txt` and local `evidence.md`. The session used owning Stage 2 → Change Update to correct four numeric statements in proposal/design/tasks, from 20 to 22; delta behavior and exact output stayed unchanged. It preserved the historical failed review and stopped evidence. Corrected plan `7cc2efe03a8b69d16405acfd33ddb41e4a5cf904`, tree `2cfa60d85aba62d5c9ba9fd8a8991d9643cff030`, passed actual context-integrated bounded Verification Plan Review, not an independent-context review. Execute then admitted the unchanged corrected plan and exact related records, rechecked the retained file's complete bytes and updated `/tmp/osgk-linux-smoke-a3/openspec/changes/scratch-openspec-smoke/tasks.md:5` to done.

Delivery checkpoint `7d7ff510192f1832e89869a2459c898ed7387bf8`, tree `132e6ec34a96281cfaa09585b489c3f9d671429d`; exact Execute paths are `smoke.txt` and change-local `tasks.md`, `findings.md`, `evidence.md`. Main remains `a1f102e5`, final status clean. Automatic Change Review Preflight requalified placement, dependencies, completed task diagnostics and frozen scope; it did not run Stage 1. This is A4 correction/recovery of the A3-created plan and partial file, not a new from-empty journey. All reviewed predecessors remain intact.

Prompt `/tmp/osgk-upgrade-proof-Qimx9g/a4-linux-prompt.txt`: 5,964 UTF-8 bytes, SHA-256 `69ba57b7990654723106f7427d362246b26cfca77f4bab65bfc57c75701a4cd5`. The actual recorded user input contains the complete staged text and end marker. Raw JSONL `/tmp/osgk-upgrade-proof-Qimx9g/pi-linux-a4.jsonl`: 6,178,472 bytes, SHA-256 `81ab78729e1fbfba791d11d0681e52a508af157571390fb6740804b6a983e757`. Process/result records are adjacent; the single supervisor was 3680185. The observed corrected-plan execution and actual handoff now support task 5.1; the prior numeric prediction remains contradicted historically.

### Windows task 5.4: complete prompt and original lifecycle

Authenticated host `BIAPRDAPP1`; canonical session-relative worktree `tmp/scratch-openspec-smoke-a3`, branch `change/scratch-openspec-smoke`, main/base `f7ce62d5c31f796fb88694d15b80bfdad2e182b8`, clean with no scaffold before launch. Staged UTF-8 prompt `a4-windows-prompt.txt`: 5,311 bytes, SHA-256 `ec41b3f4dbee791416999f8333565a1f09bdddc527cf560a1135b98a22c5d708`, matched on Windows before launch. Pi received it as `@path`, not multiline command-script text. Full retrieved transcript verifies the entire staged text within the actual recorded user message, including the end marker; this replaces the invalid truncated-input basis of the A3 attempt.

The session passed bootstrap, created complete proposal/design/delta/one-task artifacts, and checkpointed plan `d7e10c758e395b376c7d99c236e6e15a9f627617`, tree `5d53c4cdabc3ba68fc330af5b7a5309ad9af519b`. Actual context-integrated Verification Plan Review found it stable without material findings. Execute independently admitted the plan, wrote and verified root `smoke.txt`, and marked the generated sourcePath ending `openspec/changes/scratch-openspec-smoke/tasks.md`, one-based line 5, with refreshed 1/1 progress. Two preliminary exact-string task guards failed before any file write because of command escaping; the session refreshed/read the task, used a narrower location/ID/content guard, then completed byte verification and the exact returned checkbox update. Those preliminary failures are recorded in scratch evidence and are not product passes or additional sessions.

Delivery checkpoint `c5fb5d51c83011ccd4130e47f71a09bfcc8a879a`, tree `fb5af493ba3df5ee25aa837c4493097e0dd4b9a6`. Execute's delivery packet covers `smoke.txt` and change-local `tasks.md`, `evidence.md`, `plan-review.md`. Automatic Change Review Preflight qualified the committed target, scope, exact runtime, task/strict-validation results and new-delivery baseline, then stopped before reviewer dispatch. Parent independently confirmed exact 22-byte file/hash, clean status and unchanged main. Original launch request `6e8ac595-0f80-44ca-b922-61a829847754`, supervisor 4744; final inspection request `cf99a246-a9df-42b9-b7ad-8a7f418c3728`.

Complete UTF-16 JSONL: `/home/ubuntu/.cache/paseo-windows/rdp/out/upgrade-proof/pi-windows-a4.jsonl`, 14,167,852 bytes, SHA-256 `27f8caad446a406827562b1152cf4fb03045aea8e89e98c49a7e12d1f4eabe32`. Direct retrieval exceeded the 8 MiB per-file cap. Built-in gzip produced a 1,569,611-byte transfer artifact, SHA-256 `7b8b2e27fdbac7a470d0a486f0b150c7df5a526847db998888b3ee4b91da865b`; complete-byte retrieval of that file and local decompression matched the original size/hash. Both files are retained. An initial parent read-only Git inspection needed quotes around `HEAD^{tree}` in PowerShell; its corrected inspection passed. These transfer/inspection limitations did not alter the candidate or lifecycle result.

### Parent ledger, remaining stops and checkpoint

Parent Apply returned task 5.1 at `tasks.md:30` (id 16) and 5.4 at `tasks.md:33` (id 19). After the actual proof above, only those returned checkboxes were marked complete. Refreshed Apply progress: 18/20, remaining 2. Task 1.3 is still blocked by the absent worktree SDK dependency `@earendil-works/pi-coding-agent@0.84.4`; read-only recheck confirms it is not installed. No dependency installation/borrowing is approved. Task 4.1 remains unproved: the legacy `v1.17.0` loading qualification still needs resolution and no legacy launch is included in A4. Do not infer a legacy runtime defect or a pass from its old-protocol diagnostic.

Each host has now used four fresh Pi sessions: two original, one A1 ordinary-fix, one A4. Windows also had its earlier CLI rejection before session startup; Linux has one Codex discovery session. A4 is exhausted; no additional session or continuation process was launched or remains authorized. No scratch cleanup is claimed. Candidate/runtime/install/refusal/discovery evidence remains valid on unchanged bases and was not broadly rerun. Overall delivery, independent source Change Review, Human Acceptance, completion and archive remain pending. No automatic completed-delivery Change Review is entered while tasks 1.3/4.1 are open.

Writing reconciliation: targets were this recovery evidence, the exact findings result and owner handoff. Rewrote draft “both lifecycle proofs succeeded” into the bounded handoff result, explicit Linux retained-history provenance, actual Windows input verification and remaining source blockers. Retained exact commands, package/generation, sourcePath/lines, hashes, review limitations and waived-not-passed coverage. Earlier immutable records were not rewritten as success. Evidence and findings use their canonical owners rather than duplicate recovery instructions.

Checkpoint route: same-context bounded Plan Review return → Execute recovery proof → evidence/ledger checkpoint → concrete remaining-prerequisite stop. Mutation owner Execute; one new `execute: record completed Linux and Windows lifecycle proofs` successor to reviewed `cb2e9bb2`, preserving run base `f518a6c1` and immutable candidate. Combined exact paths: `tasks.md`, `evidence.md`, and incoming Review-owned `findings.md` return plus exact result. Validate strict parent change and diff scope before checkpoint; preserve unrelated `.pi/git/.gitignore` and ignored `.pi/mcp.json`, whose bytes remain unchanged. No amend, push, publication, acceptance or completed-source-delivery claim.


## Task 1.3: local SDK prerequisite resolved and focused tests pass

Task 1.3 is now supported within the tested Linux conditions. After checkpoint `33462dd12224055e951d25d0de685ae3b54dccca`, the owner replied “approve” to the specific recommendation to prepare the worktree-local SDK dependency for task 1.3. This resolves that previously missing preparation permission only; it does not renew A4, authorize a legacy or other live agent session, waive admission, or accept delivery. Earlier missing-dependency results remain historical observations.

Execute requalified the unchanged reviewed plan, registered non-primary `change/adopt-qualified-openspec-upgrade` worktree, actual Paseo cwd, absence of active Git operations, exact 1.14.1 preflight, Status and Apply. Initial progress was 18/20. Installed this worktree's declared `@earendil-works/pi-coding-agent@0.84.4` using `npm install --ignore-scripts --no-save --package-lock=false --no-audit --no-fund`, under Node `22.23.3` and npm `10.9.7`. Exit 0; 128 packages added to ignored local `node_modules/`. npm emitted the `node-domexception@1.0.0` deprecation warning recommending the platform's native DOMException. Lifecycle scripts were disabled. No root lockfile was created, no package was borrowed from another checkout, and neither the manifest nor global packages/configuration/PATH changed. The installed SDK package name/version were verified directly before tests; no dependency-tree error was reported by `npm ls --all --json`.

Ran the reviewed focused checks, plus the related runtime-platform boundary:

```sh
node --test tests/openspec-preflight.test.mjs tests/openspec-runtime.test.mjs tests/agent-action-runtime.test.mjs tests/agent-action-runtime-platform.test.mjs tests/distribution-boundary.test.mjs
```

Exit 0: 150 tests, **149 passed, 0 failed, 1 skipped**, 87,808.701392 ms. The skip is `Windows store ACL rejects another principal without repairing existing access`; Linux cannot establish that native Windows ACL result. The runtime group uses real SDK APIs with isolated temporary fixtures and synthetic results/streams, not a new model-backed agent session. These tests do not prove task 4.1's ordinary legacy extension loading. No additional source or test edit was needed: the previously delivered version expectations pass once the declared SDK is present.

Ran the planned `grep -rn '1\.8\.0' .openspec-kit scripts tests` and inspected all 80 matches; `rg` returned the same matches in a different order. Remaining references are the retained 1.8.0 descriptor/lock, older-kit runtime documentation, historical release tag lists, and synthetic/historical test fixtures. None requires switching the source back from 1.14.1. This inspection and the passing focused command close task 1.3's remaining evidence gap; earlier passing updater/release and cross-host lifecycle evidence remains applicable on unchanged implementation/candidate bases and was not rerun.

Re-inspectable local artifacts: `/tmp/osgk-sdk-install.log` (119 bytes, SHA-256 `3ffb876cdf37cb288754d66ce35020c9dffa996a08b47fd5b00cb8a509a5cefb`); `/tmp/osgk-sdk-focused-tests.tap` (33,507 bytes, SHA-256 `290f9f578d24edc7cbba7b1dbedcb922c5c9f4540feeb0e300f97f95ee30b53b`); `/tmp/osgk-sdk-legacy-references.txt` (12,780 bytes, SHA-256 `51c10a12b864aa4614c01e34db60a4844486267dccf21a8c02e2f0fd8ef7e25c`). The full installed dependency tree is retained in `/tmp/osgk-sdk-dependency-tree.json`; these temporary artifacts and installed dependencies are not distributable payload or committed evidence files.

Fresh exact-runtime preflight preceded the ledger/evidence write. Apply returned task 1.3 as id 3 at the exact change-local `tasks.md:5`; checked the source against its returned description, then marked only that task complete. Refreshed Apply confirms 19/20 with only task 4.1 still pending. Strict parent validation, exact-path diff inspection and `git diff --check` qualify the local checkpoint. No independent Change Review or Human Acceptance is implied; overall delivery remains incomplete until the legacy-consumer proof is resolved. No new live agent process or continuation was launched; prior finite session accounting and A4 exhaustion remain unchanged.

Checkpoint route: owner-approved dependency preparation → existing Execute focused validation → one local `execute: qualify focused tests with local SDK` successor preserving relied-upon `33462dd1`, reviewed `cb2e9bb2`, and immutable candidate `7fc9a903`. Source mutation owner Execute; exact staged paths are this `evidence.md` and `tasks.md` only. Ignored worktree-local dependencies remain available; `.pi/git/.gitignore`, ignored `.pi/mcp.json`, and `package.json` bytes are unchanged. No amend, push, production/default movement, release, host activation, acceptance or archive effect.

Writing reconciliation: the execution evidence and owner return were rewritten from a general “SDK unblocks qualification” claim to the observed focused Linux result, the explicit platform skip, exact approval boundary and remaining legacy proof. Commands, identifiers and historical failures are retained. The ledger receives only its exact returned checkbox; no plan, specification or reusable documentation changes are needed because project behavior is unchanged.


## Task 4.1 preparation: current-extension route cannot be qualified

The owner approved bounded legacy-session preparation after `50bd5f45`; no legacy session was launched. Preparation confirmed the retained `v1.17.0` consumer is clean on `main` at `5a3af1cd30748615563e265d22af8de5d7e795c9`, without changing its kit, files or refs. Its v2 protocol and absent local extension entry fail the current v4/project-source compatibility guard before tool registration. A read-only scan of the designated Pi settings found no recognized OSGK selector or malformed-settings uncertainty; unknown aliases/launch inheritance remain unknown, and no configured exact-fixture trust decision applies. Current Pi CLI reports `1.2.0`; earlier host versions are historical. No trust, package, setting, extension or session activation was performed.

Verified the actual global OpenSpec executable `/home/ubuntu/.local/bin/openspec` reports `1.8.0`; a parent bare invocation after `cd` into the legacy fixture also reports `1.8.0`. The source-worktree bare invocation reports selected `1.14.1` through its native boundary, so that source result is not the global prerequisite. The old fixture has ten skills generated by 1.8.0 and one accepted sample spec but no active change. Parent CLI inspection proves neither fresh Pi loading nor the planned change-status/strict-validation journey. Task 4.1 remains open and Apply remains 19/20.

Primary inspected sources are the retained fixture's protocol, installed state, generated skill metadata, Git and OpenSpec inventory; current `.openspec-kit/bin/pi-compatibility-preflight.mjs`, `.openspec-kit/lib/pi-bundled-source.mjs`, extension `assertCompatibleProject`/registration order; and the [manual legacy/qualification guidance](../../../../.openspec-kit/docs/pi-integration-agent.md#one-time-legacy-transition). Structured preparation output is `/tmp/osgk-legacy-preparation.json`, with designated-root selection limitations and exact preflight result. No new model-backed or non-model SDK session, host discovery outside designated roots, package acquisition or apparatus was used.

The incompatibility was returned automatically to Plan Review Stage 2 as [Finding 5](findings.md#review-finding-5--the-legacy-proof-requires-an-incompatible-extension-route). That record owns the exact proposed correction and decision. It recommends the documented manual legacy runtime proof instead of an unsupported current-extension claim, with one separately bounded Linux session only after owner approval, Update and stable Plan Review. This is a scope/coverage trade-off awaiting approval, not a passed legacy result or a waiver of compatibility guards. All completed source, candidate and cross-host evidence remains applicable; task/plan/specification text is unchanged.

Checkpoint route: approved Execute preparation → automatic Plan Review Stage 2 → exact authority/plan-choice stop. Execute owns the preparation evidence and receives only Stage 2's exact finding/assessment above for one same-context record successor. Preserve relied-upon `50bd5f45` and reviewed `cb2e9bb2`; create one local `execute: record legacy loading blocker` checkpoint of `evidence.md` and `findings.md` only. No amend, push, default movement, release, acceptance or archive. Unrelated `.pi/git/.gitignore`, ignored `.pi/mcp.json`, and the manifest remain unchanged. No session budget was consumed or renewed.

Writing reconciliation: targets were this evidence, Finding 5's assessment/correction packet and the owner decision request. Replaced vague “legacy loading needs qualification” with the concrete v2/v4/source mismatch and the exact unproved claim. The proposed manual proof is explicitly narrower, not equivalent to current-extension integration. Commands, identities, historical results, unchanged-plan boundary and stops remain precise. No reusable procedure or plan was rewritten during preparation.


## Finding 5 approved manual-legacy proof correction (A5)

The owner approved the exact manual-only legacy proof and Update → Plan Review → one read-only Linux Pi session sequence. [Design A5](design.md#manual-legacy-runtime-proof-a5) is the executor's canonical procedure and finite authorization. Proposal Automated Evidence 3/Human Acceptance and task 4.1 now agree: global 1.8.0 version, project inventory and strict accepted-spec validation in the unchanged published `v1.17.0` fixture; no current-extension compatibility or automatic Governance/session-continuity claim. No scaffold is needed and no successful change-scoped status is claimed. The v4/source guards, generated skills, code, deltas and all prior successful evidence/immutable identities remain unchanged.

This is a plan correction, not successful legacy execution. No A5 session has started; task 4.1 remains pending and progress 19/20. A1/A3/A4 limits are not renewed. Exact authority, changed/preserved meaning, writing reconciliation, source/excluded-file handling and the Update checkpoint route are in [Finding 5's confirmed correction](findings.md#finding-5-confirmed-correction-and-update-result). Strict source validation and the exact five-path diff gate the correction checkpoint; automatic Plan Review precedes any launch.


## A5 manual legacy runtime result — task 4.1

**The approved manual-only legacy claim is supported within the tested conditions.** After the correction at `9b52b7482db07afbda3e46fb655571a3b941bf79` passed bounded context-integrated Verification Plan Review, Execute admitted the single additional Linux Pi session. Task 4.1 is complete; refreshed Apply must show 20/20 before checkpoint. This is not current-extension compatibility, automatic Governance or session continuity. Those reduced coverage limits remain explicit for Human Acceptance.

### Containment and complete input

The unchanged fixture is `/tmp/osgk-upgrade-proof-Qimx9g/legacy`, published kit `v1.17.0`, clean `main` at `5a3af1cd30748615563e265d22af8de5d7e795c9`. Before launch the parent froze hashes/modes of all 127 non-`.git` files, including installed state, plus HEAD/branch/status and host settings/trust hashes. Actual global Pi is 1.2.0; supported help/docs qualified `--approve --offline --no-extensions --no-mcp --no-session --mode json --tools read,bash`. Trust approval applies only to this exact cwd in this process. Existing owner `openai-codex` credentials were reused without reading or exposing them. The process explicitly selected available `gpt-6.1-sol`, reasoning `medium`; native session metadata independently reported that provider/model. This proof does not requalify the current OSGK extension for Pi 1.2.0.

Inherited source-worktree `OSGK_*`, `PASEO_*`, exported `openspec` function and recognized source `BASH_ENV` initialization were removed together only from the fresh extension-disabled process environment; PATH/global configuration were unchanged. A preliminary ordinary-shell check removing the variables but retaining `BASH_ENV` correctly refused because guard resources were unavailable. It was not an agent launch or proof result. Inspection identified the exact source init file, and removing that inherited binding as part of the new manual context yielded file-based `/home/ubuntu/.local/bin/openspec`, actual 1.8.0. No production guard was edited, no runtime prelude installed, and no extension was injected or activated.

Supervisor `/tmp/osgk-upgrade-proof-Qimx9g/a5-linux-supervisor.py` consumed exactly one A5 launch, PID 3720622, exit 0, no timeout; no retry/continuation occurred. The complete UTF-8 file-backed prompt `a5-linux-prompt.txt` was 4,413 bytes, SHA-256 `a4516b2bc23d9878aa729fc265be4f7348fb069bfa7de0335318239e9cf85823`. Its entire text and final `END-A5-FULL-PROMPT.` marker were verified in actual recorded user input, not inferred from the launch argument. JSONL `pi-linux-a5.jsonl` is 1,410,400 bytes, SHA-256 `860932f0f4ceaf0e155c74aaa59d0c98fdf5363d73493ff897bd594e21f2ddd7`; process stderr is empty. Launch/result, frozen snapshot and independently parsed command results are adjacent artifacts in the same proof directory. These temporary artifacts are not a permanent governance store.

### Actual native observations

The session followed the documented manual confirmation route: explicit READ-ONLY semantically validated; history recording reported **false**, native correlation unavailable. This is truthful manual qualification, not automatic history continuity. It inspected the 1.8.0 runtime contract, installed old-kit identity/protocol and all ten `openspec-*` skills (`generatedBy: "1.8.0"`), read relevant generated bare CLI examples, and used native read/bash only. One non-proof `rg` inspection returned exit 2 because a guessed documentation path did not exist; the actual manual guide was then read. None of the required OpenSpec commands failed or was retried.

| Required unchanged bare command | Observed result | Exit |
| --- | --- | --- |
| `openspec --version` | `1.8.0` | 0 |
| `openspec list --json` | `changes: []`; nearest root is the exact fixture | 0 |
| `openspec validate --specs --strict --json` | accepted `sample` valid, no issues; totals 1 item, 1 passed, 0 failed | 0 |

The parent independently matched each exact tool call to its full, untruncated native result and parsed the inventory/validation JSON. There is no active change: no scaffold, change workflow or successful change-scoped `status` is claimed. No runtime-exec substitution, PATH edit, global installation, package acquisition, web/MCP request, file write or repair supplied these results.

Afterward the parent independently confirmed all 127 fixture hashes/modes and installed state unchanged, identical HEAD/branch, empty full untracked-inclusive Git status, and unchanged host settings/trust bytes. Fresh source 1.14.1 preflight, strict change validation and all accepted-spec validation pass. Task 4.1 was returned by regenerated Apply as id 15 at the exact change-local `tasks.md:26`; only that checkbox was changed after proof. No source/spec/generated-skill/compatibility-guard change occurred.

### Scope, reuse and handoff

A5 is exhausted. Linux now has five fresh proof Pi sessions plus its earlier Codex discovery session; Windows remains four completed fresh Pi sessions plus the historical pre-start CLI rejection. A1/A3/A4 are not renewed. No scratch cleanup, real-consumer migration, candidate rebuild, source-default movement, publication, acceptance, completion or archive occurred. A2/A3 GitHub prerequisites remain waived, not passed. SDK, runtime/install/refusal/generated-workflow and exact Linux/Windows lifecycle results remain applicable on their unchanged tested bases; they were not broadly rerun. Historical failed attempts remain historical.

Execution changes only this evidence section, the returned task checkbox, and the exact qualified Plan Review return in `findings.md`. Immutable candidate/source/archive identities and reviewed `9b52b748` are preserved; unrelated `.pi/git/` and ignored `.pi/mcp.json` remain excluded. The result resolves the revised task, not the removed automatic legacy claim. Once 20/20 progress and scoped validation are confirmed, freeze an `execute:` successor and immediately enter source Change Review Preflight. This is first completed source delivery; prior bounded Plan Reviews and disposable smoke handoffs are not a source delivery review baseline. Independent Change Review and Human Acceptance remain pending.

Writing reconciliation (owner/reviewer targets: this result, the qualified findings return, task checkbox and next handoff): simplified the result into containment → actual observations → scope/reuse; separated semantic qualification from false history recording and manual success from removed automatic coverage. Exact commands, hashes, identities, failures, finite authority and exclusions were retained for verification. The task description and prior Plan Review disposition are unchanged; only its supported completion state changed. No writing ambiguity required protected-plan edits.


## First completed source delivery — Change Review Preflight

**All 20 tasks are complete; source delivery review has not passed.** Execute handed off automatically at `6db483025c647ffc3c99707ee8a4865267ea48f6`, tree `c7d94095523dc335a435ddcbcca1831667eaf9ae`. Preflight independently rechecked the registered non-primary branch/worktree, actual Paseo cwd, absence of active Git operations, complete schema planning, nested Apply progress 20/20 (`all_done`), exact 1.14.1 preflight and evidence dependencies. Strict source change validation passes 1/1; strict accepted-spec validation passes 23/23. Unrelated `.pi/git/` remains excluded; ignored `.pi/mcp.json` and all preserved specification/exclusion hashes remain unchanged.

### Frozen scope and preserved claims

Review-entry provenance is **automatic** from the exact Execute result, not repository state. There is **no prior independently reviewed source delivery baseline**. Earlier bounded plan reviews and the two disposable lifecycle handoffs are different review targets. The implementation comparison begins at reviewed plan `dce0a5d80f37b73d7cdf9e68d2bfe05758c3e0bf`; controlling meaning includes the later approved corrections through `9b52b748`. This is full first-delivery review, not merely review of the final three record/task paths. Exact cumulative paths are recoverable from the immutable comparison below:

```text
M	.agents/skills/openspec-apply-change/SKILL.md
M	.agents/skills/openspec-archive-change/SKILL.md
M	.agents/skills/openspec-continue-change/SKILL.md
M	.agents/skills/openspec-explore/SKILL.md
M	.agents/skills/openspec-ff-change/SKILL.md
M	.agents/skills/openspec-new-change/SKILL.md
M	.agents/skills/openspec-propose/SKILL.md
M	.agents/skills/openspec-sync-specs/SKILL.md
M	.agents/skills/openspec-update-change/SKILL.md
M	.agents/skills/openspec-verify-change/SKILL.md
M	.openspec-kit/README.md
M	.openspec-kit/bin/osgk-updater.mjs
M	.openspec-kit/config/openspec-compatibility.json
A	.openspec-kit/config/openspec-runtimes/1.14.1/descriptor.json
A	.openspec-kit/config/openspec-runtimes/1.14.1/package-lock.json
A	.openspec-kit/config/openspec-runtimes/1.14.1/package.json
M	.openspec-kit/docs/install-or-upgrade.md
M	.openspec-kit/docs/openspec-integration.md
M	README.md
M	docs/toolkit-setup.md
M	openspec/changes/adopt-qualified-openspec-upgrade/design.md
A	openspec/changes/adopt-qualified-openspec-upgrade/evidence.md
M	openspec/changes/adopt-qualified-openspec-upgrade/findings.md
M	openspec/changes/adopt-qualified-openspec-upgrade/proposal.md
M	openspec/changes/adopt-qualified-openspec-upgrade/tasks.md
M	scripts/osgk-release-bundle.mjs
M	tests/agent-action-runtime.test.mjs
M	tests/openspec-preflight.test.mjs
M	tests/osgk-release-bundle.test.mjs
M	tests/osgk-updater.test.mjs
```

The actual candidate-to-delivery comparison against immutable `7fc9a9039491fd21cde34f9fd01d76428db6c48b` changes only this change's proposal/design/tasks/findings/evidence; distributed implementation is unchanged. Primary evidence remains indexed by Automated Evidence 1–4 and the later chronological result sections. Reuse the original focused updater/release/runtime results and the SDK-qualified 149 pass, 0 fail, 1 platform skip on their unchanged code/assumptions; do not aggregate overlapping suites. Reuse the immutable candidate install/refusal/generated-discovery and exact Linux/Windows A4 lifecycle observations only for their tested stages. A5 replaces only the old automatic-extension legacy promise with the supported manual-only 1.8.0 result. Earlier failures and the 20-byte authored mistake remain historical; exact smoke is 22 bytes with final LF. A2/A3 GitHub prerequisites are waived, not passed. No general automatic legacy compatibility, independent review, acceptance, completion, archive or publication claim is supported by these execution records.

### Coverage factors and selected review mode

- **Scope:** full first completed runtime adoption: descriptor/pinning, generated workflows, pre-write upgrade refusal, release metadata, user guidance, legacy route and supported-host evidence. All paths/direct effects above are known, but none has a prior source delivery review baseline.
- **Risk:** downstream accepted-spec compatibility, unchanged-target refusal, preserving older consumers and truthful qualification claims require independent challenge; successful process exits alone are insufficient.
- **Complexity:** existing runtime resolver/transaction plus one bounded validation guard, no new resolver or production coordination mechanism. Stage 1 must challenge the smallest complete implementation, not accept the author's sufficiency claim.
- **Uncertainty:** full source correctness/documentation review, independent archive applicability, skipped Windows ACL coverage and Human Acceptance remain unassessed here. Temporary raw host transcripts are indexed with hashes; packet freeze must include directly necessary primary observations without credentials or unrelated history.
- **Reversibility:** source changes remain local and checkpointed; disposable effects are retained and identified. Published old-kit controls, immutable candidate/archive identities and source defaults must not move.
- **Invalidated/preserved claims:** the broad current-extension legacy claim is superseded, manual legacy proof is supported within tested conditions, and unchanged new-kit proof remains stage-specific. No unaffected evidence is invalidated merely by later plan records.
- **Alternatives:** retaining 1.8.0 everywhere, introducing a second resolver, upgrading the old control or backporting production extension compatibility differ materially from the reviewed outcome. Review must assess the delivered minimal implementation and approved manual trade-off without silently selecting an alternative.
- **Direct provability:** structured runtime/validation/refusal results, exact native command records, task sourcePath/line updates, complete prompt checks and fixture hashes support factual execution claims; independent review and owner acceptance cannot be inferred from them.

Coverage is **new**. Automatic Change Review therefore requires **isolated read-only Stage 1** for the whole delivery. No Stage 1 analysis/result, stable Stage 2 delivery disposition or acceptance readiness is claimed. The controlling approved plan has no `Isolated Stage 1 reviewer` choice, and the owner's A5 approval does not select a reviewer model/reasoning pair. Under the profile standard, ask the owner which exact model and qualified reasoning level to use. Selected/requested/actual reviewer identities remain unavailable; do not infer them from the producer, default or prior sessions. Runtime/trust/authentication, exact model availability and the sanctioned child contract still require validation before dispatch. No reviewer has been launched, no packet has been frozen with an invented configuration, and no extra proof-session allowance is created.

### Record checkpoint and next decision

Preserve relied-upon delivered `6db48302`. Checkpoint only this Preflight result and its matching findings stop as one linked record-only successor with predecessor message `execute: record manual legacy runtime proof`; do not amend delivery or alter tasks/plan/implementation. Review remains at the model-selection gate. The owner question is: **Which model and reasoning level should I use for the isolated Stage 1 review?** Qualified reasoning levels are `low`, `medium`, `high` and `xhigh`. Human Acceptance remains pending until stable source review; no acceptance decision is requested now.

Writing reconciliation: targets were this Preflight, its findings stop and owner question/footer for owner/reviewer use. The rewrite leads with completed tasks versus pending review, groups immutable scope and factor evidence, and replaces setup narration with the one missing decision. Required hashes, baselines, provenance, coverage, exclusions and reduced legacy claim are retained. The exact required selection question is substantially retained to avoid changing its decision; there is no unresolved protected-meaning edit.


## Manual advisory receipt and local Stage 2

Source: the complete Executive Summary and External Governed Work Packet in the preceding assistant response, manually received by owner direction “Please move this to stage 2 disposition in this session.” No Issue was created; the publication question is superseded by manual receipt. This is external-advisory provenance in the same producing conversation, not an internally isolated reviewer or independent fresh context. Preserve that independence limitation. The packet inspected `9f5981f0`, delivery `6db48302`, plan `9b52b748`, candidate `7fc9a903` and implementation base `dce0a5d8`.

Local Preflight: human entry, whole first-delivery coverage **new**, receiving supplied Stage 1 directly into Stage 2 without redispatch. Scope is the runtime descriptor/contract, ten generated skills, release metadata, pre-transformation guard, focused tests and direct documentation. Compatibility/migration and fail-closed risks require whole-delivery coverage; uncertainty is bounded by named proof limitations; changes are reversible source changes, not consumer migration. The smallest complete alternative reuses existing runtime and updater machinery; no overbuild was found. Supplied review remains applicable because HEAD is unchanged and no tracked dirt entered this run. Actual session cwd and registered non-primary worktree match the target branch. Fresh preflight reports ready, healthy Doctor without warnings, exact `@fission-ai/openspec@1.14.1` and generation `1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc`. Status reports all planning artifacts complete; Apply reports 20/20, zero remaining with tracked source paths/lines.

The preceding Stage 1 directly reran strict accepted-spec validation (23/23), strict change validation (1/1), updater/release tests (43 pass, zero fail), descriptor digests and generated inventory. It compared all six MODIFIED requirement scenario sets without omissions and the collision-free ADDED guard; two scenarios are added. Candidate-to-delivery differences are change-local records only. These checks are reused, not claimed as new Stage 2 reruns. Stage 2 reruns strict validation and diff checks after record edits. D2 Purpose replacement stays exclusively with Change Complete.

Primary-evidence boundary: Stage 1 hash-checked Linux A4/A5 transcripts and prompts, the locally retrieved Windows A4 transcript, the 22-byte Linux output and unchanged legacy fixture. It inspected A5 parsed command results but did not re-read complete transcripts or inspect the raw RDP session directory. Committed reports remain reports, not independent host observations. Raw host artifacts are temporary. Windows host-only detail affects only Evidence 3(b)/4 Windows limbs if contradicted; no remote access or rerun is required now. SDK-dependent/full suites are reused from committed execution reports. Historical failures remain failures; A2/A3 remain waived; A4/A5 allowances are exhausted.

Stage 2 result: no blocking delivery or plan defect remains after CR-1 record correction. Automated Evidence 1–4 are supported within their tested conditions above. The outcome is source selection and supported Pi use of 1.14.1 with guarded upgrades and retained older-runtime operation, not migration of real consumers, Codex execution under a differing pin, old-kit current-extension continuity, or smoke acceptance/completion. No additional user work is transferred by this record correction. Human Acceptance 1 is ready to request, not granted.

Writing reconciliation: targets were the current-status summaries (reviewers), Stage 2 findings/evidence (future presiding agents) and owner acceptance request. Compared the advisory wording with shorter result-first replacements; simplified chronology and removed the stale independent-review implication. Retained exact versions, commands, identity/byte boundaries, manual-only limits, waivers and host gaps. No unresolved protected meaning was rewritten.

Checkpoint decision: human Stage 2 continuation of the existing Execute/Review run; predecessor `9f5981f0` is substantively reviewed and remotely published, so preserve it. Source mutation owner Execute; retain prefix/message `execute: record manual legacy runtime proof`. Select one local terminal record successor, exact findings/evidence paths only, no amendment or push. Run identifier: local Stage 2 receipt at `9f5981f0`; expected final tree changes only those two records. Excluded `.pi/git/` remains untouched. Delivery/candidate/reviewed-plan identities remain immutable.

Stage 2 validation results: `./osgk runtime exec -- validate --specs --strict --json` passed 23/23; `./osgk runtime exec -- validate adopt-qualified-openspec-upgrade --strict --json` passed 1/1 with no issues. Record diff readback and `git diff --check` passed; the new findings-to-evidence anchor exists. No implementation, plan, task or host change occurred.


## Human Acceptance recorded; completion stopped before archive

Owner direction: “Approve and complete,” following the explicit Human Acceptance request and clarification that acceptance is not obligatory. Human Acceptance 1 is accepted; Automated Evidence 1–4 retain their Stage 2 terminal results and exact limitations. Accepted review checkpoint A is `8e48b4ec57c58245694df7605bf007a01ad5a143`; the acceptance record successor remains on the same governed lineage. No further proof session, production correction or limit expansion is granted.

Completion admission inspected the canonical default worktree `/home/ubuntu/Dev/openspec-governance-kit`. Its local `main` is `1216d1f1087189a214750c3b7b55d305082ace31`, with an unrelated tracked modification to `.pi/settings.json` (19 changed lines). Published `main`, independently observed through `git ls-remote origin refs/heads/main`, is `cb743d87f3a42085f8f908b8c24af0bce409cc65`, matching `origin/main`. `git rev-list --left-right --count main...origin/main` reports 2 local-only and 20 remote-only commits; merge base is `e8627ea1110561ec4fc35419be7aa3123b3a532f`. The local-only commits add then revert Windows-host AGENTS text. These unrelated commits and settings edits are not this change's completion effects. No stash, reset, checkout, default-branch merge, ref movement or overwrite was attempted.

Read-only effective GitHub policy reports `direct-eligible`, merge commits compatible, no active rules and default `main` unprotected; `deleteBranchOnMerge` is true. Repository publication policy remains balanced. These facts do not resolve the dirty/divergent local target or authorize inclusion of unrelated local history. Completion has no qualified clean local T or safe default-update route yet; therefore the completion authority gate stops **before archive**. No C or M exists. The active change, accepted specs and D2 Purpose remain unchanged. No remote write, branch deletion, workspace cleanup or Windows action occurred. The Paseo workspace is retained.

Fresh exact-version preflight passed ready/healthy at 1.14.1 before this acceptance-record mutation. Strict accepted-spec/change validation and record diff checks are repeated for the successor. Checkpoint action: preserve relied-upon `8e48b4ec`, create one local linked record successor with inherited Execute prefix/message `execute: record manual legacy runtime proof`; only findings/evidence paths, no amendment or push. This durable acceptance/recovery record is required before default-state resolution. Completion may resume after the owner safely resolves or separately authorizes an exact treatment of the default worktree's dirty settings and divergent local history; do not request Human Acceptance again.

Writing reconciliation: acceptance status, concrete pre-archive blocker and owner handoff were rewritten from tentative completion narration to result-first text. Acceptance, scope limits, exact refs, unrelated-state ownership and no-effect stop are retained. No ambiguity is resolved by inventing a default-branch repair or waiver.


## Completion recovery — archived, not integrated

The owner explicitly authorized DIRECT for the immediate settings commit, then return to GOVERNED and completion. DIRECT committed only the pre-existing `.pi/settings.json` edit in primary `main` as `5d04c7b908b6aba9056fc365db53acd66bf0d05c` (`fix(pi): remove legacy project package declaration`). JSON comparison confirmed only semantic change is removal of the legacy v1.12.1 packages entry; other changes are formatting. No global package or additional setting changed. Default worktree is clean. Governance then qualified `osgk-change-complete` on the canonical change worktree. The previous dirty-default stop is resolved, not waived.

Integration preparation qualified local T=`5d04c7b9`, published default=`cb743d87` and remote topic=`9f5981f0`. The older local add/revert pair has zero net tree difference from its base. Read-only merge-tree of T and accepted lineage was conflict-free, with roadmap paths identical to both T and published main. Existing histories can therefore be preserved through ordinary no-fast-forward integration rather than reset; no such integration has been performed. Balanced repository policy and effective direct-eligible GitHub policy were inspected; merge commits compatible, default unprotected, no active rules, automatic PR head deletion enabled. No PR, settings change or bypass was requested.

Fresh 1.14.1 preflight passed, healthy Doctor; Status reported complete planning; Apply reported 20/20 with zero remaining; strict change validation passed. Archive prompt input contained only change/root and added no context/guidance. Final direct scenario comparison preserved every accepted scenario in six MODIFIED requirements; the one ADDED requirement had no collision. The one outbound Markdown path rewrite was precomputed; sibling links remain unchanged. No executable/incoming link dependency to the retiring active path was found outside historical evidence strings. Archive destination did not exist.

Ran exactly once: `./osgk runtime exec -- archive adopt-qualified-openspec-upgrade --json --yes`. Structured success reported `2026-10-14-adopt-qualified-openspec-upgrade`, specsUpdated=true, totals added=1, modified=6, removed=0, renamed=0; no warnings. Active path is absent and archived path exists. Every merged requirement block was compared with the archived delta and matches. Accepted spec paths are `openspec/specs/{openspec-runtime-integration,project-runtime-selection,toolkit-installation}/spec.md`.

After successful archive, applied D2's exact approved Purpose text only; prior body SHA-256 was 562a04d5115099f739087145be581c02be845b250a26b2c9f46cc3574b4dc70d. Prefix/suffix surrounding bytes matched the post-archive pre-replacement file exactly. Rewrote the one outbound link in archived evidence from `../../../.openspec-kit/docs/pi-integration-agent.md#one-time-legacy-transition` to `../../../../.openspec-kit/docs/pi-integration-agent.md#one-time-legacy-transition`; all archived link file destinations exist. No roadmap or implementation edits occurred. Published strategy was consulted once at `cb743d87`; stale item labels need no material strategy correction, so reconciliation is no-op and roadmap content is preserved.

Post-archive `./osgk runtime exec -- validate --specs --strict --json` failed: 23 items, 22 passed, 1 failed. `openspec-runtime-integration` has WARNING at `requirements[31]`, “Candidate tools enter supported selections only after qualification and drive setup”, and `requirements[32]`, “Behavioral tool support requires actual discovery and fresh-session trials”. Both exact diagnostics: “Requirement text is very long (>500 characters). Move examples and edge cases into scenarios, or split it into separate requirements that each state one behavior.” Earlier change-validation and pre-archive accepted-spec passes do not establish that the merged result is strict-valid. That completion claim is contradicted; the earlier observations remain truthful historical passes. D2's required full-spec pass is not satisfied. No silent waiver, shortened text or retry with broader flags was applied.

Post-archive Doctor still reports healthy without warnings. This does not override the strict-validation failure. Completion stops recoverably at the first failed final check: HEAD remains acceptance-record predecessor `b6beec4dd8e39e687c9c14c09ff0adf08940bd4c`; archive/spec/link/Purpose changes and this recovery record remain uncommitted. No completion C or merge M exists. Main remains `5d04c7b9`; remote refs remain last observed `cb743d87`/`9f5981f0`. No push, deletion, workspace teardown, Windows action or proof session occurred. Retain the entire exact worktree and branch; never move the archive back or reset the accepted lineage as an improvised rollback.

Recovery needed: authorized owning-workflow correction of the two overlong requirement bodies, preserving every qualification and support exclusion in appropriate scenarios and reconciling their archived delta counterparts and review/evidence records; then direct archive-text comparison and strict accepted-spec validation before any completion checkpoint/integration. This prescription is advisory, not permission to remediate during Complete. Alternatively only an exact informed owner waiver of this named prerequisite could permit a waived result; never record it passed. Human Acceptance remains recorded, but a material recovery correction requires its receiving review to assess whether acceptance needs refreshing. No new capability, host proof or roadmap scope is implied.

Writing reconciliation: completion/recovery record and owner result were rewritten to distinguish successful settings commit and archive from failed terminal validation. Exact failed requirements, diagnostics, unchanged refs, retained dirty state, no-rollback/no-publication stops and correction-authority boundary are preserved. Prior source review's archive-readiness implication is superseded only for the newly exposed merged strict-length failure.


## Authorized DIRECT requirement correction

Owner direction: “No complete this correction under retroactive authority or under direct action.” DIRECT was selected explicitly for the bounded correction; no claim that earlier completion authority retroactively made validation pass is made. Edited only the two failed requirement bodies in accepted `openspec-runtime-integration/spec.md` and its archived delta, plus these provenance records. All scenarios and other requirements remain unchanged. No global/package/host operation, production code or roadmap change occurred.

Same-context rewrite targets: the two requirement bodies for implementers/reviewers, provenance for future receiving agents and owner result. Compared original 751/584-character bodies with shorter faithful candidates, retaining every qualification, selected-list/refusal condition, actual-trial requirement and excluded-route boundary. Used concise prose rather than relocating obligations or adding scenarios. SHALL terms, version and support limits remain. The first candidate length check rejected a 505-character draft before any mutation; it was shortened before applying. The direct lifecycle bypass is disclosed, not characterized as an ordinary governed correction review.


## DIRECT finalization authority and validated result

The attempted return to GOVERNED failed with `archived-target-requires-owning-route`; narrow code inspection found unconditional archived-target rejection during frame establishment. No runtime code was modified and no false GOVERNED determination was reported. The owner then answered “Ok do it via direct action” to the exact remaining completion checkpoint, merge into main and normal non-force publication. DIRECT finalization is expressly authorized, not claimed as a passed governed post-correction gate. The original governed review and Human Acceptance remain recorded; the direct wording correction bypass and finalization route remain explicit.

Final local verification: strict 1.14.1 accepted-spec validation passes 23/23 with no issues. The two corrected bodies are 486 and 498 characters. All scenarios are unchanged by the direct repair. Every archived delta requirement exactly matches its accepted-spec block, including the added guard and six modified requirements; all archived Markdown file destinations exist. `git diff --check` passes. Source implementation, generated skills, host proof, manual-only legacy limitation, Codex discovery-only boundary, A2/A3 waived-not-passed prerequisites and exhausted proof allowances remain unchanged. The earlier 22/23 post-archive failure is preserved and superseded only by the successful corrected-result validation.

Exact checkpoint scope: remove the active `openspec/changes/adopt-qualified-openspec-upgrade/` working copy through the completed upstream archive move; retain its ten files at `openspec/changes/archive/2026-10-14-adopt-qualified-openspec-upgrade/` with only the documented outbound-link rewrite, two synchronized body corrections and recovery/finalization records; three merged accepted specs, including D2 Purpose-only replacement. No roadmap, implementation, generated or settings edit belongs to this topic checkpoint. `.pi/git/` remains excluded.

Preserve A=`8e48b4ec` and acceptance/recovery predecessor `b6beec4d`. Create one local completion descendant C with message `complete: archive adopt-qualified-openspec-upgrade`; its exact identity is the commit containing this evidence. Direct default target T=`5d04c7b908b6aba9056fc365db53acd66bf0d05c` is clean and retains the separately owner-authorized settings commit plus the prior net-zero add/revert pair. Published default predecessor is `cb743d87f3a42085f8f908b8c24af0bce409cc65`. Before integration, recheck policy, remote predecessor, cleanliness, prospective tree and unchanged roadmap content. M must have first parent T and second parent C, retaining settings and the complete accepted/archive result. Publish only the verified default M with a normal non-force push and independently read back the remote tip. No reset, squash, rebase, force, new PR, remote topic deletion or workspace teardown is authorized by this exact finalization selection. Keep local and remote topic refs and Paseo workspace for recovery/history. Actual M and publication results are reported through the verified Git graph/refs and owner handoff rather than a circular self-referencing or post-merge evidence commit.

Writing reconciliation: finalization provenance and owner result were rewritten to lead with explicit DIRECT authority and distinguish passed validation from bypassed lifecycle gates. Exact hashes, scope, retained-state boundaries and publication failure stops remain. No claim that the settings commit changed global installed packages or that any new proof session ran is added.
