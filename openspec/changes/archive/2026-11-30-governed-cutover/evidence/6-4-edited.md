# Task 6.4: the five edited specs read against v2 and the kept tooling

Task 6.4 of change `governed-cutover`, edited-spec part: a read-only audit.
It reads every requirement of `line-ending-tolerance`, `test-suite-contract`,
`project-integration-check`, `repository-test-limits` and
`default-branch-integration` as it stands after this change. That is the
accepted spec (`openspec/specs/<name>/spec.md`) with this change's delta
(`openspec/changes/governed-cutover/specs/<name>/spec.md`) applied. Each
requirement and its scenarios are checked against what v2 and the kept
tooling do.

- **Checkout read:** `change/governed-cutover` at
  `24aed37a962da108c54bf6c84c25ca1820665fd3`, 2026-11-30.
- **Citations use the post-swap paths.** `.openspec-kit/…` is read from
  `openspec-kit2/…` on this branch: the swap's `git mv` and the reviewed
  substitutions rename only paths, so the line numbers are the same. A file
  marked *(staged)* is read from
  `openspec/changes/governed-cutover/swap/files/<path>`. Other paths
  (`scripts/test-rules.mjs`, `scripts/host-test-lock.mjs`, `osgk-test`) are
  kept repository tooling, which the swap leaves unchanged.
- **Verdicts:**
  - *holds*: every named command, option, schema name, path and number exists,
    and the code or check does what the requirement says.
  - *MISMATCH*: something named does not exist, or v2 behaves differently.
  - *unclear*: the reading depends on how a term is meant, and the note says
    which reading fails.
- No code was run, and nothing but this file was written.

| spec | requirement | verdict | citation | note |
| --- | --- | --- | --- | --- |
| line-ending-tolerance | Migrated Kit text readers accept LF and CR LF equally | MISMATCH | `.openspec-kit/bin/agents-block.mjs:26-33,44-49`; `.openspec-kit/bin/lib/framework.mjs:125`; `.openspec-kit/bin/lib/records.mjs:133,171`; `.openspec-kit/bin/lib/yaml.mjs:31`; `.openspec-kit/bin/install.mjs:17`; `.openspec-kit/bin/lib/follow-ups.mjs:35,124,137`; `.openspec-kit/bin/lib/integrate-paths.mjs:13` | The `framework.md`, YAML, template/record and install-manifest readers read CR LF as LF. The `AGENTS.md` rule-block reader does not. `locate` only steps past a `\n` after the END marker, and `check` splits on `\n` and compares lines exactly. A CR LF block therefore fails `agents-block check` with "line … differs" where the LF block passes. There is no one shared line-ending rule either: each reader does its own `\r\n` replace. The single-value CR/LF rejections hold (records, follow-ups, integration paths). |
| line-ending-tolerance | Filesystem managed-file recognition ignores ending-only differences | MISMATCH | No code: `managed-drift` and `recognized` occur nowhere in `.openspec-kit/bin/`, `framework.md`, `scripts/` or the staged files; design D12 ("Updater: Dropped (no v2 updater; installation is a copy-in)") | v2 has no managed-file inventory, no recorded digests and no `recognized`/`managed-drift` result, from the working tree or from a committed base. The requirement describes v1's updater, which this change removes. The delta does not modify or remove it. |
| line-ending-tolerance | Mixed line endings in governed OpenSpec files are reported early | holds | `.openspec-kit/bin/lib/rehearsal.mjs:92-95,187-191,205,244,301` | `lineEndingKind` defines mixed as both LF-only and CR LF endings. Change `.md`/`.yaml`/`.yml` artifacts are checked before the practice archive (244, 301) and return `archive-blocked`. Synchronized specs are checked after the archive and before `validate` (205) and return `specs-invalid`. Each result lists repository-relative paths with the reason `mixed-line-endings` and the conversion fix (187). |
| test-suite-contract | The testing guide defines which test-suite limits a project declares | holds | `docs/testing.md:23-62` *(staged)* | Sizes 32-34, lanes 35-37 (large only in the slow lane), budget and timeout with the 30 s floor example 38-41, "Only a timeout fails a run" 41-42, Node `--test-timeout` covering a whole file 42-44, limits list 45-47, only down 48-52, lowest runtime 53-54, failure reporting (last output lines and log path) 55-56. |
| test-suite-contract | Each project chooses its own numbers | holds | `docs/testing.md:27-30,40-41` *(staged)* | "The project measures on its own named reference machine and chooses every number. The numbers in this repository's test rules are an example only." The floor is marked "for example". |
| test-suite-contract | Test-suite limits only go down without an owner-approved planning decision | holds | `docs/testing.md:48-52,184-188` *(staged)* | Lowering or removing is allowed. A raise, added entry or widened exemption needs an owner-approved planning decision that records the reason and the measurement. "No change may bypass the check by itself." |
| test-suite-contract | The contract is guidance that the project enforces | MISMATCH | `docs/testing.md:25-27` *(staged)*; `.openspec-kit/framework.md:972,974,1120,1224,2858` | The guide says the contract "is guidance … and no workflow of the kit checks it". v2's workflows do check part of it. `change.complete` › `ready-to-archive` judges added tests "against the project's declared sizes" and is blocked by "an added large test that the plan's tasks do not name with `Allowed large test: <path>`" (974). Review applies the project's per-test criteria (1120, 1224), and rule "Large tests" (2858) holds the same check. This also contradicts the delta's REMOVED reason for "Change Complete disposes of unplanned large tests" ("v2's completion step has no large-test disposal"). |
| test-suite-contract | Projects that share a host share one test lock | holds | `docs/testing.md:64-91` *(staged)*; `scripts/host-test-lock.mjs:5,51-99`; `scripts/test-rules.mjs:62` (lock-failure warning text: `host-test-lock.mjs:62,70`) | Heavy runs only, no hand-wrapped `flock` (73-76). One hold per test group, with a group being one runner invocation bounded by its timeout, released between groups and never expiring (77-80). Blocking waits that do not count (81-83). Lock file, holder note, `OSGK_HOST_TEST_LOCK`, the no-`flock` warning (84-91), and a project alone on its host (66-68). The details match `host-test-lock.mjs`. Note: this repository's own `check-all.mjs` holds the lock for its whole multi-group run (`docs/testing.md:252-253`). That is this repository's example, not the guide's rule. |
| test-suite-contract | The slow-lane record and release rule are conditional | holds | `docs/testing.md:57-62` *(staged)* | The record (commit, pass or fail, duration, machine, known failures) is required only with large tests. The release rule applies only with large tests and a release process. Size limits and the lane timeout apply to every project. "The contract does not say where the slow lane runs." |
| project-integration-check | A project declares at most one pre-integration check | MISMATCH | `.openspec-kit/bin/lib/integration-check.mjs:14-17,58-63,70-77,149-156,194`; `.openspec-kit/bin/integration-check.mjs:4,19` | File, keys, `version: 1`, default 300 s, maximum 600 s, `reuse-practice-pass` default `true`, and reading through `git cat-file` (never an untracked file) all hold. The staged declaration is read in place (194). Difference: v2 has no `--ref`. It reads from the index in place, or with `--tree`/`--default` from the default commit and the given tree, running both when they differ. |
| project-integration-check | An invalid declaration fails loudly | holds | `.openspec-kit/bin/lib/integration-check.mjs:16,50-64,197,206` | Unknown key, `bad-version`, `empty-command`, `non-string-command`, `bad-timeout` (0, negative, non-integer), the ceiling reason naming 600 s and `OSGK_LOCK_WAIT_FILE` (16), `bad-reuse-practice-pass` and `unparseable-yaml` all give status `invalid-declaration` with the reason. |
| project-integration-check | The helper runs the declared command without a shell | MISMATCH | `.openspec-kit/bin/integration-check.mjs:19-24`; `.openspec-kit/bin/lib/integration-check.mjs:86-121` | Holds: no shell (`spawn(command[0], …)`, 94), the checked root as cwd, the caller's environment plus `OSGK_LOCK_WAIT_FILE`, pass only on exit 0, the process group killed on timeout (88, 100), and start failure as `fail` with `start-failure:` (116). Differences: `./osgk integration-check run` is not v2's form; `run` is an unknown argument and exits 2. A timeout is reported as `fail` with the reason `timeout after <n> s` (117; framework.md:4855), not as `timed-out`. |
| project-integration-check | The helper reports one result record | MISMATCH | `.openspec-kit/bin/lib/integration-check.mjs:15,18-19,66-69,112-121,182-184,210-212` | Holds: statuses `pass`, `reused`, `fail`, `none-declared` and `invalid-declaration`; exit 0 only for `pass`/`reused`/`none-declared`; tree id, digest, exit code, duration, reason; a cleaned 40-line/4,000-character tail; `reused` with `reusedFrom`; `reuse: {applied: false, reason}`. Differences: there is no `timed-out` status (18), and the timed-out record scenario cannot occur. The top-level `lockWaitSeconds` is added only when it is non-zero (184), so a passing record with no wait does not name it (each `runs[]` entry does, 115). |
| project-integration-check | The helper checks only a clean defined tree in place | MISMATCH | `.openspec-kit/bin/lib/integration-check.mjs:178-181,192-199` | The behaviour holds in v2's in-place mode (no `--tree`): it runs in the checkout, reports the index tree id (`write-tree`), and refuses unstaged changes or untracked non-ignored files with `fail`/`dirty-checkout`, running nothing and exiting 1. The requirement's condition "Without `--ref`" names an option v2 does not have. |
| project-integration-check | The helper checks a named commit in isolation | MISMATCH | `.openspec-kit/bin/integration-check.mjs:4,19`; `.openspec-kit/bin/lib/integration-check.mjs:201-231` | v2 has neither `--ref <commit>` nor `--declaration-from <commit>`. It takes `--tree <tree> --default <commit> [--parent <commit>]`, runs in a temporary detached worktree outside the repository and removes it in `finally` (214-230). Declarations come from the default commit and the tree, both run when they differ, and the record names `defaultCommit`. |
| project-integration-check | No declaration leaves integration behaviour unchanged | holds | `.openspec-kit/bin/lib/integration-check.mjs:19,195,203`; `.openspec-kit/bin/lib/complete-steps.mjs:116,255,294`; `.openspec-kit/framework.md:999` | `none-declared`, exit 0, nothing run. `change.complete` records `pre-integration check: none declared` and treats it as passing (116, 255). |
| project-integration-check | The helper can check a tree that exists only in a temporary object store | MISMATCH | `.openspec-kit/bin/lib/integration-check.mjs:189,214-217`; `.openspec-kit/bin/lib/integrated-tree.mjs:1-3,26-30` | `runCheck` takes no object-store environment and builds no private repository with alternates, mirrored refs or copied `remote.*`/`url.*` settings. It checks out the tree with `git worktree add` in the real repository. v2's integrated tree is built in the real object store (`commit-tree`, `merge-tree`), not a temporary one. |
| project-integration-check | The record names the declaration commit | MISMATCH | `.openspec-kit/bin/lib/integration-check.mjs:114,182,225` | Holds in substance: a declaration read from the default commit is recorded with `defaultCommit`, `treeId`, `declarationDigest` and the run's `declarationFrom`. The scenario's `--declaration-from T` with `--ref C` names options that do not exist. |
| project-integration-check | The helper reuses a matching practice pass | MISMATCH | `.openspec-kit/bin/lib/integration-check.mjs:126,159-175`; `.openspec-kit/bin/integration-check.mjs:4,29` | Holds: `--practice <file>` (or `--name`), and the reasons `practice-unreadable`, `practice-unverified`, `practice-not-passed`, `target-changed`, `declaration-changed`, `opted-out` and `tree-differs:<path>`. Differences: the only path allowed to differ is the change's `ledger.md`, active or archived (126, 170-173), not the archived `evidence.md` and `evidence/` the scenario names. Reuse is keyed on `--tree`/`--default` with the default commit compared to `targetCommit`, not on `--ref` and its first parent. |
| project-integration-check | The completion step is the only lifecycle step that runs the declared check | MISMATCH | `.openspec-kit/framework.md:865,968,992,1220,4847,4849,4855` | Holds: only `change.complete` runs it, in the practice archive and before integration (968, 992, 4847). `change.execute` never runs it and reruns the failing part the record names (865). A review never runs it or checks a recorded run (1220(g), 4847). Difference: v2 has no `timed-out` result; a timeout is `fail` (4849, 4855). The "Complete returns a timeout" scenario names a status that cannot occur. Because a timeout is a fail, it is routed as one. |
| project-integration-check | Host-lock waits do not count toward the timeout | MISMATCH | `.openspec-kit/bin/lib/integration-check.mjs:80-85,90-110,113-117,184` | Holds: the wait file is under a temporary directory outside the tree (91); `<n>` and `waiting-since <epoch-ms>` are read; any other content counts as 0; the deadline is extended for completed and in-progress waits and checked again; there is no cap. Differences: a run past its timeout reports `fail` with `timeout after <n> s`, not `timed-out` (scenarios "No wait file" and "Run time beyond the waits"). The record has no top-level `lockWaitSeconds` when the wait is 0 (184; scenario "Wait covers the overrun" says 0 when no wait was reported). |
| repository-test-limits | Every test file has a size | holds | `scripts/test-rules.mjs:103-108,176-178,220-225`; `scripts/test-inventory.mjs` `TEST_SIZES` *(staged)* | `no-size`, `large-size` and `stale-size` are reported, and unsized selected files are refused with nothing run. |
| repository-test-limits | Sizes have budgets and timeouts | holds | `scripts/test-rules.mjs:23-29,34-36,49-74` | 1 s and 10 s per test, 60 s per file unless `TEST_LIMITS` gives a limit, timeout factor 2, file time as the sum of top-level durations. Only a timeout sets `failed`; over budget is a printed line. |
| repository-test-limits | Existing files keep a measured limit that only goes down | holds | `scripts/test-rules.mjs:115-128,163-169` | Compared with the merge base of `origin/HEAD`'s branch: an added entry (a renamed path is new), a raised `fileSeconds` or a widened `exempt` gives `ratchet`. Lowering or removing passes. Per-test timeouts are applied to every file (57-61). |
| repository-test-limits | The ratchet has a defined base | holds | `scripts/test-rules.mjs:96-98,119-120,147-149,215-219`; `scripts/pre-integration-check.mjs:85` *(staged)*; `osgk-test:12` | With no `TEST_LIMITS` in the base (`'absent'`), every entry is accepted. When the base is unresolved, the pre-integration check fails (`failOnUnresolvedBase: true`) and `./osgk-test` warns and runs (`false`). |
| repository-test-limits | The static check refuses forbidden patterns | holds | `scripts/test-rules.mjs:92-94,109-115` | `small-spawn` (`child_process` or `git-isolation`), `nested-runner` (`'--test'` argument or `run` from `node:test`), `clone` without an exemption, `stale-size`. |
| repository-test-limits | Both entry points enforce the rules | unclear | `osgk-test:12`; `scripts/pre-integration-check.mjs:85-99` *(staged)*; `scripts/test-rules.mjs:215-268` | Both call `runTests`: static check first, size timeouts, file limits, lane line. When the static check fails or a file is unsized, `runTests` runs no repository test and returns 1, and both entry points exit non-zero. But the staged pre-integration check then still runs `.openspec-kit/bin/check-all.mjs` and `agents-block check` (90-97). If "runs no tests" includes the kit's checks, the scenarios "Static check fails" and "File without a size selected" fail for that entry point. |
| repository-test-limits | The change lane has a budget and a timeout | holds | `scripts/test-rules.mjs:23-29,68-72,201-207,240,264-265` | Lane budget 120 s with a 240 s timeout; fast tier 15 s with a 30 s timeout (`tierOptions`). Over the timeout fails; over budget is reported as `(over budget)`. Note: in the staged pre-integration check the lane covers only the repository tests (`runTests`), not the kit checks run afterwards. |
| repository-test-limits | Every exemption gives a reason | holds | `scripts/test-rules.mjs:116-118,121-127` | `exempt-no-reason` names the file. The ratchet compares only `fileSeconds` and the `exempt` rule list, so a change to the reason alone does not widen an entry. |
| repository-test-limits | A test run names its failures and keeps its full output | MISMATCH | `scripts/test-rules.mjs:184-192,234-239,266-278`; `scripts/pre-integration-check.mjs:84-98` *(staged)*; `.openspec-kit/bin/check-all.mjs:339-343`; `.openspec-kit/bin/lib/integration-check.mjs:15,66-69` | The runner holds: failure lines after the timing and lane lines (268), a line for a size group that exits non-zero with no failing test (81-87), the full log outside the repository with its path as the last line (276), 20 kept (184-190), and no log when no tests start (219, 224). The scenario "Failure names survive a kept output tail" fails. After a failing suite the staged pre-integration check keeps going: it runs `check-all.mjs`, which prints one line per unit result (339-343; 124 units in the last saved timings), then `agents-block check` and a summary. The 40-line/4,000-character tail the integration check keeps (15, 66-69) then holds neither the failing test's name nor the log path. |
| repository-test-limits | Test runs on one host do not overlap | holds | `scripts/host-test-lock.mjs:7-31,51-99`; `scripts/test-rules.mjs:201-207,226-240,272`; `scripts/pre-integration-check.mjs:85` *(staged)* | `/tmp/host-test.lock` is held by a separate `flock` holder process that test processes do not inherit. The fast tier passes `hostLock: false`. A busy lock prints the holder line, waits and reports the wait. The lock is taken before the lane timer (233 < 240). The marker skips the wait, the lock goes when the holder dies, and no `flock` gives one warning. Note: the pre-integration check holds it for its repository test run, then `check-all.mjs` takes its own hold (`docs/testing.md:257-260`, staged). |
| repository-test-limits | CI reports the change lane on main | MISMATCH | `.github/workflows/tests.yml:5-50` *(staged)*; `docs/testing.md:298-317` *(staged)* | Holds: push to `main` and `workflow_dispatch`, `ubuntu-latest`, `nproc` and `free -m` logged, `osgk-test-logs` uploaded `if: always()`, report-only. The completion step and pre-integration check decide from local results (`docs/testing.md:313-315`). Difference: the requirement says it runs "the fast tier …, the kit's checks … and then the change lane". The workflow runs the fast tier, then the change lane (37-38), then the kit's checks (39-40), then the entry-file check. |
| repository-test-limits | The runner reports lock waits to the integration check | holds | `scripts/host-test-lock.mjs:36-49,52,57-62,70-71,79-88` | Before blocking it writes `<completed> waiting-since <ms>`; afterwards it writes completed plus this wait. Writes go to a temporary file and are then renamed. A nested run (52), a missing `flock` (70), a non-busy run and an unset variable write nothing. |
| default-branch-integration | Integration binds approved scope and qualified default facts | MISMATCH | `.openspec-kit/bin/integrate.mjs:4,13-24`; `.openspec-kit/bin/lib/integrate.mjs:147-200` | `./osgk integrate <name> --completion <commit>` binds no reviewed source base and no literal approved paths. The base is computed (`merge-base`, 194) and the paths are computed by `integratePaths` (195-197). Scope is checked against the completion entry's checked integrated tree (192-193). Holds: the source-tip check (158), the direct-eligible policy stop with no PR fallback (167-171, 79), and stopping before publication. |
| default-branch-integration | Integration preserves checkout and verifies the actual merge tree | MISMATCH | `.openspec-kit/bin/lib/integrate.mjs:50-67,74-77,180,190-200` | v2 uses no owned temporary worktree. The merge is built with `merge-tree`/`commit-tree` outside every checkout, so the operator checkout is untouched. Parents are default then completion and are verified (60, 77). The tree change is checked against `integrate-paths` (198-200), and an already-integrated completion is handled (180). On a conflict nothing is merged, but no temporary state is retained or reported as the scenario says (57, 191). On the local-only route the default's holder checkout is fast-forwarded (63). |
| default-branch-integration | Publication is an exact non-force update with independent read-back | holds | `.openspec-kit/bin/lib/publish.mjs:19-23,52-60`; `.openspec-kit/bin/lib/integrate.mjs:74-95,138-141,205-206` | Policy and remote tip are re-read before the push (78-80). The push is non-force and a pre-push hook requires the advertised old tip. The remote ref is read back and fetched to verify it (82-87); a failed read-back gives `uncertain`/`not-verified` with no second push. A cleanup failure is caught as `partial` while the integration stays `integrated`. |
| default-branch-integration | Cleanup selects only approved branch families | MISMATCH | `.openspec-kit/bin/branch-cleanup.mjs:3,12,17-26`; `.openspec-kit/bin/lib/branch-cleanup.mjs:17-23,155,160,201` | v2's `branch-cleanup` has no `--branch <name>` and no `--sweep`; every run assesses all eligible branches. Holds: the five default families, a repeatable `--eligible-prefix` validated (trailing `/`, refused characters, `archive` first segment refused), the default and `archive/*` never selected, and declared-family branches on the same guards. |
| default-branch-integration | Cleanup requires current safe local and remote state | MISMATCH | `.openspec-kit/bin/lib/branch-cleanup.mjs:47-71,94-108,161-199,204-221` | Holds for merged branches: containment, recheck before removal (213-214), clean (including ignored), unlocked and unoccupied, non-force `worktree remove` and expected-old `update-ref -d`, absence verified, `partial` when only part succeeds, and remote deletion only when contained in the remote default, with a lease. Differences: an **unmerged** withdrawn `change/<name>` named in the owner's words is removed after `archive/change/<name>` is made (161-198), against "require exact tip containment" and the "unmerged → retained" scenario. In published mode the remote copy is deleted (204-207) before the local worktree guard runs (209-211). |
| default-branch-integration | Paseo workspaces remain human managed | MISMATCH | `.openspec-kit/bin/lib/branch-cleanup.mjs:37-44,46-71`; no match for `paseo` in `lib/branch-cleanup.mjs`, `lib/integrate.mjs` or `lib/cleanup-list.mjs` | v2 cleanup does not recognize Paseo-held workspaces. Under a release it closes the change's finished sessions in the worktree (58-67) and removes the worktree (216). A Paseo workspace holding a merged `change/<name>` is not reported and kept as human-managed. There is no harness-teardown route or creation-time temporary designation. |
| default-branch-integration | Command results distinguish integration cleanup and uncertainty | MISMATCH | `.openspec-kit/bin/lib/integrate.mjs:18,143-145,223-229`; `.openspec-kit/bin/lib/branch-cleanup.mjs:11,140,228-234` | The schemas are `osgk-integrate/v2` and `osgk-branch-cleanup/v2`, not `…/v1`. Holds: the cleanup result is nested separately, `stopped`/`partial`/`uncertain` are not success, and stops print `code: reason`. |
| default-branch-integration | Local-only completion cleanup preserves its publication boundary | unclear | `.openspec-kit/bin/lib/integrate.mjs:133-141,217-219`; `.openspec-kit/bin/lib/branch-cleanup.mjs:140,150,170,204` | Holds: the caller's integration tip is verified against the local default (150), and local-only makes no remote call (204; 170 stops for withdrawn published branches) and claims no publication (integrate 217-218). Unclear: in local-only mode the cleanup result reports no remote state per branch, so whether it "reports remote state as retained or unobserved" depends on reading integrate's "no remote verification is claimed" as that report. |
| default-branch-integration | Integration binds the caller assessed default tip | holds | `.openspec-kit/bin/lib/integrate.mjs:99-111,162-178,184-189` | The caller's assessed tip is the completion entry's recorded "for the last pre-integration check" commit (108). A missing tip refuses (186). The default is read from the remote and fetched (164-166), or the local default is read (178), and compared before any merge (189). A mismatch stops `default-moved` with both tips. |
| default-branch-integration | Cleanup binds current release evidence rather than inferring non-use | holds | `.openspec-kit/bin/lib/branch-cleanup.mjs:34-35,58-69,160,201,213-214`; `.openspec-kit/bin/lib/integrate.mjs:138-139` | Two releases: the operation's own (`operation.branch`, passed by integrate after its effect), and the owner's words naming the branch exactly. Without one, a branch is listed and not removed. Git and session observations still apply under a release (209-211). Changed facts keep the branch. There is no persistent registry. |
| default-branch-integration | Qualified native cleanup and canonical release identity | MISMATCH | `.openspec-kit/bin/lib/branch-cleanup.mjs:14,46-54,142-146` | Holds: canonical primary and common-directory identity (142, 54), and primary and caller paths protected (50-51, 146). Difference: v2 has no creator-native or owner-native evidence, no launcher-not-found test and no installed-but-unavailable provider state. It relies on its own session records (`osgk session find`). |
| default-branch-integration | Qualified default imports do not become topic approval | MISMATCH | `.openspec-kit/bin/lib/integrate-paths.mjs:20-37`; `.openspec-kit/bin/lib/integrate.mjs:195-200` | Holds: topic-exclusive commits are each checked against their default-side parent, and ambiguous or octopus ancestry stops. Difference: no approved path list is given, and `integrate-paths`' own output is the accepted set. An unapproved effect that a later commit reverted is just listed, so integration does not refuse it as the scenario requires. |
| default-branch-integration | Local cleanup takes an explicit qualified default | MISMATCH | `.openspec-kit/bin/branch-cleanup.mjs:3,16-26`; `.openspec-kit/bin/lib/branch-cleanup.mjs:147-150` | The `--local-only` CLI accepts no default-branch or integration-tip input. Without them, `cleanupBranches` infers the default from the primary checkout's `symbolic-ref HEAD` (147), which the requirement forbids. Only integrate's internal call passes both (`lib/integrate.mjs:139`). |
| default-branch-integration | Published cleanup fast-forwards the local default | MISMATCH | `.openspec-kit/bin/lib/branch-cleanup.mjs:140`; `.openspec-kit/bin/lib/integrate.mjs:88-95` | `branch-cleanup` never moves the local default; `localDefault` is always `not-applicable` ("published: integrate moved and published the default"). Integrate's `publishMerge` advances it instead. That path does not exclude the invoking or startup checkout or a non-primary holder, does not pass `--no-overwrite-ignore` (94), and reports no `advanced`/`current`/`retained`. |
| default-branch-integration | Local default outcome is reported and never blocks | MISMATCH | `.openspec-kit/bin/lib/branch-cleanup.mjs:140,232` | `localDefault` exists and is shown on one line, but its status is always `not-applicable`, with no before or after tips. `advanced`, `current` and `retained` are never produced. The inventory and local-only scenario holds. |
| default-branch-integration | Integration accepts a qualified completion lineage | MISMATCH | `.openspec-kit/bin/integrate.mjs:13`; `.openspec-kit/bin/lib/integrate.mjs:190-200`; `.openspec-kit/bin/lib/integrate-paths.mjs:17-37` | Holds: lineages with merges of the default are integrated (default-side parent), and deletions are in the path set (`--no-renames`). Difference: the call cannot bind **B**, **T** or the reported paths (`<name> --completion <commit>` only). The scenario "Only net paths are approved" cannot be run, because paths are computed and not passed. |
| default-branch-integration | Integration reports its checked paths read-only | holds | `.openspec-kit/bin/integrate-paths.mjs:12-27`; `.openspec-kit/bin/lib/integrate-paths.mjs:47-67`; `.openspec-kit/bin/lib/integrate.mjs:194-197` | `--tip --base --expected-default --json` exist. There is no fetch or write. Integrate uses the same `integratePaths` function and stops on its `stopped`. Ambiguity throws, giving `stopped`, a reason and `paths: []`. Note: integrate passes the merge base of the completion and the default as `base` (194), not the caller's planning base. |
| default-branch-integration | Integration compares paths literally and accepts brackets | MISMATCH | `.openspec-kit/bin/lib/integrate-paths.mjs:12-15`; `.openspec-kit/bin/lib/integrate.mjs:198-200`; `.openspec-kit/bin/integrate.mjs:13` | Holds: `[`/`]` are accepted; `*`, `?`, backslash, control characters, a leading `-` or `/`, drive prefixes, empty, `.` or `..` segments and non-normalized paths are refused; comparison is by string and never as a pathspec. Difference: the scenario's `./osgk integrate --path jobs/Table[Column].json` names an option v2's integrate does not have. |
| default-branch-integration | Integrate passes declared prefixes to its cleanup | MISMATCH | `.openspec-kit/bin/integrate.mjs:13,18-23`; `.openspec-kit/bin/lib/integrate.mjs:138-139,148` | v2's `integrate` has no `--eligible-prefix`: the option is an unknown argument (exit 2), and `operationCleanup` passes no prefixes. |

## Counts

| spec | rows | holds | MISMATCH | unclear |
| --- | --- | --- | --- | --- |
| line-ending-tolerance | 3 | 1 | 2 | 0 |
| test-suite-contract | 6 | 5 | 1 | 0 |
| project-integration-check | 12 | 2 | 10 | 0 |
| repository-test-limits | 12 | 9 | 2 | 1 |
| default-branch-integration | 19 | 4 | 14 | 1 |
| **total** | **52** | **21** | **29** | **2** |

## Mismatches

Each item gives the requirement's exact text (or its decisive sentence) and
how v2 or the kept tooling differs.

1. **line-ending-tolerance: "Migrated Kit text readers accept LF and CR LF equally".**
   Text: "The Kit readers that parse or compare `framework.md`, the rule block in
   `AGENTS.md`, templates, YAML, the install manifest, and Git-derived facts and
   targets SHALL give the same result for LF and CR LF input under one shared
   line-ending rule." Differs: `agents-block check`
   (`.openspec-kit/bin/agents-block.mjs:26-33,44-49`) fails a CR LF rule block
   that passes as LF. Each reader normalizes on its own; there is no one shared
   rule.
2. **line-ending-tolerance: "Filesystem managed-file recognition ignores ending-only differences".**
   Text: "When the Kit recognizes installed managed files from the working tree,
   … SHALL be recognized. … reported as managed drift. Recognition from an exact
   committed base SHALL keep comparing exact bytes." Differs: v2 has no
   managed-file recognition, digests or `recognized`/`managed-drift` results. It
   is v1 updater behaviour (design D12, "Updater: Dropped"), which the delta
   leaves in place.
3. **test-suite-contract: "The contract is guidance that the project enforces".**
   Text: "The section SHALL state that the contract is guidance, that each
   project enforces it with its own runner or check, and that no Kit workflow
   checks it." Differs: v2 workflows check part of it. `change.complete`
   blocks on an added large test that the tasks do not name with
   `Allowed large test: <path>`, judged against the project's declared sizes
   (`.openspec-kit/framework.md:972,974`). Review applies the project's
   per-test criteria (1120, 1224), and rule "Large tests" (2858) does the same.
   The delta's REMOVED reason for "Change Complete disposes of unplanned large
   tests" ("v2's completion step has no large-test disposal") is also
   contradicted by these lines.
4. **project-integration-check: "A project declares at most one pre-integration check".**
   Text: "The helper SHALL read the file from the tree being checked: the index
   without `--ref`, the named commit with `--ref`, never an untracked file."
   Differs: v2 has no `--ref`. It reads from the index, or from `--default`'s
   commit and `--tree`'s tree, running both declarations when they differ.
5. **project-integration-check: "The helper runs the declared command without a shell".**
   Text: "`./osgk integration-check run` SHALL run the declared `command` … a
   timeout (reported as `timed-out`) …" Differs: there is no `run` subcommand
   (an unknown argument exits 2). A timeout is `fail` with the reason
   `timeout after <n> s`.
6. **project-integration-check: "The helper reports one result record".**
   Text: "The helper SHALL print one record stating `status` (`pass`, `reused`,
   `fail`, `timed-out`, `none-declared` or `invalid-declaration`), … `lockWaitSeconds`
   when the command ran …" Differs: there is no `timed-out` status. The
   top-level `lockWaitSeconds` is left out when it is 0.
7. **project-integration-check: "The helper checks only a clean defined tree in place".**
   Text: "Without `--ref`, the helper SHALL run in the current checkout, …"
   Differs: v2 has no `--ref`; the in-place mode is "without `--tree`". The
   behaviour otherwise holds.
8. **project-integration-check: "The helper checks a named commit in isolation".**
   Text: "With `--ref <commit>`, the helper SHALL create a temporary detached
   worktree of that commit … With `--declaration-from <commit>` as well, it SHALL
   read the declaration from that commit …" Differs: neither option exists.
   v2 takes `--tree --default [--parent]`, reads the default's and the tree's
   declarations, and records `defaultCommit`.
9. **project-integration-check: "The helper can check a tree that exists only in a temporary object store".**
   Text: "The check library SHALL accept a `tree` id with a real `ref` commit and
   a temporary object store environment … and SHALL check `tree` in a private
   temporary repository …" Differs: no object-store input and no private
   repository. v2 uses `git worktree add` in the real repository, and
   integrated trees are written to the real object store.
10. **project-integration-check: "The record names the declaration commit".**
    Scenario text: "**WHEN** `--declaration-from T` is given with `--ref C`".
    Differs: these options do not exist. The behaviour (`defaultCommit`,
    `treeId`, `declarationDigest` in the record) holds.
11. **project-integration-check: "The helper reuses a matching practice pass".**
    Text: "With `--ref <commit>` and `--practice <path>` … only the change's
    archived evidence differs", and the scenario names
    `openspec/changes/archive/<YYYY-MM-DD>-<change>/evidence.md` or its
    `evidence/`. Differs: v2 allows only the change's `ledger.md` (active or
    archived) to differ (`.openspec-kit/bin/lib/integration-check.mjs:126,170-173`).
    Reuse is keyed on `--tree`/`--default`, with the default commit compared
    to `targetCommit`, not on `--ref` and its first parent.
12. **project-integration-check: "The completion step is the only lifecycle step that runs the declared check".**
    Text: "A `timed-out` result SHALL be routed in the same way as `fail`", and
    the scenario "**WHEN** the completion step's check reports `timed-out`".
    Differs: v2 has no `timed-out` result; a timeout is `fail`. The rest holds
    (`.openspec-kit/framework.md:865,968,992,1220,4847`).
13. **project-integration-check: "Host-lock waits do not count toward the timeout".**
    Scenario text: "the helper stops it at the timeout and reports `timed-out`"
    (twice), and "the record's `lockWaitSeconds` is 2 (0 when no wait was
    reported)". Differs: v2 reports `fail` with `timeout after <n> s`, and leaves
    out the top-level `lockWaitSeconds` when it is 0. The wait-extension
    mechanism holds.
14. **repository-test-limits: "A test run names its failures and keeps its full output".**
    Scenario text: "**WHEN** a pre-integration run with one failing test is
    reduced to its last 40 lines and 4,000 characters **THEN** the reduced output
    still names the failing test and the log location." Differs: after a failing
    suite, the staged `scripts/pre-integration-check.mjs:84-98` still runs
    `check-all.mjs` (one printed line per unit result,
    `.openspec-kit/bin/check-all.mjs:339-343`), then `agents-block check` and a
    summary line. The failure line and the log path end up outside the kept
    tail.
15. **repository-test-limits: "CI reports the change lane on main".**
    Text: "It SHALL run the fast tier (`./osgk-test`), the kit's checks
    (`node .openspec-kit/bin/check-all.mjs`) and then the change lane
    (`./osgk-test --integration`) …" Differs: the staged
    `.github/workflows/tests.yml:35-42` runs the fast tier, the change lane, the
    kit's checks, then `agents-block check --entry-files`, the order that
    `docs/testing.md:303-307` (staged) also states.
16. **default-branch-integration: "Integration binds approved scope and qualified default facts".**
    Text: "`./osgk integrate` SHALL bind one repository, compatible remote,
    symbolic default, reviewed source base, exact approved branch tip and literal
    approved paths." Differs: the CLI is `<name> --completion <commit>`. The base
    and paths are computed inside (`.openspec-kit/bin/lib/integrate.mjs:194-200`),
    and scope is bound to the completion entry's checked integrated tree.
17. **default-branch-integration: "Integration preserves checkout and verifies the actual merge tree".**
    Text: "Integration SHALL work in an owned temporary worktree …", and the
    scenario "exact recoverable temporary state is retained and reported".
    Differs: no worktree is used (`merge-tree`/`commit-tree`), and no temporary
    state exists to retain on a conflict. On the local-only route the default's
    holder checkout is fast-forwarded.
18. **default-branch-integration: "Cleanup selects only approved branch families".**
    Text: "`./osgk branch-cleanup` SHALL support exactly one of `--branch <name>`
    or `--sweep`." Differs: neither option exists
    (`.openspec-kit/bin/branch-cleanup.mjs:12`). Every run assesses all eligible
    branches.
19. **default-branch-integration: "Cleanup requires current safe local and remote state".**
    Text: "Cleanup SHALL require exact tip containment …", and the scenario
    "**WHEN** state is unmerged … **THEN** cleanup retains affected state".
    Differs: an unmerged withdrawn `change/<name>` named by the owner is removed
    after its tip is kept on `archive/change/<name>`
    (`.openspec-kit/bin/lib/branch-cleanup.mjs:161-198`). In published mode the
    remote copy is deleted before the local worktree guard runs (204-211).
20. **default-branch-integration: "Paseo workspaces remain human managed".**
    Text: "Ordinary integration and cleanup SHALL report and preserve every
    Paseo-held workspace, backing worktree and held branch." Differs: v2 does
    not detect Paseo workspaces. Under a release it closes the change's finished
    sessions and removes the worktree (`lib/branch-cleanup.mjs:58-67,216`).
21. **default-branch-integration: "Command results distinguish integration cleanup and uncertainty".**
    Text: "Commands SHALL expose versioned JSON results `osgk-integrate/v1` and
    `osgk-branch-cleanup/v1` …" Differs: v2's schemas are `osgk-integrate/v2`
    (`lib/integrate.mjs:18`) and `osgk-branch-cleanup/v2`
    (`lib/branch-cleanup.mjs:11`).
22. **default-branch-integration: "Qualified native cleanup and canonical release identity".**
    Text: "Native ownership SHALL require exact current creator-native or
    owner-native evidence, launcher-not-found and no contradictory
    provider/session/metadata signal. Installed but unavailable providers SHALL
    remain unknown." Differs: v2 has none of these concepts; it uses its own
    session records.
23. **default-branch-integration: "Qualified default imports do not become topic approval".**
    Scenario text: "**WHEN** exclusive topic history contains an unapproved
    effect despite a later revert **THEN** integration refuses publication."
    Differs: no approved path list exists. `integrate-paths`' output is the
    accepted set, so a reverted effect is listed, not refused.
24. **default-branch-integration: "Local cleanup takes an explicit qualified default".**
    Text: "Local-only cleanup SHALL require caller-qualified default-branch and
    integration-tip inputs … It SHALL NOT infer default from origin or primary
    occupancy." Differs: the CLI has no such inputs, and the default is inferred
    from the primary checkout's `HEAD` (`lib/branch-cleanup.mjs:147`).
25. **default-branch-integration: "Published cleanup fast-forwards the local default".**
    Text: "After verifying the remote default tip T in published mode,
    `./osgk branch-cleanup` SHALL advance the local default branch to T only by a
    pure fast-forward …" Differs: `branch-cleanup` never does this
    (`localDefault` is always `not-applicable`, `lib/branch-cleanup.mjs:140`).
    Integrate's `publishMerge` does it, without the invoking or startup checkout
    and non-primary exclusions and without `--no-overwrite-ignore`
    (`lib/integrate.mjs:88-95`).
26. **default-branch-integration: "Local default outcome is reported and never blocks".**
    Text: "The `osgk-branch-cleanup/v1` result SHALL include `localDefault` with
    status `advanced`, `current`, `retained` or `not-applicable`, the before and
    observed after tips …" Differs: the schema is v2, the status is always
    `not-applicable`, and there are no tips.
27. **default-branch-integration: "Integration accepts a qualified completion lineage".**
    Scenario text: "the call binds **B**, **C**, current **T** and every path
    reported by `./osgk integrate-paths`", and "**WHEN** the same lineage is passed
    with only the net diff paths … **THEN** the command stops before publication
    with a scope reason". Differs: integrate takes none of **B**, **T** or the
    paths, so neither scenario can be run as written.
28. **default-branch-integration: "Integration compares paths literally and accepts brackets".**
    Scenario text: "`./osgk integrate --path jobs/Table[Column].json` accepts it
    as that literal file". Differs: integrate has no `--path`. The literal
    comparison and the validation hold.
29. **default-branch-integration: "Integrate passes declared prefixes to its cleanup".**
    Text: "`./osgk integrate` SHALL accept a repeatable `--eligible-prefix
    <prefix/>` …" Differs: integrate has no such option
    (`.openspec-kit/bin/integrate.mjs:13,18-23`).

Unclear items:

30. **repository-test-limits: "Both entry points enforce the rules".**
    Scenario text: "**WHEN** the static check fails **THEN** the entry point runs
    no tests and exits non-zero", and the same for an unsized file. The staged
    pre-integration check runs no repository test and exits non-zero, but still
    runs the kit's `check-all.mjs` and `agents-block check`. If those count as
    tests, this is a mismatch.
31. **default-branch-integration: "Local-only completion cleanup preserves its publication boundary".**
    Scenario text: "cleanup … reports remote state as retained or unobserved
    without a push or deletion". No push or deletion happens, but the local-only
    cleanup result states nothing about remote state. Only integrate's result
    says "no remote verification is claimed".
