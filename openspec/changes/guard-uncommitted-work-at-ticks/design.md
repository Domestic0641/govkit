# Design

## Context

Idea `guard-bulk-rewrite-commands` (intent v1; research reports 1–7; sequencing decision entries 2 and 6). Each change has its own worktree, but parallel units and the owner can still leave uncommitted work there. `change.execute` already refuses unverified ticks in `.openspec-kit/bin/lib/execute.mjs`, tested by `.openspec-kit/bin/check-execute.mjs`. Established practice: lint-staged and pre-commit scope fixers to staged files; lint-staged stashes and Aider commits dirty work before automated edits (report 7).

## Goals / Non-Goals

**Goals:**
- Pre-existing uncommitted work in a change worktree can no longer be changed or discarded unnoticed during execution, and can always be restored.
- Changes outside the work's owned paths are caught at each tick and before the checkpoint commit.
- Agents are told to scope wide-rewriting tools to explicit paths.

**Non-Goals:**
- Requiring, choosing or configuring any linter or formatter; repo-wide lint cleanup.
- Harness hooks that intercept shell commands (deferred, research question 3).
- Optional formatter declaration and project format guidance (done items 4 and 5, dropped by the owner).

## Decisions

1. **Backup with `git hash-object -w` at entry.** Stores each dirty file's content as a blob; restore is `git cat-file blob <id> > <path>`. Rejected: `git stash` (changes the worktree), an automatic commit like Aider (adds history the executor did not make), rule text only (unenforced; owner asked for a mechanical solution).
2. **Snapshot record in the change's own runtime state**, beside the existing execute state, never committed.
3. **Refusal on touched dirt is hard**: the executor restores or the owner decides. The refusal names each path and its restore command.
4. **Scope refusal can be passed with a recorded reason**, because the design's file list is prose and may miss a legitimate file; a hard stop would block real work. Owned paths are the design's "files and state it may change" plus the task evidence paths.
5. **One sentence in `build.coding`**, nothing more in the rules.

Specification impact: none

Files and state it may change: `.openspec-kit/bin/lib/execute.mjs`, `.openspec-kit/bin/check-execute.mjs`, `.openspec-kit/framework.md`, the files the kit regenerates from `framework.md` (rendered cards and the AGENTS.md rule block), `docs/` entries that list execute refusals, and this change's folder.

Documentation result: the `change.execute` card names both new refusals and how to answer them; `build.coding` carries the scoping sentence.

## Execution direction

none

## Effect envelope

Local delivery only: editing, building, testing and recording inside the paths above, in this repository on this host. No Windows host, no publication, no external, production, destructive, private-data or permission-changing effect.

## Risks / Trade-offs

- False scope refusals cost the executor one recorded reason each; frequency unknown. Reconsider (make it a warning) if they prove common.
- Detection happens at ticks, not at the moment of the revert; the stored copy makes recovery possible in between.
- Blobs written at entry are unreferenced and pruned by Git's normal expiry (two weeks by default); a change executed over a longer gap loses the backup. Accepted.

## Owner answers

approval: answered: "Approve"
done item 4: dropped
done item 5: dropped

## Self-check

Checked against the list in `what-solution`: (a) justified by reports 3, 5–7; (b) baseline of rule text only considered and rejected; no sequence; (c) no other ideas or active changes, no proposed ideas, `active-change-paths` shows no overlap; (d) done 1 via the `build.coding` sentence plus the mechanical snapshot (the kit records status itself rather than telling agents to), done 2 via the printed exact-path restore and the hard refusal, done 3 via the scope refusal at ticks and tasks done (it stops for a recorded reason rather than strictly for the owner, as presented); nice-to-haves dropped; (e) tests tied to the refusals; (f) one change; (g) envelope local only; (h) plain language. Uncertain: exact storage location of the snapshot, settled at change.write. Differs from the approval: decision 2, the snapshot location, and the blob-expiry risk are detail not spoken at the stop; no change of meaning.
