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
