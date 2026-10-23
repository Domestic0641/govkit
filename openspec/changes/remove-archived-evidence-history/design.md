# Design

## Context

- `main` = `origin/main` = `a16deeb5ba447ad93e958d01704a51b8cce9a0af`.
- Linked worktrees for the four unpushed branches:

| Branch | Worktree |
|---|---|
| `change/fix-confirmation-tool-error-status` | `/home/ubuntu/.paseo/worktrees/2zzjpg1o/fix-confirmation-tool-error-status` |
| `change/scope-handoffs-and-number-sessions` | `/home/ubuntu/.paseo/worktrees/2zzjpg1o/scope-handoffs-and-number-sessions` |
| `change/session-memory-admission` | `/home/ubuntu/.paseo/worktrees/2zzjpg1o/session-memory-admission` |
| `roadmap/owner-configured-models-toward-automated-lifecycle-handoffs` | `/home/ubuntu/Dev/osgk-roadmap-owner-configured-models-toward-automated-lifecycle-handoffs` |

- 34 GitHub releases are immutable. This change touches no tag or release.

## Decisions

### D1. Scope A path rule

A tracked path `P` in the tree is in scope A when any of these holds:

1. `P` starts with `evaluation/`.
2. `P` starts with `openspec/changes/archive/<dated-name>/` and its path below
   that directory matches one of:
   - a path segment `evidence/`, and `P` does not end in `.md`;
   - a path segment `support/` or `planning-support/`, and `P` ends in
     `.json`;
   - `P` ends in `.jsonl`, `.log` or `.html`.

Never in scope:
- any other path, notably
  `.openspec-kit/docs/generated/governance-actions.html`;
- any `.md` file under `openspec/changes/archive/`;
- any active change.

A kept `.md` file inside an `evidence/` directory stays. An example is
`…/2026-10-10-confirm-governed-frame/evidence/task25-direct-review.md`,
linked from `docs/testing.md`.

The rule is implemented as a small Node script. It reads `git ls-files`
paths on stdin and prints the scope-A paths. The script lives outside the
repository (`~/.cache/osgk-remove-archived-evidence/scope-a.mjs`), and its
source is copied verbatim into `evidence.md`.

### D2. Deletion

Run `git ls-files | node scope-a.mjs | git rm --quiet --pathspec-from-file=-`,
then make one commit:

```
execute: remove archived bulky evidence (scope A)
```

The evidence records go in a separate commit. Directories that become empty
disappear automatically.

### D3. Branch alignment (no rewrite)

First re-fetch, and require local `main` = `origin/main`. Then, in each
branch's worktree:

1. **`change/fix-confirmation-tool-error-status`:** skip it, and record
   `git merge-base --is-ancestor main <branch>` = true. If that check is
   false, stop and report; do not act.
2. **`change/scope-handoffs-and-number-sessions`**, then
   **`change/session-memory-admission`:**
   - Require a clean status. If dirty, stop that branch.
   - Create `refs/backup/pre-align/<branch>`.
   - Run `git merge --no-ff main -m "Merge main into <branch>"`.
   - On conflict, run `git merge --abort`, report it and continue with the
     next branch.
   - Do not push.
3. **`roadmap/owner-configured-models-toward-automated-lifecycle-handoffs`:**
   - Require `git rev-list --count main..<branch>` = 0.
   - Require a clean worktree, with no untracked files.
   - If either check fails, stop and report.
   - Otherwise create `refs/backup/pre-align/<branch>`, run `git worktree
     remove <path>` and then `git branch -d <branch>`.

The backup refs stay until the owner says they can go.

### D4. Documentation note

Add one sentence to `docs/testing.md` after the `task25-direct-review.md`
link (around line 158). It says the record's linked
`evaluation/confirm-governed-frame/` observations were removed from the
working tree and remain in git history at commit `a16deeb5`. No other edit
to the file.

## Risks

- **Merge conflicts** in the branches that are 41–47 commits behind.
  Mitigation: abort, leave the branch unchanged, report to the owner.
- **Another session working in one of those worktrees.** Mitigation: the
  clean-status check.
- No existing commit is rewritten, so no reviewed checkpoint changes.
