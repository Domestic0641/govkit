# 9 · acceptance · change.complete / archived

<!-- Replacement drafted by the complete workflow (S2, change draft-complete-workflow, 2026-11-10; held item H-T3 of history/adopted-drafts/complete.mapping.md), from the kit's example: the `of`, `approved` and `realized` properties, the review's limitation given as written, the Realized section; the success measures moved to the completion entry. The acceptance entry of the change export-footnotes, written at change.complete's one stop after the delivery review. -->

entry: 9
kind: acceptance
record: change-ledger
change: export-footnotes
action: change.complete
route: archived
date: 2026-12-04
session: planner-20261204-1
source: the delivery review's evidence per done item (entry 8, its outcome-evidenced line) and the owner's observation of done item 2
purpose: the owner's acceptance of each done item and approval of completion, in one ask
authority: owner, 2026-12-04, "Both footnotes are on the page, numbered and linked. Accepted; complete it."
base: 0b7a6e3
summary: accepted, done item 2 on the owner's observation; completion approved
of: entry 8 (review.delivery, the outcome-evidenced line); entries 4, 5, 6 (evidence)
approved: yes
realized: not asked

## Accepted
The owner accepted every done item of the intent, presented with the delivery review's evidence of 2026-12-03 (entry 8):

- Done 1 (footnote references linked, definitions once at the end): accepted on the evidence, task 1's test `test_html_footnotes` at `d8e4f21` (entry 4).
- Done 2 (the 30 October reading note shows its two footnotes on the published page): marked for the owner's observation. The owner ran `publish.sh` on 2026-12-04 against the delivery at `d8e4f21` and observed both footnotes under the "Notes" heading, numbered and linked from the text. Accepted on the owner's observation.
- Done 3 (a note without footnotes exports unchanged): accepted on the evidence, task 2's test at `d8e4f21` with its corrected fixture (entry 5).

The review recorded one limitation, given here as it wrote it: the PDF format was not exported; the design says it renders the HTML and the delivery did not touch it. No waiver was recorded.

## Delivery commit
`d8e4f21` on `change/export-footnotes`, passed by review.delivery (entry 8, committed at `0b7a6e3`).

## Approval
The owner's message of 2026-12-04 above: acceptance of the three done items and approval of completion, which covers the archive, integration into `main`, and publication and cleanup under the installed policy (push to the owner's remote; no pull request). No waiver or resolution was asked.

## Realized
Not asked: the change is a single change and no sequence applies.
