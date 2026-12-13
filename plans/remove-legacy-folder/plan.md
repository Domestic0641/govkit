# Plan: remove-legacy-folder
Items: old-kit-folder-removed
Risk: low: Reverting one commit restores every file, the check and the first clone show anything missed, and nothing that runs reads the copy.
Openness: low: One obvious answer: delete the copy and correct the four sentences that point at it.
Reach: low: One part which nothing uses: no command, check or test reads it, so removing it adds no reach.

## Parts affected
- `legacy/`: the whole copy of the old kit, 199 files, is deleted · used by: nothing that runs; the project's rules and introduction point at it
- `AGENTS.md`: the three places that name the copy are removed, so the rules a session loads stop sending it to a folder that is gone · used by: every session in this project
- `README.md`: the section that introduces the old kit, and the one sentence in "What is where" that names the copy, are removed · used by: a person reading the project
- Evidence read: research note 203, the source scan showing that no requirement, command, check or test reads the copy and that 27 files name a path inside it.

## Actions that need a yes
- none: the change stays on its own branch, and the merge and push are the ones the project's publishing setting gives completion, which are not on the list.

## Kit text proof
not applicable: no kit text changes. The sentences removed sit in the repository's own rules, outside the block the kit manages, and `govkit/text-limits.txt` has no entry for either file.

## Tasks

### 1. Delete the old kit's copy and take out the sentences that point at it
Realizes: old-kit-folder-removed
Read: `legacy/`, `AGENTS.md`, `README.md`, `govkit/text-limits.txt`, `govkit/bin/lib/config.mjs`, and the file list under `legacy/`
Actions: none
- 1.1 (no file): the old kit's copy is gone; `git rm -r legacy` deletes all 199 files and the tree holds nothing under `legacy/`.
- 1.2 `AGENTS.md`: the paragraph that calls the copy material rather than rules, and the sentence telling a session not to edit it, are gone.
- 1.3 `AGENTS.md`: the "What is where" bullet that gives the copy's two files as the old kit's normative text and commands is gone.
- 1.4 `AGENTS.md`: the closing sentence about which parts of the old kit were removed and what the copy keeps no longer points at a folder that is not there.
- 1.5 `README.md`: the section introducing the old kit is gone, since nothing of it is left in the project.
Proof: `test -z "$(git ls-files | grep '^legacy/')"` exits 0 (no file under `legacy/` is tracked), and `! grep -rn 'legacy/' AGENTS.md README.md` exits 0 (neither file names the copy).
Where: a worker
