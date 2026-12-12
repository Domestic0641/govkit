# Delete the old kit's copy from the project

## Why
The project keeps a whole copy of the old kit that nothing runs: 199 files, 7.8 MB, the largest thing in the folder that no requirement names. Every clone, backup and bundle carries it, and the owner has asked for it to go.

## Contributes to
- distribution: it takes out a copy of the old kit that moving a project from the old kit does not read, leaving the kit's own files as the only thing the project carries.
- Objective: Cost — the project stops carrying 7.8 MB and 199 files that nothing uses, in every clone and every backup.

## What changes
- The old kit's copy is gone from the project; no agent working here can read it.
- The rules a session loads and the introduction no longer describe it or point at it.
- Everything else behaves as before: no command, check or test read it.
- A new clone or backup carries 7.8 MB less in its working tree, while old commits still hold the copy.

## Why this is the least
Deleting the copy and correcting the four sentences that point at it is the whole of what was asked. A smaller version would leave the sentences dangling; a larger one would rewrite history and change every commit, tag and clone.

## You will see
- The `legacy/` folder is absent from the project.
- The rules file and the introduction no longer mention it.
- The project's check still passes.

## Not included
- Rewriting history, so old commits, branches and the 104 tags keep the copy.
- Removing the move skill, its tests or the requirement that describes moving a project from the old kit.
- Changing any requirement: none names the copy.

## Depends on
none

## Capability: distribution
No requirement changes: the old kit's copy is material kept for reference, no requirement of distribution names it, and moving a project reads the old kit from the project being moved.

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-12
- session: 01a26a99-ae52-71bd-b4af-de1112027910
- authority: Do it now but as an in context simple path, using deepseek only.
- base: 47cfcb7650098f27c77d6f22efb70058689e7102
- summary: Delete the old kit's copy from the project and correct the four sentences that point at it
- status: wanted
- note:
