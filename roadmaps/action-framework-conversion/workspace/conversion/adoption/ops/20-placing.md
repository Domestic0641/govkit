# S2: the placing operations

Work session S2 wrote these operations: the corrections for the kit's changes since each ledger was read (sources `SW<n>`), and the operations for every register entry that needed placing or that P1 left (sources `AD<n>`). The ids run from OP-P1. `conversion/adoption/decisions.md` has one line for each sweep entry and each register entry, with the reason. The operations on the drafts run before every operation on `openspec-kit2/`, in the order written, and after P1's.

# The pre-integration check: only `change.complete` runs it

The kit at the base runs the project's declared pre-integration check in Change Complete only. Change Execute runs the tests that cover what it changed, and Change Review runs no check and reads no record of one (archived change `2026-11-17-execute-skips-full-check`). Change Complete may reuse the pass of its practice archive (archived change `2026-11-16-run-each-tree-once`). These operations correct the drafted text and every held item that repeated the old duty.

## OP-P1 · `change.execute` › route `tasks done`: the tests run before the commit replace the pre-integration check
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## change.execute ·`
- kind: replace
- source: SW99, SW101, SW103, SW129, SW130, SW131, SW136, SW138, SW140, SW142, SW143, SW144, SW145, SW164, SW165, SW168; the known case
~~~~~~old
    - writes `change-ledger`: the pre-integration check's entry (kind evidence), written by the route's command, which runs `integration-check` on the staged delivery before the commit and records the full result record or "pre-integration check: none declared", the checked tree being the staged delivery before that entry; a `fail` or `invalid-declaration` result is never checkpointed as complete delivery and the route is not taken: the failure is a delivery defect corrected in the loop or a blocked cause.
~~~~~~
~~~~~~new
    - writes `change-ledger`: the entry of the tests run before the commit (kind evidence). With the delivery or the correction staged, this session runs the tests that cover what was changed, chosen with the project's testing guidance where it exists, and records each command and its result. After a check failure that change.complete recorded, it reruns the failing part which that record names (its failing tests or step), together with the tests that cover what the correction changed. When the record names no failing part (a timeout, a start failure, or output that identifies nothing), it runs the tests that cover the correction and records that limitation. When the failing step the record names is the whole declared command, it reruns only the failing tests that the output names, and takes the same limited path when the output names none. A failing test is never checkpointed as complete delivery and never described as passing, and the route is not taken: the failure is a delivery defect corrected in the loop or a blocked cause. The project's full declared pre-integration check is never run here, in a first delivery or after a failure: change.complete runs it.
~~~~~~

## OP-P2 · `change.execute` › `plan-executable`, Blocked if: the check failure is the one `change.complete` recorded
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## change.execute ·`
- kind: replace
- source: SW130, SW144
~~~~~~old
a failing pre-integration check that cannot be fixed inside the plan;
~~~~~~
~~~~~~new
a pre-integration check failure that change.complete recorded and that cannot be fixed inside the plan;
~~~~~~

## OP-P3 · `review.delivery` › `read-delivery`: no pre-integration check record is read
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.delivery ·`
- kind: replace
- source: SW109, SW118
~~~~~~old
the reviewed corrections, the pre-integration check record, and the earlier review
~~~~~~
~~~~~~new
the reviewed corrections, and the earlier review
~~~~~~

## OP-P4 · `review.delivery` › `review-delivery`: no check record is verified; the archived correction's rerun is confirmed
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.delivery ·`
- kind: replace
- source: SW99, SW103, SW104, SW105, SW106, SW107, SW109, SW117, SW118, SW119, SW136, SW140, SW141, SW164, SW165, SW166, SW168
~~~~~~old
the pre-integration check record is a pass, or none declared, whose tree matches the delivery commit once the ledger itself is excluded, a missing, mismatched, failing or invalid-declaration record being an open line unless the owner waived it, the check never rerun here; a difference in the project's integration-check declaration between the change's base and the delivery tip is an open line for the owner; for an archived change's correction, the diff since the recovery checkpoint touches implementation files only.
~~~~~~
~~~~~~new
the project's declared pre-integration check is never run here, and no record of a run is checked; for an archived change's correction, the diff since the recovery checkpoint touches implementation files only, and the evidence records a passing rerun of the failing part that change.complete's record names, or says that the record named none and records the tests run instead, with no test run here; in that correction, an edit to the project's integration-check declaration is an open line with the exact difference, unless the owner's approval of that edit is recorded.
~~~~~~

## OP-P5 · `review.delivery` › Notes: the tasks done route records no pre-integration result
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.delivery ·`
- kind: replace
- source: SW109, SW131, SW145
~~~~~~old
and reads the archive rehearsal and pre-integration results the tasks done route recorded.
~~~~~~
~~~~~~new
and reads the archive rehearsal's result; the tasks done route records the tests run before its commit and no pre-integration check.
~~~~~~

## OP-P6 · `integration-check`: only `change.complete` calls it, and a practice pass may be reused
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## integration-check ·`
- kind: replace
- source: SW18, SW92, SW99, SW100, SW102, SW104, SW136, SW137, SW139, SW147, SW148, SW149, SW150, SW151, SW152, SW153, SW154, SW155, SW157, SW159, SW160, SW164, SW166, SW167, SW168
~~~~~~old
Run by `change.execute`'s tasks done route command on the staged delivery, and called from `change.complete`'s steps. Runs the project's declared pre-integration check, when the project declares one, in a clean checkout of one given tree, and returns one result record: the status (`pass`, `fail`, `invalid-declaration` or `none-declared`), the checked tree id, the commit and digest of the declaration used, the command, the exit code, the duration and a sanitized tail of the output. The status is `pass` only on exit 0 within the timeout; a non-zero exit, a timeout, a start failure or a dirty checkout is `fail`. At `change.complete` it runs twice: before the archive, through the practice archive's gate (`openspec-archive-rehearsal`, from `ready-to-archive`), on the default merged with the change; and after the archive, from `links-and-integration-check`, on the tree integration will produce (the completion tree when the default is its ancestor, otherwise the conflict-free merge of the two) as it stands before the completion entry is written, built without creating a commit that any ref names. That last check covers everything that will be integrated except the change's ledger: the completion entry is written after it, so the integrated tree differs from the checked tree in that ledger and in nothing else. Each time it runs the default's declaration and, when the change holds a different or a new one, the change's as well, and every run must pass. A result stands for the tree it checked and no other, the change's ledger excluded: a pass or a waiver before the archive is never reused after it. `review.delivery` reads the recorded result and compares its tree id with the delivery commit, the ledger itself excluded, and never reruns the check. A project-specific command runs only through the declaration.
~~~~~~
~~~~~~new
Called from `change.complete`'s steps and by no other action: `change.execute` and `review.delivery` never run it, and `review.delivery` checks no record of a run. Runs the project's declared pre-integration check, when the project declares one, in a clean checkout of one given tree, and returns one result record: the status (`pass`, `fail`, `invalid-declaration`, `none-declared` or `reused`), the checked tree id, the commit and digest of the declaration used, the command, the exit code, the duration and a sanitized tail of the output. The status is `pass` only on exit 0 within the timeout; a non-zero exit, a timeout, a start failure or a dirty checkout is `fail`. At `change.complete` it is called twice: before the archive, through the practice archive's gate (`openspec-archive-rehearsal`, from `ready-to-archive`), on the default merged with the change; and after the archive, from `links-and-integration-check`, on the tree integration will produce (the completion tree when the default is its ancestor, otherwise the conflict-free merge of the two) as it stands before the completion entry is written, built without creating a commit that any ref names. That last check covers everything that will be integrated except the change's ledger: the completion entry is written after it, so the integrated tree differs from the checked tree in that ledger and in nothing else. Each time it takes the default's declaration and, when the change holds a different or a new one, the change's as well, and every run must end `pass` or `reused`. The second call is given the practice archive's saved result, which holds the tree that the first call checked. The helper returns `reused`, and runs nothing, only when all four of these hold: the practice run passed, and its saved tree listing rebuilds its tree id; the default branch's commit is unchanged; the declaration digests are the same; and the integrated tree differs from the practice tree only in the change's ledger. Otherwise it runs the check on the integrated tree and states the first condition that failed. When the saved result is unavailable, it runs the check. A project turns the reuse off in its declaration (`reuse-practice-pass: false`) when its check reads the change's records, `HEAD`, the history, refs, the time or the environment. A `reused` result is never a pass on the integrated tree. Only a pass is reused: a waiver before the archive never carries over. A project-specific command runs only through the declaration.
~~~~~~

## OP-P7 · `integration-check` › Kit source: the execute side is gone, and the reuse is named
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## integration-check ·`
- kind: replace
- source: SW18, SW168
~~~~~~old
The execute side (the tasks done route) is `conversion/execute/distillation.md` G45 and the change mapping's KM-11.
~~~~~~
~~~~~~new
The execute side (the tasks done route, `conversion/execute/distillation.md` G45 and the change mapping's KM-11) and `review.delivery`'s reading of the record are removed, and the reuse of a practice pass is added, because the kit changed after this item was drafted (archived changes `2026-11-17-execute-skips-full-check` and `2026-11-16-run-each-tree-once`; `conversion/adoption/sweep.md` SW147 to SW160, SW164 and SW168).
~~~~~~

## OP-P8 · `change.complete` › `ready-to-archive`: the practice result is saved as one file
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change.complete ·`
- kind: replace
- source: SW146, SW150
~~~~~~old
keep the passing result outside the repository for the comparison after the archive.
~~~~~~
~~~~~~new
keep the last passing result outside the repository as one file: the same file serves the comparison after the archive and the pre-integration check on the integrated tree, and the completion entry records its path once.
~~~~~~

## OP-P9 · `change.complete` › `links-and-integration-check`: the helper may reuse the practice pass
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change.complete ·`
- kind: replace
- source: SW100, SW102, SW137, SW139, SW147, SW148, SW149, SW151, SW152
~~~~~~old
Every run must pass on its own; a pass or a waiver before the archive does not carry over.
~~~~~~
~~~~~~new
Give the helper the practice archive's saved result. Only the helper decides whether the pass before the archive is reused; otherwise it runs the check. A saved result that is unavailable does not stop the step: the helper then runs the check. Every run must end `pass` or `reused`, and a waiver before the archive never carries over.
~~~~~~

## OP-P10 · `change.complete` › `record-completion`: a reused result is recorded as reused
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change.complete ·`
- kind: replace
- source: SW102, SW139, SW146, SW152
~~~~~~old
or `pre-integration check: waived` with the tree id and the owner's words; both results of an invocation error that was corrected;
~~~~~~
~~~~~~new
or `pre-integration check: waived` with the tree id and the owner's words; a reused result as `pre-integration check: reused from <practice tree id>`, with the integrated tree id and the reason, never as a pass on the integrated tree, and any other result with the helper's reason why the reuse did not apply; the path of the saved practice result; both results of an invocation error that was corrected;
~~~~~~

## OP-P11 · `change.complete` › Notes: a reused result also lets the `archived` route be taken
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change.complete ·`
- kind: replace
- source: SW102, SW139, SW147, SW151
~~~~~~old
only for a tree whose pre-integration runs all passed or are covered by a recorded waiver.
~~~~~~
~~~~~~new
only for a tree whose pre-integration runs all passed, were reused or are covered by a recorded waiver.
~~~~~~

## OP-P12 · `change-ledger` › Completion entry (the copy in `drafts/complete.md`): the reused record
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change-ledger ·`
- kind: replace
- source: SW152
~~~~~~old
each pre-integration check record with its checked tree id, or none declared, or waived with the owner's words,
~~~~~~
~~~~~~new
each pre-integration check record with its checked tree id, or none declared, or waived with the owner's words, or reused from the practice tree with the reason,
~~~~~~

## OP-P13 · template `change-ledger/completion.md`: the reused record
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/completion.md`
- kind: replace
- source: SW152
~~~~~~old
or `pre-integration check: waived`, with the tree id and the owner's words.
~~~~~~
~~~~~~new
or `pre-integration check: waived`, with the tree id and the owner's words; or `pre-integration check: reused from <practice tree id>`, with the integrated tree id and the reason, never written as a pass on the integrated tree.
~~~~~~

## OP-P14 · template `change-ledger/evidence.md`, opening comment: the entry it names
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/evidence.md`
- kind: replace
- source: SW131, SW145
~~~~~~old
the pre-integration check entry named,
~~~~~~
~~~~~~new
the entry of the tests run before the delivery commit named (the pre-integration check's entry until the kit stopped running that check at execution, `conversion/adoption/sweep.md` SW131 and SW145),
~~~~~~

## OP-P15 · template `change-ledger/evidence.md`: the `task` property of the entry without a task
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/evidence.md`
- kind: replace
- source: SW131, SW145
~~~~~~old
none for the pre-integration check's entry>
~~~~~~
~~~~~~new
none for the entry of the tests run before the delivery commit>
~~~~~~

## OP-P16 · template `change-ledger/evidence.md`, Result: the tests run before the delivery commit
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/evidence.md`
- kind: replace
- source: SW131, SW145
~~~~~~old
For the pre-integration check, the entry the tasks done route's command writes: the helper's full result record, or the single line "pre-integration check: none declared"; the checked tree is the staged delivery before this entry.
~~~~~~
~~~~~~new
For the tests run before the delivery commit, one entry: each command and its result, on the staged delivery; after a check failure that change.complete recorded, the rerun of the failing part which that record names, or the limitation that the record named none.
~~~~~~

## OP-P17 · example `change-ledger-run.md`, opening comment: entry 7
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- kind: replace
- source: SW131, SW145
~~~~~~old
three evidence entries with their Verification sections and the pre-integration check's evidence entry (change.execute)
~~~~~~
~~~~~~new
three evidence entries with their Verification sections and the evidence entry of the tests run before the delivery commit (change.execute)
~~~~~~

## OP-P18 · example `change-ledger-run.md`, entry 7: source and purpose
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- within: `# 7 ·`
- kind: replace
- source: SW131, SW145
~~~~~~old
source: the staged delivery at d8e4f21 and the project's pre-integration check declaration
purpose: run the declared pre-integration check on the staged delivery before the delivery commit, as the tasks done route's command does
~~~~~~
~~~~~~new
source: the staged delivery at d8e4f21 and the project's testing guidance
purpose: run the tests that cover what the delivery changed, on the staged delivery before the delivery commit
~~~~~~

## OP-P19 · example `change-ledger-run.md`, entry 7: summary
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- within: `# 7 ·`
- kind: replace
- source: SW131, SW145
~~~~~~old
summary: pre-integration check: none declared
~~~~~~
~~~~~~new
summary: the tests that cover the delivery pass on the staged delivery
~~~~~~

## OP-P20 · example `change-ledger-run.md`, entry 7: the body
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- kind: replace
- source: SW131, SW145
~~~~~~old
None; the route command's record, not a task's proof.

## Claim
The project declares no pre-integration check, so nothing about integration changes for this delivery.

## Command or observation
`./osgk integration-check run --json` on the staged delivery, run by the tasks done route's command before the commit; the checked tree is the staged delivery before this entry was added.

## Result
pre-integration check: none declared
~~~~~~
~~~~~~new
None; the delivery's record, not a task's proof.

## Claim
The tests that cover what the delivery changed pass on the staged delivery.

## Command or observation
`python -m pytest tests/test_export.py -q` and `mkdocs build --strict`, on the staged delivery in the change's worktree, before the commit. The project's testing guidance names the export tests and the strict documentation build for a change to the export. The project's full declared pre-integration check is not run here.

## Result
passed: both commands exit 0.
~~~~~~

## OP-P21 · example `change-ledger-run.md`, the delivery review's line: what it reads
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- kind: replace
- source: SW109, SW118
~~~~~~old
the pre-integration check record (entry 7, none declared),
~~~~~~
~~~~~~new
the tests run before the delivery commit (entry 7),
~~~~~~

## OP-P22 · example `change-ledger/evidence.md`, opening comment: entry 7's name
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/evidence.md`
- kind: replace
- source: SW131, SW145
~~~~~~old
The entries for tasks 1 and 3, the pre-integration check's entry and the owner's done item 2
~~~~~~
~~~~~~new
The entries for tasks 1 and 3, the entry of the tests run before the delivery commit and the owner's done item 2
~~~~~~

## OP-P23 · example `timeline.md`, opening comment: the fourth entry
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/timeline.md`
- kind: replace
- source: SW131, SW145
~~~~~~old
the fourth entry is the pre-integration check's record)
~~~~~~
~~~~~~new
the fourth entry is the record of the tests run before the delivery commit)
~~~~~~

## OP-P24 · example `timeline.md`, item 11: the fourth evidence entry
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/timeline.md`
- kind: replace
- source: SW131, SW145
~~~~~~old
and the pre-integration check's evidence entry (none declared), written by the route's command on the staged delivery before the commit.
~~~~~~
~~~~~~new
and the evidence entry of the tests run on the staged delivery before the commit.
~~~~~~

# The task progress lines: two short lines

The kit shortened the two lines that report each task. Each is now one line of under 100 characters, and the start line's separate sentence became a few words inside the line (kit commit range `64424a6f → 03d40b79`, `osgk-change-execute` › "Report every task").

## OP-P26 · `execute.worker` › `do-task`: the start line is one short line
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## execute.worker ·`
- kind: replace
- source: SW124, SW125, SW128
~~~~~~old
post its start line as text (the task's number from the tasks entry, its title and the counts handed over) with at least one plain sentence saying what the task will do and why;
~~~~~~
~~~~~~new
post its start line as visible text, in one line of under 100 characters: `▶ <number> <short title> (N/M): <a few words on what the task will do and why>`, with the task's number from the tasks entry and the counts handed over. Keep the line short, because a harness may hide a longer note as a progress update;
~~~~~~

## OP-P27 · `change.execute` › `verify-units`: the completion line is one short line
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## change.execute ·`
- kind: replace
- source: SW124, SW126, SW127, SW128
~~~~~~old
the task's number from the tasks entry, its title and the refreshed counts, with `· blocked: <number> (<condition>)` when any task is blocked,
~~~~~~
~~~~~~new
`✓ <number> (N/M): <the result in a few words>`, in one line of under 100 characters, with the task's number from the tasks entry and the refreshed counts, and with `· blocked: <number> (<condition>)` when any task is blocked,
~~~~~~
