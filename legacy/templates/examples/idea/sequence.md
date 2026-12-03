# version 2 · sequence · idea.propose-sequence / sequence written

<!-- Example (templates sitting, 2026-10-26; comment revised 2026-10-27): the sequence of the idea export-footnotes as approved on 2026-11-04. The idea then rested, with no record saying so; when the owner returned on 2026-12-01, item 2 had been delivered by the change export-check, the intent was rewritten to item 1 alone, and a sequencing decision replaced this sequence; the ledger records that, and this entry was then replaced, since the artifact carries no sequence entry for a single change; the commits keep it, and it is shown here as approved. -->

version: 2
kind: sequence
record: idea
idea: export-footnotes
action: idea.propose-sequence
route: sequence written
date: 2026-11-04
session: planner-20261104-1
source: the approved intent and the research report for question 1
purpose: record the minimum viable sequence of changes that reaches the objective, in dependency order
authority: owner, 2026-11-04, "Two items in that order, start with the footnotes. Go on to propose."
base: 7c2e4a1
summary: two items, footnotes first; item 1 chosen to start

## Roadmap objective
For the owner publishing notes to a static site: HTML export that neither loses what a note says nor surprises the author, starting with footnotes. Out: the plain-text format, changes to the note syntax, the site generator itself.

## Evidence and constraints
From the supplied report of 2026-11-03: the 30 October reading note loses both footnotes in HTML; the references stay as literal text. From the answered report of 2026-11-04 (question 1): the renderer is Python-Markdown 3.7 with the extensions `tables` and `fenced_code` enabled in `notebook/export.py`; the library ships a `footnotes` extension, so no new dependency is needed. Constraint: the renderer configuration is shared by every format. Decision approved with the objective: the plain-text format stays as it is.

## Simpler alternative considered
One change that enables the footnotes extension and nothing else. Rejected as the whole sequence because the owner also wants to know, before publishing, when a note uses syntax the export does not carry; that is a different outcome with its own proof, and it needs the construct inventory the footnote work produces.

## Items

### 1. Footnotes in HTML export
result: a note with footnotes exports to HTML with linked references and a footnotes section at the end; notes without footnotes export unchanged.
scope: in: the renderer configuration and its tests, the export documentation. Out: the text format, the PDF format's own code (it renders the HTML).
real-use-scenario: the owner runs `publish.sh` on the 30 October reading note and sees both footnotes on the page.
depends-on: none. It comes first because it fixes the reported loss and establishes the list of constructs the export supports.
key-research-findings: report of 2026-11-04, question 1: the `footnotes` extension is built in and configurable; the shared configuration means a regression test for footnote-free notes is needed.
decisions: enable the built-in extension rather than pre-processing footnotes in the project's own code.
open-questions: the heading text of the footnotes section, to be settled at propose.

### 2. Pre-export check for unsupported syntax
result: `notebook export --check` lists, per note, the Markdown constructs the chosen format will not carry, and exits non-zero when there are any.
scope: in: the check command, the construct inventory per format, its documentation. Out: fixing the constructs it reports.
real-use-scenario: `publish.sh` runs the check before exporting and the owner sees a warning for a note that uses a definition list.
depends-on: item 1, for the inventory of constructs the HTML export supports. It comes second because the check is only truthful once the HTML export's supported set is settled.
key-research-findings: report of 2026-11-04, question 1: Python-Markdown exposes the enabled extensions, from which the supported set can be read rather than maintained by hand.
decisions: the check reads the supported set from the renderer configuration; no second list.
open-questions: whether the check runs by default in `publish.sh` or only when asked.

## Decisions and rejected paths
Enable the built-in extension rather than write a footnote pre-processor: the library's extension is maintained upstream and the project has no rendering code of its own to keep. Rejected: switching renderer to one with footnotes on by default, because every existing export would change.

## Revision triggers
A change of renderer; the owner exporting to text for readers who need the sources; the site generator rejecting the footnote markup the extension produces.

## Owner approval
"Two items in that order, start with the footnotes. Go on to propose." The owner chose to start with item 1.
