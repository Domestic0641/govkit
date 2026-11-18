# 10 · completion · change.complete / archived

<!-- Replacement drafted by the complete workflow (S2, change draft-complete-workflow, 2026-11-10; held item H-T4 of history/adopted-drafts/complete.mapping.md), from the kit's example: the entry is written before the archived route's commit, so it names neither that commit nor the merge and records no publication or cleanup result (departure D3); the archive is made on the change branch before integration, not on the default after a fast-forward; the `pending` property and the Success measures section. The completion entry of the change export-footnotes. The change is a single change, so no item becomes delivered by this entry; for a sequence item this entry's existence would be what makes the item delivered. -->

entry: 10
kind: completion
record: change-ledger
change: export-footnotes
action: change.complete
route: archived
date: 2026-12-04
session: planner-20261204-1
source: the accepted delivery (entry 9), the practice archive and the archive
purpose: record what the archive did and what integration is given, before the route's commit
authority: owner, 2026-12-04, "Both footnotes are on the page, numbered and linked. Accepted; complete it." (the acceptance entry of the same day)
base: 0b7a6e3
summary: archived, specs synchronized, pre-integration check: none declared; success measure 2 pending
pending: 2

## Binding and checkpoints
Repository `notebook`, change `export-footnotes`, branch `change/export-footnotes` at `0b7a6e3` at entry, worktree `.worktrees/export-footnotes`. Checkpoints the result relied on: the plan at `4a1c9e7` (review.planning, 2026-12-02); the delivery at `d8e4f21`, passed by review.delivery (entry 8); the acceptance of 2026-12-04 (entry 9); `main` at `6c0d2b8`, read for the practice archive and again for the last pre-integration check, unchanged between them.

## Practice archive and corrections
`openspec-archive-rehearsal` against `main` at `6c0d2b8`: passed, raw whitespace check clean, no finding labelled; the specs it produced on the merged tree and on `main`'s own specs are the same. No correction was needed and no default update was taken. No invocation error.

## Archive
The archive moved the change to `openspec/changes/archive/2026-12-04-export-footnotes/`, this ledger with it. Synchronization: capability `export`, in `openspec/specs/export/spec.md`: one requirement added ("Footnotes in HTML export", two scenarios) and one scenario added under "HTML export of plain notes"; nothing modified, removed, renamed or retired. The real specs match the practice archive's saved result. Links: the change's folder held three relative links, all to targets inside the folder, which resolve unchanged from the archived location; no incoming link or executable dependency named the active path; no rewrite was needed. Strict validation passed after the archive; the final tree checked clean against `main`.

## Pre-integration check
pre-integration check: none declared

## Integration
Given to the route's command: target `main` at `6c0d2b8`, publishing mode under the installed policy (push on completion, no pull request). The merge, the push and the cleanup follow this entry's commit and are not recorded here.

## Success measures
- Measure 1 (the site's HTML validation step passes on exported notes with footnotes): confirmed, by the owner's run of `publish.sh` on 2026-12-04, whose validation step reported no error.
- Measure 2 (no footnote loss in the weekly publish for four weeks): pending; four weekly publishes will show it, read after 2026-12-31, then confirmed or reopened.

## Recovery
Not applicable; no blocked stop preceded this entry.
