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
