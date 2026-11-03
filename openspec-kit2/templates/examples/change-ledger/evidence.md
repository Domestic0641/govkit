# 5 · evidence · change.execute / tasks done

<!-- Example (templates sitting, 2026-10-26): the evidence entry for task 2 of the change export-footnotes, the one task whose first run failed and was corrected under rule recovery.bounded; the failed run is preserved. The entries for tasks 1 and 3 and for the owner's done item 2 are in the change-ledger run. -->

entry: 5
kind: evidence
record: change-ledger
change: export-footnotes
action: change.execute
route: tasks done
date: 2026-12-03
session: executor-20261203-1
source: task 2 and the golden-file test it names
purpose: prove done item 3 (notes without footnotes unchanged)
authority: owner, 2026-12-02, "Execute now, local only as approved." (the execution approval recorded on the review entry of 2026-12-02)
base: 4a1c9e7
summary: failed once (fixture line endings), corrected, passed at d8e4f21

## Number
Task 2 (tasks entry, `openspec/changes/export-footnotes/tasks.md`), proving done item 3 of the intent.

## Claim
A note without footnotes exports to HTML byte for byte as before the change: the golden file produced at `4a1c9e7`, before the renderer configuration changed, equals the output after it.

## Command or observation
`python -m pytest tests/test_export.py::test_html_without_footnotes_unchanged -q`, in the change's worktree on branch `change/export-footnotes`. The golden file `tests/fixtures/plain-note.html` was generated at `4a1c9e7` with the unchanged configuration and committed before the extension was enabled, so that the comparison is against the old output and not against itself.

## Result
First run, at `c3b7e90`: failed. The comparison reported a difference on every line. Cause established before any retry: the fixture had been written with CRLF line endings by the editor, while the renderer emits LF; the renderer output was unchanged. Correction, within the task's scope and leaving the claim and the renderer untouched: the fixture rewritten with LF endings and a `.gitattributes` line `tests/fixtures/*.html text eol=lf` added so it stays that way; the reason recorded here. Second run, at `d8e4f21`: passed, 1 test in 0.4 s. The failed run's output is kept as `evidence/task-2-run-1.txt` in the change folder, unchanged. Claim supported within tested conditions: one plain note of 40 lines with headings, a table and a fenced code block.

## Path or commit
`tests/test_export.py` and `tests/fixtures/plain-note.html` at `d8e4f21` on `change/export-footnotes`; the failed run at `c3b7e90`.

## Limitation
One fixture note; it does not exercise every Markdown construct the export supports. The construct list is `export-check`'s, and this test does not read it.

## Verification
Pass. The result was checked against task 2 and its proof after the second run at `d8e4f21`: the claim holds within the tested conditions, and the failed first run is preserved as recorded under Result.
