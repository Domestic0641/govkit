# 9 · acceptance · change.complete / archived

<!-- Example (templates sitting, 2026-10-26): the acceptance entry of the change export-footnotes, written at change.complete's one stop after the delivery review. -->

entry: 9
kind: acceptance
record: change-ledger
change: export-footnotes
action: change.complete
route: archived
date: 2026-12-04
session: planner-20261204-1
source: the delivery review's evidence (entry 8) and the owner's observation of done item 2
purpose: the owner's acceptance of each done item and approval of completion, in one ask
authority: owner, 2026-12-04, "Both footnotes are on the page, numbered and linked. Accepted; complete it."
base: 0b7a6e3
summary: accepted; success measure 2 pending until 2026-12-31

## Accepted
The owner accepted every done item of the intent, presented with the delivery review's evidence of 2026-12-03:

- Done 1 (footnote references linked, definitions once at the end): evidence from task 1's test `test_html_footnotes` at `d8e4f21`; accepted on the evidence.
- Done 2 (the 30 October reading note shows its two footnotes on the published page): marked for the owner's observation. The owner ran `publish.sh` on 2026-12-04 against the delivery at `d8e4f21` and observed both footnotes under the "Notes" heading, numbered and linked from the text. Accepted on the owner's observation.
- Done 3 (a note without footnotes exports unchanged): evidence from task 2's test at `d8e4f21`, with its corrected fixture; accepted on the evidence.

Success measure 1 (the site's HTML validation step passes on exported notes with footnotes): confirmed at completion by the owner's run of `publish.sh`, whose validation step reported no error. Success measure 2 (no footnote loss in the weekly publish for four weeks): recorded pending, to be confirmed or reopened after 2026-12-31. No sequence applies, so no realization question was asked.

## Delivery commit
`d8e4f21` on `change/export-footnotes`, reviewed by review.delivery at `0b7a6e3`.

## Approval
The owner's message of 2026-12-04 above: acceptance of the three done items and approval of completion, which covers integration into `main` and publication under the installed policy (push to the owner's remote; no pull request).
