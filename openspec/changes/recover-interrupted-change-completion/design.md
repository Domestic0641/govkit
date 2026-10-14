## Context

The reasons for this change are in `proposal.md` under Why. These are the facts that shape the design:

- **Current order.** The Change Complete procedure runs its guards, then `openspec archive <change> --json --yes` (step 5), then verification and link rewrites (step 6), then checkpoint C (step 10), then the integration guards and merge (step 11). Whitespace and the merge with the default branch are only evaluated after step 5.
- **The old merge check looked at the wrong tree.** It used the branch before archiving. The archive rewrites accepted specs, so conflicts can only be seen in the synced tree (incident 2).
- **Archived targets are refused before the entry is considered.** `qualifySelectedTarget` and `qualifyTarget` in `targets.mjs` refuse every archived target first. This design keeps that refusal.
- **The runtime is OpenSpec 1.14.1**, pinned in `.openspec-kit/config/openspec-compatibility.json`. On 2026-10-14 a local probe archived a delta whose spec ended in extra blank lines. The accepted spec ended in a single newline, and `git diff --check` passed. The latest real archive (`a9be37cd`) is also clean.

## Goals / Non-Goals

**Goals:**

- Make every check that can fail run before the real archive.
- Keep an archive that has started from producing anything other than the result the practice run already checked.
- Keep the added cost to seconds, with no extra owner prompts.

**Non-Goals:**

- Admitting archived targets, recovering after an archive, rerunning or undoing an archive.
- Changing the OpenSpec version, the A/C/T/M lineage rules or the publication policy.
- Removing the race in which the default branch moves after the archive. It is disclosed and stopped by the existing rules instead.

## Decisions

### 1. Practice archive in a minimal temporary copy

The helper `openspec-archive-rehearsal.mjs --change <id> --default-ref <ref> [--json]` works as follows:

1. Create a temporary directory with `mkdtemp` and copy into it only:
   - `openspec/config.yaml`, if present;
   - `openspec/specs/**`;
   - `openspec/changes/<id>/**`.

   Archived changes are not copied; they make up nearly all of the 139 MB `openspec/`. Measured cost: copying the whole directory took about 3 seconds, so the subset takes about one second or less.
2. Run the pinned runtime, resolved the same way as `openspec-preflight.mjs`, with `archive <id> --json --yes` in that copy. A non-success result is reported as `archive-blocked`, together with the upstream JSON.
3. Run `validate --all --strict` in the copy. A failure is reported as `validation-failed`.
4. **Whitespace:** for every spec the practice run changed, report `whitespace-failed` with the path and line if the spec has trailing whitespace on a line, does not end in exactly one newline, or ends in a blank line. These are the cases that `git diff --check` reports for added lines.
5. **Merge:** build a temporary commit without a checkout, using a temporary `GIT_INDEX_FILE`:
   - `read-tree HEAD`;
   - add the changed spec blobs and remove the active change path;
   - `write-tree`, then `commit-tree` with parent `HEAD`.

   Then run `git merge-tree --write-tree <temp-commit> <default-ref>`. Conflicts are reported as `merge-conflict` with the paths. The objects this creates are unreferenced and are collected as ordinary loose objects. No ref is written.
6. On success, write the result file `<id>.archive-rehearsal.json` in the OS temp directory, outside the repository, and return its path. It records the runtime version, the default-ref SHA and the SHA-256 of every changed accepted spec.
7. Always remove the temporary directory.

**Why a helper instead of prose steps:** the copy, temporary index and comparison need exact behavior, and only an executable can be tested locally. The helper is the only new complexity this design adds.

**Alternatives rejected:**

- A full `git worktree add`: slower and unnecessary.
- Archiving in the real tree and using `git restore` on failure: it means undoing an archive.
- Merging `main` into the branch first: it adds a commit to A..C and changes lineage rules for no extra detection.

### 2. Comparison after the real archive

`openspec-archive-rehearsal.mjs --compare <result-file>` hashes the accepted specs in the real tree and compares them with the practice result. Any difference, missing file or extra file is reported as `rehearsal-mismatch` with the paths. Change Complete then stops before link rewrites, checkpoint or integration under the existing **Recoverable completion failure** requirement. The archive is uncommitted at that point, and the existing preserve-and-report rules apply.

### 3. Changes to the procedure order in `osgk-change-complete`

- Insert a new step after the current steps 1–4 (guards and link inventory) and before step 5 (archive): run the practice archive. On any failure, record the result in the active `evidence.md` and stop. The change is still active, so the fix goes through the ordinary routes:
  - a plan or spec defect goes to Change Update;
  - a conflict with a newer default branch goes through the existing requirement **Completion rechecks current facts immediately before integration** (the changed-base scenario), applied before archive.
- Step 6 adds the `--compare` result to its verification list.
- Step 11 keeps its existing merge recheck. If the default branch moved after the practice run and now conflicts, step 11 stops as it does today. That residual race is disclosed in the evidence and is not given a new recovery route.

### 4. Whitespace

There is no change to the writer. The practice-run check stops any future regression before mutation, and Automated Evidence 3 pins the current 1.14.1 behavior.

## Risks / Trade-offs

- **The default branch moves between the practice run and integration.** Step 11's recheck catches the conflict, but the archive has already happened. This is rare, and the result is the same as today's behavior for that case. It is not addressed further. A future packet can take it up if it recurs.
- **The practice run and the real archive diverge**, for example because files change in between. The comparison stops completion before any later effect.
- **Temp-index objects** add some loose objects to `.git`. Normal `gc` removes them.
- **Cost:** one extra archive and validation run, about a few seconds.
