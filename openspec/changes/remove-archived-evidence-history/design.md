# Design

## Context

- Repository: `/home/ubuntu/Dev/openspec-governance-kit` (main clone), origin
  `github.com` repository used by `scripts/release.mjs`.
- `main` = `origin/main` = `a16deeb5ba447ad93e958d01704a51b8cce9a0af`, about
  3,439 commits. Pack 53 MiB.
- Origin branches: `main`, `change/proportional-fresh-context-review-routing`
  (8 commits ahead of `main`), `change/require-live-agent-behaviour-checks`
  (merged), `archive/change/collect-agent-session-telemetry`. Origin tags: 64
  `v*` tags, `v0.3.0` to `v2.3.5`. `v2.3.5` is a lightweight tag on
  `25154c6bb07e9898d3e128a3fb0a20e59fa5d1d6`.
- Local: about 40 `change/*`, `archive/*` and `roadmap/*` branches, most
  already merged. There are six linked worktrees (D6), three stash entries
  and backup ref `refs/backup/pre-align-local-main`.
- Unpushed in-flight branches: `change/fix-confirmation-tool-error-status`,
  `change/scope-handoffs-and-number-sessions`,
  `change/session-memory-admission` and
  `roadmap/owner-configured-models-toward-automated-lifecycle-handoffs`.
- Tools: `git filter-branch` is available. `git filter-repo` is not
  installed, and installing it is out of scope.

## Decisions

### D1. Scope A path rule

A path `P` is in scope A when any of these holds:

1. `P` starts with `evaluation/`.
2. `P` lies inside an **archived change directory** and its path below that
   directory matches one of:
   - a path segment `evidence/`, and `P` does not end in `.md`;
   - a path segment `support/` or `planning-support/`, and `P` ends in
     `.json`;
   - `P` ends in `.jsonl`, `.log` or `.html`.

An **archived change directory** is either
`openspec/changes/archive/<dated-name>/`, or the pre-archive location
`openspec/changes/<name>/` where `<name>` is the `<dated-name>` minus its
`YYYY-MM-DD-` prefix for some directory present under
`openspec/changes/archive/` at the rewrite snapshot's `main` tip. This makes
a change's evidence leave history from its active period as well, not just
after archiving.

Never in scope:
- any path outside these two roots, notably
  `.openspec-kit/docs/generated/governance-actions.html`;
- any `.md` file in an archived change directory, except under
  `evaluation/`;
- any active change whose name is not archived on `main`, including the
  in-flight branches' own changes and this change.

Rule 2 is applied to paths, not to directory trees. A kept `.md` file inside
an `evidence/` directory (for example
`…/2026-10-10-confirm-governed-frame/evidence/task25-direct-review.md`, linked
from `docs/testing.md`) survives.

The rule is implemented once as a small Node script, used both by the dry run
(AE1) and by the index filter. The script lives outside the repository in the
scratch directory, with a copy recorded in `evidence.md`. It takes `git
ls-files` paths on stdin and prints the scope-A paths. The archived-name list
is computed once from the snapshot `main` tip and passed in as a file.

### D2. Rewrite method

`git filter-branch` runs in a scratch clone:

```
git filter-branch --index-filter '<list scope-A paths> | git rm --cached --quiet --ignore-unmatch --pathspec-from-file=- ' \
  --tag-name-filter cat -- --branches --tags
```

- No `--prune-empty`. Commits that become empty are kept, so the old→new map
  is 1:1 and every message is preserved.
- Authors, committers, dates and messages are unchanged.
- `refs/original/*` is written by filter-branch. It is kept in the scratch
  clone until verification passes, then deleted there before `gc`.
- If the index filter is too slow (more than about 2 hours), stop and report.
  Do not switch tools.

### D3. Placement and backups

- **Backup mirror:** `git clone --mirror <origin URL>
  ~/Dev/osgk-history-backup-origin.git`, plus `git clone --mirror
  /home/ubuntu/Dev/openspec-governance-kit
  ~/Dev/osgk-history-backup-local.git` for local-only refs. Both are kept until
  the owner says otherwise.
- **Scratch:** `git clone --mirror /home/ubuntu/Dev/openspec-governance-kit
  ~/Dev/osgk-history-rewrite.git`. Fetch every origin branch into it as
  `refs/heads/<name>` when it has no local branch of the same name, or verify
  that the local branch equals the origin branch. If a local branch differs
  from its origin branch without being a strict descendant, stop.
- **Ref set:** all `refs/heads/*` plus `refs/tags/v2.3.5`. Before filtering,
  delete the other 63 `v*` tags in the scratch clone. Leave `refs/stash`,
  `refs/backup/*` and remote-tracking refs out of the scratch clone.
- **Snapshot point:** the executor first commits all pre-rewrite records on
  this change branch and records its tip as `S`. After the snapshot, only this
  change branch may gain commits, and only its own evidence records. D6
  carries them over with `git rebase --onto <rewritten S> S`. If any other
  branch or origin ref moves between the snapshot and the push, stop and
  resnapshot.
- The live checkouts are not modified before Owner Gate 1.

### D4. Verification (AE2)

In the scratch clone, for each ref, compare old (`refs/original/…`) and new:
- `git rev-list --count` is equal;
- `git log --format='%an%ae%ad%cn%ce%cd%B'` is equal;
- `git diff --name-only old new` lists only scope-A paths, checked with the D1
  script.

Then delete `refs/original/*`, expire reflogs, run `gc --prune=now
--aggressive`, and confirm that `git rev-list --objects --all` lists no path
that the D1 script selects. Also record `count-objects -vH` before and after.
Build the old→new map from `refs/original` before deleting it. Store it in
the scratch directory, and record the ref-level map plus the map's location
and size in `evidence.md`.

### D5. Push (after Owner Gate 1 only)

From the scratch clone, with `--force-with-lease=<ref>:<old origin SHA>`
on every ref:

- `main`;
- `change/proportional-fresh-context-review-routing`;
- `change/require-live-agent-behaviour-checks`;
- `archive/change/collect-agent-session-telemetry`;
- this change's branch, only if it is on origin by then.

Delete the 63 remote tags with one `git push origin --delete <tags…>`. Push
`v2.3.5` with `--force`. The tag stays lightweight. No other ref is pushed,
because unpushed local branches stay unpushed. A rejected lease or a
protected-branch rejection stops the push. Already-pushed refs are left as
they are and reported, and the owner decides whether to roll back from the
backup mirror.

### D6. Alignment (after a successful push)

First, in the main clone:
1. Create `refs/backup/pre-rewrite/<branch>` for every local branch.
2. Install every rewritten branch ref from the scratch clone with `git fetch
   ~/Dev/osgk-history-rewrite.git '+refs/heads/*:refs/heads/*'`. A branch
   checked out in a worktree is refused by git, so fetch those into
   `refs/rewrite/*` and handle them per worktree.
3. Run `git fetch --prune --prune-tags origin` and delete local tags not on
   origin.

Then per checkout:

| Checkout | Branch | Action |
|---|---|---|
| `/home/ubuntu/Dev/openspec-governance-kit` | `main` | `git reset --keep origin/main` (the untracked `dist/` is preserved) |
| `…/worktrees/2zzjpg1o/require-live-agent-behaviour-checks` | merged | `git reset --keep` to its rewritten ref |
| `…/worktrees/2zzjpg1o/remove-archived-evidence-history` | this change | `git rebase --onto <rewritten S> S` (carries over the post-snapshot evidence commits) |
| `…/fix-confirmation-tool-error-status` | unpushed | reset to its rewritten ref, then `git rebase origin/main` |
| `…/scope-handoffs-and-number-sessions` | unpushed | as above |
| `…/session-memory-admission` | unpushed | as above |
| `/home/ubuntu/Dev/osgk-roadmap-owner-configured-models-toward-automated-lifecycle-handoffs` | unpushed roadmap | as above (it has 0 own commits, so the rebase is a fast-forward) |
| (no worktree) `change/proportional-fresh-context-review-routing` | on origin | installed from the scratch clone; `git rebase origin/main` in a temporary worktree; push with `--force-with-lease` only if Owner Gate 1 named it |

- Before touching each worktree, require a clean status. A dirty worktree
  stops that row.
- A rebase conflict runs `git rebase --abort`, leaves the rewritten,
  un-rebased branch in place and reports the conflict to the owner. The other
  rows continue.
- Local merged branches without a worktree are only re-pointed by step 2.
- Stash entries and `refs/backup/*` still reach old objects. They stay until
  the owner instructs cleanup after acceptance (D7).

### D7. Cleanup

After Human Acceptance 1, and only on a separate owner instruction:
- delete `refs/backup/pre-rewrite/*`, `refs/backup/pre-align-local-main`, the
  scratch clone and the backup mirrors;
- run `git reflog expire --expire=now --all && git gc --prune=now` in the
  main clone.

The stash entries are the owner's. List them and leave them.

### D8. Other clones

`evidence.md` records a short reset runbook for any clone outside D6:
1. `git fetch --prune --prune-tags --force`;
2. `git reset --keep origin/<branch>` per branch, or rebase local work;
3. never push from a clone that still has old history.

This change runs nothing on Windows hosts.

## Risks and trade-offs

- **Irreversible on origin** apart from the backup mirror. Mitigation: AE1,
  AE2, Owner Gate 1, the lease push and the backup mirrors.
- **filter-branch speed.** It runs `git ls-files` plus Node per commit, which
  was judged acceptable for about 3,500 commits. Abort above about 2 hours
  (D2).
- **Dangling citations** to commit IDs and removed paths are accepted.
- **Relied-upon-checkpoint rule:** waived by the owner for this operation;
  recorded as waived.
