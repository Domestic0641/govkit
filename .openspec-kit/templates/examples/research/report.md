# 1 · report · idea.intent / pursue now

<!-- Example (templates sitting, 2026-10-26): the supplied report recorded with the intent of the idea export-footnotes. A supplied report carries no outcome line; the answered report of 2026-11-04 for question 1 would carry `basis: answered` and `outcome: answered`. -->

entry: 1
kind: report
record: research
idea: export-footnotes
action: idea.intent
route: pursue now
date: 2026-11-03
session: planner-20261103-1
source: the note and the exported HTML the owner supplied
purpose: preserve the evidence that arrived with the idea, saying what it shows and does not
authority: none needed (evidence is not meaning)
base: 7c2e4a1
summary: the HTML export drops footnotes; the cause is open
basis: supplied

## Answers
The owner observed, on 2026-11-02 after the weekly publish, that the reading note of 30 October 2026 (`notes/2026-10-30-reading.md`) lost both of its footnotes in the HTML export. The note contains two references, `[^1]` and `[^2]`, and two definitions at the end of the file. The exported page, produced by `publish.sh` running `notebook export --format html --out site/notes/`, shows the reference markers as literal text and contains no footnote section. The owner supplied the note and the exported HTML; both are kept beside this report as `evidence/2026-11-03-reading-note.md` and `evidence/2026-11-03-reading-note.html`.

Observed: the two files above, and the command `publish.sh` ran, taken from the script. Inferred, not observed: that every note with footnotes is affected; the owner has published one such note so far.

What the evidence shows: the HTML export, as run on 2026-11-02 on the owner's machine, does not render Markdown footnotes. What it does not show: which component drops them (the renderer, its configuration, or a step in `publish.sh`), whether the PDF and text formats are affected, and whether the behaviour is new; the owner did not use footnotes before October. Confidence that the loss is real: high, from the files. Open: the cause, which research question 1 of the intent is for.

Sanitized: the note's text is the owner's own and contains no personal data; the site's path on the owner's machine is not recorded.

## Supersedes
none
