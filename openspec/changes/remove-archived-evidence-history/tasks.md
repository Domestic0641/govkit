# Tasks

Records go in `evidence.md` in this change. Design sections D1 to D8 are
settled. Do not rediscover or change them; return to planning if one
cannot be followed.

## 1. Baseline and backups

- [ ] 1.1 Re-read the state. `origin/main` must still be `a16deeb5`, or record
  its new tip. Record the origin branch list and tags, every local branch, the
  worktree list with clean or dirty status, and the stash count. Run the full
  test inventory (`node --test` over `scripts/test-inventory.mjs`) and
  `openspec validate --all --strict` on `main` as the before-result. Stop if a
  worktree in D6 is dirty or an unexpected origin ref exists.
- [ ] 1.2 Create the two backup mirrors in D3. Record each mirror's ref count
  and that `git -C <mirror> fsck --connectivity-only` passes.

## 2. Scope rule and dry run

- [ ] 2.1 Write the D1 scope script in the scratch directory
  (`~/Dev/osgk-history-rewrite-work/scope-a.mjs`), plus the archived-name list
  from the snapshot `main` tip. Copy the script verbatim into `evidence.md`.
  Check it against these cases, recording each result:
  - `.openspec-kit/docs/generated/governance-actions.html` → kept;
  - `…/2026-10-10-confirm-governed-frame/evidence/task25-direct-review.md` →
    kept;
  - `…/2026-10-10-confirm-governed-frame/evidence/*.json` → removed;
  - `evaluation/confirm-governed-frame/protocol.json` → removed;
  - `…/2026-10-13-prepare-osgk-specs-for-openspec-upgrade/planning-support/behavior-rehearsal.json`
    → removed;
  - a pre-archive `openspec/changes/confirm-governed-frame/evidence/x.json` →
    removed;
  - an active, unarchived change's `evidence/x.json` → kept.
- [ ] 2.2 AE1: run the dry run over every ref in the D3 ref set. Record
  distinct scope-A paths, blob count and bytes by top directory. Store the full
  path list in the scratch directory and record its location.
- [ ] 2.3 Commit the records so far on this change branch and record its tip
  as `S` (D3 snapshot).

## 3. Rewrite and verify (scratch only)

- [ ] 3.1 Create the scratch clone and ref set per D3: fetch origin-only
  branches, check local/origin agreement, and delete the 63 tags other than
  `v2.3.5`.
- [ ] 3.2 Run the D2 `git filter-branch` command. Record the duration.
- [ ] 3.3 AE2: run every D4 check per ref, build and store the old→new map,
  then delete `refs/original`, `gc` and rerun the object scan. Record sizes
  before and after.
- [ ] 3.4 AE3: in a temporary worktree of the scratch clone at the rewritten
  `main`, run the full test inventory and strict validation. Compare with 1.1
  and explain any difference. A new failure stops before Owner Gate 1.
- [ ] 3.5 Confirm that the rewritten `v2.3.5` commit's tree equals the old
  `v2.3.5` tree minus scope A.

## 4. Owner Gate 1

- [ ] 4.1 Present AE1, AE2 and AE3 to the owner, together with:
  - the exact push list from D5, including whether to rebase and force-push
    `change/proportional-fresh-context-review-routing` (D6);
  - the tag deletions;
  - the waived relied-upon-checkpoint rule.

  Record the owner's exact go-ahead, or stop. Without it, no push and no
  alignment happens.

## 5. Push

- [ ] 5.1 Push per D5 with leases. Record each ref's result. On any rejection,
  stop the remaining pushes and report, as in D5.
- [ ] 5.2 AE4: run `git ls-remote --heads --tags origin` and check exactly
  one `v*` tag, the mapped commit, and that `suggestReleaseTags()` returns
  base `v2.3.5`.

## 6. Align checkouts

- [ ] 6.1 Create the backup refs and install the rewritten refs in the main
  clone (D6 steps 1 to 3).
- [ ] 6.2 Process each D6 table row in order. Record before and after tips,
  `git merge-base --is-ancestor origin/main <branch>` and clean status. On a
  rebase conflict, abort, leave the branch rewritten but not rebased, and
  report it.
- [ ] 6.3 AE5: confirm that no local ref outside `refs/backup/*` and
  `refs/stash` reaches a scope-A blob, using the D1 script over
  `git rev-list --objects` with those refs excluded.
- [ ] 6.4 Record the D8 reset runbook for other clones, and list any repos
  on this host that still hold old history.

## 7. Close

- [ ] 7.1 Record the relied-upon-checkpoint rule as **waived** (owner
  confirmation, 2026-10-23), and list the dangling-citation examples.
- [ ] 7.2 Run strict validation of this change and `git diff --check`. Commit
  the records and hand off to Change Review.
- [ ] 7.3 After Human Acceptance 1, run D7 cleanup only on the owner's
  separate instruction. Otherwise record it as deferred.
