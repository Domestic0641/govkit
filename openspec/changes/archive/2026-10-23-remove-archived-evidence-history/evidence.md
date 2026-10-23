# Evidence

Run on branch `change/remove-archived-evidence-history`, plan base `36c9de26`.
Raw test output is under `~/.cache/osgk-remove-archived-evidence/` (not kept in the repository).

## 1.1 Baseline

- `origin/main` = local `main` = `dcd9b07b` at start. The plan assumed `a16deeb5`. `main` then advanced during
  execution as other branches completed: `e3edc3c1` by the end. `a16deeb5` is an ancestor of this branch's base, and
  the branch's tree is `a16deeb5` plus this change's artifacts.
- Branch tips at start: `fix-confirmation-tool-error-status` `14d0acdc` (clean; its worktree was removed later by its own
  lifecycle), `scope-handoffs-and-number-sessions` `7fcc0d7a` (clean), `session-memory-admission` `31625d4f` (clean; advanced
  to `10195abf` by its own completion session before D3 ran), roadmap branch `d50c6b75` (clean, 0 commits ahead of `main`).
- Baseline on the plan-base tree: `./osgk-test` 92/92 pass; `./osgk-test --integration` 216 tests, 213 pass, 2 skipped,
  1 fail; `openspec validate --all --strict` 26/26 pass.
- The one failure is environmental and pre-existing: `tests/agent-action-runtime.test.mjs` cannot resolve
  `@earendil-works/pi-coding-agent` in this worktree (`ERR_MODULE_NOT_FOUND`). It does not read scope-A files.

## 2.1 D1 script and cases

Script: `~/.cache/osgk-remove-archived-evidence/scope-a.mjs`, verbatim:

```js
// Reads git ls-files paths (newline-separated) on stdin; prints scope-A paths.
import { createInterface } from 'node:readline';

const ARCHIVE = /^openspec\/changes\/archive\/[^/]+\/(.+)$/;

export function inScopeA(p) {
  if (p.startsWith('evaluation/')) return true;
  const m = ARCHIVE.exec(p);
  if (!m) return false;
  const below = m[1];
  const dirs = below.split('/').slice(0, -1);
  if (dirs.includes('evidence') && !p.endsWith('.md')) return true;
  if ((dirs.includes('support') || dirs.includes('planning-support')) && p.endsWith('.json')) return true;
  return /\.(jsonl|log|html)$/.test(p);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  for await (const line of createInterface({ input: process.stdin })) {
    if (line && inScopeA(line)) console.log(line);
  }
}
```

Cases (all as specified): `.openspec-kit/docs/generated/governance-actions.html` kept;
`…/2026-10-10-confirm-governed-frame/evidence/task25-direct-review.md` kept;
`…/evidence/actual-repository-facts-b1763b7a.capture.json` removed; `evaluation/confirm-governed-frame/protocol.json` removed;
`…/2026-10-13-prepare-osgk-specs-for-openspec-upgrade/planning-support/behavior-rehearsal.json` removed;
`openspec/changes/remove-archived-evidence-history/evidence.md` kept.

## 2.2 Deletion

Commit `06069b87` `execute: remove archived bulky evidence (scope A)`: 3,266 files, 114,103,114 bytes.

## 2.3 AE1: exact deletion

`git show --name-status --no-renames --format= 06069b87` lists 3,266 entries, all `D` (0 non-`D`). The path list is
byte-identical (`cmp`) to D1 applied to the parent tree (`06069b87^`) and to D1 applied to `a16deeb5`. After the commit
D1 selects 0 tracked paths; 1,974 archived `.md` files and 0 `evaluation/` files remain. Limitation: the repository size is
unchanged (history keeps the files).

## 2.4 Documentation note

Commit `dc70085a` adds two lines to `docs/testing.md` after the `task25-direct-review.md` link: the cited
`evaluation/confirm-governed-frame/` observations were removed from the working tree and remain in git history at
`a16deeb5`. The link target resolves; no other edit. Same-context rewrite: a single factual sentence, read in place and
reconciled against the plan's D4 wording; no meaning change.

## 2.5 AE2: nothing depends on the files

On tip `dc70085a`: `./osgk-test` 92/92 pass; `./osgk-test --integration` 216 tests, 213 pass, 2 skipped, 1 fail (the same
`agent-action-runtime.test.mjs` module-resolution failure as the baseline); `openspec validate --all --strict` 26/26 pass;
`git diff --check a16deeb5 HEAD` clean. Results are identical to 1.1; no difference to explain.

## 3.1 AE3: branch alignment

Concurrent sessions completed other changes while this ran, so `main` moved (`dcd9b07b` → `e3edc3c1`). D3 was applied
against `main` at `dcd9b07b`, re-fetched immediately before.

1. `change/fix-confirmation-tool-error-status` (`14d0acdc`): `git merge-base --is-ancestor main <branch>` = **false**
   (`main` had a merge commit on top of it, from its own completion). D3 says stop and report, and take no action: no action
   taken. Its worktree has since been removed by its own lifecycle; the local branch ref remains at `14d0acdc`. Its content
   is already in `main`.
2. `change/scope-handoffs-and-number-sessions`: clean; backup `refs/backup/pre-align/change/scope-handoffs-and-number-sessions`
   = `7fcc0d7a`; `git merge --no-ff main` succeeded, new tip `f7a4393d`; `is-ancestor main` = true at that time; clean
   status. Not pushed. `main` has since advanced to `e3edc3c1` through other branches' completions, so the branch is now
   behind again (18 commits); that is the normal lifecycle catch-up, not a conflict.
3. `change/session-memory-admission`: tip was `10195abf` at D3 time (its completion session had already merged `main`).
   Clean; backup `refs/backup/pre-align/change/session-memory-admission` = `10195abf`; `git merge --no-ff main` reported
   "Already up to date"; no new commit; `is-ancestor main` = true at that time. `main` since merged it (`e3edc3c1`).
4. Roadmap branch `roadmap/owner-configured-models-toward-automated-lifecycle-handoffs`: `git rev-list --count main..<branch>`
   = 0; worktree clean including untracked files; backup `refs/backup/pre-align/roadmap/…` = `d50c6b75`; worktree
   removed and `git branch -d` deleted the branch (was `d50c6b75`). `git worktree list` no longer lists it.

Backup refs remain until the owner says they can go.

## Limitations

- No history, tag or release was changed; the repository is not smaller.
- Branch alignment is a point-in-time result and `main` keeps moving as other lifecycles complete.

## Change Review round 1

- **Checkpoint reviewed:** `bf787586` (baseline `36c9de26`). Entry: automatic from Change Execute. Coverage: `new`.
- **Stage 1 mode: waived isolated route.** The helper refused the isolated dispatch with `review-diff-unavailable`: the
  delivery diff is about 103 MB (899,519 deleted lines, 3,269 files). The owner replied "1" to run a context-integrated
  Stage 1 here instead. This is recorded as **waived**, not passed: no independent reviewer saw the delivery. Risk: shared
  context with the producer; mitigated because the deletion is mechanical and AE1 proves it exactly.
- **Stage 1 checks (no material finding):**
  - Non-deletion changes since the baseline are only `docs/testing.md`, this `evidence.md` and `tasks.md`.
  - The deletion is `D`-only, 3,266 paths, identical to D1 applied to the parent tree and to `a16deeb5` (AE1).
  - No code, test or script references the removed paths (`git grep` over `scripts`, `tests`, `.openspec-kit`). The
    only current-tree mention of `evaluation/confirm-governed-frame/` is the new docs sentence.
  - The `task25-direct-review.md` link still resolves; all 1,974 archived `.md` files, including 339 under `evidence/`, remain.
  - `skip_specs: true` still holds: no accepted behaviour changed and there are no deltas, so archive-applicability has nothing to check.
  - The one integration failure matches the baseline and is environmental.
  - Complexity: no added mechanism beyond the plan's script (kept outside the repo) and one docs sentence.
- **Stage 2:** no item to disposition. Delivery is acceptance-ready.
- **Noted for the owner (not defects):** `fix-confirmation-tool-error-status` was not merged (D3 step 1 stop rule: `main` is not
  its ancestor), and `scope-handoffs-and-number-sessions` is behind `main` again because `main` kept moving.

### Human Acceptance 1

**Result: passed** (owner words "approve and complete.", 2026-10-23, after review round 1; same checkpoint `50cbab4d`, with the isolated Stage 1 waiver and the limitations above disclosed). Requested observation: confirm the tree no longer holds the bulky archived evidence and the compact `.md`
records remain. Expected: `git ls-files | node ~/.cache/osgk-remove-archived-evidence/scope-a.mjs` prints nothing, and
`git show --name-status --no-renames --format= 06069b87` shows only `D`. Alternatives: accept, or request changes.

## Change Complete

- **Checkpoints:** accepted A = `ee1db883`; qualified default T = `e3edc3c1` (`origin/main` = local `main`, fetched);
  the plan's `a16deeb5` is an ancestor of both.
- **Roadmap:** standalone; no origin item, so the Status edit is a no-op and no roadmap file is written. No material
  Roadmap Develop input.
- **Practice archive** (`--target-ref e3edc3c1`): `passed`; whitespace checks clean; JSON saved outside the repository.
- **Real archive:** `openspec-native archive … --json --yes` archived to
  `openspec/changes/archive/2026-10-23-remove-archived-evidence-history`; `specsUpdated: false` (`skip_specs: true`).
  `--compare-synced` against the saved rehearsal: `passed`, no divergent paths. No warnings. The active change directory is gone.
- **Links:** the change holds no repository-relative Markdown link, so no rewrite was needed.
- **Limitations:** `main` has advanced since the scope-A definition at `a16deeb5`. Archived changes added after it, such as
  `2026-10-23-session-memory-admission/evidence/*.txt`, hold bulky files this change did not remove (it is a one-time cleanup,
  per the owner's decision 3a). The isolated Stage 1 waiver, the un-merged `fix-confirmation-tool-error-status` and the
  retained `refs/backup/pre-align/*` refs stay as recorded above.
