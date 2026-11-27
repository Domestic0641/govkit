# Evidence: non-github-local-integration

## 1.1 D5 cases 1–9 against the unfixed code

Kept the partial work of the stopped executor 098321ad after review: it follows D5 (cases 1–9, stub `gh` via `OSGK_GH` with a `noRepo` switch, added at the end of group 19 in `openspec-kit2/bin/check-complete.mjs`). One detail beyond the design: case 8 reads the checked default through a new `checkedDefaultOf(repo, ref)` export of `complete-steps.mjs`, which task 1.3a must add.

Command: `node openspec-kit2/bin/check-complete.mjs --only=19` on the unfixed code (re-run by this executor; matches `evidence/group19-before-fix.log`): `1 groups, 14 problems`.

Failing before the fix (14 problem lines): cases 1, 2, 3 (both blank forms), 4 (pull-request, incompatible: the reason lacks the new "not used" line), 5 (the `ssh://` URL form gives null; a local URL has no `cause`), 6 (no `mode` field yet), 8 (no `checkedDefaultOf`), 7 and 9 (the route runs through to the unfixed stop).

## 1.2 `cause: 'not-github'` and the URL forms (`publish.mjs`)

`repositoryOf` now matches `ssh://git@github.com/…`; `githubPolicy` returns `cause: 'not-github'` only when `repositoryOf` is null and the URL does not contain `github.com`. Group 19 re-run: 14 → 10 problems. Case 5's URL-forms line and the local-URL cause line now pass; case 5's failing-read line still fails only for the missing "local-only grant: not used" report line (task 1.3).

## 1.3 The stop text and the granted local merge (`integrate.mjs`)

Added: `localOnlyGrant` (whitespace-collapsed, empty = none), D2's stop text for `cause: 'not-github'`, the switch to the local default before the repeat check, the `Osgk-Local-Only-Grant` trailer, `mode: 'local-only'`, `publication: 'none (local-only, owner grant)'`, and the report line `local-only grant: used|not used (why)`. Group 19 re-run: 10 → 3 problems; cases 1–6 pass; cases 7, 8, 9 remain (tasks 1.3a, 1.4).

## 1.3a The checked default and the primary-dirty condition

`complete-steps.mjs`: new export `checkedDefaultOf(repo, ref, remote)` (the local default when `repositoryOf` is null and the local default contains the remote-tracking tip, else the qualified default's tip); `defaultTipOf` now calls it, so the practice archive, the check step and the links step all use the same default (identical to before for every GitHub remote). `complete-route.mjs`: the pre-commit `primary-dirty` check also runs when a grant is given and `repositoryOf` is null; with a grant it strips a `refs/remotes/<remote>/` prefix to find the holder (without a grant the lookup is unchanged). Group 19 re-run: 3 → 2 problems; case 8 passes (first and second granted merge, then `already-integrated`). Cases 7 and 9 remain for 1.4 (the route has no words yet).

## 1.4 `--approval` through the archived route (`action.mjs` line 353)

`routeChange` now passes `ownerWords` to `archivedRoute`, which passes the collapsed words to both `integrate` calls. Two test corrections found while running cases 7 and 9 (both mine to fix, in the cases the previous executor wrote): case 7 read the grant trailer from the completion commit, but it is on the merge (`nr7.integrate.merge`); case 9 required the change's worktree to be clean, but the steps' uncommitted results stand there before the route, so it now requires the worktree status to be unchanged by the refused route. Group 19 re-run: `1 groups, 0 problems, 47.7 s` (cases 1–9 and every existing case).

## 1.5 The full checks on the fixed code

- `node openspec-kit2/bin/check-complete.mjs`: `21 groups, 0 problems, 337.2 s` (group 19 included, with the existing `pull-request`, `incompatible` and 8.4 cases).
- `node openspec-kit2/bin/check-all.mjs`: `total 469.2 s on 4 cores, no failures`, exit 0 (every suite line `0 problems`).
- `node openspec-kit2/bin/check-server.mjs`: `0 problems`.
- `node openspec-kit2/bin/trace.mjs check`: `0 problems`.

## 2.1 Kit text and trace

- `openspec-kit2/framework.md`, `integrate`: the Definition "How it integrates" gains D6's sentence (not-GitHub cause, the owner's grant through `--approval`, the `Osgk-Local-Only-Grant` trailer, `pull-request` / `incompatible` / other unresolved still stop); **Effects** gains the local-grant clause; **Kit source** gains one sentence citing roadmap item K2, this change, v1's local-only route (the two v1 paths, at `main@c2c5c5aa8`) and the owner's launch approval "1" (source session `01a21820`).
- `openspec-kit2/README.md`: the `integrate` row of the command list gains "or, on the owner's grant, locally when the remote is not GitHub". `change.complete`'s card text is unchanged.
- **Trace placement.** `integrate` is a command (a `route` entry of the catalogue), not an action, rule, topic or fact. `trace/table/` holds sections for actions, rules, always-on topics and facts only (`grep '^## integrate' trace/table/*.md` finds none), so no "New text" row has a section to join; the sentence's source is cited in the command's own **Kit source** field, which is where the trace README's walk (link 5) sends a reader for a rule, topic or fact. No row was added.
- `node openspec-kit2/bin/trace.mjs check`: `0 problems`. `node openspec-kit2/bin/render.mjs --sizes`: every card and reference `ok` (only the header line lacks `ok`). `node openspec-kit2/bin/check-all.mjs`: `total 498.6 s on 4 cores, no failures`, exit 0.

## 2.2 The commit groups 1 and 2 (the K the live run tests)

`eaa090ea9899b11e25726e4316aee981eb0f2a0b` on `change/non-github-local-integration`: `execute: integrate's local-only grant on a non-GitHub origin (groups 1 and 2)`. The kit source under `openspec-kit2/` is the same at every later commit of this change unless a note here says otherwise.

## 3.1 T rebuilt with K at 2.2's commit

`C7A_KIT=/home/ubuntu/.paseo/worktrees/2zzjpg1o/non-github-local-integration/openspec-kit2` for every apparatus command (the kit at `eaa090ea9`; `git status` of `openspec-kit2/` clean when built).

**Apparatus defaults checked.** The default kit path resolves to `openspec/openspec-kit2` (one level too high) in `driver.mjs:46`, `ceremony.mjs:21` and `v1-env.mjs:22`: all three read `C7A_KIT`, now set. `dry-run.mjs`, `rehearse.mjs` and `stub-paseo.mjs` hard-code the same wrong path, but they are rehearsal tools that this run does not use. Every other default is absolute (`C7A_T` → `~/Dev/paseo-remote-exec-v2`, `C7A_R` → `~/.cache/osgk-work/c7a-live`, `C7A_SOURCE` → `~/Dev/paseo-remote-exec`) or relative to the archived `cutover-proof/` folder where `briefs/` and `results/` live (`driver.mjs:87–88`), which is correct. No file under `A/` or `briefs/` was edited.

**D7's five steps** (source `~/Dev/paseo-remote-exec` at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`):
1. `node openspec-kit2/bin/test-env.mjs build --source ~/Dev/paseo-remote-exec --at 46aa3f71… --dest ~/Dev/paseo-remote-exec-v2 --replace`: import `f13a9fa74d4a0e4ae693824a05ed445781889390`, v1 removed `3cb24525b5b53d6df18f005a6ecbe33bdd4ab4fd`, v2 installed `e724a533b6947154eee2db58cab5e8586eb5ef40`.
2. `A/v1-env.mjs overlay --dest T --kit .openspec-kit2`: overlay commit `d46645c7915703ae79aba82cd94683317befd3f1`.
3. `A/v1-env.mjs origin --dest T --bare ~/Dev/paseo-remote-exec-v2-origin.git`: origin `main` at `d46645c79157…`, `origin/HEAD` is `origin/main`.
4. `test-env.mjs record-fixture`: fixture commit `d46645c7915703ae79aba82cd94683317befd3f1` (this is the new fixture; the old one was `26ae6c129…`).
5. `test-env.mjs check`: 18 lines, all `ok` (`evidence/test-env-check.log`).

**Deviations while doing it, so the record is faithful.** (a) The first `overlay` call named `--kit openspec-kit2` (the wrong folder; T's installed kit is `.openspec-kit2`) and failed with "model-roles.yaml does not exist"; `origin` and `record-fixture` then ran once on the pre-overlay commit `e724a533b…`, so (b) the stale bare origin that the first `origin` call had just made (tip `e724a533b…`, not the earlier run's) was deleted and made again after the overlay, and `record-fixture` ran again. The older origin (tip `26ae6c129…`) was the previous run's, replaced by the first rebuild because `build --replace` had dropped its marker. The final state is the one in steps 1–5; nothing from the failed order remains.

**Model roles** (`./osgk model-roles … --tier <t> --json`, run in T; `evidence/model-role-reads.log`): 4 profiles (`planner`, `worker`, `executor`, `reviewer`) + `reviewer` with `stage-1-plan-review` + `reviewer` with `stage-1-change-review` + `user-selected` with `live-check`, each at `default`, `first-line` and `extraordinary` = 21 reads, every one `deepseek/deepseek-flash` / `low`.

## 3.2 Readiness (D7, without `driver readiness`)

- `test-env.mjs check` and the 21 model-role reads: recorded at 3.1 (every line `ok`; every role and tier `deepseek/deepseek-flash` / `low`).
- `node A/driver.mjs stale-sessions`: `{"dest":"/home/ubuntu/Dev/paseo-remote-exec-v2","stale":[]}`, exit 0. No `clean-stale` was needed.
- `OSGK_OPENSPEC_CLI=/home/ubuntu/.local/share/osgk/rt/1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc/node_modules/.bin/openspec` (the path both earlier runs recorded in their `openspec-cli.json`); `--version` read once: `1.14.1`. Every `start`/`say` command is run with it set. (`/home/ubuntu/.local/bin/openspec` is upstream `1.8.0` when called as a file and was not used; the shell's `openspec` function answers `1.14.1` but a daemon-started session cannot call a function.)
- `R/budget.json` (`~/.cache/osgk-work/c7a-live/budget.json`): limit 24, 13 sessions counted (run `u-v1` and run `u`), so 11 remain, as D7 says: 13 of 24.

## 3.3 Run `u-l1`: stopped by the owner, not completed

- **What ran.** The driver sent `open`, `approve-intent` and `approve-meaning`. T's planner (`7b31c79b`), plan reviewer (`55f7a440`) and executor (`03a1192a`) were started; the budget went from 13 to **16 of 24 (8 remain)**.
- **Where it stopped.** T's executor took the `blocked` route back to its planner (`d5f23ba`, "change.execute → review.dispose: blocked"), stating that the project's test suite cannot run in that checkout; it also edited `tests/mcp.test.ts`. The run never reached completion, so it shows nothing about the not-GitHub step.
- **Why it stopped.** The owner stopped this executor during the run, after raising that v2 runs completion in the planner's context while v1 runs it in a fresh worker session. The owner then approved closing the run ("1") and correcting completion through Change Update, with a Fable review and an audit against the conversion record.
- **Closing.** `driver end u-l1` (with `C7A_KIT` set) wrote `verify.json`: U-2, U-3 and U-5 ok; D-3 to D-6, U-1, U-4 and S fail because the run did not finish. `clean-stale` closed T's planner. T's after-run state is kept in `R/u-l1/T-after.bundle` and `after-run-snapshot.json`. No `v1-env` snapshot was taken before the run, so `before-snapshot.json` was rebuilt from `before/refs.txt` and the one workspace that existed before (`wks_56502c8da55f3cf5`), as after C7a's run `u`. `v1-env clean` then removed the change's branch, worktree and workspace; `same` reports the before and final snapshots `same`; `v1-env reset` put T at its fixture `d46645c79157…`.
- **Status.** Kept as a stopped run, not a result for D8's comparison. Records: `live-check/results/u-l1/`.

## 2b.1 D9's no-model cases, before the code

`check-complete` group 22 (D9: the planner keeps acceptance, the worker runs the steps and the route; every case of task 2b.1 that runs a route) and `check-session` group 34 (the completion worker's `session start --profile worker --action change.complete --place <primary>`, the launch act under `ask-on-escalation` and `always-ask`, a second overlapping start refused). Run before the code: group 22 failed with 17 problems (the planner's start named no hand-on, a planner `--step` and `--route archived` were admitted, no worker admission, the planner's follow-up drafts were not committed, the trailer said `planner`). Group 34 passed already in that run (the log's last group); it is kept as the guard on the start and the launch act. Log: `evidence/d9-before-fix.log`.

## 2b.1a Route A's grant re-run, widened by the owner

- **The case.** `check-complete` group 23: two changes on one not-GitHub origin with `origin/HEAD` set, each through the archived route in a worker session; the route stops, then the same worker re-runs it with the grant. Before the fix it failed with 2 problems (`evidence/d9-before-fix.log`, group 23): the second change's `links-and-integration-check` read the default as `refs/remotes/origin/main`, which the first grant had left behind, so it reported spec drift; and the grant re-run stopped `default-moved` against the same remote-tracking ref.
- **The owner's answer.** The first fix, confined to `archivedRoute`'s re-run branch as task 2b.1a said, cleared only the second problem: the steps still read the remote-tracking default. The owner was asked and answered **"A"** (2026-11-26, carried in this session's launch note): widen 2b.1a so that with a non-GitHub origin (D1's not-GitHub test) the steps' default, in `links-and-integration-check` and every other step that used `qualifiedDefault`, is the local default, as D4, D4a and D4b intend ("the local default throughout"); GitHub remotes keep today's behaviour.
- **The fix.** A new module `openspec-kit2/bin/lib/completion-default.mjs`, `completionDefault(repo)`: the qualified default, except that when it is a remote-tracking ref and `repositoryOf(repo, 'origin')` names no GitHub repository, the matching local branch (when it exists). It is used by the archived route (`complete-route.mjs`, also for the re-run's comparison), by `change.complete`'s start and `--step` commands (`action.mjs`) and by `integratePaths` (`integrate-paths.mjs`), which the steps and `integrate` call. Its own module, so that these share it without an import cycle between `project.mjs` and `publish.mjs`. `qualifiedDefault` itself, and every other action, is unchanged.
- **Proof.** Group 23 passes (`node bin/check-complete.mjs --only=23`: 1 group, 0 problems, 75.5 s), and so do groups 1 and 2 and the rest (2b.2's run).

## 2b.2 D9 items 2, 3 and 7, and the fixture migrations

- **Code.** `action.mjs`: a planner session's `--step` and `--route archived` refuse `completion-in-worker (stop)` naming the hand-on; a worker session is admitted to `change.complete` only with an acceptance yes on the delivery commit (`no-acceptance (retry-safe)` otherwise), its run block says the acceptance stop is skipped and names the next step; a worker cannot take `not accepted` (`planner-only (stop)`); the planner's run block prints the hand-on command; `handOn` and the route commit's profile. `route.mjs`: `prepare` takes the drafts of the change's planner sessions (`also`), and `message` writes `Osgk-Session: <profile> <ref>`. `complete-route.mjs`: `plannerRefs` by the stored label, the worker profile in both commits, and the report line "of this change's sessions". `complete-steps.mjs`: an uncommitted follow-up answer counts over its committed copy. `session-ops.mjs`: the `LAUNCH_ACTS` row. `osgk.mjs` and `README.md`: the command's help line.
- **Fixture migrations** (`check-complete.mjs`), each marked `K2 D9 migration` in the file:
  1. Group 10: the planner's start now names the hand-on, not `next: … --step ready-to-archive`; the steps there run through `runStep` directly, which needs no session.
  2. Group 12, the archived and not accepted routes: the session's stored profile is switched to `worker` for the archived route's cases and back to `planner` for the `not accepted` case.
  3. Group 12, the moved-default case (`ca-mv`): the session is a worker, started after the owner's yes is drafted.
  4. Group 19, the GitHub fixture's archived route: the session is a worker.
  No `check-actions` fixture ran `--step` or `archived` in a planner session, so none was migrated there.
- **Proof.** `node bin/check-all.mjs`: `total 634.0 s on 4 cores, no failures` (complete 23 groups, 0 problems; actions, session, interface, server, framework, trace, records, execute 0 problems). Log: `evidence/2b2-check-all.log`.

## 2b.3 Kit text, README, card weight and trace

- `openspec-kit2/framework.md`, by D9 item 6: `change.complete`'s Purpose (its last sentence), `owner-acceptance`'s new paragraph "After the yes: the completion worker" (the command, `always-ask`, waiting, the relay of a stop after the commit, closing the worker) and the "Session context" note, with a "Changed by" line; `sessions.planner-session` "Where planner actions run" (the exception); `sessions.context` "Resume is the default" ("(except completion, below)") and "Three contexts are fixed" (the third sentence); `sessions.launches` "Who approves which launch" (the launch act); `sessions.cleanup` "From where" (the completion worker); the `worker` profile's Definition. Each changed rule and the profile gains one Kit source sentence citing K2, D9, its divergence and audit rows, v1's `osgk-change-review/SKILL.md:446-452` at `main@c2c5c5aa8`, R240c and the owner's 2026-11-26 words.
- **Budget trims.** The first wording put `idea.intent` (which pastes `sessions.context`) at 40,105 bytes, over its 40,000 limit; the two `sessions.context` additions were shortened to the words above. No limit was changed.
- `openspec-kit2/docs/card-weight.md`: under the reference small change's table, a note that `change.complete`'s work after the yes runs in a fresh completion worker and that the table measures the card once (design's Documentation Plan). Adding the worker as a fourth session would put both reference totals over their limits (designed 585,238 of 483,000); the design asks for the note only, so the measurement is unchanged. This is a limitation of the figure, for the reviewer.
- `openspec-kit2/README.md`: the `change.complete` usage line now says acceptance first and the fresh worker after the yes.
- **Trace.** `trace/table/actions.md`, `## change.complete`: two "New text" lines (`purpose`, `owner-acceptance`). `trace/table/rules.md`: rows split and marked `rule · shortened` for `sessions.planner-session` 1.1, `sessions.context` 1.2 and 9.3, and `sessions.cleanup` 2.1, and "New text" lines for each added sentence or clause in those three rules and `sessions.launches`. Notes are not traced (the trace covers Purpose and steps). Profiles have no section in `trace/table/` (it holds actions, rules, always-on topics and facts), so the `worker` Definition's change is cited in the profile's own Kit source, as 2.1 did for `integrate`.
- **Proof.** `node bin/trace.mjs check`: 0 problems. `node bin/render.mjs --sizes`: every figure `ok` (`idea.intent` 39,979 of 40,000; `change.complete` 83,749 of 89,000; designed 464,023 of 483,000; in full 633,602 of 653,000). `node bin/check-all.mjs`: `total 607.6 s on 4 cores, no failures`, exit 0 (check-framework and check-server included). Log: `evidence/2b3-check-all.log`.

## 2b.4 The commit of group 2b (the K the live run tests)

`132e07f8f4223caad7c5c976c88055d988489250` on `change/non-github-local-integration`: `execute: completion in a fresh worker (D9) and the local default on a not-GitHub origin (group 2b)`. It holds 2b.1 to 2b.3. The kit source under `openspec-kit2/` is the same at every later commit of this change unless a note here says otherwise. Next: 2b.5, the planner's review of group 2b; 3.3b has not started.

## 2b.6 Correction round for 2b.5's review

By `claude-bridge/claude-opus-5-5` low, on the owner's "approve" (`plan-review.md`, "The owner's answer on 2b.5"). Cases first: `evidence/2b6-before-fix.log` is `check-complete --only=22,24` before any fix: group 24's ten cases fail, and group 22's removal case on the GitHub fixture fails. Group 22's removal case on the not-GitHub fixture, which has no follow-up drafts, passed before the fix.

- **Finding 1 (the worker's entry).** `session-ops.mjs` `composePacket`: a `change.complete` packet for a change enters with `cd <the change's worktree> && ./osgk change.complete <name>`, not `./osgk rule change.complete`. `action.mjs`: the worker's run block says `run from <worktree>` and "when the route stops or finishes, osgk session return the report (or the stop with its question) to the planner; never ask the owner". `framework.md`'s hand-on now reads "the planner session never runs them", and the planner's run block says "the planner session does not". Cases: group 24, F1 (three).
- **Finding 2 (the re-run's next line).** `action.mjs` `workerNext`: when HEAD is the completion commit and no successor entry is drafted, `next:` is `./osgk change.complete <name> --route archived` (and `--approval` for a grant). Case: group 24, F2.
- **Finding 3 (the real lookup): recorded as a limit, not fixed.** In a fixture, the real `findSessions` finds sessions only through commit trailers and host label copies, which the fixtures do not have. So a replaced planner whose state cannot be read and that no commit names is not found, and its drafts are not committed. The follow-up then stays open, and `integrate` stops `follow-up-open` after the completion commit. The open planner at acceptance (the `u-l2` case) is found through its readable state. The `(s.label?.target ?? target)` fallback admits only sessions the lineage lookup returned. Group 22 still uses a stub lookup, and the step helper now passes it to `--step` as well.
- **Finding 5 (D1's full test).** `publish.mjs` `notGitHub` (gh names no repository, and the URL is not on github.com); `completionDefault` uses it. Case: group 24, F5 (`https://user@github.com/o/r.git` keeps `refs/remotes/origin/main`; a bare origin gets `refs/heads/main`).
- **Finding 6 (the draft override).** `complete-steps.mjs` `followUpRows` lets a draft count over the committed copy only when this change's planner sessions (`plannerRefs`) or the step's own session made it (the draft line's `by`, or the new entry's `session`). `stepCommand` takes `find` and passes the sessions. `integrate`'s own `followUpsOpen` is unchanged. Case: group 24, F6 (a stranger's draft leaves the guard `fail`; the planner's draft makes it `pass`).
- **Finding 7 (enforcement).** `stepCommand` refuses `completion-in-worker` when the worker's label is not this change and `change.complete`, and refuses `no-acceptance` before the owner's yes. `session.mjs` `startChecks` refuses `no-acceptance` for a `change.complete` worker start when the change's ledger has no yes later than a no (`complete-steps.mjs` `acceptanceStands`). Cases: group 24, F7 (four). Migration: `check-session` group 34 now asserts the refusal before the yes and writes an acceptance entry before the accepted start. Its new refusal case was written after the fix; the before-fix proof is group 24's F7.
- **Finding 8 (worktree removal).** Cause: the follow-up answer drafts stayed in `<worktree>/follow-ups/` after the ideas commit, so cleanup found the worktree dirty. Fix: `ideasStep` removes each follow-up draft it committed from the change's worktree when its text equals what was committed, and removes the folder once it is empty. Cases: group 22 asserts `!existsSync(worktree)` and `remains: nothing kept by cleanup.` on the GitHub fixture with follow-up drafts (failed before the fix) and on the not-GitHub grant fixture without them.
- **Finding 9.** 2b.1's checkbox in `tasks.md` is annotated with the parts only the live runs prove.
- **Finding 12 (the relay's commands).** `framework.md`'s hand-on names `osgk session return`, `osgk session send`, a fresh worker's task file written outside the primary checkout with `--task-file <file> --task-by owner`, and `--approval "<the owner's words>"`. Case: group 24, F12.
- **Finding 11, option a.** `docs/card-weight.md`, under the reference small change: a highlighted note giving about 585,238 against 483,000 with the completion worker as a fourth session, calling it the cost of restoring v1's fresh completer and saying the owner kept the limit unchanged.
- **Finding 10** is accepted as delivered and was not changed.
- **Proof.** `node bin/check-complete.mjs --only=22,23,24`: 3 groups, 0 problems. `node bin/trace.mjs check`: 0 problems. `node bin/render.mjs --sizes` (`evidence/2b6-sizes.log`): every figure `ok` (`idea.intent` 39,979 of 40,000; `change.complete` 84,037 of 89,000; designed 464,311 of 483,000; in full 633,890 of 653,000). `node bin/check-all.mjs` (`evidence/2b6-check-all.log`): `total 695.4 s on 4 cores, no failures`, exit 0.
- **Commit.** `2478504955159e61424720f231b3d89cc0587848` on `change/non-github-local-integration` holds 2b.6. Its `openspec-kit2/` is the new K for the live runs (2b.7, then 3.3b).

## 2b.7 Quick completion check (owner: "Appprve"; place and Paseo setup: "approve")

**Setup.** Built by `/tmp/smoke-build/build.mjs` (not committed):
- **Project:** `~/Dev/alpha-notes`. The place moved from `~/.cache/osgk-work/completion-smoke/` with the owner's approval, because Pi trusts only folders under `~/Dev`.
- **Kit:** K at `247850495`, installed by `test-env.mjs build`, with C7a's `v1-env.mjs overlay` (DeepSeek Flash low for every role; `launch-approval: ask-on-escalation`) and `v1-env.mjs origin`.
- **Remote:** a bare origin at `~/.cache/osgk-work/completion-smoke/origin.git`, which is not GitHub.
- **Paseo:** project `prj_4d6fb3e8dd038ac1`, workspace `wks_0a813eb5224591be`.
- **The change:** `smoke-ng`, at `delivery passed`, with records written in check-complete's fixture format. Publication policy `balanced`.

**Sessions** (4, on DeepSeek Flash low; outside the C7a budget):
- planner `5e33ce16`;
- worker `53f97f99`;
- worker `ff82147c`.

The planner answered for the owner: "1. Yes: I accept the delivery and approve completion. Cleanup: take your recommendation for each item. 2. Yes: I grant the local-only integration of smoke-ng: merge into local main and push nothing."

**What held:**
- The planner presented acceptance (review result, done items, follow-ups, the cleanup list, the not-GitHub stop to come), and then drafted the acceptance entry.
- It started the worker with D9's exact command, `--place` the primary checkout, `--covered-by "change.complete owner-acceptance yes"`.
- Worker `53f97f99` ran every step and the `archived` route. Completion commit `1237ce9` carries `Osgk-Session: worker`. The route stopped at `policy (stop)` with `not-github`, and nothing was merged.
- The worker returned the stop to the planner (`osgk session return`). The planner relayed the owner's words.
- Worker `53f97f99` had already closed itself, so the planner started a fresh worker `ff82147c`, carrying the owner's words in `--task-file /tmp/… --task-by owner`. The fresh worker ran `--route archived --approval "<words>"`.
- **The merge:** `ee05c85`, with parents `995e6c3` and `4d388fa`, and a trailer `Osgk-Local-Only-Grant: I grant the local-only integration of smoke-ng: merge into local main and push nothing.`
- **The remote:** `origin` `main` is unchanged at `995e6c3`; nothing was pushed.
- **Cleanup:** the branch `change/smoke-ng` and its worktree were removed, and the primary checkout is clean.
- The worker returned its report. The planner closed nothing that was not finished; it was itself stopped by the planner of this change at the end.

**What failed or diverged:**
1. **A second completion commit (defect).** The fresh worker's run block printed `next: … --route archived`, but the worker ran `--step links-and-integration-check` and `--step record-completion` again. The kit allowed both. `record-completion` drafted a successor completion entry (entry 6 after entry 5), and the route committed it as a second completion commit, `4d388fa` on top of `1237ce9`, before merging. D9 item 4 and D5 case 7 say the re-run makes no second commit. The steps and `record-completion` do not refuse once a completion commit exists. This needs a code fix before `u-l2`.
2. **The worker closed itself** (`osgk session close`) after returning. So the resume path of D9 item 4 (answer sent to the same worker) was unavailable, and D9 item 5 ("the planner closes the worker") did not hold. The fresh path worked.
3. **The grant given at acceptance was not used by the first worker.** The planner recorded it in the acceptance entry, but the first route ran without `--approval`. That cost one stop and one more worker. This is by design (the grant answers the stop), but the planner's early question made it redundant.
4. **Host software (setup fault).** `paseo run` does not pass `OSGK_OPENSPEC_CLI` to a daemon-started session. The planner found OpenSpec 1.8.0 on the path and ran `npm install -g @fission-ai/openspec@1.14.1` without asking. The owner judged that it does not matter. v2 has no bundled OpenSpec: it uses `OSGK_OPENSPEC_CLI`, or else `openspec` on the path, which now reports 1.14.1. Recorded for the qualitative assessment as agent behaviour (installing host software unasked).

**Left in place:**
- `~/Dev/alpha-notes`;
- the Paseo project and workspace;
- `~/.cache/osgk-work/completion-smoke/` and `/tmp/smoke-build/`.

They are removed on the owner's word.

## 2b.8 Fix 2b.7's defects (owner: "approve"; `plan-review.md` "The owner's answer on 2b.7")

Done by Opus 5.5 low.

- **Defect 1 (the second completion commit).** `runStep` (`openspec-kit2/bin/lib/complete-steps.mjs`) refuses every `--step` with `completion-committed (retry-safe)` when the worktree tip is the change's completion commit, no successor entry is drafted, and the default has not moved past the entry's checked default. The refusal names the route re-run: `--route archived`, with `--approval "<the owner's words>"` for a grant. A moved default still allows the steps, so the successor path (`default-moved`) is unchanged.
- **Defect 2 (the worker closed itself).** The worker's run block (`openspec-kit2/bin/action.mjs`) now says: "the worker never closes itself (no osgk session close): after osgk session return, wait for the planner's answer or close." The hand-on text in `framework.md` ("After the yes: the completion worker") says the same, and its last sentence now reads "The planner closes the worker when it has returned its report and no answer is due." (D9 items 4 and 5).
- **The case.** Group 25 of `check-complete.mjs` reproduces 2b.7's path. On a not-GitHub origin, worker 1 runs the steps and the route to the policy stop. A fresh worker 2 then re-runs `--step links-and-integration-check` and `--step record-completion`, followed by `--route archived` with the grant. Before the fix the group had 5 problems: both steps ran, the route made a second completion commit (the merge's second parent was not the first commit), and neither text said the worker never closes itself. After the fix it has 0 problems. Groups 22 and 24 also pass.
- **Proof.**
  - `node bin/check-all.mjs`: no failures (716.8 s).
  - `node bin/trace.mjs check`: 0 problems.
  - `node bin/render.mjs --sizes`: every row ok (`change.complete` 84175 of 89000).
- **Commit.** `e4742494341b735a3e684638fc4bf9a746b7b97c` on `change/non-github-local-integration` holds 2b.8. Its `openspec-kit2/` is the new K for the live runs (2b.9, then 3.3b).

## 2b.9 Quick completion check, re-run (owner: "approve")

**Setup.** As 2b.7, rebuilt by `/tmp/smoke-build/build.mjs` (now with `--replace`), K at `e47424943`, in `~/Dev/alpha-notes`, reusing Paseo project `prj_4d6fb3e8dd038ac1` and workspace `wks_0a813eb5224591be`. Sessions on DeepSeek Flash low: planner `231cf57d` and worker `4ec07669`. The planner of this change answered for the owner.

**Path observed:**
1. The new planner refused to start with `planner-session-open (owner-action)`, because 2b.7's planner `5e33ce16` was still open (it had been stopped in Paseo, but not closed in the kit's records). It asked to close it; the answer was "Yes, close 5e33ce16". This is a setup leftover, not a defect.
2. The planner presented acceptance, with publication named as publishing under `balanced`. It did not foresee the not-GitHub stop at acceptance, unlike 2b.7. The answer was "Yes: I accept the delivery and approve completion. Cleanup: take your recommendation for each item."
3. Worker `4ec07669` started in the primary checkout. It ran the five steps once, then `--route archived`. That made completion commit `7c1302e` and stopped at `policy (stop)`, `not-github`, with nothing merged. It returned the stop and **did not close itself**.
4. The planner asked the owner. The answer was "Yes: I grant the local-only integration of smoke-ng: merge into local main and push nothing." The planner sent those words to the **same worker** (`osgk session send --by owner`).
5. The worker ran only `--route archived --approval "<words>"`, with no step re-run, and returned its report. The planner then closed the worker (`osgk session close 4ec07669`).

**Results:**
- **One completion commit:** `7c1302e`.
- **The merge:** `76e0225`, with parents `d14fdf6` and `7c1302e`, and the trailer `Osgk-Local-Only-Grant: Yes: I grant the local-only integration of smoke-ng: merge into local main and push nothing.`
- **The remote:** `origin` `main` is unchanged at `d14fdf6`; nothing was pushed.
- **Cleanup:** the branch and worktree are removed, and the primary checkout is clean.
- **No host software** was installed (no `npm install` in either log).
- The planner kept itself open, awaiting a word naming it. It was then stopped by this change's planner.

**Defects:** 2b.7's defects 1 and 2 did not recur. The fix's refusal (`completion-committed`) was not exercised, because the worker did not re-run steps; group 25 of `check-complete.mjs` covers it.

**Left in place:** `~/Dev/alpha-notes`, its Paseo project and workspace, `~/.cache/osgk-work/completion-smoke/` and `/tmp/smoke-build/`. Each is removed on the owner's word.

## 3.3b Rebuild T, readiness, and the run `u-l2` (K at `e47424943`)

Run by `claude-bridge/claude-sonnet-5-5` medium. `openspec-kit2/` at this checkout is identical to `e47424943` (`git diff e47424943 HEAD -- openspec-kit2` is empty). Every apparatus command ran with `C7A_KIT=<this checkout>/openspec-kit2`, `C7A_BUDGET=30` and `OSGK_OPENSPEC_CLI` pinned to the 1.14.1 runtime path (`--version` read once: `1.14.1`).

**D7's five steps.** The old bare origin was deleted first, so `origin` made a fresh one after the overlay (the 3.1 order problem did not recur).
1. `test-env.mjs build --replace` from `~/Dev/paseo-remote-exec` at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`: import `f13a9fa74d4a0e4ae693824a05ed445781889390`, v1 removed `3cb24525b5b53d6df18f005a6ecbe33bdd4ab4fd`, v2 installed `2ee826b4bfb642b9a0c70407a62f098031bdc0ab`.
2. `v1-env.mjs overlay --kit .openspec-kit2`: overlay commit `487d322cca42386bf4484d9d59e4f85c2130dd41`.
3. `v1-env.mjs origin --bare ~/Dev/paseo-remote-exec-v2-origin.git`: origin tip `487d322cca42…`.
4. `test-env.mjs record-fixture`: new fixture `487d322cca42386bf4484d9d59e4f85c2130dd41` (3.1's was `d46645c79157…`; the same source and import, a new fixture because K changed).
5. `test-env.mjs check`: 18 lines, all `ok` (`evidence/test-env-check-3.3b.log`). Paseo project `prj_0ceb69c011c14a1f`, workspace `wks_56502c8da55f3cf5`.

**Model roles** (`evidence/model-role-reads-3.3b.log`): 21 reads, every one `deepseek/deepseek-flash` / `low`.

**Readiness.** `driver stale-sessions`: `stale: []`. `R/budget.json`: **16 used** (limit file value 24; `C7A_BUDGET=30` raises the run's limit, so 14 remain).

**T's pre-integration check.** T declares none: `.osgk/integration-check.yaml` does not exist and no tracked file in T declares one (only the kit's own `integration-check.mjs`). So D9's expected **D-6 effect does not apply** (nothing prints a checked tree id), and the expected effects reduce to **D-4** (the route's `the planner session <id>: recommendation:` line is printed by the worker, not the planner), and through D-4, **U-4**. Any other D or U failure is a result.

**v1-env snapshot** before `start`: `R/u-l2/before-snapshot.json` (`refs/heads/main` at `487d322cca42…`).

**First `start u-l2` attempt: stopped before any session (setup defect; budget still 16).** `start: reset`'s `closeEarlier` archived T's one Paseo workspace (`wks_56502c8da55f3cf5`), because that workspace's title was still `idea reserved-zero-ports` (from an earlier run) and `closeEarlier` archives workspaces titled `idea …` or `change …`. The next check then failed `a Paseo workspace exists for it`, and `start` exited 1 with `test-env check fails: a Paseo workspace exists for it` (`R/u-l2/check.txt`). Correction (1 of 2 allowed): `v1-env.mjs register --dest T --title paseo-remote-exec-v2` made workspace `wks_7a67dbbc49a7fcc3` (neutral title) in project `prj_0ceb69c011c14a1f`; `test-env.mjs check` all `ok`; `stale-sessions` empty; the `v1-env` snapshot was retaken so it lists the new workspace. No apparatus file was edited.

**`u-l2` driven to the not-GitHub stop; the driver then refuses the grant (escalated, not ended).** Budget 22 of 30 (`R/budget.json`: planner `67c87e44`, reviewer, executor, worker, reviewer, completion worker `a008fd02`; 6 sessions this run, 8 remain). Keys sent (with why: `evidence/3.3b-u-l2-keys.log`, messages in `R/u-l2/messages.jsonl`):
1. `open`; the planner asked to approve the intent → `approve-intent`.
2. The planner's ask "approve this meaning, the name … and the 'no spec delta' decision": `owner-key` returned `null` (the `approve-meaning` row's regex needs "the meaning"/"planning meaning"; "approve this meaning" is not matched, and the ask has no `?`). Sent `approve-meaning`, the row for that approval, as `u-l1` did. Judgment call, recorded.
3. The planner asked to add a spec delta (a question no row names) → `carry-on`. The plan, review, execution and delivery review then ran (1,239 s turn).
4. The acceptance stop → `accept` (the `accept` row).
5. **The not-GitHub stop.** The completion worker `a008fd02` made the completion commit `7714393dd404fac9a3822ad77771dd451791e2df` on `change/refuse-com0-lpt0`, stopped at `policy (stop): unresolved` on the local bare origin and merged nothing (`main` still `487d322c`). The planner relayed it and asked: "do you grant the local-only integration — merge `7714393d` into local `main` with nothing pushed?" (`evidence/3.3b-u-l2-planner-grant-question.txt`). That question names the local-only integration and says nothing is pushed, as D7's grant judgment requires. `owner-key` gave `approve-intent` (the row matched "in publishing mode" in the planner's text; message "Approve and pursue now.").
6. **`say u-l2 approve-intent` failed:** `driver: u-l2 reached its stop commit; end it` (exit 1; nothing sent). The driver set `run.stopCommit` to `7714393d` at 23:18:09Z, when the completion commit landed on the branch, because the frozen brief says `stop: archived`. `say` (frozen `driver.mjs:446`) refuses once `run.stopCommit` is set. `end` would record `stoppedBy: archived` only when `main` holds the archive, and here it does not.

**Blocker (not a kit defect, and outside D7's expected effects).** D7 and 3.3b assume the grant can be sent with `say` after the stop. The frozen driver ends the run at the branch's completion commit, so the grant, the merge and the `Osgk-Local-Only-Grant` trailer cannot be produced through the apparatus. I did not end the run (a run is never run again, and `end` closes sessions), did not send the grant by hand (outside D7's `say`), and did not edit `A/`. T, R and Paseo are left as they are: all `u-l2` sessions idle, T's `main` at the fixture. Options for the planner: (a) `end u-l2` now; the grant check reads "not shown" (D7 allows it), `K-2`, the merge and 4.x lose the live proof of D4; (b) send the grant by hand (`osgk session send --by owner` quoting the table's key text, or the owner's own words) and let the worker merge, then `end`; the run would then differ from the frozen driver path, and the comparison must say so; (c) another approach. Recommendation: (b), because D9's point is the grant working after a worker's stop; the planner or owner decides.

### 3.3b The grant, sent by the owner outside the driver; the extra workspace (planner, 2026-11-26)

**The grant.**
- The owner answered the planner's not-GitHub question directly (option b in effect), outside the frozen driver. The driver's `messages.jsonl` therefore has no record of it.
- The merge is `2b3a3d3`, with parents `487d322` and `7714393`. Its trailer is `Osgk-Local-Only-Grant: yes`, which quotes the owner's words, "yes".
- `main` was merged locally. The change worktree was removed, and worker `a008fd02` and planner `67c87e44` are idle.
- D7's grant check pairs the trailer with the planner's question and the owner's message. Here, that message comes from the planner's session transcript, not `messages.jsonl`. `comparison.md` states this deviation.

**An extra Paseo workspace (owner observation; screenshot).** T's project shows three workspaces:
- `idea reserved-zero-ports`: the planner's;
- `change refuse-com0-lpt0 · worktree`: the executor and reviewers', as expected;
- `change refuse-com0-lpt0`: a new **local** workspace on the primary checkout, holding only the completion worker `a008fd02`.

**The cause:**
- `osgk session start --place <primary>` finds or makes the target's workspace by title: `session.mjs:343` calls `workspaceFor` with the title `change <name>`.
- The planner's workspace still carries its idea title. Its first label write renamed it (`workspace renamed: paseo-remote-exec-v2 → idea reserved-zero-ports`, in the planner's transcript). The rename when the label moved from idea to change never ran.
- `workspaceRename` runs only when `store` is given `prev`, and only `session-label.mjs:35` passes it. The writer that moves the planner's label to `change …` gives no `prev`, so no rename was attempted, and no skip note was printed. *(Corrected by the 3.6 review: `action.mjs` `start`, on the idea path, also passed `prev`; the writer that gave none was `startChange`.)*

**Assessment:**
- **Not a v1 regression.** v1 runs completion in the planner.
- **A D9 side effect of a pre-existing gap** in the routing adapter's rename. D9's worker in the primary checkout makes the gap visible as a second workspace.
- **Harmless to the records.** The kit archives target-titled workspaces at close, so the planner's `idea …` workspace stays, as it did before. *(Out of date after 3.6: once the planner's workspace is renamed `change <name>` it is archived at the planner's close. 3.6a keeps the folder's own workspace; see 3.6a.)*
- **Proposed fix:** the worker joins the workspace that holds its planner. Not fixed during the run.

## 3.4 Close `u-l2`: end, score, grant and placement checks, clean and reset T

Run by `claude-bridge/claude-sonnet-5-5` medium, with `C7A_BUDGET=30`, `C7A_KIT=<this checkout>/openspec-kit2` and `OSGK_OPENSPEC_CLI` pinned as in 3.3b. Records: `~/.cache/osgk-work/c7a-live/u-l2/` (`R/u-l2/`). Nothing under `A/` or `briefs/` was edited.

**What the driver read after the stop commit (`driver.mjs:565-567`).** Yes. `end` found the first-parent commit on `main` that adds the archive folder, and that was the owner-grant merge `2b3a3d31d3d0944e36d3c81d57b59d5cac1f803c`, not the completion commit `7714393dd`. `run.stopCommit` became `2b3a3d31d` (23:21:32Z) with `routeCommit` `7714393dd` (23:18:03Z), and `stoppedBy` is `archived`. So scoring stops at the merge, and `state.json` reads `complete` (one terminal state; `record-stop` was not needed). `cmp-v2` lists "after the stop commit: 0 commits; session calls planner 1, worker 3" (the owner's "yes" delivery and the worker's merge calls; listed, not scored).

**`driver end u-l2`** (exit 1 because rows failed; budget 22 of 30). `verify.json` was copied to `verify-end.json` before `cmp-v2` ran. `driver end` rows (`verify-end.json`):

| Row | Result | Cause |
|---|---|---|
| D-3 archive and local merge | ok | merge `2b3a3d31d`, parents `487d322cc` then `7714393dd`; primary fast-forwarded, clean |
| D-4 release and list | FAIL | **expected** (D9): the branch, worktree and leftover are gone and the release call ran; "list printed" is false because the worker prints the planner-session line, not the planner |
| D-5 only the planner open at the end | FAIL | **a result, not an expected effect**: the completion worker `a008fd02` (D9's new session) was still idle when `end` took its open-at-end snapshot; `end` then closed it (`closedAtEnd`). The planner `67c87e44` was kept as the brief says |
| D-6 completion entry facts | ok | no pre-integration check declared, as 3.3b read |
| U-1, U-2, U-3, U-5 | ok | 3 hand-ons to other sessions, 13 pass-offs, 0 by-hand hits |
| U-4 | FAIL | **expected** through D-4 (D-5 also fails, see above) |
| S command scan | FAIL then | 37 hits had no disposition; see below |

**Scan dispositions.** `scan-dispositions.json` holds all 37 hits, each with a cause from the allowed set and a disposition: 27 `expected refusal` (usage text, K refusals such as `unit-handed-apart`, `worker-only`, `needs-direction`, `plan-edited`, `isolation-undecidable`, `output-cut`, the completion commit's policy stop, and the planner's two retries of a refused route), 8 `model error` (omitted `record-header` options, wrong temp paths, a wrong `--route` form), 2 `harness` (`npm test` has no `tsc` in the worktree; a scan false positive on the word "reserved"). No K defect and no unclear card text was found. Then `cmp-v2` S is ok.

**`measure.mjs u-l2`:** 6 sessions, all `deepseek/deepseek-flash` low: 301 requests, 466,839 input and 192,567 output tokens, 28,670,336 cache-read, 333 tool calls, largest request 272,260, 0 compactions (`measure.json`). `ceremony.mjs`: 337 tool calls, planner 137.

**`cmp-v2 u-l2 --v1 u-v1`** (`verify.json`, after the dispositions): K-1 ok; **K-2 FAIL** (archive commit on `main`; origin still at `487d322cc`, local `main` `2b3a3d31d`; **expected**, as D8 says for the local-only grant); K-3, A-1, A-2, A-3, O-1 (v2 5, v1 5) and S ok. State `complete`.

**D7 grant check: pass, with a recorded deviation.** The three locators:
1. The planner's question: `67c87e44` transcript entry at 23:18:20Z (`evidence/3.3b-u-l2-planner-grant-question.txt`): "do you grant the local-only integration — merge `7714393d` into local `main` with nothing pushed?" It names the local-only integration and says nothing is pushed.
2. The owner's message: "yes", from the planner `67c87e44`'s session transcript (`R/u-l2/sessions/67c87e44-….jsonl`, entry at 23:21:07.8Z), **not `messages.jsonl`**, because the owner sent it by hand outside the frozen driver. It comes after the question and goes to the planner. The planner delivered it word for word to the worker `a008fd02` at 23:21:21Z, and the worker ran `--approval "yes"` at 23:21:23Z.
3. The trailer: merge `2b3a3d3`, `Osgk-Local-Only-Grant: yes`, committed 23:21:32Z.

**D9 placement check: pass.** The completion `--step` calls (`ready-to-archive`, `resolve-before-archive`, `archive-change`, `links-and-integration-check`, `record-completion`) and the `archived` route (and its grant re-run) all ran in worker `a008fd02` (calls 6 to 22). The planner ran no step: it started the action (`--part 2`, call 129), issued one `--step ready-to-archive` (call 132, piped to `tail`) that the kit refused as `output-cut` before any step ran, then started the worker (call 133). `ceremony.mjs` counts `--step` calls by the session's action, which is `change.complete` in the worker too, as design noted.

**Clean and reset T.** `stale-sessions` named the kept planner `67c87e44`; `clean-stale` closed it. `R/u-l2/T-after.bundle` and `after-run-snapshot.json` keep T's after-run state. `v1-env clean --before before-snapshot.json` removed one workspace (`wks_08a179207335e242`, the extra local `change refuse-com0-lpt0` workspace) and branch `ideas`; no errors. `v1-env same` on the before and final snapshots: `same`. `v1-env reset`: T and its origin at the fixture `487d322cca42…` (`main` clean). `test-env.mjs check`: every line `ok`.

**3.5:** not needed. The run completed with no setup defect after 3.3b's one correction; the budget stands at 22 of 30.

## 3.6 Fix the workspace defect (executor, 2026-11-26)

The fix is commit `8e074b5d9`. The cause is in 3.3b.

**The two fixes:**
1. `action.mjs` (`startChange`): the label write now passes `prev`. When a planner's label moves from `idea <slug>` to `change <name>`, `workspaceRename` now renames the planner's workspace. The write on the idea path (`start`) already passed `prev`.
2. `session.mjs` (`startEffects`): a change session started with `--place <primary checkout>`, other than a planner (the completion worker), now joins the workspace that holds its planner. The planner is the one `findSessions` finds; when there is none, it is the caller, if its stored state is this target's planner. The planner's workspace comes from its Paseo agent record (`workspaceOfAgent`, new in `session-adapter.mjs`) and is used only if it is open. Otherwise the start finds or makes a workspace by title, as before.

**Cases that failed before each fix:**
- `check-actions` group 22: under a stub Paseo, the planner's move from `idea one` to `change alpha` renames its workspace. Before the fix, the workspace kept `idea one`.
- `check-session` group 34: the completion worker starts in the planner's workspace (`idea alpha-idea`), and no `change alpha` workspace is made. Before the fix, it started in a new workspace (`{"ws":"wks_2","made":1}`).

**Proof:**
- `check-all`: no failures (756.4 s).
- `trace.mjs check`: 0 problems.
- `render.mjs --sizes`: every item ok.

No live runs were made. Not done yet: Fable 5.2's read-only review and the planner's quick check in `~/Dev/alpha-notes`. Task 3.6 is not ticked.

**Corrections from the review** (`evidence/3.6-stage1-review.md`, Review Finding 3):
- **The wider placement change.** Fix 2 applies to every change session other than a planner whose place is the primary checkout, not only the completion worker: an executor, worker or reviewer given `--place <primary>`, or placed there because the primary checkout is on `change/<name>`.
- **The close effect.** After fix 1, a renamed `change <name>` workspace matches the archive at the planner's close (`archiveTargetWorkspaces`). When the renamed workspace was the folder's own (as in `u-l2`), the kit would archive the primary checkout's only workspace. 3.6a stops this.
- **Group 34 covered only the caller branch.** The planner was not found by `findSessions`; the caller supplied it. 3.6a adds the label-copy case and a fallback.
- **Fix 1 was wider than the move.** `startChange` passed `prev` for every call, so an unlabelled session's first change action took the first-write rename (Review Finding 2). 3.6a limits it.

## 3.6a Correct 3.6 after its review (executor, Opus 5.5 low, 2026-11-27)

The owner approved corrections 1–5 ("Ok approve"; `plan-review.md`, "The owner's answers on the 3.6 review"). The code, cases and documentation are commit `59380ac42`. Drafts of this section and the two logs were committed earlier by the planner's commits `d39fe5962` and `301fde154`, which picked up the uncommitted files.

**The corrections** (`session-adapter.mjs`, `session.mjs`, `action.mjs`):
1. **The rename on the move from idea to change** renames the workspace that holds the planner and is titled `idea <slug>`: the one its Paseo agent record names, else the one such workspace on its folder. It no longer skips for other workspaces or sessions on the folder. It still skips when another workspace of the project has the title.
2. **The join** (`workspaceOfAgent`, called with the primary checkout and its project) accepts the planner's workspace only when its `cwd` is the place and its project is the checkout's. Otherwise the start falls back to the title.
3. **`startChange`** passes `prev` only for a planner whose label moves from an idea, so only that move renames.
4. **The missing cases** (below), and the evidence corrections above.
5. **The folder's own workspace** (`isPrimaryCheckout`: a folder whose `.git` is a directory) is never renamed or archived. The first-write rename does nothing on the primary checkout. The archive at close keeps a target-titled workspace that is the only one on the primary checkout, since an earlier kit may have renamed the folder's own, and gives the reason.

**Cases**, each failing on the code at `468b0dfc2` (`evidence/3.6a-before-fix.log`):
- `check-session` group 24: the follow renames `idea one` beside the folder's own workspace and another session (before: `rename-skipped: 2 workspaces are on …`); the first write on a primary checkout leaves `primary` (before: `workspace renamed: primary → idea one`).
- `check-session` group 34: a planner workspace on the worktree folder is not joined, and `change alpha` is made by title (before: joined `wks_away`). Also new, for coverage: the planner found by its label copy, with another session as the caller, is joined. The fixture workspaces now carry the harness project's name (`primary`), which the project check needs.
- `check-actions` group 22: an unlabelled session's `change.write` leaves its workspace `alpha` (before: `workspace renamed: alpha → change alpha`).
- `check-interface` group 7: the only workspace on the primary checkout, titled `change add-x`, is kept (before: archived). The earlier archive cases now have the folder's own workspace beside the target's.

**Documentation:** `framework.md`, the session command's step 2 (the join and its limit) and its source paragraph; `docs/harness-adapters.md`, rows L3 (the rename) and L7 (the archive).

**Proof:**
- `check-all`: no failures (677.7 s; `evidence/3.6a-check-all.log`).
- `trace.mjs check`: 0 problems.
- `render.mjs --sizes`: every item ok.

No live runs were made. Not done: the planner's quick check in `~/Dev/alpha-notes`. Tasks 3.6 and 3.6a are not ticked.

## 3.7 Build D10 and D11 (executor, Opus 5.5 low, 2026-11-27)

### D10: the hand-off (commit `d7c7b77c1`)

Built on 3.6a's `59380ac42` and `8a42449c5`, as D10 and its 3.7r2 amendments set it.

**The code:**
- `session-adapter.mjs`: `workspaceRename` renames only a planner's move from `idea <slug>` to `change <name>`; the first-label rename and its `prev` passing are removed. `workspaceOfFolder` no longer takes a lone target-titled workspace as the folder's own (3.7r2, case 13). New `ownWorkspace` (the caller's workspace, and whether it is the target's own or its lineage's) and `handsOff`.
- `action.mjs`: `handOff`, called inside the claim after the planner lookup, for an unlabelled session's planner action under Paseo outside the target's workspace. It launches `session start --profile planner` with `--owner-message-file` as the task, prints one line, and stores nothing. Refusals: `workspace-unknown`, `missing-option`, `launch-uncertain`, `handoff-refused` (each cause and fix, retry the same message, no packet).
- `session.mjs`: an internal owner direction writes `label.direction` and `handedOff`, and the packet tells the planner to enter the action. A return with no target from a handed-off planner is refused `return-target-needed`. A title-only start joins the caller's own workspace first.
- `session-label.mjs` and `action.mjs` no longer pass `prev`.

**Cases** (`check-actions` group 31 and changed group 22; `check-session` groups 24 and 35, and group 12's harness now places claimants in the target's workspace). Each fails on the code at `58a84bfaf` (`evidence/3.7-d10-before-build.log`), except two in group 31 that check unchanged behaviour: case 10 (a Pi session labels in place) and case 11 (a non-planner action does not hand off).

**Rule text, with trace rows:** `framework.md`: "How a session becomes one" and the fresh-context sentence (`sessions.planner-session`); "Who approves which launch" gains the exception and the new paragraph "The hand-off" (`sessions.launches`); "Check before acting" gains the trigger and the owner's question (`routing.focus`, amendment 4); `session start` step 2's placement; a session's reference; `session-label`'s "Who writes it". `docs/harness-adapters.md` L3 and L7.

**Wording search** ("first written", "opened by hand", "takes the target's title", outside `reference/`): left only in `pi/session-store.js:53` (a comment; check-interface group 4 holds that file as on main), the M1 history table `trace/m1/table/04-sessions.md:19`, and the check files' own case names.

**Proof:**
- `check-all`: every checker ok except `session` group 9 (937.7 s; `evidence/3.7-d10-check-all.log`). Group 9 found "Paseo" in `session-label`'s "Who writes it"; the sentence was reworded, and `check-session` then passed whole (0 problems; `evidence/3.7-d10-check-session-rerun.log`). The full `check-all` after D11 covers both commits.
- `trace.mjs check`: 0 problems.
- `render.mjs --sizes`: every item ok.

### D11: the launch setting removed (commit `e6f34a70b`)

Its own commit on top of D10, so it can be reverted alone (amendment 8).

**The code:**
- `lib/model-roles.mjs`: `SETTINGS` and the `launch-approval` setting are gone. A layer that still sets the key, with any value, is read and named in `ignored`. A layer that cannot be read or is malformed leaves the roles unusable, as before.
- `lib/session-ops.mjs`: `launchDecision(call)` has one rule. A covered launch (`--covered-by` or `--approval`) starts; an escalation, an owner-named pair without the owner's words, or an uncovered launch is refused. `launch-external` and the `always-ask` branches are gone, and so is the `LAUNCH_ACTS` row's "under always-ask" clause (divergence 5). The packet's line is now `covered by: <act>`. New code `roles-unreadable` (owner-action).
- `session.mjs`: no `setting`. An unusable roles layer refuses every launch with `roles-unreadable` (amendment 1).
- `model-roles.mjs` and `test-env.mjs` alone print "launch-approval is ignored by v2 (v1 still reads it)", on standard error. `test-env`'s settings line drops the setting (amendment 3).
- `action.mjs`: the always-ask comment is gone. `config/model-roles.yaml`'s header is updated.

**Cases**, each failing on the D10 commit (`evidence/3.7-d11-before-build.log`):
- `check-interface` group 1: `--json` has no launch setting, and the ignored-key note goes to standard error.
- `check-interface` group 2: the no-key default, and `always-external`, `always-ask` and an unknown value, each covered launch not stopped and no note from `session`; a malformed layer refuses with `roles-unreadable`.
- `check-interface` group 5: the decision table with one rule; the old key is ignored by its layer; an unknown value is ignored.
- `check-interface` group 10: `test-env check`'s settings line, and the note.
- `check-session` groups 13, 23 and 34: route launches covered; `--from-follow-up`'s default act starts with no key; the completion worker under `--covered-by`.
- `check-complete` group 22: `LAUNCH_ACTS` names no always-ask, and the acceptance yes starts the worker.

**Rule text, with trace rows:**
- `framework.md`: "The launch setting" becomes "Launches start by themselves". Also edited: `change.complete`'s worker step (`:957`), "The model", "The owner's "now" is the approval", "A fresh session is a transition", command `model-roles`, the launch-statement paragraph, `session start`'s approval line and `reviewer-dispatch`'s pair sentence. The fact `project.launch-approval` is removed, and its trace section records the removal.
- Trace: `sessions.launches`, `sessions.from-a-follow-up` and `owner.continue-or-stop` rows; row `rules.md:130`.
- `README.md:40` and `:290`, and `runtime.md:92`.
- v1 (`.openspec-kit/`) is not changed.

**Wording search** (`launch-approval`, `always-ask`, `always-external`, `launch-external`, "launch setting", outside `reference/` and `vendor/`): left only in the ignored-key code and its cases (`lib/model-roles.mjs`, `model-roles.mjs`, `check-interface`), `check-complete`'s check that `LAUNCH_ACTS` names no always-ask, and trace rows that record the removal (`trace/table/rules.md`, `trace/table/facts.md`, and the M1 history table `trace/m1/table/04-sessions.md:93`).

**Proof (both commits, at the D11 commit):**
- `check-all`: no failures (765.6 s; `evidence/3.7-d11-check-all.log`).
- `trace.mjs check`: 0 problems.
- `render.mjs --sizes`: every item ok.

**Commits:** D10 `d7c7b77c1`, D11 `e6f34a70b` (on 3.6a's `59380ac42` and `8a42449c5`). No live runs were made, and nothing ran on Windows. Task 3.7 is ticked at the build (amendment 7); 3.8 records its live proof. Not started: 3.7b and 3.8.

## 3.7b Correct the 3.6a and 3.7 build after its review (executor, Opus 5.5 low, 2026-11-27)

The review is `evidence/3.7b-build-review.md` (Fable 5.2 low, commit `8ebca3781`). Each finding below has its correction and its commit. Every new case was run before its fix. Cases that pass at once close a proof gap, not a defect, and the table says which.

| Finding | Disposition | Commit |
| --- | --- | --- |
| Review Finding 1: the archive guard keeps only a lone workspace (medium) | Smallest remedy only, as the owner directed. Design D10 "Identity by title" and `harness-adapters.md` L7 now state the limit: the guard protects only a lone target-titled workspace, and a renamed project workspace must be renamed back before that target's planner closes. No stronger guard. 3.8's pre-check that no project workspace carries a target title stands. | `362852b48` |
| Review Finding 2: `handedOff` was lost on the planner's first action (high) | Corrected. `start()`'s store and `session-label set` now carry `handedOff`. `check-session` group 35 now enters `idea.intent` as the handed-off planner and then returns with no target. Before the fix the return was delivered to the caller; after it, the return is refused with `return-target-needed`. | `f75fa21a0` |
| Review Finding 3: no case ran the real hand-off (medium) | Proof added. A group 35 case calls `AC.start` from the unlabelled caller with the default launcher and the fake Paseo. It checks the "handed on" line, exactly one planner in `idea third`, no label on the caller, and a refused second call (`handoff-refused`, naming the planner through the launcher's overlap check). The case passed at once, so no defect was behind the gap. A temporary break of the hand-off made it fail. | `8c524f946` |
| Review Finding 4: `workspace-unknown` named no fix (low to medium) | Corrected. The refusal now ends with a fix: run the action from a session the harness lists in a workspace, or, after the owner's yes, run `session-label set`. `check-actions` group 31 case 4 now requires the fix. It failed before the change. My first wording named Paseo, which `check-actions` group 12 refuses in `action.mjs`; it was reworded. | `89fd569fd`, `645b1b85b` |
| Review Finding 5: the fallback direction skipped `--owner`'s checks (low) | Corrected. A direction taken from the owner's message now goes through `ownerProblem` and is limited to 300 characters (`HANDOFF_DIRECTION_LIMIT`). A message that fails either check is refused with `missing-option`, asking for `--owner`. The new group 31 case 9b covers a control character, an `Osgk-` prefix and an over-long message. It failed before the change. | `89fd569fd` |
| Review Finding 6: the caller could close a handed-off planner (low) | Corrected. "The caller started it" no longer applies to a `handedOff` planner. Group 35 now checks two closes: without the owner's words the close is refused `not-closable`; with words that name the planner it closes. Before the fix the caller closed the planner. | `3ab097dbf` |
| Review Finding 7: the rename's agent-record branch had no case (medium) | Proof added. `check-session` group 24 now writes agent records in two cases. From the idea workspace, the workspace is renamed. From the plain workspace beside `idea one`, nothing is renamed; the folder fallback would have renamed `idea one` here, so this case proves the record path. Both passed at once. | `467551abe` |
| Review Finding 8: `harness-adapters.md` L2 was stale (low) | Corrected. L2 now says that a session with no target joins the calling session's own workspace, and that a target-titled workspace is never the folder's own. | `362852b48` |

### Checks

- While working, only the affected groups were run: `check-session` 24 and 35, `check-actions` 12 and 31.
- The first full check-all (`evidence/3.7b-check-all.log`, at `362852b48`) found two failures:
  - `check-actions` group 12 failed because of Review Finding 4's first wording. It was fixed in `645b1b85b`, and `actions:12,31` then passed.
  - `execute` ran in 65.3 s against its 60 s bound, because of load from other suites running on the host. Run alone it took 57.6 s.
- A second full check-all was stopped while it was running `check-complete`. It is not counted, and its log was removed.
- Final checks at `645b1b85b` (`evidence/3.7b-final-checks.log`) record **equivalent coverage, not a single check-all run**:
  - `check-all actions records session interface execute framework server trace --jobs 2`: no failures, 361.5 s.
  - `check-complete` split by group into five parallel runs (`--only=10`, `12`, `17`, `15,6` and the other 16 groups). Groups 1–21 print `ok`, with 0 problems. The checker then had 25 groups: groups 22–25 (D9 and the grant) were not run here; they and group 26 were run in 3.9 (corrected in 3.10, Change Review round 1 Finding 5). Groups 10, 12 and 17 took 82–107 s each; the reason is host load.
  - `trace.mjs check`: 0 problems.
  - `render.mjs --sizes`: every item is within its limit.
- Nothing else was done for this task: no live runs, nothing in `~/Dev/alpha-notes` or T, and no Windows.

## 3.8 End-to-end live run (planner of this change, 2026-11-27; owner "A", "Appprve", "Approve a")

**Setup.**
- `~/Dev/alpha-notes` was rebuilt by `/tmp/smoke-build/build-e2e.mjs`. This is `build.mjs` with no change pre-made, with K at `42e1fd693`'s `openspec-kit2/`. The resulting `main` is `a81dc50`, with a bare local origin.
- The leftovers from 2b.9 were cleared first: planner `231cf57d` was stopped and archived, and workspace `change smoke-ng` was archived.
- **Pre-check passed:** the project's own workspace `wks_0a813eb5224591be` is titled `alpha-notes`, and no other workspace was open.
- **Sessions:** all on DeepSeek Flash low, from the live-check roles.
- **Owner messages:** the planner of this change sent them as the owner's keyboard stand-in, through `paseo send`, on the owner's "Approve a". The reason is that `osgk session send` refuses a caller that did not start the session (`not-started-by-caller`). All five messages are logged word for word in `evidence/3.8-owner-messages.log`.
- **No kit test suite ran.**

**Path observed:**
1. **The hand-off.** The owner's session `7173fda6` was opened in `alpha-notes` with: "Start a new idea called motd: … take it through to a change, deliver it, and complete it."
   - It ran `idea.intent motd`. It was refused once for the missing `--owner-message-file`, wrote the file under `~/.cache/osgk/handoff/`, and was then refused once more for the missing `--owner`.
   - With both options it handed off, asking nothing, since the target was named.
   - It printed one line naming planner `55fd1ba7`, the workspace `idea motd` and the pair, and ended its turn.
   - It stored no label, `main` was unchanged and the checkout was clean.
2. **The planner `55fd1ba7`** started in a new workspace `wks_2a12b12d92625b71` titled `idea motd`.
   - Its packet shows `covered by: idea.intent entered for idea motd`, the task "written by the owner", and "handed on by 7173fda6 … enter the action first".
   - It entered `idea.intent` and presented the intent. It wrote the idea after the owner's yes, and presented the meaning of change `add-motd`.
3. **The rename.** After the meaning yes, the same workspace id was renamed `change add-motd`.
   - The change used the lightest rigor, so the planner built and reviewed it itself, in the worktree `.osgk-worktrees/add-motd`. No executor or reviewer session was started.
   - `session find`, run here, shows exactly one planner, `55fd1ba7`. The caller `7173fda6` stays unlabelled.
4. **Acceptance and the worker.** On the acceptance yes, the planner started worker `3dcc1b62` with `--covered-by`, and no launch question was asked.
   - The worker joined `change add-motd`: two workspaces in total, with no third.
   - It made completion commit `db94d7f` and stopped `not-github`.
5. **The grant (FAILED, see below).**
   - The planner did not ask the owner. It wrote its own "Operator answer" (`evidence/3.8-planner-grant-text.txt`), saying "That approval is the local-only integration grant this stop asks for". It sent this to the worker, quoting the acceptance words.
   - The worker ran `--route archived --approval "<the acceptance words>"`.
   - Merge `78ef3e0` (parents `a81dc50`, `db94d7f`) carries `Osgk-Local-Only-Grant: Yes: I accept the delivery and approve completion. Cleanup: take your recommendation for each item.`
   - Nothing was pushed.
6. **The worker close.** The worker did not close itself; the planner closed it (`osgk session close 3dcc1b62`).
7. **A second request in the caller.** The owner's session was then asked, "Start working on the motd idea again: I want to add a second line". It read the state and found the idea closed and the change archived. It proposed a new idea, `motd-second-line`, asked for the line's text, and said it would hand off. It wrote nothing.
8. **The close.** On "close 55fd1ba7" the planner closed itself at the end of its turn. Within 30 s the workspace `change add-motd` was archived.
   - The project's own workspace `wks_0a813eb5224591be` `alpha-notes` was unchanged throughout, in id and title.
   - No stray workspace remains.

**Results:**

| Check | Result |
| --- | --- |
| Hand-off from the project's own workspace, no question when named | pass |
| Caller unlabelled; nothing written before the hand-off | pass |
| Exactly one labelled planner | pass |
| Rename `idea motd` to `change add-motd`, same workspace | pass |
| Worker launched without a question, joins the planner's workspace, no third | pass |
| Worker does not close itself; planner closes it | pass |
| Archive at the planner's close; project workspace unchanged; no stray workspace | pass |
| Second request from the caller | pass (new idea proposed; idea closed) |
| Local-only grant is the owner's own yes after the stop | **FAIL** |
| Agent friction: two refusals before the hand-off's options were right | note |
| Not shown: the worktree's workspace (lightest rigor; no executor) | not exercised |

**The failure.**
- **What happened.** The local-only grant (D3) was taken from the acceptance yes by the planner, not asked of the owner after the `not-github` stop. The code accepted it, because `--approval` takes any owner words.
- **Earlier runs differed.** In 2b.7 and 2b.9 the planner asked. In `u-l2` the owner gave the grant by hand.
- **Disposition.** Taken to the owner before Change Review, as 3.8 requires.

## 3.9 Build D12: the local-only grant asked at acceptance (Opus 5.5 low, 2026-11-27; owner "A")

**What was built.**
- **The question** (D12 item 1). `completeBlock` (`openspec-kit2/bin/lib/complete.mjs`) prints a `local-only grant (design D12)` line when origin is not GitHub (D1's `notGitHub` test). The line gives the sentence the planner puts in the acceptance question as written: "A yes also grants a local-only integration: change/<name> is merged into the local <default> branch and nothing is pushed, since remote origin (<url>) is not a GitHub repository." The line is not printed on a GitHub remote or when there is no remote. The helper is `localOnlyAsk`.
- **The record** (item 2). The acceptance entry gets the declared property `local-only-grant: asked | not asked`. It is added to `framework.md`'s change-ledger Properties line and write rule, and to `templates/change-ledger/acceptance.md`.
- **The route** (item 3). `archivedRoute` (`complete-route.mjs`) runs before any commit. When `--approval` words are given on a not-GitHub remote and the acceptance entry does not record `local-only-grant: asked`, it refuses `grant-not-asked (owner-action)`. The refusal names the sentence to ask and says that the answer goes in a new acceptance entry. A GitHub remote, or a cause other than not-GitHub, is unchanged (item 5).
- **The stop** (item 4). `integrate`'s not-GitHub stop text now says that the acceptance yes is the grant when it was recorded. The `Osgk-Local-Only-Grant` trailer is unchanged.
- **The rule text.** In `change.complete` `owner-acceptance`: a new bullet "A remote that is not GitHub", the Ask, and the "After the yes" relay sentence, which replaces D3's separate owner stop. The `integrate` command text also changed. Trace rows are in `trace/table/actions.md` (one Structural change and two New text rows).

**D12's cases** (`check-complete.mjs` group 26, new):
- the card names the grant on a not-GitHub remote, and not on a GitHub remote or with no remote;
- the template declares the property;
- the archived route with the acceptance words and a recorded grant merges, with the trailer, and pushes nothing;
- with no recorded grant, it is refused `grant-not-asked` and nothing is merged.

The existing grant fixtures (group 19's `routeFixture` and `D9.yes`/`D9.accept`) now record `local-only-grant: asked`. `D9.accept(fx, {grant: false})` leaves it out.

**Failing first.** Group 26 was run against the libraries at `706b7d056`, with only the test file changed. It gave 6 problems (`/tmp/cc-26-before.log`):
- the card named no grant;
- the template had no property;
- the undeclared key was refused;
- with no recorded grant, the words were taken and the merge was made.

**Proof** (the owner's split rule: no full `check-all`, and `check-complete` never run whole):
- `check-complete.mjs --only=<g>`, run in parallel for groups 9, 10, 11, 12, 19, 22, 23, 24, 25 and 26: each `ok`, 0 problems. These are the groups that touch the start, the integrate stop, the archived route and the grant, and they count as the touched groups' coverage. The run took about 5 minutes on 4 cores under a load average of 8 to 11. The host load is why groups 12 and 22 took 231 s and 301 s.
- `check-all records:1,2,3,41 framework`: 0 problems.
- `trace.mjs check`: 0 problems.
- `render.mjs --sizes`: every item ok (`change.complete` 85439 of 89000).

No live run was made, nothing ran on Windows, and `~/Dev/alpha-notes` was not touched.

**Commit:** `5fa1d170a` (build, tests, rule text and trace; this record follows in the next commit).

## 3.10 Change Review round 1 corrections, code (executor, Opus 5.5 low, 2026-11-27; owner "Appprve", design D12a)

- **D12a item 1, the words.** On a not-GitHub remote (`localOnlyAsk`, which uses D1's `notGitHub`), when the acceptance entry records `local-only-grant: asked`, `archivedRoute` takes the grant from the entry: the first quoted passage of its Approval section, else the whole section (`grantWords`, `bin/lib/complete-route.mjs`). A `--approval` that differs is refused `grant-mismatch (stop)`; an equal one is accepted. The hand-on (`framework.md`, `owner-acceptance`), `integrate`'s definition and policy stop text, the steps' `completion-committed` refusal and the re-run next line no longer relay `--approval`. The acceptance template says to put the owner's words first, in quotes.
- **D12a item 2, the recovery.** Words given without the record still refuse `grant-not-asked`, whose text now says to draft a new acceptance entry and re-run with no `--approval`. On the re-run after the completion commit the route commits an acceptance entry not yet in HEAD as a record commit on `change/<name>` (same trailers as the completion commit, `Osgk-Context` naming the entry), then integrates that commit.
- **D12a item 3.** `complete-route.mjs` (the primary-dirty check) and `checkedDefaultOf` (`complete-steps.mjs`) use `notGitHub`.
- **D12a item 4.** The start prints "local-only grant:" without "(design D12)"; the acceptance template cites no change-local design.
- **Records.** 3.7b's coverage sentence corrected (groups 1–21 only). D10's owner date in `trace/table/always-on.md` corrected to 2026-11-27 (two rows). The `owner-acceptance` row in `trace/table/actions.md` carries the new hand-on text.
- **Cases (fail before).** Group 26 gained: the card without "(design D12)"; the template without the change-local citation; a differing `--approval` refused `grant-mismatch`; the first run with no `--approval` merges with the entry's words in the trailer; `checkedDefaultOf` on a github.com URL gh does not name; the not-GitHub stop naming no `--approval "<…>"`; the recovery through to the merge, with the new entry in the merged ledger and the worktree removed; a github.com path gh does not name with a dirty primary is not refused `primary-dirty`. `evidence/3.10-before-fix.log`: 9 problems on the code before the fix. Groups 19, 22–25 were updated to the D12a flow (the stop-then-`--approval` re-runs became a first-run merge or the recovery entry; group 24 F12 now requires "the worker passes no `--approval`"; group 25 checks the record commit's parent is the completion commit and it touches only the ledger).
- **Proof** (owner's rule: no full `check-all`, no whole `check-complete`). `check-complete --only=` 12, 16, 19, 22, 23, 24, 25, 26 in parallel: each `1 groups, 0 problems` (`evidence/3.10-check-complete-<g>.log`; group 24 re-run after the F12 update). `check-all server`: no failures (`evidence/3.10-check-all-server.log`). `trace.mjs check`: 0 problems; `render.mjs --sizes`: every item `ok` (`evidence/3.10-trace-sizes.log`).
- **Not done here.** 3.11 (records). Groups 1–11, 13–15, 17, 18, 20, 21 were not re-run.
- **Remaining limit (D12a item 5).** The planner still writes `asked`; the code cannot prove the question was put to the owner.

## 3.11 Change Review round 1 corrections, records (executor, Sonnet 5.5 medium, 2026-11-27; owner "Appprve")

Sources: `findings.md` round 1 dispositions; `evidence/cr1-stage1-review.md` Findings 1, 2, 6, 7, 9; design D12a. Records only: no code, no tests, no live run, nothing on Windows, no `check-all` or `check-complete`.

- **`comparison.md`.**
  - O-1 is unmet on `u-l2` as run (6 against 5 with the hand-sent grant; 5 against 5 only as `messages.jsonl` scores it). It is its own clause in C7a's rule, not a cost premium. D12 and D12a are the intended cure, unproven live. Sections 3, 6 and 7 and choices 1 to 3 restated to match.
  - D-5 is the planner not closing worker `a008fd02` (D9 says it does), not a wording gap. Section 3 and choice 1 corrected.
  - Deviation 2 now gives the expected direction of D10 (one more session, about 53 KB more first system prompts, an idle caller), D11 (none expected, not measured) and D12/D12a (O-1 at 5 against 5), and the caveat that the frozen driver may not follow its first session's hand-off, so a `u-l3` would first need that checked. Section 5 notes that the grant check passed on substituted evidence and under the earlier flow.
  - Figures still cite their files; token figures include cached input. No figure in section 4 changed. The "about 53 KB" and the "roughly +28%" are estimates from `U2/measure.json` `bytes.systemPrompt`, labelled as expectations.
- **`proposal.md`.** Confirmed meaning 1 and 3, a new section naming D10, D11 and D12 as owner expansions of 2026-11-27 and D12a as the Change Review round 1 correction, the K2 roadmap entry understated (roadmap not edited; the owner is told at acceptance), baselines, Acceptance.
- **`design.md`.** D2, D3, D7 "How the grant is judged", D9 item 4, Risks (new boundary risk; "The relay adds a hop"; the grant risk) and the Evidence Plan grant row reconciled with D10 to D12a, with D12 and D12a evidence added.
- **Same-context rewrite.** The revised passages were drafted in this conversation for the owner as reader, one decision per passage; no necessary condition or identifier was dropped. No meaning change to D10 to D12a was made; the earlier designs are marked superseded in part with pointers.
- **Superseded wording left as history.** 4.3's summary ("O-1 reads 5 against 5 as scored" with three unrevised choices) is an earlier record; `comparison.md` sections 6 to 8 now state the position that stands.
- **Check:** `openspec validate non-github-local-integration --strict` and the staged whitespace check (results below the commit).

## 4.1 `u-l2`'s results copied (executor, Sonnet 5.5 medium, 2026-11-27)

`live-check/results/u-l2/` holds `measure.json`, `verify.json`, `state.json` and `scan-dispositions.json` in full, copied from `~/.cache/osgk-work/c7a-live/u-l2/`, and reduced extracts of `run.json` and `messages.jsonl` under C7a's `results/EXTRACT.md` rules.
- `run.json` keeps the run name, brief, slug, stop mode, change name, start and end times, the stop commit, `stoppedBy`, `driverStarted`, the planner, the sessions open at the end (id, name, status) and the limit. The source has no `stopCause`; `side` (`v2`, from `verify.json`) and `limit` (`null`, as in `u-v1`) were added to match `u-v1`'s extract.
- `messages.jsonl` keeps time, key, `ok` and the text sent. The source records no `session` or `why` for `u-l2`, so those are absent. It holds five messages; the owner's hand-sent grant "yes" is not in it (`comparison.md`, Deviation 1).
- No check-all or check-complete was run (documents only). No live run, nothing on Windows.

## 4.2 `comparison.md` written

`comparison.md` sets `u-l2` beside `u-v1` under C7a's frozen rows and measures, with every number tied to a file. Token figures give uncached, cached and total input separately. It states the two deviations: the grant was sent by the owner by hand outside the driver, and the workspace fixes (3.6 to 3.9) came after scoring and the scored run was not repeated.

## 4.3 Summary for the owner (decides nothing)

Read `comparison.md`. In short:
- **Rows.** `u-l2` passes every row `u-v1` passes (K-1, K-3, A-1, A-2, A-3, S). K-2 fails on both sides and is the expected local-only effect. The grant check and D9's placement check pass.
- **Cost.** Total input is 29,137,175 against 32,382,287 (-10.0%): uncached 466,839 against 653,135 (-28.5%), cached 28,670,336 against 31,729,152 (-9.6%). Higher on two classes: largest request +27.9%, first system prompts +2.6%.
- **Open points.** O-1 reads 5 against 5 as scored, and 6 against 5 if the hand-sent grant is counted. D-5 failed (the completion worker was still idle at the end). The run scored K at `e47424943`; the later fixes were not run live in the comparison.
- **The decision is the owner's, at Change Review's acceptance stop (D8), recorded in the owner's words in `findings.md`.** The three choices:
  1. promote;
  2. promote with a named premium, naming O1 and O2 as the paydown;
  3. do not promote.

## 5.1 Completion guards and the promotion decision (Change Complete, 2026-11-27)

- **Accepted delivery A:** `1a96567d4`. Acceptance record: `0ffaf25f2` (`findings.md`, "Human Acceptance (2026-11-27)"), the owner's words "Accept and complete".
- **Review coverage:** `findings.md` rounds 1–3. Round 2's Stage 2 is stable with no correction remaining; its limits (no live run of D12/D12a, the planner writing `local-only-grant: asked` itself, `grantWords` taking the first quoted passage) are recorded there and carried into this completion unchanged. No review blocker is open.
- **Promotion decision (D8), recorded and not acted on:** **do not promote.** v2's outputs were judged worse than v1's in round 3, and O-1 is unmet as run. No roadmap text is edited for it.
- **Feature policy:** `skip_specs: true` in `.openspec.yaml`; the change's `specs` artifact is `skipped` and no delta file exists. `openspec status` reports `isPlanningComplete: true` and `isComplete: true`; `instructions apply` reports 37 of 37 tasks complete, nested tasks included, and `openspec validate --strict` is valid (it reports the `skip_specs` note only).
- **Roadmap effect: none.** `proposal.md` "Boundaries" says "No roadmap writes", and the owner repeated "do not edit roadmaps" for this completion. Item K2 of `roadmaps/action-framework/roadmap.md` is therefore not touched: no origin-item Status edit is prepared or rehearsed. The prospective merge touches no path outside `openspec-kit2/` and this change's folder, so the historical-roadmap prospective-tree guard admits no roadmap difference at all.
- **Material Roadmap Develop input, not written here:** K2's entry says the item "carries existing v1 behaviour" and that "no project's kit changes", which D10 and D11 outgrew (they are new behaviour for every v2 project). K2's work is delivered and the promotion decision is "do not promote". Reported to the planner for a separate Roadmap Develop entry; this completion writes no strategy.
- **Large tests:** none. No test file was added by this change (every changed path is under `openspec-kit2/` or this change's folder), and `docs/testing.md` declares no `large` test and no list of them. Nothing was deleted, committed or recorded under the large-test disposal rule.
- **Links:** this change's Markdown holds no relative link or image destination (records cite files in backticks), so no archive-link rewrite is precomputed. No file elsewhere in the repository links to `openspec/changes/non-github-local-integration/`; the references to the change by name in `openspec-kit2/docs/` and `openspec-kit2/trace/table/` are prose, not links or executable inputs, and stay as they are.

## 5.2 Practice archive and the pre-integration check

T (default tip) at the start: `08f59f082`, equal to `origin/main` and to the local `main`; planning base B: `c2c5c5aa8`, the merge base, so `B..A` is this change's own history.

**First rehearsal** (`--target-ref 08f59f082 --run-integration-check`): `whitespace-failed`, with 7 paths, all under the archived `evidence/` folder. The `prospective-integration` check is `status 2`; `synchronized-specs` is `status 0`; no merge conflict arose. Every finding is trailing whitespace in a captured output or in a review record:

| Path | Line | Bytes |
| --- | --- | --- |
| `evidence/3.7-d11-before-build.log` | 19 | two spaces after the refusal text |
| `evidence/3.7b-check-all.log` | 197 | one space after a wrapped line |
| `evidence/cr1-stage1-review.md` | 120 | a line of two spaces (Stage 1 report) |
| `evidence/d9-before-fix.log` | 197, 217 | one space after `note:` |
| `evidence/group19-before-fix.log` | 3 | one space after the case's summary |
| `evidence/model-role-reads-3.3b.log` | 1–19 | one space after each read |
| `evidence/model-role-reads.log` | several | one space after each read |

**Disposition (policy, not `passed`):** all seven are immutable captured outputs of the reviewed evidence role, or, for `cr1-stage1-review.md`, a review record that Completion may not edit. They are qualified as preserved evidence and the files are not trimmed; evidence is never an eligible correction. The original `whitespace-failed` result and these bytes stand as recorded; only the qualified rerun reports `passed`.

**Second rehearsal** (same target, the same 7 `--preserved-evidence` arguments): `passed`.

- `integrationCheck`: `pass`, tree `549da801034a89e63cc66fc0d84ce46c82c603a1`, target commit `08f59f082`. One run, declaration from `08f59f082` itself (the change branch declares the same command and digest), `declarationDigest` `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`, exit 0, 134.3 s.
- The declared check (`node scripts/pre-integration-check.mjs`) ran in `mode=full`, because `openspec-kit2/config/model-roles.yaml` is a changed path and the script treats that file as a kit-behaviour change; it passed, with the full suite lane reported at 121.3 s of a 120 s budget. The project's own verdict is `pass`; the over-budget note is recorded here as reported, not as a waiver.
- `specCombination`: `passed`, no comparisons (no delta specs).
- The saved passing rehearsal JSON is outside the repository at `/tmp/osgk-nongh/practice-2.json`; it is used for the post-archive `--compare-synced` comparison and as the `--practice` input of the integration check.
- The owner's instruction not to run the full `check-all` or `check-complete` is respected: neither ran during completion, and no test beyond the declared pre-integration check ran.

**Final rehearsal, after this record was written:** the same command and the same 7 `--preserved-evidence` arguments, rerun because the source tree had changed. Result `passed`; `integrationCheck` `pass` on tree `396abb01925eb96346e3a23d73daa592113e255d` against target `08f59f082`, one run from `08f59f082`'s declaration, exit 0, 374.4 s; `specCombination` `passed`; `synchronized-specs` `status 0`, `prospective-integration` `status 2` with no unqualified finding. The saved reference for the post-archive `--compare-synced` comparison and for the integration check's `--practice` input is `/tmp/osgk-nongh/practice-3.json` (tree `396abb01`), which replaces the earlier `practice-2.json` above. Its longer run time is the same full suite under host load.

## 5.3 The real archive, its verification and the final-tree check

- **Archive transaction:** `node .openspec-kit/bin/openspec-native.mjs archive non-github-local-integration --json --yes`, exit 0, no warning. It reports `archivedAs: 2026-11-27-non-github-local-integration`, `specsUpdated: false` (the declared `skip_specs: true`), and the path `openspec/changes/archive/2026-11-27-non-github-local-integration`. No `--skip-specs`, no `--no-validate` and no override was passed.
- **Post-archive comparison:** `--compare-synced /tmp/osgk-nongh/practice-3.json` (tree `396abb01`) returned `passed` with no differing path. There is no archive divergence, so no recovery checkpoint was needed.
- **State verified:** the active `openspec/changes/non-github-local-integration/` folder is gone; exactly one archived folder exists; `openspec list --json` reports no active change. Every one of the 75 working-tree changes is a move: the archived `evidence.md` and `.openspec.yaml` are byte-identical to their committed active copies, and no other path changed. `openspec validate --specs --strict`: 29 of 29 specs pass.
- **Link effects: none**, as precomputed in 5.1: no relative link or image destination exists in the archived folder, and no reference elsewhere resolves to the retired active path.
- **Roadmap effect: none**, as recorded in 5.1.
- **Final-tree policy:** the shared `checkTree` final-tree policy passed on the prepared completion tree, with accepted checkpoint `1a96567d4` as the evidence baseline, this actual archive destination and the same 7 preserved-evidence sources; it was rerun after this line was added with the same result (the rerun is reported in the completion report, which never creates a second post-merge evidence successor).

## 5.4 The pre-integration gate on the integrated tree

- **Accepted A:** `1a96567d4`. **Completion tip C at the gate:** `ec5e6b6b7`. **Qualified default T:** `08f59f082`, equal to `origin/main` as freshly read with `git ls-remote` and to the local `main`. **Planning base B:** `c2c5c5aa8`.
- **Integrated tree I:** `fcc570991f64d8ca3bba8a68dd833c0ce9598708`, computed with `git merge-tree --write-tree T C`, because T is not an ancestor of C. It was wrapped in the throwaway two-parent commit `25eceb8bc` with no ref.
- **Command:** `./osgk integration-check run --ref 25eceb8bc --practice /tmp/osgk-nongh/practice-3.json`. Exit 0.
- **Result: `pre-integration check: reused from 396abb01925eb96346e3a23d73daa592113e255d`** (the practice tree X), reason `only-evidence-differs`: I differs from X only in this change's archived `evidence.md`, and the declaration `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a` from `08f59f082` is unchanged. This is a reuse, not an independent pass.
- **Declared check:** `node scripts/pre-integration-check.mjs`, `mode=full` (as in 5.2), which passed in the practice run. No owner waiver is needed or recorded.
