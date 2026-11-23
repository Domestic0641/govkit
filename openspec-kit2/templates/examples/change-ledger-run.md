# Change ledger · change export-footnotes · `openspec/changes/export-footnotes/ledger.md`

<!-- Replacement drafted by the review workflow (S2, change draft-review-workflow): every review entry carries the `of` property and every line opens with its own `of:` line (HANDOFF §c item 7); the delivery review's one line became three, for its three review steps. Edited by the execute workflow (S2, change draft-execute-workflow, 2026-11-09; held item H-T4 of history/adopted-drafts/execute.mapping.md): the three evidence entries carry the `task` and `outcome` properties and a Verification section each, into which the separate verify-units review entry (the old entry 7) is folded (A3 answer (6)); entry 7 is now the pre-integration check's evidence entry, written by the tasks done route's command; the delivery review's references follow. Edited by the complete workflow (S2, change draft-complete-workflow, 2026-11-10; held item H-T5 of history/adopted-drafts/complete.mapping.md): entries 9 and 10 replaced by the drafted single examples (the acceptance entry's `of`, `approved` and `realized`; the completion entry written before the archived route's commit, with `pending` and no publication or cleanup result); no entry was renumbered. Otherwise the templates sitting's example, unchanged. -->
<!-- Example run (templates sitting, 2026-10-26). The whole change ledger of the imagined change export-footnotes in the project notebook, every entry kind in the order the actions wrote it: origin (change.propose), review (change.write's self-check), review (review.planning, isolated, with the start of execution), three evidence entries with their Verification sections and the evidence entry of the tests run before the delivery commit (change.execute), review (review.delivery, isolated), acceptance and completion (change.complete). Each entry carries the header the helper writes, then its properties, then its body in the template's shape. The single examples under templates/examples/change-ledger/ are these entries where the kinds coincide. The review.planning entry's lines are labelled with review.planning's step labels (owner, 2026-10-27). -->

---

# 1 · origin · change.propose / meaning written

entry: 1
kind: origin
record: change-ledger
change: export-footnotes
action: change.propose
route: meaning written
date: 2026-12-02
session: planner-20261202-1
source: the idea's records at a6c91d2 (intent, reports, sequencing decision)
purpose: bind the change to the idea it came from and record what it inherits
authority: owner, 2026-12-02, "Approve the meaning as presented. Start now."
base: e5f3a02
summary: single change from idea export-footnotes; no sequence item

## Idea
`export-footnotes` on the `ideas` branch, read at `a6c91d2` (2026-12-02): the intent as rewritten on 2026-12-01, the supplied report of 2026-11-03, the answered report of 2026-11-04, the sequencing decision of 2026-12-01. The change links back to the idea here; the idea's records stay where they are.

## Roadmap item
none. A single change by the sequencing decision of 2026-12-01: the sequence of 2026-11-04 was superseded when its second item was delivered by change `export-check`. Inherited from the idea: the decision to enable the built-in `footnotes` extension with the section heading "Notes"; the constraint that the renderer configuration is shared by every export format; the predecessor evidence that `export-check` reads the enabled extensions from that configuration, so enabling one more extension is visible to the check without work here.

---

# 2 · review · change.write / plan written

entry: 2
kind: review
record: change-ledger
change: export-footnotes
action: change.write
route: plan written
date: 2026-12-02
session: planner-20261202-1
source: the specs and tasks written at 4a1c9e7, against the proposal and design at 2f7d8c4
purpose: the writer's own check that the plan carries the approved meaning, before the independent review
authority: owner, 2026-12-02, "Approve the meaning as presented. Start now." (the meaning approval; the plan needs no approval of its own)
base: 2f7d8c4
summary: corrected once (task 3's proof); pass after the correction
subject: specs and tasks
coverage: new
rigor: Focused
result: corrected
of: change › specs v1, tasks v1, drafts v1; change › proposal v1, design v1; idea › intent v3

## Coverage and rigor
Reviewed: the specs delta and the tasks written at `4a1c9e7` on `change/export-footnotes`, with the drafted documentation in the change folder, against the proposal and design at `2f7d8c4`. Coverage new: the first plan of this change. Rigor Focused, consumed from the planning reviews' classification: one module, shared renderer configuration, no existing export tests. Round 1.

## Isolation
none. change.write's review step is a self-check, never isolated; the independent review is review.planning's.

## Lines

### review-plan-fidelity · the written specs, tasks and drafted documents
of: change › specs v1, tasks v1, drafts v1 against proposal v1, design v1; idea › intent v3
Checked at `4a1c9e7`. Reference: `change › proposal` and `design` at `2f7d8c4`, `idea › intent` (done items 1 to 3), rules `planning.outcome-fidelity`, `docs.one-owner`. Result: corrected, attempt 1. Found: task 3's proof read "documentation reviewed" without naming the document or what would be checked. Changed: the proof now names `docs/export.md`, section "Supported syntax", listing footnotes with the "Notes" heading, and the changelog line under "Unreleased", to be read by the delivery review. Rechecked: the delta carries the design's two footnote behaviours as scenarios of one ADDED requirement and the unchanged plain-note output as a scenario under the existing requirement; every done item has a proof on a task (1 by task 1, 3 by task 2) or is marked for the owner (2); each task is observable and names its proof; the drafted documentation is complete.

### meaning-still-holds · the meaning after planning
of: change › proposal v1, design v1
Not a review step; recorded for the route. Nothing planning found undermines the design: the delta needed no decision the design does not make.

## Limitations
Archive applicability of the delta was checked by reading the current `export` spec; the rehearsal helper runs at the delivery review.

---

# 3 · review · review.planning / plan passed

entry: 3
kind: review
record: change-ledger
change: export-footnotes
action: review.planning
route: plan passed
date: 2026-12-02
session: planner-20261202-1
source: the whole chain at 4a1c9e7: intent, research, proposal, design, specs, tasks
purpose: the independent review of the plan before execution, then the start of execution under the approval of the meaning
authority: owner, 2026-12-02, "Approve the meaning as presented. Start now." (the meaning approval, which also approves execution)
base: 4a1c9e7
summary: pass; execution starts under the approval of the meaning
subject: intent, research, proposal and design, specs and tasks
coverage: new
rigor: Focused
result: pass
execution-approved: yes
of: idea › intent v3; research › plan 2, report 3; idea-ledger entries 1, 2; change › proposal v1, design v1, specs v1, tasks v1, drafts v1; entry 2

## Coverage and rigor
Reviewed: the plan at `4a1c9e7` on `change/export-footnotes` (specs and tasks written by change.write on 2026-12-02), with the proposal and design at `2f7d8c4` and the idea's records at `9b3e5f1` as the baseline. Coverage new: the first review of this plan; no earlier review entry of this change beyond change.write's self-check. Rigor Focused, consumed from the classification the planning reviews recorded and confirmed here: scope is one module, two tests, one document; risk is the shared renderer configuration, so a wrong option changes every export; reversibility is one line; invalidated claims none; credible alternatives compared in research; direct provability not given before this change, since the project has no export tests, so the plan's two tests are the proof of done items 1 and 3. Round 1.

## Isolation
The review steps ran isolated in review.worker, as one batch, by rule review.isolation (first plan review at Focused rigor). Selection source: the role `reviewer` at tier standard through `model-roles`; no owner-named pair. Selected pair after validation: `claude-opus-5-5`, reasoning medium. Requested pair sent to the harness: the same. Actual pair: model `claude-opus-5-5` as the harness's session record reports; reasoning level unknown, since the harness exposes no independent source for it. No override, no frozen-condition conflict, no unsupported choice, no request mismatch. Validation report from reviewer-dispatch: result admitted; numbered lines, no format problem, not flagged. Containment limits disclosed with the result: a read-only worktree at `4a1c9e7`, no network, no shell beyond file reads; the reviewer saw the planning records on the `ideas` branch at `9b3e5f1` and nothing else.

## Lines

Each line is one judgment across the whole plan at `4a1c9e7`, not one record; the records each judgment read are named in it.

### objective-sound · the objective is sound, justified and unique
of: idea › intent v3
Read: the intent (objective, boundaries, done items 1 to 3, measures), every other idea's summary, the accepted `export` spec, the archived change `export-check`. Result: pass. The objective serves the owner's publishing use; no other idea or change covers footnotes; `export-check` is complete and touches the renderer configuration read-only.

### research-settled · the research settles every decision the plan rests on
of: research › plan 2, report 3; idea › intent v3; idea-ledger entry 1
Read: the intent's open questions, the research plan and both reports, the research review's lines (one per question). Result: pass. Question 1 is answered with its sources spot-checked (the renderer, its version, the built-in extension); question 2 is deferred by the owner with a reopening condition and nothing in the plan depends on it.

### solution-follows · the solution follows from the objective and the research, and is the simplest sufficient one
of: change › proposal v1, design v1; idea › intent v3; research › report 3; idea-ledger entry 2
Read: the proposal and design at `2f7d8c4`, the sequencing decision, rules `planning.minimum-sufficiency`, `research.credible-choices`. Result: pass. Enabling the built-in extension composes what the library provides; the baseline without a regression test was compared and the test justified by the shared configuration; the pre-processor and the renderer switch are rejected on evidence; the proposal and design are unchanged since their approval commit.

### done-items-reached · every done item is reached and has its proof
of: idea › intent v3; change › tasks v1, design v1
Read: the intent's done items, the tasks and their proofs, the design. Result: pass. Done item 1 by task 1's test, done item 3 by task 2's golden-file test, done item 2 marked for the owner's observation; none dropped or weakened.

### plan-faithful · the specs and tasks are a faithful, executable plan
of: change › specs v1, tasks v1, drafts v1, design v1; entry 2
Read: the specs delta (`export`: one ADDED requirement with two scenarios; one scenario under the existing plain-note requirement), the tasks, the current `export` spec, the drafted documentation, rules `planning.protected-meaning`, `docs.one-owner`, `docs.quality`. Result: pass. The writer's own fidelity check (entry 2) was re-read, not repeated: the delta preserves every accepted scenario (archive applicability checked), each task is observable, names its proof and can be followed by a cheap executor, and the documentation task names the one owner document and the changelog line.

### envelope-and-sequence · the effects stay inside the approved envelope and the change fits its sequence
of: change › design v1, tasks v1; idea-ledger entry 2
Read: the design's effect envelope ("Local delivery only"), the tasks, the sequencing decision. Result: pass. No task needs an effect beyond editing, building, testing and recording in the approved paths; no sequence item applies.

### execute-now-or-hold · execution follows the approval of the meaning
No line was open. The owner approved the meaning on 2026-12-02 and did not say "plan only", and no finding needed a change of meaning. The owner was not asked again. Recorded as `execution-approved: yes`.

## Limitations
The reviewer did not run the project's existing tests or the renderer; it read the plan and the code it names. The PDF format's dependence on the HTML output was taken from the design and the research report, not observed; the delivery review will observe the HTML output only unless the owner asks for a PDF check.

---

# 4 · evidence · change.execute / tasks done

entry: 4
kind: evidence
record: change-ledger
change: export-footnotes
action: change.execute
route: tasks done
date: 2026-12-03
session: executor-20261203-1
source: task 1 and the test it names
purpose: prove done item 1 (footnotes rendered and linked)
authority: owner, 2026-12-02, "Approve the meaning as presented. Start now." (the meaning approval, which also approves execution; `execution-approved: yes` on the review entry of 2026-12-02)
base: 4a1c9e7
summary: passed at d8e4f21
task: 1
outcome: done

## Number
Done item 1 of the intent.

## Claim
Exporting a note with footnote references and definitions to HTML produces a page in which every reference is a link to its footnote and the footnote definitions appear once, at the end, under the heading "Notes".

## Command or observation
`python -m pytest tests/test_export.py::test_html_footnotes -q`, in the change's worktree on branch `change/export-footnotes`. The test renders `tests/fixtures/footnote-note.md` (two references, two definitions, the shape of the owner's 30 October note) and asserts two `<a href="#fn:1">`-style links in the body, one `<div class="footnote">` section after the body with two list items, and the heading text "Notes".

## Result
Passed at `d8e4f21`, 1 test in 0.3 s, after the extension was enabled in `notebook/export.py` with `footnotes` added to the shared list and the section title set to "Notes". Claim supported within tested conditions: one note with two footnotes; the extension's markup as Python-Markdown 3.7 emits it.

## Path or commit
`notebook/export.py`, `tests/test_export.py`, `tests/fixtures/footnote-note.md` at `d8e4f21` on `change/export-footnotes`.

## Limitation
The test checks the markup, not the page as the site generator renders it; done item 2, the owner's observation of the published page, covers that.

## Verification
Pass. Checked at `d8e4f21` against task 1 and its proof, the design's decision on the extension and the heading, and `plan.progress` as `openspec instructions apply --json` reported it: the test the task names passes; the diff is the configuration line and the test with its fixture. The task was ticked after this check, in the same session (no worker was delegated).

---

# 5 · evidence · change.execute / tasks done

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
authority: owner, 2026-12-02, "Approve the meaning as presented. Start now." (the meaning approval, which also approves execution; `execution-approved: yes` on the review entry of 2026-12-02)
base: 4a1c9e7
summary: failed once (fixture line endings), corrected, passed at d8e4f21
task: 2
outcome: done

## Number
Done item 3 of the intent.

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
Corrected, attempt 1, then pass. Checked at `c3b7e90`, then `d8e4f21`, against task 2 and its proof. Found: the golden-file test failed on line endings, not on the renderer's output. Changed: the fixture's line endings and a `.gitattributes` line, as Result records, with the failed run preserved; the renderer and the claim untouched. Rechecked: the test passes. The task was ticked after the second run, in the same session.

---

# 6 · evidence · change.execute / tasks done

entry: 6
kind: evidence
record: change-ledger
change: export-footnotes
action: change.execute
route: tasks done
date: 2026-12-03
session: executor-20261203-1
source: task 3 and the drafted documentation
purpose: apply the drafted documentation and show it is in place
authority: owner, 2026-12-02, "Approve the meaning as presented. Start now." (the meaning approval, which also approves execution; `execution-approved: yes` on the review entry of 2026-12-02)
base: 4a1c9e7
summary: done at d8e4f21; the strict documentation build passes
task: 3
outcome: done

## Number
None; the documentation task supports done item 1's documentation.

## Claim
`docs/export.md` lists footnotes under "Supported syntax" with the "Notes" heading, as the drafted text in the change folder says, and the changelog carries one line under "Unreleased".

## Command or observation
The drafted text applied to `docs/export.md` and `CHANGELOG.md` with no adaptation beyond the heading level; both files read after the edit, and `docs/export.md` rendered with the project's `mkdocs build --strict`, which reports broken links and headings.

## Result
Done at `d8e4f21`. The section reads as drafted; `mkdocs build --strict` passed with no warning. The delivery review reads the applied text, as task 3's proof names.

## Path or commit
`docs/export.md`, `CHANGELOG.md` at `d8e4f21` on `change/export-footnotes`.

## Limitation
None; a documentation edit with a single owner document.

## Verification
Pass. Checked at `d8e4f21` against task 3 and its proof and the drafted documentation in the change folder: the applied text matches the draft as a section replacement with no adaptation beyond the heading level; the one referring document (the changelog line) keeps its treatment, a thin reference that links the section and copies nothing; the strict build passes. The task was ticked, in the same session.

---

# 7 · evidence · change.execute / tasks done

entry: 7
kind: evidence
record: change-ledger
change: export-footnotes
action: change.execute
route: tasks done
date: 2026-12-03
session: executor-20261203-1
source: the staged delivery at d8e4f21 and the project's testing guidance
purpose: run the tests that cover what the delivery changed, on the staged delivery before the delivery commit
authority: owner, 2026-12-02, "Approve the meaning as presented. Start now." (the meaning approval, which also approves execution; `execution-approved: yes` on the review entry of 2026-12-02)
base: 4a1c9e7
summary: the tests that cover the delivery pass on the staged delivery
task: none
outcome: done

## Number
None; the delivery's record, not a task's proof.

## Claim
The tests that cover what the delivery changed pass on the staged delivery.

## Command or observation
`python -m pytest tests/test_export.py -q` and `mkdocs build --strict`, on the staged delivery in the change's worktree, before the commit. The project's testing guidance names the export tests and the strict documentation build for a change to the export. The project's full declared pre-integration check is not run here.

## Result
passed: both commands exit 0.

## Path or commit
The staged delivery committed as `d8e4f21` on `change/export-footnotes`.

## Limitation
None; with no declaration, review.delivery reads this line and change.complete records the same line at the archive.

## Verification
Not applicable; the entry is the route command's record and no task names it.

---

# 8 · review · review.delivery / delivery passed

entry: 8
kind: review
record: change-ledger
change: export-footnotes
action: review.delivery
route: delivery passed
date: 2026-12-03
session: planner-20261203-1
source: the delivery at d8e4f21 against the plan at 4a1c9e7 and the evidence (entries 4 to 7)
purpose: the independent review of the delivery, producing the evidence per done item that acceptance reads
authority: owner, 2026-12-02, "Approve the meaning as presented. Start now." (the meaning approval, which also approves execution; the delivery review needs none of its own)
base: d8e4f21
summary: pass; evidence per done item recorded
subject: implementation
coverage: new
rigor: Focused
result: pass
of: the delivery at d8e4f21; change › tasks v1, specs v1, design v1, drafts v1; entries 4, 5, 6, 7; idea › intent v3

## Coverage and rigor
Reviewed: the delivery at `d8e4f21` on `change/export-footnotes` against the plan commit `4a1c9e7`: the diff, the tasks with their ticks and the three evidence entries, the specs delta and the design, the intent's done items. Coverage new: the first complete delivery of this plan. Rigor Focused, consumed from the recorded classification; nothing in the delivery changes the factors. Round 1.

## Isolation
The review step ran isolated in review.worker, by rule review.isolation (first delivery review at Focused rigor, under the same classification as the plan review). Selection source: the role `reviewer` at tier standard through `model-roles`. Selected pair after validation: `claude-opus-5-5`, reasoning medium; requested: the same; actual: model `claude-opus-5-5` as the harness's session record reports, reasoning level unknown. No override, conflict, unsupported choice or mismatch. Validation report from reviewer-dispatch: admitted, numbered lines, not flagged. Containment limits: a read-only worktree at `d8e4f21`, the plan commit readable for the diff, the test suite runnable, no network.

## Lines

### review-delivery · the implementation against the plan
of: the delivery at d8e4f21; change › tasks v1, specs v1, design v1; entries 4, 5, 6, 7
Checked at `d8e4f21`. Reference: `change › tasks` (1 to 3, all ticked), `change › specs` (the delta), `change › design`, the evidence entries 4 to 6 with the supervisor's verification in their Verification sections, the archive rehearsal of the delta (`openspec-archive-rehearsal`, clean), the tests run before the delivery commit (entry 7), rules `review.rigor`, `verification.by-risk`. Result: pass. Every task is done with evidence that it was done, each independently re-run by the reviewer (both tests pass; the strict docs build passes); the ADDED requirement's two scenarios and the plain-note scenario are implemented, no accepted scenario removed or lost; behaviour and tests match the design's decisions; the configuration change follows the module's pattern; task 2's correction is a fixture fix, not a change to the claim, and its failed run is preserved; no delta was removed and the design's statement of the changed capability holds.

### documents-match-plan · the delivered documents against the plan's treatment
of: change › drafts v1; the delivered `docs/export.md` and the changelog at d8e4f21; change › tasks v1 task 3; entry 6
Checked at `d8e4f21`. Reference: the drafted section of `docs/export.md` and the changelog line (`change › drafts`), task 3 and its proof, the documentation decision (one owner document, one changelog line, no consumer carrying a copy), rules `docs.one-owner`, `docs.quality`. Result: pass. The owner document carries the drafted section as a complete replacement of its "Notes" paragraph, with the two option names as the draft states them; the changelog line names the version and links the section rather than restating it; no other document describes the footnotes option, so no thin reference or synchronized copy was planned and none appeared; the section reads for its audience (a writer publishing a note) and gives the next action; the ticked task and the passing docs build were context, not the proof.

### outcome-evidenced · the evidence per done item and the outcome
of: idea › intent v3 (done items 1 to 3); entries 4, 5, 6; the delivery at d8e4f21
Checked at `d8e4f21`. Reference: `idea › intent` (done items 1 to 3, measures 1 and 2), the evidence entries 4 to 6, `change › design` (the effect envelope, no sequence item), rules `planning.outcome-fidelity`, `verification.observable-completion`, `evidence.validate-relative-to-claim`. Result: pass. Done item 1 is supported within tested conditions by task 1's test at `d8e4f21` (entry 4); done item 3 by task 2's golden-file test at `d8e4f21` (entry 5); done item 2 is marked for the owner's observation (the published page of the 30 October note), so completion presents it; the delivery adds nothing the objective and plan did not justify (one configuration change, two tests, one document) and shifts no work to the user; no sequence item applies, so no sequence impact.

## Limitations
The PDF format was not exported; the design says it renders the HTML and the delivery did not touch it. The owner's publish is the only observation of the page as the site shows it.

---

# 9 · acceptance · change.complete / archived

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

---

# 10 · completion · change.complete / archived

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
Repository `notebook`, change `export-footnotes`, branch `change/export-footnotes` at `0b7a6e3` at entry, worktree `.worktrees/export-footnotes`. Checkpoints the result relied on: the plan at `4a1c9e7` (review.planning, 2026-12-02); the delivery at `d8e4f21`, passed by review.delivery (entry 8); the acceptance of 2026-12-04 (entry 9); `main` at `e5f3a02`, read for the practice archive and again for the last pre-integration check, unchanged between them.

## Practice archive and corrections
`openspec-archive-rehearsal` against `main` at `e5f3a02`: passed, raw whitespace check clean, no finding labelled; the specs it produced on the merged tree and on `main`'s own specs are the same. No correction was needed and no default update was taken. No invocation error.

## Archive
The archive moved the change to `openspec/changes/archive/2026-12-04-export-footnotes/`, this ledger with it. Synchronization: capability `export`, in `openspec/specs/export/spec.md`: one requirement added ("Footnotes in HTML export", two scenarios) and one scenario added under "HTML export of plain notes"; nothing modified, removed, renamed or retired. The real specs match the practice archive's saved result. Links: the change's folder held three relative links, all to targets inside the folder, which resolve unchanged from the archived location; no incoming link or executable dependency named the active path; no rewrite was needed. Strict validation passed after the archive; the final tree checked clean against `main`.

## Pre-integration check
pre-integration check: none declared

## Integration
Given to the route's command: target `main` at `e5f3a02`, publishing mode under the installed policy (push on completion, no pull request). The merge, the push and the cleanup follow this entry's commit and are not recorded here.

## Success measures
- Measure 1 (the site's HTML validation step passes on exported notes with footnotes): confirmed, by the owner's run of `publish.sh` on 2026-12-04, whose validation step reported no error.
- Measure 2 (no footnote loss in the weekly publish for four weeks): pending; four weekly publishes will show it, read after 2026-12-31, then confirmed or reopened.

## Recovery
Not applicable; no blocked stop preceded this entry.
