# Evidence: change-complete-and-review-dispose

Written during execution. Each result goes under its task number (see [`tasks.md`](tasks.md)) and, where it proves one, the Automated Evidence or Live item of [`proposal.md`](proposal.md).

## Summary for the owner

Written at task 14.2.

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
- **D7's replaced cases:** `K/bin/lib/framework.mjs` `load` appends the test-only action sections named by `OSGK_TEST_FRAMEWORK_APPEND`, which only the checkers set. `testActionSection` makes `test.not-built` from a copy of `idea.intent`'s section. `check-actions` (re-route, route elsewhere not built, the second form) and `check-session` (group 5 real-CLI `osgk test.not-built`, group 23 `--action test.not-built`) now use it; `cleanEnv` passes that one variable. In `check-execute` group 13, `delivery passed` now continues to `change.complete` in the planner session (`run: change.complete · target change alpha`, no `not-built`). Its review entry's route is `delivery passed`, so admission finds it.
- **Command:** `node K/bin/check-complete.mjs --only=9` → `ok 9. change.complete admission and start`. It has one case per refusal, a findings review counted as no delivery passed, a records-only commit after the review admitted, the archived change admitted and refused for an unrelated path, and every start item printed with the snapshot unchanged.
- **All checkers:** `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server`, `check-complete` (9 groups) and `trace.mjs check`: 0 problems. `check-execute`: 0 problems, 58.2 s (load 1.0). A first run took 61 s with the helpers spawned as processes; running them in process brought it back under the 60 s bound, which was not changed.
