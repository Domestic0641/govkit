# Evidence: governed-cutover

Executor session: Sonnet 5.5 medium, cost cap $20 (owner), branch `change/governed-cutover`, base `c7e3d45e4`.
Test-run budget: 10 min per run, 45 min per session. Session test time so far is summed at the end of each row.

## Group 1: early proofs

### 1.1 check-all timing

- Command: `node openspec-kit2/bin/check-all.mjs` (once, on `c7e3d45e4`).
- Result: pass, no failures. Wall time **335 s (5 min 35 s)** on 4 cores at load 0.51. That is under the 10-minute limit, so no split is needed before group 3.
- Per group (parallel set): actions 178.5 s, complete 745.9 s (own parallel units), execute 49.4 s, framework 3.7 s, interface 104.3 s, records 57.8 s, server 0.6 s, session 198.0 s, trace 0.6 s. Slowest units: complete:22 126.3 s, complete:26 109.5 s, interface 104.3 s.
- Session test time used: 5.6 min.

### 1.2 Resolving Pi extension file (design D4)

- Setup (throwaway, `/tmp/t12`, no repository change): a Git project `primary/` whose `.openspec-kit/pi/session-store.js` registers the command `osgk-probe` and writes `import.meta.url` to a marker file; a linked worktree `linked/` (branch `feat`) whose own `.openspec-kit/pi/session-store.js` throws `WRONG: linked copy imported`. The extension file `.pi/extensions/osgk-session.js` is the resolving form: it takes its own folder, asks `git rev-parse --git-common-dir` and `--git-dir`, and in a linked worktree whose primary holds `.openspec-kit/pi/session-store.js` it does `export default async function (pi) { return (await import(<primary path>)).default(pi); }`; otherwise it imports its own kit's file.
- Command: from `/tmp/t12/linked`, `echo '{"type":"get_commands","id":"1"}' | pi --mode rpc --no-session` (Pi 1.5.2, fresh process; no model call).
- Pi's load output (excerpt): `{"name":"osgk-probe","description":"probe","source":"extension","sourceInfo":{"path":"/tmp/t12/linked/.pi/extensions/osgk-session.js","source":"auto","scope":"project",...}}`. No load error, and the linked copy's throwing stub did not run.
- Marker file content: `file:///tmp/t12/primary/.openspec-kit/pi/session-store.js`. So the primary checkout's file was the one imported, from a file that lives in the linked worktree.
- Limitation: the probe stub stands in for the real session store; the real store's own load (relative imports of `../bin/lib/session-adapter.mjs`) is proven again in task 3.1's check and in task 8.3's fresh Pi load. The async default export form is the part proved here.

## Group 5: tests and tooling for the post-swap tree

### 5.1 Test sort (done before 1.3, which reads its kept list)

- Method: each of the 105 tracked files under `tests/` and `scripts/` was classified by what it imports and what it exercises (its import and path references to the v1 payload were listed with grep, and the unclear ones read in part). Result: `swap/test-sort.md` (one row and one reason per file), `swap/removed-paths.txt` (the 88 removed paths, the swap script's input), `swap/check-test-sort.mjs` (the coverage script).
- Counts: 17 kept (8 scripts, 9 test and support files), 88 removed, of which 56 are `*.test.mjs` files (the plan said "about 52").
- Judgment calls: `scripts/release.mjs` is kept with its one v1 import replaced in the staged copy (so `tests/osgk-release-bundle.test.mjs` keeps its release-driver cases); `tests/openspec-archive-transaction.test.mjs` is kept because it drives only the OpenSpec CLI; `tests/external-advisory-publication.test.mjs` is removed because it simulates a v1 standard's rule; `tests/support/git-template.mjs` is removed because only removed fixtures import it.
- Check: `node openspec/changes/governed-cutover/swap/check-test-sort.mjs` prints `ok: 105 files covered exactly once`.
- Limitation: kept files that name v1 paths in text (`scripts/pre-integration-check.mjs`, `scripts/osgk-release-bundle.mjs`, `scripts/test-inventory.mjs`, the bundle and selection tests) are adjusted in task 5.2's staged copies; whether the kept set runs green after the swap is proved in 5.2 and group 8.

### 1.3 Practice archive in a throwaway clone, and the kept v1 tests on the archived tree

- Setup: `git clone` of the worktree at `c7e3d45e4` into `/tmp/t13`, local `main` set to `206cf7970` (the real `main`). Nothing in the real repository changed.
- Command 1: `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change governed-cutover --target-ref main --json` (1.1 s). Result: **`archive-warning`**, 19 added, 8 modified, 1,056 removed, 0 renamed, **15 warnings, all "capability retired; deleted the main spec … declared by retire_capabilities"**, for exactly: agent-action-runtime, change-completion, change-execution, change-review, change-update, documentation-management, governance-action-qualification, governed-review, improvement-reporting, private-release-acquisition, project-runtime-selection, release-readiness, roadmap-development, same-context-rewrite, toolkit-upgrade. No other warning. `governed-work`, `change-initiation` and `plan-review` are not in the set (they stay until the swap). This is the waived set.
- Command 2: `openspec archive governed-cutover --yes` in the clone: archived as `2026-11-30-governed-cutover`; 16 specs remain in `openspec/specs/`.
- Command 3: each kept test file on the archived tree, `node --test tests/<name>.test.mjs`:

| Kept file (swap/test-sort.md) | Result | Time |
| --- | --- | --- |
| git-isolation | pass 2 | 0 s |
| roadmap-organization | **fail 1 of 3** | 0 s |
| pre-integration-selection | pass 8 | 1 s |
| test-rules | pass 30 | 0 s |
| openspec-archive-transaction | pass 4 | 4 s |
| host-test-lock | pass 8 | 3 s |
| osgk-release-bundle | pass 18 | 7 s |

- **Finding: one kept v1 test fails after the practice archive.** `tests/roadmap-organization.test.mjs`, "migrated roadmap links resolve from their final locations", fails with `ENOENT … openspec/specs/governance-action-qualification/spec.md`. A scan with the test's own link rule finds exactly 2 broken links among 64 files, both in archived roadmap history: one to `openspec/specs/governance-action-qualification/spec.md` and one to `openspec/specs/documentation-management/spec.md`, both retired specs. On the branch tip the scan finds 0.
- Disposition: this is the planned effect of retiring the specs, not a defect in the archive. Archived history is not rewritten (design non-goals), so the repair is in the kept test: task 5.2's staged copy of `tests/roadmap-organization.test.mjs` accepts a link whose target is under `openspec/specs/` and no longer exists (the retired spec stays readable at `v1-final`) and keeps every other link check. Recorded here so 5.2 and group 8 carry it. It needs no change to the plan's meaning.
- The other six kept files pass on the archived tree. Session test time used so far: about 6 min.

### 1.4 Real-layout rehearsal in a throwaway (design D14)

Layout (all under `/tmp/t14`, nothing pushed anywhere but a local bare repository): `origin.git` (bare; `main` = v1 `206cf7970`, plus the change branch); `primary/` (clone on v1 `main`); `wt/` (linked worktree on `change/governed-cutover`, tip `c7e3d45e4`). The real repository's `git status` shows only this task's evidence and swap files; its branch and remote refs are unchanged.

1. **Roadmap move first, as task 7.6 will:** `git mv roadmaps/<each of the 4> roadmaps/archive/2026-11-30-<name>` and commit (`bf942d114`). Four roadmaps moved, not only `action-framework`, so the layout matches task 7.6's end state.
2. **Practice archive with the move in place:** `openspec-archive-rehearsal.mjs --change governed-cutover --target-ref origin/main --json` returned **`archive-warning`**, 19 added, 8 modified, 1,056 removed, **15 warnings, all retirement warnings**. The roadmap move produced no new warning and no refusal. The real archive then ran in `wt` (`openspec archive governed-cutover --yes`, commit `e1cdfca31`).
3. **Stand-in swap commit** (`a43eb1ac9`, the tip C): deletes the worktree's `.openspec-kit/`, `.agents/skills/osgk-*`, `osgk.cmd`, `.pi/extensions/osgk.ts`, and replaces `.osgk/integration-check.yaml` with a trivial command (the real v1 suite cannot run on a tree without v1; the swap's real declaration is task 5.2's). `ls .openspec-kit` in `wt` then fails.
4. **One shell command from `wt`** (`evidence/1-4-one-command.sh`; outputs in `evidence/1-4-results.json`), calling the primary's `./osgk` by path with C, B=`206cf7970`, T=`206cf7970`:

| Step | Status | Detail |
| --- | --- | --- |
| `<primary>/osgk integration-check run --ref C --json` | **pass**, exit 0, 41 ms | ran the declared command in a temporary tree of C; tree id `5ba5e794…` |
| `<primary>/osgk integrate-paths --tip C --base B --expected-default T --json` | **ok** | 752 paths, including the deleted `.openspec-kit/**` paths |
| `<primary>/osgk integrate --branch change/governed-cutover … --path <752> --json` | **stopped**, `publication: not-attempted` | reason `GitHub policy repository identity unavailable`: v1's `integrate` reads the GitHub repository policy and the throwaway origin is not a GitHub repository. No state changed. |

   So v1's published `integrate` cannot run outside GitHub. This is a limit of the rehearsal, not of the swapped tip: the first two steps, which read the swapped tip from the primary's kit, work. The route for rehearsal is the one the Completion skill already defines for a local-only merge (step 12), made safe here as follows.
5. **Local-only integration into the clone:** `M = git commit-tree $(git merge-tree --write-tree T C) -p T -p C` gave `e0b70b51a840936dab6f90da38d075851de3a67f` (tree `5ba5e794…`, the same tree id as the integration check's; parents `206cf7970 a43eb1ac9`). `M` was pushed to the throwaway bare origin's `main` (plain `git push`). The primary's local `main` and working tree did not move: `HEAD` stayed `206cf7970`, 0 changed files. This is the shape `cutover-complete.mjs --local-only` takes (design D14): M is built as `integrate` builds it and published to the clone's own origin, and `cutover-finish.mjs` then fast-forwards the primary.
6. **What branch cleanup decided** (cleanup called as v1's `integrate` calls it, `protectedPaths: [primary]`, from a shell in `wt`; `evidence/1-4-cleanup-like-integrate.mjs`): status `assessed`; candidate `change/governed-cutover` with both tips `a43eb1ac9`: local **retained**, remote **retained**, reason `current primary or ambiguous worktree`: the linked worktree `wt` is kept because it is the startup checkout of the invoking process (the worker's own folder in the real flow). `localDefault`: **retained**, reason `default held by the invoking checkout`: the primary's `main` was not fast-forwarded. So the main checkout stays v1 until `cutover-finish.mjs`, as design D3 requires.
7. **A trap found and avoided:** calling `./osgk branch-cleanup --branch … --target <primary>` directly from `wt` is not the same as `integrate`'s call. It protects only the startup checkout `wt`, so the cleanup fast-forwarded the primary's `main` checkout to M (`localDefault: advanced`) and turned its working tree into the swapped tree. I reset the throwaway primary to `206cf7970` and used the integrate-shaped call above. Consequence for tasks 4.3 and 8.2: `cutover-complete.mjs` must reach cleanup only through `./osgk integrate` (never `branch-cleanup` directly from the linked worktree), and the rehearsal's local-only path must not call published-mode cleanup with the linked worktree as the only protected path. Recorded in `evidence.md` so 4.3 carries it.
- Result: the proof holds; no change to the plan's meaning. Session test time: a few seconds.

### 2.1 Planner count fix

- `hostByTarget(target, env, repo = cwd)` (`openspec-kit2/bin/lib/session-adapter.mjs`) now keeps only sessions whose folder has the same Git common directory as `repo` (`git rev-parse --path-format=absolute --git-common-dir`, one call per distinct folder). A folder that is gone or not a repository is not counted. It applies to both the agent-store path and the `paseo ls` fallback. Callers pass their repository: `session.mjs` (two places, `repo`) and `lib/cleanup-list.mjs` (`primary`).
- Check: group 32 of `check-session.mjs` now has a second project with the same target name (`change s`). The asking project gets `["p-1","w-2"]`, the other gets `["x-6"]`, and the no-store CLI path gives `c-1` and `c-2` respectively.
- Existing fixtures used invented folders (`/work/proj`, `/work/fast`); groups 3 and 31 of `check-session.mjs` now use their scratch repositories. `check-interface.mjs` group 4 ("another repository") expected a refusal from the harness; the other repository's planner is now not counted at all, so the return is still `left-in-records`, with the reason "no planner session of change add-x is open". The outcome the owner sees (left in records, nothing delivered) is unchanged.
- Verify: `node openspec-kit2/bin/check-session.mjs` 0 problems; `check-interface.mjs` 0 problems.

### 2.2 "Edit in the browser" line

- Removed `framework.md:24` and its blank line. `framework-server.mjs` is read-only and nothing renders the line (it is plain text of the framework).
- `node openspec-kit2/bin/check-framework.mjs` passes (rc 0). `grep -rn "Edit in the browser" openspec-kit2/` finds one line, in `reference/framework-before-m3.md:24`: that file is the hash-pinned original copy (`trace/README.md:150` holds its sha256), so it must not change; the task's "finds nothing" is met for every live file. Flagged for the reviewer.
- Whole-suite run after both fixes (`check-all.mjs`): only the interface group 4 failure above, fixed and re-run alone (0 problems). Session test time so far: about 25 min of 45.

### 3.1 Wrapper and extension resolve the governing kit (design D4)

- `openspec-kit2/bin/install.mjs`: `WRAPPER` is now the D4 sh script. It takes `git rev-parse --path-format=absolute --git-common-dir` and `--git-dir`; when they differ (a linked worktree) and `dirname(common)/<DIR>` holds `framework.md` and `install-manifest.txt` (a v2 kit), it runs that kit's `bin/osgk.mjs`; in every other case (primary checkout, no repository, v1 primary) it runs the kit beside the wrapper. `EXTENSION` applies the same rule at load time with the 1.2 shape (an async default export that imports the chosen `pi/session-store.js`). Both still use `${DIR}`, so task 3.3's rename flows through.
- `openspec-kit2/bin/lib/kit-warning.mjs` (new, in `bin/lib/`, so already in the manifest) and `bin/osgk.mjs`: before running a command, `osgk` prints one stderr line, `osgk (warning): the governing kit is the primary checkout's …`, and carries on, when the kit it runs from sits in a primary checkout other than the one the command runs in and that primary is not on `origin/HEAD`'s branch or has uncommitted changes under the kit folder. It is silent when the kit is the checkout's own, or when `origin/HEAD` is not set (the default branch is unknown then; only the dirty test applies).
- **Found while doing it:** `install-manifest.txt` was not in its own list, so an installed kit had no marker file for D4's "v2 kit" test. I added `install-manifest.txt` to the manifest (line 2). Group 8's "the kit copy is the manifest" check still passes.
- New check, `check-session.mjs` group 37 (4 s): in a throwaway primary plus linked worktree, with each kit's `bin/osgk.mjs` and `pi/session-store.js` stamped with its own path: the linked worktree's `./osgk` runs the primary's kit; the primary's runs its own; with `framework.md` removed from the primary (a v1 primary) the linked worktree runs its own; outside a repository the kit beside it runs; the extension file loads the primary's store from the linked worktree and its own from the primary and from a v1-primary case; the warning is null for a clean primary, and for the kit run in its own checkout; it names "uncommitted changes under" for a dirty kit and "not the default branch main … is on other" for a primary off its default branch; end to end, the real `osgk.mjs` from the linked worktree prints the warning on stderr, still prints the usage and exits 0, and prints no warning once the primary is clean.
- Extra, by hand (not in the suite): the installed linked worktree's extension, loading the **real** `session-store.js` through the resolving file, registered its handlers (`session_start`, `before_agent_start`, `agent_settled`, `tool_result`). That closes 1.2's limitation about the real store's relative imports at the file-load level; the fresh Pi load stays in task 8.3.
- Verify: `node openspec-kit2/bin/check-session.mjs 37 8` passes (group 37 and both group 8 parts).

### 3.2 `agents-block check --entry-files` and the regeneration (design D4)

- New `openspec-kit2/bin/lib/entry-files.mjs` (in `bin/lib/`, so installed): holds `DIR`, `WRAPPER`, `EXTENSION` (moved out of `install.mjs`, which re-exports them), `writeEntryFiles(root)`, `regenerateEntryFiles(wt)` and `checkEntryFiles({root, defaultRef})`.
- `osgk agents-block check --entry-files [--default <ref>]` (`bin/agents-block.mjs`): the default is `origin/HEAD`, else local `main` or `master`. Results: **skipped** with the reason (exit 0) when the default's tip has no `<kit>/framework.md`, or no default is found; **ok** when each of `osgk`, `.pi/extensions/osgk-session.js` and the AGENTS.md rule block equals the default branch's; **fail** (exit 1) naming each differing file otherwise.
- **Decision recorded (small departure from the design's wording):** the design says the check accepts changed files "on the completion commit". The integration check also runs on the tree *before* the completion commit exists (links-and-integration-check), so a commit trailer cannot be the test. The check instead accepts a file that differs from the default only when the checked tree holds a change **archived since the default** (an `openspec/changes/archive/` folder the default lacks) and the file equals what this kit renders. That is the same stage (change.complete after archive-change) and it also holds on the completion commit. A change that has not archived yet can never change the three files; one that archived and hand-edited a file still fails.
- `change.complete`'s `record-completion` step (`bin/lib/complete-steps.mjs`, `recordStep`) now calls `regenerateEntryFiles(wt)` after drafting the entry: it rewrites the three files from the worktree's own kit (skipped, with a stated reason, when the worktree has no `<kit>/framework.md`, as in a project still on v1) and prints one line saying what changed. The archived route's `commitChange(... all: true)` then commits them in the completion commit.
- Consequence handled: the tree checks that insist the worktree equals the checked tree outside the ledger (`checkedRecord` in `complete-steps.mjs`, and `scope` in `lib/integrate.mjs`) now also let the three entry files differ (`isEntryFile`). They are derived from the kit that was checked, and `--entry-files` re-checks them whenever it runs. Limitation to carry into review: the pre-integration check record does not cover the regenerated bytes of these three files.
- Not changed here: the `change.complete` card in `framework.md` does not yet describe the regeneration (3.4 edits `framework.md` for other reasons and is the place to add one sentence, if the owner wants it on the card).
- New check: `check-session.mjs` group 38 (a few seconds): a v1 default (skipped, with the reason); equal files (ok); an edited wrapper (fail, naming `osgk` only); a rule edited in the kit and the block regenerated mid-change (fail, naming AGENTS.md, "holds no change archived"); the same tree with the change archived (ok); an archived tree with a hand-edited block (fail, "and from what this kit renders"); regeneration is idempotent and leaves text outside the block alone; `regenerateEntryFiles` on a worktree with a drifted wrapper and an edited rule rewrites `osgk` and AGENTS.md, does nothing on a second run, and leaves a worktree with no kit untouched.
- Verify: `node openspec-kit2/bin/check-session.mjs 37 38 8` passes. The complete-action checks (`check-complete.mjs`, which exercise `record-completion` and `integrate`) run in the whole-suite run of task 3.3.

### 3.3 Installer and test environment after the rename (design D5, D13)

- `DIR` is now `.openspec-kit` (`bin/lib/entry-files.mjs`, re-exported by `install.mjs`). The install header comment is updated.
- `install.mjs`: v1 is recognised by `.openspec-kit/distribution.txt` or any `.agents/skills/osgk-*` folder (`v1Marks`); either refuses and writes nothing. A project whose `.openspec-kit` is the kit being copied (real path equal) is refused before anything is removed. An earlier v2 install is replaced. `check-session.mjs` group 8 covers all three (distribution file, skill folder, own kit with the kit still intact, second install).
- `test-env.mjs`: a v2 source already works through the existing steps: v1's list is empty there (no `distribution.txt`), `install` replaces the source copy's `.openspec-kit/` with the kit under test, and the source is never written. New group 39 builds from a v2 source with an edited kit and checks: the copy holds the edit, the source (status, HEAD and the file) is untouched, the guard is installed, every manifest path exists. The build's own "no path of v1" check no longer treats the kit folder as v1 (v1's list names the same folder) and instead fails on `.openspec-kit/distribution.txt`; group 8's v1-source build and its four planted faults pass. The leak list in `LEAKS` now derives the kit folder's name from the kit's own location.
- `bin/lib/kit.mjs`: the search for the repository holding `.openspec-kit` now also accepts the kit inside it (comments updated; the code already matched the new name). `check-server.mjs` compares v1's list only if one exists; the install manifest check remains.
- D13 manifest checks, in `check-framework.mjs`: every manifest path exists; none is `bin/check-*.mjs`, `trace/`, `reference/`, `docs/`, `vendor/`, the framework server or a path outside the kit folder; the release bundler's list equals the manifest. Failing-first examples cover each. **The bundler comparison needs `payloadPaths(root)` exported by `scripts/osgk-release-bundle.mjs`; the bundler is v1 until task 5.2, so the check prints a note and compares nothing now. Task 5.2 must add the export and make the comparison run.**
- Whole suite `check-all.mjs`: 324 s; one failure (interface group 9, harness name in a comment of `entry-files.mjs`), fixed and rerun green. Session test time used: about 35 of 45 min.

### 3.4 Two `framework.md` rule changes (design D12, D13)

1. **Progress-update line (D12): no text change needed.** The line already exists as the always-on rule `routing.progress` (Applies: always), so it is part of the rendered static block (`renderStatic` output contains it). Old meaning (v1, `.openspec-kit/pi/package/extensions/index.ts:18`): "During longer tool work, briefly update the user on meaningful progress and what comes next. Do not narrate routine tool calls. These updates are informational and do not return control." New meaning (v2 rule): the same, with "the owner" for "the user", and "do not end your turn on an update" in the Summary. No meaning change beyond the wording. Its Kit source still names the v1 path as origin; the path goes with the swap, and the text records history only.
2. **Kit fixes found mid-change land first (D13): new rule `build.kit-fixes`.** Old meaning: none (no rule). New meaning: a defect in the kit that governs a change is not fixed inside that change; it is recorded, taken to the owner, and fixed in a separate small change integrated first (the exception is a change that replaces the governing kit, as this one does, and its plan names it); a merged kit change that breaks governance is reverted as one revert of its merge, and the fix is a new change. It is `fetched`, named by a new line of `plan-executable` of `change.execute` ("A defect in the governing kit": print `./osgk rule build.kit-fixes`). Not kept in a spec (`governance-framework` forbids specs restating workflow rules). The method page (task 3.5) links to it.
   - Placement tables: a section `build.kit-fixes` in `trace/table/rules.md` with five "New text" rows, and one "New text" row for the step line in `trace/table/actions.md` (change.execute).
- Verify: `check-framework.mjs` passes (0 problems); `check-actions.mjs` passes (160 s). The rule is fetched, so the static block does not change size: the block was already 37633 characters before and after, and the progress rule is in it.
- Session test time used: about 44 of 45 min. **The next whole-suite run needs the owner's yes** (a second session budget, or the remaining runs go in the next test-budget window).

### 3.5 Method page

- Written `openspec-kit2/docs/changing-the-kit.md` (which copy governs, testing the edited copy, a defect in the governing kit with the `build.kit-fixes` rule, reverting a merged kit change, and undoing the cutover from design D7's "Way back") and linked from `openspec-kit2/README.md`'s file table. Its two relative links (`test-environment.md`, `../framework.md`) resolve. The repository has no stand-alone link checker for kit pages; the final link check is task 6.3's.
- The page uses post-swap paths (`.openspec-kit/…`); it is accurate once the swap lands.
