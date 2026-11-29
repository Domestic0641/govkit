# 5 Store: raw run data out of Git (design D13)

Store: `~/osgk-evidence/fix-and-prove-v2-gaps/` on this host, mode 700 (files 600).
Single copy until an off-host backup is approved (design D13 risk).

## 5.1 Build the store

- Start state: branch `change/fix-and-prove-v2-gaps` at `5a985f03a331efc8680bdd371d5df02d41220d1e`, clean worktree.
- Raw files unchanged since `694ac7ecf`: `git diff --stat 694ac7ecf HEAD` lists only `design.md`, `plan-review.md`, `proposal.md` and `tasks.md` (4 files, 109 insertions). Result: pass.
- Moved set defined by `live-check/apparatus/strip-raw.sh` (run on a scratch index of the tip: `GIT_INDEX_FILE=<tmp> git read-tree 5a985f03a; sh strip-raw.sh units|list`): 126 archive units (108 run folders, 18 other data folders), 4,764 moved files. No stray file outside a run folder or data folder moved.
- Archives: for each unit, `git archive --format=tar 5a985f03a -- <unit> | zstd -3`, so each holds the folder exactly as committed (kept files included). 126 archives, 21 MB on disk (the moved files are about 104 MB uncompressed).
- Check per archive: `zstd -dc <archive> | tar -t` (files only) equals `git ls-tree -r --name-only 5a985f03a -- <unit>`. Result: 126 of 126 match, 0 mismatches.
- Bundle: `git bundle create original-branch.bundle 410e73fb2..change/fix-and-prove-v2-gaps`; `git bundle verify` reports it is okay and lists head `5a985f03a331efc8680bdd371d5df02d41220d1e refs/heads/change/fix-and-prove-v2-gaps` with prerequisite `410e73fb2`. This first bundle is rebuilt from the tip immediately before the rewrite (after the task 5.2 commit); the final bundle check is recorded under 5.3.
- Limitation: single local copy; `~/osgk-evidence` is outside every repository and is not backed up.

## 5.2 Files that stay in Git

- `live-check/apparatus/strip-raw.sh` (modes `list`, `units`, `strip`): the single definition of the moved set. Run on a scratch index of `5a985f03a` it lists 4,764 moved paths in 126 units.
- `live-check/manifest.tsv`: one row per archive (126 rows plus a header): archive, source path, SHA-256, bytes, files, kit, model; `-` where `run.json` does not record it. Kit and model come from `run.json` where recorded (`kit` in 101 files; models found anywhere in the file, comma-joined). Check: `sha256sum -c` of the manifest's hashes against the store, run in the store folder: 126 of 126 OK.
- `live-check/results/README.md`: where the raw data is, how to check an archive, and the note that `verify.json`, `verdict.keyword.json`, `scoring-sheet.md` and `comparison.md`'s decision rule are superseded residues, not verdicts.
- Rewrite pass (same-context rewrite) over the README: plain wording kept; no meaning added beyond D13's list.

## 5.3 Rewrite the branch

- Pre-rewrite tip: `ac14b10691528b1527519625033e06fbafa2ab27` (the task 5.1 and 5.2 commit, on top of `5a985f03a`). The bundle in the store was rebuilt from this tip just before the rewrite: `git bundle create original-branch.bundle 410e73fb2..change/fix-and-prove-v2-gaps`; `git bundle verify` reports "okay" (also after the rewrite); head `ac14b1069…`; SHA-256 `977e7599f44d052ea254ed523dd42e3ef67673e444cdefea29aa920972de30a6`. Its archives were not rebuilt: before the rewrite the 126 units' trees at the tip equal those at `5a985f03a`, and the moved-set list and unit list from `strip-raw.sh` at the tip equal the ones the archives were built from (`cmp`: same).
- Raw files unchanged since `694ac7ecf`: `git diff --stat 694ac7ecf ac14b1069` over the moved folders lists only the added `results/README.md`.
- Command: `FILTER_BRANCH_SQUELCH_WARNING=1 git filter-branch -f --index-filter 'sh /tmp/strip-raw-run.sh strip' -- 410e73fb2..change/fix-and-prove-v2-gaps`, where `/tmp/strip-raw-run.sh` is a `cmp`-identical copy of `live-check/apparatus/strip-raw.sh`. It rewrote 86 commits (the plan's history). New tip: `5bfacd920e64c3f592aa6a6d4d876325729c74c8`; the old tip stays at `refs/original/refs/heads/change/fix-and-prove-v2-gaps`.
- Checks (all passed; no reset was needed):
  - Other refs: `git for-each-ref` before and after differ only in this branch (`ac14b1069` to `5bfacd920`) and the new `refs/original/refs/heads/change/fix-and-prove-v2-gaps`. 178 refs before, 178 after plus that one backup ref.
  - Incident, corrected: `filter-branch -f` also deleted the unrelated backup ref `refs/original/refs/heads/change/require-live-agent-behaviour-checks` (`f9edd5692f8de6843511c8cb171982b12ca99c73`). I put it back with `git update-ref` at the same commit, and the comparison above was taken after that. `-f` was needed only because that ref made `filter-branch` refuse to start.
  - Count, messages, authors, dates: 86 commits before and after; for every pair, author and committer name, email and dates, subject and body are equal (0 differences), the raw commit message bytes are equal (0 differences), and every new commit's parents are the mapped old parents (0 differences). All 86 commit ids changed.
  - Tree: `git diff --raw ac14b1069 5bfacd920` lists 4,764 entries, all deletions, and the list equals `strip-raw.sh list` on the old tip's tree (`cmp`: same). `strip-raw.sh list` on the new tip and on every one of the 86 new commits prints nothing.
- `evidence/history-map.tsv`: 87 rows (base `410e73fb2`, unchanged, plus the 86 rewritten commits), old to new. `evidence.md` now says at the top that its hashes are old ones.
- No `gc`, `prune` or reflog expiry was run. Waiver (owner "A", 2026-11-29): preserving the commits that review relied on is **waived** for this unpushed branch's history only; not "passed".

## 5.4 Sizes

- Delivery diff from `git merge-base HEAD main` (`410e73fb2`) to the new tip, before the records of this commit: `git diff 410e73fb2 HEAD | wc -c` = 4,285,371 bytes (752 files changed, 54,660 insertions, 82 deletions). Limit 64 MB: pass. The review helper's own size measure is not run here.
- Committed size of the change folder (`git ls-tree -r -l HEAD -- openspec/changes/fix-and-prove-v2-gaps`): 3,823,001 bytes of file content, down from 112,247,763 at `5a985f03a`.
