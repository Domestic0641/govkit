# Proposal

## Why

Agents executing governed changes sometimes run a formatter or fixer over a whole directory, then throw away every change except their own with commands such as `git status --short | grep -v … | xargs git checkout --`. On this host that revert pattern appears in 199 agent sessions, 197 of them in November 2026 (idea `guard-bulk-rewrite-commands`, research report 6). Git keeps no copy of what such a revert discards, so anyone else's uncommitted work in the worktree is lost silently. Nothing in the kit detects it today (research report 3).

## What Changes

- When `change.execute` starts, the kit records which files are already dirty in the change's worktree and stores a copy of each in Git's object store (`git hash-object -w`). No commit, no extra agent step.
- `--tick` and `tasks done` compare the worktree with that record and refuse when:
  - a file that was dirty at entry no longer matches its stored copy; the refusal prints the exact command that restores it;
  - a changed path is named neither in the design's files and state nor in the task evidence paths; the executor may continue by recording a reason.
- `build.coding` gains one sentence: run formatters, fixers and code-fix tools on explicit owned paths, never on a directory or the repository root.
- The kit stays tool-neutral: it requires and names no linter or formatter.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The change only refuses more cases than the accepted execution contract already allows.

## Impact

- `.openspec-kit/bin/lib/execute.mjs` (entry snapshot, tick and tasks-done refusals) and its test `.openspec-kit/bin/check-execute.mjs`.
- `.openspec-kit/framework.md` (`change.execute` card text for the new refusals, `build.coding` sentence), and the regenerated rendered copies the kit derives from it.
- Runtime cost under 0.2 s per check; no model tokens (research report 5).
