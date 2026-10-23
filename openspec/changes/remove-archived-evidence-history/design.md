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

### D3. Branch alignment

For each branch in the Context table, in order:

1. Require a clean status in its worktree. If it is dirty, stop that branch
   and report it.
2. Create `refs/backup/pre-align/<branch>` at the current tip.
3. In its worktree, run `git rebase main`, where local `main` equals
   `origin/main`. Re-fetch first, and record the tip if origin moved.
4. On conflict, run `git rebase --abort`, leave the branch at its original
   tip, report it and continue with the next branch. Resolving conflicts
   needs the owner.

Branches are not pushed. The backup refs stay until the owner says they can
go.

Rebasing onto `main`, not onto this change's tip, keeps the in-flight
branches independent of this unmerged change. After this change merges they
are one commit behind, which their normal rebase handles.

## Risks

- **Rebase conflicts** in the 41–47-commit-behind branches. Mitigation:
  abort and leave the branch unchanged, with a backup ref and an owner report.
- **Another session working in one of those worktrees.** Mitigation: the
  clean-status check. A rebase also changes that branch's unpushed commit
  IDs; its lifecycle requalifies on its next phase.
