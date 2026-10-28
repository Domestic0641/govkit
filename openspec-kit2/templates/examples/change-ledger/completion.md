# 10 · completion · change.complete / archived

<!-- Example (templates sitting, 2026-10-26): the completion entry of the change export-footnotes. The change is a single change, so no item becomes delivered by this entry; for a sequence item this entry's existence would be what makes the item delivered. -->

entry: 10
kind: completion
record: change-ledger
change: export-footnotes
action: change.complete
route: archived
date: 2026-12-04
session: planner-20261204-1
source: the accepted delivery (entry 9)
purpose: integrate, publish, archive and clean up, and record the facts recovery would need
authority: owner, 2026-12-04, "Both footnotes are on the page, numbered and linked. Accepted; complete it." (the acceptance entry of the same day)
base: 0b7a6e3
summary: merged e9c2a15, archived 1f6b3d7, pushed, clean

## Binding and checkpoints
Repository `notebook`, change `export-footnotes`, branch `change/export-footnotes` at `d8e4f21` at entry, worktree `.worktrees/export-footnotes`. Checkpoints the result relied on: the plan at `4a1c9e7` (review.planning, 2026-12-02); the delivery at `d8e4f21` (review.delivery, `0b7a6e3`, 2026-12-03); the acceptance of 2026-12-04. Success measure 2 is pending until 2026-12-31.

## Archive
`openspec archive export-footnotes` run after the merge: the change moved to `openspec/changes/archive/2026-12-04-export-footnotes/`, this ledger with it. Synchronization: the delta merged into `openspec/specs/export/spec.md`; one requirement added ("Footnotes in HTML export", two scenarios) and one scenario added under "HTML export of plain notes"; the rehearsal of 2026-12-03 and the actual archive produced the same spec text. Archive commit `1f6b3d7` on `main`.

## Integration
`change/export-footnotes` merged into `main` by fast-forward at `e9c2a15`; the merge included the three tasks' commits and nothing else (`git diff --stat 4a1c9e7..d8e4f21` showed the five files the design listed and `.gitattributes`). The worktree was clean before the merge.

## Publication
`main` pushed to the owner's remote at `1f6b3d7` under the installed policy (push on completion, no pull request). The remote reported the same tip.

## Cleanup
Worktree `.worktrees/export-footnotes` removed; branch `change/export-footnotes` deleted locally after the merge was verified; no remote branch existed. `git status` on `main` clean at `1f6b3d7`.

## Recovery
Not applicable; the stop was normal.
