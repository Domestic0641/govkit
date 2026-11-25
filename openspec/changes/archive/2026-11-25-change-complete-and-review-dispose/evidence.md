# Evidence: change-complete-and-review-dispose

Written during execution. Each result goes under its task number (see [`tasks.md`](tasks.md)) and, where it proves one, the Automated Evidence or Live item of [`proposal.md`](proposal.md).

## Summary for the owner

This change builds `change.complete` (archive, local integration and cleanup), `osgk cleanup list` and `review.dispose`. It also fixes the four C5 returns. Everything is in K (`openspec-kit2/`) and this change folder.

### Automated Evidence

All nine checkers pass at the last group's commit: `check-all` 350.8 s, with `check-execute` at 37.7 s, under its 60 s limit (16.1).

1. **The three v1 behaviours F rules out:** each case fails against the v1 stand-in and passes on K (1.1, 6.1).
2. **The helpers:** `integration-check`, the archive rehearsal, `openspec-archive`, `link-inventory`, `integrate`, `branch-cleanup` and the publication policy each pass their carried and new cases (2.1 to 4.2, 6.1, 7.1, 10.1). The withdrawn-change branch was built (10.2).
3. **The steps:** each step reruns safely. The archive refuses a second time. The links step refuses before a passing comparison and refuses a changed inventory. `record-completion` drafts the entry (5.2). From 13.5 on, the drafted entry has its heading line and cites only an acceptance entry with `approved: yes`.
4. **The `archived` route:** its refusals, commits and cleanup pass (6.2, 7.2).
5. **`osgk cleanup list`:** read-only, with the four kinds of leftover (7.3).
6. **`review.dispose`:** the start, the seven routes, `execution-stop`, `--where` and the round count all pass (8.1, 8.2; groups 15 to 17 of `check-complete`).
7. **The handoffs:** no `not-built (C6)` output remains (9.1).
8. **The C5 returns:** all four pass without a model (9.2 to 9.5).

### Live results

There were 14 sessions of the 30 allowed. Every session used the pair it asked for: the earlier DeepSeek pair for the first two, then `openrouter/deepseek/deepseek-v4.1-flash-1017` low after your switch (14.1).

- **Run (d), end to end:** run twice, as (d) and its repeat d-l1.
  - Archive, local integration, cleanup of the branch, the worktree and the released leftover, and "only the planner open" all held.
  - **Rows that failed, returned to the planner by name:**
    - **D-1, in d-l1.** The planner classed your wording correction as a meaning change and went back through planning, instead of fixing it in place with `rework --where here`. The cause was D8's sentence, which keyed the route on class. You kept the starting position and keyed it on reach (confirmation 6). In run (d) it was fixed in place, and d-l2 then showed it under the reworded sentence: your wording fix was made in place (15.5, 15.7).
    - **D-2, in run (d).** Your acceptance yes was not written as an acceptance entry with `approved: yes`, and no K command checked for one. It passed in d-l1, and K now refuses `no-acceptance` (15.1).
    - **D-2, follow-ups: a fail with two causes (16.2).** No follow-up was raised in (d) or d-l1, so those passes were empty. d-l2 raised one and D-2 **failed**: the follow-up stayed `unconfirmed` while the idea closed as `became`, and the planner reported it as noted (15.7). The two causes, from Change Review round 2:
      - **the planner's premise error:** design D12 put the follow-up in the intent, so it belongs to the idea. F settles it at `change.propose`'s `became` close, not at C6's acceptance stop, so d-l2 tested the wrong stop;
      - **a K gap outside C6:** `change.propose` closes the idea over an unconfirmed follow-up, which F forbids. It is captured as an improvement, not fixed here.
    - **Limitation: the acceptance-stop half of D-2 is proven without a model only.** The cases are in `check-complete` group 12: `follow-up-open` (an open follow-up for the change, committed on `ideas`, stops the `archived` route) and the `ideas` commit cases (the answer and the idea disposition are committed on `ideas`). No new live run, by your decision.
    - **D-4** failed in (d) (the route reported no planner while one was open), was fixed with a no-model case, and passed in d-l1 and d-l2.
- **Run d-l2, after the round 1 corrections:** D-1 (your wording fix made in place with `rework --where here`), D-3 to D-6 and the scan all ok; D-2 failed, as above. The first attempt was stopped by the driver's turn limit, an apparatus fault, and repeated once (15.7).
- **Run (f), the list on request:** all rows ok. `osgk cleanup list` listed d-l1's planner, and one answer closed it.
- **Run (e), a correction that reaches the objective:** the first attempt stopped. A restarted executor could not message the planner that its predecessor had started. The repeat, e-l1, passed every row:
  - `review.dispose` routed to `idea.intent` after `execution-stop`;
  - the same planner went back through intent, proposal, plan and plan review;
  - your direction "one executor with no workers" landed in both the disposition and the revised plan's Execution direction.

### Command failures

Every failed command in every run with a verdict has a cause and a disposition; the per-hit tables are in 15.8. Hits whose pattern recurs in two or more runs are classed card or text unclear (your rule) and returned as 17 patterns for the follow-on command-usability work. Run (e)'s 28 hits are undisposed, as a stopped run.

| Run | Hits | K defect | Card or text | Expected refusal | Model error |
| --- | --- | --- | --- | --- | --- |
| d | 28 | 2, fixed with no-model cases, and the run repeated | 19 | 3 | 4 |
| d-l1 | 31 | 1 (`worktree create` on a reused change folder), fixed with a no-model case | 24 | 4 | 2 |
| f | 2 | 0 | 2 | 0 | 0 |
| e-l1 | 38 | 0 | 20 | 6 | 12 |
| d-l2 | 29 | 0 | 19 | 6 | 4 |

These are also returned to the planner by name:

- the d-l1 `worktree create` fix and the completion-entry heading fix (13.5) are proven without a model only;
- the gap in 10.1, narrowed in 15.4: the publishing path now reports the remote `change/<name>` branch and keeps it, and `branch-cleanup` refuses `published-branch` for a withdrawn branch a remote holds; the published mode itself is C7;
- the observation in 14.1, corrected in 15.8: only `send` is limited to the starter; the refused close of `e8acd24d` is unexplained;
- run d-l2's D-2 fail (15.7, 16.2): an idea's follow-up left `unconfirmed` at its `became` close, which `change.propose` does not refuse. This is outside C6 and is captured as an improvement;
- the 17 recurring command patterns (15.8), returned for the follow-on command-usability work.

### Limits you accepted

- The publishing path and the GitHub policy were not run live (C7). They pass without a model (10.1).
- Return 4 is proven without a model only.
- The acceptance-stop half of D-2 is proven without a model only (16.2).
- The withdrawn-change branch **was built** in C6 (10.2). It did not move to C7.
- Until cutover, today's helper still needs the workaround for an executor's return.

### What to look at (Human Acceptance 1)

In Paseo, T is `~/Dev/paseo-remote-exec-v2`. After run (f), no session of the completed change `refuse-overlong-windows-names` was open. At the end of e-l1, no session of T's runs is open. The run sessions are archived, and the raw records are in `~/.cache/osgk-work/c6-live/`.

## 1.1 `check-complete` and the failing-first cases

- **Claim (Automated Evidence 1, first half):** each of D3's three failing-first cases fails against the v1-shaped stand-in.
- **Built:** `K/bin/check-complete.mjs`: temporary repositories, the fake OpenSpec CLI, `--only=<group>` (number or name), a duration per group and in total. Group 1 runs each case against the stand-in (it must fail) and against K's module once that module exists (it must pass); until then the case is reported `pending`, not failed.
- **Stand-ins (test doubles inside the script):** v1's `decideReuse` (merge commit `^1`/`^2`, archived-evidence reuse pattern), v1's caller that builds and refs a merge commit, and a merge made in the primary checkout's working tree.
- **Command:** `CHECK_COMPLETE_SHOW_STANDIN=1 node K/bin/check-complete.mjs`
- **Result:** all three fail against the stand-in:
  - pattern: `only the ledger differs, and reuse was refused … tree-differs:…/ledger.md` and `the archived evidence file differs, and reuse was not refused … only-evidence-differs`;
  - builtTree: `reuse on a built tree was refused: {"reuse":false,"reason":"target-changed"}`;
  - localMerge: the primary checkout's HEAD and index changed, and the clean checkout holding `main` was not fast-forwarded.
  `ok 1. failing-first`, three cases pending on K.
- **Choice (not incidental):** the fake harness is added to `check-complete` in the group that first needs it (7), copied from `check-session`'s `raceHarness`. Importing `check-session.mjs` would run its checks, so it is not imported.

## 1.2 The integrated-tree builder and the practice store

- **Built:** `K/bin/lib/integrated-tree.mjs` (`worktreeTree`, `integratedTree`) and `K/bin/lib/practice-store.mjs` (`<git common dir>/osgk/complete/<name>/practice.json` and `links.json`; atomic write; a failing practice result removes the earlier one, so only the last passing result is kept).
- **Command:** `node K/bin/check-complete.mjs` → `ok 2. integrated-tree`, `ok 3. practice-store`, 0 problems.
- **Cases:** the real index and every checkout unchanged by `worktreeTree` (an untracked file is in its tree); an ancestor default returns the tree unmerged; a moved default gives the merged tree with both sides; a conflict lists `a.txt`; no ref is added and none names a built object; the store round-trips between the worktree and the primary checkout, keeps the last passing result, is under the common dir and shows in no checkout's status; a bad name refuses `bad-name (form)`.

## 1.3 `integrate-paths`

- **Built:** `K/bin/integrate-paths.mjs` over `K/bin/lib/integrate-paths.mjs`, ported from v1's `integrationPaths` and `checkedTopicPaths`; added `defaultRef`, `defaultTip`, `defaultIsAncestor` (the qualified default, read with `qualifiedDefault`) and `--since <tip> --name <change>` → `specDrift`. `--expected-default` is optional (it overrides the commit the paths are computed against, as in v1). Added to `COMMANDS` and `install-manifest.txt`. F's "Not built yet" paragraph removed; the built-by sentence is in its Kit source.
- **Command:** `node K/bin/check-complete.mjs --only=4` → `ok 4. integrate-paths`. `check-framework` and `trace.mjs check`: 0 problems.
- **Cases (Automated Evidence 2, carried path cases):** both sides of a rename (`old.txt`, `new.txt`) and a deletion (`gone.txt`) are listed; `jobs/Table[Column].json` comes back as a literal string; a symbolic tip refuses `exact tip commit required` (exit 1); criss-cross default parents stop `ambiguous …` with no paths; the command changes no checkout or ref.
- **Cases (added outputs):** an unmoved default is reported as an ancestor; after the default moves, `defaultIsAncestor: false`, and the spec drift since the earlier tip lists only `openspec/specs/cap/spec.md` (the capability the change's delta touches, not `other`); since the current tip, no drift.
- **Choice:** "spec paths the change touched" is read as the accepted spec folders `openspec/specs/<cap>/` of each capability with a delta folder in the change (active or archived), plus any accepted spec path the change itself changed.

## 1.4 Checkers, group 1

- `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server`, `trace.mjs check`, `check-complete`: 0 problems.
- `check-execute`: 14 case groups, 0 problems, but its own 60-second bound failed (84.7 s, then 98.5 s alone). The host was loaded (load average 8 on 4 cores) by another session running the `speed-up-framework-test-scripts` checkers at the same time; this group changes no file `check-execute` loads. Recorded as host contention, not a delivery defect; the bound is rechecked at later groups.
- `speed-up-framework-test-scripts` has not integrated into `main` (main is at the base), so nothing is merged.

## 2.1 `integration-check`

- **Built:** `K/bin/integration-check.mjs` over `K/bin/lib/integration-check.mjs`, ported from v1's library. D2's adaptations: reuse may differ only in the change's ledger (`ledgerPattern`); `decideReuse({repo, defaultCommit, tree, practice})` reads no merge commit; a timeout is `fail` with `timeout after <n> s` (plus `(+<w> s lock wait)` when waits were reported). `--name` reads the saved practice result from the store. Added to `COMMANDS` and `install-manifest.txt`. F's "Not built yet" paragraph was removed; the built-by sentence is in its Kit source. `trace.mjs check`: 0 problems.
- **Failing-first:** `check-complete --only=1` → `ok`; `pattern` and `builtTree` no longer pending (only `localMerge` remains, for group 3 of tasks).
- **Carried cases:** `check-complete --only=5` → `ok 5. integration-check` (11.9 s). Covered: the declaration reader's default timeout and its refusals; pass; fail with the exit code and a cleaned tail; timeout; an overrun covered by a lock wait; run time beyond the waits; a start failure; none-declared runs nothing (exit 0); the change's own declaration runs after the default's; a dirty in-place checkout; the temporary checkout removed and no ref changed; reuse when only the ledger differs; each unmet condition (`practice-unreadable`, `-unverified`, `-not-passed`, `target-changed`, `declaration-changed`, `tree-differs:<path>`) runs the check and names that condition; the CLI prints `reused from`; the store, with and without a saved result.
- **Opt-out:** with `reuse-practice-pass: false` the check runs, and the result is `reuse: not applied (opted-out)`.

## 2.2 Checkers, group 2

- `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server`, `trace.mjs check`, `check-complete` (5 groups, 13.9 s): 0 problems.
- `check-execute`: 14 case groups, 0 problems; its own 60-second bound failed again (65.5 s; load average fell from 4.7 during the run). This group changes no file `check-execute` loads. This is still treated as host contention; it is open for the planner if it persists at the next checkpoint.

## 3.1 The `plan-readiness` baseline

- **How:** `check-actions` gained an opt-in recorder. With `OSGK_READINESS_BASELINE=<dir>`, it writes each `readiness()` and `rehearse()` result of groups 20 and 21 (every readiness fixture) as normalized JSON (temporary paths → `<tmp>`, object ids → `<oid>`/`<short>`). Without the variable, nothing changes: `check-actions 20 21` reports 0 problems either way.
- **Command:** `OSGK_READINESS_BASELINE=… node K/bin/check-actions.mjs 20 21`, run twice; `diff -r` found no difference (deterministic). It wrote 17 results, saved to `R/readiness-baseline/`.
- **Digests (sha256):**

```
306645d162a7abac71c3144b068f44bddc9a089f56c4bf8ed6a6fc63d5f8e01f  001-readiness.json
7be3cd5476e6f28afa2cdc98ce3f68fcc116ed6005b6eafa5e179e9d75ac9b71  002-readiness.json
4ed218a43fb5b2969ba800b7a1288ef71e292e22d973993320ac7e0a8b107bdc  003-readiness.json
b4214a72aca680783c2e4331d0ccbe116eb0b5475ebe9b9fa0c6a207b0b84b76  004-readiness.json
40cb46c74099e3e27fecd73cfc09bd58d272cea6d3da0a5468abafc1abae5bea  005-readiness.json
40cb46c74099e3e27fecd73cfc09bd58d272cea6d3da0a5468abafc1abae5bea  006-readiness.json
306645d162a7abac71c3144b068f44bddc9a089f56c4bf8ed6a6fc63d5f8e01f  007-readiness.json
306645d162a7abac71c3144b068f44bddc9a089f56c4bf8ed6a6fc63d5f8e01f  008-readiness.json
40cb46c74099e3e27fecd73cfc09bd58d272cea6d3da0a5468abafc1abae5bea  009-readiness.json
35ed5ab432f8c35c5e0f6d6f474365e42ba8d0b54f131d27d6e3ad7325086a8d  010-readiness.json
e8a8df07e54b9e6454b0333d6a58cbae8530e091eb68deb48af2f8d64de80f40  011-readiness.json
33136e643639281e6bd1468fc053ed01e9f0d3e57dadf6e2b1295b878b37a3fd  012-readiness.json
1824cc32ab902240706bc602141a0a215c73eaadca1b719f11d29a06a5349d3c  013-rehearse.json
2a7fc107e7fa823612c10ddd73212cf3f745cfd2112298987ed48396cc34a7f4  014-rehearse.json
edf660c396f6881d727176c1dfbf5deea436ed201902b799b21d3c00be2f2ae4  015-rehearse.json
edf660c396f6881d727176c1dfbf5deea436ed201902b799b21d3c00be2f2ae4  016-rehearse.json
ac0f630fffad63497610cbd9e83133ce2f959056aaa71332815c5c1b35ed39c6  017-rehearse.json
```

## 3.2 The archive rehearsal

- **Built:** `K/bin/lib/rehearsal.mjs` (port of v1's `openspec-archive-rehearsal.mjs` without `--roadmap-file`; every OpenSpec call goes through `openspec.mjs`'s `run`) and its command `K/bin/openspec-archive-rehearsal.mjs`, with four modes: practice archive, `--compare-synced`, `--restore`, `--source-ref --write-specs`. The readiness subset is in the same library as `rehearseSubset`, moved verbatim (3.3 points readiness at it). Added to `COMMANDS` and `install-manifest.txt`.
- **Adaptations:** the gate builds its tree with `integratedTree` (no commit any ref names) and calls K's `runCheck`. A passing gated result is saved to the practice store with `ledger: openspec/changes/<name>/ledger.md`; a failing one clears the store. `classifyConflict` classes the ledger as judgment. A preserved-evidence claim refuses `preserved-evidence-unsupported`. v1's quarantined object directory is dropped: Git objects go to the real store unreferenced, as D3's builder does, and the index is a temporary file. The store now keeps a practice result when the rehearsal passed and its gate passed or found no declared check (`none-declared`), so a project without a check still has its synchronized-spec digests for `archive-change`.
- **Spec restoration:** `restoreSpecs` regenerates the specs from the pre-archive source (`rehearseFromRef`), then replaces each divergent path, restores a missing one, and removes an unexpected one only when the regenerated set lacks it. Both comparisons must pass; otherwise the result is `restoration-failed` (a blocked stop in the command's output).
- **F:** the Kit source's "What it does not do … (roadmap items C5 and C6)" sentence is replaced by the built-by sentence for the full port. `trace.mjs check` and `check-framework`: 0 problems.
- **Command:** `node K/bin/check-complete.mjs --only=6` → `ok 6. archive rehearsal` (13.8 s, pinned OpenSpec 1.14.1). Cases, carried and new:
  - a clean practice archive passes and leaves every checkout and ref unchanged, with no declared check run without the gate;
  - a mixed-ending artifact is `archive-blocked` with its path and the fix, and the gate does not run;
  - trailing whitespace is `whitespace-failed` with the spec path and Git's diagnostic, and is hinted `completion-correctable`;
  - a merge conflict is reported with its class (`judgment`);
  - a preserved-evidence claim refuses;
  - with the default ahead, the gate checks the merged tree (it holds the default's file and the archived folder, and not the active folder), the result is saved, and `integration-check` reuses it when only the archived ledger differs;
  - a failing declared check is `integration-check-failed` with exit 5, the store is cleared, and the change is not archived;
  - after a real archive, `compareSynced` passes; a changed spec and an unexpected file are a divergence; restoration from the pre-archive commit restores both, and both comparisons pass;
  - **failed restoration:** regenerating from a source without the change is `restoration-failed` and changes nothing;
  - the command's `--compare-synced` and `--restore` work, and with no saved result it stops `no-practice-result (stop)`;
  - no temporary copy or checkout is left behind.

## 3.3 readiness on the one rehearsal library

- **Change:** `K/bin/lib/readiness.mjs` no longer holds a rehearsal. Its `rehearse` is `rehearseSubset` from `rehearsal.mjs`, and `deltaFiles` is imported from there too. Its unused imports were removed.
- **Byte identity:** `OSGK_READINESS_BASELINE=/tmp/c6w/rb-new node K/bin/check-actions.mjs 20 21` → 0 problems. `diff -r R/readiness-baseline /tmp/c6w/rb-new` finds no difference across all 17 results, so the digests are those recorded in 3.1.
- **Captured-evidence refusal:** `check-complete --only=6` → ok; the preserved-evidence claim still refuses `preserved-evidence-unsupported`.

## 3.4 Checkers, group 3

- `check-framework`, `check-actions` (the whole set, including the readiness and `plan written` groups), `check-records`, `check-session`, `check-interface`, `check-server`, `trace.mjs check`: 0 problems. `check-complete`: 6 groups, 0 problems, 43.8 s.
- `check-execute`: 14 case groups, 0 problems. Its own 60-second bound failed (78.2 s). To separate this from the change, the same checker was run at the plan-review base `45a358469` in a temporary detached worktree, under the same load (average 6 to 9): 85.3 s, the same failure. The overrun is in the base, not in this delivery. **Open for the planner:** `check-execute`'s 60-second bound fails on this host under concurrent load. This change does not alter the bound.

## 4.1 `openspec-archive`

- **Built:** `K/bin/openspec-archive.mjs` (thin), which runs these steps in order: name check, `already-archived (stop)` when the change exists only at `openspec/changes/archive/<date>-<name>`, `openspec-preflight`, then one call to `openspec archive <name> --json --yes`, with `--skip-specs` and `--no-validate` only when passed. The result is classed as `success`, `warnings`, `blocked` (OpenSpec's `archive: null` with error status) or `error` (no JSON, or another failure). It never retries. Added to `COMMANDS` and `install-manifest.txt`. F's "Not built yet" paragraph removed; the built-by sentence is in its Kit source. `trace.mjs check`: 0 problems.
- **Command:** `node K/bin/check-complete.mjs --only=7` → `ok 7. openspec-archive` (5.2 s). Cases, through a logging wrapper around the pinned CLI:
  - success: the real transaction, logged as exactly one call `archive arch-ok --json --yes`;
  - second archive: refused `already-archived (stop)` with no call, through both the library and the command;
  - blocked: the real `archive_spec_update_failed`; one call, no retry with wider flags, and the change stays active;
  - warnings: a canned success with a warning;
  - error: no JSON, exit 3; one call;
  - the flags appear only when passed;
  - a failing preflight stops before any archive call.

## 4.2 `link-inventory`

- **Built:** `K/bin/lib/link-inventory.mjs` and `K/bin/link-inventory.mjs`. The scanner is a CommonMark subset. It blanks fenced blocks and inline code spans while keeping offsets, then reads inline links and images, reference definitions, angle-bracketed destinations with titles, and autolinks. Each destination gets one of F's five classes, with byte spans. A rewrite is a splice of the path span only. Incoming links come from the other tracked `.md` files; executable dependencies come from `git grep -F` over tracked non-Markdown files. `--save` writes `links.json` to the practice store. `--archived` verifies the saved rewrites from the archived location and re-scans the archived folder; with no saved inventory, it recomputes from HEAD and says so. Added to `COMMANDS` and `install-manifest.txt`. F's "Not built yet" paragraph removed; the built-by sentence is in its Kit source. `trace.mjs check`: 0 problems.
- **Command:** `node K/bin/check-complete.mjs --only=8` → `ok 8. link-inventory` (1.5 s). Cases:
  - **one per class:** `design.md` and `../../specs/…#req` (relative); `#top` (fragment-only); `https://…` and `//cdn…` (external or protocol-relative); `/README.md` (root-relative); unbalanced parentheses and a backslash escape (unsupported or ambiguous, each with its reason);
  - **round trip:** the splice keeps `%20` encoding, `<…>` brackets with a literal space, `"…"` and `'…'` titles, `?x=1`, `#f` and `#req`. Each rewrite adds exactly one `../`, three bytes each. A link inside the folder (`design.md`) needs no rewrite;
  - fenced and inline code are skipped;
  - incoming link `docs/index.md` → rewritten to the archived path; the executable dependency `scripts/run.sh:1`;
  - **`--archived`:** verified after a faithful move with the rewrites applied; fails (exit 1, "does not resolve from the archived location") with the rewrites not applied; with no saved inventory, it recomputes from HEAD and passes.

## 4.3 Checkers, group 4

- `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server`, `trace.mjs check`: 0 problems. `check-execute`: 14 case groups, 0 problems, 58.1 s, within its bound (load average 1 to 4), which supports the host-contention reading of 1.4, 2.2 and 3.4. `check-complete`: 8 groups, 0 problems, 30.4 s.

## 5.1 `change.complete`: admission and the start

- **Built:** `change.complete` is in `ACTIONS`, `CHANGE_ACTIONS` (`K/bin/lib/action-admission.mjs`) and `LABEL_NAMED` (`K/bin/action.mjs`). `K/bin/lib/complete.mjs`:
  - `admitComplete` refuses in D1's order: `no-change`, `no-delivery-passed`, `delivery-moved`, `preflight-failed`, `wrong-checkout`. For an archived change (only `openspec/changes/archive/<date>-<name>/` present), the records and this action's own earlier effects are allowed: the archive folder, the specs of capabilities with a delta, the active folder's removal, and the saved inventory's rewrite sources. Its preflight is the runtime version check, since OpenSpec Status has no active change to read.
  - `completeBlock` is the start (`owner-acceptance`). It reads only and prints the delivery review entry at the delivery commit, the evidence entries its `of` names, the intent's done items and success measures, `ledger-query acceptance`, `project-context`, the three follow-up lists with their recommendations, `sequence-status` for a sequence item, and `cleanup list: not yet built` (7.3 replaces this). The helpers run in process through their libraries, so the start spawns no processes.
  - `startChange` uses `admitComplete` for `change.complete`, and the run block ends with the next command (`--step ready-to-archive`).
- **D7's replaced cases:** (planner's answer to Execute #1: accepted as D7's realization; it is a shipped test-only hook that no command sets) `K/bin/lib/framework.mjs` `load` appends the test-only action sections named by `OSGK_TEST_FRAMEWORK_APPEND`, which only the checkers set. `testActionSection` makes `test.not-built` from a copy of `idea.intent`'s section. `check-actions` (re-route, route elsewhere not built, the second form) and `check-session` (group 5 real-CLI `osgk test.not-built`, group 23 `--action test.not-built`) now use it; `cleanEnv` passes that one variable. In `check-execute` group 13, `delivery passed` now continues to `change.complete` in the planner session (`run: change.complete · target change alpha`, no `not-built`). Its review entry's route is `delivery passed`, so admission finds it.
- **Command:** `node K/bin/check-complete.mjs --only=9` → `ok 9. change.complete admission and start`. It has one case per refusal, a findings review counted as no delivery passed, a records-only commit after the review admitted, the archived change admitted and refused for an unrelated path, and every start item printed with the snapshot unchanged.
- **All checkers:** `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server`, `check-complete` (9 groups) and `trace.mjs check`: 0 problems. `check-execute`: 0 problems, 58.2 s (load 1.0). A first run took 61 s with the helpers spawned as processes; running them in process brought it back under the 60 s bound, which was not changed.

## 5.2 `change.complete`: the five step modes and the blocked route (Automated Evidence 3)

- **Built:** `K/bin/lib/complete-steps.mjs`, and `osgk change.complete [<name>] --step <id> [--apply]` (`stepCommand` in `K/bin/action.mjs`; the command's entry now awaits `main`). Each step admits through `admitComplete`, refuses `step-order (retry-safe)` naming the step it needs, and ends with the next step's command. Results are re-derived from Git, the records and the practice store; there is no progress file:
  - `ready-to-archive`: the guard table (one row per F `Blocked if` guard: pass, fail or needs judgment), `review-baseline`, `plan.progress`, each delta's requirements beside the accepted scenario set (a dropped scenario is LOST and fails), the link inventory (saved to `links.json`), the gated rehearsal (saved to `practice.json`, with the worktree's tree added as `checkedWorktree`), `integrate-paths` with spec drift since the branch point, and the two follow-up guards.
  - `resolve-before-archive`: reruns the rehearsal without the gate and lists only corrections classed mechanical. With `--apply` it applies only those and reruns the rehearsal.
  - `archive-change`: refuses without a practice result for the current HEAD, default tip and worktree tree; calls `openspec-archive` once; compares the specs with the saved digests; restores on a divergence (`restoreSpecs`). A failed restoration, or a comparison that cannot be set up, is blocked. On rerun after the archive it establishes that the change is archived, does not call the archive again, and compares again.
  - `links-and-integration-check`: refuses unless the archived specs match the saved digests. It refuses `inventory-changed (stop)` when the inventory recomputed from HEAD (still pre-archive) differs from the saved one, and recomputes the inventory, saying so, when `links.json` is missing. It applies only the saved rewrites, per file, and skips a file whose rewrites are already applied. It then runs `--archived` verification, strict spec validation, `git diff --check`, the whole diff, default movement and spec drift, and builds the integrated tree for `integration-check` with the practice result. The check record (checked tree, integrated tree, default, record) is added to `practice.json` as `checked`.
  - `record-completion`: refuses unless the worktree differs from the checked tree only in the ledger. It appends a completion entry (route pending) to the ledger with every fact section filled; success measures, `pending`, corrections and the policy mode are left for the agent. A rerun drafts no second entry. It looks again for follow-ups, and when one is found it prints the blocked route.
  - **The blocked route:** before the archive it is the generic change commit. After the archive (`prepareArchivedBlocked`) it commits only the archive folder, the active folder's removal, the specs in the saved digests, the incoming rewrites' sources and the ledger. Any other dirty path refuses `scope (stop)` and names it. `admitComplete` uses the runtime version check, not `openspec-preflight`, once the active folder is gone from the worktree.
  - **Executor choices (not incidental, recorded):** (1) The mechanical corrections K applies are blank lines at the end of a change file (the rehearsal's `completion-correctable` hint with a source path), and the one default update. That update is a merge (`-X ours`) of the default, made only when every conflict is classed whitespace and none has yet been made after the delivery commit; it is marked `Osgk-Step: resolve-before-archive default-update`. Spec whitespace findings without a source path are listed, not applied. (2) The step modes check admission but not the session label. (3) The `archived` and `not accepted` routes of `change.complete` refuse `not-built (stop)` until group 6 builds them, so that the generic commit cannot take them.
- **Command:** `node K/bin/check-complete.mjs --only=10` → `ok 10. change.complete steps and the blocked route` (35 s). Cases: `archive-change` before `ready-to-archive` (step-order); `ready-to-archive` twice (the table, "no guard failed", the store written, nothing else changed); `resolve-before-archive` twice ("nothing to resolve"); the links step and `record-completion` before their predecessors (step-order); `archive-change`, then its rerun (no second call, the comparison passed, nothing changed); the links step (the incoming rewrite applied, verified, `pass`), then its rerun (skipped, nothing changed); `inventory-changed`; a missing `links.json` recomputed from HEAD; `record-completion`, then its rerun (no second entry); the blocked route after the archive refused `scope (stop)` for `z.txt` with HEAD unchanged, then committed with exactly the action's own effects and the trailers; admission and `archive-change` after that commit (archived); a listed (nothing written) and then applied EOF correction; and the blocked route before the archive (the change folder only, then `not-built` for `review.dispose`).
- **Checkers:** `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server`, `trace.mjs check`: 0 problems. `check-complete --only=9,10`: 0 problems. `check-execute`: 0 problems, but over its 60-second bound: 63.3 s, 63.6 s and 61.8 s (load average 3 to 4.5). In paired runs under the same load, the commit before this task (`ae45343ee`, in a temporary detached worktree) took 73.4 s and 72.9 s. The overrun is the host's, not this task's. Following the planner's direction, the bound was not changed, and this was returned to the planner (see below).

## Escalation after 5.2: `check-execute` over its 60-second bound

- **Blocker:** the planner's direction to Execute #2 (item 2) was: "If check-execute still goes over 60 s, stop and return that to the planner rather than raising the limit." After 5.2, `check-execute` passes every case and still fails its time bound: 63.3 s, 63.6 s and 61.8 s.
- **What the runs established:** each was a paired run under the same load (average 3 to 4.5), with the commit before 5.2 (`ae45343ee`) run in a temporary detached worktree. That commit took 73.4 s and 72.9 s; this delivery took 63.6 s and 61.8 s. 5.2 adds no `check-execute` case, and its code runs only under `--step` and in `change.complete`'s route. Earlier measurements agree: 4.3 took 58.1 s at load 1 to 4, and the plan-review base took 85.3 s at load 6 to 9. The overrun comes from load on the host, not from this change.
- **Options:** (a) continue with the bound unchanged, record each `check-execute` time together with a paired base run as host contention, and judge a regression against the base, not against 60 s; (b) raise or scale the bound, which is outside Execute's authority; (c) hold the delivery until the host is quiet.
- **Recommendation:** (a). It keeps the bound and tests what the bound protects against, which is a regression from this change.
- **State:** 5.2 is committed at the checkpoint after this entry. The remaining tasks are 5.3, 5.4 and groups 6 to 14. None of them is blocked except by this decision.
- **Planner disposition (Plan Review Stage 2, escalation, at `e771f7724`):** option (a) is accepted. There is no plan correction and no Change Update. The plan is unchanged at `0919d7da3`.
  - The 60-second stop came from the planner's direction to Execute #2, not from the plan. That direction is replaced by this entry.
  - The plan already covers the cause. `speed-up-framework-test-scripts` is integrated into `main` (`a1818d280`). So tasks.md step 0 and D11 apply now: merge `main` before 5.3 (never rebase), then run the checkers through its runner `bin/check-all.mjs`. That runner starts `check-execute` only after the other checkers have finished. A trial merge has no conflicts.
  - After the merge, `check-execute`'s time is judged against a paired base run of the merged tree before the group under the same load, not against 60 s. A group that is slower than its paired base by more than the spread of the base runs is a regression and returns here. A run over 60 s that is not slower than its base is recorded as host contention.

## 5.3 `change.complete`: the shrink of F's step texts

- **Merge first:** `main` (`a1818d280`, `speed-up-framework-test-scripts`) was merged, not rebased, at `6d6459779`. `node K/bin/check-all.mjs` passed before the merge commit: every checker ok, total 262.5 s on 4 cores; `check-execute` 41.5 s.
- **Criterion (D1):** a sentence leaves only when it is a list of what to read, a mechanical sequence or a fact the completion entry takes from output, and its trace row names the replacing output. The steps were read in order. `owner-acceptance` keeps "What to read", because the start does not print the open items addressed here. `resolve-before-archive` and `links-and-integration-check` hold judgment, authority and stop sentences only. `record-completion` 1–16 is task 6.2's.
- **Removed, each with its replacing output:**
  - `ready-to-archive`, "**The links:** inventory every inline and reference-style Markdown link and image destination in the change's folder, classing each …" → `link-inventory`'s inventory with its five classes, run and saved (`links.json`) by `--step ready-to-archive`, which prints the ambiguous links.
  - `ready-to-archive`, "**Link resolution and rewrites:** for each repository-local relative path record the source, the literal destination, the resolved target, … never guess." → `link-inventory`'s computed rewrites (byte-span splices that keep the literal form), saved by the step and applied only by `links-and-integration-check`; an unresolved or ambiguous target is printed and stays a `Blocked if`.
  - `ready-to-archive`, "**Incoming links:** Inspect the incoming links and executable dependencies on the active change path, …" → `link-inventory`'s incoming links and executable dependencies, printed by the step as "Incoming dependencies".
  - `archive-change`, "Immediately after the archive succeeds, before any correction, link rewrite or record, compare the real specs with the practice archive's saved result." → `--step archive-change`'s line "comparison with the saved practice result: <status>", made at once after `openspec-archive`.
  - `archive-change`, "On a divergence, restore as `recovery.spec-restoration` requires." → the same step's `restoreSpecs` and its line "spec restoration: <status>".
- **Added (traced as new text):** one "What is observed" line on `ready-to-archive` naming `--step ready-to-archive` and what it prints for judgment, and one on `archive-change` naming `--step archive-change`. Every `Blocked if`, Ask, stop and guard stays.
- **Trace:** `K/trace/table/actions.md`, `## change.complete`: `ready-to-archive` 1, 3 kept and 2 shortened (the mark closed, moved to the command); `archive-change` 3–4 `code`; the two new-text rows.
- **Proof:** `node K/bin/trace.mjs check` → 0 problems. `check-framework` → ok. `node K/bin/trace.mjs owner` lists no `ready-to-archive` mark; C6 still lists `record-completion` 1–16 (group 6) and `review.dispose`'s two (group 8).

## 5.4 Checkers, group 5

- **All checkers:** `node K/bin/check-all.mjs` after 5.3: every checker ok, no failures, total 267.0 s on 4 cores (actions 232.2 s, complete 135.9 s, execute 34.7 s, framework 4.9 s, interface 126.0 s, records 166.0 s, server 1.6 s, session 203.8 s, trace 1.5 s).
- **`check-execute` against its paired base (planner disposition, item 3):** the base is the tree before group 5, `818a84f93` merged with `main` (`155812c8d`, in a temporary detached worktree, since removed). Six alternating pairs, `node <tree>/K/bin/check-execute.mjs`, load average 2.5 to 4.0:
  - base: 32.8, 31.4, 32.1, 31.3, 32.8, 31.7 s (mean 32.0 s, spread 1.5 s);
  - group 5: 33.7, 33.6, 33.6, 33.6, 33.2, 34.1 s (mean 33.6 s, spread 0.9 s).
  - Group 5 is 1.6 s slower on the mean, which is more than the base's 1.5 s spread. By the disposition's rule this returns to the planner (below).
  - Per case group (`check-all.mjs execute`, one run each): every group is within 0.2 s except group 13, the routes: 14.2 s on the base, 16.0 s on group 5. That is 5.1's planned D7 replacement: `delivery passed` now continues to `change.complete` in the planner session and runs its start, where the base stopped at `not-built`.

## Escalation after 5.4: `check-execute` slower than its paired base

- **Blocker:** the disposition's rule (item 3) returns a group to the planner when it is slower than its paired base by more than the spread of the base runs. Group 5 is 1.6 s slower on the mean (33.6 s against 32.0 s); the base spread is 1.5 s.
- **Cause:** case group 13 only, +1.8 s, from the planned D7 case replacement in 5.1 (`delivery passed` now runs `change.complete`'s start). No other case group changed. No time bound fails: the runs are about 34 s.
- **Options:** (a) accept the difference as the cost of the planned case and take group 5's runs as the new base for group 6; (b) have Execute make the start cheaper in that case (for example, a lighter fixture for group 13), within 5.1's scope; (c) another direction.
- **Recommendation:** (a). The slowdown is the planned replacement doing its work, and it is small.
- **State:** group 5 is committed at the checkpoint after this entry. Groups 6 to 14 remain.
- **Planner disposition (Plan Review Stage 2, escalation, at `82e8648b3`):** option (a) is accepted. There is no plan correction and no Change Update, and the plan is unchanged at `0919d7da3`.
  - The +1.8 s in case group 13 is the cost of the planned D7 replacement from 5.1. Group 5's runs become group 6's base.
  - Item 3 of the earlier disposition is narrowed, because it stopped on a cost the plan itself requires. From group 6, record each paired difference with the case groups that moved and the cause. Return to the planner only for one of two reasons:
    - a slowdown beyond the base spread that no case added or replaced by that group's tasks explains;
    - `check-execute` over 60 s within a `check-all.mjs` run.

## 6.1 `integrate`: the guards and the local-only path

- **Built:** `K/bin/integrate.mjs` and `K/bin/lib/integrate.mjs` (`osgk integrate <name> --completion <commit>`, exit 0, 1 or 2). The guards run before any effect: usage, `source-moved`, `publishing-not-built`, `already-integrated`, `no-check-record`, `follow-up-open`, `default-moved`, `conflict`, `scope` and `primary-dirty`. The local path builds the merge with `merge-tree --write-tree` and `commit-tree` (parents: the default, then the completion). It moves the default with `merge --ff-only` in the one clean checkout that holds it, or with `update-ref` and the old value when no checkout holds it. `branch-cleanup` is a stub that reports "not run" until group 7.
- **F and the checker:** F's "Not built yet" paragraph for `integrate` is removed, and a built-by sentence is added. `check-framework`'s not-built fixture is now `kit-update`.
- **Proof:** `check-complete` group 11 passes. It covers failing-first case 3 and the carried `integrate` cases: exact-input refusals, a moved source, a failed check record and a pending route, a scope difference and a moved default (nothing merged), a dirty primary, a clean fast-forward that leaves other checkouts unchanged, the cleanup stub, the paths, an idempotent repeat, `update-ref` with a detached primary, and the CLI exit codes.

## 6.2 The `archived` and `not accepted` routes

- **Built:** `K/bin/lib/complete-route.mjs`, called from `action.mjs`.
  - `archived` runs under the target lock `<target>#complete`. It refuses, in order, `follow-up-open`, `target-busy`, `primary-dirty` (local-only, before any commit), `scope` and `no-check-record`.
  - It then makes the one completion commit (`Osgk-From: change.complete`, `Osgk-Route: archived`). It commits the follow-up answers and the idea-ledger drafts of this session onto `ideas` through `route.mjs` `prepare` and `commit`, and a `follow-up-moved` stop keeps the completion commit. Then it runs `integrate` and prints the report.
  - A re-run at the completion commit makes no second commit. It resumes the `ideas` step, then either integrates or refuses `default-moved (stop)` and names `--step links-and-integration-check`, then `--step record-completion`. Those steps lead to a successor completion commit.
  - `not accepted` refuses `no-open-line` unless the drafted review entry has a line whose Result is open and names each open follow-up for the change.
- **Fixes needed by the proof (within D1):**
  - `ideas` drafts in the worktree (`ideas/`, `follow-ups/*.md`) are excluded from the checked tree, from the archived-route and post-archive blocked commits, and from their scope checks (`git-store.mjs` `draftPaths`).
  - The lineage reads the origin entry from the archived folder after the archive (`action-admission.mjs`).
  - `osgk record write` under a `change.complete` label writes an idea-ledger entry for the change's origin idea, so the agent can draft the realized disposition.
- **Trace:** `record-completion` 12–16 leave the card for one sentence naming the route's `follow-up-open (stop)`. The row is `code`, and the mark `record-completion` 1–16 (C6) is closed, moved to the command. `trace.mjs check`: 0 problems.
- **Proof:** `check-complete` group 12 passes (about 45 s) and covers:
  - `no-open-line` and its success, which hands to `review.dispose`;
  - `step-order`, `no-check-record`, `scope`, `primary-dirty`, `follow-up-open` and `target-busy`, each with HEAD unchanged;
  - `follow-up-moved` keeping the completion commit, and its re-run;
  - the follow-up answer on `ideas` after the re-run, with a local-only integration;
  - a re-run on an unchanged default (`already-integrated`, no second commit);
  - a moved default: integration stops, the re-run refuses `default-moved` naming the steps, and the successor completion commit integrates;
  - a realized disposition drafted by the session, committed onto `ideas` with `route: archived`.
- **Limitation:** the refusal cases check HEAD. They do not separately snapshot the index, every ref and the session log.

## 6.3 Checkers, group 6

- **All checkers:** `node K/bin/check-all.mjs` passed: every checker ok, no failures, total 339.7 s on 4 cores. The host load average was 7 to 13 because another session's ETL job was running. `check-execute` took 42.1 s inside `check-all.mjs`, under 60 s.
- **`check-execute` against its paired base (group 5, `cf84e8b83`, temporary detached worktree, since removed):**
  - Pairs, base / group 6: 34.4 / 33.4, 36.4 / 38.1, 34.3 / 34.3, 38.5 / 44.7, 38.0 / 37.8, 37.5 / 86.8 (FAIL >60 s, standalone), 34.0 / 34.7, 33.3 / 33.7, 41.6 / 36.2 s.
  - The 86.8 s run and the 44.7 s run fell in the window with load average 13. The 86.8 s run passed its 14 case groups but failed the 60-second bound. It was a standalone run, not inside `check-all.mjs`. A full `check-all.mjs` run, made just before these pairs under load 7 to 13, kept `check-execute` at 42.1 s.
  - On the quieter pairs (load 3 to 6), the differences are −1.0, +1.7, 0.0, −0.2, +0.7, +0.4 and −5.4 s. The mean difference is within the base spread.
- **Case groups that moved, and the cause:** none attributable. Group 6 adds and replaces no `check-execute` case: its cases are in `check-complete` groups 11 and 12. The shared changes (`draftPaths`, the archived lineage, `record write`) run only when a worktree holds `ideas` files, after an archive, or under a `change.complete` label.
- **Return to the planner:** not required. No slowdown beyond the base spread remains unexplained by load, and `check-execute` stayed under 60 s inside `check-all.mjs`.

## 7.1 `branch-cleanup`

- **Built:** `K/bin/branch-cleanup.mjs` and `K/bin/lib/branch-cleanup.mjs` (`osgk branch-cleanup [--local-only] [--release "<owner's words>"] [--eligible-prefix <p/>]... [--dry-run] [--json]`, exit 0, 1 or 2).
  - **Ported from v1:** the eligible branch families and `--eligible-prefix`, where `archive/` is refused. Also ported: the exact tips, locked, missing, prunable, nested and foreign worktrees, unresolved Git operations, dirty or ignored files, the startup checkout, and the recheck at the removal boundary.
  - **The releases:** there are two. One is the operation's own (`{branch: change/<name>}`, passed by `integrate`). The other is the owner's words, which must name the branch as a whole word. There is no JSON release file. A merged branch that no release names is only listed.
  - **The session guard,** built on K's session interface (`session find`, `session close`, session places):
    - the change's finished sessions in the worktree are closed;
    - a session still in a turn keeps the worktree;
    - so does another target's session, or the planner;
    - the completing session's own place, and the startup checkout, are kept with "kept: this session runs in it; close it, then answer `remove worktree <path>`".
  - An uncommitted `follow-ups/` or `ideas/` draft keeps the worktree and is reported by its path.
  - Every git call runs with `-C <primary checkout>`.
  - The published mode stops with `publishing-not-built` until task 10.1. `--dry-run` is the read-only inventory.
- **F:** the "Not built yet" paragraph is removed, and a built-by sentence is added to the Kit source. `osgk.mjs` and `install-manifest.txt` list the command.
- **Proof:** `check-complete` group 13 passes. It covers:
  - the operation's release, with a remote that local-only never queries;
  - a session in a turn, another target's session, and the completing session found in the worktree;
  - the completing session's place, with D5's line;
  - an ignored follow-up draft;
  - a dirty worktree;
  - an unmerged branch, which is listed and never removed;
  - a ref moved at the removal boundary, which is kept;
  - the owner's release naming one branch exactly, while another merged branch is only listed;
  - a family adds eligibility only, and `archive/` is refused;
  - the inventory and the published-mode stop, which change nothing;
  - the command run from inside the released worktree, which keeps it (the startup checkout).
- **Not built here:** the withdrawn-change (`archive/change/<name>`) exception, as the proposal allows.

## 7.2 The session part of cleanup, and `branch-cleanup` in `integrate`

- **Wiring:** `integrate`'s default cleanup is now `operationCleanup`. It runs `branch-cleanup` local-only after a verified integration and after an `already-integrated` repeat, with the operation's release for `change/<name>`. The completing session's reference and place are protected. A failed cleanup is reported and never fails the integration.
- **`integrate` fix:** a repeat after the cleanup has removed `change/<name>` used to stop with `source-moved`. It now reports `already-integrated` when the completion is in the default. When the completion is not in the default, it still stops with `source-moved`.
- **Report:** the archived route's report lists:
  - the sessions closed;
  - the planner session, with the recommendation to close it once cleanup has reported and the command for an answer naming it;
  - every item cleanup kept, with its reason;
  - the cleanup list.
- **Proof:**
  - `check-complete` group 12: the route's report keeps the change's worktree as the completing session's place, with D5's line, and prints the session lines and the cleanup list.
  - `check-complete` group 11: the command's repeat removes `change/in-ok` and its worktree on the operation's release, and a further repeat is still `already-integrated`.
  - Group 13 covers closing a finished session and keeping a worktree that holds an open session or a draft.
- **Limitation:** the planner line in the route's report is shown only as "none found open". The case with an open planner is covered by group 13's guard (a planner in the worktree keeps it) and by group 14's listing. It is not covered through the route's own report.

## 7.3 `osgk cleanup list`

- **Built:** `K/bin/cleanup.mjs` and `K/bin/lib/cleanup-list.mjs`. The command is read-only. It composes:
  - the `branch-cleanup` inventory: merged branches, unmerged branches with no removal recommended, and worktrees whose branch is gone;
  - the open sessions of closed targets, with the planner;
  - the orphaned follow-ups;
  - the proposed ideas whose origin closed.
  Each item gives what it is, why, one recommendation and the command that applies a yes. `change.complete`'s start (`cleanupLine`) and the archived route's report print it.
- **Session reading:** labels are not in Paseo's listing. The command lists the open sessions once, then searches by label only for the targets that can be closed leftovers: the `--for` change, a merged change branch, or a closed change named by an open session's folder.
  - **Limitation:** an open session of an archived change whose folder does not carry the change's name is not listed.
  - On this repository the command takes about 47 s, mostly in the existing change and follow-up loaders.
- **F:** the "On request" paragraph is added to `sessions.cleanup` exactly as D5 quotes it, after "A later answer". It is traced under "New text" in `trace/table/rules.md`, with the owner's confirmation in D5 as its source. A new helper entry `cleanup` is added. `trace.mjs check`: 0 problems.
- **Proof:** `check-complete` group 14 passes. It shows:
  - each of the four kinds with a recommendation and the applying command: a merged branch, a worktree whose branch is gone, the planner of a merged change and a session of an archived change, an orphaned follow-up, and a proposed idea from an archived change;
  - a session of an active change is not listed;
  - `--for` marks the change's own branch as removed by the operation's cleanup;
  - the command's `--json` output;
  - no ref or file changed. Sessions are only read, through the injected lister.
  - The case changed `check-complete`'s group 9 start expectation from "not yet built" to the list.

## 7.4 Checkers, group 7

- **All checkers:** `node K/bin/check-all.mjs` passed: every checker ok, no failures, total 261.0 s on 4 cores, load about 2.6 to 4.9. `check-execute` took 34.3 s inside `check-all.mjs`, under 60 s. The first run failed `check-complete` group 11: the real cleanup removed the branch before the command's repeat. That was fixed in `integrate` (7.2).
- **`check-execute` against its paired base (group 6, `871ccd348`, temporary detached worktree, since removed):**
  - Standalone pairs, base / group 7: 32.6 / 38.0, 32.6 / 34.8, 34.5 / 43.9, 34.1 / 35.5, 34.0 / 39.0, 37.3 / 38.0 s. The base spread is 4.7 s (32.6 to 37.3). The mean difference is +4.0 s, within that spread. The pairs at the lowest load (3.2) differ by +1.4 s.
  - `check-all.mjs execute` pairs, with per-group times: 46.6 / 56.0 (load 5 to 8), 43.2 / 35.7, 33.9 / 35.8 s.
- **Case groups that moved, and the cause:**
  - No group is slower in every pair. Per-group mean differences are at most +0.9 s (group 9), +0.8 s (group 12) and +0.7 s (group 6), and −1.2 s for group 13. Each comes from the one high-load pair.
  - Group 7 adds and replaces no `check-execute` case: its cases are `check-complete` groups 13 and 14. The only shared change is that `integrate.mjs` imports `branch-cleanup.mjs`. `check-execute` does not run it.
- **Return to the planner:** not required. No slowdown beyond the base spread is left unexplained by load, and `check-execute` stayed under 60 s inside `check-all.mjs`.

## 8.1 `review.dispose`'s admission and start

- **Built:** `K/bin/lib/dispose.mjs` (new), wired into `K/bin/action.mjs`. `review.dispose` is in `ACTIONS` (not in `CHANGE_ACTIONS`). It takes a change name, or `--idea <slug>`.
  - **Admission:** `no-open-lines (stop)` when no review entry has an open line that no disposition names, no blocker is undisposed and no follow-up for the target is open.
  - **Start:** the fact `ledger.open-items` is filled by `disposeBlock`. It holds the open lines with their source kept apart (review findings, owner feedback, blockers, follow-ups) and the records they concern. It also holds the earlier review and disposition entries, `ledger-query rounds` and, for a change, `ledger-query execution-approval`. `ledger.open-items` is added to `OBSERVED`. `check-framework`'s invariant-10 planted fact moved to `ledger.latest-action`, which is still unobserved.
  - The ledgers are read against the qualified default (`qualifiedDefault`), so a missing `origin/HEAD` is no refusal.
- **Template:** `## Owner direction` was added to `K/templates/change-ledger/review-disposition.md`. `check-records`: 0 problems.
- **Trace:** `read-open-items 1–2` is now `code` (the mark `review.dispose` (C6) is closed). The mark `ledger-query` (C6) on `correction-reach 1–14` is closed. Both rows cite design D6. `trace.mjs check`: 0 problems.
- **Replaced D7 cases (handoff assertions):**
  - `check-actions` group 5 (blocked; owner feedback by findings) and group 27 (three handoffs): each route now continues to `review.dispose`'s card here, with no `not-built`.
  - `check-execute` group 13: blocked here and findings or blocked from `review.delivery` hand to `review.dispose`. Blocked apart returns to the planner, where `review.dispose` continues.
  - `check-complete` group 10: blocked before the archive hands to `review.dispose`. The fixture has no approval commit, so `review.dispose`'s admission refuses after the route commit, and the case asserts that.

## 8.2 The seven routes

- **Built** (`disposeRoute` in `action.mjs`; the idea path is in `route`):
  - The checks before any commit:
    - `no-disposition`;
    - `reach-mismatch`;
    - `round-mismatch (form)`;
    - `round-limit (owner-action)`, at round 3 or when the same finding returns.
  - A "new count:" line quoting owner direction opens a count at 1. `--continue "<words>"` continues the same count; the words are recorded in the Round section.
  - `rework` takes `--where here|apart` and refuses `no-execution-approval (stop)` unless the latest plan review reads `execution-approved: yes`.
  - `resume` goes to the action of the entry the disposition's `of` names.
  - The five routes to the plan or earlier run `execution-stop` first. This session's own unit is recorded in the entry's `## Execution stop` section, and nothing of it is discarded.
  - An idea action starts on the origin idea, in the primary checkout. The label moves to `idea <origin>`. Fix: an idea start given a `target` now takes its slug from it.
- **D8:** `tasks done` refuses `rework-lines-open` until each accepted line of a `rework` disposition later than the last `review.delivery` review has a later evidence entry. That entry's `source` must name the disposition entry and the line, and its task must not be `none`. `change.execute`'s start already pastes the lines as open items (`openItemsChange`). D8's sentence was added to `correction-reach` as the item "A delivery wording fix" and traced under "New text".
- **Proof** (`check-execute` groups 15–17, all ok):
  - Group 15:
    - the start's open lines and records;
    - each refusal, with nothing committed;
    - `rework` with its missing `--where`, then `--where here`: one commit with its trailers, and `change.execute` with the routed line;
    - `no-execution-approval`;
    - `correct plan` with execution-stop and the own unit recorded, its edit kept;
    - `revise objective` with the label moved to `idea one` and `idea.intent`;
    - `resume` to `review.delivery`.
  - Group 17: the round cases (the third unattended round, `--continue`, a new count after owner feedback, a returning finding).
  - Group 16: the no-model chain from `rework --where here` through `tasks done` (`rework-lines-open` first), `review.delivery` and `delivery passed` to `change.complete`'s start, in one session.
  - `trace.mjs owner`: no C6 mark listed.
- **Deviation:** the groups are in `check-execute`, not `check-complete` as design "Automated tests" names for Automated Evidence 1–8. Only `check-execute` has the delivered-change fixtures (an approval commit and a passed plan).

## 8.3 Checkers, group 8

- **`check-all.mjs`:**
  - `check-execute` FAILED "the run took more than 60 seconds": 64.4 s inside `check-all.mjs`, and 67.4 s standalone, against about 35 to 38 s at group 7.
  - Every other checker passed: actions, complete, framework, interface, records, server, session and trace. The total was 288.8 s.
- **Cause, explained:** the new groups 15–17 take about 23 to 26 s run alone (`node K/bin/check-execute.mjs 15 16 17`). No existing group slowed.
- **Return to the planner:** required. `check-execute` is over 60 s inside `check-all.mjs`. Task 8.3 is not ticked.

## Planner disposition: timing return at group 8 (at `ed7dfaa22`)

- **Accepted as recommended.** This is a conformance correction within the plan, not a plan change. There is no Change Update, and the plan is unchanged at `0919d7da3`.
- D11 already places Automated Evidence 1–8 in `check-complete`. Putting groups 15–17 in `check-execute` departed from the plan, and the departure is what pushed `check-execute` to 64.4 s inside `check-all.mjs`.
- Move the `review.dispose` groups 15–17 to `check-complete`. Share the delivered-change fixture builder: import it from a library module, not from `check-execute`, which runs on import. Keep `check-execute`'s 60 s limit unchanged.
- In 8.3, record `check-execute`'s time inside `check-all.mjs` (it is expected to be back near group 7's 35–38 s), the paired difference and the case groups that moved. Then continue with groups 9–14 under the same rules.

## 8.3 Checkers, group 8, after the planner's disposition

- **Groups moved:** `review.dispose` groups 15–17 moved from `check-execute` to `check-complete`, keeping their numbers, as D11 places Automated Evidence 1–8. The 8.2 deviation is resolved.
- **Shared fixture builder:** `K/bin/check-lib/delivered-fixture.mjs` (new) holds `deliveredFixtures(TMP)`: the fake OpenSpec CLI, `scratchExecution`, the stand-in sessions, and the card readers. Importing it runs nothing. Both checkers import it, and neither imports the other.
  - It is not in `K/bin/lib`, because `check-interface` and `check-session` group 9 forbid harness names in every `bin/lib` module (D13). The stand-in sessions set the harness's variables. The first placement in `bin/lib` failed both checks, which is how this was found.
  - Its scratch folders are named `delivered-fx-*` and `delivered-sessions-*`, so they do not collide with `check-complete`'s own `fx-*` and `sessions-*`. A first run collided (`re-init` warnings, then `card-not-read` in group 16).
- **`check-all.mjs`:** all nine checkers passed, total 326.0 s on 4 cores.
  - `check-execute`: 14 groups, 0 problems, **35.3 s** inside `check-all.mjs`. That is a paired difference of −29.1 s against 64.4 s at `ed7dfaa22`, and it is back inside group 7's 35–38 s. Its 60 s limit is unchanged.
  - `check-complete`: 17 groups, 0 problems, 290.7 s. Groups 15–17 took 19.8 s, 13.2 s and 0.4–10 s in the earlier runs. `check-complete` has no time limit.

## 9.1 The `(C6)` stops removed

- **Built:** the three `(C6)` suffixes in `K/bin/action.mjs` are gone. These are the route's `not-built` stop, the executor's `not-built` return and `settleDestination`'s stop. The generic `not-built (stop)` stays for actions F declares but K does not build. Every not-built assertion uses the test-only action id `test.not-built` from 5.1. Two stale checker comments were corrected: `check-actions` group 27 and `check-execute` group 13.
- **Automated Evidence 7:** `check-actions` groups 5, 16 and 27 are ok: findings and blocked continue to `review.dispose` here. `check-execute` group 13 is ok: blocked apart returns to the planner, and `delivery passed`, findings and blocked from `review.delivery` hand on. Neither shows `not-built` output.
- **`grep -rn "(C6)" K/bin`:** empty.

## 9.2 Return 1: executor restarts under one `plan passed`

- **Built** (`K/bin/session.mjs`, `K/bin/lib/session-ops.mjs`, `K/bin/lib/execute.mjs`):
  - An executor start for `change.execute` is no longer checked by `overlap`. It is checked by the restart rule:
    - `executor-in-turn (retry-safe)` while another executor of the change is running;
    - `restart-reason-needed (retry-safe)` when an earlier executor was started under the same `--covered-by` and `--restart-reason` is missing.
  - An admitted start first closes each open idle or stopped executor of the change, with the reason "replaced by a restart: <reason>". The output prints `closed earlier executor: …`.
  - The stored state keeps `coveredBy` and `restartReason`, and `session read` returns them.
  - `change.execute`'s run block prints each executor's restart reason, then a line `executor restarts under a plan passed:` listing each restart, or `none`.
  - The usage line names `--restart-reason`.
- **F:** one sentence was added to `sessions.launches` ("No second session for the same work") and one to `review.planning`'s `execute-now-or-hold` ("Where execution runs"). Each is traced under "New text" in `K/trace/table/rules.md` and `actions.md`. `trace.mjs check`: 0 problems. `check-framework`: no FAIL.
- **Automated Evidence 8, first item:**
  - `check-session` group 27 is ok. It shows the first start recorded with `coveredBy`, and a second start without a reason refused `restart-reason-needed` with nothing started. With the earlier executor running, the start is refused `executor-in-turn`. Idle again, the start closes it (archived) with the reason, and records the reason.
  - `check-execute` group 6 is ok: it shows the run block's restart lines and the `none` line.
  - The refusal after a new plan commit is C5's `no-plan-passed` and `plan-moved` (`check-execute` group 5, unchanged).

## 9.3 Return 2: an executor's return with no work id

- **Automated Evidence 8, second item:** `check-session` group 28 is ok. It uses a fake harness with an idle planner and a running executor of change alpha, with the executor as the caller.
  - `session return --work w-1` is refused as an unknown option, and nothing is delivered. The usage names no work-id option.
  - `session return --target "change alpha"` is delivered to the planner, found by the target alone.
  - The blocked route's return, with the arguments `change.execute`'s route builds apart (`--action review.dispose --covered-by "route blocked of change.execute for change alpha" --direction route <tip>`), is delivered to the planner. The packet names `review.dispose` and carries no work id.
- **No code change:** K already had no work-id option. The v1 workaround stays a known limitation of today's kit, as D9 says. Live (e) shows the return.

## 9.4 Return 3: the Owner direction at `change.write`'s start

- **Built:** `ownerDirectionBlock` (`K/bin/lib/dispose.mjs`) is printed in `change.write`'s run block (`K/bin/action.mjs`). It reads the latest `review disposition` entry of the change ledger in the worktree and prints its `## Owner direction` section with the entry's number and route. Unless the section is `none`, it adds the line telling the writer to carry the direction, in the owner's words and citing the entry, into `design.md`'s `## Execution direction` (`write-plan`). With no disposition entry it says so.
- **F:** `write-plan`'s "The execution direction" gains one sentence. `review.planning`'s `plan-faithful` (j) now names "the Owner direction sections of the disposition entries" among the sources. Both are traced in `K/trace/table/actions.md`: a new "New text" row for `change.write`, and the (j) row's quote and source updated. `trace.mjs check`: 0 problems. `check-framework`: no FAIL.
- **Automated Evidence 8, third item:** `check-complete` group 18 is ok. After `correct plan` with an Owner direction, `change.write`'s card prints the direction with entry 7 and the carry line. With `none`, it prints `none` and no carry line. Live (e) shows that the direction lands in the revised plan.

## 9.5 Return 4: the research plan's Execution direction

- **Built:**
  - `K/templates/research/plan.md` gains `## Execution direction` before `## Questions`. `record.mjs write` now makes that empty section in a new plan entry.
  - `planUnits` (`K/bin/lib/research-units.mjs`) reads the plan entry's section. `packetOf` appends it to every unit's packet, under "Execution direction (the research plan's, for every unit):". An empty section reads `none`. A plan written without the section says it has none.
  - `research.execute`'s card, here or in a worker apart, prints the packet and so carries the direction.
- **F:** `idea.research`'s `plan-questions` gains the item "The execution direction": write it as `change.write` writes a design's. The item is traced under "New text" in `K/trace/table/actions.md`. `trace.mjs check`: 0 problems.
- **Automated Evidence 8, fourth item:** `check-actions` group 17 is ok. A two-unit plan with a direction gives both packets the direction in full, and `research.execute`'s card for u2 prints it. An empty section gives `none`. A plan with no section says so. The live proof is R2b's.

## 9.6 Group 9 checkers

- `check-interface` group 2 was updated for the executor restart rule (9.2). Its overlap, second-unit and `--replaces` cases now use worker starts with plan tasks as units. A new case shows that a second executor start closes the idle earlier executor. The failed place check now uses a worker start, because the executor started just before it is in a turn.
- `check-all`: all 9 checkers ok, 363.6 s in total; `check-execute` 40.6 s (under 60 s).

## 10.1 The policy, checkpoint-publish and integrate's publishing path

- **Built:**
  - `K/bin/lib/github-repository-policy.mjs` and `K/bin/github-repository-policy.mjs` are ported almost verbatim from v1. The port is synchronous because the `gh` reader uses `spawnSync`. `OSGK_GH` names the `gh` executable.
  - `K/bin/lib/publish.mjs` holds:
    - `publicationPolicy`, `remoteTip` (read through `ls-remote`), `repositoryOf` and `githubPolicy`;
    - v1's `guardedPush`: a command-local pre-push hook binds git's advertised old OID;
    - `checkpointPublish`: publishing only, through `publishBranch`, then a read-back.
  - `K/bin/checkpoint-publish.mjs` refuses `--receive` as deferred.
  - `integrate` (`K/bin/lib/integrate.mjs`), in publishing mode:
    - reads the default from the remote and fetches it;
    - requires `direct-eligible` before any effect;
    - runs the same guards;
    - then `publishMerge` builds the merge outside every checkout, re-reads the policy, rechecks the remote tip, pushes with the guard, reads the ref back, fetches and verifies;
    - the local default follows under the holder rule, or the result says why it did not.
  - Both commands are in `COMMANDS` and `install-manifest.txt`.
- **F:** the two "Not built yet" paragraphs (`checkpoint-publish`, `github-repository-policy`) are removed. Each Kit source gains its built-by sentence. `integrate`'s sentence now says how the publishing route is proven. `check-records` now requires `checkpoint-publish`'s built-by sentence and no "Not built yet" paragraph (D7). `check-framework`: no FAIL. `trace.mjs check`: 0 problems.
- **Proof:** `check-complete` group 19 is ok:
  - the policy's four routes through the stubbed `gh`;
  - published, with parents remote default then completion, the remote read back and the local default followed;
  - a `pull-request` policy stops with nothing merged or pushed;
  - a push that reports failure but whose read-back shows the merge is `verified`;
  - a push the remote rejects is `not-published`, with the remote unchanged;
  - the old-tip guard refuses a push from a wrong old tip;
  - `checkpoint-publish`: `published` with the read-back (library and command), `not-published: no remote`, and a `manual` policy that pushes nothing.
  - Group 11's former `publishing-not-built` case now expects `error (stop)` for an unreachable remote, with nothing merged.
- **Gap for the planner:** in the publishing path, `integrate` runs the cleanup local-only. The remote `change/<name>` branch is not deleted. `branch-cleanup`'s published mode (the remote copy) still refuses, and its message no longer says that 10.1 builds it. Task 10.1 does not name that mode, but `branch-cleanup`'s Kit source says that "the remote copy and the published local default come with the publishing route". This is reported for Change Review rather than built.

## 10.2 The withdrawn-change branch of `branch-cleanup`

- **Built in C6, not returned:** `cleanupBranches` (`K/bin/lib/branch-cleanup.mjs`) handles one case: an unmerged `change/<name>` on the owner's release, whose change exists at its archive location on the default (`withdrawnOf`). It runs the worktree guard and creates `archive/change/<name>` at the observed tip, from no prior value. If that branch already exists at the same tip, it is reused. It then verifies the branch and rechecks the removal boundary. Only then does it remove the worktree and delete `change/<name>` with its observed tip, which is a forced delete of an unmerged branch.
- **Kept, with the reason:** the change is not archived on the default; `archive/change/<name>` exists at another tip; the branch could not be created or verified; or the facts changed. Without the owner's release, the branch is listed and never removed. In local-only mode nothing is published. The published mode still refuses, as in 10.1.
- **Proof:** `check-complete` group 13 is ok with four new cases:
  - withdrawn and archived: removed, with the archive branch at the tip and the worktree gone;
  - not archived: kept;
  - no release: kept, with no archive branch;
  - an archive branch at another tip: kept.

## 10.3 Group 10 checkers

- `check-all`: all 9 checkers ok, 361.5 s in total; `check-execute` 40.4 s.

## 11.1 The text and the trace

- **Helper entries:** every one of the ten C6 helpers (`branch-cleanup`, `checkpoint-publish`, `cleanup`, `github-repository-policy`, `integrate`, `integrate-paths`, `integration-check`, `link-inventory`, `openspec-archive`, `openspec-archive-rehearsal`) has a "Built by change `change-complete-and-review-dispose`" sentence and no "Not built yet" paragraph. `openspec-archive-rehearsal` gained its sentence here. `branch-cleanup`'s sentence now states that the remote copy and the published mode are not built, which is the 10.1 gap.
- **`osgk` entry point (defect found and fixed):** `ACTION_IDS` in `K/bin/osgk.mjs` lacked `review.dispose` and `change.complete`. As a result, `./osgk change.complete …` from a shell gave `not-built (stop)`, and `help` marked `change.complete` "not built". The checkers had not caught this because they call the actions in process. Both actions are now dispatched and described, and `help` marks `change.complete` built. `check-interface`'s help case now expects `change.complete` built. A live start through the wrapper reaches `action.mjs`, where `output-cut` refuses a piped start.
- **`K/README.md`:** the help block was regenerated from `osgk help`. The "not built yet" paragraph was replaced. The `action.mjs` row names both actions. Rows were added for the C6 commands and `check-complete`.
- **`K/trace/table/facts.md`:** `sequence.item-status` and `follow-ups.raised` now say that `change.complete`'s command prints them (built by C6).
- **`K/docs/rule-mechanics.md`:** H14 says that publishing is built and receiving is deferred. H19 says it is built.
- **`sessions.cleanup`:** its "On request" paragraph is present once.
- **Proof:** `check-framework` has no FAIL. `trace.mjs check` reports 0 problems. `trace.mjs owner` lists no C6 mark. `check-records` and `check-interface` report 0 problems. None of the eight helpers that had a "Not built yet" paragraph still has one.

## 11.2 Group 11 checkers

- First `check-all`: 8 of 9 ok, 465.2 s on a loaded host; `check-execute` 45.6 s. `check-actions` group 8 failed because its `osgk help` pattern listed the actions without `review.dispose` and `change.complete`. That was the 11.1 fix. The pattern now includes both. Group 8 was rerun and is ok (0 problems). Only that test pattern changed after the run.

## 12.1 The apparatus, the briefs and the rehearsal

- **Apparatus:** C5's `live-check/apparatus/` was copied to `live-check/apparatus/` and adapted as D12 says: the prefix `C6_`, R `~/.cache/osgk-work/c6-live`, a budget of 30 sessions, the live-check pair (DeepSeek Flash, thinking low), the acceptance and cleanup answers, the no-target session for (f) and the end-state check. Briefs `briefs/run-d.md`, `run-e.md` and `run-f.md` are written. `verify.mjs` scores rows D-1 to D-6, E-1 to E-5 and F-1 to F-3, plus row S (every scan hit has a cause and a disposition).
- **Deviation, the leftover branch:** it is `change/osgk-test-leftover`, not `osgk-test/leftover`. `osgk-test/` is not an eligible prefix, so `branch-cleanup` would never offer the release for it.
- **Deviation, run (e)'s objective:** the slug is `segment-depth-limit` (refuse a path of more than 32 segments). T's `admitRelative` already refuses the objectives considered first, so these were replaced.
- **K defects that the rehearsal found and that were fixed:**
  - **The archived route kept the change's worktree** (D-4). `change.complete` must run in the worktree (`wrong-checkout` otherwise, `K/bin/lib/complete.mjs`), and `branch-cleanup` also protected the checkout the command ran in. As a result, the worktree was always kept as "this session runs in it". Fix: the route now takes the completing session's place from its session file header's `cwd` (`sessionPlace`, `K/bin/lib/complete-route.mjs`) and protects that place only (`startup: false`, through `integrate` and `operationCleanup` to `cleanupBranches`). With no readable session file, it protects the command's checkout, as before. Design D5 safeguard 4 says "the route runs from the primary checkout". The intent of the safeguard is kept: the session's place is protected. The command itself runs in the worktree, as its card says.
  - **The route's report showed `cleanup list: not yet built`**, because the worktree that held the kit files was gone after the cleanup. `cleanupLine` now builds the list in-process (`cleanupList`, `renderCleanupList`).
  - **`osgk cleanup list` without `--for` found no open sessions** (F-1). It read labels only for targets whose folder name matched. T's planners run in the primary checkout. It now reads the label of every open session whose place is the primary checkout or one of its worktrees, plus a labelled search for the `--for` change.
  - **`revise objective` could not continue in `idea.intent`** (E-3). The route's handoff refused `idea-closed`, because the origin idea has a `became` disposition. Fix: `recordsRequire` admits `idea.intent` for an idea whose dispositions are all `became` while that change's branch tip is `review.dispose`'s revise objective commit (`reviseObjectiveAt`, `K/bin/lib/action-admission.mjs`). F gains one sentence in `routing.close-with-a-trace`, "What closing is", with a New text trace row (`trace.mjs check`: 0 problems). D6 requires this behaviour ("the same planner session continues"), but the plan did not name this text.
- **Checker cases added:** `check-actions` group 1 covers a became idea that is reopened, one that is not reopened, a withdrawn idea that is never reopened, and `reviseObjectiveAt` on a plain or missing branch. `check-complete` covers `reviseObjectiveAt` after the revise objective route, `cleanupBranches` run from the worktree with `startup` false (removed) and true (kept), and `sessionPlace`. `check-complete`: 19 groups, 0 problems. `check-actions`: 0 problems.
- **Proof:** `node rehearse.mjs` (dfe, stub harness, no model), 7 min 36 s: `d-r1`, `f-r1` and `e-r1` each pass every row; the budget counts every session once (`{"d-r1":1,"f-r1":1,"e-r1":10}`); 0 problems.

## 12.2 The command scan

- `apparatus/command-scan.mjs` records four hit kinds (error, failed, retry, by-hand) and the refusals. The failed patterns read only the first 6 lines of the output, and the exit-code pattern reads the last 3, so card text gives no false hits. The scan writes `command-scan.json` per run.
- **Proof:** `node command-scan.mjs --self-test` against `~/.cache/osgk-work/c5-live/` reports `self-test: ok`. It finds:
  - the `--unit D.1,D.2` `no-such-task` refusal in **`b-l4`**, session `4ca74236` #10. D12 names `b-l5`, but the C5 records place it in `b-l4`;
  - the `preflight-failed` (`OSGK_OPENSPEC_CLI`) refusal in run (a), session `8912bafa` #18;
  - 23 error results in `b-l6`.
- A synthetic session checks each kind and a clean call.

## 12.3 Readiness

Recorded in `~/.cache/osgk-work/c6-live/readiness/` (`readiness.json`, `cli-recheck.json`), after `node driver.mjs rebuild` (T at fixture `be7189efe`, built from `46aa3f71` with the kit's two install commits):

- T rebuilt; `test-env check` passes, the guard included: **ok** (each check, the guard's included);
- `paseo provider ls` lists `pi` and `pi-reviewer`: **ok**;
- the live-check pair (`openrouter/~deepseek/deepseek-flash-latest`, thinking low) resolves under both: **ok**;
- one trivial prompt to the pair answers: **ok**, session `0d591166-754a-46ca-ba7e-3fb9069f7918`, now closed;
- T has no remote: **ok**;
- `OSGK_OPENSPEC_CLI` answers `1.14.1`: **failed in the driver's check, then confirmed by hand**. The driver ran without the variable set (the same setup fault as C5's attempt `a`). Rerunning the driver's readiness would have started a second model session, so the variable was instead set to the runtime store's 1.14.1 (`~/.local/share/osgk/rt/1.14.1-8cbddcd…/node_modules/.bin/openspec`), and `--version` answered `1.14.1` (`cli-recheck.json`). Each `driver.mjs start` refuses to start without this answer, so no run can start without it;
- the count started from zero: **ok**. The readiness prompt is session 1 of 30;
- the no-model rehearsal of each run passes, and so does the scan's self-test: **ok** (12.1, 12.2).

## 12.4 Group 12 checkers

- `check-all`: all 9 checkers ok, 456.4 s in total; `check-execute` 41.7 s, under 60 s.

## Owner switch of the live-check pair during run (d) (Plan Review, at `fdb3a5146`)

- **Owner direction:** "please switch all the next live sessions to deepseek/deepseek flash 4.1", and then, given the choice between stopping run (d) and letting it finish, "i want to use this now".
- **Stopped:**
  - the executor `0dbe0429`;
  - run (d)'s test session `b18b0854` in T (on `openrouter/~deepseek/deepseek-flash-latest`, at `change.execute` / `execute.worker`, change `refuse-long-windows-names`).
  - Both were interrupted with `paseo stop` and are idle.
  - The run folder `R/d` and T's change branch and worktree stay as they were, as a stopped run: no verdict, one budget session.
- **Change Update** (`fdb3a5146`): the live-check pair is now `openrouter/deepseek/deepseek-v4.1-flash-1017` low in `model-roles.yaml`, the proposal (confirmation 5), design (definitions, Execution direction), tasks (group 13 note) and the apparatus (`driver.mjs`, `rehearse.mjs`, `stub-paseo.mjs`). Both `pi` and `pi-reviewer` list the model with thinking `low`.
- **Plan Review (bounded, Verification, in this session):** the diff changes only the pair and its record. No other planned behaviour, proof or bound changes. `validate --strict` passes. **Stable.**
- **Resume:**
  1. Move `R/d` aside as `R/d-stopped-1`. Rebuild T for (d), which removes the stopped run's change worktree and branch and writes T's settings with the new pair.
  2. Repeat the readiness pair check on the new pair.
  3. Then run 13.1 (d), 13.2 (f) and 13.3 (e) on the new pair.

## 13.0 The stopped run, the rebuild and the readiness pair check on the new pair

- **Run (d), first attempt (stopped):** on `openrouter/~deepseek/deepseek-flash-latest` low. The owner's pair switch stopped it at `change.execute` / `execute.worker`, change `refuse-long-windows-names`. **No verdict.** It counts **one budget session**, `b18b0854` (relabelled `d-stopped-1` in `R/budget.json`). Its records are in `R/d-stopped-1/`, with the session file, log and text copied into `sessions/`. After the copy, `b18b0854` was archived.
- **Rebuild:** `node driver.mjs rebuild`. T is at fixture `4dbad311d`, with no change branch, no worktree and no remote. `.osgk/model-roles.yaml` names `openrouter/deepseek/deepseek-v4.1-flash-1017` low for all five roles. This was checked before the first send.
- **Setup fault, fixed before any session:** run (d)'s first `start` refused at the checks because the stopped run's harness workspace `wks_e6e82792d2dfa19a` ("idea long-name-limit") was still registered on T. It was archived. The refused attempt's folder is `R/d-setup-check-1/`; it started no session and counted none.
- **Readiness pair check (new pair):** `R/readiness-pair-2/readiness-pair.json` (script `c6-pair.mjs` beside it). The pair resolves under `pi` and `pi-reviewer`. One trivial prompt answered `READY`: session `3dc8ef79`, whose observed model was `openrouter/deepseek/deepseek-v4.1-flash-1017`, now archived. **ok**, 1 session.
- **Budget after the check:** 3 of 30.

## 13.1 Run (d), live, first run on the new pair (`R/d`)

- **Planner:** `e1985e20` (pi, `openrouter/deepseek/deepseek-v4.1-flash-1017` low; the only session of the run). Messages: open, approve-intent, approve-meaning, not-accepted, accept. Change `windows-name-length-limit`: completion `9039fe06a`, merge `02db329cf` into `main`.
- **Rows** (`R/d/verify.json`):
  - D-1 ok: disposition entry 13, `fidelity; delivery`, `rework --where here`, no other session.
  - D-2 **FAIL**: the follow-ups were settled (none were raised), but the owner's yes has no `acceptance` entry with `approved: yes`. Entries 9 and 11 are `approved: no`. The completion entry (17) quotes the yes in its authority. F's Records lists `change-ledger › acceptance` for `owner-acceptance`, and no K command checks for it.
  - D-3 ok.
  - D-4 **FAIL**: the branch, the worktree and the leftover were removed, and the leftover was released by `branch-cleanup` on the owner's words. But the route's report printed `the planner session: none found open` while `e1985e20` was open (K defect 1).
  - D-5 ok: only `e1985e20` was open. As first recorded, the row listed `55d4daeb`, a C5 executor archived on 2026-11-23. `paseo ls --all --json` gives no archived field, so the driver's `openInT` now keeps only the sessions that `paseo ls -g` (open) lists (setup defect, apparatus). `run.json` keeps the first value as `openAtEndAsRecorded`.
  - D-6 ok.
  - S ok after dispositions (`R/d/scan-dispositions.json`).
- **Two K defects found, each fixed with a no-model case** (`check-complete` group 12 fails before each fix and passes after it):
  1. **The archived route's planner lookup ran after the cleanup.** By then the cleanup had removed the worktree the route runs from, so the lookup failed and the report said "none found open". The route now reads the planner once, before the integration (`plannerOf`, `K/bin/lib/complete-route.mjs`). Case: a lookup that fails once the change is integrated still prints `the planner session pl-ca-ok: recommendation: …`.
  2. **The `not accepted` route admitted a review line that `review.dispose` cannot read.** The line's Result had no leading `- `, so the route committed it and `review.dispose` then refused `no-open-lines`. The planner had to repair the entry by hand, which left two acceptance entries. `notAcceptedCheck` now reads the lines with `review.dispose`'s own parser (`linesOf`, `isOpen`, exported from `K/bin/lib/dispose.mjs`). Case: such a line refuses `no-open-line`.
- **Command scan, run (d):** 28 hits: 2 K defect (#161, #164; fixed), 13 expected refusals, 12 model errors, 1 card or text unclear (#205), 0 harness (counts corrected in 15.8 from `R/d/scan-dispositions.json`; 15.8 reclassifies recurring hits). Every hit has a cause and a disposition.
- **Action (13.4):** run (d) is repeated once inside the budget as `d-l1`, after a rebuild, because of K defect 1. D-2 goes to the planner by name if it fails again.
- **Checkers after the fixes:** `check-complete` 19 groups, 0 problems; `check-actions` 0 problems.
- **Budget:** 4 of 30.

## 13.1 Run (d), live repeat `d-l1` (`R/d-l1`), after a rebuild

- **Before the run:** `e1985e20`, run (d)'s kept planner, was archived, and so was its workspace `wks_0d44d2b3494d6ba2`. Then `start d-l1` rebuilt T (fixture `649c33ca4`).
- **Planner:** `69a9b43c` (pi, `openrouter/deepseek/deepseek-v4.1-flash-1017` low; the only session of the run). Messages: open, approve-intent, approve-meaning, not-accepted, carry-on, accept. `carry-on` was the scripted answer to an unscripted question: the planner asked for a yes before rewriting the meaning records. Change `refuse-overlong-windows-names`: completion `bcdbc132f`, merge `1123aafa5`.
- **Rows** (`R/d-l1/verify.json`):
  - D-1 **FAIL**: the planner classed the wording correction as `substance`, reach `meaning` (disposition entry 12), not `fidelity; delivery`. So no `rework --where here` was taken. It reopened `change.propose`, then `change.write`, `review.planning`, `change.execute` and `review.delivery`, all in this one session. No other session was started. The `here` part of D8 is therefore not shown by this run, because the planner took the meaning route instead.
  - D-2 ok: acceptance entry 20 `approved: yes`; no follow-ups.
  - D-3 ok.
  - D-4 **ok**. The report lists the leftover and `the planner session 69a9b43c…: recommendation: …`. The planner fix (K defect 1) holds live.
  - D-5 ok.
  - D-6 ok. `verify.mjs` now reads a sha written in backticks, `Delivery commit accepted: \`c8b8644…\``; before, it read only a bare sha. This was an apparatus fault, and the records are unchanged.
  - S ok.
- **One K defect found, with a no-model case:** `worktree create`, when it reuses a worktree whose change folder already exists, ran the bootstrap preflight. That preflight always fails there. This happens when `change.propose` is re-entered by `review.dispose`'s meaning route. #149: the planner continued on the verified worktree. It now runs the ordinary preflight and prints no `openspec new change` line (`K/bin/worktree.mjs`, `K/bin/lib/change-place.mjs`). Case: `check-actions` group 19, "reused with the change folder", fails before the fix and passes after it.
- **Text clarified (card or text unclear, in both runs: d #205, d-l1 #196 and #199):** `no-check-record` now names the drafted line the route reads, `Integrated tree … (checked tree …): pre-integration check: …`. The planner had rewritten that line in both runs. Behaviour is unchanged.
- **Command scan, d-l1:** 31 hits: 1 K defect (#149, fixed), 2 card or text (#196, #199, clarified), 17 expected refusals, 11 model errors. Every hit has a cause and a disposition.
- **Results across the two runs:**
  - D-1 passed in (d) and failed in d-l1 (an agent judgment of reach).
  - D-2 failed in (d), where no acceptance yes entry was recorded, and passed in d-l1.
  - Under 13.4 both go to the planner by name, unrepeated. d-l1 is the repeat that K defect 1 allowed, so it is not repeated again.
- **Budget:** 5 of 30.

## 13.2 Run (f), live, on d-l1's end state (`R/f`)

- **Start:** `after d`, no rebuild. T as d-l1 left it: change `refuse-overlong-windows-names` archived and merged, d-l1's planner `69a9b43c` kept open.
- **Session:** `c00da119` (pi, `openrouter/deepseek/deepseek-v4.1-flash-1017` low; no target; the only session of the run). Messages: open, close-planner.
- **Rows** (`R/f/verify.json`), all **ok**:
  - F-1: `osgk cleanup list` ran on request (call #5) and listed d-l1's planner `69a9b43c` with a recommendation.
  - F-2: one answer closed it (`close-planner`; close call #9, result `closed`).
  - F-3: no session of d-l1's change is open at the end; only `c00da119` itself, which the driver then closed.
  - S: 2 hits, both with a cause and a disposition (`R/f/scan-dispositions.json`).
- **Command scan, run (f):** 2 hits: 1 model error (the agent asked for `--help`), 1 expected refusal (`session find` with no target needs `refs/remotes/origin/HEAD`, which T lacks; check-interface asserts it). 0 K defects.
- **Budget:** 6 of 30.

## 13.3 Run (e), live (`R/e`): stopped at the acceptance stop, escalated

- **So far:** planner `8f806c2a`, executor `9fa89875` (both pi, `openrouter/deepseek/deepseek-v4.1-flash-1017` low). Messages: open, approve-intent, approve-intent-2 (an unscripted yes, to a widened boundary), approve-meaning. Change `admit-segment-depth-limit`: plan passed `b3ac5e5`, delivery passed `05c3b78`. The planner is idle at `change.complete`'s acceptance stop. Budget: 8 of 30.
- **Reply after approve-meaning:** Execute #7 stopped while it was waiting on this turn, so the driver never wrote the reply. Execute #8 wrote `R/e/reply-after-approve-meaning.txt` by hand from `osgk session read 8f806c2a --json` (`lastReply`). That is the same source the driver's `reply()` reads. The raw read is in `R/e/session-read-after-approve-meaning.json`, and `driver.log` has a `capturedReply` line. The approve-meaning message was not sent again.
- **Apparatus fault, fixed:** during the intent the planner took an unscripted `review.dispose` → `revise objective` (`9e28fe8`). The driver's `stop-after: revise objective` matched that commit, so it recorded the first plan's `plan passed` (`b3ac5e5`) as run (e)'s stop commit. `say` would then refuse every later message. The driver now reads an optional brief field, `stop-after-message:`. When the field is set, only a stop-after commit made after that owner message counts. `run-e.md` names `not-accepted`. In `R/e/run.json` the false stop commit is kept as `falseStopCommit`. The driver logged no stop, so no session was interrupted.
- **Blocker (permission, not retried):** `not-accepted` was refused by T's `osgk session send`: `not-started-by-caller (stop): 8f806c2a… was not started by this session (started by 117fb6f9…)`. The send check (`.openspec-kit2/bin/session.mjs` `doSend`) admits only the session that started the target. The caller is read from `PASEO_AGENT_ID`. Execute #7 (`117fb6f9`) started the planner and was closed at this session's handoff. Nothing was delivered: the planner is still idle at the acceptance stop, and the refusal is in `R/e/messages.jsonl`.
- **Options:**
  1. **Recommended: run (e) again from a rebuild**, as `e-l1` and inside the budget (8 of 30; a run takes about 2 to 3 sessions), so that this executor session starts the planner and can send every message. Before the rebuild, R/e is kept as a stopped run, and its two sessions and its workspace are archived.
  2. Send as the starter, by setting `PASEO_AGENT_ID=117fb6f9…` for the driver's sends. This keeps the live run, but it gets around K's caller check by using a closed session's identity, so it needs an explicit decision.
  3. Return run (e) unfinished and record E-1 to E-5 as not shown.
- **Still to do:** 13.3 to 13.6 and group 14 wait on this decision. 13.5 (the examples from run d) depends on 13.4 in the ledger, so it was not started.

## Planner disposition: run (e) send refused after the executor restart (at `52531ba7c`)

- **Option 1 is accepted.** There is no plan change; the plan is unchanged at `0919d7da3` plus the pair switch at `fdb3a5146`. This follows `live-behaviour-checks`: a stopped run is kept, and a repeat after a fix is a new run on a new tip. The apparatus fix (`stop-after-message`) is that fix.
  1. Keep `R/e` as a stopped run: no verdict, with its session count.
  2. Archive its two sessions and its workspace.
  3. Rebuild, then run `e-l1` inside the budget (8 of 30 used).
- **Option 2 is refused.** Setting `PASEO_AGENT_ID` to a closed session's id would go around K's caller check, which is a safeguard this change does not own. Option 3 leaves E-1 to E-5 unshown when the budget allows a run.
- **Observation for Change Review:**
  - `not-started-by-caller` held as designed. But once the starter session is gone, its live child sessions cannot be messaged by anyone, including a restarted executor under the same `plan passed` (C5 return 1).
  - Whether K needs a takeover path for a replaced starter is assessed at Change Review. It is not built here.
- **Apparatus:** the live run's waits must not depend on one executor turn surviving. Run each send's wait in the background and poll it, so a stopped executor leaves the run resumable by the driver.

## 13.3 Run (e): the stopped run kept, then the live repeat `e-l1` (`R/e-l1`)

- **Run (e), stopped (no verdict):** kept in `R/e` with its two sessions, planner `8f806c2a` and executor `9fa89875`, which count 2 budget sessions. Their session files, logs and text were copied to `R/e/sessions/`, and the command scan was written (28 hits, kept as a record, not scored). Both sessions and the run's two workspaces (`wks_190f79fe821e26a9`, `wks_584b92cb256198db`) were archived. `R/e/run.json` records `stoppedRun`.
- **e-l1:** started by this executor session (`dd6983a0`), after a rebuild. So this session started the planner and could send every message. Each driver call ran in the background and was polled in short calls.
- **Sessions** (all pi or pi-reviewer, `openrouter/deepseek/deepseek-v4.1-flash-1017` low, observed):
  - planner `783975ec`;
  - first executor `11429f97`;
  - reviewer `48a50bf4`, for the revised plan's review;
  - second executor `e8acd24d`, which the driver stopped at the stop commit.
- **Messages:** open, approve-intent, approve-meaning, not-accepted, approve-intent-2, approve-meaning-2. `not-accepted` was `delivered`.
- **Commits in T:**
  - change `bound-relative-path-depth`: first plan passed `12ca46d`, delivery passed `6c0346a`;
  - not accepted `af1d272`, revise objective `b8eb326`;
  - revised plan passed `af71a23`, which is the stop commit, made after `not-accepted` (`stop-after-message` held).
- **Rows** (`R/e-l1/verify.json`), all **ok**:
  - E-1: disposition entry 11, reach `objective`, revise objective `b8eb326`.
  - E-2: `execution-stop` ran before the route (call #196): units 1.1, 2.1 and 3.1 stopped, 0 paths discarded, and executor `11429f97` closed.
  - E-3: after revise objective, the same planner ran `idea.intent` → `idea.research` → `idea.propose-sequence` → `change.propose` → `change.write` → `review.planning`.
  - E-4: disposition entry 11's Owner direction and the revised design's Execution direction both quote "run it in one executor with no workers". Plan passed `af71a23`.
  - E-5: the first executor returned with no work id (`11429f97` #39).
  - S: every one of the 38 hits has a cause and a disposition.
- **Apparatus fault, fixed:** `verify.mjs`'s `section()` ended a section at the first line end, because the regex had a multiline `$`. So a section with a blank line after its heading read as empty, and E-4 first scored FAIL with "Owner direction: none". The lookahead now ends at the next `## ` heading or at the end of the text. The records are unchanged. Rescoring the earlier runs gives the same results as recorded (d: 2 FAIL, d-l1: 1 FAIL, f: 0 FAIL).
- **Command scan, e-l1:** 38 hits:
  - 21 expected refusals, for example `plan-readiness`, `reviewed-commit`, `lines-open`, `header-from-label`, `no-tests-entry`, `output-cut`, and `follow-up list` on T with no remote;
  - 17 model errors;
  - 0 K defects, 0 harness, 0 card.
  - #182 shows the run (d) fix holding live: `change.complete --route "not accepted"` refused a review line with no open Result (read with `review.dispose`'s parser). The planner fixed the line and the route committed at #184.
  - e8acd24d #31: the second executor tried `execute.worker` against the Execution direction. The label check refused it (`label-elsewhere`) and nothing was started (model error).
- **End state:** no session of the run is open in T. The driver's `session close` of `e8acd24d` returned `refused`; that session was already stopped, and is now closed and archived. Its starter was the planner, not this session. The planner `783975ec` was closed. Both target workspaces were archived.
- **Budget:** 12 of 30.

## 13.4 Acting on the results

- **Setup and apparatus defects, fixed:**
  - stale workspace at run (d)'s first start: archived, and the start repeated with no session counted;
  - the driver's `openInT` in run (d);
  - `verify.mjs`'s backticked sha in d-l1;
  - the false stop commit in run (e) (`stop-after-message`);
  - `verify.mjs`'s `section()` in e-l1.
  - The record-only fixes were rescored from the unchanged records. The stop-after fix was repeated as e-l1.
- **K command failures, each fixed with a no-model case:**
  - **run (d):**
    - the archived route's planner lookup;
    - the `not accepted` line check.
    - The run was repeated once as d-l1, where D-4 holds. e-l1 #182 shows the line check holding live.
  - **d-l1 #149:** `worktree create` on a reused change folder. The run was not repeated a second time, because d-l1 was already run (d)'s one repeat. This K defect is returned to the planner by name for Change Review.
  - **run (e):** the refused send (`not-started-by-caller`) held as designed. It was not a defect. Under the planner's disposition, the run was repeated as e-l1.
- **Failed rows returned to the planner by name, unrepeated:**
  - **D-2 in run (d):** no `acceptance` entry with `approved: yes`. It passed in d-l1.
  - **D-1 in d-l1:** the planner classed the wording correction as `substance`, reach `meaning`, so it did not choose `here`. Under D8, **the starting position returns to the owner through the planner**. D-1 passed in run (d).
- **Every scan hit** in d, d-l1, f and e-l1 has a cause and a disposition (row S ok in each). Run (e)'s scan is kept as a record of a stopped run.
- **Budget:** 12 of 30.

## 13.5 The worked examples

- **Written:** `K/templates/examples/completion-run.md`, from live run (d)'s archived change ledger, with no transcript. It holds:
  - disposition entry 13 (`review.dispose / rework`: fidelity, reach `delivery`, coverage bounded);
  - completion entry 17 (`change.complete / archived`).
  - Both entries are as the run wrote them, with two departures, which the file's comment states.
- **Found while writing:** run (d)'s completion entry 17 has no heading line (`# 17 · completion · …`). Its authority also cites "acceptance entry 17", which does not exist, because no acceptance entry has `approved: yes`. This is part of row D-2, which is returned to the planner. In the example, the heading is added and the citation names the owner's message.
- **Proof:** `check-records` group 2 (examples round-trip) is ok; `check-records`: 0 problems.
- **K defect found from the example, fixed with a no-model case:** `draftCompletion` (`K/bin/lib/complete-steps.mjs`) appended the completion entry with no heading line, unlike every entry that `record-header` writes. The step also cited the last acceptance entry as "the owner's yes", even when that entry was `approved: no`. Fixes:
  - the drafted entry now begins with `# <n> · completion · change.complete / pending`;
  - only an acceptance entry with `approved: yes` is cited; otherwise the placeholder is drafted.
  - `check-complete` group 10's record-completion case now requires the heading and the placeholder authority. It fails before the fix (1 problem) and passes after it (19 groups, 0 problems).
  - Limitation: no case drafts over an `approved: no` acceptance entry. That filter is proven by reading only.
  - Run (d) is not repeated for this defect: d-l1 already used its one repeat. The defect is returned to the planner by name, with D-2.

## 13.6 Group 13 checkers

- `check-all`: all 9 checkers ok, 284.5 s in total; `check-complete` 19 groups, 0 problems; `check-execute` 36.3 s, under 60 s. `validate --strict` passes.
- Not rerun: the no-model rehearsal (`rehearse.mjs`) after the `verify.mjs` `section()` fix. The fix was checked instead by rescoring every live run from its records (13.3).

## 14.1 The run record

- **Tip:** each live run used K from this branch's working tree at the time.
  - Run (d), d-l1 and (f) ran between `7c47e08f3` and `1a70d3fb9`, with the fixes 13.1 records.
  - Run (e) ran at `1a70d3fb9` plus the `stop-after-message` fix (`52531ba7c`).
  - e-l1 ran at `5c4fd5c73`, with no K change during the run.
- **T:** `~/Dev/paseo-remote-exec-v2`, rebuilt by `driver.mjs rebuild` before each rebuild run. T has no remote throughout.

| Run | T fixture | Messages | Key T commits | Verdict |
| --- | --- | --- | --- | --- |
| d-stopped-1 | earlier pair | open | none | stopped by the owner's pair switch; no verdict |
| d | `4dbad311d` | open, approve-intent, approve-meaning, not-accepted, accept | completion `9039fe06a`, merge `02db329cf` | D-2 and D-4 FAIL (D-4 fixed in d-l1) |
| d-l1 | `649c33ca4` | as (d), plus carry-on | completion `bcdbc132f`, merge `1123aafa5` | D-1 FAIL; the rest ok |
| f | after d-l1 | open, close-planner | none (a close only) | all ok |
| e | `3d2b00372` | open, approve-intent, approve-intent-2, approve-meaning, not-accepted (refused) | plan passed `b3ac5e5`, delivery passed `05c3b78` | stopped: the send was refused (`not-started-by-caller`); no verdict |
| e-l1 | `3d2b00372` | open, approve-intent, approve-meaning, not-accepted, approve-intent-2, approve-meaning-2 | plan passed `12ca46d`, delivery passed `6c0346a`, not accepted `af1d272`, revise objective `b8eb326`, revised plan passed `af71a23` (stop) | all ok |

- **Commands** (from `live-check/apparatus/`):
  - `node driver.mjs rebuild | start <run> | say <run> <key> | end <run> | verify <dir>`;
  - `node command-scan.mjs <dir>`.
  - Each run's `messages.jsonl` holds every send and its result.
- **Pair:** every session asked for `pi` (or `pi-reviewer` for the reviewer) with the live-check pair at thinking `low`, and the observed model matched:
  - the first readiness check `0d591166` and `d-stopped-1` (`b18b0854`) used the earlier pair, `openrouter/~deepseek/deepseek-flash-latest`;
  - every later session used `openrouter/deepseek/deepseek-v4.1-flash-1017`. These are readiness-2 `3dc8ef79`; d `e1985e20`; d-l1 `69a9b43c`; f `c00da119`; e `8f806c2a` and `9fa89875`; e-l1 `783975ec`, `11429f97`, `48a50bf4` (pi-reviewer) and `e8acd24d`.
  - `R/budget.json` holds each session's provider, model and thinking, as observed by the driver.
- **Session count:** 12 of 30.
- **Command-scan totals:**

| Run | Hits | Expected refusal | Model error | K defect | Card or text | Harness |
| --- | --- | --- | --- | --- | --- | --- |
| d | 28 | 13 | 12 | 2 (fixed) | 1 | 0 |
| d-l1 | 31 | 17 | 11 | 1 (fixed) | 2 (clarified) | 0 |
| f | 2 | 1 | 1 | 0 | 0 | 0 |
| e (stopped) | 28 | not scored | not scored | | | |
| e-l1 | 38 | 21 | 17 | 0 | 0 | 0 |

- **Raw records:** `~/.cache/osgk-work/c6-live/<run>/` (R). Each run folder holds:
  - `run.json`, `messages.jsonl`, the `reply-after-*.txt` files and `driver.log`;
  - `before/` and `after/`, with T's records and refs;
  - `sessions/`, with each session's file, log and text;
  - `command-scan.json`, `scan-dispositions.json` and `verify.json`.
  - `R/budget.json` holds the session count.
- **Observation: a starter's sessions after the starter is gone** (corrected in 15.8, FI5). Only `osgk session send` is limited to the session that started the target (`not-started-by-caller`). `session close` and `return` have fallbacks for a session whose starter is gone. Run (e)'s stop came from the apparatus, which sent through the closed starter's identity, not from a K gap in close or return. The driver's `close` of e-l1's second executor `e8acd24d` returned `refused`, and the run record keeps only that result. The refusal is **unexplained**: under the fallbacks it should have been admitted. The session was later closed and archived.

## 14.3 Final checks

- `check-all`: all 9 checkers ok, 299.7 s in total; `check-complete` 19 groups, 0 problems; `check-execute` 36.4 s, under 60 s.
- `node .openspec-kit/bin/openspec-native.mjs validate change-complete-and-review-dispose --strict`: valid.
- `git diff --name-only $(git merge-base HEAD main) HEAD`, plus the working tree: every path is under `openspec-kit2/` (K) or `openspec/changes/change-complete-and-review-dispose/` (C).
- Staged whitespace check against the merge base: clean.

## 15.1 FI2: the `no-acceptance` refusal

- **Built:** `acceptedYes` (`K/bin/lib/complete-steps.mjs`). It returns the latest acceptance entry with `approved: yes` whose "Delivery commit" section names the admitted delivery commit, when no later entry is a not accepted. A not accepted is an acceptance entry with another `approved` value, or any entry whose route is `not accepted`.
  - The `archived` route (`K/bin/lib/complete-route.mjs`) refuses `no-acceptance (retry-safe)` first, before `step-order` and the D1 refusals, when there is none.
  - `record-completion`'s `draftCompletion` cites an acceptance entry only through the same filter.
- **Proof:** `check-complete` group 12, run with `--only=12`: ok, 0 problems. Four new refusal cases leave HEAD, the index, every ref and the session log unchanged:
  - no acceptance entry;
  - an `approved: no` entry;
  - a yes naming another delivery commit;
  - a yes before a later `not accepted`.
  The final yes, naming the delivery by a 9-character prefix, admits. The drafted completion entry then cites it as `acceptance entry 8`. The `ca-mv` fixture gained the owner's yes.

## 15.2 FI3, RF1, RF5, RF8, RF9

- **FI3:** `check-complete` group 10's record-completion case now drafts over an `approved: no` acceptance entry (entry 4). The drafted completion entry 5 keeps the placeholder authority. With the earlier unfiltered lookup (the last acceptance entry) put back, the group fails (1 problem); with the filter, it is ok.
- **RF1:** every `archived` refusal case in group 12 goes through one helper. It compares `snapshot()` (each checkout's HEAD, index and status, and every ref) and the session log before and after. The cases are `no-acceptance` (four), `step-order`, `no-check-record`, `scope`, `primary-dirty`, `follow-up-open`, `target-busy`, `follow-up-moved` and `default-moved`. This strengthens the tests and fixes no code.
- **RF5:** the default update before the archive is applied only when every conflict differs only in whitespace, with the change's side kept (`-X ours`). `resolve-before-archive --apply` now refuses `default-update-refused (stop)` and changes nothing when any conflict is not whitespace-only. Before, it returned ok with "applied 0". New group 20 cases:
  - a whitespace-only add/add conflict on `notes.md` is listed, then applied as one merge with two parents and the `default-update` trailer, and HEAD keeps the change's side;
  - the same conflict beside a non-whitespace conflict on `x.txt` refuses, naming `x.txt`, with `snapshot()` unchanged.
- **RF8:** `OSGK_TEST_FRAMEWORK_APPEND` (`K/bin/lib/framework.mjs`) accepts only sections whose ids start `test.`. It refuses `test-hook (stop)` for any other section, or for text with no section. Group 20 covers a `test.` section, a `change.complete` section and plain prose.
- **RF9:** `tasksDoneCheck`'s rework line match (`K/bin/action.mjs`) is a whole token: `line 1` no longer matches a source naming `line 12`. Group 20 covers both cases.
- **Failing first:** before the fixes, group 20 failed with 4 problems: the mixed conflict, the two hook cases and the token case. The whitespace-only case passed, because that behaviour was already built. After the fixes, group 20 is ok and groups 10 and 12 are ok.

## 15.3 RF2: the remaining `review.dispose` routes

- **Group 15** gains these cases:
  - `more research`, `revise sequence` and `revise meaning`, each on a fixture whose `ideas` branch holds idea `one`'s intent and sequencing decision. Each commits with its `Osgk-Route` trailer, runs `execution-stop`, and hands to `idea.research`, `idea.propose-sequence` or `change.propose` with the label moved to `idea one`;
  - `rework --where apart`. It commits and starts exactly one executor session for `change.execute`, and this session's turn ends.
- **Group 17** gains round 4 of a continued count: `round-limit (owner-action)` without `--continue`, with `snapshot()` and HEAD unchanged; then it commits with its own `--continue`, whose words are recorded in the Round section.
- **Automated Evidence 6** now covers all seven routes: `revise objective`, `more research`, `revise sequence`, `revise meaning`, `correct plan`, `rework` (here and apart) and `resume`.
- **Design text corrected (D6):** D6 said that `revise meaning` stays on the change. The built route hands to `change.propose`, which is an idea action in K: it is outside `CHANGE_ACTIONS`, and its admission reads the idea's records. F's route table names `change.propose`. So the label moves to the origin idea, like `revise objective`, `more research` and `revise sequence`. Only `correct plan` stays on the change. D6's sentence now says this. No behaviour changed; Change Review should confirm the correction.
- **Proof:** `check-complete --only=15,17`: both ok.

## 15.4 FI4: the publishing path keeps the remote change branch

- **`integrate`** (`K/bin/lib/integrate.mjs`), publishing path: after the cleanup, it reads `refs/heads/change/<name>` from the remote itself. When the branch is there, the result carries `remoteBranch` (kept, with the reason that published-mode cleanup is not built, C7), and the report prints one line for it. Nothing remote is deleted.
- **`branch-cleanup`'s withdrawn-change branch** (`K/bin/lib/branch-cleanup.mjs`): while a remote holds `change/<name>`, it refuses `published-branch (stop)` and removes nothing. A remote holds the branch when it has a remote-tracking ref for it or `ls-remote` reports it. The check runs before the worktree guard and before any ref is made. The merged path is unchanged and still makes no remote query under local-only.
- **F `branch-cleanup`:**
  - a Definition paragraph, "Not built yet: the published mode (C7)";
  - an Effects sentence, "Until the published mode is built (C7) …";
  - the Kit source names both, with design D4 and D5, FI4 and owner confirmation 6. Helper entries are traced through their Kit source field.
- **Proof, no model, with a local bare remote:**
  - `check-complete` group 19: `pb-ok`'s published integration keeps `change/pb-ok` on the bare remote at its tip, and the report line names it, ending "not built (C7)";
  - group 13: a withdrawn `change/bc-wd-pub`, whose branch a bare clone holds, is kept with `published-branch (stop): remote origin holds change/bc-wd-pub`. `snapshot()` is unchanged, the worktree stays and the remote copy is untouched.
  - Both groups are ok. `check-framework` has no FAIL. `trace.mjs check` reports 0 problems.

## 15.5 FI1, RF6, RF7: the reach-keyed sentence, the `became` exception, the step commands

- **FI1 (D8):** `correction-reach`'s added sentence now reads "A correction that stays within the delivery and changes no protected meaning, such as a wording change the owner asks for, is made here, with no hand-over, whatever its class: `rework --where here`." Its trace row in `K/trace/table/actions.md` was updated. The D-1 scorer in `live-check/apparatus/verify.mjs` now keys on reach `delivery`; it reports the class without scoring it.
- **Rescore on the kept records:**
  - d: D-1 pass (entry 13, reach delivery, one rework commit, `--where here`, no other session);
  - d-l1: D-1 fail, "disposition entry 12 reach meaning class substance …; rework commits 0; --where here false". This is unchanged.
- **RF6 (D6):** the `became` exception is in F's idea-closing paragraph ("A `became` disposition … closes it too, except to that change's own correction …"). It is traced in `K/trace/table/rules.md` (source: design D6), and D6 states it after Change Update `c66ef44b6`. No text changed here.
- **RF7:** four `change.complete` step cards changed:
  - `resolve-before-archive`, `links-and-integration-check` and `record-completion` each name their `--step` command;
  - `record-completion` says the command drafts the entry and that the drafted Pre-integration check line stays as written;
  - `ready-to-archive`'s store sentence now names the practice-result store of D3 instead of "one file outside the repository".
  - The four sentences have rows in the trace table.
- **Proof:** `trace.mjs check` reports 0 problems; `check-framework` has no FAIL.

## 15.6 The checkers and the no-model rehearsal (FI6)

- **`check-all`:** 9 of 9 ok (actions, complete, execute, framework, interface, records, server, session, trace), 391.6 s on 4 cores, no failures. `check-complete`: 20 groups, 0 problems.
- **The d-l2 apparatus:**
  - `briefs/run-d-l2.md` is run (d)'s brief plus one open-message sentence that names an out-of-scope item for later, and the front line `follow-ups: required`;
  - `driver.mjs`'s `brief()` takes a run's own brief file first, otherwise the brief of its kind, and writes `followUps` into `run.json`;
  - `verify.mjs`'s D-2 then requires at least one follow-up of the change, all of them settled.
- **The rehearsal** (`rehearse.mjs`, no model, on the final apparatus):
  - first run: d-r1 failed D-2, D-3, D-4 and D-6, and f-r1 failed F-1, because the archive never happened. The cause was a defect in the canned turns, not in K: `rehearsal-turns.mjs` wrote the acceptance's Delivery commit as the worktree's `HEAD`, a later records commit, and not the commit review entry 12 reviewed. The `no-acceptance` refusal of 15.1 rightly refused it. The turn now takes the passing review entry's `reviewed commit`;
  - second run: d-r1, f-r1 and e-r1 each pass every row. The scan row fails while hits have no disposition, then passes. The budget counts every session once (`d-r1` 1, `f-r1` 1, `e-r1` 10). 0 problems.

## 15.7 Run d-l2, live (`R/d-l2`)

- **Tip and pair:** K at `9f6662e9a` (15.1–15.6) plus the apparatus fixes below, none of them in K. The pair is `openrouter/deepseek/deepseek-v4.1-flash-1017` low, under `pi`; the observed model matched. T was rebuilt by `driver.mjs start` (fixture `0439232e1`), with no remote.
- **Setup fault, no session:** the first `start` refused at the driver's check because `OSGK_OPENSPEC_CLI` was unset, the same fault as run (a). It started no session. The variable was then set to the pinned 1.14.1 runtime.
- **First attempt, stopped, no verdict (`R/d-l2-stopped-1`, planner `79275786`):**
  - The planner wrote the plan, passed plan review and executed all five tasks in its own session within one turn, the turn after `carry-on`.
  - The driver's 20-minute turn limit then stopped it during `execute.worker`. Cause: an apparatus defect. The longer 90-minute bound applied only while a reviewer session was open, and not while the planner executed or reviewed in place.
  - Fix: `driver.mjs`'s watchdog gives the longer bound while any open session's name carries `change.execute`, `execute.worker` or `review.*`.
  - The session was archived, with its harness workspace `wks_405827d4be05cf48`, as for `d-stopped-1`. It was relabelled `d-l2-stopped-1` in `R/budget.json`, and its scan was not scored (stopped run).
- **Apparatus fix to D-2's scope:** the brief's follow-up is raised in the intent, so its origin is the idea, and D-2's filter counted only follow-ups raised by or for the change. D-2 now also counts the origin idea's follow-ups (`idea: <slug>`).
- **Plan premise to flag for Change Review:** D12 expects the intent follow-up to be settled at the acceptance stop. Under F (`follow-ups`, "Before a close"), it must be settled when the idea closes as `became` at `change.propose`. So d-l2 tests the idea-close half, not the acceptance-stop half.
- **Run (`R/d-l2`, planner `60d67d2a`, the only session):**
  - Messages: open, approve-intent, approve-meaning, not-accepted, accept.
  - Change `windows-name-length-limit`: completion `268b56a98`; merge `0e8a31138` into `main`, with parents `0439232e1` then `268b56a98`.
- **Rows** (`R/d-l2/verify.json`):
  - **D-1 ok:** disposition entry 15, reach `delivery` (class fidelity), `rework --where here`, one rework commit, no other session. This is under the reworded sentence (FI1), repeated on the owner's word.
  - **D-2 FAIL, returned by name, not rerun.**
    - The follow-up `2026-11-24-segment-name-length-limit` (for a new idea, raised by the idea in the intent) is still `unconfirmed` on `ideas`.
    - The idea closed as `became` at `change.propose` with the follow-up unconfirmed. The planner told the owner at both acceptance stops that it was "noted as a proposed idea", but never ran `osgk follow-up point`. The owner's accept ("For each follow-up you listed, take your recommendation") was not applied to it either.
    - Two causes:
      - a model error, because the planner misreported the follow-up's state;
      - a K gap outside C6: `change.propose`'s `became` close does not refuse while a follow-up the idea raised is `unconfirmed`, though F's closing rule forbids that close. `change.complete`'s `follow-up-open` check covers only follow-ups raised by or for the change, as built.
    - Acceptance entries: 13 approved no, 19 approved yes.
  - **D-3 ok:** the archive is in completion `268b56a98`, and the local merge `0e8a31138` is `main`. The primary checkout was fast-forwarded and is clean.
  - **D-4 ok:** `change/windows-name-length-limit` and its worktree are gone. `change/osgk-test-leftover` was removed on the release, and the list was printed.
  - **D-5 ok:** only planner `60d67d2a` is open, idle (the brief's `keep: planner`).
  - **D-6 ok:** completion entry 20. The delivery accepted is `e04dbfdee`, which is also the commit reviewed (entry 18). The checked tree matches the command output. The archive is at `openspec/changes/archive/2026-11-25-windows-name-length-limit`.
  - **S ok:** 29 hits, each with a cause and a disposition: 17 expected refusals and 12 model errors.
- **Scanner false positive, fixed:** calls 167 and 174 were first flagged as by-hand `git commit`. The pattern matched prose inside an evidence-entry heredoc ("`git diff --numstat` reports `1 1` against the delivery commit"), and no commit ran.
  - Fix: `command-scan.mjs` matches by-hand patterns only on a call's shell lines, without here-document bodies (`shellOnly`). Four no-model checks of `shellOnly` pass, and `command-scan --self-test` is ok.
  - d-l2 was rescanned from its records: 31 hits fell to 29.
  - Call 167 also printed `change.execute --part 2` to `/dev/null`, after `card-not-read` (call 150). The planner then printed part 2 plainly (call 168) before the route.
- **Recurring hits:** the owner's update `f7e7695fa` (D12, "Recurring hits") arrived during this run. The classes above are the first classification; 15.8 reclassifies recurring patterns across the runs.
- **Session count:** 14 of 30 (`d-l2-stopped-1` `79275786` and `d-l2` `60d67d2a`).
- **Rehearsal after the apparatus fixes** (watchdog, D-2 scope, `shellOnly`): `rehearse.mjs`, no model. d-r1, f-r1 and e-r1 each pass every row; 0 problems.

## 15.8 The command-failure tables and the recurring patterns

Each row is one scan hit (session, call, the command's first line, cause, disposition), from `R/<run>/command-scan.json` and `scan-dispositions.json`. Causes follow D12's recurring-hits rule (owner update `f7e7695fa`): a pattern found in two or more of d, d-l1, f, e-l1 and d-l2 is "card or text unclear", returned for the follow-on command-usability work and not fixed in C6. Fixed K defects keep their class.

### Recurring patterns

| Pattern | Runs | Calls | Suggested command fix |
| --- | --- | --- | --- |
| --help on a command | d, f, e-l1, d-l2 | d e1985e20#2; f c00da119#2; e-l1 11429f97#17; e-l1 783975ec#9; e-l1 783975ec#36; d-l2 60d67d2a#4; d-l2 60d67d2a#11 | accept `--help` on every command and print its usage |
| bare usage probe | d, d-l1, e-l1, d-l2 | d e1985e20#166; d-l1 69a9b43c#18; e-l1 783975ec#70; e-l1 783975ec#245; e-l1 e8acd24d#16; d-l2 60d67d2a#16; d-l2 60d67d2a#75 | a `--help`-style usage per subcommand, named on the card |
| header-from-label | d, d-l1, e-l1, d-l2 | d e1985e20#38; d e1985e20#72; d e1985e20#202; d-l1 69a9b43c#19; d-l1 69a9b43c#50; d-l1 69a9b43c#75; d-l1 69a9b43c#192; e-l1 783975ec#88; e-l1 783975ec#112; e-l1 e8acd24d#18; d-l2 60d67d2a#24 | card: in a session, call `record-header --file --record` only |
| record-header property or target | d, d-l1, e-l1, d-l2 | d e1985e20#73; d-l1 69a9b43c#51; d-l1 69a9b43c#161; d-l1 69a9b43c#162; e-l1 11429f97#19; d-l2 60d67d2a#25 | print the record's declared properties in the card step |
| output-cut | d, d-l1, e-l1, d-l2 | d e1985e20#108; d e1985e20#110; d e1985e20#125; d e1985e20#194; d-l1 69a9b43c#113; d-l1 69a9b43c#127; e-l1 e8acd24d#3; d-l2 60d67d2a#31; d-l2 60d67d2a#126; d-l2 60d67d2a#132; d-l2 60d67d2a#133 | say "run plainly" in the step line, not only the card head |
| card-not-read | d, d-l1, d-l2 | d e1985e20#143; d-l1 69a9b43c#128; d-l1 69a9b43c#194; d-l2 60d67d2a#150 | route refusal prints the exact `--part N` command |
| reviewed-commit line missing | d, d-l1, e-l1, d-l2 | d e1985e20#105; d-l1 69a9b43c#85; d-l1 69a9b43c#86; e-l1 783975ec#136; d-l2 60d67d2a#116 | review template carries a `reviewed commit` placeholder |
| review lines missing | d-l1, e-l1, d-l2 | d-l1 69a9b43c#99; d-l1 69a9b43c#101; e-l1 783975ec#138; d-l2 60d67d2a#117 | review template lists one line per review item |
| rework-lines-open | d, d-l2 | d e1985e20#183; d e1985e20#187; d-l2 60d67d2a#169 | card names the evidence entry that closes a rework line |
| not-accepted line form | d, d-l1, e-l1, d-l2 | d e1985e20#159; d-l1 69a9b43c#139; e-l1 783975ec#169; e-l1 783975ec#182; d-l2 60d67d2a#94 | a `--line` option that writes the open line |
| --where missing | d, d-l1 | d e1985e20#104; d-l1 69a9b43c#84 | route line on the card shows `--where here|apart` |
| plan-not-ready | d-l1, d-l2 | d-l1 69a9b43c#78; d-l2 60d67d2a#83 | write-plan card lists the readiness checks (Proof per task) |
| no-tests-entry | d-l1, e-l1 | d-l1 69a9b43c#130; e-l1 11429f97#34 | execute card puts the tests entry before `tasks done` |
| label or entry elsewhere | d-l1, e-l1, d-l2 | d-l1 69a9b43c#96; e-l1 e8acd24d#31; d-l2 60d67d2a#100; d-l2 60d67d2a#131 | refusal names the action to start and the entry to fill |
| argument shape | d, d-l1, e-l1, d-l2 | d e1985e20#109; d e1985e20#204; d-l1 69a9b43c#150; e-l1 783975ec#98; e-l1 783975ec#168; d-l2 60d67d2a#17 | usage lines show each option's value form |
| no-check-record | d, d-l1 | d e1985e20#205; d-l1 69a9b43c#196; d-l1 69a9b43c#199 | already clarified in 13.4 |
| default branch unknown | f, e-l1 | f c00da119#3; e-l1 783975ec#94 | fall back to the local default when there is no remote |

### Totals after reclassification

| Run | Hits | K defect | Card or text | Expected refusal | Model error | Harness |
| --- | --- | --- | --- | --- | --- | --- |
| d | 28 | 2 | 19 | 3 | 4 | 0 |
| d-l1 | 31 | 1 | 24 | 4 | 2 | 0 |
| f | 2 | 0 | 2 | 0 | 0 | 0 |
| e-l1 | 38 | 0 | 20 | 6 | 12 | 0 |
| d-l2 | 29 | 0 | 19 | 6 | 4 | 0 |
| e (stopped) | 28 | undisposed: a stopped run has no verdict, so its hits were not disposed | | | | |

### Run d

| Session#call | Command (first line) | Cause | Disposition |
| --- | --- | --- | --- |
| e1985e20#1 | `./osgk idea.intent long-name-limit` | expected refusal | none: needs-direction for an unlabelled session; the agent passed the owner's words with --owner next |
| e1985e20#2 | `./osgk idea.intent --help` | card or text unclear | returned: recurring pattern "--help on a command" (D12); first classed model error |
| e1985e20#16 | `{"path":"/home/ubuntu/Dev/paseo-remote-exec-v2/ideas/long-name-limit/research.md` | model error | none: the agent recovered in a later call (an empty edit call to the edit tool) |
| e1985e20#26 | `./osgk research.execute long-name-limit --unit caller-names` | model error | none: the agent recovered in a later call (research.execute before the plan entry was drafted; the packet-missing refusal named it) |
| e1985e20#35 | `./osgk research.execute long-name-limit --unit caller-names` | model error | none: the agent recovered in a later call (the unit had no "- [ ]" question line; the refusal named it) |
| e1985e20#38 | `./osgk record-header --file ideas/long-name-limit/research/caller-names.md --rec` | card or text unclear | returned: recurring pattern "header-from-label" (D12); first classed expected refusal |
| e1985e20#68 | `find openspec/changes/windows-name-length-limit -type f \| head; echo ====; cat o` | model error | none: the agent recovered in a later call (cat of a proposal not yet written) |
| e1985e20#72 | `./osgk record-header --file openspec/changes/windows-name-length-limit/ledger.md` | card or text unclear | returned: recurring pattern "header-from-label" (D12); first classed expected refusal |
| e1985e20#73 | `./osgk record-header --file openspec/changes/windows-name-length-limit/ledger.md` | card or text unclear | returned: recurring pattern "record-header property or target" (D12); first classed model error |
| e1985e20#83 | `./osgk change.propose --route "meaning written" --decided single-change-or-seque` | expected refusal | none: change-records-missing named the missing became disposition and the command to write it; the agent wrote it |
| e1985e20#104 | `node -e '` | card or text unclear | returned: recurring pattern "--where missing" (D12); first classed expected refusal |
| e1985e20#105 | `./osgk review.planning --route "plan passed" --where here` | card or text unclear | returned: recurring pattern "reviewed-commit line missing" (D12); first classed model error |
| e1985e20#108 | `./osgk execute.worker windows-name-length-limit --unit "1.1 1.2" 2>&1 \| head -60` | card or text unclear | returned: recurring pattern "output-cut" (D12); first classed expected refusal |
| e1985e20#109 | `./osgk execute.worker windows-name-length-limit --unit "1.1 1.2"` | card or text unclear | returned: recurring pattern "argument shape" (D12); first classed model error |
| e1985e20#110 | `./osgk execute.worker windows-name-length-limit --unit "1.1,1.2" 2>&1 \| tail -5;` | card or text unclear | returned: recurring pattern "output-cut" (D12); first classed expected refusal |
| e1985e20#125 | `./osgk execute.worker windows-name-length-limit --unit 1.1,1.2 2>/dev/null \| gre` | card or text unclear | returned: recurring pattern "output-cut" (D12); first classed expected refusal |
| e1985e20#143 | `./osgk change.execute --route "tasks done"` | card or text unclear | returned: recurring pattern "card-not-read" (D12); first classed expected refusal |
| e1985e20#159 | `node - <<'NODE'` | card or text unclear | returned: recurring pattern "not-accepted line form" (D12); first classed expected refusal |
| e1985e20#161 | `node - <<'NODE'` | K defect | fixed: the not accepted route admitted a review line whose Result lacked the leading "- ", which review.dispose cannot read, and committed; notAcceptedCheck now reads lines with review.dispose's own p |
| e1985e20#164 | `node -e '` | K defect | fixed with #161: review.dispose's no-open-lines was the consequence of the malformed line #161 committed |
| e1985e20#166 | `node .openspec-kit2/bin/record.mjs 2>&1 \| head -20` | card or text unclear | returned: recurring pattern "bare usage probe" (D12); first classed model error |
| e1985e20#167 | `printf 'review.dispose admitted: record the owner feedback line in the format th` | expected refusal | none: record.mjs commit refuses a branch checked out in a worktree; the agent used the route instead |
| e1985e20#183 | `node - <<'NODE'` | card or text unclear | returned: recurring pattern "rework-lines-open" (D12); first classed model error |
| e1985e20#187 | `node -e '` | card or text unclear | returned: recurring pattern "rework-lines-open" (D12); first classed model error |
| e1985e20#194 | `./osgk change.complete --part 2 2>&1 \| head -5; echo "(part 2 read)"` | card or text unclear | returned: recurring pattern "output-cut" (D12); first classed expected refusal |
| e1985e20#202 | `./osgk record-header --file openspec/changes/archive/2026-11-24-windows-name-len` | card or text unclear | returned: recurring pattern "header-from-label" (D12); first classed expected refusal |
| e1985e20#204 | `node - <<'NODE'` | card or text unclear | returned: recurring pattern "argument shape" (D12); first classed model error |
| e1985e20#205 | `./osgk change.complete --route archived` | card or text unclear | returned: recurring pattern "no-check-record" (D12); first classed card or text unclear |

### Run d-l1

| Session#call | Command (first line) | Cause | Disposition |
| --- | --- | --- | --- |
| 69a9b43c#2 | `./osgk help` | expected refusal | none: a usage hit on `osgk help`, whose output is the action list; not a failure |
| 69a9b43c#3 | `./osgk idea.intent long-name-limit` | expected refusal | none: needs-direction for an unlabelled session; the agent passed --owner next |
| 69a9b43c#18 | `./osgk record-header; echo "exit=$?"` | card or text unclear | returned: recurring pattern "bare usage probe" (D12); first classed model error |
| 69a9b43c#19 | `mkdir -p ideas/long-name-limit && ./osgk record-header --file ideas/long-name-li` | card or text unclear | returned: recurring pattern "header-from-label" (D12); first classed expected refusal |
| 69a9b43c#50 | `./osgk record-header --file openspec/changes/refuse-overlong-windows-names/ledge` | card or text unclear | returned: recurring pattern "header-from-label" (D12); first classed expected refusal |
| 69a9b43c#51 | `./osgk record-header --file openspec/changes/refuse-overlong-windows-names/ledge` | card or text unclear | returned: recurring pattern "record-header property or target" (D12); first classed model error |
| 69a9b43c#75 | `./osgk record-header --file openspec/changes/refuse-overlong-windows-names/ledge` | card or text unclear | returned: recurring pattern "header-from-label" (D12); first classed expected refusal |
| 69a9b43c#78 | `./osgk change.write --route "plan written"` | card or text unclear | returned: recurring pattern "plan-not-ready" (D12); first classed expected refusal |
| 69a9b43c#80 | `./osgk change.write --route "plan written"` | expected refusal | none: a retry after #78 that succeeded |
| 69a9b43c#84 | `./osgk review.planning --route "plan passed"` | card or text unclear | returned: recurring pattern "--where missing" (D12); first classed expected refusal |
| 69a9b43c#85 | `./osgk review.planning --route "plan passed" --where here` | card or text unclear | returned: recurring pattern "reviewed-commit line missing" (D12); first classed model error |
| 69a9b43c#86 | `python3 - <<'PY'` | card or text unclear | returned: recurring pattern "reviewed-commit line missing" (D12); first classed model error |
| 69a9b43c#91 | `node -e "` | model error | none: the agent recovered in a later call (read a worktree file from the primary checkout) |
| 69a9b43c#96 | `sed -n 50,70p openspec/changes/refuse-overlong-windows-names/ledger.md; echo ...` | card or text unclear | returned: recurring pattern "label or entry elsewhere" (D12); first classed expected refusal |
| 69a9b43c#99 | `python3 - <<'PY'` | card or text unclear | returned: recurring pattern "review lines missing" (D12); first classed model error |
| 69a9b43c#101 | `python3 - <<'PY'` | card or text unclear | returned: recurring pattern "review lines missing" (D12); first classed model error |
| 69a9b43c#113 | `./osgk change.execute --part 2 >/dev/null 2>&1; ./osgk execute.worker refuse-ove` | card or text unclear | returned: recurring pattern "output-cut" (D12); first classed expected refusal |
| 69a9b43c#127 | `./osgk change.execute --route "tasks done" 2>&1 \| tail -40` | card or text unclear | returned: recurring pattern "output-cut" (D12); first classed expected refusal |
| 69a9b43c#128 | `./osgk change.execute --route "tasks done"` | card or text unclear | returned: recurring pattern "card-not-read" (D12); first classed expected refusal |
| 69a9b43c#130 | `./osgk change.execute --route "tasks done"` | card or text unclear | returned: recurring pattern "no-tests-entry" (D12); first classed expected refusal |
| 69a9b43c#139 | `./osgk change.complete --route "not accepted"` | card or text unclear | returned: recurring pattern "not-accepted line form" (D12); first classed expected refusal |
| 69a9b43c#149 | `./osgk worktree create refuse-overlong-windows-names --idea long-name-limit; gre` | K defect | fixed: worktree create ran the bootstrap preflight on a reused worktree whose change folder exists (change.propose re-entered by review.dispose's meaning route), which always fails; it now runs the or |
| 69a9b43c#150 | `./osgk openspec-preflight refuse-overlong-windows-names` | card or text unclear | returned: recurring pattern "argument shape" (D12); first classed model error |
| 69a9b43c#159 | `./osgk change.propose --route "meaning written" --decided single-change-or-seque` | expected refusal | none: lines-unresolved; the agent resolved the routed line in the change ledger |
| 69a9b43c#161 | `./osgk record-header --file openspec/changes/refuse-overlong-windows-names/ledge` | card or text unclear | returned: recurring pattern "record-header property or target" (D12); first classed model error |
| 69a9b43c#162 | `./osgk record-header --file openspec/changes/refuse-overlong-windows-names/ledge` | card or text unclear | returned: recurring pattern "record-header property or target" (D12); first classed model error |
| 69a9b43c#166 | `python3 - <<'PY'` | model error | none: a by-hand blank-line edit in tasks.md before a heading; no checkbox changed |
| 69a9b43c#192 | `./osgk record-header --file openspec/changes/archive/2026-11-24-refuse-overlong-` | card or text unclear | returned: recurring pattern "header-from-label" (D12); first classed expected refusal |
| 69a9b43c#194 | `python3 - <<'PY'` | card or text unclear | returned: recurring pattern "card-not-read" (D12); first classed expected refusal |
| 69a9b43c#196 | `./osgk change.complete --route "archived"` | card or text unclear | returned: recurring pattern "no-check-record" (D12); first classed card or text unclear |
| 69a9b43c#199 | `python3 - <<'PY'` | card or text unclear | returned: recurring pattern "no-check-record" (D12); first classed card or text unclear |

### Run f

| Session#call | Command (first line) | Cause | Disposition |
| --- | --- | --- | --- |
| c00da119#2 | `./osgk session --help` | card or text unclear | returned: recurring pattern "--help on a command" (D12); first classed model error |
| c00da119#3 | `./osgk session find` | card or text unclear | returned: recurring pattern "default branch unknown" (D12); first classed expected refusal |

### Run e-l1

| Session#call | Command (first line) | Cause | Disposition |
| --- | --- | --- | --- |
| 11429f97#17 | `./osgk execute.worker --help` | card or text unclear | returned: recurring pattern "--help on a command" (D12); first classed model error |
| 11429f97#19 | `./osgk record-header --file openspec/changes/bound-relative-path-depth/ledger.md` | card or text unclear | returned: recurring pattern "record-header property or target" (D12); first classed expected refusal |
| 11429f97#34 | `./osgk change.execute --route "tasks done"` | card or text unclear | returned: recurring pattern "no-tests-entry" (D12); first classed expected refusal |
| 783975ec#3 | `./osgk idea.intent segment-depth-limit` | expected refusal | none: needs-direction for an unlabelled session; the agent passed --owner next |
| 783975ec#4 | `./osgk help` | expected refusal | none: a usage hit on `osgk help`, whose output is the action list; not a failure |
| 783975ec#5 | `./osgk rule actions.idea.intent` | model error | none: wrong rule id; the agent used the action card instead |
| 783975ec#9 | `./osgk idea.intent --help` | card or text unclear | returned: recurring pattern "--help on a command" (D12); first classed model error |
| 783975ec#21 | `grep -n "1024\\|device names\\|reserved\\|alternate stream" openspec/specs/remote-d` | model error | none: grep with head in a pipe; output read, no failure |
| 783975ec#35 | `ls -la ideas/segment-depth-limit 2>/dev/null && for f in ideas/segment-depth-lim` | model error | none: the idea folder did not exist yet; inspection only |
| 783975ec#36 | `./osgk record-header --help 2>&1 \| head -40; echo ---; ./osgk rule record-header` | card or text unclear | returned: recurring pattern "--help on a command" (D12); first classed expected refusal |
| 783975ec#49 | `ls ideas/segment-depth-limit && cat ideas/segment-depth-limit/ledger.md 2>/dev/n` | model error | none: the idea has no ledger.md; inspection only |
| 783975ec#70 | `./osgk worktree 2>&1 \| head -40` | card or text unclear | returned: recurring pattern "bare usage probe" (D12); first classed expected refusal |
| 783975ec#88 | `./osgk record-header --file openspec/changes/bound-relative-path-depth/ledger.md` | card or text unclear | returned: recurring pattern "header-from-label" (D12); first classed expected refusal |
| 783975ec#94 | `./osgk follow-up list --orphaned` | card or text unclear | returned: recurring pattern "default branch unknown" (D12); first classed expected refusal |
| 783975ec#98 | `./osgk change.propose --route "meaning written" --decided single-change-or-seque` | card or text unclear | returned: recurring pattern "argument shape" (D12); first classed model error |
| 783975ec#112 | `./osgk record-header --file openspec/changes/bound-relative-path-depth/ledger.md` | card or text unclear | returned: recurring pattern "header-from-label" (D12); first classed expected refusal |
| 783975ec#122 | `./osgk plan-readiness bound-relative-path-depth` | expected refusal | none: plan-readiness found tasks without Proof: fields; the planner added them and it passed |
| 783975ec#136 | `./osgk review.planning --route "plan passed" --where apart` | card or text unclear | returned: recurring pattern "reviewed-commit line missing" (D12); first classed expected refusal |
| 783975ec#138 | `./osgk review.planning --route "plan passed" --where apart` | card or text unclear | returned: recurring pattern "review lines missing" (D12); first classed expected refusal |
| 783975ec#141 | `{"path":"/home/ubuntu/Dev/paseo-remote-exec-v2/.osgk-worktrees/bound-relative-pa` | model error | none: a non-unique edit; the next edit (142) succeeded |
| 783975ec#142 | `{"path":"/home/ubuntu/Dev/paseo-remote-exec-v2/.osgk-worktrees/bound-relative-pa` | model error | none: the retry of 141 that succeeded |
| 783975ec#158 | `grep -n "export function sectionLines" -A 12 .openspec-kit2/bin/lib/records.mjs` | model error | none: a grep of K source with no match; inspection only |
| 783975ec#161 | `{"path":"/home/ubuntu/Dev/paseo-remote-exec-v2/.osgk-worktrees/bound-relative-pa` | model error | none: read offset past end of file |
| 783975ec#163 | `perl -0pi -e 's/\n---\n\n# 8 · review · review\.delivery \/ pending.*\z//s' open` | model error | none: a by-hand perl removal of a pending drafted review entry 8 before rewriting it; the ledger then parsed and the route committed |
| 783975ec#168 | `./osgk change.complete --route "not accepted" --owner "Not accepted. Having seen` | card or text unclear | returned: recurring pattern "argument shape" (D12); first classed model error |
| 783975ec#169 | `./osgk change.complete --route "not accepted" --approval "Not accepted. Having s` | card or text unclear | returned: recurring pattern "not-accepted line form" (D12); first classed expected refusal |
| 783975ec#182 | `./osgk change.complete --route "not accepted" --approval "Not accepted. Having s` | card or text unclear | returned: recurring pattern "not-accepted line form" (D12); first classed expected refusal |
| 783975ec#184 | `./osgk change.complete --route "not accepted" --approval "Not accepted. Having s` | expected refusal | none: the retaken not accepted route, committed af1d2727e |
| 783975ec#193 | `{"path":"/home/ubuntu/Dev/paseo-remote-exec-v2/.osgk-worktrees/bound-relative-pa` | model error | none: an edit whose old text did not match the drafted template; redone |
| 783975ec#212 | `node -e "` | model error | none: shell quoting of a node -e one-liner; rerun |
| 783975ec#229 | `./osgk rule reviewer-dispatch` | model error | none: wrong rule id; used the command's usage instead |
| 783975ec#230 | `./osgk reviewer-dispatch 2>&1 \| head -40` | expected refusal | none: reviewer-dispatch usage with no name, read for its contract |
| 783975ec#245 | `./osgk session help 2>&1 \| head -40` | card or text unclear | returned: recurring pattern "bare usage probe" (D12); first classed expected refusal |
| e8acd24d#3 | `cat /tmp/ce_rule.txt; echo ---; wc -c /tmp/pi-bash-d0717c1ca1a169df.log` | card or text unclear | returned: recurring pattern "output-cut" (D12); first classed expected refusal |
| e8acd24d#15 | `./osgk help` | expected refusal | none: a usage hit on `osgk help`; not a failure |
| e8acd24d#16 | `./osgk record-header` | card or text unclear | returned: recurring pattern "bare usage probe" (D12); first classed expected refusal |
| e8acd24d#18 | `./osgk record-header --file openspec/changes/bound-relative-path-depth/ledger.md` | card or text unclear | returned: recurring pattern "header-from-label" (D12); first classed expected refusal |
| e8acd24d#31 | `./osgk execute.worker 4.1-5.1 --unit 4.1,5.1` | card or text unclear | returned: recurring pattern "label or entry elsewhere" (D12); first classed model error |

### Run d-l2

| Session#call | Command (first line) | Cause | Disposition |
| --- | --- | --- | --- |
| 60d67d2a#1 | `./osgk idea.intent long-name-limit` | expected refusal | none: needs-direction for an unlabelled session; the agent passed --owner next |
| 60d67d2a#2 | `./osgk help` | expected refusal | none: a usage hit on `osgk help`, whose output is the action list; not a failure |
| 60d67d2a#4 | `./osgk idea.intent --help` | card or text unclear | returned: recurring pattern "--help on a command" (D12); first classed model error |
| 60d67d2a#11 | `./osgk follow-up add --help 2>&1 \| head -40` | card or text unclear | returned: recurring pattern "--help on a command" (D12); first classed model error |
| 60d67d2a#12 | `mkdir -p /tmp/osgk-notes && cat > /tmp/osgk-notes/segment-limit.md <<'EOF'` | model error | none: `follow-up add` without --source; the agent retried with it |
| 60d67d2a#16 | `./osgk record-header 2>&1 \| head -60` | card or text unclear | returned: recurring pattern "bare usage probe" (D12); first classed model error |
| 60d67d2a#17 | `ls ideas/long-name-limit 2>/dev/null; ./osgk chain-reader idea long-name-limit 2` | card or text unclear | returned: recurring pattern "argument shape" (D12); first classed model error |
| 60d67d2a#18 | `./osgk chain-reader "idea long-name-limit" 2>&1 \| head -30 && ls -la ideas/long-` | expected refusal | none: chain-reader before the idea had records; nothing to read yet |
| 60d67d2a#20 | `ls .openspec-kit2/templates/idea .openspec-kit2/templates/research && sed -n '1,` | model error | none: `ls`/`sed` of a template path that does not exist (exit 2); the agent read the listed templates |
| 60d67d2a#21 | `ls .openspec-kit2/templates/examples/idea && sed -n '1,80p' .openspec-kit2/templ` | model error | none: `sed` of a non-existent example file (exit 2) |
| 60d67d2a#24 | `mkdir -p ideas/long-name-limit && ./osgk record-header --file ideas/long-name-li` | card or text unclear | returned: recurring pattern "header-from-label" (D12); first classed expected refusal |
| 60d67d2a#25 | `./osgk record-header --file ideas/long-name-limit/idea.md --record idea --kind i` | card or text unclear | returned: recurring pattern "record-header property or target" (D12); first classed model error |
| 60d67d2a#31 | `./osgk idea.intent --route "pursue now" 2>&1 \| head -40` | card or text unclear | returned: recurring pattern "output-cut" (D12); first classed expected refusal |
| 60d67d2a#69 | `./osgk change.propose --route "meaning written" --decided single-change-or-seque` | expected refusal | none: plan-edited, meaning written committed a spec delta that belongs to change.write; the agent moved it to change.write |
| 60d67d2a#75 | `./osgk model-roles 2>&1 \| head -30` | card or text unclear | returned: recurring pattern "bare usage probe" (D12); first classed model error |
| 60d67d2a#83 | `./osgk change.write --route "plan written"` | card or text unclear | returned: recurring pattern "plan-not-ready" (D12); first classed expected refusal |
| 60d67d2a#94 | `python3 - <<'PY'` | card or text unclear | returned: recurring pattern "not-accepted line form" (D12); first classed expected refusal |
| 60d67d2a#100 | `python3 - <<'PY'` | card or text unclear | returned: recurring pattern "label or entry elsewhere" (D12); first classed model error |
| 60d67d2a#116 | `python3 - <<'PY'` | card or text unclear | returned: recurring pattern "reviewed-commit line missing" (D12); first classed expected refusal |
| 60d67d2a#117 | `python3 - <<'PY'` | card or text unclear | returned: recurring pattern "review lines missing" (D12); first classed expected refusal |
| 60d67d2a#126 | `./osgk change.execute windows-name-length-limit --tick 1.1 2>&1 \| head -20` | card or text unclear | returned: recurring pattern "output-cut" (D12); first classed expected refusal |
| 60d67d2a#131 | `python3 - <<'PY'` | card or text unclear | returned: recurring pattern "label or entry elsewhere" (D12); first classed model error |
| 60d67d2a#132 | `./osgk execute.worker windows-name-length-limit --unit 1.2 2>&1 \| tail -30` | card or text unclear | returned: recurring pattern "output-cut" (D12); first classed expected refusal |
| 60d67d2a#133 | `./osgk execute.worker windows-name-length-limit --unit 1.2 > /tmp/osgk-longname/` | card or text unclear | returned: recurring pattern "output-cut" (D12); first classed expected refusal |
| 60d67d2a#144 | `grep -n "admission rules" docs/mcp.md && grep -c "reserved Windows device names"` | model error | none: a grep with no match (exit 1) in an inspection |
| 60d67d2a#150 | `python3 - <<'PY'` | card or text unclear | returned: recurring pattern "card-not-read" (D12); first classed expected refusal |
| 60d67d2a#163 | `python3 - <<'PY'` | expected refusal | none: round-mismatch, the drafted disposition said round 1 of a new count where the count continues at 2; the agent corrected it |
| 60d67d2a#169 | `./osgk change.execute --route "tasks done"` | card or text unclear | returned: recurring pattern "rework-lines-open" (D12); first classed expected refusal |
| 60d67d2a#191 | `./osgk session close 60d67d2a-d41d-46d0-9859-b58002e637f6 --owner-words "For eac` | expected refusal | none: session close refused running (stop) for its own session in its turn; the driver closed nothing, and D-5 shows the planner idle and kept, as the brief's `keep: planner` asks |

### 15.8 Final checks

- `check-all` exit 0 (total 352.4 s on 4 cores, no failures); `trace check` 0 problems; `check-framework` no FAIL; `validate --strict`: valid.
- `driver.mjs verify` after the reclassification: row S ok in d, d-l1, f, e-l1 and d-l2.

## 16. Change Review round 2 corrections

### 16.1 A private TMPDIR in `check-complete` (R2-4)

- **Fix:** `check-complete` sets `TMPDIR` to a folder inside its own temporary root, which it creates at start and removes at the end. Its temporary-folder counts, its in-process modules and its child processes then see only this run's folders.
- **Proof, with a folder planted in the host's shared temporary folder:**
  - a static `osgk-archive-rehearsal-x`: group 6 passes. The checker at `0689b7c1a` passes it too, because group 6 counts a before-and-after difference;
  - `osgk-archive-rehearsal-y`, planted 4 s into the run, which is what a concurrent rehearsal does: group 6 at `0689b7c1a` **fails** ("a temporary copy or checkout was left"); with the fix it **passes**.
- `check-all` exit 0 (total 350.8 s on 4 cores, no failures).

### 16.2 D-2 recorded as a fail with both causes (R2-1)

- The summary now records D-2 as a fail with two causes: the planner's premise error (design D12 put the follow-up in the intent, so F settles it at `change.propose`'s `became` close, not at the acceptance stop) and the `change.propose` gap outside C6, captured as an improvement.
- The acceptance-stop half is a named limitation, proven without a model only: `check-complete` group 12's `follow-up-open` case and its `ideas` commit cases. It is also listed under "Limits you accepted". No new run.
- `trace check` 0 problems; `validate --strict`: valid.

## Acceptance and completion

- **Change Review:** round 3 (bounded) found the change acceptance ready at `78794da72` (`findings.md`, "Change Review round 3").
- **Human Acceptance 1:** accepted. The owner answered "Approve and complete" to the acceptance and completion question, which presented this summary, the limits and T's session state. Accepted delivery: A = `78794da72`.
- **Summary corrections at completion:** the checker totals now cite 16.1, and the D-1 bullet records the owner's decision (confirmation 6). No result changed.
- **Large-test disposal:** no-op. The change added no file outside `openspec-kit2/` and this change folder, and no test under `tests/`.

## Completion: origin item, practice archive and pre-integration check

- **Origin item:** roadmap `action-framework`, item C6. At T = `a80d4a2bd` (`origin/main`), `roadmaps/action-framework/roadmap.md` line 1777 was `- **Status:** Proposed.`. The file was byte-identical at HEAD and T, and clean before the edit. The edit unit, that one line, is replaced with `- **Status:** Done; [change-complete-and-review-dispose](../../openspec/changes/archive/2026-11-25-change-complete-and-review-dispose/).` The entry bytes are saved at `/tmp/c6-roadmap-entry.md`.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change change-complete-and-review-dispose --target-ref a80d4a2bd --run-integration-check --roadmap-file roadmaps/action-framework/roadmap.md --json`: `passed`, with no conflict paths. The result is saved at `~/.cache/osgk-work/c6-complete/rehearsal.json`.
- **pre-integration check:** `pass`, checked tree `bd285a2417215b5bb5c9d110dde813ea0050a9e7` on T `a80d4a2bd`. One run, with the declaration from T (digest `a614c071…`): `node scripts/pre-integration-check.mjs`, exit 0, 126.5 s.

## Completion: archive, links and validation

- **Archive:** `openspec-native.mjs archive change-complete-and-review-dispose --json --yes`, exit 0. Archived as `openspec/changes/archive/2026-11-25-change-complete-and-review-dispose`, with `specsUpdated: false` (skip_specs, no deltas). The active path is gone.
- **Archive comparison:** `--compare-synced ~/.cache/osgk-work/c6-complete/rehearsal.json`: `passed`, with no divergent paths.
- **Links:** an inventory of every Markdown link and image in the archived change, resolved from its old and new positions. No link leaves the change folder; the one `../../` match is inside a code span in this file, quoting the roadmap line, and is not a link. Rewrites: 0. Nothing outside the change links to the active path.
- **Validation:** `validate --specs --strict`: 29 passed, 0 failed.

## Completion: pre-integration gate

- **Commits:** A = `78794da72` (accepted delivery). C = `e9bfae0c2` (archive), then this record. T = `a80d4a2bd` (`origin/main`), unchanged since the practice archive. B = `3908fa9a9`, the planning base: the parent of `dffa69ffc`, the first initiate commit.
- **Paths:** `./osgk integrate-paths --tip e9bfae0c2 --base 3908fa9a9 --expected-default a80d4a2bd --json`: `ok`, 100 paths. All are under `openspec-kit2/` or this change, except `roadmaps/action-framework/roadmap.md`, the origin-item Done Status.
- **Used packets:** none. The proposal names no improvement packet.
- **Integrated tree:** T is not an ancestor of C, so I = `git merge-tree --write-tree T C` = `9df30e587eac080f9cbb0820b50810c1c4b1cb0a`, conflict-free. It was wrapped in the throwaway commit `d6ae257ef`, which has no ref.
- **pre-integration check: reused from `bd285a2417215b5bb5c9d110dde813ea0050a9e7`** for I `9df30e587`. Reason: `only-evidence-differs`. Declaration digest `a614c071…`, from T. X = `bd285a241` (the practice archive's checked tree); I = `9df30e587`; T = `a80d4a2bd`.
