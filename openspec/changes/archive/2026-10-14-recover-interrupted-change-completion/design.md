## Context

The reasons for this change are in `proposal.md` under Why. These are the facts that shape the design:

- **Current order.** The Change Complete procedure runs its guards, then `openspec archive <change> --json --yes` (step 5), then verification and link rewrites (step 6), then the incoming-link and executable-dependency handling (step 9), then checkpoint C (step 10), then the integration guards and merge (step 11). Whitespace and the merge with the integration target are only evaluated after step 5, and a successful archive that carries warnings also stops after step 5.
- **The old merge check looked at the wrong tree.** It used the branch before archiving. The archive rewrites accepted specs, so conflicts can only be seen in the synced tree (incident 2).
- **Archived targets are refused before the entry is considered.** `qualifySelectedTarget` and `qualifyTarget` in `targets.mjs` refuse every archived target first. This design keeps that refusal.
- **The runtime is OpenSpec 1.14.1**, pinned in `.openspec-kit/config/openspec-compatibility.json`. On 2026-10-14 a local probe archived a delta whose spec ended in extra blank lines. The accepted spec ended in a single newline, and `git diff --check` passed. The latest real archive (`a9be37cd`) is also clean.
- **Host facts confirmed in Plan Review Stage 2 (2026-10-14):**
  - Git is 2.43.0; `git merge-tree --write-tree` needs 2.38 or later.
  - The project-bound `openspec` wrapper (`.openspec-kit/bin/openspec-native.mjs`) refuses a temporary copy because it needs a Git project root with `.openspec-kit/config/` runtime metadata. Calling the pinned 1.14.1 CLI directly, resolved through `resolveRuntime` from the real project root, works in a plain copy without `git init`.
  - Run that way, a practice archive of this change in the proposed subset copy and in a full copy of `openspec/` both succeeded in about 0.44 s without warnings and produced identical `openspec/specs/`.
  - `archive --json` reports warnings in `archive.warnings` on a success result; `tests/openspec-archive-transaction.test.mjs` produces one (`delta Purpose ignored`).
  - The real archive refuses a scenario-loss delta before any mutation (same test), so a separate strict-validation step in the copy adds nothing.
  - `git diff --check` flags only added trailing whitespace and new blank lines at end of file; it does not flag a missing final newline or whitespace already present.

## Goals / Non-Goals

**Goals:**

- Make every completion check that can fail run before the real archive, except the disclosed race where **T** moves afterwards.
- Keep the added cost to seconds, with no extra owner prompts.

**Non-Goals:**

- Admitting archived targets, recovering after an archive, rerunning or undoing an archive.
- Comparing the real archive with the practice result afterwards. A mismatch found then would still strand the change; the faithful copy (confirmed above) plus the existing step 6 verification, checkpoint `git diff --check` and step 11 recheck cover that risk.
- Changing the OpenSpec version, the A/C/T/M lineage rules or the publication policy.
- Removing the race in which **T** moves after the archive. It is disclosed and stopped by the existing rules instead.

## Decisions

### 1. Practice archive in a temporary copy

The helper `openspec-archive-rehearsal.mjs --change <id> --target-ref <T> [--json]` works as follows:

1. Create a temporary directory with `mkdtemp`. Copy everything under `openspec/` except `openspec/changes/**`, then copy `openspec/changes/<id>/**`. This keeps `config.yaml`, `specs/` and any `schemas/` or future top-level inputs while leaving out archived changes, which make up nearly all of the 139 MB `openspec/`. Any failure here is `setup-failed`.
2. Resolve the pinned runtime from the real project root with `resolveRuntime` (as `openspec-preflight.mjs` does) and run its `node` and `cli` directly with `archive <id> --json --yes` and the copy as the working directory. Do not call the project-bound `openspec` wrapper, which refuses the copy. A resolution failure is `setup-failed`.
   - A non-success result is `archive-blocked`.
   - A success result with a non-empty `archive.warnings` is `archive-warning`.

   Both carry the upstream JSON in `detail`.
3. Build a temporary commit without a checkout. Run every Git command in steps 3–5 against the real repository with these environment variables, so no object, ref or index entry is written to it:
   - `GIT_INDEX_FILE` = a file in the temporary directory;
   - `GIT_OBJECT_DIRECTORY` = a directory in the temporary directory;
   - `GIT_ALTERNATE_OBJECT_DIRECTORIES` = the repository's object directory.

   Then:
   - `read-tree HEAD`;
   - `hash-object -w` and `update-index --cacheinfo` for every spec under the rehearsed `openspec/specs/` that differs from `HEAD`, and remove `openspec/changes/<id>/` from the index;
   - `write-tree`, then `commit-tree -p HEAD`.
4. **Whitespace:** `git diff --check HEAD <temp-commit> -- openspec/specs`. A non-zero result is `whitespace-failed` with Git's `path:line: message` output. This uses the repository's `core.whitespace` configuration, so it matches the checkpoint check exactly.
5. **Merge:** `git merge-tree --write-tree --name-only <temp-commit> <T>`. Exit code 1 is `merge-conflict` with the conflicting paths. Git older than 2.38 is `setup-failed`. Removing the active change path is correct: a modify/delete conflict with **T** is a genuine conflict.
6. Always remove the temporary directory. Exit 0 on pass. Otherwise exit non-zero with JSON `{status, paths, detail}`. No result file is written.

Steps 4–5 are exported as `checkTree(repo, commit, targetRef)` so tests can exercise them on a crafted commit. The CLI exposes no test hook.

**Why a helper instead of prose steps:** the copy, temporary index and quarantined objects need exact behavior, and only an executable can be tested locally. The helper is the only new complexity this design adds.

**Alternatives rejected:**

- A full `git worktree add`: slower and unnecessary.
- Archiving in the real tree and using `git restore` on failure: it means undoing an archive.
- Merging **T** into the branch first: it adds a commit to A..C and changes lineage rules for no extra detection.
- A coarser check that stops whenever **T** changed a spec the delta touches: simpler, but gives false stops in heavily edited specs such as `change-completion`, each needing an owner prompt.
- A separate `validate --strict` in the copy: the archive already refuses invalid deltas before mutation.
- A collision precheck for the archive folder: the real archive already refuses a collision before mutation.

### 2. Changes to the procedure order in `osgk-change-complete`

- Move the before-archive half of the current step 9 (incoming-link and executable-dependency inspection and precomputation) into the guard block, ahead of the practice run. Step 9's before-integration recheck stays with step 11.
- Insert the practice-run step after the guards and link inventory (current steps 1–4 plus the moved step 9 half) and before the archive (current step 5). On any failure, record the result in the active `evidence.md` and stop. The change is still active, so the fix goes through the ordinary routes:
  - a plan or spec defect goes to Change Update;
  - a conflict with **T** stops under the changed-base scenario of **Completion rechecks current facts immediately before integration**. The existing owners incorporate **T** and requalify acceptance (Change Execute, then Change Review, giving a new **A**), and Change Complete then restarts. No merge is added to **A..C**.
- Step 11 keeps its existing merge recheck. If **T** moved after the practice run and now conflicts, step 11 stops as it does today. That residual race is disclosed in the evidence and is not given a new recovery route.

### 3. Whitespace

There is no change to the writer. The practice-run check stops any future regression before mutation.

## Risks / Trade-offs

- **T moves between the practice run and integration.** Step 11's recheck catches the conflict, but the archive has already happened. This is rare, and the result is the same as today's behavior for that case. It is not addressed further. A future packet can take it up if it recurs.
- **The practice run and the real archive diverge.** This would need an unfaithful copy, which the Stage 2 subset-versus-full probe excludes. Any resulting harm is still caught by step 6 verification, the checkpoint `git diff --check` and step 11.
- **Cost:** one extra archive run of under a second for this repository, plus the copy.
