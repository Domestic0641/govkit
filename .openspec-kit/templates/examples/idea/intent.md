# version 3 · intent · idea.intent / pursue now

<!-- Example (templates sitting, 2026-10-26; revised 2026-10-27): the idea export-footnotes in the imagined project notebook, a command-line tool for Markdown notes. This is the entry as rewritten on 2026-12-01, when the owner returned to the idea after another change had delivered the pre-export check; the first version of 2026-11-03 (in the idea run) also carried that check. The summary line names the capability the objective concerns, so other ideas and the routing layer can find overlap without opening the body. -->

version: 3
kind: intent
record: idea
idea: export-footnotes
action: idea.intent
route: pursue now
date: 2026-12-01
session: planner-20261201-1
source: the intent of version 1, the sequence of 2026-11-04 and the archived change export-check
purpose: rewrite the objective to what remains after another change delivered the check
authority: owner, 2026-12-01, "Yes, that is what is left. Pursue now."
base: e5f3a02
summary: Keep Markdown footnotes in the HTML export of the notebook CLI (linked references, a Notes section at the end, footnote-free notes unchanged); concerns the export capability (spec `export`); touches the shared renderer configuration in notebook/export.py, its tests and docs/export.md; the pre-export check is delivered by change export-check and is out; for the owner's weekly publish; narrowed on the owner's return, about to be proposed as one change

## Objective
`notebook export --format html` keeps the footnotes of a note: each reference in the text links to its footnote and the footnotes appear at the end of the page. For the owner, who publishes a weekly reading note to a static site with `publish.sh`, and for anyone exporting notes that cite sources.

## Boundaries
Out: the plain-text format, which drops footnotes by design; the PDF format, which renders the HTML and so follows this change without work of its own; any change to how footnotes are written in notes. The pre-export syntax check that was item 2 of this idea's sequence is out: change `export-check` delivered it on 2026-11-27. Constraints: the renderer configuration in `notebook/export.py` is shared by every export format, so nothing may change the output of notes without footnotes. Assumption: the project keeps Python-Markdown as its renderer.

## Definition of done
1. Done 1: exporting a note that contains footnote references and definitions to HTML produces a page in which every reference is a link to its footnote and the footnote definitions appear once, at the end — observed by: check (a test the task names)
2. Done 2: the owner's weekly publish of the reading note of 30 October 2026 shows its two footnotes on the published page — observed by: owner
3. Done 3: a note without footnotes exports to HTML byte for byte as before the change — observed by: check (a test the task names)

## Measures of success
1. Success 1: exported notes with footnotes pass the site's HTML validation step in `publish.sh` — confirmed: at completion
2. Success 2: no footnote loss noticed in the weekly publish for four weeks after completion — confirmed: in real use

## Open questions
1. Question 1: which Markdown library renders the HTML export, and does it support footnotes without a new dependency? — now
2. Question 2: should the plain-text format carry footnotes as endnotes? — deferred (reopen when: the owner exports a note to text for a reader who needs the sources)

## Evidence at hand
The supplied report of 2026-11-03 in `ideas/export-footnotes/research.md`: the owner's observation of the lost footnotes in the 30 October reading note, with the input and the exported HTML.
