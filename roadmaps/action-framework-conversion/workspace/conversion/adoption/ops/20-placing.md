# S2: the placing operations

Work session S2 wrote these operations: the corrections for the kit's changes since each ledger was read (sources `SW<n>`), and the operations for every register entry that needed placing or that P1 left (sources `AD<n>`). The ids run from OP-P1. `conversion/adoption/decisions.md` has one line for each sweep entry and each register entry, with the reason. The operations on the drafts run before every operation on `openspec-kit2/`, in the order written, and after P1's.

# The pre-integration check: only `change.complete` runs it

The kit at the base runs the project's declared pre-integration check in Change Complete only. Change Execute runs the tests that cover what it changed, and Change Review runs no check and reads no record of one (archived change `2026-11-17-execute-skips-full-check`). Change Complete may reuse the pass of its practice archive (archived change `2026-11-16-run-each-tree-once`). These operations correct the drafted text and every held item that repeated the old duty.

## OP-P1 · `change.execute` › route `tasks done`: the tests run before the commit replace the pre-integration check
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## change.execute ·`
- kind: replace
- source: SW99, SW101, SW103, SW129, SW130, SW131, SW136, SW138, SW140, SW142, SW143, SW144, SW145, SW164, SW165, SW168; AD51; the known case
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

# The two ledgers and the blocker entry

Two drafts hold `change-ledger`. The copy in `drafts/complete.md` is the copy in `drafts/review.md` with two additions merged, so it is the one spliced. The held additions of the execute and complete mappings are written into it first. `idea-ledger` is spliced from `drafts/review.md`, with the routing mapping's additions.

The blocker entry is declared on both ledger items (review H-K3). The preamble topic `blocked-route` says which ledger a route writes it to.

## OP-P28 · `change-ledger` (the copy in `drafts/complete.md`) › Entries: the review disposition entry's Template
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change-ledger ·`
- kind: replace
- source: AD5, AD57; review H-I2 ("Template `templates/change-ledger/review-disposition.md`, added when A4b moves the drafted template")
~~~~~~old
- **review disposition**
  - Write: append
  - Properties: of, reach, coverage, round, route
~~~~~~
~~~~~~new
- **review disposition**
  - Write: append
  - Template: `templates/change-ledger/review-disposition.md`
  - Properties: of, reach, coverage, round, route
~~~~~~

## OP-P29 · `change-ledger` › Entries: the evidence entry's properties, and the blocker entry
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change-ledger ·`
- kind: replace
- source: AD43, AD26, AD44, AD69, AD74, AD36; execute H-I1, H-I2; review H-K3; complete H-I3, H-T7
~~~~~~old
- **evidence**
  - Write: append
  - Template: `templates/change-ledger/evidence.md`
~~~~~~
~~~~~~new
- **evidence**
  - Write: append
  - Template: `templates/change-ledger/evidence.md`
  - Properties: task, outcome
- **blocker**
  - Write: append
  - Template: `templates/change-ledger/blocker.md`
  - Properties: task, step, of, safety, stop
~~~~~~

## OP-P30 · `change-ledger` › Write rules, evidence entries: `task` and `outcome`
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change-ledger ·`
- kind: insert-after
- sep: space
- source: AD43; execute H-I1
~~~~~~old
Evidence entries. Record actual automated checks and real-use observations per task proof: command or observation, result, path or commit, limitation.
~~~~~~
~~~~~~new
Each evidence entry carries the number of the task it proves as its `task` property, the number from the tasks entry, unchanged from the plan through evidence, review, acceptance and archive, and its `outcome`: done, partly done or blocked.
~~~~~~

## OP-P31 · `change-ledger` › Write rules, evidence entries: the live check, the experiment, the tests before the commit, a stopped unit
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change-ledger ·`
- kind: insert-after
- sep: space
- source: AD45; execute H-I3; SW131, SW145 (the sentence on the pre-integration check's entry is replaced: `change.execute` no longer runs that check)
~~~~~~old
written in the same run and the same commit as the evidence.
~~~~~~
~~~~~~new
A live behaviour check's entry, one per run, states the prompt, the verdict (pass, fail, invalid (setup) or not reproduced), the decisive state and tool-call observations quoted briefly, and the model alias used with its underlying build recorded as unknown, with failed and invalid runs kept. An experiment's entry states the generation's terminal state (complete, invalid or failed-safety), the requested, selected and observed runtime settings as separate facts, and the per-claim report. The entry of the tests run before the commit records each command and its result; `change.execute`'s tasks done route writes it, and it holds no record of the project's pre-integration check. A unit stopped by a plan revision keeps its drafted entry with the outcome it had; where the revision changed or removed its task, the Result says the plan revision superseded it; the entry is never verified, since the unit's own uncommitted edits were discarded.
~~~~~~

## OP-P32 · `change-ledger` › Write rules: the blocker entry
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change-ledger ·`
- kind: insert-before
- sep: newline
- source: AD26, AD44, AD69, AD50; review H-K3; execute H-I2, H-K10; complete H-I3; AD155, sessions H-S14 (b): the clause on what the owner sees; AD280, complete D6: the Information of the dropped `blocked` route of `change.complete`; AD105, routing H-R8: the stop kind "an unanswered follow-up"; AD113, routing H-R17: a new follow-up for the change
~~~~~~old
Every entry starts with the record header (preamble `record-header`): a block of `key: value` lines, one record carrying the entry number (chronological within this ledger)
~~~~~~
~~~~~~new
Blocker entry. Written by the `blocked` route of an action that works on the change (preamble `blocked-route`). It names the blocked task's number and its exact unmet condition, the step that stopped, what would unblock it, each correction tried and its result, the best explanation, the options and a recommendation; one consolidated request when new authority is needed; its `safety` mark when a privacy, permission, safety or containment failure stopped the work. `review.dispose`'s disposition entry names the blocker in its `of`. A blocker entry of change.execute also records the counts from `plan.progress` and the independent tasks that continued before the stop. Its route is taken only when no safe in-scope work remains, independent tasks having continued first, or, for a new follow-up for the change, as soon as the units in hand are finished and verified; for a new follow-up the entry names the follow-up's id in place of a blocked task, and says that nothing else stopped the work. A genuine blocker leaves the affected surfaces unchanged and opens no partial review, and what the owner sees (what is blocked and why, the remaining tasks, and any question that needs the owner, which the planner brings in its own words) is shown in the target's planner session, at the stop of the action that `review.dispose` routes it to (`sessions.owner-questions`). A blocker entry of change.complete records the paths and exact differences with the full failing result; the agent's judgment of whether accepted requirements, behaviour, design, policies or workflow rules are affected, and why; what would unblock it, the options and one recommendation; for a conflict or failed proof involving the default branch, exactly three options naming the affected paths (keep the default branch's version; keep the change's version; return the work to execution), the first two open only when accepted meaning is unaffected and only on the owner's exact grant; a failing or invalid pre-integration check held by the change is named a delivery defect, and an invalid declaration held only by the default branch a project-configuration fault for the owner; any owner question is named as what would unblock it. Before the archive the change stays active and nothing is archived, linked, synchronized or integrated. After the archive the route's one commit carries the archived state exactly as it is, and the entry names the stop's kind in `stop` (archive divergence, a failed validation or formatting check after the archive, an archive warning, an integration stop, a pre-integration check, or an unanswered follow-up), every completed and incomplete effect, and the facts needed to recover (repository, worktree, branch, tip, cleanliness, publication, the failed operation and the recovery owner); nothing is moved back, archived again or claimed complete.
~~~~~~

## OP-P33 · `change-ledger` › Kit source: what was merged at adoption
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change-ledger ·`
- kind: replace
- source: AD5, AD57, AD26, AD43, AD44, AD45, AD69
~~~~~~old
Not merged here: the execute mapping's held additions to this item (its H-I1 to H-I3) and this workflow's H-I3 (the blocker entry at change.complete), which A4b merges with the review draft's own held items.
~~~~~~
~~~~~~new
Merged at adoption (roadmap item A4b): the execute mapping's held additions to this item (its H-I1 to H-I3), the blocker entry (the review mapping's H-K3, declared on both ledger items; the execute mapping's H-I2; this workflow's H-I3) and the Template field of the review disposition entry. The sentence of H-I3 on the pre-integration check's entry was replaced, because `change.execute` no longer runs that check (`conversion/adoption/sweep.md` SW131, SW145).
~~~~~~

## OP-P34 · `change-ledger` › Kit source: the Template field is added
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change-ledger ·`
- kind: replace
- source: AD5, AD57
~~~~~~old
the Template field of the review disposition entry is added by A4b when it moves `drafts/templates/change-ledger/review-disposition.md` into `templates/`.
~~~~~~
~~~~~~new
the Template field of the review disposition entry was added when A4b moved the drafted template into `templates/`.
~~~~~~

## OP-P35 · splice `change-ledger` from `drafts/complete.md` (replaces the adopted item)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- item: `change-ledger`
- section: Information
- place: replace
- source: AD57, AD5; draft item `drafts/complete.md` › Information › `change-ledger`

## OP-P36 · template `change-ledger/blocker.md`: the stop's kind
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/blocker.md`
- kind: insert-after
- sep: newline
- source: AD74; complete H-T7
~~~~~~old
safety: <yes when a privacy, permission, safety or containment failure stopped the work; otherwise no>
~~~~~~
~~~~~~new
stop: <for change.complete after the archive, the stop's kind: archive divergence, validation after archive, archive warning, integration stop, or pre-integration check; otherwise none>
~~~~~~

## OP-P37 · template `change-ledger/blocker.md` › "What stopped": for `change.complete`
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/blocker.md`
- kind: insert-after
- sep: space
- source: AD74; complete H-T7
~~~~~~old
The exact unmet condition, at which task and step; for a safety stop, the failure and the evidence.
~~~~~~
~~~~~~new
For change.complete: the paths and exact differences with the full failing result, whether accepted requirements, behaviour, design, policies or workflow rules are affected and why, and after the archive every completed and incomplete effect with the repository, worktree, branch and tip.
~~~~~~

## OP-P38 · template `change-ledger/blocker.md` › "What would unblock it": the three options
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/blocker.md`
- kind: insert-after
- sep: space
- source: AD74; complete H-T7
~~~~~~old
The options and a recommendation; when new authority is needed, one consolidated request, never fragmented into separate asks.
~~~~~~
~~~~~~new
For a conflict or failed proof involving the default branch, exactly three options naming the affected paths: keep the default branch's version; keep the change's version; return the work to execution. The first two only when accepted meaning is unaffected, and only on the owner's exact grant.
~~~~~~

## OP-P39 · template `change-ledger/blocker.md`: the opening comment no longer leaves the ledger open
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/blocker.md`
- kind: replace
- source: AD36, AD26
~~~~~~old
 Which ledger declares it is A1a's held item H-K3 for A4b and is not decided here; the file sits under change-ledger/ because change.execute's blocked route writes it to the change's ledger.
~~~~~~
~~~~~~new
 Both ledger items declare the entry; this file is the change ledger's, and `templates/idea-ledger/blocker.md` is the idea ledger's.
~~~~~~

## OP-P41 · copy the drafted `change-ledger/blocker.md` to `K/templates/change-ledger/blocker.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/blocker.md`
- to: `openspec-kit2/templates/change-ledger/blocker.md`
- source: AD36; execute H-T2; draft template `drafts/templates/change-ledger/blocker.md`

# `idea-ledger`

The item is spliced from `drafts/review.md`. The partial item in `drafts/routing.md` holds one passage, which is written into the review draft's copy first (routing H-R3).

## OP-P42 · `idea-ledger` (the copy in `drafts/review.md`) › Definition: `superseded`
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## idea-ledger ·`
- kind: replace
- source: AD89; routing H-R3
~~~~~~old
and dispositions (withdrawn, became, absorbed, realized)
~~~~~~
~~~~~~new
and dispositions (withdrawn, became, absorbed, superseded, realized)
~~~~~~

## OP-P43 · `idea-ledger` › Write rules: a disposition entry may be `superseded`
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## idea-ledger ·`
- kind: replace
- source: AD89; routing H-R3
~~~~~~old
A disposition entry (withdrawn, became, absorbed, realized) records the date, the authority, the result and the destination; "became" and "absorbed" name the target
~~~~~~
~~~~~~new
A disposition entry (withdrawn, became, absorbed, superseded, realized) records the date, the authority, the result and the destination; "became", "absorbed" and "superseded" name the target
~~~~~~

## OP-P44 · `idea-ledger` › Write rules: the values of `outcome`, and `of` on the sequencing decision
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## idea-ledger ·`
- kind: replace
- source: AD89, AD25; routing H-R3; review H-K2 (agent wording for the sentence on `of`)
~~~~~~old
the disposition's `outcome` is one of withdrawn, became, absorbed, realized; the sequencing decision's `decision` is single change.
~~~~~~
~~~~~~new
the disposition's `outcome` is one of withdrawn, became, absorbed, superseded, realized; the sequencing decision's `decision` is single change, and its `of`, when it resolves a review line, names that review entry and line.
**Disposition entry.** The `outcome` is one of withdrawn, became, absorbed, superseded, realized. Every disposition entry carries the "Other open items" section (`routing.close-with-a-trace`, "Other open items"): how each open follow-up for the idea was settled, the owner's answer for each unconfirmed follow-up the idea raised, and what became of each open review line. A withdrawn, absorbed or superseded entry also carries the trace table (`routing.close-with-a-trace`) and is written by the **withdraw** or **route elsewhere** route of the idea's own action. A became entry and a realized entry are written by the routes that already write them (`change.propose`'s **meaning written**, `change.complete`'s **archived**) and need no trace.
~~~~~~

## OP-P45 · `idea-ledger` › Write rules: the blocker entry
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## idea-ledger ·`
- kind: insert-before
- sep: newline
- source: AD26, AD44; review H-K3 (agent wording, from the preamble topic `blocked-route` and execute H-I2)
~~~~~~old
Every entry starts with the record header (preamble `record-header`): a block of `key: value` lines, one record carrying the entry number, kind, record, idea,
~~~~~~
~~~~~~new
Blocker entry. Written by the `blocked` route of an action that works on the idea (preamble `blocked-route`). It names what stopped and its exact unmet condition, the step that stopped, what would unblock it, each correction tried and its result, the best explanation, the options and a recommendation; one consolidated request when new authority is needed; its `safety` mark when a privacy, permission, safety or containment failure stopped the work. `review.dispose`'s review disposition entry names the blocker in its `of`.
~~~~~~

## OP-P46 · `idea-ledger` › Entries: the review disposition Template, `of` on the sequencing decision, and the blocker entry
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## idea-ledger ·`
- kind: replace
- source: AD6, AD25, AD26; review H-I4, H-K2, H-K3
~~~~~~old
- **review disposition**
  - Write: append
  - Properties: of, reach, coverage, round, route
- **sequencing decision**
  - Write: append
  - Template: `templates/idea-ledger/sequencing-decision.md`
  - Properties: decision
~~~~~~
~~~~~~new
- **review disposition**
  - Write: append
  - Template: `templates/idea-ledger/review-disposition.md`
  - Properties: of, reach, coverage, round, route
- **blocker**
  - Write: append
  - Template: `templates/idea-ledger/blocker.md`
  - Properties: step, of, safety
- **sequencing decision**
  - Write: append
  - Template: `templates/idea-ledger/sequencing-decision.md`
  - Properties: decision, of
~~~~~~

## OP-P47 · `idea-ledger` › Kit source: what was merged at adoption
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## idea-ledger ·`
- kind: replace
- source: AD6, AD25, AD26, AD89
~~~~~~old
the Template field is added by A4b when it moves `drafts/templates/idea-ledger/review-disposition.md` into `templates/`.
~~~~~~
~~~~~~new
the Template field was added when A4b moved the drafted template into `templates/`. Merged at adoption (roadmap item A4b): the routing mapping's H-R3 (`superseded` and the passage "Disposition entry."), the review mapping's H-K2 (`of` on the sequencing decision; the sentence on it is agent wording) and H-K3 (the blocker entry, declared on both ledger items; agent wording from the preamble topic `blocked-route`).
~~~~~~

## OP-P48 · splice `idea-ledger` from `drafts/review.md` (replaces the adopted item)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- item: `idea-ledger`
- section: Information
- place: replace
- source: AD6; draft item `drafts/review.md` › Information › `idea-ledger`

## OP-P49 · template `idea-ledger/sequencing-decision.md`: the `of` line
- target: `openspec-kit2/templates/idea-ledger/sequencing-decision.md`
- kind: insert-after
- sep: newline
- source: AD25; review H-K2 (agent wording)
~~~~~~old
decision: single change
~~~~~~
~~~~~~new
of: <the review entry and line this decision resolves, or none>
~~~~~~

## OP-P50 · template `idea-ledger/disposition.md`: `superseded`
- target: `openspec-kit2/templates/idea-ledger/disposition.md`
- kind: replace
- source: AD102; routing H-R5
~~~~~~old
outcome: withdrawn | became | absorbed | realized
~~~~~~
~~~~~~new
outcome: withdrawn | became | absorbed | superseded | realized
~~~~~~

## OP-P51 · template `idea-ledger/disposition.md`: who writes an absorbed or superseded entry
- target: `openspec-kit2/templates/idea-ledger/disposition.md`
- kind: replace
- source: AD102; routing H-R5
~~~~~~old
by the routing layer when another target absorbs the idea (absorbed)
~~~~~~
~~~~~~new
by the route elsewhere route of the idea's own action when another target has taken its content (absorbed, superseded)
~~~~~~

## OP-P52 · template `idea-ledger/disposition.md`: the sections "Trace" and "Other open items", after "How far it got"
- target: `openspec-kit2/templates/idea-ledger/disposition.md`
- kind: insert-after
- sep: paragraph
- source: AD102; routing H-R5; `drafts/routing.md` › `routing.close-with-a-trace`
~~~~~~old
withdrawn: the last entry written (intent, research, sequence), what was still open, and what was learned. became, absorbed, realized: not applicable.
~~~~~~
~~~~~~new
## Trace
withdrawn, absorbed, superseded: required, with no empty cell. became, realized: not applicable. One row per part of the idea, from the headings of its intent, its research and its sequence. A part the idea does not have gets no row. No cell is left empty.

| Part | Where it now lives |
|---|---|
| Objective | <target> @ <commit>, or "dropped, owner approved" |
| Boundaries | |
| Done 1: <claim> | |
| Success 1: <measure> | |
| Question 1: <question> | |
| Evidence at hand | |
| Research report <n>: <title> | |
| Sequence objective | |
| Sequence evidence and constraints | |
| Simpler alternative considered | |
| Item <n>: <short name> | |
| Sequence decisions and rejected paths | |
| Revision triggers | |

## Other open items
Each open follow-up for this idea, by its id: done (what took it), pointed (the idea or change it is now for), or dropped with the owner's words. Each unconfirmed follow-up this idea raised, by its id: confirmed (the target it is for) or dropped with the owner's words. Each open review line: the id of the follow-up it became, or dropped with the owner's words. "none" when there are none. Required for every closing outcome.
~~~~~~

## OP-P53 · template `idea-ledger/disposition.md` › "How far it got": `superseded`
- target: `openspec-kit2/templates/idea-ledger/disposition.md`
- kind: replace
- source: AD102; routing H-R5 (agent wording: the line listed the outcomes it does not apply to)
~~~~~~old
what was learned. became, absorbed, realized: not applicable.
~~~~~~
~~~~~~new
what was learned. became, absorbed, superseded, realized: not applicable.
~~~~~~

## OP-P54 · preamble `blocked-route`: which ledger holds the blocker entry
- target: `openspec-kit2/framework.md`
- within: `## blocked-route ·`
- kind: replace
- source: AD26; review H-K3 (agent wording)
~~~~~~old
The route writes the blocker entry (what stopped, at which step, what would unblock it);
~~~~~~
~~~~~~new
The route writes the blocker entry (what stopped, at which step, what would unblock it) to the ledger of the target the action works on: `change-ledger` for a change, `idea-ledger` for an idea. Both items declare the entry;
~~~~~~

# Two new template files

The script has no kind that creates a file. Each new file therefore starts as a copy of an existing file, and the next operation replaces its whole text.

## OP-P55 · start `K/templates/idea-ledger/blocker.md` from an existing template
- kind: copy-file
- from: `openspec-kit2/templates/research/plan.md`
- to: `openspec-kit2/templates/idea-ledger/blocker.md`
- source: AD26; review H-K3 (the blocker entry is declared on both ledgers)

## OP-P56 · template `idea-ledger/blocker.md`: its whole text
- target: `openspec-kit2/templates/idea-ledger/blocker.md`
- kind: replace
- source: AD26; review H-K3 (agent wording: the change ledger's template without the task, the plan's counts and the `change.complete` lines)
~~~~~~old
<!-- draft (agent), from the earlier Contents text. 2026-10-26 (templates sitting): Properties: none declared; write mode tick (a question is ticked when its report answers it). Written by idea.research (research-needed, plan-questions, conduct-where). Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Replace each instruction line with the content. -->

entry: <number, chronological in this artifact>
kind: plan
record: research
idea: <slug>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action read or worked on>
purpose: <what it set out to do, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the result, in one line>

## Questions
For each question, as a tick item: the decision it serves; sources and methods; budget and stop condition; answered here or delegated (with the packet: question, sources and methods, budget and stop condition, what to return). A question the owner deferred: deferred, with the condition that reopens it.
Or: "no research needed" and why (the evidence at hand resolves the decision, or the open questions are deferred).
When the plan admits an experiment, the gate record (rule `evidence.experiments`): the decision, action or risk the result can change; the likely and the consequential results and their value; the cheapest evidence that distinguishes the outcomes; the total effort; the next evidence stage and its signal; the stop point; and each measure's definition before selection.
~~~~~~
~~~~~~new
<!-- The entry the blocked route of an action that works on an idea writes to the idea's ledger (preamble `blocked-route`: what stopped, at which step, what would unblock it; append-only). `review.dispose`'s review disposition entry names the blocker in its `of`. Header as every entry (preamble record-header); the declared properties follow in the same block. Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: blocker
record: idea-ledger
idea: <slug>
action: <the action that stopped>
route: blocked
date: <yyyy-mm-dd>
session: <session id>
source: <what the action was working on when it stopped>
purpose: <what it set out to do, and why>
authority: <the owner's words the work rested on, or none needed>
base: <commit observed at entry>
summary: <what is blocked, in one line>
step: <the step that named the cause>
of: <the entries this blocker concerns: the review entry whose correction was being carried out, or none>
safety: <yes when a privacy, permission, safety or containment failure stopped the work; otherwise no>

## What stopped
The exact unmet condition, and at which step; for a safety stop, the failure and the evidence.

## What was tried
Each correction tried and its result, under `recovery.bounded`; none when the cause admitted no correction.

## Best explanation

## What would unblock it
The options and a recommendation; when new authority is needed, one consolidated request, never fragmented into separate asks.
~~~~~~

## OP-P57 · start `K/templates/follow-ups/follow-up.md` from an existing template
- kind: copy-file
- from: `openspec-kit2/templates/research/plan.md`
- to: `openspec-kit2/templates/follow-ups/follow-up.md`
- source: AD88; routing H-R16

## OP-P58 · template `follow-ups/follow-up.md`: its whole text, as drafted under the information item `follow-ups`
- target: `openspec-kit2/templates/follow-ups/follow-up.md`
- kind: replace
- source: AD88; routing H-R16; `drafts/routing.md` › Information › `follow-ups`, the block under the item
~~~~~~old
<!-- draft (agent), from the earlier Contents text. 2026-10-26 (templates sitting): Properties: none declared; write mode tick (a question is ticked when its report answers it). Written by idea.research (research-needed, plan-questions, conduct-where). Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Replace each instruction line with the content. -->

entry: <number, chronological in this artifact>
kind: plan
record: research
idea: <slug>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action read or worked on>
purpose: <what it set out to do, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the result, in one line>

## Questions
For each question, as a tick item: the decision it serves; sources and methods; budget and stop condition; answered here or delegated (with the packet: question, sources and methods, budget and stop condition, what to return). A question the owner deferred: deferred, with the condition that reopens it.
Or: "no research needed" and why (the evidence at hand resolves the decision, or the open questions are deferred).
When the plan admits an experiment, the gate record (rule `evidence.experiments`): the decision, action or risk the result can change; the likely and the consequential results and their value; the cheapest evidence that distinguishes the outcomes; the total effort; the next evidence stage and its signal; the stop point; and each measure's definition before selection.
~~~~~~
~~~~~~new
entry: <id: yyyy-mm-dd-short-slug>
kind: follow-up
record: follow-ups
idea: <slug> | change: <name> (the target the item was noticed in; neither, outside GOVERNED)
action: <the action that noticed it>
route: <the route that committed it>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action was working on; outside GOVERNED, the mode>
purpose: <why it is noted>
authority: <the owner's words, when the owner raised or confirmed it; otherwise none yet>
base: <commit observed when it was noticed>
summary: <the follow-up in one line>
for: idea <slug> | change <name> | new idea: <working name>
status: unconfirmed | open | done | dropped
note: <done: what took it. dropped: the owner's words. One line for each time it was pointed at another target.>

## Primary target
New idea, existing idea or existing change, with its name, as in `for`. One line on why it is this target and not one of the related targets. If the follow-up is pointed elsewhere later, `for` governs.

## Why it matters
For an idea or a change: how this bears on its objective or plan. For a new idea: what it would achieve, for whom, and why no existing idea or change covers it. A worker writes "not checked" for the last part.

## Owner's intent
What the owner was trying to do when this came up, in the owner's words when the owner raised it.

## What happened

## Evidence
Each link to a commit, file or entry, with one line on what it shows and why it is relevant. No copies.

## Related targets
Context only: these do not receive the follow-up. Other existing ideas and changes, and proposed ideas, that this touches, and how: overlaps, depends on or aligns with. "none found" when none. A worker writes "not checked", and the action that adds the follow-up completes it.

## Likely cause
"not applicable" for a new idea that fixes no defect.

## Possible fix
For a new idea: its outline.

## Not checked
~~~~~~

# The explicit `blocked` routes are dropped

Every action has the default `blocked` route of the preamble topic `blocked-route`. Three drafted cards repeated it so that the drafts rendered alone (review H-C1, execute H-K10).

## OP-P59 · `review.planning`: the explicit `blocked` route is dropped
- target: `openspec-kit2/framework.md`
- within: `## review.planning ·`
- kind: delete
- source: AD23; review H-C1. The route is dropped from the spliced card in `framework.md`, not from the draft: the mapping checker reads the draft alone and needs the route there
~~~~~~old

- **blocked** → review.dispose
  - Kind: blocked
  - Decided by:
    - `read-plan`
~~~~~~

## OP-P60 · `review.planning` › Notes: the sentence on the repeated route is dropped
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.planning ·`
- kind: delete
- source: AD23; review H-C1
~~~~~~old
The blocked route repeats the preamble's default only so the drafts render clean while the tool reads topics from `framework.md` alone (tooling T4); A4b drops it at adoption.⟨sp⟩
~~~~~~

## OP-P61 · `review.delivery`: the explicit `blocked` route is dropped
- target: `openspec-kit2/framework.md`
- within: `## review.delivery ·`
- kind: delete
- source: AD23; review H-C1. The route is dropped from the spliced card in `framework.md`, not from the draft: the mapping checker reads the draft alone and needs the route there
~~~~~~old

- **blocked** → review.dispose
  - Kind: blocked
  - Decided by:
    - `read-delivery`
~~~~~~

## OP-P62 · `review.delivery` › Notes: the sentence on the repeated route is dropped
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.delivery ·`
- kind: delete
- source: AD23; review H-C1
~~~~~~old
The blocked route repeats the preamble's default only so the drafts render clean while the tool reads topics from `framework.md` alone (tooling T4); A4b drops it at adoption.⟨sp⟩
~~~~~~

## OP-P63 · `change.execute`: the explicit `blocked` route is dropped; its Information is the blocker entry's declaration
- target: `openspec-kit2/framework.md`
- within: `## change.execute ·`
- kind: delete
- source: AD50; execute H-K10 (the Information line is carried by OP-P32). The route is dropped from the spliced card in `framework.md`, not from the draft: the mapping checker reads the draft alone and needs the route there
~~~~~~old

- **blocked** → review.dispose
  - Kind: blocked
  - Decided by:
    - `plan-executable`
  - Information:
    - writes `change-ledger`: blocker entry: the blocked task's number and its exact unmet condition, the counts from `plan.progress`, what stopped at which step, what would unblock it, each correction tried and its result, the best explanation, the options and a recommendation, one consolidated request when new authority is needed, marked a safety escalation with the evidence when a privacy, permission, safety or containment failure stopped the work; taken only when no safe in-scope work remains, independent tasks having continued first; a genuine blocker leaves the affected surfaces unchanged and opens no partial review; what the owner sees (what is blocked and why, the remaining tasks) is review.dispose's stop
~~~~~~

# The new rules, records, facts and commands

The drafted items that the adopted text does not hold yet are spliced whole. No held item names a position, so each goes where a reader looks for it. The new `routing.*` rules follow the four adopted ones in the draft's order, and the `sessions.*` rules follow them in the draft's order. The information item and the fact go last in their sections. The commands go in alphabetical order, as the section is kept.

## OP-P64 · splice `routing.feedback` from `drafts/routing.md` (new item, after routing.entry-action)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `routing.feedback`
- section: Rules
- place: after:routing.entry-action
- source: AD79; routing H-R12; draft item `drafts/routing.md` › Rules › `routing.feedback`

## OP-P65 · splice `routing.primary-idea-first` from `drafts/routing.md` (new item, after routing.feedback)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `routing.primary-idea-first`
- section: Rules
- place: after:routing.feedback
- source: AD83; routing H-R12; draft item `drafts/routing.md` › Rules › `routing.primary-idea-first`

## OP-P66 · splice `routing.close-with-a-trace` from `drafts/routing.md` (new item, after routing.primary-idea-first)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `routing.close-with-a-trace`
- section: Rules
- place: after:routing.primary-idea-first
- source: AD84; routing H-R12; draft item `drafts/routing.md` › Rules › `routing.close-with-a-trace`

## OP-P67 · splice `routing.follow-up-outcomes` from `drafts/routing.md` (new item, after routing.close-with-a-trace)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `routing.follow-up-outcomes`
- section: Rules
- place: after:routing.close-with-a-trace
- source: AD85; routing H-R12; draft item `drafts/routing.md` › Rules › `routing.follow-up-outcomes`

## OP-P68 · splice `routing.focus` from `drafts/routing.md` (new item, after routing.follow-up-outcomes)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `routing.focus`
- section: Rules
- place: after:routing.follow-up-outcomes
- source: AD86; routing H-R12; draft item `drafts/routing.md` › Rules › `routing.focus`

## OP-P69 · splice `sessions.planner` from `drafts/sessions.md` (new item, after routing.focus)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- item: `sessions.planner`
- section: Rules
- place: after:routing.focus
- source: AD127; routing H-A6b-7; draft item `drafts/sessions.md` › Rules › `sessions.planner`

## OP-P70 · splice `sessions.planner-session` from `drafts/sessions.md` (new item, after sessions.planner)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- item: `sessions.planner-session`
- section: Rules
- place: after:sessions.planner
- source: AD128; draft item `drafts/sessions.md` › Rules › `sessions.planner-session`

## OP-P71 · splice `sessions.route-kinds` from `drafts/sessions.md` (new item, after sessions.planner-session)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- item: `sessions.route-kinds`
- section: Rules
- place: after:sessions.planner-session
- source: AD129; draft item `drafts/sessions.md` › Rules › `sessions.route-kinds`

## OP-P72 · splice `sessions.context` from `drafts/sessions.md` (new item, after sessions.route-kinds)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- item: `sessions.context`
- section: Rules
- place: after:sessions.route-kinds
- source: AD130; draft item `drafts/sessions.md` › Rules › `sessions.context`

## OP-P73 · splice `sessions.owner-questions` from `drafts/sessions.md` (new item, after sessions.context)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- item: `sessions.owner-questions`
- section: Rules
- place: after:sessions.context
- source: AD131; routing H-A6b-5, H-A6b-6; draft item `drafts/sessions.md` › Rules › `sessions.owner-questions`

## OP-P74 · splice `sessions.launches` from `drafts/sessions.md` (new item, after sessions.owner-questions)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- item: `sessions.launches`
- section: Rules
- place: after:sessions.owner-questions
- source: AD132; draft item `drafts/sessions.md` › Rules › `sessions.launches`

## OP-P75 · splice `sessions.from-a-follow-up` from `drafts/sessions.md` (new item, after sessions.launches)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- item: `sessions.from-a-follow-up`
- section: Rules
- place: after:sessions.launches
- source: AD133; routing H-A6b-1; draft item `drafts/sessions.md` › Rules › `sessions.from-a-follow-up`

## OP-P76 · splice `sessions.waiting` from `drafts/sessions.md` (new item, after sessions.from-a-follow-up)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- item: `sessions.waiting`
- section: Rules
- place: after:sessions.from-a-follow-up
- source: AD134; draft item `drafts/sessions.md` › Rules › `sessions.waiting`

## OP-P77 · splice `sessions.orchestration` from `drafts/sessions.md` (new item, after sessions.waiting)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- item: `sessions.orchestration`
- section: Rules
- place: after:sessions.waiting
- source: AD135; draft item `drafts/sessions.md` › Rules › `sessions.orchestration`

## OP-P78 · splice `sessions.cleanup` from `drafts/sessions.md` (new item, after sessions.orchestration)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- item: `sessions.cleanup`
- section: Rules
- place: after:sessions.orchestration
- source: AD136; routing H-L1; draft item `drafts/sessions.md` › Rules › `sessions.cleanup`

## OP-P79 · splice `sessions.another-repository` from `drafts/sessions.md` (new item, after sessions.cleanup)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- item: `sessions.another-repository`
- section: Rules
- place: after:sessions.cleanup
- source: AD137; routing H-A6b-8; draft item `drafts/sessions.md` › Rules › `sessions.another-repository`

## OP-P80 · splice `follow-ups` from `drafts/routing.md` (new item, last)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `follow-ups`
- section: Information
- draft-section: Information
- place: last
- source: AD88; routing H-R16; draft item `drafts/routing.md` › Information › `follow-ups`

## OP-P81 · splice `follow-ups.open` from `drafts/routing.md` (new item, last)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `follow-ups.open`
- section: Facts
- place: last
- source: AD90; routing H-R15; draft item `drafts/routing.md` › Facts › `follow-ups.open`

## OP-P82 · splice `follow-up` from `drafts/routing.md` (new item, after execution-stop)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `follow-up`
- section: Commands
- place: after:execution-stop
- source: AD91; routing H-R12; draft item `drafts/routing.md` › Commands › `follow-up`

## OP-P83 · splice `session` from `drafts/sessions.md` (new item, after sequence-status)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- item: `session`
- section: Commands
- place: after:sequence-status
- source: AD138; routing H-A6b-2; draft item `drafts/sessions.md` › Commands › `session`

## OP-P84 · splice `session-label` from `drafts/routing.md` (new item, after session)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `session-label`
- section: Commands
- place: after:session
- source: AD92; routing H-R12; draft item `drafts/routing.md` › Commands › `session-label`

## OP-P85 · the opening text: what the routing layer is
- target: `openspec-kit2/framework.md`
- kind: insert-before
- sep: paragraph
- source: AD100; routing H-R12 ("A4b places the paragraph ... in `framework.md`, with the rules"); `drafts/routing.md`, the opening paragraph "What the routing layer is"
~~~~~~old
Edit in the browser: `node bin/framework-server.mjs --host <host>`.
~~~~~~
~~~~~~new
What the routing layer is: it is not an action and has no card. It is the agent applying the `routing.*` rules to an owner message, in whatever session the message arrives. Routes and rules name two destinations in it. `governance.routing` is `routing.target`, then `routing.primary-idea-first` when several ideas are touched, then `routing.entry-action`. `feedback.routing` is `routing.feedback`.
~~~~~~

# The session items of the adopted text (sessions H-S1 to H-S22)

P1 left these exact items because each depends on an item that had no place yet. The new `sessions.*` rules and command `session` are now spliced, so the items are written as given.

## OP-P25 · `reviewer-dispatch` › Definition: how it waits
- target: `openspec-kit2/framework.md`
- within: `## reviewer-dispatch ·`
- kind: replace
- source: AD153; sessions H-S12; SW51, SW62, SW108, SW110, SW116, SW121
~~~~~~old
Starts exactly one fresh, contained, read-only reviewer session (the `reviewer` profile) in the change's workspace, delivers only the frozen packet, waits within the ten-minute ceiling, collects one labelled advisory result and ends the session.
~~~~~~
~~~~~~new
Starts exactly one fresh, contained, read-only reviewer session (the `reviewer` profile) in the change's workspace through `osgk session start`, delivers only the frozen packet, waits for the result in the same turn with `osgk session wait` (each call up to ten minutes, and sixty minutes in all; `sessions.waiting`), collects one labelled advisory result and closes the session.
~~~~~~

## OP-P40 · `branch-cleanup` › Definition: the two releases, the inventory and the declared families
- target: `openspec-kit2/framework.md`
- within: `## branch-cleanup ·`
- kind: replace
- source: AD150, AD68; sessions H-S9; complete H-K4 (its replacement "or by `integrate` in its local-only mode" is applied to the H-S9 text; its sentence on declared families is carried by the H-S9 sentence "A caller may add branch families for one run"); SW54, SW56
~~~~~~old
Run by `integrate` after verified publication, or by `change.complete`'s local-only route. Acts only after verified integration: completion tip and accepted checkpoint present in the result, exact parents, clean worktree, no recovery artifacts, no other workspace needing the branch, no unresolved Git operation. Human-managed Paseo workspaces, their worktrees and held branches are reported and preserved, never archived to satisfy cleanup. Historical cleanup of other branches is a separately invoked maintenance operation, never a step, prerequisite or acceptance condition of `change.complete`.
~~~~~~
~~~~~~new
Run by `integrate` after verified publication, or by `integrate` in its local-only mode; run read-only before an integrating action's last owner stop, to take the inventory; and run by the agent to apply the owner's answer to a cleanup list (`sessions.cleanup`). Acts only after verified integration: completion tip and accepted checkpoint present in the result, exact parents, clean worktree, no recovery artifacts, no other worktree or running session needing the branch, no unresolved Git operation. It removes a branch only on one of two releases. The operation's own release covers the integrated branch and that branch's worktree, whichever session created them. The owner's release names a branch exactly, in the owner's words. A branch or a worktree that neither release covers is reported and preserved, and is never removed to satisfy cleanup. The other leftovers (other branches already merged, and worktrees whose branch is gone or merged) are listed for the owner at every integration, each with its tip, its worktree and one recommendation, and removed only on the owner's release (`sessions.cleanup`); listing or removing them is never a prerequisite or an acceptance condition of `change.complete`. An unmerged branch is listed and never removed. A caller may add branch families for one run (`--eligible-prefix <prefix/>`): `archive` prefixes are refused, the default branch is never selected, and every guard still applies; `integrate` passes the declared prefixes only to its cleanup after publication. It removes branches and worktrees only: sessions are closed by `osgk session close` and follow-ups are changed by `osgk follow-up`.
~~~~~~

## OP-P86 · `branch-cleanup` › Effects
- target: `openspec-kit2/framework.md`
- within: `## branch-cleanup ·`
- kind: replace
- source: AD151; sessions H-S10
~~~~~~old
Removes the plain-Git worktree and deletes the merged local branch without force, and may fast-forward an idle, clean primary checkout that is not the caller; a retained local default is a note for the owner, never a stop. Failure or uncertainty retains the branch and worktree and reports branch, tip, cleanliness, publication state, failed operation and recovery owner.
~~~~~~
~~~~~~new
Removes the worktree and deletes the merged local branch without force; deletes the branch's remote copy when its tip is the one observed and the published default contains it, except on `change.complete`'s local-only route, which makes no remote query and changes nothing remote; and may fast-forward an idle, clean primary checkout that is not the caller. Run from the primary checkout, it brings that checkout's default branch up to date itself, by a fast-forward, when the checkout is clean and on the default branch; a primary checkout that is not clean, or is on another branch, is kept as it is and reported with the reason. A retained local default is a note for the owner, never a stop. Failure or uncertainty retains the branch and worktree and reports branch, tip, cleanliness, publication state, failed operation and recovery owner. Every candidate is reported as removed, or as kept with the reason. The inventory run is read-only.
~~~~~~

## OP-P87 · schema §6a: `same` reworded
- target: `openspec-kit2/schema/action-schema.md`
- kind: replace
- source: AD142; sessions H-S1 (a); routing H-A6b-4
~~~~~~old
- `Context:` `same` (the invoking session continues) | `fresh` (a new session
  with the payload only) | `fork` (a new session carrying the invoking one's
  context). How many sessions a delegation opens is the delegate step's
  business (§3): the presiding agent decides the units, and each unit starts the
  worker with the worker's own `Context`.
~~~~~~
~~~~~~new
- `Context:` `same` (the session of this action's profile for this target: for a `planner` action, the target's planner session, whichever session took the route; when that profile has no open session for the target, one is started) | `fresh` (a new session with the payload only) | `fork` (a new session that starts from a copy of another session's conversation, which is left as it was). How many sessions a delegation opens is the delegate step's business (§3): the presiding agent decides the units, and each unit starts the worker with the worker's own `Context`. A unit that is handed back to the worker that did it continues in that worker's session (rule `sessions.context`).
~~~~~~

## OP-P88 · schema §6a: the field is the default, and the route settles the session
- target: `openspec-kit2/schema/action-schema.md`
- kind: insert-after
- sep: paragraph
- source: AD142; sessions H-S1 (b)
~~~~~~old
Context rules that hold for every action (principle 13: fresh when the
reasoning must not be inherited; same when the conversation is the input) are
stated once in the preamble; an action states only its value or contingency.
~~~~~~
~~~~~~new
**The field is the default, and the route settles the session (owner, 2026-11-16).** An action's `Context` and `Profile` say where the action belongs. When a route to the action is taken, rule `sessions.context` settles which session runs it. Resume is the default: the work continues in the session that already holds it, which for `same` is the session the field names. A reset needs one of that rule's reasons. It is `fresh`, or `fork` when the conversation itself is needed and the same session cannot continue. An action that a route enters with `Context: fresh` states such a reason itself, and is not resumed. A reset that the fields do not require is written as one line with the route's commit (§7). An action whose incoming routes carry this choice gives its own considerations in its Notes, in a paragraph that begins "**Session context.**". The tool shows that paragraph with every route that leads to the action.
~~~~~~

## OP-P89 · schema §7: the session trailer and the reset line in the trailer block
- target: `openspec-kit2/schema/action-schema.md`
- kind: insert-after
- sep: newline
- source: AD143; sessions H-S2
~~~~~~old
Osgk-Target: idea/<id>
~~~~~~
~~~~~~new
Osgk-Session: planner <reference>
Osgk-Context: fresh, <reason>
~~~~~~

## OP-P90 · schema §7: what the two lines mean
- target: `openspec-kit2/schema/action-schema.md`
- kind: insert-after
- sep: paragraph
- source: AD143; sessions H-S2
~~~~~~old
`git log --format=%(trailers)` is the routing log. Trailers record that the
transition happened; they are never the current state. State is derived from
the records (an idea with an intent and no change naming it is not started on,
however far its planning got; no state property is written; owner,
2026-10-27). The tool checks that each disposition or blocker entry has a
commit whose trailers name it, and that a trailer names only entries the
commit contains.
~~~~~~
~~~~~~new
`Osgk-Session` names the session that made the commit: its profile, then its reference, as `osgk session` issued it. The line is repeated for each worker session whose drafts the commit carries. A target's sessions are found from these lines (command `session`, `find`). A line records who made a commit. It never says which session is the target's planner session now: the session's own label says that.

`Osgk-Context` is written only when the session context was reset for a reason that the target action's own fields do not require (rule `sessions.context`, "Record a reset"). It names the choice, `fresh` or `branch`, and its reason, in one line. The route's command writes it in the route's commit. When a reset follows a delivery that failed after that commit, the line is stored with the session that was started, and that session's first commit carries it. A route that resumes writes no such line.
~~~~~~

## OP-P91 · `session-launch` › Definition
- target: `openspec-kit2/framework.md`
- within: `## session-launch ·`
- kind: replace
- source: AD145; sessions H-S4
~~~~~~old
Run by the route command of every `next` and `re-route` route whose target's Context is `fresh` or `fork`; also the manual fallback. After the route's commit, starts the target action's session where its Context calls for one, in the change's worktree, and delivers a packet the command composes from structured fields: the approval the transition rests on (source and the owner's words), the target action and its target, the branch and checkpoint. The smallest transfer that gives the receiving session the exact governed state it needs is the route's commit plus this packet. The packet routes the session and restates no scope, tasks, procedure or plan content; the receiver reads the repository and takes its authority from its own action and records. One command from the worktree derives repository, branch, change and checkpoint; the caller never supplies them. A launch confirmation setting (`always-ask`, `ask-on-escalation`, `always-external`) is the command's install-time configuration, applied to lifecycle and reviewer launches alike; when it asks, the question is part of the transition, not a stop of the work. The recorded approval covers that one handoff only. The receiver's command runs its own admission and placement checks; a mismatch means the approval does not apply. Never a direct send to an existing session; never direct Paseo commands around the helper.
~~~~~~
~~~~~~new
Run by the route command of every `next` and `re-route` route; also the manual fallback. Before the route's commit, it settles the route's kind from the target action's Profile and Context (`sessions.route-kinds`): continue here, hand the work to another session, or return to the target's planner session. It also settles which session receives the work (`sessions.context`): the session that already holds it, which is the default; a branch of that session; or a fresh one. It settles a reset itself where the records and the sessions show the reason, takes one that the session taking the route names with its reason, and writes a reset as one line in the route's commit. It shows the target action's own considerations with the route (schema §6a). After the route's commit, where a session is started or reached, it calls `osgk session` (command `session`): `send` for a session that already holds the work; `start` for a fresh session and `branch` for a branch, in the place that `sessions.launches` gives for it ("Where a session runs"); `return` for the target's planner session, which starts a fresh planner session when none is open. The command composes the packet from structured fields: the approval the transition rests on (the owner's words, or the owner act that covers the launch), the target action and its target, the branch and checkpoint. The smallest transfer that gives the receiving session the exact governed state it needs is the route's commit plus this packet. The packet routes the session and restates no scope, tasks, procedure or plan content; the receiver reads the repository and takes its authority from its own action and records. One command from the worktree derives repository, branch, change and checkpoint; the caller never supplies them. A launch confirmation setting (`always-ask`, `ask-on-escalation`, `always-external`) is the command's install-time configuration, applied to lifecycle and reviewer launches alike; when it asks, the question is part of the transition, not a stop of the work. The recorded approval covers that one handoff only. The receiver's command runs its own admission and placement checks; a mismatch means the approval does not apply. Nothing is sent to an existing session except through `send` and `return`; no session is started, reached or closed around `osgk session`.
~~~~~~

## OP-P92 · `session-launch` › Effects
- target: `openspec-kit2/framework.md`
- within: `## session-launch ·`
- kind: replace
- source: AD146; sessions H-S5
~~~~~~old
Starts the target action's session and delivers the packet; a declined or unavailable launch returns the same packet as a copyable manual handoff. A verified shared-local or same-session transfer verifies the exact local checkpoint and never pushes merely for a handoff, and a handoff never publishes because another agent is taking over.
~~~~~~
~~~~~~new
Continues in this session; or hands the work to the target action's session, which it resumes, branches or starts fresh, and delivers the packet; or delivers the packet to the target's planner session, starting a fresh planner session when none is open and leaving the result in the records when the packet cannot be delivered now. A declined or unavailable launch returns the same packet as a copyable manual handoff. A verified shared-local or same-session transfer verifies the exact local checkpoint and never pushes merely for a handoff, and a handoff never publishes because another agent is taking over.
~~~~~~

## OP-P93 · `session-launch` › Kit source: redefined by roadmap item A6b
- target: `openspec-kit2/framework.md`
- within: `## session-launch ·`
- kind: insert-after
- sep: space
- source: AD147; sessions H-S6 (the build rewrites the pointers to the two draft files, so the new text as written is in the result 0 times)
- occurs: 0
~~~~~~old
`conversion/frame/catalogue-additions.md` `command:session-launch`; the launch confirmation setting is assumption A1.
~~~~~~
~~~~~~new
Redefined by roadmap item A6b (`drafts/sessions.md`: `sessions.route-kinds` and command `session`): the id is kept, and the command now settles each route's kind and starts or reaches sessions through `osgk session`; the clause tables are in `drafts/sessions.mapping.md` (H-S4, H-S5).
~~~~~~

## OP-P94 · `model-roles` › Definition: who runs it
- target: `openspec-kit2/framework.md`
- within: `## model-roles ·`
- kind: replace
- source: AD152; sessions H-S11
~~~~~~old
Run read-only by `session-launch` and `reviewer-dispatch`, and by the presiding agent to compose a launch statement.
~~~~~~
~~~~~~new
Run read-only by `osgk session start` (command `session`), which `session-launch` and `reviewer-dispatch` call, and by the presiding agent to compose a launch statement.
~~~~~~

## OP-P95 · preamble `blocked-route`: the question in the blocker entry
- target: `openspec-kit2/framework.md`
- within: `## blocked-route ·`
- kind: insert-after
- sep: space
- source: AD154; sessions H-S13
~~~~~~old
the blocker entry names the owner question as what would unblock it (schema §4, where a step may stop).
~~~~~~
~~~~~~new
The blocker entry gives the question exactly as the session means it and names the session that asks. The planner settles it when it may, and otherwise brings it to the owner in its own words, without changing the issue or the facts (`sessions.owner-questions`).
~~~~~~

## OP-P96 · `change.execute` › Purpose: where the owner's decision comes back from
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## change.execute ·`
- kind: replace
- source: AD155; sessions H-S14 (a)
~~~~~~old
Runs whole on every entry, first and re-entry alike; what the owner decides at review.dispose's stop comes back as an open item.
~~~~~~
~~~~~~new
Runs whole on every entry, first and re-entry alike; what the owner decides, at the stop the question is routed to, comes back as an open item.
~~~~~~

## OP-P97 · `session-label` › Definition: where the label is kept
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## session-label ·`
- kind: replace
- source: AD156; sessions H-S15 (a). The last sentence, the stand-in file, is kept: the command does not exist until the runtime builds it
~~~~~~old
**Where it is kept.** The label belongs to the session, not to the repository, and is never committed. How a harness stores and shows it is the harness adapter's (roadmap item A6b). Where the command does not exist yet, as in the live check of this design, the label is the file `.osgk-session-label` at the root of the session's checkout, with the same lines, and the agent reads and writes that file in the command's place.
~~~~~~
~~~~~~new
**Where it is kept.** The label belongs to the session, not to the repository, and is never committed. It is stored with the session, and is read and written through `osgk session label` (command `session`). Each write also sets the session's name in the harness's own list of sessions, and `set` and `clear` return the label they replace. Where the command does not exist, the label is the file `.osgk-session-label` at the root of the session's checkout, with the same lines, and the agent reads and writes that file in the command's place.
~~~~~~

## OP-P98 · `session-label` › Definition: `osgk session start` writes the label of a session it starts
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## session-label ·`
- kind: insert-after
- sep: space
- source: AD156; sessions H-S15 (b)
~~~~~~old
**Who writes it.** An action command writes the GOVERNED label when admission passes, and rewrites `action` at each later admission.
~~~~~~
~~~~~~new
`osgk session start` writes the label of a session that it starts for governed work, and that session's own admission confirms it.
~~~~~~

## OP-P99 · `routing.follow-up-outcomes` › "Cleanup": a third cleanup moment
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.follow-up-outcomes ·`
- kind: replace
- source: AD157; sessions H-S16 (a)
~~~~~~old
**Cleanup.** List the orphaned follow-ups for the owner at two moments only: at `change.complete`'s acceptance stop, before the archive; and at the stop that closes an idea or confirms its sequence realized. Do not list them at any other time, such as the start of an action.
~~~~~~
~~~~~~new
**Cleanup.** List the orphaned follow-ups for the owner at three moments only: at `change.complete`'s acceptance stop, before the archive; at the stop that closes an idea or confirms its sequence realized; and in the cleanup that ends any other route that integrates a branch into the default branch (`sessions.cleanup`). Do not list them at any other time, such as the start of an action.
~~~~~~

## OP-P100 · `routing.follow-up-outcomes` › "A cleanup answer": an answer after the commit
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.follow-up-outcomes ·`
- kind: insert-after
- sep: space
- source: AD157; sessions H-S16 (b)
~~~~~~old
One the owner leaves unanswered stays `open` and is listed at the next cleanup.
~~~~~~
~~~~~~new
An answer that comes after that route has committed is applied in the same way, and waits for the next route's commit.
~~~~~~

## OP-P101 · `routing.follow-up-outcomes` › "At the close": a proposed idea at a cleanup
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.follow-up-outcomes ·`
- kind: replace
- source: AD157; sessions H-S16 (c)
~~~~~~old
One the owner does not take up stays a proposed idea, and is brought forward again only when later planning finds it aligned ("Proposed ideas").
~~~~~~
~~~~~~new
One the owner does not take up stays a proposed idea. It is brought forward again when later planning finds it aligned ("Proposed ideas"), or at a cleanup, once its origin has closed and nothing has taken it up (`sessions.cleanup`).
~~~~~~

## OP-P102 · preamble `follow-ups` › "Cleanup": three cleanup moments
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## follow-ups · Follow-ups`
- kind: replace
- source: AD157; sessions H-S16 (d)
~~~~~~old
**Cleanup.** A follow-up whose destination will never be worked on is listed for the owner at two cleanup moments only (`routing.follow-up-outcomes`, "Cleanup").
~~~~~~
~~~~~~new
**Cleanup.** A follow-up whose destination will never be worked on is listed for the owner at three cleanup moments only (`routing.follow-up-outcomes`, "Cleanup").
~~~~~~

## OP-P103 · cutover adapter item A7: the session interface takes the place of today's helper
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## A7 ·`
- kind: replace
- source: AD158; sessions H-S17
~~~~~~old
Until roadmap item A6b designs them, today's session helper still handles session launches, the planner session and new sessions. Starting a session for a follow-up the owner wants started now depends on that design (mapping, held item H-A6b-1), and so does starting one in another repository (held item H-A6b-8).
~~~~~~
~~~~~~new
At cutover the session interface, `osgk session` (command `session`), takes the place of today's session helper. Its `start` replaces the helper's `start`; `return` replaces the return to the planner; `wait` replaces the review poll; `close` replaces the close of a source session; and the session's label, with profile `planner`, replaces the planner mark. `send` and `branch` have no counterpart in today's helper, which starts a fresh session at every handoff: they carry work on in the session that holds it, or in a copy of it (`sessions.context`). The session's name in the harness's own list takes the place of the footer (`sessions.planner`, "No state line"). A follow-up the owner wants started now gets a fresh planner session in one step (`sessions.from-a-follow-up`). A session in another repository starts as `sessions.another-repository` says.
~~~~~~

## OP-P104 · preamble `follow-ups` › "Start now": a planner session for the follow-up's target
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## follow-ups · Follow-ups`
- kind: replace
- source: AD159; sessions H-S18 (a)
~~~~~~old
When the owner answers "now", that is a request to work on the follow-up's target now, and it is routed as a new request (`routing.owner-messages`, "New requests and switches").
~~~~~~
~~~~~~new
When the owner answers "now", that is a request to work on the follow-up's target now. Start a planner session for that target in one step: fresh from the follow-up's note, or as a branch of this session when the conversation itself is needed (`sessions.from-a-follow-up`). This session keeps its own target.
~~~~~~

## OP-P105 · preamble `follow-ups` › "Another repository", step 3
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## follow-ups · Follow-ups`
- kind: replace
- source: AD159; sessions H-S18 (b)
~~~~~~old
Switch to a checkout that is verified to be the other repository (a qualified checkout), and run that repository's own `idea.intent` with the note. Until the Governance Kit runs these actions, use its Improvement Capture workflow (`osgk-improvement-capture`).
~~~~~~
~~~~~~new
Start a planner session in a checkout on this host that is verified to be the other repository (a qualified checkout), with the note. It enters that repository's own `idea.intent`, and nothing returns here (`sessions.another-repository`). Until the Governance Kit runs these actions, that session uses its Improvement Capture workflow (`osgk-improvement-capture`).
~~~~~~

# The follow-up and routing held items (routing H-R1, H-R2, H-R6, H-R9, H-R11, H-R14), with the mechanics items on the same steps

## OP-P106 · `idea.intent`: Purpose: leave for now
- target: `openspec-kit2/framework.md`
- within: `## idea.intent · `
- kind: replace
- source: AD77; routing H-R1
~~~~~~old
Explore and define with the owner, in conversation, their concrete practical objective: the problem or opportunity, the owner-visible outcome and who it is for, the numbered definition of done and the measures of success. Approve it, write it as the intent entry, and send it to research. The same action takes in a defect, a documentation or usability finding, an enhancement or a capability idea, with whatever evidence arrived with it, and leaves it approved and recorded: no change created, no implementation authorized, no external effect.
~~~~~~
~~~~~~new
Explore and define with the owner, in conversation, their concrete practical objective: the problem or opportunity, the owner-visible outcome and who it is for, the numbered definition of done and the measures of success. Approve it, write it as the intent entry, and send it to research or leave it at its intent for now. The same action takes in a defect, a documentation or usability finding, an enhancement or a capability idea, with whatever evidence arrived with it, and leaves it approved and recorded: no change created, no implementation authorized, no external effect.
~~~~~~

## OP-P107 · `idea.intent` › `read-context`: the proposed ideas are read; Ref: helpers `follow-up`
- target: `openspec-kit2/framework.md`
- within: `## idea.intent · `
- kind: replace
- source: AD77; routing H-R1
~~~~~~old
1. observe `read-context` · Before asking the owner anything, read what exists: the project's active changes with their task status and the list of its specs, the project's own context and conventions, and the idea's own intent, research and ledger, which every action re-reads on entry, whether the owner has returned to the idea or a correction brought it back. Read every idea's current summary (fact `idea.summary`, the intent's `summary` line) to find related targets and overlapping work without opening bodies. Read in full, with their scenarios, the specs and existing changes the objective rests on, rather than the inventory line; for a very large spec, read the requirements that match the objective with their scenarios, and say so. Gather only read-only input relevant to the objective, so the conversation builds on what the repository already holds instead of asking the owner for it.
   - Ref: facts `project.inventory`, `project.context`, `project.spec-text`, `idea.summary`; helpers `openspec-show`
~~~~~~
~~~~~~new
1. observe `read-context` · Before asking the owner anything, read what exists: the project's active changes with their task status and the list of its specs, the project's own context and conventions, and the idea's own intent, research and ledger, which every action re-reads on entry, whether the owner has returned to the idea or a correction brought it back. Read every idea's current summary (fact `idea.summary`, the intent's `summary` line) to find related targets and overlapping work without opening bodies. Read in full, with their scenarios, the specs and existing changes the objective rests on, rather than the inventory line; for a very large spec, read the requirements that match the objective with their scenarios, and say so. Gather only read-only input relevant to the objective, so the conversation builds on what the repository already holds instead of asking the owner for it. Read also the proposed ideas (`osgk follow-up list --new-idea`), and compare each with what the owner says they want to work on. Bring forward only those that align with it, connect to it or overlap it, and say how. Leave the others unmentioned (`routing.follow-up-outcomes`, 'Proposed ideas').
   - Ref: facts `project.inventory`, `project.context`, `project.spec-text`, `idea.summary`; helpers `openspec-show`, `follow-up`
~~~~~~

## OP-P108 · `idea.intent` › `review-objective`: overlaps with proposed ideas
- target: `openspec-kit2/framework.md`
- within: `## idea.intent · `
- kind: replace
- source: AD77; routing H-R1
~~~~~~old
3. review `review-objective` · before approval, a distinct proportional pass on the developed objective, with the assessment the reviews use and the minimum-sufficiency comparison: the objective is sound and justified for its audience; unique among existing ideas and related targets; evidence and assumptions, alternatives and costs where developed, sensitive content, boundaries and unresolved points stated; every done item and measure an observable claim; how the entry will read to its owner. Correct a supported defect only when it stays within the intended result, its boundaries and the owner's authority, then recheck what it affects; do not expand the objective for a nonblocking opportunity; carry every other material finding into the approval, and raise there any finding that changes what would be presented, leaves more than one consequential option open, or cannot be resolved from the available authority and evidence. Overlap is checked at two layers: the objective here, from every idea's summary and the accepted specs; the solution at change.propose's `review-solution` step, from the proposed surface.
   - Of: `develop-objective`
   - Against: `research` › report
   - Ref: rules `review.rigor`
   - Produces: `idea-ledger` › review
~~~~~~
~~~~~~new
3. review `review-objective` · before approval, a distinct proportional pass on the developed objective, with the assessment the reviews use and the minimum-sufficiency comparison: the objective is sound and justified for its audience; unique among existing ideas and related targets; every overlap with a proposed idea brought forward stated, with how it is managed; evidence and assumptions, alternatives and costs where developed, sensitive content, boundaries and unresolved points stated; every done item and measure an observable claim; how the entry will read to its owner. Correct a supported defect only when it stays within the intended result, its boundaries and the owner's authority, then recheck what it affects; do not expand the objective for a nonblocking opportunity; carry every other material finding into the approval, and raise there any finding that changes what would be presented, leaves more than one consequential option open, or cannot be resolved from the available authority and evidence. Overlap is checked at two layers: the objective here, from every idea's summary and the accepted specs; the solution at change.propose's `review-solution` step, from the proposed surface.
   - Of: `develop-objective`
   - Against: `research` › report
   - Ref: rules `review.rigor`
   - Produces: `idea-ledger` › review
~~~~~~

## OP-P109 · `idea.intent` › `approve-and-pursue-now`: Options: leave for now, withdraw; leave for now; the split, the two escapes and the lists at the stop; Ref: rules `routing.close-with-a-trace`, `routing.follow-up-outcomes`; helpers `follow-up`; Ask: leave for now; Ask: the follow-ups; Ref: rules `sessions.context`
- target: `openspec-kit2/framework.md`
- within: `## idea.intent · `
- kind: replace
- source: AD77; routing H-R1; AD179; mechanics H-M1; AD271; the Ref to the pasted rule `sessions.context` on the step that decides a route to another action (sessions mapping, "Which Ref lines cite the pasted rules")
~~~~~~old
4. judge `approve-and-pursue-now` · Approve and pursue now?
   When the objective has crystallized, summarize it as the intent entry would record it: the problem; the outcome and who it is for; boundaries; the evidence, its limitations and what it does not show; likely value; the numbered done items and measures of success; the open questions and which are deferred; and that approval creates no change and authorizes no implementation or external effect. Show it in prose adapted to the owner and the idea, never as files. Approval is the owner's explicit yes to the entry as presented, in their own message; it covers only that entry, and an entry whose outcome, boundaries, done items or measures differ needs a new approval. Answers to discovery questions, interest, deferral or agreement to revisit are not approval. If the objective, once discussed, overlaps substantially with an existing idea or target, the owner may route the idea there instead; nothing is written here, and the existing target takes the substance through its own governed update. When the overlap is with an item of another idea's sequence, present it for the owner's disposition. Withdraw this idea, because the work is already sequenced there: the idea is dropped and nothing is recorded. Or split the work between them: the owner approves here the planning operations that achieve the split. How a split is stated and carried to the other idea is the routing layer's. After approval, correct anything inside the approved outcome, boundaries, done items and measures without a stop; stop again only for a change to one of them. For an objective, the meaning `planning.protected-meaning` protects is this shape; its wording and the other details are the agent's under the approval, and the rule's new approval is needed for a change to the shape.
   - Options: approve and pursue now / revise / route elsewhere
   - Ref: rules `planning.protected-meaning`, `owner.authority`, `owner.clear-communication`; steps `develop-objective`
   - Stop: always
   - Ask: approve the intent entry as it would be written, including its open questions and which are deferred, or route the idea to an existing target instead of writing; for an overlap with an item of another idea's sequence, withdraw this idea or split the work. Recommend one.
~~~~~~
~~~~~~new
4. judge `approve-and-pursue-now` · Approve and pursue now?
   When the objective has crystallized, summarize it as the intent entry would record it: the problem; the outcome and who it is for; boundaries; the evidence, its limitations and what it does not show; likely value; the numbered done items and measures of success; the open questions and which are deferred; and that approval creates no change and authorizes no implementation or external effect. Show it in prose adapted to the owner and the idea, never as files. Approval is the owner's explicit yes to the entry as presented, in their own message; it covers only that entry, and an entry whose outcome, boundaries, done items or measures differ needs a new approval. Answers to discovery questions, interest, deferral or agreement to revisit are not approval. The owner may approve the entry and leave the idea at its intent for now: the entry is written and committed exactly as for pursuing it, and the action ends there. If the objective, once discussed, overlaps substantially with an existing idea or target, the owner may route the idea there instead; nothing is written here, and the existing target takes the substance through its own governed update. When the overlap is with an item of another idea's sequence, present it for the owner's disposition. Withdraw this idea, because the work is already sequenced there: the idea is dropped and nothing is recorded. Or split the work between them: the owner approves here the planning operations that achieve the split. A split is carried as `routing.primary-idea-first` says: each side is a follow-up for the idea it affects. For an idea that already has committed records, the two escapes close it: route elsewhere, when another idea takes or replaces its content, and withdraw. Either needs the trace table of `routing.close-with-a-trace`, shown here with every cell filled, and every open follow-up for the idea settled. With its question the stop lists the unconfirmed follow-ups this idea raised, as one list with one question, and the proposed ideas brought forward: those this idea would take and, for each other one that overlaps it, how the overlap is managed. A stop that closes the idea also lists the orphaned follow-ups, each with a recommendation (`routing.follow-up-outcomes`, 'At a stop', 'Proposed ideas', 'Closing an idea' and 'Cleanup'). After approval, correct anything inside the approved outcome, boundaries, done items and measures without a stop; stop again only for a change to one of them. For an objective, the meaning `planning.protected-meaning` protects is this shape; its wording and the other details are the agent's under the approval, and the rule's new approval is needed for a change to the shape.
   - Options: approve and pursue now / approve and leave for now / revise / route elsewhere / withdraw
   - Ref: rules `planning.protected-meaning`, `owner.authority`, `owner.clear-communication`, `routing.close-with-a-trace`, `routing.follow-up-outcomes`, `sessions.context`; helpers `follow-up`; steps `develop-objective`
   - Stop: always
   - Ask: approve the intent entry as it would be written, including its open questions and which are deferred, or approve it and leave the idea at its intent for now, or route the idea to an existing target instead of writing; for an overlap with an item of another idea's sequence, withdraw this idea or split the work.; and answer the follow-ups listed. Recommend one.
~~~~~~

## OP-P110 · `idea.intent` › `write-intent`: proposed ideas pointed at the idea; Ref: helpers `follow-up`
- target: `openspec-kit2/framework.md`
- within: `## idea.intent · `
- kind: replace
- source: AD77; routing H-R1
~~~~~~old
5. act `write-intent` · Write the intent entry exactly as approved; its Open questions name what research should settle and which the owner deferred. Then compare the written entry with what the owner approved: content, boundaries and effects. A material difference stops everything that would follow; repair it where the repair stays inside the approved outcome, boundaries, done items and measures; otherwise return to `approve-and-pursue-now` for a new decision, then compare again. Report what was written and any residual difference. No review covers the intent, so this step carries the fidelity check the reviews carry for the sequence, proposal and design.
   - Mutates: the idea artifact's intent entry
   - Produces: `idea` › intent
   - Blocked if: the written entry and the approval cannot be reconciled by a correction inside the approved shape or a new owner decision
~~~~~~
~~~~~~new
5. act `write-intent` · Write the intent entry exactly as approved; its Open questions name what research should settle and which the owner deferred. Then compare the written entry with what the owner approved: content, boundaries and effects. A material difference stops everything that would follow; repair it where the repair stays inside the approved outcome, boundaries, done items and measures; otherwise return to `approve-and-pursue-now` for a new decision, then compare again. Report what was written and any residual difference. No review covers the intent, so this step carries the fidelity check the reviews carry for the sequence, proposal and design. Then point at this idea each proposed idea that the owner said it takes (`osgk follow-up point <id> idea <slug>`).
   - Ref: helpers `follow-up`
   - Mutates: the idea artifact's intent entry
   - Produces: `idea` › intent
   - Blocked if: the written entry and the approval cannot be reconciled by a correction inside the approved shape or a new owner decision
~~~~~~

## OP-P111 · `idea.intent` › `record-evidence`: the two committing routes
- target: `openspec-kit2/framework.md`
- within: `## idea.intent · `
- kind: replace
- source: AD77; routing H-R1
~~~~~~old
7. act `record-evidence` · When evidence arrived with the idea (a bug report, logs, a transcript, something the owner observed), draft a supplied report entry for it in the research artifact, never in the conversation alone: what was observed, where and when, its provenance, what it shows and what it does not, observed kept apart from inferred, sanitized. Evidence is not meaning: it needs no approval and is committed with the intent by either route. Skip when nothing was supplied.
   - Ref: rules `evidence.validate-relative-to-claim`
   - Mutates: the research artifact: a report entry of kind supplied
   - Produces: `research` › report
~~~~~~
~~~~~~new
7. act `record-evidence` · When evidence arrived with the idea (a bug report, logs, a transcript, something the owner observed), draft a supplied report entry for it in the research artifact, never in the conversation alone: what was observed, where and when, its provenance, what it shows and what it does not, observed kept apart from inferred, sanitized. Evidence is not meaning: it needs no approval and is committed with the intent by the pursue now route or the left for now route. Skip when nothing was supplied.
   - Ref: rules `evidence.validate-relative-to-claim`
   - Mutates: the research artifact: a report entry of kind supplied
   - Produces: `research` › report
~~~~~~

## OP-P112 · `idea.intent` › route `pursue now`: route **left for now** added after it
- target: `openspec-kit2/framework.md`
- within: `## idea.intent · `
- kind: replace
- source: AD77; routing H-R1
~~~~~~old
- **pursue now** → idea.research
  - Kind: next
  - Decided by:
    - `approve-and-pursue-now` → approve and pursue now
    - `write-intent`
~~~~~~
~~~~~~new
- **pursue now** → idea.research
  - Kind: next
  - Decided by:
    - `approve-and-pursue-now` → approve and pursue now
    - `write-intent`
- **left for now** → left at its intent
  - Kind: end
  - Decided by:
    - `approve-and-pursue-now` → approve and leave for now
    - `write-intent`
~~~~~~

## OP-P113 · `idea.intent` › route `route elsewhere`: Information line added; route **withdraw** added after it
- target: `openspec-kit2/framework.md`
- within: `## idea.intent · `
- kind: replace
- source: AD77; routing H-R1
~~~~~~old
- **route elsewhere** → governance.routing
  - Kind: re-route
  - Decided by:
    - `approve-and-pursue-now` → route elsewhere
~~~~~~
~~~~~~new
- **route elsewhere** → governance.routing
  - Kind: re-route
  - Decided by:
    - `approve-and-pursue-now` → route elsewhere
  - Information:
    - writes `idea-ledger`: disposition entry (absorbed: the target and the commit that took the content; superseded: the target and the commit of the work that overtook it), with the trace table and its "Other open items", when the idea has committed records and the table is complete; nothing when nothing was written or the content has not moved yet
- **withdraw** → withdrawn
  - Kind: end
  - Decided by:
    - `approve-and-pursue-now` → withdraw
  - Information:
    - writes `idea-ledger`: disposition entry (withdrawn: why, and what was learned), with the trace table and its "Other open items", when the idea has committed records; nothing when nothing was written
~~~~~~

## OP-P114 · `idea.intent`: Notes: left for now; Notes: splits and overlaps; Notes: route elsewhere
- target: `openspec-kit2/framework.md`
- within: `## idea.intent · `
- kind: replace
- source: AD77; routing H-R1
~~~~~~old
"revise" at `approve-and-pursue-now` returns to `develop-objective`; it is not a route. There is no park and no resumption (owner, 2026-10-27): the pursue now route commits the written intent and any supplied report; an idea with an intent and no change naming it is not started on, however far its planning got, and planning never adopts or promotes it; the owner returns to it when they choose, through the routing layer, at whichever action its records call for, and every action re-reads the idea's records on entry, so no state is written. Carrying a relationship to other ideas (related targets, merging, splitting, folding) is the routing layer's (owner, 2026-10-24), and the owner disposes an overlap with another idea's sequence at the approval stop (owner, 2026-11-02, A3): a withdrawal drops the idea and records nothing, and a split's planning operations are approved there; how a split is stated and carried to the other idea, and routing for every overlap scenario, are roadmap item A6's to design; this action covers one idea's own path, with one escape (owner, 2026-10-25): at the approval stop the owner may route the idea to an existing target it overlaps, before the intent is written; the route commits nothing, and the routing layer takes it from there. Abandoning an idea before anything is written needs no route.
~~~~~~
~~~~~~new
"revise" at `approve-and-pursue-now` returns to `develop-objective`; it is not a route. There is no park and no resumption (owner, 2026-10-27): the pursue now route and the left for now route (owner, 2026-11-15) each commit the written intent and any supplied report, and left for now ends there and writes no state; an idea with an intent and no change naming it is not started on, however far its planning got, and planning never adopts or promotes it; the owner returns to it when they choose, through the routing layer, at whichever action its records call for, and every action re-reads the idea's records on entry, so no state is written. Carrying a relationship to other ideas (related targets, merging, splitting, folding) is the routing layer's (owner, 2026-10-24), and the owner disposes an overlap with another idea's sequence at the approval stop (owner, 2026-11-02, A3): a withdrawal drops the idea and records nothing, and a split's planning operations are approved there; a split and every overlap scenario follow `routing.primary-idea-first` and `routing.close-with-a-trace`; this action covers one idea's own path, with one escape (owner, 2026-10-25): at the approval stop the owner may route the idea to an existing target it overlaps, before the intent is written; the route commits nothing then, and `routing.primary-idea-first` takes it from there. A route elsewhere that writes the disposition has nothing left to route, because the other target already holds the content: routing reports the close, names that target and the commit, and enters no action. Abandoning an idea before anything is written needs no route.
~~~~~~

## OP-P115 · `idea.intent`: Notes: the second paragraph of the draft; Notes: the paragraph "Session context."
- target: `openspec-kit2/framework.md`
- within: `## idea.intent · `
- kind: replace
- source: AD77; routing H-R1; AD177; sessions H-S30 (a)
~~~~~~old
Drafted in pass 4b (distiller, 2026-10-25) from `conversion/planning/distillation.md` G1–G12 and G83; element-by-element trace in `history/adopted-drafts/planning.mapping.md`. Context contingency added by the change workflow's remediation C (distiller, 2026-10-27, owner decision AU5 and leave Q4; frame row 267, change rows R28b, R28d; a missing entry reads `same` by schema §6a, owner 2026-10-27, change for-owner Q1). The research report's conditional record on the Records line follows schema §11. A3 (owner, 2026-11-02): the decision boundary in `develop-objective` and `approve-and-pursue-now` (B1 input, tested as B1b's H1, which kept it); proportional spec reading in `read-context` (B1b report §6); the objective-layer overlap dispositions at `approve-and-pursue-now` (walkthrough #4 as amended at A3's plan confirmation); PA20 above.
~~~~~~
~~~~~~new
Drafted in pass 4b (distiller, 2026-10-25) from `conversion/planning/distillation.md` G1–G12 and G83; element-by-element trace in `history/adopted-drafts/planning.mapping.md`. Context contingency added by the change workflow's remediation C (distiller, 2026-10-27, owner decision AU5 and leave Q4; frame row 267, change rows R28b, R28d; a missing entry reads `same` by schema §6a, owner 2026-10-27, change for-owner Q1). The research report's conditional record on the Records line follows schema §11. A3 (owner, 2026-11-02): the decision boundary in `develop-objective` and `approve-and-pursue-now` (B1 input, tested as B1b's H1, which kept it); proportional spec reading in `read-context` (B1b report §6); the objective-layer overlap dispositions at `approve-and-pursue-now` (walkthrough #4 as amended at A3's plan confirmation); PA20 above.
A proposed idea is pointed at this idea once its intent is written, on the owner's yes at the stop, and from then on it is among the idea's open items (owner, 2026-11-16, design D10 of change `design-routing-follow-ups-and-focus`). Nothing is written for it in this idea's ledger. If the owner declines the intent, nothing is created and the follow-up stays a proposed idea. The comparison with the proposed ideas, which brings forward only those that align with what the owner wants to work on, is the owner's direction of 2026-11-16 (designs D11 and D12). An item offered outside GOVERNED enters here on the owner's yes (preamble `follow-ups`, "Outside GOVERNED"): the action adds it as an open follow-up for this idea, and its ordinary route commits it.
**Session context.** Resume: the owner's conversation is the input, so this action runs in the idea's planner session. A correction that comes back here from a change resumes that session too, when it is still the idea's planner session. Fresh only for a correction classed effectively new, on the owner's yes. A follow-up taken "now" starts the planner session of another target: fresh from the follow-up's note, or a branch when the conversation itself is needed (`sessions.from-a-follow-up`).
~~~~~~

## OP-P116 · preamble `open-items`: Statement: the open follow-ups are among the open items
- target: `openspec-kit2/framework.md`
- within: `## open-items · `
- kind: replace
- source: AD76; routing H-R2
~~~~~~old
Every action command observes one always-used fact, stated here once: the open items addressed to this action. It holds the lines `review.dispose` accepted and routed here, each with the entry it corrects, its class (fidelity or substance), its reach and the exact realization the disposition accepted where there is one; any blocker that stopped this action; and the lines the command derives itself by comparing each entry this action reads, at the base commit recorded on the action's own latest Record, with that entry now, together with the diff (for example a proposal and design newer than the specs and tasks). The command pastes them with the action, so a fresh session reads them exactly as the continuing session does, and nothing is taken from the conversation or briefed again.
~~~~~~
~~~~~~new
Every action command observes one always-used fact, stated here once: the open items addressed to this action. It holds the lines `review.dispose` accepted and routed here, each with the entry it corrects, its class (fidelity or substance), its reach and the exact realization the disposition accepted where there is one; any blocker that stopped this action; the open follow-ups for this target (fact `follow-ups.open`); and the lines the command derives itself by comparing each entry this action reads, at the base commit recorded on the action's own latest Record, with that entry now, together with the diff (for example a proposal and design newer than the specs and tasks). The command pastes them with the action, so a fresh session reads them exactly as the continuing session does, and nothing is taken from the conversation or briefed again.
~~~~~~

## OP-P117 · preamble `open-items`: Statement: a follow-up is input to verify; Statement: the four drafted paragraphs on follow-ups, added at the end, with the sentence that names what carries their reads and writes
- target: `openspec-kit2/framework.md`
- within: `## open-items · `
- kind: replace
- source: AD76; routing H-R2; AD203; mechanics H-M25
~~~~~~old
The agent treats each item as a finding of this action. It applies only the lines routed here and never assesses, disposes or confirms them again. The open items are the action's input, not a start marker: on every entry, first run or not, the action runs its procedure from the first step, and each step confirms the record the items do not touch or remakes the one they do, so a later judgment always has everything before it as context and the unaffected meaning, decisions, documentation entries and evidence are preserved. An approval stop is not re-asked when what was approved is unchanged, unless an open item routed to it is an owner question for that stop; then the stop asks it (schema §4). The items are applied together, as one batch, in the one commit the route makes. The record header on everything written says the action was entered from `review.dispose` and names the authority the correction rests on.
~~~~~~
~~~~~~new
The agent treats each item as a finding of this action. It applies only the lines routed here and never assesses, disposes or confirms them again. A follow-up for this target is the exception: it is input to verify, which the action takes up or leaves open as below. The open items are the action's input, not a start marker: on every entry, first run or not, the action runs its procedure from the first step, and each step confirms the record the items do not touch or remakes the one they do, so a later judgment always has everything before it as context and the unaffected meaning, decisions, documentation entries and evidence are preserved. An approval stop is not re-asked when what was approved is unchanged, unless an open item routed to it is an owner question for that stop; then the stop asks it (schema §4). The items are applied together, as one batch, in the one commit the route makes. The record header on everything written says the action was entered from `review.dispose` and names the authority the correction rests on.
**Follow-ups for this target.** The open items also hold the open follow-ups for the action's target (fact `follow-ups.open`): each with its id, its one-line summary, where it came from and its analysis note. The command pastes them at the start of every action on the idea or the change, under a heading of their own, separate from the review lines that `review.dispose` routed here. A follow-up that is `unconfirmed` is not shown. The three workers (`research.execute`, `execute.worker`, `review.worker`) are shown none: the action that launches a worker tells it what it needs to know from them. The follow-ups are read and written through command `follow-up` and fact `follow-ups.open`.

**What to do with one.** Treat a follow-up for this target as input to verify, not as a finding to apply. Take it up within this action's own procedure and approval: check its analysis note and its evidence as claims, and write no copy of them, because the follow-up's file stays the record. A change to the objective, the sequence or the plan is developed and approved here. Then settle it with the helper:

- run `osgk follow-up done` with what took it, when this action has carried it out; at `change.propose`, when the change's proposal and design take it; or at `change.write`, when the change's plan takes it;
- run `osgk follow-up drop` with the owner's words, when the owner agrees that it is not needed;
- or leave it `open` and say so. It is shown again at the target's next action.

**During execution.** `change.execute` does not take up a follow-up for its change. A new one goes to `review.dispose` by the blocked route (preamble `follow-ups`, "During execution"). `review.dispose` verifies it as it verifies a finding. When a follow-up changes the plan, the plan is corrected before execution resumes, and the action that makes the correction runs `done`. One that concerns only the delivery stays `open` for `review.delivery`, and execution resumes. `review.delivery` verifies it with the delivery: when the delivery carried it out, run `osgk follow-up done`, naming the change and the delivery commit. One the delivery did not carry out stays `open` for the acceptance stop.

**Before a close.** A change is not archived while a follow-up for it is `open`. An idea settles every open follow-up for it when a change is proposed from it, except one that belongs to a later item of its sequence or to the sequence itself, and before it closes (`routing.follow-up-outcomes`, "The closing rule", "An idea that becomes a change" and "Closing an idea").
~~~~~~

## OP-P118 · preamble `open-items`: Kit source: where the paragraphs on follow-ups come from (the drafted item's Kit source)
- target: `openspec-kit2/framework.md`
- within: `## open-items · `
- kind: replace
- source: AD76; routing H-R2
~~~~~~old
`conversion/change/distillation.md` G40 (R9c, R14b, R29a, R41a, R42f, R43a, R84b, R95b, R104a, R108a, R126a); schema §6b (owner, 2026-10-26); STATUS 2026-10-26 ("the preamble's open-items fact"). The kit's packet fields, record names and label classes are cut as G40 records (M4, M8). Remediation C (2026-10-27): the whole procedure runs on every entry and the approval stop is not re-asked when unchanged (owner, AU2), except for an owner question routed to it (schema §4; A4a, 2026-11); the header line, the downstream list and the overtaken resolution (owner, the several-findings rule of 2026-10-27); the start-step sentence of 2026-10-26 is retired.
~~~~~~
~~~~~~new
`conversion/change/distillation.md` G40 (R9c, R14b, R29a, R41a, R42f, R43a, R84b, R95b, R104a, R108a, R126a); schema §6b (owner, 2026-10-26); STATUS 2026-10-26 ("the preamble's open-items fact"). The kit's packet fields, record names and label classes are cut as G40 records (M4, M8). Remediation C (2026-10-27): the whole procedure runs on every entry and the approval stop is not re-asked when unchanged (owner, AU2), except for an owner question routed to it (schema §4; A4a, 2026-11); the header line, the downstream list and the overtaken resolution (owner, the several-findings rule of 2026-10-27); the start-step sentence of 2026-10-26 is retired. The paragraphs on follow-ups: owner revision, 2026-11-15 (confirmed meaning, outcome 4), as the owner changed it on 2026-11-16 after Change Review round 3 (design D10 of change `design-routing-follow-ups-and-focus`, items 4 and 5): a target's actions start with the follow-ups that are for it. Changed by the owner's answers after Change Review round 4 (design D11): the evidence is checked and not copied (for-owner Q13); an idea's follow-ups are settled when a change is proposed from it (Q12); `review.delivery` marks a delivered follow-up done (round 4 Review Finding 2). Changed by design D12: at `change.propose` the proposal and design take a follow-up, and at `change.write` the plan does (the review of D11, Review Findings 1 and 4).
~~~~~~

## OP-P119 · `idea.research` › `research-needed`: Ref: rules `sessions.context`
- target: `openspec-kit2/framework.md`
- within: `## idea.research · `
- kind: replace
- source: AD271; the Ref to the pasted rule `sessions.context` on the step that decides a route to another action (sessions mapping, "Which Ref lines cite the pasted rules")
~~~~~~old
1. judge `research-needed` · Is research needed, and how much?
   Read the intent's open questions and any report supplied with the idea first. Three honest answers: none, because the evidence at hand resolves the decision; some now, with questions, budgets and stop conditions; none now, with the open questions recorded in the plan entry as deferred and the condition that would reopen them (deferred questions return through the dispose actions' "more research" routes or the owner's feedback). For a defect against an accepted spec, confirming the spec and the failure is usually the whole research. A spike or investigation the conversation suggested is a research question with its budget and stop condition; a proposed experiment first passes the experiment gate.
   - Options: some now / none, the evidence resolves it / none now, questions deferred
   - Ref: rules `research.sources-and-depth`, `evidence.experiments`
   - Produces: `research` › plan
~~~~~~
~~~~~~new
1. judge `research-needed` · Is research needed, and how much?
   Read the intent's open questions and any report supplied with the idea first. Three honest answers: none, because the evidence at hand resolves the decision; some now, with questions, budgets and stop conditions; none now, with the open questions recorded in the plan entry as deferred and the condition that would reopen them (deferred questions return through the dispose actions' "more research" routes or the owner's feedback). For a defect against an accepted spec, confirming the spec and the failure is usually the whole research. A spike or investigation the conversation suggested is a research question with its budget and stop condition; a proposed experiment first passes the experiment gate.
   - Options: some now / none, the evidence resolves it / none now, questions deferred
   - Ref: rules `research.sources-and-depth`, `evidence.experiments`, `sessions.context`
   - Produces: `research` › plan
~~~~~~

## OP-P120 · `idea.research` › `delegate-research`: Ref: helpers `session`
- target: `openspec-kit2/framework.md`
- within: `## idea.research · `
- kind: replace
- source: AD180; mechanics H-M2
~~~~~~old
5. delegate `delegate-research` · Hand each delegated question, or independent group of questions, to a fresh research.execute session and wait. Each unit receives its packet from the plan: the question, sources and methods, budget and stop condition, and what to return. The worker never reframes the question and never talks to the owner.
   - Invokes: `research.execute`
   - Passes: `research`: the plan entry's packets for this unit
   - Expects: `research`: report entries, one per question, each answered, stopped at the budget or blocked
   - Then: `review-research`
   - Blocked if: a unit returns nothing usable
~~~~~~
~~~~~~new
5. delegate `delegate-research` · Hand each delegated question, or independent group of questions, to a fresh research.execute session and wait. Each unit receives its packet from the plan: the question, sources and methods, budget and stop condition, and what to return. The worker never reframes the question and never talks to the owner.
   - Ref: helpers `session`
   - Invokes: `research.execute`
   - Passes: `research`: the plan entry's packets for this unit
   - Expects: `research`: report entries, one per question, each answered, stopped at the budget or blocked
   - Then: `review-research`
   - Blocked if: a unit returns nothing usable
~~~~~~

## OP-P121 · `idea.research` › `review-research`: Ref: rules `sessions.context`
- target: `openspec-kit2/framework.md`
- within: `## idea.research · `
- kind: replace
- source: AD271; the Ref to the pasted rule `sessions.context` on the step that decides a route to another action (sessions mapping, "Which Ref lines cite the pasted rules")
~~~~~~old
6. review `review-research` · the research is complete for the decision it serves, one line per question of the plan: each answered to the confidence the decision needs within its budget, or deferred with its reopening condition; key claims spot-checked against their sources, observed kept apart from inferred, contradictions resolved or flagged; no material gap. A question that came back incomplete is a corrected line: another round is planned at `plan-questions` with what is still open and why the last round did not settle it, within the round limit; repeating a round the same way is not a new round. At the round limit, or when the cost passes the plan's threshold, the line stays open. A result that puts the objective itself in question is an open line whose reach is the objective, recorded with what the evidence showed: the default findings route takes it to review.dispose, which routes it to idea.intent (this action has no backward route).
   - Of: `conduct-here`, `delegate-research`
   - Against: `research` › plan; `research` › report; `idea` › intent
   - Ref: rules `review.rigor`, `research.sources-and-depth`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`
   - Produces: `idea-ledger` › review
~~~~~~
~~~~~~new
6. review `review-research` · the research is complete for the decision it serves, one line per question of the plan: each answered to the confidence the decision needs within its budget, or deferred with its reopening condition; key claims spot-checked against their sources, observed kept apart from inferred, contradictions resolved or flagged; no material gap. A question that came back incomplete is a corrected line: another round is planned at `plan-questions` with what is still open and why the last round did not settle it, within the round limit; repeating a round the same way is not a new round. At the round limit, or when the cost passes the plan's threshold, the line stays open. A result that puts the objective itself in question is an open line whose reach is the objective, recorded with what the evidence showed: the default findings route takes it to review.dispose, which routes it to idea.intent (this action has no backward route).
   - Of: `conduct-here`, `delegate-research`
   - Against: `research` › plan; `research` › report; `idea` › intent
   - Ref: rules `review.rigor`, `research.sources-and-depth`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`, `sessions.context`
   - Produces: `idea-ledger` › review
~~~~~~

## OP-P122 · `idea.research`: Notes: the paragraph "Session context."
- target: `openspec-kit2/framework.md`
- within: `## idea.research · `
- kind: replace
- source: AD177; sessions H-S30 (b)
~~~~~~old
Drafted in pass 4b (distiller, 2026-10-25) from G13–G15 and G84.
~~~~~~
~~~~~~new
Drafted in pass 4b (distiller, 2026-10-25) from G13–G15 and G84.
**Session context.** Resume: it runs in the planner session, which holds the objective that was just approved. The research itself goes to fresh workers when it is large, so that search output stays out of the planner's context (`research.execute`).
~~~~~~

## OP-P123 · `change.propose` › `review-solution`: the proposed ideas compared; Ref: helpers `follow-up`
- target: `openspec-kit2/framework.md`
- within: `## change.propose · `
- kind: replace
- source: AD103; routing H-R6
~~~~~~old
2. review `review-solution` · before approval, a distinct proportional pass on the solution with the assessment the reviews use: sound and justified by the objective and the research, with no material research gap; a simpler solution considered, with the credible baseline and the material differences, and no work absorbed from a later sequence item; alternatives not considered; unique, with related ideas and changes identified and absorption or routing elsewhere explored or ruled out; every done item and measure of success in the intent reached and observable; supporting work and proof tied to the objective; one change, not several; the effect envelope complete, each sensitive effect named; how the proposal and design will read to the owner. Correct supported defects within the approved objective and recheck what they affect; carry every other material finding into the approval. Overlap is checked at two layers: the objective at idea.intent; the solution here, from the proposed surface against every active change's design (the files and state it may change) and the ideas whose summaries (fact `idea.summary`) name the same capabilities.
   - Of: `what-solution`
   - Against: `idea` › intent; `research` › plan; `research` › report
   - Ref: rules `review.rigor`, `planning.minimum-sufficiency`, `planning.explore-stance`
   - Produces: `idea-ledger` › review
~~~~~~
~~~~~~new
2. review `review-solution` · before approval, a distinct proportional pass on the solution with the assessment the reviews use: sound and justified by the objective and the research, with no material research gap; a simpler solution considered, with the credible baseline and the material differences, and no work absorbed from a later sequence item; alternatives not considered; unique, with related ideas and changes identified and absorption or routing elsewhere explored or ruled out; the proposed ideas (`osgk follow-up list --new-idea`) compared with what the owner wants this change to do, only those that align with it, connect to it or overlap it brought forward, and every overlap stated with how it is managed (`routing.follow-up-outcomes`, 'Proposed ideas'); every done item and measure of success in the intent reached and observable; supporting work and proof tied to the objective; one change, not several; the effect envelope complete, each sensitive effect named; how the proposal and design will read to the owner. Correct supported defects within the approved objective and recheck what they affect; carry every other material finding into the approval. Overlap is checked at two layers: the objective at idea.intent; the solution here, from the proposed surface against every active change's design (the files and state it may change) and the ideas whose summaries (fact `idea.summary`) name the same capabilities.
   - Of: `what-solution`
   - Against: `idea` › intent; `research` › plan; `research` › report
   - Ref: rules `review.rigor`, `planning.minimum-sufficiency`, `planning.explore-stance`; helpers `follow-up`
   - Produces: `idea-ledger` › review
~~~~~~

## OP-P124 · `change.propose` › `single-change-or-sequence`: Ref: rules `sessions.context`
- target: `openspec-kit2/framework.md`
- within: `## change.propose · `
- kind: replace
- source: AD271; the Ref to the pasted rule `sessions.context` on the step that decides a route to another action (sessions mapping, "Which Ref lines cite the pasted rules")
~~~~~~old
4. judge `single-change-or-sequence` · Single change or sequence item?
   If developing the solution shows that the objective needs several sequenced changes, route to idea.propose-sequence ("several after all") instead of proposing one change; the sequence question is otherwise decided before this action and recorded in the ledger's sequencing decision. For a sequence item: the meaning stays inside the item's result and scope and the sequence's boundaries, its real dependencies are met, read from the derived item statuses the `sequence-status` helper shows (or the owner's planning-only authority names the unmet prerequisite and the later condition), and its open questions are settled.
   - Options: single change / sequence item / several after all
   - Ref: rules `planning.change-boundaries`, `roadmap.sequencing`, `roadmap.relationship`; facts `sequence.item-status`; helpers `sequence-status`
~~~~~~
~~~~~~new
4. judge `single-change-or-sequence` · Single change or sequence item?
   If developing the solution shows that the objective needs several sequenced changes, route to idea.propose-sequence ("several after all") instead of proposing one change; the sequence question is otherwise decided before this action and recorded in the ledger's sequencing decision. For a sequence item: the meaning stays inside the item's result and scope and the sequence's boundaries, its real dependencies are met, read from the derived item statuses the `sequence-status` helper shows (or the owner's planning-only authority names the unmet prerequisite and the later condition), and its open questions are settled.
   - Options: single change / sequence item / several after all
   - Ref: rules `planning.change-boundaries`, `roadmap.sequencing`, `roadmap.relationship`, `sessions.context`; facts `sequence.item-status`; helpers `sequence-status`
~~~~~~

## OP-P125 · `change.propose` › `approve-meaning`: the escapes, and the three lists at the stop; Ask: the follow-ups; Ref: rules `routing.close-with-a-trace`, `routing.follow-up-outcomes`; Ref: rules `sessions.context`
- target: `openspec-kit2/framework.md`
- within: `## change.propose · `
- kind: replace
- source: AD103; routing H-R6; AD271; the Ref to the pasted rule `sessions.context` on the step that decides a route to another action (sessions mapping, "Which Ref lines cite the pasted rules")
~~~~~~old
5. judge `approve-meaning` · Approve the meaning?
   Present the solution as the proposal and design will record it, in prose and shaped around what the owner must decide: the practical recommendation and why it is proposed; concrete before-and-after meaning for each intended change; the problem, the explored direction and the important design decisions with the alternatives rejected; the specification impact (every accepted behaviour contract preserved, or the capabilities whose deltas will be written); the proposed outcome and how each done item in the intent will be reached; the boundaries and non-goals that change and those that stay; the governing sequence item or the standalone objective; the affected artifacts and the direct dependency, risk, evidence and acceptance consequences; the credible baseline and what was removed or routed; and the effect envelope, which is protected meaning: every effect delivery may need beyond editing, building, testing and recording inside the approved paths, per host or environment, with production, destructive, private-data and permission-changing effects named one by one for the owner's explicit approval. State what approval does: the change folder is created and the proposal and design written, review follows, and execution starts by itself once the plan passes review, inside the effect envelope, when every review finding was fixed inside the approved meaning; the owner may say "plan only" with the approval, which holds the reviewed plan until the owner starts it; a finding that needs a change of meaning comes back to the owner; approval authorizes no implementation before the plan has passed review and no effect outside the envelope. The owner confirms exactly or revises. When `review-solution` found that the solution overlaps other work, present the overlap for the owner's disposition. For an overlap with an item of another idea's sequence, the dispositions are a split, so that both are updated, or withdrawal of the sequenced idea as superseded by standalone ideas or changes. How a disposition reaches the other work, and every other overlap scenario, are the routing layer's.
   - Options: approve and start now / revise / route elsewhere / withdraw
   - Ref: rules `planning.protected-meaning`, `planning.minimum-sufficiency`, `owner.authority`, `owner.clear-communication`; steps `what-solution`, `target-name`
   - Stop: always
   - Ask: approve the proposal and design as they would be written, including the effect envelope, and the target name; or, before anything is written, route the idea to an existing target the solution overlaps, or withdraw it because the objective or its solutions are unwise or unjustified; for an overlap the solution review found, the owner's disposition of it. Recommend one.
~~~~~~
~~~~~~new
5. judge `approve-meaning` · Approve the meaning?
   Present the solution as the proposal and design will record it, in prose and shaped around what the owner must decide: the practical recommendation and why it is proposed; concrete before-and-after meaning for each intended change; the problem, the explored direction and the important design decisions with the alternatives rejected; the specification impact (every accepted behaviour contract preserved, or the capabilities whose deltas will be written); the proposed outcome and how each done item in the intent will be reached; the boundaries and non-goals that change and those that stay; the governing sequence item or the standalone objective; the affected artifacts and the direct dependency, risk, evidence and acceptance consequences; the credible baseline and what was removed or routed; and the effect envelope, which is protected meaning: every effect delivery may need beyond editing, building, testing and recording inside the approved paths, per host or environment, with production, destructive, private-data and permission-changing effects named one by one for the owner's explicit approval. State what approval does: the change folder is created and the proposal and design written, review follows, and execution starts by itself once the plan passes review, inside the effect envelope, when every review finding was fixed inside the approved meaning; the owner may say "plan only" with the approval, which holds the reviewed plan until the owner starts it; a finding that needs a change of meaning comes back to the owner; approval authorizes no implementation before the plan has passed review and no effect outside the envelope. The owner confirms exactly or revises. When `review-solution` found that the solution overlaps other work, present the overlap for the owner's disposition. For an overlap with an item of another idea's sequence, the dispositions are a split, so that both are updated, or withdrawal of the sequenced idea as superseded by standalone ideas or changes. How a disposition reaches the other work, and every other overlap scenario, are the routing layer's. Either escape closes the idea, but only when the trace table of `routing.close-with-a-trace` is shown here with every cell filled and every open follow-up for the idea is settled. A route elsewhere taken before the other target has the content writes no disposition: the closing comes back as a follow-up for this idea. With its question the stop lists three things (`routing.follow-up-outcomes`, 'At a stop', 'An idea that becomes a change' and 'Proposed ideas'). First, the unconfirmed follow-ups the idea raised, as one list with one question. Second, every open follow-up for the idea, each settled here: taken into the change's proposal and design, pointed at another target, or dropped in the owner's words. None is passed on to the change. Only an idea with a sequence, which stays open until the sequence is realized, keeps a follow-up that belongs to a later item or to the sequence itself, and the stop names the item or the sequence. Third, the proposed ideas brought forward at `review-solution`: those the change would take and, for each other one that overlaps the solution, how the overlap is managed. When approving closes the idea, with the disposition became, the answers are recorded in its 'Other open items', and the orphaned follow-ups are listed, each with a recommendation ('Closing an idea' and 'Cleanup').
   - Options: approve and start now / revise / route elsewhere / withdraw
   - Ref: rules `planning.protected-meaning`, `planning.minimum-sufficiency`, `owner.authority`, `owner.clear-communication`, `routing.close-with-a-trace`, `routing.follow-up-outcomes`, `sessions.context`; steps `what-solution`, `target-name`
   - Stop: always
   - Ask: approve the proposal and design as they would be written, including the effect envelope, and the target name; or, before anything is written, route the idea to an existing target the solution overlaps, or withdraw it because the objective or its solutions are unwise or unjustified; for an overlap the solution review found, the owner's disposition of it.; and answer the follow-ups listed. Recommend one.
~~~~~~

## OP-P126 · `change.propose` › `write-meaning`: the follow-ups settled as answered; Ref: helpers `follow-up`
- target: `openspec-kit2/framework.md`
- within: `## change.propose · `
- kind: replace
- source: AD103; routing H-R6
~~~~~~old
6. act `write-meaning` · Once the owner has approved: create the change folder under the approved name on the default branch and write the proposal and the design whole, exactly as approved: the proposal pure OpenSpec; the design with its Decisions, the specification impact, the files and state it may change, the documentation result where material, and the Effect envelope. Nothing is written to the sequence entry: for a sequence item, the origin entry the route writes is what makes the item underway. Both artifacts are frozen until a review routes a meaning correction back; a fidelity finding re-enters here without a new approval. The branch and worktree come at execution.
   - Mutates: the change folder on the default branch: proposal and design
   - Produces: `change` › proposal; `change` › design
   - Blocked if: a change folder of the approved name already exists
~~~~~~
~~~~~~new
6. act `write-meaning` · Once the owner has approved: create the change folder under the approved name on the default branch and write the proposal and the design whole, exactly as approved: the proposal pure OpenSpec; the design with its Decisions, the specification impact, the files and state it may change, the documentation result where material, and the Effect envelope. Nothing is written to the sequence entry: for a sequence item, the origin entry the route writes is what makes the item underway. Both artifacts are frozen until a review routes a meaning correction back; a fidelity finding re-enters here without a new approval. The branch and worktree come at execution. Then settle the follow-ups as the owner answered at `approve-meaning`: run `osgk follow-up done <id>`, naming the new change and its commit, for each one the change's proposal and design take, whether it was for the idea or a proposed idea; the design names the id of each one, as a link. `point` or `drop` the others as answered.
   - Ref: helpers `follow-up`
   - Mutates: the change folder on the default branch: proposal and design
   - Produces: `change` › proposal; `change` › design
   - Blocked if: a change folder of the approved name already exists
~~~~~~

## OP-P127 · `change.propose` › route `meaning written`: Information: the disposition's 'Other open items'
- target: `openspec-kit2/framework.md`
- within: `## change.propose · `
- kind: replace
- source: AD103; routing H-R6
~~~~~~old
- **meaning written** → change.write
  - Kind: next
  - Decided by:
    - `single-change-or-sequence` → single change
    - `single-change-or-sequence` → sequence item
    - `approve-meaning` → approve and start now
    - `write-meaning`
  - Information:
    - writes `change-ledger`: origin entry: the idea and, for a sequence item, the item at the sequence commit it was read at, with the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded; and any planning-only exception or the owner's "plan only", or none
    - writes `idea-ledger`: disposition entry (outcome became: the new change and the commit that created it; the records stay on the `ideas` branch and the change links back)
    - passes `idea`: intent
    - passes `research`: report
~~~~~~
~~~~~~new
- **meaning written** → change.write
  - Kind: next
  - Decided by:
    - `single-change-or-sequence` → single change
    - `single-change-or-sequence` → sequence item
    - `approve-meaning` → approve and start now
    - `write-meaning`
  - Information:
    - writes `change-ledger`: origin entry: the idea and, for a sequence item, the item at the sequence commit it was read at, with the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded; and any planning-only exception or the owner's "plan only", or none
    - writes `idea-ledger`: disposition entry (outcome became: the new change and the commit that created it; the records stay on the `ideas` branch and the change links back), with its 'Other open items' (`routing.close-with-a-trace`)
    - passes `idea`: intent
    - passes `research`: report
~~~~~~

## OP-P128 · `change.propose` › route `route elsewhere`: Information: the disposition entry, when the trace table is complete
- target: `openspec-kit2/framework.md`
- within: `## change.propose · `
- kind: replace
- source: AD103; routing H-R6
~~~~~~old
- **route elsewhere** → governance.routing
  - Kind: re-route
  - Decided by:
    - `approve-meaning` → route elsewhere
  - Information:
    - passes `idea`: intent
    - passes `research`: report
~~~~~~
~~~~~~new
- **route elsewhere** → governance.routing
  - Kind: re-route
  - Decided by:
    - `approve-meaning` → route elsewhere
  - Information:
    - writes `idea-ledger`: disposition entry (absorbed: the target and the commit that took the content; superseded: the target and the commit of the work that overtook it), with the trace table and its 'Other open items', when the table is complete
    - passes `idea`: intent
    - passes `research`: report
~~~~~~

## OP-P129 · `change.propose` › route `withdraw`: Information: the trace table and 'Other open items'
- target: `openspec-kit2/framework.md`
- within: `## change.propose · `
- kind: replace
- source: AD103; routing H-R6
~~~~~~old
- **withdraw** → withdrawn
  - Kind: end
  - Decided by:
    - `approve-meaning` → withdraw
  - Information:
    - writes `idea-ledger`: disposition entry (outcome withdrawn: why the objective or its solutions are unjustified, and what was learned; no change folder is created)
~~~~~~
~~~~~~new
- **withdraw** → withdrawn
  - Kind: end
  - Decided by:
    - `approve-meaning` → withdraw
  - Information:
    - writes `idea-ledger`: disposition entry (outcome withdrawn: why the objective or its solutions are unjustified, and what was learned; no change folder is created), with the trace table and its 'Other open items'
~~~~~~

## OP-P130 · `change.propose`: Notes: route elsewhere; Notes: nothing left to route
- target: `openspec-kit2/framework.md`
- within: `## change.propose · `
- kind: replace
- source: AD103; routing H-R6
~~~~~~old
Two escapes at `approve-meaning`, before anything is written (owner, 2026-10-25): "route elsewhere" when developing the solution shows the idea overlaps an existing idea or change, so the owner sends it there; the route passes the intent and research as evidence and the routing layer qualifies the target and writes the absorbed disposition (owner, 2026-10-21/24, M8). "withdraw" when the solution shows the objective or its solutions unwise or unjustified; the withdrawn disposition records why and what was learned. Review comes after the proposal is written and cannot prevent the write; these escapes can. "revise" at `approve-meaning` returns to `what-solution`; it is not a route. A correction from review.dispose re-enters with the open items as input and the procedure runs whole: a fidelity line is a rewrite under the existing approval, which `approve-meaning` does not re-ask when what was approved is unchanged; a meaning line is developed again and approved again (schema §6b). Context is `same` except for a correction review.dispose classified effectively new and the owner approved, which gets a fresh planner: the contingency reads the coverage of the change ledger's review entry whose line was routed here, pasted with the open items; a first run has no such entry and the absent entry means `same`, never a block at step 0. The owner's yes at the approval covers the fresh planner and the isolated review after it. The specification impact (every accepted behaviour contract preserved, or the capabilities whose deltas will be written) is part of the design and approved with the meaning; change.write writes the specs accordingly and raises a line reaching the meaning when writing them shows the statement wrong. A written sequence alone supplies no approval and proves no prerequisite met; the origin entry is attribution, not a second lifecycle cursor (rule `roadmap.relationship`). The effect envelope's fields are in the design (Information `change`, Write rules); the Ask names what the owner must weigh. "several after all" leaves mid-procedure, before anything is written. There is no park (owner, 2026-10-27; Q3 of 2026-10-25 closed as "no home"): the owner either approves, and the proposal and design are written, or does not, and nothing is written; no approved meaning is carried outside the change folder, and when the owner returns to an idea whose meaning was never written the solution is developed and approved here again from the current records. A research review line that put the objective in question has already reached idea.intent through review.dispose by its reach, so this action does not raise it (owner, 2026-10-27, revising Q1 of 2026-10-25). The owner disposes overlap introduced by the solution at `approve-meaning` (owner, 2026-11-02, A3); routing to an existing target, every write to another idea's records, and routing for every overlap scenario, including a change already written that a new idea then affects, are the routing layer's (owner, 2026-10-21/24; roadmap item A6).
~~~~~~
~~~~~~new
Two escapes at `approve-meaning`, before anything is written (owner, 2026-10-25): "route elsewhere" when developing the solution shows the idea overlaps an existing idea or change, so the owner sends it there; the route passes the intent and research as evidence, `routing.primary-idea-first` enters the existing target's action, and this idea is closed as absorbed, with its trace, once that target has committed what it took (owner, 2026-10-21/24, M8). A route elsewhere that writes the disposition has nothing left to route: routing reports the close, names the target and the commit, and enters no action. "withdraw" when the solution shows the objective or its solutions unwise or unjustified; the withdrawn disposition records why and what was learned. Review comes after the proposal is written and cannot prevent the write; these escapes can. "revise" at `approve-meaning` returns to `what-solution`; it is not a route. A correction from review.dispose re-enters with the open items as input and the procedure runs whole: a fidelity line is a rewrite under the existing approval, which `approve-meaning` does not re-ask when what was approved is unchanged; a meaning line is developed again and approved again (schema §6b). Context is `same` except for a correction review.dispose classified effectively new and the owner approved, which gets a fresh planner: the contingency reads the coverage of the change ledger's review entry whose line was routed here, pasted with the open items; a first run has no such entry and the absent entry means `same`, never a block at step 0. The owner's yes at the approval covers the fresh planner and the isolated review after it. The specification impact (every accepted behaviour contract preserved, or the capabilities whose deltas will be written) is part of the design and approved with the meaning; change.write writes the specs accordingly and raises a line reaching the meaning when writing them shows the statement wrong. A written sequence alone supplies no approval and proves no prerequisite met; the origin entry is attribution, not a second lifecycle cursor (rule `roadmap.relationship`). The effect envelope's fields are in the design (Information `change`, Write rules); the Ask names what the owner must weigh. "several after all" leaves mid-procedure, before anything is written. There is no park (owner, 2026-10-27; Q3 of 2026-10-25 closed as "no home"): the owner either approves, and the proposal and design are written, or does not, and nothing is written; no approved meaning is carried outside the change folder, and when the owner returns to an idea whose meaning was never written the solution is developed and approved here again from the current records. A research review line that put the objective in question has already reached idea.intent through review.dispose by its reach, so this action does not raise it (owner, 2026-10-27, revising Q1 of 2026-10-25). The owner disposes overlap introduced by the solution at `approve-meaning` (owner, 2026-11-02, A3); routing to an existing target, every write to another idea's records, and routing for every overlap scenario, including a change already written that a new idea then affects, are the routing layer's (owner, 2026-10-21/24; roadmap item A6).
~~~~~~

## OP-P131 · `change.propose`: Notes: the paragraph "Session context."
- target: `openspec-kit2/framework.md`
- within: `## change.propose · `
- kind: replace
- source: AD177; sessions H-S30 (d)
~~~~~~old
A3 (owner, 2026-11-02): the solution-layer overlap dispositions at `approve-meaning` (walkthrough #4: "If decision to split then both should be updated or the sequenced idea should be marked withdrawn and superseded by two standalone ideas/changes").
~~~~~~
~~~~~~new
A3 (owner, 2026-11-02): the solution-layer overlap dispositions at `approve-meaning` (walkthrough #4: "If decision to split then both should be updated or the sequenced idea should be marked withdrawn and superseded by two standalone ideas/changes").
**Session context.** Resume: the conversation that developed the objective is the input to the meaning. Fresh only for a correction classed effectively new, where the earlier reasoning must not be inherited. The older planner session is then closed only on the owner's yes that names it.
~~~~~~

## OP-P132 · `idea.propose-sequence` › `single-change-or-sequence`: Ref: rules `sessions.context`
- target: `openspec-kit2/framework.md`
- within: `## idea.propose-sequence · `
- kind: replace
- source: AD271; the Ref to the pasted rule `sessions.context` on the step that decides a route to another action (sessions mapping, "Which Ref lines cite the pasted rules")
~~~~~~old
1. judge `single-change-or-sequence` · Single change or sequence?
   A change is one sufficient outcome. An objective that needs several sequenced changes, with decisions that must stay durable across them, becomes a sequence here, before any solution is proposed; research or architecture inside one sufficient change does not by itself need a sequence. A single change routes straight to change.propose, where the owner sees the decision; the route records the decision and its reason as a sequencing decision entry, which needs no approval, and the choice is not revisited there except through its "several after all" route.
   - Options: single change / sequence
   - Ref: rules `planning.change-boundaries`, `roadmap.sequencing`, `planning.minimum-sufficiency`
~~~~~~
~~~~~~new
1. judge `single-change-or-sequence` · Single change or sequence?
   A change is one sufficient outcome. An objective that needs several sequenced changes, with decisions that must stay durable across them, becomes a sequence here, before any solution is proposed; research or architecture inside one sufficient change does not by itself need a sequence. A single change routes straight to change.propose, where the owner sees the decision; the route records the decision and its reason as a sequencing decision entry, which needs no approval, and the choice is not revisited there except through its "several after all" route.
   - Options: single change / sequence
   - Ref: rules `planning.change-boundaries`, `roadmap.sequencing`, `planning.minimum-sufficiency`, `sessions.context`
~~~~~~

## OP-P133 · `idea.propose-sequence` › `approve-sequence`: the unconfirmed follow-ups at the stop; Ref: rules `routing.follow-up-outcomes`; Ask: the follow-ups; Ref: rules `sessions.context`
- target: `openspec-kit2/framework.md`
- within: `## idea.propose-sequence · `
- kind: replace
- source: AD112; routing H-R14; AD271; the Ref to the pasted rule `sessions.context` on the step that decides a route to another action (sessions mapping, "Which Ref lines cite the pasted rules")
~~~~~~old
3. judge `approve-sequence` · Approve the sequence?
   Present the whole conditional journey as the sequence entry would record it, so the objective, the sequencing rationale, the dependencies, the boundaries and each next usable state are easy to understand: each item with its result, scope, real-use scenario and dependencies; the simpler sequence considered and why this one is recommended; which item to start with. A written sequence alone supplies no approval and proves no prerequisite met; an earlier approval is reused only when it covers the same sequence exactly.
   - Options: approve and start now / revise
   - Ref: rules `roadmap.sequencing`, `planning.protected-meaning`, `owner.authority`, `owner.clear-communication`; steps `what-sequence`
   - Stop: always
   - Ask: approve the sequence entry as it would be written; choose the first item. Recommend one.
~~~~~~
~~~~~~new
3. judge `approve-sequence` · Approve the sequence?
   Present the whole conditional journey as the sequence entry would record it, so the objective, the sequencing rationale, the dependencies, the boundaries and each next usable state are easy to understand: each item with its result, scope, real-use scenario and dependencies; the simpler sequence considered and why this one is recommended; which item to start with. A written sequence alone supplies no approval and proves no prerequisite met; an earlier approval is reused only when it covers the same sequence exactly. With its question the stop lists the unconfirmed follow-ups this idea raised, as one list with one question (`routing.follow-up-outcomes`, 'At a stop').
   - Options: approve and start now / revise
   - Ref: rules `roadmap.sequencing`, `planning.protected-meaning`, `owner.authority`, `owner.clear-communication`, `routing.follow-up-outcomes`, `sessions.context`; steps `what-sequence`
   - Stop: always
   - Ask: approve the sequence entry as it would be written; choose the first item.; and answer the follow-ups listed. Recommend one.
~~~~~~

## OP-P134 · `idea.propose-sequence` › `write-sequence`: proposed ideas pointed at the idea; Ref: helpers `follow-up`
- target: `openspec-kit2/framework.md`
- within: `## idea.propose-sequence · `
- kind: replace
- source: AD112; routing H-R14
~~~~~~old
4. act `write-sequence` · Write the sequence entry exactly as approved, with the first item marked as the owner chose. Items carry no status: an item's status is derived from the changes that name it. A fidelity finding on the written entry is corrected here without a new approval; a finding that changes the sequence re-enters `what-sequence` and is approved again.
   - Mutates: the idea artifact's sequence entry
   - Produces: `idea` › sequence
~~~~~~
~~~~~~new
4. act `write-sequence` · Write the sequence entry exactly as approved, with the first item marked as the owner chose. Items carry no status: an item's status is derived from the changes that name it. A fidelity finding on the written entry is corrected here without a new approval; a finding that changes the sequence re-enters `what-sequence` and is approved again. Then point at this idea each proposed idea that the owner said the sequence takes (`osgk follow-up point <id> idea <slug>`).
   - Ref: helpers `follow-up`
   - Mutates: the idea artifact's sequence entry
   - Produces: `idea` › sequence
~~~~~~

## OP-P135 · `idea.propose-sequence`: Notes: the paragraph "Session context."
- target: `openspec-kit2/framework.md`
- within: `## idea.propose-sequence · `
- kind: replace
- source: AD177; sessions H-S30 (c)
~~~~~~old
A3 (owner, 2026-11-02): on a correction that leaves one item, the single change route also replaces the sequence entry (`idea` Write rules). A4a (2026-11): the replacement is that route's own write on `idea`, stated in its Information beside the sequencing decision entry, which names the sequence it replaces (schema §5, route writes; invariant 5a: removing a conditional record's earlier version is the route's write, not the record). On that path the route commits the sequencing decision entry and the rewritten artifact and no sequence record, since `what-sequence` and `write-sequence` did not run (invariant 4); no step mutates the artifact, so no step carries a Mutates for it.
~~~~~~
~~~~~~new
A3 (owner, 2026-11-02): on a correction that leaves one item, the single change route also replaces the sequence entry (`idea` Write rules). A4a (2026-11): the replacement is that route's own write on `idea`, stated in its Information beside the sequencing decision entry, which names the sequence it replaces (schema §5, route writes; invariant 5a: removing a conditional record's earlier version is the route's write, not the record). On that path the route commits the sequencing decision entry and the rewritten artifact and no sequence record, since `what-sequence` and `write-sequence` did not run (invariant 4); no step mutates the artifact, so no step carries a Mutates for it.
**Session context.** Resume: the planner session holds the objective and the research that the sequence is built from. Fresh only for a correction classed effectively new.
~~~~~~

## OP-P136 · `admission`: Definition: the records admit, and no label does; Definition: what it observes, the markers it reads, where the latest admitted action is read, and what it refuses; Definition: a change whose only folder is its archive
- target: `openspec-kit2/framework.md`
- within: `## admission · `
- kind: replace
- source: AD110; routing H-R11; AD245; mechanics H-M67; AD246; mechanics H-M68; AD256; mechanics H-M78; AD65; complete H-K1
~~~~~~old
Run by every action command and route command. It checks that the current frame admits the action and the write (the target, the owner-authorized entry and the authority they rest on), reading the records; no stored mode, and no entry merely naming the action, supplies admission, and a frame entry grants no effect beyond the action's own definition. It checks that the selected change's identity and its root agree, from OpenSpec status and apply instructions, fresh per invocation, a check that grants no authority. The facts admission reads (target existence, archive conflicts, entry compatibility, worktree and ancestry) are observed by the command, never asked of the agent. For a write it runs immediately before the admitted commit. A transfer to another session or environment verifies the exact accessible checkpoint before the action starts. Entry authority never waives it. Never agent-facing.
~~~~~~
~~~~~~new
Run by every action command and route command. It checks that the records admit the action and the write for the target the action is run for: the target, the owner's direction to enter and the approvals they rest on. No session label supplies admission, and neither does an entry that merely names the action. A label grants no effect beyond the action's own definition. When admission passes, the action command writes the session label (`session-label`) and renders the action with the always-on rules. It checks that the selected change's identity and its root agree, from OpenSpec status and apply instructions, fresh per invocation, a check that grants no authority. The facts admission reads (target existence, archive conflicts, entry compatibility, worktree and ancestry) are observed by the command, never asked of the agent. It observes the target's existence, its archive and the entry's compatibility from the current checkout and every registered worktree; the agent supplies none of them. It reads the target's markers in the current checkout and in every registered worktree of the repository: for a change, its active folder, its archive and its branch `change/<name>`; for a roadmap, `roadmaps/<name>/roadmap.md` and its archive; for an improvement, `improvements/features/<name>/improvement.md` or `improvements/bugs/<name>/improvement.md` and its archive. It reads the target's latest admitted action from the `action:` field of the header of the target's latest entry. It refuses a target of unknown kind or with an invalid name, a source it could read only in part or not at all, a source that changed while it read, and an archived or conflicting target (except an archived change read on its own branch, for Complete, Execute or Review), and it then checks where the write lands against the branch. For a write it runs immediately before the admitted commit. A transfer to another session or environment verifies the exact accessible checkpoint before the action starts. Entry authority never waives it. A change whose only local folder is its archive is admitted to change.complete only when all of these hold: the archived ledger holds the acceptance entry for the delivery the owner accepted; the tip is a committed blocked-route commit of this action; or, after a blocker whose only need is the owner's decision, review.dispose's disposition commit with reach none whose `of` names that blocker entry and whose parent is that blocked-route commit; or, after a pre-integration-check stop, review.delivery's passing commit for the correction that descends from it; in each case with a clean worktree; the delivery commit is unchanged except by that correction; exactly one archive location exists and no active folder; the tip is not an ancestor of the freshly read default (an already integrated change is refused, changing nothing); and the archived ledger's blocker entry names the stop's kind. After a pre-integration-check stop it also requires the correction change.execute recorded and review.delivery's passing entry for it. Admission permits entry, not effects. change.execute and review.delivery are admitted to the same change only under a recorded pre-integration-check stop. A missing, ambiguous or false condition refuses with the exact state and the decision or evidence needed. Never agent-facing.
~~~~~~

## OP-P137 · `research.execute`: Notes: the paragraph "Session context."
- target: `openspec-kit2/framework.md`
- within: `## research.execute · `
- kind: replace
- source: AD177; sessions H-S30 (i)
~~~~~~old
A returning action has no Records: its drafts are committed by idea.research's next route. Drafted in pass 4b (distiller, 2026-10-25) from G13, G16 and G85.
~~~~~~
~~~~~~new
A returning action has no Records: its drafts are committed by idea.research's next route. Drafted in pass 4b (distiller, 2026-10-25) from G13, G16 and G85.
**Session context.** A research question starts in a fresh worker. A follow-up on the same question resumes that worker, when its session is still open. A new question, or a worker whose result was off track, gets a fresh one.
~~~~~~

## OP-P138 · preamble `record-header`: Statement: the mode and target are the session label's
- target: `openspec-kit2/framework.md`
- kind: replace
- source: AD110; routing H-R11
~~~~~~old
The base commit every entry carries is the commit the command observed at entry, distinct from the trusted checkpoint the route committed. The approval an entry rests on is preserved in the entry itself, as the owner's words and the sequence they authorized, and no separate confirmation artifact exists; an earlier owner message is reused as the approval only when it covers the exact explanation and sequence. What an action declares before it writes (the authorized entry, the authority evidence, the workflow and gate, the approved scope, the branch and the checkpoint) is this header plus the route's commit and trailers; the working mode and the target are the routing layer's.
~~~~~~
~~~~~~new
The base commit every entry carries is the commit the command observed at entry, distinct from the trusted checkpoint the route committed. The approval an entry rests on is preserved in the entry itself, as the owner's words and the sequence they authorized, and no separate confirmation artifact exists; an earlier owner message is reused as the approval only when it covers the exact explanation and sequence. What an action declares before it writes (the authorized entry, the authority evidence, the workflow and gate, the approved scope, the branch and the checkpoint) is this header plus the route's commit and trailers; the working mode and the target are the session label's (`session-label`).
~~~~~~

# `change.complete`: the follow-ups at the acceptance stop and in the guard (routing H-R7, H-R8), the mechanics item on its steps (H-M9), and its explicit `blocked` route (complete D6)

## OP-P150 · `change.complete`: Purpose: the follow-ups listed after the archive
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change.complete · `
- kind: replace
- source: AD105; routing H-R8
~~~~~~old
Present the delivery review's evidence against the intent's done items, ask the owner to observe the items only they can and to approve completion, in one stop after independent review; then integrate and archive the change. Measures of success that need real use are recorded pending.
~~~~~~
~~~~~~new
Present the delivery review's evidence against the intent's done items, ask the owner to observe the items only they can and to approve completion, in one stop after independent review; then integrate and archive the change. Measures of success that need real use are recorded pending. After the archive, list the follow-ups the change raised, the next steps first.
~~~~~~

## OP-P151 · `change.complete` › `owner-acceptance`: the open items of the sequence's idea; a routed follow-up answer; the paragraph "Follow-ups", placed before "The acceptance entry"; Ask: the follow-ups; Ref: rules `routing.follow-up-outcomes`; helpers `follow-up`; Ref: rules `sessions.context`
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change.complete · `
- kind: replace
- source: AD104; routing H-R7; AD187; mechanics H-M9; AD271; the Ref to the pasted rule `sessions.context` on the step that decides a route to another action (sessions mapping, "Which Ref lines cite the pasted rules")
~~~~~~old
1. judge `owner-acceptance` · Is every done item the intent marks for the owner's observation accepted, and completion approved?\
   Present the delivery review's evidence per done item; the owner observes the items marked for them; the done items are the intent's.\
   **What to read:** Read the delivery review's entry at the delivery commit and take the evidence for each done item from the evidence entries its `outcome-evidenced` line names in `of`; read the intent's done items and success measures, and the open items addressed here.\
   **The review as it stands:** Give the review's result as it stands, with the limitations, risks and waivers it recorded: do not reassess it, supply a judgment it left out or demand a separate statement of success, and never infer success from ticked tasks, passing tests, a waiver or an earlier stop.\
   **Presenting the items:** Present the remaining items together, each with its claim, the evidence, the observation or decision asked, the expected result and the safe alternatives; take one combined answer, or go item by item when the owner asks.\
   **One result per item:** Each done item gets one result, recorded once: accepted on the evidence; for an item marked for the owner's observation, what the owner observed; not accepted, with what and why; not applicable, with why; waived, with the owner's exact words and the known limitation, never passed. A delivered document gains no owner observation the intent does not mark.\
   **Earlier acceptance:** Keep the results an earlier acceptance entry records and ask again only for an observation a later correction invalidated; when nothing accepted has changed, the stop is not asked again.\
   **The owner's answer:** Acceptance is the owner's answer here and is never inferred. The same ask says what a yes sets going, as one sequence: the archive, the one commit, integration into the default branch, and publication and cleanup under the installed policy; a local-only policy stays local.\
   **Last item of a sequence:** When the change is the last item of its sequence that is not dropped, the realized question goes in the same ask.\
   **Derived statuses:** Derived statuses are read only through `sequence-status`. Condition: a very easy projection of the latest statuses. One command (a kit helper) shows each sequence's items with their current derived status and the change behind each. It reads the active and archived changes and needs no agent judgment. Without the helper the derivation is not accepted. So when `sequence-status` cannot show them, the statuses are never worked out by reading the records: the fact cannot be observed and the action is blocked.\
   **The sequence:** The accepted delivery is evidence for the owner's answer, never the answer; a sequence impact the delivery review recorded is presented with the evidence, and nothing is written to the sequence.\
   **Routed owner questions:** An owner question that a blocker of this action raised and review.dispose routed here is asked in this stop, with the blocker's options, recommendation and risk: an exact waiver of a failed pre-integration check, which names the change, the failing result, the checked tree id and the risk and is recorded `pre-integration check: waived`, never passed; a resolution of a default-branch conflict that leaves accepted meaning unchanged (keep the default branch's version, or keep the change's, for the named paths); or a project-configuration fault only the owner can clear.\
   **The acceptance entry:** The acceptance entry names in `of` the delivery review entry and the evidence entries read, and records each item's result, the delivery commit, the owner's answer in their words and, when asked, the realized answer.
   - Options: yes / no
   - Ref: rules `owner.authority`, `verification.observable-completion`, `planning.outcome-fidelity`, `roadmap.relationship`; facts `sequence.item-status`; helpers `sequence-status`
   - Stop: always
   - Ask: confirm each done item marked for the owner's observation, and approve completion (integration and publication under the installed policy); for the last item of a sequence not dropped, read against the derived statuses (`sequence-status`), confirm that the sequence's objective is realized or say what remains
   - Produces: `change-ledger` › acceptance
~~~~~~
~~~~~~new
1. judge `owner-acceptance` · Is every done item the intent marks for the owner's observation accepted, and completion approved?\
   Present the delivery review's evidence per done item; the owner observes the items marked for them; the done items are the intent's.\
   **What to read:** Read the delivery review's entry at the delivery commit and take the evidence for each done item from the evidence entries its `outcome-evidenced` line names in `of`; read the intent's done items and success measures, and the open items addressed here.\
   **The review as it stands:** Give the review's result as it stands, with the limitations, risks and waivers it recorded: do not reassess it, supply a judgment it left out or demand a separate statement of success, and never infer success from ticked tasks, passing tests, a waiver or an earlier stop.\
   **Presenting the items:** Present the remaining items together, each with its claim, the evidence, the observation or decision asked, the expected result and the safe alternatives; take one combined answer, or go item by item when the owner asks.\
   **One result per item:** Each done item gets one result, recorded once: accepted on the evidence; for an item marked for the owner's observation, what the owner observed; not accepted, with what and why; not applicable, with why; waived, with the owner's exact words and the known limitation, never passed. A delivered document gains no owner observation the intent does not mark.\
   **Earlier acceptance:** Keep the results an earlier acceptance entry records and ask again only for an observation a later correction invalidated; when nothing accepted has changed, the stop is not asked again.\
   **The owner's answer:** Acceptance is the owner's answer here and is never inferred. The same ask says what a yes sets going, as one sequence: the archive, the one commit, integration into the default branch, and publication and cleanup under the installed policy; a local-only policy stays local.\
   **Last item of a sequence:** When the change is the last item of its sequence that is not dropped, the realized question goes in the same ask. With the realized question, present the open items of the sequence's idea: each open follow-up for the idea, to be marked done, dropped in the owner's words or pointed at another target; each unconfirmed follow-up the idea raised; and each open review line. A yes to realized closes the idea, so none is left unsettled.\
   **Derived statuses:** Derived statuses are read only through `sequence-status`. Condition: a very easy projection of the latest statuses. One command (a kit helper) shows each sequence's items with their current derived status and the change behind each. It reads the active and archived changes and needs no agent judgment. Without the helper the derivation is not accepted. So when `sequence-status` cannot show them, the statuses are never worked out by reading the records: the fact cannot be observed and the action is blocked.\
   **The sequence:** The accepted delivery is evidence for the owner's answer, never the answer; a sequence impact the delivery review recorded is presented with the evidence, and nothing is written to the sequence.\
   **Routed owner questions:** An owner question that a blocker of this action raised and review.dispose routed here is asked in this stop, with the blocker's options, recommendation and risk: an exact waiver of a failed pre-integration check, which names the change, the failing result, the checked tree id and the risk and is recorded `pre-integration check: waived`, never passed; a resolution of a default-branch conflict that leaves accepted meaning unchanged (keep the default branch's version, or keep the change's, for the named paths); or a project-configuration fault only the owner can clear; or the answer on a follow-up that appeared after `ready-to-archive`.\
   **Follow-ups:** With the same ask, present three lists. First, the unconfirmed follow-ups the change raised, as one list with one question (`routing.follow-up-outcomes`, 'At a stop'). Second, each follow-up for the change that is still open: the owner drops it in their words, points it at another idea or change, or answers 'not accepted', which sends it to `review.dispose` ('Follow-ups for a closing change'). A 'not accepted' on a follow-up is a no to this ask: the action leaves by the not accepted route, and the open line that route writes names the follow-up's id. Third, the orphaned follow-ups (`osgk follow-up list --orphaned`), each with a recommendation to drop it or to point it at a target that will take it ('Cleanup'). Apply each answer with the helper. One yes takes every recommendation; the owner may answer any of them differently, and a drop is made only on the owner's yes, in their words.\
   **The acceptance entry:** The acceptance entry names in `of` the delivery review entry and the evidence entries read, and records each item's result, the delivery commit, the owner's answer in their words and, when asked, the realized answer.
   - Options: yes / no
   - Ref: rules `owner.authority`, `verification.observable-completion`, `planning.outcome-fidelity`, `roadmap.relationship`, `routing.follow-up-outcomes`, `sessions.context`; facts `sequence.item-status`; helpers `sequence-status`, `follow-up`
   - Stop: always
   - Ask: confirm each done item marked for the owner's observation, and approve completion (integration and publication under the installed policy); for the last item of a sequence not dropped, read against the derived statuses (`sequence-status`), confirm that the sequence's objective is realized or say what remains; and answer the follow-ups listed, each shown with its recommendation
   - Produces: `change-ledger` › acceptance
~~~~~~

## OP-P152 · `change.complete` › `ready-to-archive`: the paragraph "The follow-ups", placed before "After a recorded stop"; Blocked if: the follow-ups; Ref: helpers `follow-up`, `admission`
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change.complete · `
- kind: replace
- source: AD105; routing H-R8; AD187; mechanics H-M9
~~~~~~old
2. observe `ready-to-archive` · Check, before anything is written, that the accepted change can be archived and integrated. No spec, archive or link changes until every guard here passes or the owner has exactly waived it.\
   **The review and the tasks:** the delivery review entry passed the delivery commit, and the branch differs from that commit only in records, or, for a change already archived on its own branch, only in records and in what this action's earlier run applied; a later commit that changes only records does not make the review stale; every tracked task, nested ones included, is done as `plan.progress` reports.\
   **The specs:** compare every delta with its accepted specification, each modified requirement's whole accepted scenario set and never titles or a passing validator alone; for a capability migration, map every removed requirement and scenario to its verified new owner before an empty superseded capability is deleted; the design's specification-impact statement still matches the delivery and the accepted behaviour, and a change without spec deltas is satisfied only by valid metadata and no conflicting delta files;\
   **Spec retirement, notes and warnings:** a capability is retired only for a planned and accepted retirement with migration or deletion proof, recovery evidence and the owner's exact authority; note-bearing content is preserved and every possible note loss or archive warning is dispositioned; use focused direct comparison when a warning, a changed runtime contract, a planned retirement or an unresolved applicability fact prevents relying on the structured inventory and strict validation.\
   **The links:** inventory every inline and reference-style Markdown link and image destination in the change's folder, classing each as a repository-local relative path, fragment-only, external or protocol-relative, root-relative, or unsupported or ambiguous;\
   **Link resolution and rewrites:** for each repository-local relative path record the source, the literal destination, the resolved target, the expected archived source and target and any rewrite needed after the archive (a target inside the change's folder resolves to its archived location, a target outside it to the same target); keep encoding, angle brackets, titles, queries, fragments and link text; leave external, protocol-relative and fragment-only destinations unchanged and root-relative destinations and inline HTML attributes outside the rewrite; never guess.\
   **Incoming links:** Inspect the incoming links and executable dependencies on the active change path, including owning records and tests expected to run after the archive, and precompute only durable replacements.\
   **The practice archive:** run `openspec-archive-rehearsal` against the default branch with the pre-integration gate, which runs `integration-check` on the merged tree from the default branch's declaration and, when they differ, from the change's; every run must pass or be exactly waived; keep the last passing result outside the repository as one file: the same file serves the comparison after the archive and the pre-integration check on the integrated tree, and the completion entry records its path once. A first formatting failure that a passing retry already handled is not a cause; the unresolved retry result is.\
   **Drift:** a default update that changed only sequence or strategy content is no veto; change-owned drift (a dependency, requirement, compatibility, effect, evidence premise or accepted result) requalifies only what it affects.\
   **After a recorded stop:** For an archived change admitted under a recorded stop, establish what the earlier run already applied and what remains: a link rewrite that already resolves to the archive and a result already recorded are skipped; after a pre-integration-check stop the correction's reviewed descendant is what completes, and nothing archived is reopened.
   - Ref: rules `review.rigor`, `roadmap.relationship`, `owner.authority`; facts `plan.progress`; helpers `openspec-archive-rehearsal`, `integration-check`, `openspec-show`
   - Blocked if: no delivery review entry for this change, or one whose delivery commit the branch has changed since outside the records and this action's own earlier effects; a tracked task not done; the specification-impact statement, the delivered behaviour, the metadata or the delta inventory contradict one another, a plan defect never repaired here; a strict scenario loss; an unresolved or ambiguous link target, an archive-path collision, an unapproved rewrite, unsupported syntax the move could affect, or an overlap that cannot be separated; an incoming dependency with no durable replacement; a practice archive that fails for a cause no script proves mechanical, or that cannot be set up, the practice archive never being bypassed; a difference between the specs the practice archive produces on the merged tree and on the default branch's own specs, or a comparison that cannot be computed; a pre-integration gate result of `fail` or `invalid-declaration` that the owner has not exactly waived; change-owned drift that cannot be requalified within the accepted plan
~~~~~~
~~~~~~new
2. observe `ready-to-archive` · Check, before anything is written, that the accepted change can be archived and integrated. No spec, archive or link changes until every guard here passes or the owner has exactly waived it.\
   **The review and the tasks:** the delivery review entry passed the delivery commit, and the branch differs from that commit only in records, or, for a change already archived on its own branch, only in records and in what this action's earlier run applied; a later commit that changes only records does not make the review stale; every tracked task, nested ones included, is done as `plan.progress` reports.\
   **The specs:** compare every delta with its accepted specification, each modified requirement's whole accepted scenario set and never titles or a passing validator alone; for a capability migration, map every removed requirement and scenario to its verified new owner before an empty superseded capability is deleted; the design's specification-impact statement still matches the delivery and the accepted behaviour, and a change without spec deltas is satisfied only by valid metadata and no conflicting delta files;\
   **Spec retirement, notes and warnings:** a capability is retired only for a planned and accepted retirement with migration or deletion proof, recovery evidence and the owner's exact authority; note-bearing content is preserved and every possible note loss or archive warning is dispositioned; use focused direct comparison when a warning, a changed runtime contract, a planned retirement or an unresolved applicability fact prevents relying on the structured inventory and strict validation.\
   **The links:** inventory every inline and reference-style Markdown link and image destination in the change's folder, classing each as a repository-local relative path, fragment-only, external or protocol-relative, root-relative, or unsupported or ambiguous;\
   **Link resolution and rewrites:** for each repository-local relative path record the source, the literal destination, the resolved target, the expected archived source and target and any rewrite needed after the archive (a target inside the change's folder resolves to its archived location, a target outside it to the same target); keep encoding, angle brackets, titles, queries, fragments and link text; leave external, protocol-relative and fragment-only destinations unchanged and root-relative destinations and inline HTML attributes outside the rewrite; never guess.\
   **Incoming links:** Inspect the incoming links and executable dependencies on the active change path, including owning records and tests expected to run after the archive, and precompute only durable replacements.\
   **The practice archive:** run `openspec-archive-rehearsal` against the default branch with the pre-integration gate, which runs `integration-check` on the merged tree from the default branch's declaration and, when they differ, from the change's; every run must pass or be exactly waived; keep the last passing result outside the repository as one file: the same file serves the comparison after the archive and the pre-integration check on the integrated tree, and the completion entry records its path once. A first formatting failure that a passing retry already handled is not a cause; the unresolved retry result is.\
   **Drift:** a default update that changed only sequence or strategy content is no veto; change-owned drift (a dependency, requirement, compatibility, effect, evidence premise or accepted result) requalifies only what it affects.\
   **The follow-ups:** no follow-up the change raised is `unconfirmed`, and no follow-up for the change is `open` (`osgk follow-up list`).\
   **After a recorded stop:** For an archived change admitted under a recorded stop, establish what the earlier run already applied and what remains: a link rewrite that already resolves to the archive and a result already recorded are skipped; after a pre-integration-check stop the correction's reviewed descendant is what completes, and nothing archived is reopened.
   - Ref: rules `review.rigor`, `roadmap.relationship`, `owner.authority`; facts `plan.progress`; helpers `openspec-archive-rehearsal`, `integration-check`, `openspec-show`, `follow-up`, `admission`
   - Blocked if: no delivery review entry for this change, or one whose delivery commit the branch has changed since outside the records and this action's own earlier effects; a tracked task not done; the specification-impact statement, the delivered behaviour, the metadata or the delta inventory contradict one another, a plan defect never repaired here; a strict scenario loss; an unresolved or ambiguous link target, an archive-path collision, an unapproved rewrite, unsupported syntax the move could affect, or an overlap that cannot be separated; an incoming dependency with no durable replacement; a practice archive that fails for a cause no script proves mechanical, or that cannot be set up, the practice archive never being bypassed; a difference between the specs the practice archive produces on the merged tree and on the default branch's own specs, or a comparison that cannot be computed; a pre-integration gate result of `fail` or `invalid-declaration` that the owner has not exactly waived; change-owned drift that cannot be requalified within the accepted plan; a follow-up the change raised that is unconfirmed; an open follow-up for the change
~~~~~~

## OP-P153 · `change.complete` › `record-completion`: the pointer to the draft file is dropped: the topic is in this file; Ref: rules `routing.follow-up-outcomes`; helpers `follow-up`; Blocked if added
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change.complete · `
- kind: replace
- source: AD105; AD105; routing H-R8; AD187; mechanics H-M9
~~~~~~old
6. act `record-completion` · Record completion: the completion entry, with success measures that need real use marked pending. Nothing is written to the sequence entry: for a sequence item, this completion entry is what makes the item delivered.
   The entry records what is true when the route's commit is made: the binding and the checkpoints relied on (the delivery commit accepted, the default branch's tip read for the practice archive and for the last check); the practice archive's result with its raw diagnostics, byte proofs and dispositions, a policy pass never written as a clean raw check; each correction proved mechanical, with its class, exact differences and verification; the archive location and what the synchronization did to each capability (requirements added, modified, removed or renamed; a capability retired, with its recovery guidance); the link results; each validation result and its limitation; each pre-integration check record with its checked tree id, the tree checked before the archive and the integrated tree each with every run's result, or `pre-integration check: none declared` once, or `pre-integration check: waived` with the tree id and the owner's words; a reused result as `pre-integration check: reused from <practice tree id>`, with the integrated tree id and the reason, never as a pass on the integrated tree, and any other result with the helper's reason why the reuse did not apply; the path of the saved practice result; both results of an invocation error that was corrected; what integration is given (the target and the installed policy's mode); and each success measure of the intent, confirmed with what confirmed it, or pending with what real use will show and when it is read, to be confirmed or reopened later. The integrated tree's record is the last check's, made before this entry was written: it covers everything that is integrated except the change's ledger, and this step changes nothing else. On re-entry after a blocked stop it also records the blocker entry it follows, what the earlier run had applied and what this run completed. Nothing is recorded after the commit: the integration, publication and cleanup results are the command's report and the verified refs.
   Record no follow-up in the entry (preamble `follow-ups`, `drafts/routing.md`). By this step the owner has answered the follow-ups at the acceptance stop, as rule `routing.follow-up-outcomes` says. The unconfirmed follow-ups the change raised are each confirmed for their target or dropped. The open follow-ups for the change are each dropped in the owner's words, pointed at another idea or change, or answered "not accepted". The helper `osgk follow-up` has applied each answer to the follow-up's own file, and the archived route commits those files with the completion. `ready-to-archive` checked, before anything was written, that no follow-up the change raised was unconfirmed and that no follow-up for the change was open. Look again now: a follow-up of either kind that is found at this step appeared after that check. If one is found, do not take the archived route. Leave by the blocked route, which commits the archived state as it is. The missing answer is then an owner question for the acceptance stop on re-entry, under `recovery.archived-change`.
   - Ref: rules `verification.observable-completion`, `recovery.bounded`
   - Mutates: the change ledger's completion entry
   - Produces: `change-ledger` › completion
~~~~~~
~~~~~~new
6. act `record-completion` · Record completion: the completion entry, with success measures that need real use marked pending. Nothing is written to the sequence entry: for a sequence item, this completion entry is what makes the item delivered.
   The entry records what is true when the route's commit is made: the binding and the checkpoints relied on (the delivery commit accepted, the default branch's tip read for the practice archive and for the last check); the practice archive's result with its raw diagnostics, byte proofs and dispositions, a policy pass never written as a clean raw check; each correction proved mechanical, with its class, exact differences and verification; the archive location and what the synchronization did to each capability (requirements added, modified, removed or renamed; a capability retired, with its recovery guidance); the link results; each validation result and its limitation; each pre-integration check record with its checked tree id, the tree checked before the archive and the integrated tree each with every run's result, or `pre-integration check: none declared` once, or `pre-integration check: waived` with the tree id and the owner's words; a reused result as `pre-integration check: reused from <practice tree id>`, with the integrated tree id and the reason, never as a pass on the integrated tree, and any other result with the helper's reason why the reuse did not apply; the path of the saved practice result; both results of an invocation error that was corrected; what integration is given (the target and the installed policy's mode); and each success measure of the intent, confirmed with what confirmed it, or pending with what real use will show and when it is read, to be confirmed or reopened later. The integrated tree's record is the last check's, made before this entry was written: it covers everything that is integrated except the change's ledger, and this step changes nothing else. On re-entry after a blocked stop it also records the blocker entry it follows, what the earlier run had applied and what this run completed. Nothing is recorded after the commit: the integration, publication and cleanup results are the command's report and the verified refs.
   Record no follow-up in the entry (preamble `follow-ups`). By this step the owner has answered the follow-ups at the acceptance stop, as rule `routing.follow-up-outcomes` says. The unconfirmed follow-ups the change raised are each confirmed for their target or dropped. The open follow-ups for the change are each dropped in the owner's words, pointed at another idea or change, or answered "not accepted". The helper `osgk follow-up` has applied each answer to the follow-up's own file, and the archived route commits those files with the completion. `ready-to-archive` checked, before anything was written, that no follow-up the change raised was unconfirmed and that no follow-up for the change was open. Look again now: a follow-up of either kind that is found at this step appeared after that check. If one is found, do not take the archived route. Leave by the blocked route, which commits the archived state as it is. The missing answer is then an owner question for the acceptance stop on re-entry, under `recovery.archived-change`.
   - Ref: rules `verification.observable-completion`, `recovery.bounded`, `routing.follow-up-outcomes`; helpers `follow-up`
   - Mutates: the change ledger's completion entry
   - Produces: `change-ledger` › completion
   - Blocked if: a follow-up the change raised that is unconfirmed, or an open follow-up for the change, which appeared after `ready-to-archive`
~~~~~~

## OP-P154 · `change.complete` › route `archived`: Information: the disposition's 'Other open items'
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change.complete · `
- kind: replace
- source: AD105; routing H-R8
~~~~~~old
- **archived** → archived
  - Kind: end
  - Decided by:
    - `owner-acceptance` → yes
    - `ready-to-archive`
    - `resolve-before-archive`
    - `archive-change`
    - `links-and-integration-check`
    - `record-completion`
  - Command: `integrate`
  - Information:
    - writes `change`: archived
    - writes `idea-ledger`: disposition entry (realized), when the owner confirms the sequence's objective is realized
~~~~~~
~~~~~~new
- **archived** → archived
  - Kind: end
  - Decided by:
    - `owner-acceptance` → yes
    - `ready-to-archive`
    - `resolve-before-archive`
    - `archive-change`
    - `links-and-integration-check`
    - `record-completion`
  - Command: `integrate`
  - Information:
    - writes `change`: archived
    - writes `idea-ledger`: disposition entry (realized), when the owner confirms the sequence's objective is realized, with its 'Other open items' (`routing.close-with-a-trace`)
~~~~~~

## OP-P155 · `change.complete` › route `not accepted`: Information: the follow-ups answered "not accepted"
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change.complete · `
- kind: replace
- source: AD104; routing H-R7
~~~~~~old
- **not accepted** → review.dispose
  - Kind: re-route
  - Decided by:
    - `owner-acceptance` → no
  - Information:
    - writes `change-ledger`: review entry: an open line with what the owner did not accept and why (owner feedback on the delivery, routed as far back as it reaches)
~~~~~~
~~~~~~new
- **not accepted** → review.dispose
  - Kind: re-route
  - Decided by:
    - `owner-acceptance` → no
  - Information:
    - writes `change-ledger`: review entry: an open line with what the owner did not accept and why, naming the id of each follow-up the owner answered 'not accepted' (owner feedback on the delivery, routed as far back as it reaches)
~~~~~~

## OP-P156 · `change.complete`: Notes: the sentence on the repeated route is dropped
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change.complete · `
- kind: replace
- source: AD280; complete D6
~~~~~~old
The `archived` route is taken only when every guard and operation is satisfied or exactly waived and the resulting state is coherent, and only for a tree whose pre-integration runs all passed, were reused or are covered by a recorded waiver. Its one commit carries the archived change, the synchronized specs, the link rewrites and the action's Records; its command, `integrate`, then merges that commit into the default branch under the installed policy, publishing or local-only, and cleans up, before any other work; the action ends there. After `integrate` returns, the report to the owner leads with the practical result and states every completed and incomplete effect, the archive and spec paths, the validation result, the completion commit and the merge, the remote state and what remains. It then lists every follow-up the change raised, numbered, each with the target it is for: first, as next steps, those the owner said to take up once the change closes, each with the action that would take it, and a proposed "Create idea <working name>?" for each proposed idea that the change raised; then the rest, by target; then each one dropped. The owner's reply is an ordinary owner message. Each next step the owner chooses is started through its ordinary action (`routing.follow-up-outcomes`, "At the close"). The `idea-ledger` disposition is written only for a sequence whose objective the owner confirmed realized at the stop. A `not accepted` answer is owner feedback: review.dispose routes it as far back as it reaches, never straight to execution. The blocked route repeats the preamble's default only so its Information can carry the blocker's content and the drafts render clean while the tool reads topics from `framework.md` alone (tooling T4 of the review mapping); A4b drops the repetition at adoption. Like every action, change.complete runs its whole procedure on re-entry: there is no resume point, each step confirms what stands and remakes what an open item touches, and for a change already archived on its own branch the archived state is a scope condition on `ready-to-archive`, `resolve-before-archive`, `archive-change` and `links-and-integration-check`.
~~~~~~
~~~~~~new
The `archived` route is taken only when every guard and operation is satisfied or exactly waived and the resulting state is coherent, and only for a tree whose pre-integration runs all passed, were reused or are covered by a recorded waiver. Its one commit carries the archived change, the synchronized specs, the link rewrites and the action's Records; its command, `integrate`, then merges that commit into the default branch under the installed policy, publishing or local-only, and cleans up, before any other work; the action ends there. After `integrate` returns, the report to the owner leads with the practical result and states every completed and incomplete effect, the archive and spec paths, the validation result, the completion commit and the merge, the remote state and what remains. It then lists every follow-up the change raised, numbered, each with the target it is for: first, as next steps, those the owner said to take up once the change closes, each with the action that would take it, and a proposed "Create idea <working name>?" for each proposed idea that the change raised; then the rest, by target; then each one dropped. The owner's reply is an ordinary owner message. Each next step the owner chooses is started through its ordinary action (`routing.follow-up-outcomes`, "At the close"). The `idea-ledger` disposition is written only for a sequence whose objective the owner confirmed realized at the stop. A `not accepted` answer is owner feedback: review.dispose routes it as far back as it reaches, never straight to execution. Like every action, change.complete runs its whole procedure on re-entry: there is no resume point, each step confirms what stands and remakes what an open item touches, and for a change already archived on its own branch the archived state is a scope condition on `ready-to-archive`, `resolve-before-archive`, `archive-change` and `links-and-integration-check`.
~~~~~~

## OP-P157 · `change.complete`: Notes: the paragraph "Session context."
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change.complete · `
- kind: replace
- source: AD177; sessions H-S30 (m)
~~~~~~old
Drafted in pass 4b (distiller, 2026-11-10, change `draft-complete-workflow`) from G1 to G8 of `conversion/complete/distillation.md`. The card's two steps are six (departures D1 and D7): the observe step `ready-to-archive` and the act steps `resolve-before-archive`, `archive-change` and `links-and-integration-check` carry the kit's guards, practice archive, archive and proof, which need the agent's judgment and change the working tree before the route's commit (schema §1, §3); the practice archive and the pre-integration check are called from those steps, the second run "before choosing the route" as the kit has it; that last check covers everything integrated except the change's ledger, which `record-completion` writes after it (owner, 2026-11-10). The three act steps and the three `pasted` rules they cite, `recovery.mechanical-resolution`, `recovery.spec-restoration` and `recovery.archived-change`, are the restructure R3 of 2026-11-10 on the owner's feedback, with its correction of the same day: layout only, every clause kept word for word (D7; `conversion/complete/restructure.md`). No `resume-archived` step (D2; schema §6b): the archived-change recovery remains, as the execute and review drafts already carry it (execute departure D4, review departure D5). The completion entry records nothing after the route's commit (D3). The owner's decision to complete past a recorded review blocker is review.dispose's round-limit stop (D4), and an owner need a blocker of this action raises is asked at `owner-acceptance` on re-entry (D5; schema §4). `owner-acceptance` states the `sequence-status` condition as step text: a judge step carries no `Blocked if`, and a fact that cannot be observed is already a blocked cause of the preamble's default route (schema §6; HANDOFF item 34: building the helper is C2's). The card's wording is kept word for word in the Purpose, in `owner-acceptance`'s sentence, first line, Options, Stop, Ask and Produces, in `record-completion`'s sentence, Mutates and Produces, in the Records, and in the `archived` and `not accepted` routes; so are the four sentences of the owner's decision of 2026-10-25 on the `sequence-status` condition in `owner-acceptance` (STATUS decision log; "Condition: … Without the helper the derivation is not accepted."; the label "M5" is dropped from their parenthesis on the owner's approval of 2026-11-10). The rest is agent wording, marked draft in `drafts/complete.mapping.md`.
~~~~~~
~~~~~~new
Drafted in pass 4b (distiller, 2026-11-10, change `draft-complete-workflow`) from G1 to G8 of `conversion/complete/distillation.md`. The card's two steps are six (departures D1 and D7): the observe step `ready-to-archive` and the act steps `resolve-before-archive`, `archive-change` and `links-and-integration-check` carry the kit's guards, practice archive, archive and proof, which need the agent's judgment and change the working tree before the route's commit (schema §1, §3); the practice archive and the pre-integration check are called from those steps, the second run "before choosing the route" as the kit has it; that last check covers everything integrated except the change's ledger, which `record-completion` writes after it (owner, 2026-11-10). The three act steps and the three `pasted` rules they cite, `recovery.mechanical-resolution`, `recovery.spec-restoration` and `recovery.archived-change`, are the restructure R3 of 2026-11-10 on the owner's feedback, with its correction of the same day: layout only, every clause kept word for word (D7; `conversion/complete/restructure.md`). No `resume-archived` step (D2; schema §6b): the archived-change recovery remains, as the execute and review drafts already carry it (execute departure D4, review departure D5). The completion entry records nothing after the route's commit (D3). The owner's decision to complete past a recorded review blocker is review.dispose's round-limit stop (D4), and an owner need a blocker of this action raises is asked at `owner-acceptance` on re-entry (D5; schema §4). `owner-acceptance` states the `sequence-status` condition as step text: a judge step carries no `Blocked if`, and a fact that cannot be observed is already a blocked cause of the preamble's default route (schema §6; HANDOFF item 34: building the helper is C2's). The card's wording is kept word for word in the Purpose, in `owner-acceptance`'s sentence, first line, Options, Stop, Ask and Produces, in `record-completion`'s sentence, Mutates and Produces, in the Records, and in the `archived` and `not accepted` routes; so are the four sentences of the owner's decision of 2026-10-25 on the `sequence-status` condition in `owner-acceptance` (STATUS decision log; "Condition: … Without the helper the derivation is not accepted."; the label "M5" is dropped from their parenthesis on the owner's approval of 2026-11-10). The rest is agent wording, marked draft in `drafts/complete.mapping.md`.
**Session context.** Resume: acceptance is the owner's, and the owner is asked in the planner session. A reset needs one of the shared reasons, such as a session whose context is spent.
~~~~~~

## OP-P158 · `change.complete`: the explicit `blocked` route is dropped; its Information is the blocker entry's declaration (OP-P32)
- target: `openspec-kit2/framework.md`
- within: `## change.complete ·`
- kind: delete
- source: AD280; complete D6. The route is dropped from the spliced card in `framework.md`, not from the draft: the mapping checker reads the draft alone and needs the route there. AD105; routing H-R8: its addition to the route's "Decided by" is carried by the new "Blocked if" of `record-completion`, because the default route is decided by every step with a "Blocked if"
~~~~~~old

- **blocked** → review.dispose
  - Kind: blocked
  - Decided by:
    - `ready-to-archive`
    - `resolve-before-archive`
    - `archive-change`
    - `links-and-integration-check`
  - Information:
    - writes `change-ledger`: blocker entry: what stopped at which step; the paths and exact differences with the full failing result; the agent's judgment of whether accepted requirements, behaviour, design, policies or workflow rules are affected, and why; what would unblock it, the options and one recommendation; for a conflict or failed proof involving the default branch, exactly three options naming the affected paths (keep the default branch's version; keep the change's version; return the work to execution), the first two open only when accepted meaning is unaffected and only on the owner's exact grant; a failing or invalid pre-integration check held by the change is named a delivery defect, and an invalid declaration held only by the default branch a project-configuration fault for the owner; any owner question is named as what would unblock it. Before the archive the change stays active and nothing is archived, linked, synchronized or integrated. After the archive the route's one commit carries the archived state exactly as it is, with the blocker entry naming the stop's kind (archive divergence; a failed validation or formatting check after the archive; an archive warning; an integration stop; a pre-integration check) and every completed and incomplete effect; nothing is moved back, archived again or claimed complete
~~~~~~

# `change.execute` and `execute.worker`: the check for new follow-ups (routing H-R17), the executor (sessions H-S21, routing H-A4b-1, the owner's execution decisions), and the mechanics items on their steps (H-M7, H-M8)

## OP-P159 · `change.execute` › `are-the-tasks-done`: Ref: rules `sessions.context`
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## change.execute · `
- kind: replace
- source: AD271; the Ref to the pasted rule `sessions.context` on the step that decides a route to another action (sessions mapping, "Which Ref lines cite the pasted rules")
~~~~~~old
1. judge `are-the-tasks-done` · Are the tasks done and verified?
   Read the plan at its commit (the specs, the tasks with their proofs, the drafted documents), the ledger (the evidence entries, the earlier review and disposition entries, the open items addressed here, the blocker on re-entry after one), `plan.progress` and `git.changes`. On a first entry the answer is no and every task is open. On re-entry, verify claimed completion, do not redo it: compare the ticks with the evidence entries and the Git history only far enough to establish the remaining tasks, settling a conflict between a tick and its evidence by focused inspection; an unticked task whose evidence shows it done goes to `verify-units` to be verified and ticked; a ticked task whose evidence does not support completion is finished and proved under its own task number with the discrepancy recorded, since a tick is never removed; work with a drafted evidence entry and no passing verification is verified, not redone. With a revised plan, read from the revised tasks entry what stays (the ticked tasks, frozen) and what is reverted (the unwind and re-proof tasks change.write added) and record it in the evidence entry. When execution was stopped for that revision, only the stopped units' own uncommitted edits were discarded; the delivered work, the ticks and the evidence entries stand as the transition commit recorded them. Each stopped unit's drafted evidence entry is kept with the outcome it had, its Result saying the plan revision superseded it where the revision changed or removed its task, and is never verified, since its edits are gone; drafted work that survived the stop (a unit that returned before it) is verified only against an unchanged task. After the branch has taken a qualified default update, requalify only the meaning, scope, proof and authority the update affects. For an archived change admitted under a recorded pre-integration-check stop, the plan and its records are frozen, `plan.progress` does not apply, and the one unit of work is the recorded check failure, read from the archived ledger's blocker entry. Keep valid earlier evidence and rerun only the proof a correction invalidated. The answer is yes only when every tracked task is ticked and verified, the delivered behaviour agrees with the design's specification-impact statement (a delta for every capability whose behaviour changed; an accepted behaviour changed while the design says every contract is preserved is a blocked cause, never a delta written here), and the delivered documents' relationships have been re-read against the plan with the focused factual, structural, link, generation and behaviour checks recorded, and no open item addressed here remains; execution never asks the owner to perform work the system can reliably observe, calculate, restore or perform itself.
   - Options: yes / no
   - Ref: rules `build.coding`, `verification.by-risk`, `verification.observable-completion`, `docs.one-owner`, `docs.quality`, `evidence.reuse-truthfully`; facts `plan.progress`, `git.changes`
   - Produces: `change-ledger` › evidence
~~~~~~
~~~~~~new
1. judge `are-the-tasks-done` · Are the tasks done and verified?
   Read the plan at its commit (the specs, the tasks with their proofs, the drafted documents), the ledger (the evidence entries, the earlier review and disposition entries, the open items addressed here, the blocker on re-entry after one), `plan.progress` and `git.changes`. On a first entry the answer is no and every task is open. On re-entry, verify claimed completion, do not redo it: compare the ticks with the evidence entries and the Git history only far enough to establish the remaining tasks, settling a conflict between a tick and its evidence by focused inspection; an unticked task whose evidence shows it done goes to `verify-units` to be verified and ticked; a ticked task whose evidence does not support completion is finished and proved under its own task number with the discrepancy recorded, since a tick is never removed; work with a drafted evidence entry and no passing verification is verified, not redone. With a revised plan, read from the revised tasks entry what stays (the ticked tasks, frozen) and what is reverted (the unwind and re-proof tasks change.write added) and record it in the evidence entry. When execution was stopped for that revision, only the stopped units' own uncommitted edits were discarded; the delivered work, the ticks and the evidence entries stand as the transition commit recorded them. Each stopped unit's drafted evidence entry is kept with the outcome it had, its Result saying the plan revision superseded it where the revision changed or removed its task, and is never verified, since its edits are gone; drafted work that survived the stop (a unit that returned before it) is verified only against an unchanged task. After the branch has taken a qualified default update, requalify only the meaning, scope, proof and authority the update affects. For an archived change admitted under a recorded pre-integration-check stop, the plan and its records are frozen, `plan.progress` does not apply, and the one unit of work is the recorded check failure, read from the archived ledger's blocker entry. Keep valid earlier evidence and rerun only the proof a correction invalidated. The answer is yes only when every tracked task is ticked and verified, the delivered behaviour agrees with the design's specification-impact statement (a delta for every capability whose behaviour changed; an accepted behaviour changed while the design says every contract is preserved is a blocked cause, never a delta written here), and the delivered documents' relationships have been re-read against the plan with the focused factual, structural, link, generation and behaviour checks recorded, and no open item addressed here remains; execution never asks the owner to perform work the system can reliably observe, calculate, restore or perform itself.
   - Options: yes / no
   - Ref: rules `build.coding`, `verification.by-risk`, `verification.observable-completion`, `docs.one-owner`, `docs.quality`, `evidence.reuse-truthfully`, `sessions.context`; facts `plan.progress`, `git.changes`
   - Produces: `change-ledger` › evidence
~~~~~~

## OP-P160 · `change.execute` › `plan-executable`: the check for new follow-ups at each task boundary; Ref: facts `plan.progress`; helpers `follow-up`; Blocked if: a new follow-up
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## change.execute · `
- kind: replace
- source: AD113; routing H-R17; AD185; mechanics H-M7
~~~~~~old
2. observe `plan-executable` · Check that the plan can be executed as written. Run it before and while the loop runs, and classify each discovery before any route.
   recovery.bounded: retry while making progress; when the plan itself is wrong or a task cannot be done as written, stop: this is a blocked cause, and the blocked route takes the blocker entry to review.dispose, which routes it as far back as it reaches; it is a blocker, not a finding, since a finding is what a review produces. Read the design's effect envelope: it is the grant for every effect delivery needs, including its environment-readiness work; a missing prerequisite that readiness work covers is an ordinary defect to prepare and continue, as is a defect in implementation, test, fixture or method that the plan and the grant cover, corrected in the loop; an unclear task or design question an approved source answers is read and continued. Everything else stops the affected tasks only, while independent tasks continue, and the executor never implements past a CLI blocked state, guesses past an unsettled question, absorbs or narrows scope to finish a task, or edits the plan to make it fit: it records the difference in the evidence entry and takes the blocked route. A privacy, permission, safety or containment failure stops the affected work at once, with no retry, and is marked a safety escalation on the blocker. Explore is never activated; the observation is kept in the evidence entry.
   - Ref: rules `recovery.bounded`, `owner.authority`
   - Blocked if: the plan is wrong or a task cannot be done as written: a prerequisite no in-envelope readiness work can supply; an unclear task or design issue no approved source settles; work beyond what the specs and tasks describe, or any narrowing, deferral or simplification needed to finish a task; an effect outside the envelope (another host, kind, target, budget or limit, or a named effect the envelope does not list), never performed; a CLI blocked state in `plan.progress`; a plan contradiction, a false plan assumption or a consequential redesign; a correction that would narrow a requirement, weaken or change what a required proof establishes, add an effect or risk, change a frozen experiment protocol, or create a new result; a series of corrections whose combined effect would materially change the approved architecture, infrastructure, permissions, responsibilities, operating burden or maintenance commitment; an accepted behaviour changed while the design says every contract is preserved; a correction to an archived change that would need the check declaration edited or accepted requirements, behaviour, design or policy changed; a documentation discovery that a different document should own the instruction; a pre-integration check failure that change.complete recorded and that cannot be fixed inside the plan; an exhausted retry allowance or envelope; a privacy, permission, safety or containment failure
~~~~~~
~~~~~~new
2. observe `plan-executable` · Check that the plan can be executed as written. Run it before and while the loop runs, and classify each discovery before any route.
   recovery.bounded: retry while making progress; when the plan itself is wrong or a task cannot be done as written, stop: this is a blocked cause, and the blocked route takes the blocker entry to review.dispose, which routes it as far back as it reaches; it is a blocker, not a finding, since a finding is what a review produces. Read the design's effect envelope: it is the grant for every effect delivery needs, including its environment-readiness work; a missing prerequisite that readiness work covers is an ordinary defect to prepare and continue, as is a defect in implementation, test, fixture or method that the plan and the grant cover, corrected in the loop; an unclear task or design question an approved source answers is read and continued. Everything else stops the affected tasks only, while independent tasks continue, and the executor never implements past a CLI blocked state, guesses past an unsettled question, absorbs or narrows scope to finish a task, or edits the plan to make it fit: it records the difference in the evidence entry and takes the blocked route. A privacy, permission, safety or containment failure stops the affected work at once, with no retry, and is marked a safety escalation on the blocker. Explore is never activated; the observation is kept in the evidence entry. **Follow-ups for the change:** at each task boundary, the first before the first unit is handed out and the others after `verify-units`, run `osgk follow-up list --for <change>`. An open follow-up is new unless a review disposition entry in the change ledger already names its id. Do not take up a new follow-up, do not judge what it touches, and pass none to a worker. When one is new, start no further unit, finish and verify the units in hand, and take the blocked route: `review.dispose` decides what the follow-up touches.
   - Ref: rules `recovery.bounded`, `owner.authority`; facts `plan.progress`; helpers `follow-up`
   - Blocked if: the plan is wrong or a task cannot be done as written: a prerequisite no in-envelope readiness work can supply; an unclear task or design issue no approved source settles; work beyond what the specs and tasks describe, or any narrowing, deferral or simplification needed to finish a task; an effect outside the envelope (another host, kind, target, budget or limit, or a named effect the envelope does not list), never performed; a CLI blocked state in `plan.progress`; a plan contradiction, a false plan assumption or a consequential redesign; a correction that would narrow a requirement, weaken or change what a required proof establishes, add an effect or risk, change a frozen experiment protocol, or create a new result; a series of corrections whose combined effect would materially change the approved architecture, infrastructure, permissions, responsibilities, operating burden or maintenance commitment; an accepted behaviour changed while the design says every contract is preserved; a correction to an archived change that would need the check declaration edited or accepted requirements, behaviour, design or policy changed; a documentation discovery that a different document should own the instruction; a pre-integration check failure that change.complete recorded and that cannot be fixed inside the plan; an exhausted retry allowance or envelope; a privacy, permission, safety or containment failure; a new open follow-up for the change, found at a task boundary
~~~~~~

## OP-P161 · `change.execute` › `next-tasks`: the executor does the tasks at its own level and hands down only what the plan marks; Ref: rules `sessions.context`
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## change.execute · `
- kind: replace
- source: AD268; the owner's execution decisions of 2026-11-15 (roadmap, "Execution"); agent wording; AD271; the Ref to the pasted rule `sessions.context` on the step that decides a route to another action (sessions mapping, "Which Ref lines cite the pasted rules")
~~~~~~old
3. judge `next-tasks` · Which tasks next, and in this context, one fresh session, or several fresh sessions in parallel?
   work.delegation: independent tasks in parallel, dependent tasks in order; same context only for small tasks; prefer fresh, so worker output does not push the orchestrator's instructions back. A unit is one task, or a small group of related tasks, sized for one worker session as the tasks entry marks them. Each unit's packet is its tasks and the plan they come from: the task's text and proof, the drafted documents it applies, and for an effect the design's envelope entry and recovery terms; the session that carried a unit out is recorded on its evidence entries. For an archived change the one unit is the correction of the delivered implementation: implementation files only, never the archived plan, specs, tasks, acceptance or review records, never archive again or unarchive. After `verify-units` the procedure returns here for the next tasks, until every task is done or the action is blocked.
   - Options: same context / fresh / several fresh, in parallel
   - Ref: rules `work.delegation`
   - Produces: `change-ledger` › evidence
~~~~~~
~~~~~~new
3. judge `next-tasks` · Which tasks next, and in this context, one fresh session, or several fresh sessions in parallel?
   work.delegation: independent tasks in parallel, dependent tasks in order; do in this context the tasks the plan marks for the executor's own level, and hand to a fresh worker only the task groups the plan marks for a lower level or for isolation. A unit is one task, or a small group of related tasks, sized for one worker session as the tasks entry marks them. Each unit's packet is its tasks and the plan they come from: the task's text and proof, the drafted documents it applies, and for an effect the design's envelope entry and recovery terms; the session that carried a unit out is recorded on its evidence entries. For an archived change the one unit is the correction of the delivered implementation: implementation files only, never the archived plan, specs, tasks, acceptance or review records, never archive again or unarchive. After `verify-units` the procedure returns here for the next tasks, until every task is done or the action is blocked.
   - Options: same context / fresh / several fresh, in parallel
   - Ref: rules `work.delegation`, `sessions.context`
   - Produces: `change-ledger` › evidence
~~~~~~

## OP-P162 · `change.execute` › `delegate-tasks`: Ref: helpers `session`
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## change.execute · `
- kind: replace
- source: AD185; mechanics H-M7
~~~~~~old
5. delegate `delegate-tasks` · Hand each unit to a fresh execute.worker session and wait; several units run in parallel when `next-tasks` chose so. The worker never calls the CLI, ticks a task, changes the plan or talks to the owner. General rule: whenever a worker session stops, the dispatching session inspects that session's record to see what it actually did, before acting on the result. Its worktree is also checked. This covers execution, review and any other delegated work. It includes a normal return, because a worker's reply can misstate what it did. A worker that stops without returning is treated as a blocked return. If its record can't be read, the evidence says so. Next step after inspecting: (a) if the cause is temporary, such as a rate-limit reset, give the task to a fresh worker once, and take the blocked route only if that also fails. The stopped unit's evidence entry is drafted by this session from what the record and the worktree show, with its outcome blocked; the fresh delegation is the ordinary loop, `are-the-tasks-done` verifying what the stopped worker left and `next-tasks` handing the unit to a fresh worker once, after the stated reset.
   - Invokes: `execute.worker`
   - Passes: `change`: the unit's tasks and the plan they come from (the tasks' text and proofs, the drafted documents they apply, the envelope entries and recovery terms their effects run under)
   - Expects: `change-ledger`: evidence entries, one per task, each with its outcome: done, partly done, or blocked (what was tried, what is needed)
   - Then: `verify-units`
   - Blocked if: a unit returns nothing usable, or a worker session stopped without returning and the one fresh delegation after a temporary cause also failed
~~~~~~
~~~~~~new
5. delegate `delegate-tasks` · Hand each unit to a fresh execute.worker session and wait; several units run in parallel when `next-tasks` chose so. The worker never calls the CLI, ticks a task, changes the plan or talks to the owner. General rule: whenever a worker session stops, the dispatching session inspects that session's record to see what it actually did, before acting on the result. Its worktree is also checked. This covers execution, review and any other delegated work. It includes a normal return, because a worker's reply can misstate what it did. A worker that stops without returning is treated as a blocked return. If its record can't be read, the evidence says so. Next step after inspecting: (a) if the cause is temporary, such as a rate-limit reset, give the task to a fresh worker once, and take the blocked route only if that also fails. The stopped unit's evidence entry is drafted by this session from what the record and the worktree show, with its outcome blocked; the fresh delegation is the ordinary loop, `are-the-tasks-done` verifying what the stopped worker left and `next-tasks` handing the unit to a fresh worker once, after the stated reset.
   - Ref: helpers `session`
   - Invokes: `execute.worker`
   - Passes: `change`: the unit's tasks and the plan they come from (the tasks' text and proofs, the drafted documents they apply, the envelope entries and recovery terms their effects run under)
   - Expects: `change-ledger`: evidence entries, one per task, each with its outcome: done, partly done, or blocked (what was tried, what is needed)
   - Then: `verify-units`
   - Blocked if: a unit returns nothing usable, or a worker session stopped without returning and the one fresh delegation after a temporary cause also failed
~~~~~~

## OP-P163 · `change.execute`: Notes: a follow-up already disposed is not new
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## change.execute · `
- kind: replace
- source: AD113; routing H-R17
~~~~~~old
2026-10-26: the delivery's independent review is review.delivery; this action keeps the per-unit verification (`verify-units`); a plan that cannot be executed as written takes the blocked route to review.dispose (owner 2026-10-26, AU17). Like every action, change.execute runs its whole procedure on re-entry and takes the unticked tasks in order; there is no resume point. The command observes `plan.progress` through `openspec instructions apply --json` (C3).
~~~~~~
~~~~~~new
2026-10-26: the delivery's independent review is review.delivery; this action keeps the per-unit verification (`verify-units`); a plan that cannot be executed as written takes the blocked route to review.dispose (owner 2026-10-26, AU17). Like every action, change.execute runs its whole procedure on re-entry and takes the unticked tasks in order; there is no resume point. A follow-up that a review disposition entry already names is not new, so the check at a task boundary does not stop for it again. The command observes `plan.progress` through `openspec instructions apply --json` (C3).
~~~~~~

## OP-P164 · `change.execute`: Notes: the paragraph "Session context."
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## change.execute · `
- kind: replace
- source: AD177; sessions H-S30 (g)
~~~~~~old
Drafted in pass 4b (distiller, 2026-11-09, change `draft-execute-workflow`) from G1 to G8 of `conversion/execute/distillation.md`. The 2026-10-26 Note's open re-entry step ("Open for the execute workflow's pass 0 …") is not added: D3 replaces it, since on entry with a revised plan `are-the-tasks-done` reads what stays and what is reverted from the revised tasks entry (schema §6b; for-owner A3). The owner confirmed A3 on 2026-11-09 (Change Review round 1 of change `draft-execute-workflow`, its `findings.md`, Owner decision), so that sentence is removed from the drafted Note; the K card keeps it until A4b adopts this draft. The supervising agent ticks the tasks entry after verifying each unit; workers never call the CLI or tick (C3; the `plan.progress` fact says the same). The card's delegate route is the delegate step `delegate-tasks` with the act step `do-here` for the same-context option, as idea.research carries its conduct routes (schema §3, invariant 7; departure D1). `verify-units`' result is the evidence entry's Verification section (owner, A3 answer 6; departure D2); its conditional review entry exists for an open line only (departure D9, for-owner Q2). The archived correction (KM-11) is a scope condition on `are-the-tasks-done`, `next-tasks` and the tasks done route, kept by A1c: the archived-change recovery remains (departure D4). The kit's task progress lines are the start line on the worker's `do-task`, the completion line here, and the blocked route (owner, 2026-10-28, register entry `2026-10-28-restore-execute-task-progress-reporting`; for-owner Q1). The blocked route repeats the preamble's default only so the drafts render clean while the tool reads topics from `framework.md` alone (tooling T4 of the review mapping); A4b drops it at adoption. The owner's wording of the card's Purpose, the first sentence of `plan-executable`, `next-tasks`' first sentence and Options, the tasks done route's first Information line and the 2026-10-26 and 2026-10-27 Notes (the second marked "agent wording, draft" in `framework.md`) is kept word for word, each Note whole (restored in R1, AF-1) except the 2026-10-26 Note's "Open for …" sentence, removed on the owner's A3 confirmation; so is the owner's record of 2026-11-09 on a stopped worker session in `delegate-tasks` (for-owner Q3; the general rule is held for `recovery.bounded`, H-R4, owner, 2026-11-09, Change Review count 2 round 1, OF1) and the accepted recommendation of the same day on a stopped unit under a revised plan in `are-the-tasks-done` (for-owner Q4; `execution-stop`'s part held as H-K13); the rest is agent wording, marked draft.
~~~~~~
~~~~~~new
Drafted in pass 4b (distiller, 2026-11-09, change `draft-execute-workflow`) from G1 to G8 of `conversion/execute/distillation.md`. The 2026-10-26 Note's open re-entry step ("Open for the execute workflow's pass 0 …") is not added: D3 replaces it, since on entry with a revised plan `are-the-tasks-done` reads what stays and what is reverted from the revised tasks entry (schema §6b; for-owner A3). The owner confirmed A3 on 2026-11-09 (Change Review round 1 of change `draft-execute-workflow`, its `findings.md`, Owner decision), so that sentence is removed from the drafted Note; the K card keeps it until A4b adopts this draft. The supervising agent ticks the tasks entry after verifying each unit; workers never call the CLI or tick (C3; the `plan.progress` fact says the same). The card's delegate route is the delegate step `delegate-tasks` with the act step `do-here` for the same-context option, as idea.research carries its conduct routes (schema §3, invariant 7; departure D1). `verify-units`' result is the evidence entry's Verification section (owner, A3 answer 6; departure D2); its conditional review entry exists for an open line only (departure D9, for-owner Q2). The archived correction (KM-11) is a scope condition on `are-the-tasks-done`, `next-tasks` and the tasks done route, kept by A1c: the archived-change recovery remains (departure D4). The kit's task progress lines are the start line on the worker's `do-task`, the completion line here, and the blocked route (owner, 2026-10-28, register entry `2026-10-28-restore-execute-task-progress-reporting`; for-owner Q1). The blocked route repeats the preamble's default only so the drafts render clean while the tool reads topics from `framework.md` alone (tooling T4 of the review mapping); A4b drops it at adoption. The owner's wording of the card's Purpose, the first sentence of `plan-executable`, `next-tasks`' first sentence and Options, the tasks done route's first Information line and the 2026-10-26 and 2026-10-27 Notes (the second marked "agent wording, draft" in `framework.md`) is kept word for word, each Note whole (restored in R1, AF-1) except the 2026-10-26 Note's "Open for …" sentence, removed on the owner's A3 confirmation; so is the owner's record of 2026-11-09 on a stopped worker session in `delegate-tasks` (for-owner Q3; the general rule is held for `recovery.bounded`, H-R4, owner, 2026-11-09, Change Review count 2 round 1, OF1) and the accepted recommendation of the same day on a stopped unit under a revised plan in `are-the-tasks-done` (for-owner Q4; `execution-stop`'s part held as H-K13); the rest is agent wording, marked draft.
**Session context.** At its first entry, fresh: execution runs in a session of its own, with the `executor` profile and the level the plan names, and the plan must be executable from the repository alone. When the work comes back, after a blocker was answered or a review asked for rework, resume the executor's session when it is still open and was on track: it knows the delivery, and it needed only the answer or the finding. Start fresh when a stop of the execution closed the session, when a long run has spent its context, when the blocker or the review shows that it misread the plan, or when the plan was corrected as effectively new. Use a branch only when the plan names another level for the remaining tasks and what the session learned is needed.
~~~~~~

## OP-P165 · profile `executor` added after `worker`
- target: `openspec-kit2/framework.md`
- kind: insert-before
- sep: paragraph
- source: AD162; sessions H-S21 (b). AD268
~~~~~~old
## reviewer · Reviewer
~~~~~~
~~~~~~new
## executor · Executor

**Status:**
draft

**Model:**
The level the plan names for the change's execution, resolved through `model-roles`. A profile says what a session is for and what it may do. It never fixes a model. The model comes from the plan, from an agreed orchestration or from the owner's words, and from the profile's role only when none of them names one.

**Definition:**
Runs `change.execute` in a session of its own, apart from the target's planner session: hands units to workers, checks each result against the plan and ticks the tasks. It never talks with the owner. What it needs, and what it finishes, reaches the target's planner session by its routes. When the work comes back to it, its session is resumed (`sessions.context`). Its session is never the target's planner session, whatever its model.
~~~~~~

## OP-P166 · `change.execute` › Profile: `executor`; Context stays `same`
- target: `openspec-kit2/framework.md`
- within: `## change.execute ·`
- kind: replace
- source: AD162; sessions H-S21 (a). AD117; routing H-A4b-1. AD268. Made on the spliced card in `framework.md`, after the profile is added: the mapping checker reads the draft against the catalogue of `framework.md` as it stands, which has no `executor` profile
~~~~~~old
**Context:**
same

**Profile:**
planner
~~~~~~
~~~~~~new
**Context:**
same

**Profile:**
executor
~~~~~~

## OP-P167 · `execute.worker` › `do-task`: Ref: helpers `session`
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## execute.worker · `
- kind: replace
- source: AD186; mechanics H-M8
~~~~~~old
1. act `do-task` · For each task in the packet, in order: before the task's first tool call, post its start line as visible text, in one line of under 100 characters: `▶ <number> <short title> (N/M): <a few words on what the task will do and why>`, with the task's number from the tasks entry and the counts handed over. Keep the line short, because a harness may hide a longer note as a progress update; never begin a task's tool calls in a response that lacks it, and never run several tasks as one unbroken chain of tool calls. Resolve the task's exact repository-local source first (the design, the spec delta, the drafted document, the earlier evidence or support material it names) and treat it as the task's reviewed meaning; an unclear task or design question such a source answers is read and continued. Then carry the task out: implementation, documentation, cleanup, validation and evidence, through short build, check and fix loops with the cheapest useful checks; a documentation task in the same loop, from the plan entry that supplies its audience, owning document, affected links and proof, the drafted document applied with only the mechanical or editorial adaptation the task permits; an experiment, a live behaviour check or a run against a real system within the task's envelope entry and recovery terms, as the rules write them. A failing attempt is corrected under `recovery.bounded` within the task's scope; anything else stops this task with its cause recorded. A packet that is missing, truncated or inconsistent is never reconstructed from context: every task in it returns blocked with that cause, since a worker has only its return route.
   - Ref: rules `build.coding`, `docs.quality`, `recovery.bounded`, `evidence.live-behaviour-check`, `evidence.experiments`
   - Mutates: worktree files per task
~~~~~~
~~~~~~new
1. act `do-task` · For each task in the packet, in order: before the task's first tool call, post its start line as visible text, in one line of under 100 characters: `▶ <number> <short title> (N/M): <a few words on what the task will do and why>`, with the task's number from the tasks entry and the counts handed over. Keep the line short, because a harness may hide a longer note as a progress update; never begin a task's tool calls in a response that lacks it, and never run several tasks as one unbroken chain of tool calls. Resolve the task's exact repository-local source first (the design, the spec delta, the drafted document, the earlier evidence or support material it names) and treat it as the task's reviewed meaning; an unclear task or design question such a source answers is read and continued. Then carry the task out: implementation, documentation, cleanup, validation and evidence, through short build, check and fix loops with the cheapest useful checks; a documentation task in the same loop, from the plan entry that supplies its audience, owning document, affected links and proof, the drafted document applied with only the mechanical or editorial adaptation the task permits; an experiment, a live behaviour check or a run against a real system within the task's envelope entry and recovery terms, as the rules write them. A failing attempt is corrected under `recovery.bounded` within the task's scope; anything else stops this task with its cause recorded. A packet that is missing, truncated or inconsistent is never reconstructed from context: every task in it returns blocked with that cause, since a worker has only its return route.
   - Ref: rules `build.coding`, `docs.quality`, `recovery.bounded`, `evidence.live-behaviour-check`, `evidence.experiments`; helpers `session`
   - Mutates: worktree files per task
~~~~~~

## OP-P168 · `execute.worker`: Notes: the paragraph "Session context."
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## execute.worker · `
- kind: replace
- source: AD177; sessions H-S30 (h)
~~~~~~old
A returning action has no Records: its drafts are committed by change.execute's tasks done route after `verify-units`. Drafted in pass 4b (distiller, 2026-11-09, change `draft-execute-workflow`) from G9 to G12. The card's one step is now two: the act step `do-task` changes the working tree and carries the start line, the judge step `is-each-task-done` drafts the entry and decides the return (schema §3; departure D5). The card's Purpose and the route's Information are the owner's wording, kept word for word; the Purpose's last two sentences and the step text are agent wording, marked draft.
~~~~~~
~~~~~~new
A returning action has no Records: its drafts are committed by change.execute's tasks done route after `verify-units`. Drafted in pass 4b (distiller, 2026-11-09, change `draft-execute-workflow`) from G9 to G12. The card's one step is now two: the act step `do-task` changes the working tree and carries the start line, the judge step `is-each-task-done` drafts the entry and decides the return (schema §3; departure D5). The card's Purpose and the route's Information are the owner's wording, kept word for word; the Purpose's last two sentences and the step text are agent wording, marked draft.
**Session context.** A unit starts in a fresh worker: its assignment is bounded, and several units may run at once. A unit that `verify-units` hands back for a small correction resumes the worker that did it, when that session is still open. Start a fresh worker when the result shows that the worker was off track, or when the unit moves to another level.
~~~~~~

# The review actions: follow-ups as an input (routing H-R18, H-R19, H-R20), the waiver and the owner-only blocker (complete H-D1, H-D2), and the mechanics item H-M10

## OP-P169 · `review.planning` › `read-plan`: the aligned proposed ideas go into an isolated worker's packet (placed here: this step sets up the review and cites `review.isolation`)
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.planning · `
- kind: replace
- source: AD116; routing H-R20
~~~~~~old
1. observe `read-plan` · Read the chain at the plan commit: the intent with its done items, measures and open questions; the research plan and reports; the proposal and design at their approval commit; the specs, the tasks and the drafted documents; the origin entry, the approvals in the entry headers and the prerequisites the change inherits, read and not re-decided; the readiness result the plan written route recorded; and the earlier review and disposition entries (the open items addressed here, the retained findings, the coverage the disposition set, the limitations and evidence dependencies recorded). Settle coverage from the records (first review: new; after a correction: bounded, or effectively new when the owner approved it so) and rigor from the change's scope, risk, uncertainty, reversibility and invalidated claims, and record both, with the baseline and the reviewed commit, as the review entry's first line. At bounded coverage repeat only the checks the correction invalidated. A readiness defect the route recorded (strict validation, archive applicability, whitespace with an unlabelled finding) is an open line reaching the plan.
   - Ref: rules `review.rigor`, `review.isolation`
   - Produces: `change-ledger` › review
   - Blocked if: a correction classified bounded has replaced the result or its framing, since whether it is effectively new is the owner's to decide and no step here can ask
~~~~~~
~~~~~~new
1. observe `read-plan` · Read the chain at the plan commit: the intent with its done items, measures and open questions; the research plan and reports; the proposal and design at their approval commit; the specs, the tasks and the drafted documents; the origin entry, the approvals in the entry headers and the prerequisites the change inherits, read and not re-decided; the readiness result the plan written route recorded; and the earlier review and disposition entries (the open items addressed here, the retained findings, the coverage the disposition set, the limitations and evidence dependencies recorded). Settle coverage from the records (first review: new; after a correction: bounded, or effectively new when the owner approved it so) and rigor from the change's scope, risk, uncertainty, reversibility and invalidated claims, and record both, with the baseline and the reviewed commit, as the review entry's first line. At bounded coverage repeat only the checks the correction invalidated. A readiness defect the route recorded (strict validation, archive applicability, whitespace with an unlabelled finding) is an open line reaching the plan. When the review runs isolated (`review.isolation`), pass the aligned proposed ideas, with their analysis notes, into the worker's packet: the worker does not run the helper (preamble `follow-ups`, "Workers").
   - Ref: rules `review.rigor`, `review.isolation`
   - Produces: `change-ledger` › review
   - Blocked if: a correction classified bounded has replaced the result or its framing, since whether it is effectively new is the owner's to decide and no step here can ask
~~~~~~

## OP-P170 · `review.planning` › `objective-sound`: overlaps with aligned proposed ideas; Ref: rules `routing.follow-up-outcomes`; facts `idea.summary`; helpers `follow-up`
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.planning · `
- kind: replace
- source: AD116; routing H-R20; AD188; mechanics H-M10
~~~~~~old
2. review `objective-sound` · The objective is sound, justified and sufficient for its audience, and unique among existing ideas and active changes (every idea's summary and the accepted specs read); its done items and measures of success are observable claims; the intent as approved is the one the plan rests on.
   - Of: `read-plan`
   - Against: `idea` › intent
   - Ref: rules `review.rigor`, `planning.minimum-sufficiency`, `planning.unique-meaning`, `planning.protected-meaning`, `planning.explore-stance`
   - Produces: `change-ledger` › review
~~~~~~
~~~~~~new
2. review `objective-sound` · The objective is sound, justified and sufficient for its audience, and unique among existing ideas and active changes (every idea's summary and the accepted specs read); every overlap with an aligned proposed idea (`osgk follow-up list --new-idea`) is managed: taken in, kept separate with the boundary stated, or dropped with the owner's words; its done items and measures of success are observable claims; the intent as approved is the one the plan rests on.
   - Of: `read-plan`
   - Against: `idea` › intent
   - Ref: rules `review.rigor`, `planning.minimum-sufficiency`, `planning.unique-meaning`, `planning.protected-meaning`, `planning.explore-stance`, `routing.follow-up-outcomes`; facts `idea.summary`; helpers `follow-up`
   - Produces: `change-ledger` › review
~~~~~~

## OP-P171 · `review.planning` › `solution-follows`: no unmanaged overlap; Ref: rules `routing.follow-up-outcomes`; helpers `follow-up`
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.planning · `
- kind: replace
- source: AD116; routing H-R20
~~~~~~old
4. review `solution-follows` · The proposal and design follow from the objective and the research: the outcome serves the objective, credible simpler alternatives were compared across behaviour, dependencies, risk, reversibility, documentation, proof and sequence effects, and the simplest sufficient one chosen without treating fewer files or tasks as sufficient; no other idea or change should absorb this one; where the user's workflow or burden is material, work shifted to the user and the system-owned alternatives were weighed; the proposal and design are unchanged since their approval commit and, as planning artifacts, meet the documentation requirements and read to the owner as the recommendation, the decisions and the file list, a readable artifact proving nothing about the documentation decision.
   - Of: `read-plan`
   - Against: `change` › proposal; `change` › design; `idea` › intent; `research` › report
   - Ref: rules `review.rigor`, `planning.outcome-fidelity`, `planning.minimum-sufficiency`, `planning.unique-meaning`, `planning.protected-meaning`, `docs.quality`, `planning.explore-stance`
   - Produces: `change-ledger` › review
~~~~~~
~~~~~~new
4. review `solution-follows` · The proposal and design follow from the objective and the research: the outcome serves the objective, credible simpler alternatives were compared across behaviour, dependencies, risk, reversibility, documentation, proof and sequence effects, and the simplest sufficient one chosen without treating fewer files or tasks as sufficient; no other idea or change should absorb this one; no aligned proposed idea is left overlapping it unmanaged; where the user's workflow or burden is material, work shifted to the user and the system-owned alternatives were weighed; the proposal and design are unchanged since their approval commit and, as planning artifacts, meet the documentation requirements and read to the owner as the recommendation, the decisions and the file list, a readable artifact proving nothing about the documentation decision.
   - Of: `read-plan`
   - Against: `change` › proposal; `change` › design; `idea` › intent; `research` › report
   - Ref: rules `review.rigor`, `planning.outcome-fidelity`, `planning.minimum-sufficiency`, `planning.unique-meaning`, `planning.protected-meaning`, `docs.quality`, `planning.explore-stance`, `routing.follow-up-outcomes`; helpers `follow-up`
   - Produces: `change-ledger` › review
~~~~~~

## OP-P172 · `review.planning`: Notes: the paragraph "Session context."
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.planning · `
- kind: replace
- source: AD177; sessions H-S30 (f)
~~~~~~old
The action leaves only by plan passed, hold, the default findings route (an open line) or the default blocked route. Nothing here is this action's own Record except the review entry, so every finding is prior: an open line takes the findings route to review.dispose before `execute-now-or-hold` is reached (schema invariant 14). With `Isolation: by review.isolation` the six review steps run as one batch through review.worker when the rule says isolate, dispatched by `reviewer-dispatch` with the steps' criteria and `Against` entries, the coverage and rigor from the first line and any owner feedback verbatim; otherwise the presiding agent runs them. A flagged result's usable-or-unusable decision and the reviewer's selection are recorded in the entry's Isolation section (`reviewer-dispatch`). A correction routed back by review.dispose re-enters change.write (plan) or earlier; the next pass here is a bounded correction review, in context. The plan passed route's command (`session-launch`) starts execution; the branch and worktree are execution's. Hold is the kit's plan-only choice, an unmet recorded dependency or a declined launch. The task standard at `plan-faithful` (each task a bounded unit one worker can carry out and prove alone from repository-local sources, sized for one worker session, its inputs, dependencies and proof stated; independent tasks marked, dependent ones in order; small related tasks may be grouped; a choice the design leaves open follows the design and the research and changes no meaning) is the owner's decision on HANDOFF §c item 29 (owner, 2026-11-09, for-owner question 1), replacing the distiller's recommendation that the writer's choices be judged only against the design and the tasks entry's rules. The writer's side is held for A4b: change.write's `write-plan` writes the tasks to the same standard and its Purpose stops handing decomposition to the executor, its self-check `review-plan-fidelity` checks the same, and the sizing criterion is stated once beside `work.delegation`, which this step, change.write and change.execute's `next-tasks` cite rather than repeat (review mapping H-K6, H-K7, H-K8). Owner feedback on the plan reaches review.dispose through the routing layer, not this action. Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G1–G12; the card's six judgments (owner, 2026-10-27) kept.
~~~~~~
~~~~~~new
The action leaves only by plan passed, hold, the default findings route (an open line) or the default blocked route. Nothing here is this action's own Record except the review entry, so every finding is prior: an open line takes the findings route to review.dispose before `execute-now-or-hold` is reached (schema invariant 14). With `Isolation: by review.isolation` the six review steps run as one batch through review.worker when the rule says isolate, dispatched by `reviewer-dispatch` with the steps' criteria and `Against` entries, the coverage and rigor from the first line and any owner feedback verbatim; otherwise the presiding agent runs them. A flagged result's usable-or-unusable decision and the reviewer's selection are recorded in the entry's Isolation section (`reviewer-dispatch`). A correction routed back by review.dispose re-enters change.write (plan) or earlier; the next pass here is a bounded correction review, in context. The plan passed route's command (`session-launch`) starts execution; the branch and worktree are execution's. Hold is the kit's plan-only choice, an unmet recorded dependency or a declined launch. The task standard at `plan-faithful` (each task a bounded unit one worker can carry out and prove alone from repository-local sources, sized for one worker session, its inputs, dependencies and proof stated; independent tasks marked, dependent ones in order; small related tasks may be grouped; a choice the design leaves open follows the design and the research and changes no meaning) is the owner's decision on HANDOFF §c item 29 (owner, 2026-11-09, for-owner question 1), replacing the distiller's recommendation that the writer's choices be judged only against the design and the tasks entry's rules. The writer's side is held for A4b: change.write's `write-plan` writes the tasks to the same standard and its Purpose stops handing decomposition to the executor, its self-check `review-plan-fidelity` checks the same, and the sizing criterion is stated once beside `work.delegation`, which this step, change.write and change.execute's `next-tasks` cite rather than repeat (review mapping H-K6, H-K7, H-K8). Owner feedback on the plan reaches review.dispose through the routing layer, not this action. Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G1–G12; the card's six judgments (owner, 2026-10-27) kept.
**Session context.** Resume: the action runs in the planner session, which knows exactly what was written. Its review steps run in a fresh reviewer when `review.isolation` says isolate, and that reviewer is never resumed.
~~~~~~

## OP-P173 · `review.delivery` › `review-delivery`: a follow-up the delivery carried out (placed in this step, which verifies the delivery); Ref: helpers `follow-up`
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.delivery · `
- kind: replace
- source: AD115; routing H-R19
~~~~~~old
2. review `review-delivery` · Every task is done with evidence that it was done, each incomplete task as the CLI reports it a finding; every accepted requirement and scenario of the specs is implemented as its delta section asks: an added or modified requirement by the delta's text, a removed requirement gone with no code path still delivering it (matches in artifacts, documents or code that serves only the migration note or an added requirement are not evidence of it), a renamed requirement by the unchanged behaviour under its new name without requiring symbols or files renamed; the behaviour and tests match the design's decisions; the code follows the project's patterns; the delivery holds to the reviewed meaning, its authority and its actual prerequisites, without recurring strategy-fit checks; a delivery that changes an accepted requirement or scenario the design said it preserves is an open line reaching the plan; the project's declared pre-integration check is never run here, and no record of a run is checked; for an archived change's correction, the diff since the recovery checkpoint touches implementation files only, and the evidence records a passing rerun of the failing part that change.complete's record names, or says that the record named none and records the tests run instead, with no test run here; in that correction, an edit to the project's integration-check declaration is an open line with the exact difference, unless the owner's approval of that edit is recorded. Intentional omissions (no delta where the design states every contract preserved, an optional design section) are respected, not invented.
   - Of: `read-delivery`
   - Against: `change` › tasks; `change` › specs; `change` › design; `change-ledger` › evidence
   - Ref: rules `review.rigor`, `verification.by-risk`, `verification.proportionate-tests`, `evidence.reuse-truthfully`, `roadmap.relationship`, `owner.authority`, `planning.explore-stance`
   - Produces: `change-ledger` › review
~~~~~~
~~~~~~new
2. review `review-delivery` · Every task is done with evidence that it was done, each incomplete task as the CLI reports it a finding; every accepted requirement and scenario of the specs is implemented as its delta section asks: an added or modified requirement by the delta's text, a removed requirement gone with no code path still delivering it (matches in artifacts, documents or code that serves only the migration note or an added requirement are not evidence of it), a renamed requirement by the unchanged behaviour under its new name without requiring symbols or files renamed; the behaviour and tests match the design's decisions; the code follows the project's patterns; the delivery holds to the reviewed meaning, its authority and its actual prerequisites, without recurring strategy-fit checks; a delivery that changes an accepted requirement or scenario the design said it preserves is an open line reaching the plan; the project's declared pre-integration check is never run here, and no record of a run is checked; for an archived change's correction, the diff since the recovery checkpoint touches implementation files only, and the evidence records a passing rerun of the failing part that change.complete's record names, or says that the record named none and records the tests run instead, with no test run here; in that correction, an edit to the project's integration-check declaration is an open line with the exact difference, unless the owner's approval of that edit is recorded. Intentional omissions (no delta where the design states every contract preserved, an optional design section) are respected, not invented. A follow-up for the change that the delivery carries out is verified with the delivery and settled with `osgk follow-up done`, naming the change and the delivery commit. One it does not carry out stays open for the acceptance stop.
   - Of: `read-delivery`
   - Against: `change` › tasks; `change` › specs; `change` › design; `change-ledger` › evidence
   - Ref: rules `review.rigor`, `verification.by-risk`, `verification.proportionate-tests`, `evidence.reuse-truthfully`, `roadmap.relationship`, `owner.authority`, `planning.explore-stance`; helpers `follow-up`
   - Produces: `change-ledger` › review
~~~~~~

## OP-P174 · `review.delivery` › `outcome-evidenced`: Ref: rules `sessions.context`
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.delivery · `
- kind: replace
- source: AD271; the Ref to the pasted rule `sessions.context` on the step that decides a route to another action (sessions mapping, "Which Ref lines cite the pasted rules")
~~~~~~old
4. review `outcome-evidenced` · The confirmed outcome is evidenced: each done item in the intent has evidence, independently verified against its task's proof (every item at new or effectively new coverage; at bounded, the affected items, repeating earlier proof only where a changed surface alters the evidence or assumptions it relied on), so completion can present it, the items marked for the owner's observation named (for an agent-behaviour claim, the per-run record shows the observation ran as planned and supports its verdict, failed and invalid runs kept, a waiver recorded as waived); what every material task, apparatus, negative, not-applicable, inconclusive or technical-stop result means for the outcome is explained; the delivery and the combined effect of its corrections serve the objective and the approved plan, each material difference classed as overbuild, a plan defect, a sequence defect, necessary complexity or a proposed separate outcome, and added features, responsibilities, dependencies or lasting complexity the plan did not justify are findings; the evidence per claim is read against the claim, external basis apart from local proof, and what it shows (supported within tested conditions, contradicted, inconclusive or superseded) is recorded apart from implementation correctness, never promoted into value proof or a next action; where the user's burden is material, the recorded check that starts where the real user starts is verified, work shifted to the user is a finding and tests of parts do not prove the whole; a successor that relied on finite recovery stayed inside its envelope; a discovery that needed a plan, scope or authority change followed its route; for a sequence item, whether delivery changed the sequence (priority, order, dependency, boundary or objective) is recorded. Passing tests or ticked tasks justify no lasting complexity.
   - Of: `read-delivery`
   - Against: `idea` › intent; `change-ledger` › evidence; `change` › tasks; `change` › design; `idea` › sequence
   - Ref: rules `review.rigor`, `planning.outcome-fidelity`, `planning.minimum-sufficiency`, `verification.observable-completion`, `evidence.validate-relative-to-claim`, `evidence.least-elaborate-method`, `evidence.experiments`, `recovery.bounded`, `roadmap.relationship`, `planning.explore-stance`
   - Produces: `change-ledger` › review
~~~~~~
~~~~~~new
4. review `outcome-evidenced` · The confirmed outcome is evidenced: each done item in the intent has evidence, independently verified against its task's proof (every item at new or effectively new coverage; at bounded, the affected items, repeating earlier proof only where a changed surface alters the evidence or assumptions it relied on), so completion can present it, the items marked for the owner's observation named (for an agent-behaviour claim, the per-run record shows the observation ran as planned and supports its verdict, failed and invalid runs kept, a waiver recorded as waived); what every material task, apparatus, negative, not-applicable, inconclusive or technical-stop result means for the outcome is explained; the delivery and the combined effect of its corrections serve the objective and the approved plan, each material difference classed as overbuild, a plan defect, a sequence defect, necessary complexity or a proposed separate outcome, and added features, responsibilities, dependencies or lasting complexity the plan did not justify are findings; the evidence per claim is read against the claim, external basis apart from local proof, and what it shows (supported within tested conditions, contradicted, inconclusive or superseded) is recorded apart from implementation correctness, never promoted into value proof or a next action; where the user's burden is material, the recorded check that starts where the real user starts is verified, work shifted to the user is a finding and tests of parts do not prove the whole; a successor that relied on finite recovery stayed inside its envelope; a discovery that needed a plan, scope or authority change followed its route; for a sequence item, whether delivery changed the sequence (priority, order, dependency, boundary or objective) is recorded. Passing tests or ticked tasks justify no lasting complexity.
   - Of: `read-delivery`
   - Against: `idea` › intent; `change-ledger` › evidence; `change` › tasks; `change` › design; `idea` › sequence
   - Ref: rules `review.rigor`, `planning.outcome-fidelity`, `planning.minimum-sufficiency`, `verification.observable-completion`, `evidence.validate-relative-to-claim`, `evidence.least-elaborate-method`, `evidence.experiments`, `recovery.bounded`, `roadmap.relationship`, `planning.explore-stance`, `sessions.context`
   - Produces: `change-ledger` › review
~~~~~~

## OP-P175 · `review.delivery`: Notes: the paragraph "Session context."
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.delivery · `
- kind: replace
- source: AD177; sessions H-S30 (k)
~~~~~~old
The action leaves only by delivery passed, the default findings route or the default blocked route. No owner stop: acceptance is change.complete's one ask, reading the evidence this review recorded by the entry numbers the `outcome-evidenced` line names in `of`; what the owner says there is feedback, written as open lines and routed by review.dispose. Every finding here is prior (the delivery is not this action's Record), so an open line takes the findings route to review.dispose: rework for the delivery, correct plan or earlier for what the delivery revealed. Delivery passed is taken only when every line is pass or corrected, so nothing blocks acceptance (no open finding, required correction, unresolved evidence that may invalidate the plan, unbounded return or stale affected claim), the evidence shows the confirmed outcome achieved and no system-owned work was shifted to the user; for an archived change's correction the passing review is what lets completion resume. With `Isolation: by review.isolation` the three review steps run as one batch through review.worker when the rule says isolate (the first complete delivery above Verification rigor, an owner-approved effectively new plan's first delivery, or the owner's request); corrections are reviewed in context. The command observes `plan.progress` through `openspec-apply-instructions` and reads the archive rehearsal's result; the tasks done route records the tests run before its commit and no pre-integration check. The kit's one delivery check is three review steps here (departure D1 of the review mapping): the implementation, the documentation family and the outcome, each with its own line and `Against` set; `read-delivery` and `review-delivery` keep the labels the frame ledger cites. Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G13–G20.
~~~~~~
~~~~~~new
The action leaves only by delivery passed, the default findings route or the default blocked route. No owner stop: acceptance is change.complete's one ask, reading the evidence this review recorded by the entry numbers the `outcome-evidenced` line names in `of`; what the owner says there is feedback, written as open lines and routed by review.dispose. Every finding here is prior (the delivery is not this action's Record), so an open line takes the findings route to review.dispose: rework for the delivery, correct plan or earlier for what the delivery revealed. Delivery passed is taken only when every line is pass or corrected, so nothing blocks acceptance (no open finding, required correction, unresolved evidence that may invalidate the plan, unbounded return or stale affected claim), the evidence shows the confirmed outcome achieved and no system-owned work was shifted to the user; for an archived change's correction the passing review is what lets completion resume. With `Isolation: by review.isolation` the three review steps run as one batch through review.worker when the rule says isolate (the first complete delivery above Verification rigor, an owner-approved effectively new plan's first delivery, or the owner's request); corrections are reviewed in context. The command observes `plan.progress` through `openspec-apply-instructions` and reads the archive rehearsal's result; the tasks done route records the tests run before its commit and no pre-integration check. The kit's one delivery check is three review steps here (departure D1 of the review mapping): the implementation, the documentation family and the outcome, each with its own line and `Against` set; `read-delivery` and `review-delivery` keep the labels the frame ledger cites. Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G13–G20.
**Session context.** Resume: the action runs in the planner session, which holds the plan that the delivery is judged against. It never runs in the executor's session. Its review steps run in a fresh reviewer when `review.isolation` says isolate.
~~~~~~

## OP-P176 · `review.worker`: Notes: the paragraph "Session context."
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.worker · `
- kind: replace
- source: AD177; sessions H-S30 (j)
~~~~~~old
A packet that lacks the product, a reference or the criteria is not reviewed: the worker returns no result and the dispatch handles the failure by its mode (`reviewer-dispatch`), since a worker has only its return route (departure D8). Invoked by the tool: review.planning and review.delivery carry `Isolation: by review.isolation`, and their review steps run here when rule review.isolation says isolate (the first plan review and the first delivery review above Verification rigor, an owner-approved effectively new plan and that plan's first delivery review, or the owner's request). `reviewer-dispatch` composes the packet from the calling action's review steps as defined (each criteria sentence and its `Against` entries), the coverage and rigor from the review entry's first line and any owner feedback verbatim; starts the contained session, waits within the ceiling, collects one result, post-checks the repository and ends the session; a result with format problems goes to the calling action's usable-or-unusable decision; no retry beyond the command's one corrected retry, no follow-up, no substitution. At most one isolated review per target and baseline; one dispatch serves all of the calling action's review steps; a finding starts no reviewer. The review entry it drafts for is the change ledger's in both gate actions (review.planning reads the planning chain too). Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G21–G24; the card kept, with `read-product`'s "nothing else arrives" and the return's "one result, then the session ends" from the kit's rows.
~~~~~~
~~~~~~new
A packet that lacks the product, a reference or the criteria is not reviewed: the worker returns no result and the dispatch handles the failure by its mode (`reviewer-dispatch`), since a worker has only its return route (departure D8). Invoked by the tool: review.planning and review.delivery carry `Isolation: by review.isolation`, and their review steps run here when rule review.isolation says isolate (the first plan review and the first delivery review above Verification rigor, an owner-approved effectively new plan and that plan's first delivery review, or the owner's request). `reviewer-dispatch` composes the packet from the calling action's review steps as defined (each criteria sentence and its `Against` entries), the coverage and rigor from the review entry's first line and any owner feedback verbatim; starts the contained session, waits within the ceiling, collects one result, post-checks the repository and ends the session; a result with format problems goes to the calling action's usable-or-unusable decision; no retry beyond the command's one corrected retry, no follow-up, no substitution. At most one isolated review per target and baseline; one dispatch serves all of the calling action's review steps; a finding starts no reviewer. The review entry it drafts for is the change ledger's in both gate actions (review.planning reads the planning chain too). Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G21–G24; the card kept, with `read-product`'s "nothing else arrives" and the return's "one result, then the session ends" from the kit's rows.
**Session context.** Always fresh, and never resumed or branched: the review must be independent of every earlier conversation, the presiding agent's and an earlier reviewer's alike. A later round that is isolated gets a new reviewer.
~~~~~~

## OP-P177 · `review.dispose` › `read-open-items`: follow-ups among the open items
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.dispose · `
- kind: replace
- source: AD114; routing H-R18
~~~~~~old
1. observe `read-open-items` · Read the open lines addressed here with their source kept apart (a review step's finding; owner feedback written as a line; a blocker, including an execution blocker that says the plan cannot be followed) and the records they concern: the intent and its done items, the research, the approvals in the entry headers, the proposal and design, the plan, the evidence, the review entries of this and earlier rounds and the earlier disposition entries (retained findings, the resolutions the addressed actions recorded, applied or overtaken, coverage, the round number within the current count). Every open line of the run is read before anything is decided.
   - Ref: rules `review.rigor`
~~~~~~
~~~~~~new
1. observe `read-open-items` · Read the open lines addressed here with their source kept apart (a review step's finding; owner feedback written as a line; a blocker, including an execution blocker that says the plan cannot be followed or that names a new follow-up for the change; an open follow-up for the target, with its id and its analysis note) and the records they concern: the intent and its done items, the research, the approvals in the entry headers, the proposal and design, the plan, the evidence, the review entries of this and earlier rounds and the earlier disposition entries (retained findings, the resolutions the addressed actions recorded, applied or overtaken, coverage, the round number within the current count). Every open line of the run is read before anything is decided.
   - Ref: rules `review.rigor`
~~~~~~

## OP-P178 · `review.dispose` › `verify-each-finding`: how a follow-up is verified and disposed
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.dispose · `
- kind: replace
- source: AD114; routing H-R18
~~~~~~old
2. judge `verify-each-finding` · For each line, in order: state the concern, request or alternative; verify its claim against the records; recover the settled decisions and protected meaning it may affect and the evidence, rationale, assumptions, constraints and rejected paths behind them; inspect the current implementation and primary evidence when they bear on it; state exactly what the response would change and every requirement, behaviour, architecture, documentation, dependency, operation, security, permission, migration, recovery, validation, evidence, acceptance, sequence and risk directly affected. Then accept, narrow or reject it with the reason, and record it on the disposition entry: a finding is accepted only for a concrete current consequence (a claim, safety, permission, correctness, recovery or terminal-evidence consequence that makes deferral unacceptable), technical usefulness alone making nothing a prerequisite; a separate valuable outcome is rejected here with its reason and noted as a follow-up for a new or an existing idea (preamble `follow-ups`); optional assurance and a non-useful opportunity are rejected with the reason; owner feedback is accepted or narrowed, never rejected; ambiguous input is clarified by the action that owns it, not guessed. A blocker that claims a safety, privacy, containment or permission problem is first verified as real; a real one is corrected within protected meaning where a safe correction exists, and otherwise goes to the owner at once, through the earliest action whose stop can ask it, without spending correction rounds. When a line nothing in the plan or delivery needs any more (the upstream revision already made it moot) it is rejected as overtaken, with the reason. An unresolved contradiction between authoritative owners prevents any pass.
   - Ref: rules `review.correction-routing`, `review.rigor`, `planning.protected-meaning`, `planning.unique-meaning`, `planning.minimum-sufficiency`, `planning.change-boundaries`, `evidence.validate-relative-to-claim`, `evidence.reuse-truthfully`, `owner.authority`
   - Produces: `change-ledger` › review disposition; `idea-ledger` › review disposition
~~~~~~
~~~~~~new
2. judge `verify-each-finding` · For each line, in order: state the concern, request or alternative; verify its claim against the records; recover the settled decisions and protected meaning it may affect and the evidence, rationale, assumptions, constraints and rejected paths behind them; inspect the current implementation and primary evidence when they bear on it; state exactly what the response would change and every requirement, behaviour, architecture, documentation, dependency, operation, security, permission, migration, recovery, validation, evidence, acceptance, sequence and risk directly affected. Then accept, narrow or reject it with the reason, and record it on the disposition entry: a finding is accepted only for a concrete current consequence (a claim, safety, permission, correctness, recovery or terminal-evidence consequence that makes deferral unacceptable), technical usefulness alone making nothing a prerequisite; a separate valuable outcome is rejected here with its reason and noted as a follow-up for a new or an existing idea (preamble `follow-ups`); optional assurance and a non-useful opportunity are rejected with the reason; owner feedback is accepted or narrowed, never rejected; ambiguous input is clarified by the action that owns it, not guessed. A blocker that claims a safety, privacy, containment or permission problem is first verified as real; a real one is corrected within protected meaning where a safe correction exists, and otherwise goes to the owner at once, through the earliest action whose stop can ask it, without spending correction rounds. When a line nothing in the plan or delivery needs any more (the upstream revision already made it moot) it is rejected as overtaken, with the reason. An unresolved contradiction between authoritative owners prevents any pass. A follow-up for the target is verified as a finding is, and its analysis note is a claim to check, not a result. One that changes the plan is accepted or narrowed, and its correction is routed before execution resumes; the action that makes the correction runs `osgk follow-up done`. One that concerns only the delivery needs no correction here: it stays open for `review.delivery`, and execution resumes by the resume route. One that is wrong or no longer needed is rejected with the reason, and it stays open until the owner drops it.
   - Ref: rules `review.correction-routing`, `review.rigor`, `planning.protected-meaning`, `planning.unique-meaning`, `planning.minimum-sufficiency`, `planning.change-boundaries`, `evidence.validate-relative-to-claim`, `evidence.reuse-truthfully`, `owner.authority`
   - Produces: `change-ledger` › review disposition; `idea-ledger` › review disposition
~~~~~~

## OP-P179 · `review.dispose` › `correction-reach`: a waiver past the round limit, after the sentence on the round; a blocker of `change.complete` that needs only the owner, at the end of the step; Ref: rules `sessions.context`
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.dispose · `
- kind: replace
- source: AD70; complete H-D1; AD71; complete H-D2; AD271; the Ref to the pasted rule `sessions.context` on the step that decides a route to another action (sessions mapping, "Which Ref lines cite the pasted rules")
~~~~~~old
3. judge `correction-reach` · How far back does each accepted line reach?
   The earliest layer whose result it changes: objective, research, sequence, meaning, plan, delivery; or none, when every line was rejected or overtaken. Class: fidelity (the artifact differs from what was approved; rewritten under the existing approval) or substance (the approved content is wrong; developed and approved again). Ordinary implementation detail the plan already allows is execution's and reaches no plan; a correction within the plan's meaning (tasks, setup, a test method proving the same obligation, ordering, retry or time limits inside the envelope) reaches the plan and routes without the owner; a change to protected meaning reaches the meaning, where the proposing action asks. Coverage: bounded, or effectively new when the correction replaces the result or its framing, proposed here with its reason and taking effect only on the owner's yes at the proposing action, whose yes also covers the fresh planner and the isolated review that follows; a delivery is never effectively new on its own. Produce the exact affected-surface set and the authority each correction rests on; the delivery route needs the plan it corrects to have passed review with `execution-approved: yes`, and without that the correction reaches the plan. Every line is disposed before one route is taken, to the earliest action any accepted line reaches; the other lines wait in their committed entries and reach their actions through the ordinary routes, each addressed action recording the resolution, applied or overtaken with the reason, so a stale correction is never applied. An owner decision, permission or direction a line or blocker needs goes, like any accepted item, to the earliest action whose stop can ask it, and that stop asks it even when its approval is otherwise unchanged; a line reaching the sequence that idea.propose-sequence resolves as a single change is resolved in the sequencing decision entry its single change route writes, since no review step runs on that path. Another target: an overlap or duplicate needs merging, splitting or a boundary correction in another idea or change; fix this change's own side here, and note what the other target needs as a follow-up for it; the other target changes only through its own action. For every accepted line that could change the plan's or the sequence's meaning, classify the sequence impact too. The round: two correction rounds run unattended within one count; when this would be the third, or the same finding returns after its correction, route nothing and stop for the owner with what is still blocking, the corrections tried with their evidence, the options and a recommendation; only the owner's decision to continue past the limit continues the count.
   - Options: objective / research / sequence / meaning / plan / delivery / none
   - Ref: rules `review.correction-routing`, `review.isolation`, `review.rigor`, `roadmap.relationship`, `recovery.bounded`, `owner.continue-or-stop`, `owner.authority`
   - Stop: only if the round limit is reached without owner direction
   - Ask: choose: continue with another correction round, or decide the open lines yourself; what is still blocking, the corrections tried with their evidence, the options and a recommendation are presented
   - Produces: `change-ledger` › review disposition; `idea-ledger` › review disposition
~~~~~~
~~~~~~new
3. judge `correction-reach` · How far back does each accepted line reach?
   The earliest layer whose result it changes: objective, research, sequence, meaning, plan, delivery; or none, when every line was rejected or overtaken. Class: fidelity (the artifact differs from what was approved; rewritten under the existing approval) or substance (the approved content is wrong; developed and approved again). Ordinary implementation detail the plan already allows is execution's and reaches no plan; a correction within the plan's meaning (tasks, setup, a test method proving the same obligation, ordering, retry or time limits inside the envelope) reaches the plan and routes without the owner; a change to protected meaning reaches the meaning, where the proposing action asks. Coverage: bounded, or effectively new when the correction replaces the result or its framing, proposed here with its reason and taking effect only on the owner's yes at the proposing action, whose yes also covers the fresh planner and the isolated review that follows; a delivery is never effectively new on its own. Produce the exact affected-surface set and the authority each correction rests on; the delivery route needs the plan it corrects to have passed review with `execution-approved: yes`, and without that the correction reaches the plan. Every line is disposed before one route is taken, to the earliest action any accepted line reaches; the other lines wait in their committed entries and reach their actions through the ordinary routes, each addressed action recording the resolution, applied or overtaken with the reason, so a stale correction is never applied. An owner decision, permission or direction a line or blocker needs goes, like any accepted item, to the earliest action whose stop can ask it, and that stop asks it even when its approval is otherwise unchanged; a line reaching the sequence that idea.propose-sequence resolves as a single change is resolved in the sequencing decision entry its single change route writes, since no review step runs on that path. Another target: an overlap or duplicate needs merging, splitting or a boundary correction in another idea or change; fix this change's own side here, and note what the other target needs as a follow-up for it; the other target changes only through its own action. For every accepted line that could change the plan's or the sequence's meaning, classify the sequence impact too. The round: two correction rounds run unattended within one count; when this would be the third, or the same finding returns after its correction, route nothing and stop for the owner with what is still blocking, the corrections tried with their evidence, the options and a recommendation; only the owner's decision to continue past the limit continues the count. A line the owner decides to complete past at this stop is recorded on the disposition entry as waived, with the owner's exact words, the risk stated before the answer and the known limitation, never as passed; the review entry's finding and any unresolved outcome stay unchanged, the waiver clears no other guard, and change.complete conveys the finding and the waiver unchanged at its acceptance stop. A blocker of change.complete whose only need is the owner's decision (an exact waiver of a failed pre-integration check, a resolution of a default-branch conflict that leaves accepted meaning unchanged, a project-configuration fault) reaches no earlier layer: it returns by `resume` to change.complete, whose acceptance stop asks it. Resume's target then is change.complete, as the action that raised the blocker.
   - Options: objective / research / sequence / meaning / plan / delivery / none
   - Ref: rules `review.correction-routing`, `review.isolation`, `review.rigor`, `roadmap.relationship`, `recovery.bounded`, `owner.continue-or-stop`, `owner.authority`, `sessions.context`
   - Stop: only if the round limit is reached without owner direction
   - Ask: choose: continue with another correction round, or decide the open lines yourself; what is still blocking, the corrections tried with their evidence, the options and a recommendation are presented
   - Produces: `change-ledger` › review disposition; `idea-ledger` › review disposition
~~~~~~

## OP-P180 · `review.dispose`: Notes: resume may go to `change.complete`; Notes: the paragraph "Session context."
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.dispose · `
- kind: replace
- source: AD71; complete H-D2; AD177; sessions H-S30 (l)
~~~~~~old
The target action's command pastes the accepted lines as open items addressed to it; the action runs its whole procedure from the first step, each step confirming the records the items do not touch and remaking the ones they do (preamble `open-items`). The routes to the plan and earlier carry `execution-stop`, which stops a live execution and closes its worker sessions before the target action runs. The disposition is this action's own entry in the ledger of the layer the lines were raised against (the change ledger for a line raised against the change, the idea ledger for a line raised against the idea); the review entry it disposes is never edited, and the action a line is addressed to records the resolution in its own review entry. Resume goes to the action that raised the lines (review.planning, review.delivery or a producing action's self-check), which runs again, records each rejected or overtaken line's resolution and takes its ordinary route; it is a re-route whose target is named by the lines' source, since the raising action varies. Rework needs the plan it corrects to have passed review with `execution-approved: yes`; the delivery then returns to review.delivery in context. The effectively-new question is asked by the proposing action's stop, which the correction route's coverage and reason prepare (for-owner Q2). This action carries no review step of its own: its output is dispositions, not protected content. Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G25–G31; departures D4 (the `resume` route and the `none` reach), D6 and D7 in `drafts/review.mapping.md`.
~~~~~~
~~~~~~new
The target action's command pastes the accepted lines as open items addressed to it; the action runs its whole procedure from the first step, each step confirming the records the items do not touch and remaking the ones they do (preamble `open-items`). The routes to the plan and earlier carry `execution-stop`, which stops a live execution and closes its worker sessions before the target action runs. The disposition is this action's own entry in the ledger of the layer the lines were raised against (the change ledger for a line raised against the change, the idea ledger for a line raised against the idea); the review entry it disposes is never edited, and the action a line is addressed to records the resolution in its own review entry. Resume goes to the action that raised the lines (review.planning, review.delivery or a producing action's self-check, or change.complete for an owner question its blocker raised), which runs again, records each rejected or overtaken line's resolution and takes its ordinary route; it is a re-route whose target is named by the lines' source, since the raising action varies. Rework needs the plan it corrects to have passed review with `execution-approved: yes`; the delivery then returns to review.delivery in context. The effectively-new question is asked by the proposing action's stop, which the correction route's coverage and reason prepare (for-owner Q2). This action carries no review step of its own: its output is dispositions, not protected content. Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G25–G31; departures D4 (the `resume` route and the `none` reach), D6 and D7 in `drafts/review.mapping.md`.
**Session context.** Resume: findings and blockers are disposed in the planner session, in planning context, whichever session raised them. When no planner session is open, a fresh one reads the records.
~~~~~~

## OP-P181 · `change-ledger`: "Review disposition entry.": `of` names a follow-up's id
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change-ledger · `
- kind: replace
- source: AD114; routing H-R18 (the copy of the item that is spliced, in `drafts/complete.md`)
~~~~~~old
Review disposition entry. Written by `review.dispose`, one entry per run, committed by the one route it takes: its `of` names the review entries and line numbers, and any blocker, it disposes; one section per line records the disposition (accepted, narrowed or rejected) with the reason, the class (fidelity or substance), the layer reached (objective, research, sequence, meaning, plan, delivery), the action addressed, the affected surfaces and the authority the correction rests on, apart from the reviewer's advice, which stays on the review entry; the entry's `reach` is the earliest layer any accepted line reaches, or `none` when every line was rejected or overtaken; the entry records the round number within the current count, the coverage set for the correction (bounded, or effectively new as proposed, which takes effect on the owner's yes at the proposing action), whether a live execution was stopped and at which commit, the one route taken and the other open lines still waiting. The review entry it disposes is never edited.
~~~~~~
~~~~~~new
Review disposition entry. Written by `review.dispose`, one entry per run, committed by the one route it takes: its `of` names the review entries and line numbers, any blocker, and the id of any follow-up, it disposes; one section per line records the disposition (accepted, narrowed or rejected) with the reason, the class (fidelity or substance), the layer reached (objective, research, sequence, meaning, plan, delivery), the action addressed, the affected surfaces and the authority the correction rests on, apart from the reviewer's advice, which stays on the review entry; the entry's `reach` is the earliest layer any accepted line reaches, or `none` when every line was rejected or overtaken; the entry records the round number within the current count, the coverage set for the correction (bounded, or effectively new as proposed, which takes effect on the owner's yes at the proposing action), whether a live execution was stopped and at which commit, the one route taken and the other open lines still waiting. The review entry it disposes is never edited.
~~~~~~

# Adopted commands, rules and `change.write`: the held additions of the review, execute and complete mappings, and the mechanics items on the same passages

## OP-P200 · `openspec-archive-rehearsal`: Definition: where `change.complete` calls it; Definition: the whitespace policy on every run; Definition: the calls at `change.complete`, and line endings, at the end
- target: `openspec-kit2/framework.md`
- within: `## openspec-archive-rehearsal · `
- kind: replace
- source: AD66; complete H-K2; AD27; review H-K4 (the words go before the sentence they widen, whose opening "At completion it also runs the bounded whitespace policy:" becomes "At completion, under the same policy:", agent wording); AD261; mechanics H-M83
~~~~~~old
Run by `plan-readiness`, by `review.delivery`, and by `change.complete`'s `archived` route command before the real archive. Rehearses the pinned archive in a temporary copy: records the OpenSpec version, compares each `MODIFIED` requirement's complete accepted scenario set with the delta (never titles or a passing validator alone), requires explicit replacement operations for an intended scenario-set replacement, validates the specs strictly, checks the prospective tree and merge against the target, and fails closed when validator and archive guards disagree. A rehearsal that cannot be set up fails readiness; merge conflicts it finds are reported and do not block. It adds evidence and never replaces the direct comparison; the judgment Show cannot establish (notes, migration meaning, authority, recovery) stays with the review. At completion it also runs the bounded whitespace policy: preserved captured evidence proven byte-identical is non-blocking, the synchronized-spec end-of-file correction is rehearsed first, and the final prepared commit is checked against the target with the accepted checkpoint as baseline. Never ignore whitespace globally. Labelled findings are not review findings and never go to the owner.
~~~~~~
~~~~~~new
Run by `plan-readiness`, by `review.delivery`, and from `change.complete`'s `ready-to-archive` before the archive and `archive-change` after it. Rehearses the pinned archive in a temporary copy: records the OpenSpec version, compares each `MODIFIED` requirement's complete accepted scenario set with the delta (never titles or a passing validator alone), requires explicit replacement operations for an intended scenario-set replacement, validates the specs strictly, checks the prospective tree and merge against the target, and fails closed when validator and archive guards disagree. A rehearsal that cannot be set up fails readiness; merge conflicts it finds are reported and do not block. It adds evidence and never replaces the direct comparison; the judgment Show cannot establish (notes, migration meaning, authority, recovery) stays with the review. Every run, at readiness before the plan commit, at the delivery review and at completion, applies the full-tree whitespace policy to the prospective tree against the qualified default ref, not only the completion run. A finding on captured evidence proven byte-identical to its reviewed source is recorded as non-blocking with its raw diagnostics and byte proof, never as a clean result or a waiver; a finding without that proof, or without a helper label, blocks: a plan defect at readiness, a finding at the delivery review. The completion-owned formatting corrections stay completion's. At completion, under the same policy: preserved captured evidence proven byte-identical is non-blocking, the synchronized-spec end-of-file correction is rehearsed first, and the final prepared commit is checked against the target with the accepted checkpoint as baseline. Never ignore whitespace globally. Labelled findings are not review findings and never go to the owner. At change.complete the helper is called from `ready-to-archive` before the archive and from `archive-change` after it, not run by the route's command. Before the archive it can also run the pre-integration gate, running `integration-check` on the merged tree on top of the real default commit with no commit created; it compares each accepted spec the change touches in the prospective merge with the result of archiving the same delta onto the default's own specs, a difference or a comparison it cannot compute being a failure; and it records digests of the synchronized specs. After the archive it compares the real specs with a saved passing result, reporting a divergence with the paths and the expected and actual digests, and can regenerate the specs from a named pre-archive source into a directory outside the repository for restoration. It blocks on a file with mixed line endings, and reads CR LF as LF.
~~~~~~

## OP-P201 · `plan-readiness`: the knock-on pointer
- target: `openspec-kit2/framework.md`
- within: `## plan-readiness · `
- kind: replace
- source: AD66; complete H-K2
~~~~~~old
Run by `change.write`'s route command before the plan's commit and by `review.planning`'s command, whose `read-plan` reads the result; `review.delivery` and `change.complete`'s archive route re-run the archive rehearsal rather than the whole readiness check; an upstream pass waives neither. Complete-plan readiness check: from OpenSpec's status result, confirm every required artifact exists, the proposal and design are unchanged since the approval commit, every task names its proof, every numbered done item in the intent is named by a task's proof or marked for the owner's observation, the task ledger matches the plan, and every planned delta passes archive applicability (`openspec-archive-rehearsal`), comparing the plan's stated specification result with the actual accepted requirements, their complete scenarios and the proposed operations, including planned removals of duplicate scenarios, so a later phase is never the first to find a discrepancy already visible in the planning sources. Unresolved repeated scenario names are a failure even when strict validation passes, unless the current OpenSpec runtime demonstrably requires temporary pre-archive multiplicity and the plan contains one exact completion-owned post-synchronization normalization task with direct final-inventory proof. Content is `review.planning`'s business, not this helper's.
~~~~~~
~~~~~~new
Run by `change.write`'s route command before the plan's commit and by `review.planning`'s command, whose `read-plan` reads the result; `review.delivery` and `change.complete`'s `ready-to-archive` re-run the archive rehearsal rather than the whole readiness check; an upstream pass waives neither. Complete-plan readiness check: from OpenSpec's status result, confirm every required artifact exists, the proposal and design are unchanged since the approval commit, every task names its proof, every numbered done item in the intent is named by a task's proof or marked for the owner's observation, the task ledger matches the plan, and every planned delta passes archive applicability (`openspec-archive-rehearsal`), comparing the plan's stated specification result with the actual accepted requirements, their complete scenarios and the proposed operations, including planned removals of duplicate scenarios, so a later phase is never the first to find a discrepancy already visible in the planning sources. Unresolved repeated scenario names are a failure even when strict validation passes, unless the current OpenSpec runtime demonstrably requires temporary pre-archive multiplicity and the plan contains one exact completion-owned post-synchronization normalization task with direct final-inventory proof. Content is `review.planning`'s business, not this helper's.
~~~~~~

## OP-P202 · `openspec-apply-instructions`: Definition: store discovery
- target: `openspec-kit2/framework.md`
- within: `## openspec-apply-instructions · `
- kind: replace
- source: AD28; review H-K5
~~~~~~old
Run by the action commands of `change.execute`, `review.delivery` and `change.complete`, which paste the result with the action; a step may call it again after ticking a task. Observes `plan.progress`: runs `openspec instructions apply --change <name> --json` for the selected change and returns the task totals, the next task's location in the tasks entry and the CLI's state (blocked, ready, all done) with its completion criteria, unchanged. To build: the kit's apply skill called the CLI directly and no kit helper wraps it; the CLI's own behaviour is OpenSpec's.
~~~~~~
~~~~~~new
Run by the action commands of `change.execute`, `review.delivery` and `change.complete`, which paste the result with the action; a step may call it again after ticking a task. Observes `plan.progress`: runs `openspec instructions apply --change <name> --json` for the selected change and returns the task totals, the next task's location in the tasks entry and the CLI's state (blocked, ready, all done) with its completion criteria, unchanged. When the owner names a store or the environment reliably detects one, verify first that the installed CLI supports store discovery and `--store` propagation; with a capable CLI, discover the store id and pass it to status, instructions and every applicable follow-up call. When a store is required and the CLI lacks the capability, fail closed and report it; never fall back to the nearest local root. When no store applies, record the local-root result and the exact capability limitation, and claim no store-handling proof. To build: the kit's apply skill called the CLI directly and no kit helper wraps it; the CLI's own behaviour is OpenSpec's.
~~~~~~

## OP-P203 · `openspec-preflight`: Definition: the store id reaches Status; Definition: the runtime store, at the end
- target: `openspec-kit2/framework.md`
- within: `## openspec-preflight · `
- kind: replace
- source: AD28; review H-K5 (the half that reaches this command; agent wording); AD260; mechanics H-M82
~~~~~~old
Run by the action command of every action that writes OpenSpec artifacts or records, before the write. Compatibility preflight against the pinned OpenSpec contract: the kit pins one OpenSpec version and contract (supported tools, the commands the kit uses, the structured fields it reads, the skill roots). Resolves the exact runtime and consumes `doctor --json`; uses Status for the selected root and action context and `context --json` only when Status leaves the relationship ambiguous, stopping rather than inventing a root selector. Admits only that one mutation boundary; it is not reused as proof later in the run. Its three results (runtime version and compatibility, Doctor health, schema identity) are the command's own, never agent-facing: an action reads none of them. Runtime identity, health and schema agreement establish neither plan quality nor readiness. The selected change's identity agreement is checked by `admission`.
~~~~~~
~~~~~~new
Run by the action command of every action that writes OpenSpec artifacts or records, before the write. Compatibility preflight against the pinned OpenSpec contract: the kit pins one OpenSpec version and contract (supported tools, the commands the kit uses, the structured fields it reads, the skill roots). Resolves the exact runtime and consumes `doctor --json`; uses Status for the selected root and action context and `context --json` only when Status leaves the relationship ambiguous, stopping rather than inventing a root selector. When a store applies, it passes the discovered store id to Status, as `openspec-apply-instructions` states. Admits only that one mutation boundary; it is not reused as proof later in the run. Its three results (runtime version and compatibility, Doctor health, schema identity) are the command's own, never agent-facing: an action reads none of them. Runtime identity, health and schema agreement establish neither plan quality nor readiness. The selected change's identity agreement is checked by `admission`. The exact runtime lives in a private store prepared by `osgk runtime prepare`; on Windows the store is under the user's local data folder; every OpenSpec call that a kit command makes runs through it, and an `openspec` typed by hand in a shell is not redirected.
~~~~~~

## OP-P204 · `model-roles`: Definition: the `live-check` role
- target: `openspec-kit2/framework.md`
- within: `## model-roles · `
- kind: replace
- source: AD48; execute H-K12
~~~~~~old
Run read-only by `osgk session start` (command `session`), which `session-launch` and `reviewer-dispatch` call, and by the presiding agent to compose a launch statement. Resolves the model and reasoning pair for a profile from the kit's role configuration and the project overlay: a role names its default, first-line and extraordinary tiers; the keys `stage-1-plan-review` and `stage-1-change-review` serve the `reviewer` profile. Roles choose only model and reasoning, never whether a review is isolated. An owner-named pair overrides the role and counts as approval (`user-selected`). A tier above default is a situational recommendation with reasons and needs the owner's recorded approval under every setting; no automatic criterion selects a tier. No usable profile (missing, malformed, cyclic, uncovered) refuses before any launch and asks the owner for one pair, recommending one with a short reason and listing the options; an in-context review asks no reviewer question, and nothing is inferred from the producer, provider defaults or earlier reviews. The producer's current harness, model and reasoning are resolved only after isolation is selected and only as a diagnostic record; an earlier configuration transition in the thread stays diagnostic and never replaces an unambiguous current value or selects the reviewer. The pair is validated against the live inventory by exact id and thinking option; an unavailable pair stops and is never substituted.
~~~~~~
~~~~~~new
Run read-only by `osgk session start` (command `session`), which `session-launch` and `reviewer-dispatch` call, and by the presiding agent to compose a launch statement. Resolves the model and reasoning pair for a profile from the kit's role configuration and the project overlay: a role names its default, first-line and extraordinary tiers; the keys `stage-1-plan-review` and `stage-1-change-review` serve the `reviewer` profile. The `live-check` role serves a live behaviour check's agent (`evidence.live-behaviour-check`), its pair resolved like any role's from the kit's role configuration (`.openspec-kit/config/model-roles.yaml`, `live-check`) and the project overlay unless the plan or the owner names a pair. Roles choose only model and reasoning, never whether a review is isolated. An owner-named pair overrides the role and counts as approval (`user-selected`). A tier above default is a situational recommendation with reasons and needs the owner's recorded approval under every setting; no automatic criterion selects a tier. No usable profile (missing, malformed, cyclic, uncovered) refuses before any launch and asks the owner for one pair, recommending one with a short reason and listing the options; an in-context review asks no reviewer question, and nothing is inferred from the producer, provider defaults or earlier reviews. The producer's current harness, model and reasoning are resolved only after isolation is selected and only as a diagnostic record; an earlier configuration transition in the thread stays diagnostic and never replaces an unambiguous current value or selects the reviewer. The pair is validated against the live inventory by exact id and thinking option; an unavailable pair stops and is never substituted.
~~~~~~

## OP-P205 · `integrate`: Definition: local integration and the pre-integration check, at the end
- target: `openspec-kit2/framework.md`
- within: `## integrate · `
- kind: replace
- source: AD67; complete H-K3
~~~~~~old
Run by `change.complete`'s `archived` route command after the acceptance stop. Integrates the accepted completion tip into the qualified default with a verified no-fast-forward merge whose parents are the target then the completion commit, preserving every relied-upon checkpoint; recovery checkpoints the result needs must be contained first. Resolves one publishing destination from Git configuration; requires a direct-eligible repository policy, re-read immediately before integration (`github-repository-policy`); any other result stops with no pull-request fallback, bypass or settings change. A remote-aware view keeps three roles apart: the qualified published default or prerequisite ref is the comparison base, the local change branch is the governed lineage, the same-named remote topic branch is the publication destination; tracking configuration, push remotes and an older topic checkpoint never change the first. A bounded diff is reported as unavailable only when the relationship is insufficient or unknown and cannot be corrected safely. Fetches and compares the target before merging, verifies parents and tree scope, pushes once without force and reads the result back. Verified refs establish the result. Takes the paths from the read-only `integrate-paths` report and runs `branch-cleanup` once after verified publication. Updates from the default merge, never rebase: an active branch that must take a default update merges default history and never rebases or rewrites relied-upon checkpoints; drift that touches meaning or evidence returns to its owning action. Authority is the calling action's. Publication cadences are the install-time policy.
~~~~~~
~~~~~~new
Run by `change.complete`'s `archived` route command after the acceptance stop. Integrates the accepted completion tip into the qualified default with a verified no-fast-forward merge whose parents are the target then the completion commit, preserving every relied-upon checkpoint; recovery checkpoints the result needs must be contained first. Resolves one publishing destination from Git configuration; requires a direct-eligible repository policy, re-read immediately before integration (`github-repository-policy`); any other result stops with no pull-request fallback, bypass or settings change. A remote-aware view keeps three roles apart: the qualified published default or prerequisite ref is the comparison base, the local change branch is the governed lineage, the same-named remote topic branch is the publication destination; tracking configuration, push remotes and an older topic checkpoint never change the first. A bounded diff is reported as unavailable only when the relationship is insufficient or unknown and cannot be corrected safely. Fetches and compares the target before merging, verifies parents and tree scope, pushes once without force and reads the result back. Verified refs establish the result. Takes the paths from the read-only `integrate-paths` report and runs `branch-cleanup` once after verified publication. Updates from the default merge, never rebase: an active branch that must take a default update merges default history and never rebases or rewrites relied-upon checkpoints; drift that touches meaning or evidence returns to its owning action. Authority is the calling action's. Publication cadences are the install-time policy. Under a policy that permits no remote effect, or with no compatible remote, the command integrates locally: it creates and verifies the same merge on the local default, publishes nothing, claims no remote verification and runs `branch-cleanup` in its local-only mode with the default branch and the merge it was given. It integrates only a completion commit whose completion entry records a passing pre-integration check on the tree it is about to produce, the change's ledger excluded, or the owner's recorded waiver for that tree, and stops when the default has moved past the tree that was checked, or when the tree it is about to produce differs from the checked tree outside that ledger, so that the action runs again. Every integration path is an exact repository-relative string, compared as a string and never passed to Git as a pathspec. A caller-declared branch-family prefix is passed only to the cleanup after publication and changes no integration check.
~~~~~~

## OP-P206 · `project-context`: Definition: the publication policy, at the end
- target: `openspec-kit2/framework.md`
- within: `## project-context · `
- kind: replace
- source: AD266; mechanics H-M88
~~~~~~old
Run by the action commands of idea.intent, idea.propose-sequence and change.propose. Observes `project.inventory` and `project.context` (OpenSpec's list of changes and specs, and the project's configuration) and renders them with the action.
~~~~~~
~~~~~~new
Run by the action commands of idea.intent, idea.propose-sequence and change.propose. Observes `project.inventory` and `project.context` (OpenSpec's list of changes and specs, and the project's configuration) and renders them with the action. It reads the repository's publication policy with the project configuration.
~~~~~~

## OP-P207 · the opening text: what the runtime checks
- target: `openspec-kit2/framework.md`
- kind: insert-after
- sep: space
- source: AD258; mechanics H-M80. It joins the sentence on commands in the opening text (OP-E103), because the parser keeps no text between `# Commands` and its first item
~~~~~~old
Commands: every `osgk` command that refuses returns its code and one recovery class, `retry-safe`, `re-establish`, `new-session`, `owner-action` or `stop`, with its fix text.
~~~~~~
~~~~~~new
The runtime refuses an action whose sources fail to load or validate, renders only declared fields, and records each invocation; each refusal has a code and a recovery class.
~~~~~~

## OP-P208 · `integration-check`: Definition: it builds the tree integration will produce, at the end
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## integration-check · `
- kind: replace
- source: AD264; mechanics H-M86
~~~~~~old
Called from `change.complete`'s steps and by no other action: `change.execute` and `review.delivery` never run it, and `review.delivery` checks no record of a run. Runs the project's declared pre-integration check, when the project declares one, in a clean checkout of one given tree, and returns one result record: the status (`pass`, `fail`, `invalid-declaration`, `none-declared` or `reused`), the checked tree id, the commit and digest of the declaration used, the command, the exit code, the duration and a sanitized tail of the output. The status is `pass` only on exit 0 within the timeout; a non-zero exit, a timeout, a start failure or a dirty checkout is `fail`. At `change.complete` it is called twice: before the archive, through the practice archive's gate (`openspec-archive-rehearsal`, from `ready-to-archive`), on the default merged with the change; and after the archive, from `links-and-integration-check`, on the tree integration will produce (the completion tree when the default is its ancestor, otherwise the conflict-free merge of the two) as it stands before the completion entry is written, built without creating a commit that any ref names. That last check covers everything that will be integrated except the change's ledger: the completion entry is written after it, so the integrated tree differs from the checked tree in that ledger and in nothing else. Each time it takes the default's declaration and, when the change holds a different or a new one, the change's as well, and every run must end `pass` or `reused`. The second call is given the practice archive's saved result, which holds the tree that the first call checked. The helper returns `reused`, and runs nothing, only when all four of these hold: the practice run passed, and its saved tree listing rebuilds its tree id; the default branch's commit is unchanged; the declaration digests are the same; and the integrated tree differs from the practice tree only in the change's ledger. Otherwise it runs the check on the integrated tree and states the first condition that failed. When the saved result is unavailable, it runs the check. A project turns the reuse off in its declaration (`reuse-practice-pass: false`) when its check reads the change's records, `HEAD`, the history, refs, the time or the environment. A `reused` result is never a pass on the integrated tree. Only a pass is reused: a waiver before the archive never carries over. A project-specific command runs only through the declaration.
~~~~~~
~~~~~~new
Called from `change.complete`'s steps and by no other action: `change.execute` and `review.delivery` never run it, and `review.delivery` checks no record of a run. Runs the project's declared pre-integration check, when the project declares one, in a clean checkout of one given tree, and returns one result record: the status (`pass`, `fail`, `invalid-declaration`, `none-declared` or `reused`), the checked tree id, the commit and digest of the declaration used, the command, the exit code, the duration and a sanitized tail of the output. The status is `pass` only on exit 0 within the timeout; a non-zero exit, a timeout, a start failure or a dirty checkout is `fail`. At `change.complete` it is called twice: before the archive, through the practice archive's gate (`openspec-archive-rehearsal`, from `ready-to-archive`), on the default merged with the change; and after the archive, from `links-and-integration-check`, on the tree integration will produce (the completion tree when the default is its ancestor, otherwise the conflict-free merge of the two) as it stands before the completion entry is written, built without creating a commit that any ref names. That last check covers everything that will be integrated except the change's ledger: the completion entry is written after it, so the integrated tree differs from the checked tree in that ledger and in nothing else. Each time it takes the default's declaration and, when the change holds a different or a new one, the change's as well, and every run must end `pass` or `reused`. The second call is given the practice archive's saved result, which holds the tree that the first call checked. The helper returns `reused`, and runs nothing, only when all four of these hold: the practice run passed, and its saved tree listing rebuilds its tree id; the default branch's commit is unchanged; the declaration digests are the same; and the integrated tree differs from the practice tree only in the change's ledger. Otherwise it runs the check on the integrated tree and states the first condition that failed. When the saved result is unavailable, it runs the check. A project turns the reuse off in its declaration (`reuse-practice-pass: false`) when its check reads the change's records, `HEAD`, the history, refs, the time or the environment. A `reused` result is never a pass on the integrated tree. Only a pass is reused: a waiver before the archive never carries over. A project-specific command runs only through the declaration. Before the completion entry is written, it builds the tree that integration will produce, the default branch merged with the completion when the default is not the completion's ancestor, and checks that tree; the agent does not build it by hand.
~~~~~~

## OP-P209 · `execution-stop`: Definition: only the stopped units' own edits are discarded; how it knows the execution is live
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## execution-stop · `
- kind: replace
- source: AD52; execute H-K13 (placed after the sentence that holds the anchor); AD265; mechanics H-M87
~~~~~~old
**On a correction that reaches the plan or earlier.** Named by `review.dispose`'s routes revise objective, more research, revise sequence, revise meaning and correct plan. When the change is being executed as the route is taken, the transition stops the live execution before the target action's command runs: it ends the executor's worker sessions and leaves the delivered work and its evidence entries as they stand; a ticked task is never undone here, since the revised plan adds the tasks that unwind delivered work. It has no effect when nothing is executing. The commit is the ordinary transition commit; this command adds only the stop.
~~~~~~
~~~~~~new
**On a correction that reaches the plan or earlier.** Named by `review.dispose`'s routes revise objective, more research, revise sequence, revise meaning and correct plan. When the change is being executed as the route is taken, the transition stops the live execution before the target action's command runs: it ends the executor's worker sessions and leaves the delivered work and its evidence entries as they stand; a ticked task is never undone here, since the revised plan adds the tasks that unwind delivered work. It discards only the stopped units' own uncommitted edits, which are gone with their sessions; the delivered work, the ticks and the evidence entries, the stopped units' drafted entries included, stay as they stand, and the ordinary transition commit records them, each stopped unit's entry with the outcome it had and, where the revision changed or removed its task, a Result saying the plan revision superseded it; the disposition line names the stopped units. It reads whether the execution is live from the change's worker sessions, through `session` `find`. It has no effect when nothing is executing. The commit is the ordinary transition commit; this command adds only the stop.
~~~~~~

## OP-P210 · `execution-stop`: Effects
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## execution-stop · `
- kind: replace
- source: AD52; execute H-K13
~~~~~~old
Ends the worker sessions of a live execution of the change and records on the review disposition entry that execution was stopped and at which commit; no repository write beyond that line; nothing when no execution is live.
~~~~~~
~~~~~~new
Ends the worker sessions of a live execution of the change; discards the stopped units' own uncommitted edits and nothing else, keeps the delivered work, the ticks and the evidence entries as they stand for the transition commit, and records on the review disposition entry that execution was stopped, at which commit and which units were stopped; nothing when no execution is live.
~~~~~~

## OP-P211 · `work.delegation`: Statement: the paragraph "One task, one worker."
- target: `openspec-kit2/framework.md`
- within: `## work.delegation · `
- kind: replace
- source: AD31; review H-K8
~~~~~~old
To protect the presiding context and conserve tokens, delegate bounded, independent work to a fresh worker when it would consume significant context. Keep work that later steps depend on, or that is small.
~~~~~~
~~~~~~new
To protect the presiding context and conserve tokens, delegate bounded, independent work to a fresh worker when it would consume significant context. Keep work that later steps depend on, or that is small.

**One task, one worker.** A task is sized for one worker session: one worker can carry it out and prove it alone from repository-local sources, with its inputs, dependencies and proof stated on the task. Tasks that can run independently are marked so, and dependent ones are in order. Small related tasks may be grouped.
~~~~~~

## OP-P212 · `work.delegation` › Applies: `linked`
- target: `openspec-kit2/framework.md`
- within: `## work.delegation ·`
- kind: replace
- source: AD31; review H-K8
~~~~~~old
**Applies:**

**Statement:**
~~~~~~
~~~~~~new
**Applies:**
linked

**Statement:**
~~~~~~

## OP-P213 · `recovery.bounded`: Statement: the paragraph "When a session stops or is lost.", after "How to escalate"
- target: `openspec-kit2/framework.md`
- within: `## recovery.bounded · `
- kind: replace
- source: AD42; execute H-R4
~~~~~~old
**How to escalate.** The escalation route is the action's own (`blocked` to `review.dispose`; a worker returns the blocker to its caller with its result). When escalating, report what failed, each correction tried and its result, the best current explanation, the options and a recommendation. A command that fails again without new evidence is not re-run; the blocker is reported.
~~~~~~
~~~~~~new
**How to escalate.** The escalation route is the action's own (`blocked` to `review.dispose`; a worker returns the blocker to its caller with its result). When escalating, report what failed, each correction tried and its result, the best current explanation, the options and a recommendation. A command that fails again without new evidence is not re-run; the blocker is reported.

**When a session stops or is lost.** This applies to every session that an action or a step starts: delegated workers, isolated reviewers and sessions that a route starts. 1. General rule: whenever a worker session stops, the dispatching session inspects that session's record to see what it actually did, before acting on the result. Its worktree is also checked. This covers execution, review and any other delegated work. It includes a normal return, because a worker's reply can misstate what it did. 2. A worker that stops without returning is treated as a blocked return. If its record can't be read, the evidence says so. 3. Next step after inspecting: (a) if the cause is temporary, such as a rate-limit reset, give the task to a fresh worker once, and take the blocked route only if that also fails. A session that is lost midway and does not report back is examined in the same way, so that no work is lost.
~~~~~~

## OP-P214 · `recovery.bounded`: Kit source: where the paragraph comes from
- target: `openspec-kit2/framework.md`
- within: `## recovery.bounded · `
- kind: replace
- source: AD42; execute H-R4
~~~~~~old
`conversion/planning/distillation.md` G50 (R867); the first paragraph and the costly-runs lead sentence are the owner's wording, kept; the envelope paragraph is applied at `change.write` (a held workflow). `conversion/frame/distillation.md` G25 (R112, R375b, R411, R412, R414–R416, R417a, R419, R421–R423, R425–R428, R430–R432, R434, R435a, R436, R438, R1451b, R1673, R1685, R2125, R2235); "Execute to Plan Review, Plan Review to the owner" cut (the route is `review.dispose`'s, M14); pass 5b moved the scope clause into the first sentence (AU7) and wrote the range without the split parent R417 (AU16). Merged 2026-10-26 (rules merge). `conversion/change/distillation.md` G24 (R46c, R167b, R250–R254, R389b): the setup-failures paragraph added 2026-10-27 (change pass 4b); R251 and R254 are stated by `evidence.experiments` "One state per generation". The round-limit sentence rewritten 2026-10-27 (remediation R1+R5, owner decision B; agent wording, draft): it read "Review rounds have their own limit (3), set on the review actions."
~~~~~~
~~~~~~new
`conversion/planning/distillation.md` G50 (R867); the first paragraph and the costly-runs lead sentence are the owner's wording, kept; the envelope paragraph is applied at `change.write` (a held workflow). `conversion/frame/distillation.md` G25 (R112, R375b, R411, R412, R414–R416, R417a, R419, R421–R423, R425–R428, R430–R432, R434, R435a, R436, R438, R1451b, R1673, R1685, R2125, R2235); "Execute to Plan Review, Plan Review to the owner" cut (the route is `review.dispose`'s, M14); pass 5b moved the scope clause into the first sentence (AU7) and wrote the range without the split parent R417 (AU16). Merged 2026-10-26 (rules merge). `conversion/change/distillation.md` G24 (R46c, R167b, R250–R254, R389b): the setup-failures paragraph added 2026-10-27 (change pass 4b); R251 and R254 are stated by `evidence.experiments` "One state per generation". The round-limit sentence rewritten 2026-10-27 (remediation R1+R5, owner decision B; agent wording, draft): it read "Review rounds have their own limit (3), set on the review actions." "When a session stops or is lost" is the owner's record of 2026-11-09 (for-owner Q3, approved as written), with its numbering kept; its first and last sentences are agent wording of the owner's words of 2026-11-09 (Change Review round 1, OA1: "Any session that is lost mid way and doesn't report back should be examined so we don't lose work"; count 2 round 1, OF1: "It's a genrnal [sic] rule applies to isolated reviewers as well. It's part of recovery.").
~~~~~~

## OP-P215 · `change.write`: Purpose: the decomposition is the writer's
- target: `openspec-kit2/framework.md`
- within: `## change.write · Write the plan`
- kind: replace
- source: AD29; review H-K6
~~~~~~old
Write the faithful representation of the approved meaning, so that a cheap executor can decompose and implement it step by step: from the frozen proposal and design, write the specs, the tasks with each task's proof, and the documents the plan drafts in full, so the executor is not tasked with writing. Make no new decision about the meaning. When the change already exists (a correction routed back by review.dispose, before or after execution began), revise the plan in place from the current records rather than starting again; one action writes the first plan and every later revision. Hand the plan to the independent review; this action decides neither that the plan is stable nor that it is executed.
~~~~~~
~~~~~~new
Write the faithful representation of the approved meaning, so that a cheap executor can implement it task by task, the decomposition being the writer's: from the frozen proposal and design, write the specs, the tasks with each task's proof, and the documents the plan drafts in full, so the executor is not tasked with writing. Make no new decision about the meaning. When the change already exists (a correction routed back by review.dispose, before or after execution began), revise the plan in place from the current records rather than starting again; one action writes the first plan and every later revision. Hand the plan to the independent review; this action decides neither that the plan is stable nor that it is executed.
~~~~~~

## OP-P216 · `change.write` › `write-plan`: the task standard, and the plan's marks; Ref: rules `work.delegation`, `evidence.live-behaviour-check`
- target: `openspec-kit2/framework.md`
- within: `## change.write · Write the plan`
- kind: replace
- source: AD29; review H-K6; AD268; the owner's execution decisions of 2026-11-15 (the clause on the level and isolation marks; agent wording); AD31; review H-K8; AD49; execute H-K9
~~~~~~old
3. act `write-plan` · Write the specs and the tasks so that the written plan says exactly what the approved meaning says, no more and no less, and produce one coherent plan; the proposal and design are frozen and are not edited here, and what undermines them leaves through the meaning check. The specification impact is the design's, approved with the meaning: when the design states that every accepted behaviour contract is preserved, write no delta; when it names the capabilities whose behaviour changes, write the schema-reported delta per capability, reconcile each delta against its accepted owner and each material behaviour change against every relevant accepted owner, and record an applicable delta or an unchanged-compatible conclusion for each affected owner; a marker alone is not proof, and the writer does not reclassify. Structure the delivery tasks from the confirmed meaning and local sources so a fresh executor can follow them from repository-local sources: each task names its proof (the planned check or observation and its expected result), each numbered done item of the intent is named by a task's proof or marked for the owner's observation, and when the change touches an agent-facing surface (a prompt, instruction, skill, standard, template or runtime message an agent reads to decide or act, including agents running the kit and systems the project builds), list each affected behaviour as a change claim or a preserve claim with its proof: a live check, a faithful mechanical proof or the owner's recorded waiver, with the runs of live checks inside the design's effect envelope; meaning-neutral rewording may record "no behaviour change expected". Do the repository discovery the plan needs now, while writing it: leave no generic "explore the codebase" or "make a plan" task for execution, and keep any follow-up investigation task specific to one unresolved question. State the specification result the deltas will leave, compared with the accepted requirements and their complete scenarios, including any planned removal of duplicate scenarios; the plan is not asked to predict results that depend on implementation or runtime state. A missing artifact, a task without a proof or a done item no proof names is never counted as assessed: the plan is incomplete until it is written. When the plan proposes material proof machinery, write the gate's account with the task's proof or in the tasks: the decision-bearing claim and the selected method, the cheaper faithful alternatives considered, the proof-owned surfaces introduced, the prior evidence and assumptions actually invalidated, and the condition to stop or reframe the method. Correct wording and organization only while the approved meaning stays unchanged.
   On re-entry, apply only the open items addressed here, carrying each accepted line's realization into the specs and tasks at equal or greater fidelity, adapting only current OpenSpec mechanics, the confirmed meaning, host results and the explicit divergences the disposition records, never silently redesigning accepted realization; reconcile every affected requirement, scenario, task, documentation, evidence, acceptance, dependency and risk surface so the whole plan stays coherent, and note everything now inconsistent, missing or contradictory; a plan that is already coherent is confirmed, not rewritten. Revise the specs in place. Remove an existing delta only under a meaning correction routed here in which the design, approved again with the meaning, newly states that the plan preserves the behaviour; the design's statement then carries the new classification and the correction's review line the prior one. Never remove a delta on your own reading. Revise or remove the unticked tasks the revision makes wrong; a ticked task is never edited or removed, and undoing its delivered work is a new task with its own proof: identify the proofs the revision invalidates and add the tasks that re-prove them, and when the design changed after delivery began, compare the current repository state with the new design, determine what delivered work must be unwound, and add the tasks that unwind it, each with its proof. An incomplete plan, a readiness failure or a defect the archive rehearsal finds is corrected here before the route is taken, first run or re-entry alike.
   - Ref: rules `planning.protected-meaning`, `planning.minimum-sufficiency`, `planning.outcome-fidelity`, `verification.by-risk`, `verification.proportionate-tests`, `verification.observable-completion`, `evidence.least-elaborate-method`, `evidence.experiments`, `evidence.reuse-truthfully`, `recovery.bounded`; facts `project.context`, `plan.progress`; steps `read-approved-meaning`, `plan-documentation`
   - Produces: `change` › specs; `change` › tasks
   - Mutates: the change folder's specs and tasks
~~~~~~
~~~~~~new
3. act `write-plan` · Write the specs and the tasks so that the written plan says exactly what the approved meaning says, no more and no less, and produce one coherent plan; the proposal and design are frozen and are not edited here, and what undermines them leaves through the meaning check. The specification impact is the design's, approved with the meaning: when the design states that every accepted behaviour contract is preserved, write no delta; when it names the capabilities whose behaviour changes, write the schema-reported delta per capability, reconcile each delta against its accepted owner and each material behaviour change against every relevant accepted owner, and record an applicable delta or an unchanged-compatible conclusion for each affected owner; a marker alone is not proof, and the writer does not reclassify. Structure the delivery tasks from the confirmed meaning and local sources so a fresh executor can follow them from repository-local sources: each task is a bounded unit that one worker can carry out and prove alone from repository-local sources, sized for one worker session (`work.delegation`), with its inputs, dependencies and proof stated; tasks that can run independently are marked so and dependent ones are in order; small related tasks may be grouped; each task or group is marked with the executor level it needs, and for isolation when it must run in a fresh worker; where a task settles something the design leaves open (the split, the order, the proof), the choice follows the design and the research and changes no meaning; each task names its proof (the planned check or observation and its expected result), each numbered done item of the intent is named by a task's proof or marked for the owner's observation, and when the change touches an agent-facing surface (a prompt, instruction, skill, standard, template or runtime message an agent reads to decide or act, including agents running the kit and systems the project builds), list each affected behaviour as a change claim or a preserve claim with its proof: a live check, a faithful mechanical proof or the owner's recorded waiver, with the runs of live checks inside the design's effect envelope; meaning-neutral rewording may record "no behaviour change expected". Do the repository discovery the plan needs now, while writing it: leave no generic "explore the codebase" or "make a plan" task for execution, and keep any follow-up investigation task specific to one unresolved question. State the specification result the deltas will leave, compared with the accepted requirements and their complete scenarios, including any planned removal of duplicate scenarios; the plan is not asked to predict results that depend on implementation or runtime state. A missing artifact, a task without a proof or a done item no proof names is never counted as assessed: the plan is incomplete until it is written. When the plan proposes material proof machinery, write the gate's account with the task's proof or in the tasks: the decision-bearing claim and the selected method, the cheaper faithful alternatives considered, the proof-owned surfaces introduced, the prior evidence and assumptions actually invalidated, and the condition to stop or reframe the method. Correct wording and organization only while the approved meaning stays unchanged.
   On re-entry, apply only the open items addressed here, carrying each accepted line's realization into the specs and tasks at equal or greater fidelity, adapting only current OpenSpec mechanics, the confirmed meaning, host results and the explicit divergences the disposition records, never silently redesigning accepted realization; reconcile every affected requirement, scenario, task, documentation, evidence, acceptance, dependency and risk surface so the whole plan stays coherent, and note everything now inconsistent, missing or contradictory; a plan that is already coherent is confirmed, not rewritten. Revise the specs in place. Remove an existing delta only under a meaning correction routed here in which the design, approved again with the meaning, newly states that the plan preserves the behaviour; the design's statement then carries the new classification and the correction's review line the prior one. Never remove a delta on your own reading. Revise or remove the unticked tasks the revision makes wrong; a ticked task is never edited or removed, and undoing its delivered work is a new task with its own proof: identify the proofs the revision invalidates and add the tasks that re-prove them, and when the design changed after delivery began, compare the current repository state with the new design, determine what delivered work must be unwound, and add the tasks that unwind it, each with its proof. An incomplete plan, a readiness failure or a defect the archive rehearsal finds is corrected here before the route is taken, first run or re-entry alike.
   - Ref: rules `planning.protected-meaning`, `planning.minimum-sufficiency`, `planning.outcome-fidelity`, `verification.by-risk`, `verification.proportionate-tests`, `verification.observable-completion`, `evidence.least-elaborate-method`, `evidence.experiments`, `evidence.reuse-truthfully`, `recovery.bounded`, `work.delegation`, `evidence.live-behaviour-check`; facts `project.context`, `plan.progress`; steps `read-approved-meaning`, `plan-documentation`
   - Produces: `change` › specs; `change` › tasks
   - Mutates: the change folder's specs and tasks
~~~~~~

## OP-P217 · `change.write` › `review-plan-fidelity`: the task standard checked; Ref: rules `work.delegation`
- target: `openspec-kit2/framework.md`
- within: `## change.write · Write the plan`
- kind: replace
- source: AD30; review H-K7
~~~~~~old
4. review `review-plan-fidelity` · The specs and tasks carry the proposal and design faithfully and completely, no more and no less; the proposal, specs, tasks, drafted documents and expected evidence are coherent with each other (no contradiction, gap or duplication) after re-reading every affected part of the plan, not only the edited files; every done item in the intent has a proof on a task or is marked for the owner's observation; each task is observable, names its proof and can be followed by a fresh executor working from repository-local sources alone; the drafted documents are complete. A self-check: a local finding is corrected here and the line marked corrected; the independent review of the whole chain is review.planning's.
   - Of: `plan-documentation`, `write-plan`
   - Against: `change` › proposal; `change` › design; `change` › specs; `change` › tasks; `change` › drafts; `idea` › intent
   - Ref: rules `review.rigor`
   - Produces: `change-ledger` › review
~~~~~~
~~~~~~new
4. review `review-plan-fidelity` · The specs and tasks carry the proposal and design faithfully and completely, no more and no less; the proposal, specs, tasks, drafted documents and expected evidence are coherent with each other (no contradiction, gap or duplication) after re-reading every affected part of the plan, not only the edited files; every done item in the intent has a proof on a task or is marked for the owner's observation; each task is observable, names its proof and can be followed by a fresh executor working from repository-local sources alone and is a bounded unit one worker can carry out and prove alone, sized for one worker session, its inputs, dependencies and proof stated, independent tasks marked and dependent ones in order, a choice the design leaves open following the design and the research; the drafted documents are complete. A self-check: a local finding is corrected here and the line marked corrected; the independent review of the whole chain is review.planning's.
   - Of: `plan-documentation`, `write-plan`
   - Against: `change` › proposal; `change` › design; `change` › specs; `change` › tasks; `change` › drafts; `idea` › intent
   - Ref: rules `review.rigor`, `work.delegation`
   - Produces: `change-ledger` › review
~~~~~~

## OP-P218 · `change.write` › `meaning-still-holds`: Ref: rules `sessions.context`
- target: `openspec-kit2/framework.md`
- within: `## change.write · Write the plan`
- kind: replace
- source: AD271; the Ref to the pasted rule `sessions.context` on the step that decides a route to another action (sessions mapping, "Which Ref lines cite the pasted rules")
~~~~~~old
5. judge `meaning-still-holds` · Does the approved meaning still hold, given what planning found?
   Investigate only what the plan needs; a new investigation or a new consequential choice is not this action's. Checking the written plan against the proposal and design runs in both directions: writing a later artifact may show that an earlier one must change, and the build order is a reading order, not a limit on which artifacts a correction may reach. When writing the specs shows the design's specification-impact statement wrong (a preserved contract that the plan in fact changes, or a named capability whose deltas turn out empty or incomplete), the classification is a meaning the writer may not change: record it as an open line reaching the meaning. When what planning found undermines the design, or a consequence of a correction falls outside the lines accepted for it, do not redesign and do not stop for the owner here: write no plan element that depends on the failed meaning, record it as an open line in the review entry (the claim, the evidence, the smallest remedy and the affected surface, reaching the meaning or earlier), and answer no; the default findings route takes it to review.dispose. Otherwise answer yes.
   - Options: yes / no
   - Ref: rules `planning.protected-meaning`, `research.sources-and-depth`; steps `read-approved-meaning`, `write-plan`
   - Produces: `change-ledger` › review
~~~~~~
~~~~~~new
5. judge `meaning-still-holds` · Does the approved meaning still hold, given what planning found?
   Investigate only what the plan needs; a new investigation or a new consequential choice is not this action's. Checking the written plan against the proposal and design runs in both directions: writing a later artifact may show that an earlier one must change, and the build order is a reading order, not a limit on which artifacts a correction may reach. When writing the specs shows the design's specification-impact statement wrong (a preserved contract that the plan in fact changes, or a named capability whose deltas turn out empty or incomplete), the classification is a meaning the writer may not change: record it as an open line reaching the meaning. When what planning found undermines the design, or a consequence of a correction falls outside the lines accepted for it, do not redesign and do not stop for the owner here: write no plan element that depends on the failed meaning, record it as an open line in the review entry (the claim, the evidence, the smallest remedy and the affected surface, reaching the meaning or earlier), and answer no; the default findings route takes it to review.dispose. Otherwise answer yes.
   - Options: yes / no
   - Ref: rules `planning.protected-meaning`, `research.sources-and-depth`, `sessions.context`; steps `read-approved-meaning`, `write-plan`
   - Produces: `change-ledger` › review
~~~~~~

## OP-P219 · `change.write`: Notes: the paragraph "Session context."
- target: `openspec-kit2/framework.md`
- within: `## change.write · Write the plan`
- kind: replace
- source: AD177; sessions H-S30 (e)
~~~~~~old
Drafted in pass 4b (distiller, 2026-10-27, compressed-pass trial) from G1–G9. Remediation A (2026-10-27) added to `write-plan` the discovery-now, behaviour-claim, specification-result and absent-object sentences from the rows held in planning G29 and the frame (planning rows 49, 534, 933; frame rows 878, 1092, 2029, 2130; distillation Part E). Remediation C (2026-10-27) applied the owner's decisions after remediation A: re-entry runs the whole action (AU2), unticked tasks are the writer's (AU3), the specification impact is the design's and Context is plainly `same` (AU5; D2 and F1 retired).
~~~~~~
~~~~~~new
Drafted in pass 4b (distiller, 2026-10-27, compressed-pass trial) from G1–G9. Remediation A (2026-10-27) added to `write-plan` the discovery-now, behaviour-claim, specification-result and absent-object sentences from the rows held in planning G29 and the frame (planning rows 49, 534, 933; frame rows 878, 1092, 2029, 2130; distillation Part E). Remediation C (2026-10-27) applied the owner's decisions after remediation A: re-entry runs the whole action (AU2), unticked tasks are the writer's (AU3), the specification impact is the design's and Context is plainly `same` (AU5; D2 and F1 retired).
**Session context.** Resume: it writes down what was just approved in this session. When the plan or an agreed orchestration names another model for writing the plan, start a branch, so that the conversation behind the approved meaning carries over.
~~~~~~

## OP-P220 · `worker`: Model: the level the plan marks
- target: `openspec-kit2/framework.md`
- within: `## worker · `
- kind: replace
- source: AD118; routing H-A4b-2. AD268 (agent wording)
~~~~~~old
From the kit's worker role through `model-roles`: default `claude-bridge/claude-sonnet-5-5` thinking medium; first-line `claude-bridge/claude-opus-5-5` thinking low; extraordinary resolves to the planner role's same tier.
~~~~~~
~~~~~~new
From the kit's worker role through `model-roles`: default `claude-bridge/claude-sonnet-5-5` thinking medium; first-line `claude-bridge/claude-opus-5-5` thinking low; extraordinary resolves to the planner role's same tier. For `execute.worker`, the pair is the level the plan marks for the task group, resolved through `model-roles`.
~~~~~~

## OP-P221 · `worker`: Definition: `change.execute` has its own profile
- target: `openspec-kit2/framework.md`
- within: `## worker · `
- kind: replace
- source: AD118; routing H-A4b-2. AD162 (agent wording)
~~~~~~old
Runs in a fresh session on one delegated packet, such as a research question; returns results to the planner and never talks with the owner. `execute.worker` and `research.execute` render for it; `change.execute` and `change.complete`, which the kit's role covered, are the planner's or the owner's call in their own Profile fields. It is the cheap delegated worker for research and discovery: work handed to it keeps search output out of the planner's context, and it runs at the worker role's model.
~~~~~~
~~~~~~new
Runs in a fresh session on one delegated packet, such as a research question; returns results to the planner and never talks with the owner. `execute.worker` and `research.execute` render for it; `change.execute`, which the kit's role covered, has the `executor` profile, and `change.complete` the planner's. It is the cheap delegated worker for research and discovery: work handed to it keeps search output out of the planner's context, and it runs at the worker role's model.
~~~~~~

# What carries the reads and writes (mechanics H-M14 to H-M60), and the mechanics items on the session commands (H-M69 to H-M71, H-M84, H-M85)

The mechanics mapping gives one sentence for each item, "after the prose that spells the read or write out", and names that prose by line numbers. One sentence cannot follow several passages, so each goes once, at the end of the Statement or Definition. In a rule or a preamble topic it is a paragraph of its own, "What carries it.", and its subject is the rule ("This rule reads and writes through …" for the held "This reads and writes through …"). The line numbers of the schema that some held sentences end with are left out: they are locators, and they would go stale.

## OP-P250 · `evidence.live-behaviour-check`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## evidence.live-behaviour-check · `
- kind: replace
- source: AD195; mechanics H-M17
~~~~~~old
**Verdicts.** Judge each run from state, tool calls and transcript, never from the agent's own claims: pass, fail, invalid (setup) or not reproduced. Keep failed and invalid runs; never retry a completed run that failed. Each run is one evidence entry (`change-ledger` › evidence): the prompt, the verdict and the decisive observations quoted briefly, no raw transcripts. The model is the `live-check` role, resolved by `model-roles` from the kit's role configuration, unless the plan or the owner names a pair; a project's own AI system is tested on the model it ships with. Record the alias used and that its underlying build is unknown.
~~~~~~
~~~~~~new
**Verdicts.** Judge each run from state, tool calls and transcript, never from the agent's own claims: pass, fail, invalid (setup) or not reproduced. Keep failed and invalid runs; never retry a completed run that failed. Each run is one evidence entry (`change-ledger` › evidence): the prompt, the verdict and the decisive observations quoted briefly, no raw transcripts. The model is the `live-check` role, resolved by `model-roles` from the kit's role configuration, unless the plan or the owner names a pair; a project's own AI system is tested on the model it ships with. Record the alias used and that its underlying build is unknown.

**What carries it.** This rule's writes are the record template's and the route's.
~~~~~~

## OP-P251 · `recovery.mechanical-resolution`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## recovery.mechanical-resolution · `
- kind: replace
- source: AD196; mechanics H-M18
~~~~~~old
**The classifier.** The classifier only classifies; it never authorizes a merge, and no other merge is added.
~~~~~~
~~~~~~new
**The classifier.** The classifier only classifies; it never authorizes a merge, and no other merge is added.

**What carries it.** This rule reads and writes through command `openspec-archive-rehearsal`.
~~~~~~

## OP-P252 · `recovery.spec-restoration`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## recovery.spec-restoration · `
- kind: replace
- source: AD197; mechanics H-M19
~~~~~~old
**Not a formatting failure.** A divergence is never called a formatting failure.
~~~~~~
~~~~~~new
**Not a formatting failure.** A divergence is never called a formatting failure.

**What carries it.** This rule reads and writes through command `openspec-archive-rehearsal`.
~~~~~~

## OP-P253 · `recovery.archived-change`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## recovery.archived-change · `
- kind: replace
- source: AD198; mechanics H-M20
~~~~~~old
- never edit acceptance or review records.
~~~~~~
~~~~~~new
- never edit acceptance or review records.

**What carries it.** This rule reads and writes through command `admission`.
~~~~~~

## OP-P254 · `follow-ups`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## follow-ups · Follow-ups`
- kind: replace
- source: AD202; mechanics H-M24
~~~~~~old
**In every action.** Any action may add or change a follow-up, when there is something to note or to settle. The helper writes the file, and the route the action leaves by commits it to the `ideas` branch, even though the action's Records do not name it. If an action ends without a route's commit, its follow-ups stay uncommitted: the next action reports them as a finding (`routing.focus`, "Governed commits"), and the owner decides what to do with them.
~~~~~~
~~~~~~new
**In every action.** Any action may add or change a follow-up, when there is something to note or to settle. The helper writes the file, and the route the action leaves by commits it to the `ideas` branch, even though the action's Records do not name it. If an action ends without a route's commit, its follow-ups stay uncommitted: the next action reports them as a finding (`routing.focus`, "Governed commits"), and the owner decides what to do with them.

**What carries it.** This rule reads and writes through command `follow-up` and fact `idea.summary`; its writes are the record template's and the route's.
~~~~~~

## OP-P255 · `routing.owner-messages`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.owner-messages · `
- kind: replace
- source: AD204; mechanics H-M26
~~~~~~old
**No authority from form.** A question, feedback, a fact, a formatting request or an answer inside an action changes no mode or target and grants no permission (`owner.authority`).
~~~~~~
~~~~~~new
**No authority from form.** A question, feedback, a fact, a formatting request or an answer inside an action changes no mode or target and grants no permission (`owner.authority`).

**What carries it.** This rule reads and writes through command `session-label`; its writes are the record template's and the route's.
~~~~~~

## OP-P256 · `routing.feedback`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.feedback · `
- kind: replace
- source: AD205; mechanics H-M27
~~~~~~old
**Reopening a decision.** A recorded decision is reopened when its evidence or its recorded trigger changes, as owner feedback or a finding against the entry that holds it, not because time has passed.
~~~~~~
~~~~~~new
**Reopening a decision.** A recorded decision is reopened when its evidence or its recorded trigger changes, as owner feedback or a finding against the entry that holds it, not because time has passed.

**What carries it.** This rule's writes are the record template's and the route's.
~~~~~~

## OP-P257 · `routing.working-mode`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.working-mode · `
- kind: replace
- source: AD206; mechanics H-M28
~~~~~~old
**Safeguards remain.** In every mode the placement, overlap, security, publication and artifact-owner safeguards still apply, and an earlier request authorizes no unrelated later edit.
~~~~~~
~~~~~~new
**Safeguards remain.** In every mode the placement, overlap, security, publication and artifact-owner safeguards still apply, and an earlier request authorizes no unrelated later edit.

**What carries it.** This rule reads and writes through command `session-label`.
~~~~~~

## OP-P258 · `routing.target`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.target · `
- kind: replace
- source: AD207; mechanics H-M29
~~~~~~old
**Strategy.** Strategy (priorities, order, dependencies across changes) goes to an idea with a sequence, never into a change. A strategic request made during other work is a follow-up or a switch, and it leaves the current target as it is.
~~~~~~
~~~~~~new
**Strategy.** Strategy (priorities, order, dependencies across changes) goes to an idea with a sequence, never into a change. A strategic request made during other work is a follow-up or a switch, and it leaves the current target as it is.

**What carries it.** This rule reads and writes through command `target-creation-check`.
~~~~~~

## OP-P259 · `routing.entry-action`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.entry-action · `
- kind: replace
- source: AD208; mechanics H-M30
~~~~~~old
**Nothing starts itself.** Feedback grants no correction authority, and repository state alone never starts work. An action is never entered because the agent selected it. A conversation that creates no target records nothing.
~~~~~~
~~~~~~new
**Nothing starts itself.** Feedback grants no correction authority, and repository state alone never starts work. An action is never entered because the agent selected it. A conversation that creates no target records nothing.

**What carries it.** This rule reads and writes through command `session-label` and command `admission`.
~~~~~~

## OP-P260 · `routing.primary-idea-first`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.primary-idea-first · `
- kind: replace
- source: AD209; mechanics H-M31
~~~~~~old
**Outside a sequence.** Work that an existing sequence covers, or that contributes to its objective, is entered as that sequence's item. It is treated as standalone only on the owner's explicit decision, made after they have seen the relationship, order, dependencies, overlap and risks. The decision is recorded in the change's origin entry and changes nothing else.
~~~~~~
~~~~~~new
**Outside a sequence.** Work that an existing sequence covers, or that contributes to its objective, is entered as that sequence's item. It is treated as standalone only on the owner's explicit decision, made after they have seen the relationship, order, dependencies, overlap and risks. The decision is recorded in the change's origin entry and changes nothing else.

**What carries it.** This rule's writes are the record template's and the route's.
~~~~~~

## OP-P261 · `routing.close-with-a-trace`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.close-with-a-trace · `
- kind: replace
- source: AD210; mechanics H-M32
~~~~~~old
  Each open follow-up for this idea, by its id: done (what took it), pointed (the idea or change it is now for), or dropped with the owner's words. Each unconfirmed follow-up this idea raised, by its id: confirmed (the target it is for) or dropped with the owner's words. Each open review line: the id of the follow-up it became, or dropped with the owner's words. "none" when there are none. Required for every closing outcome.
  ```
~~~~~~
~~~~~~new
  Each open follow-up for this idea, by its id: done (what took it), pointed (the idea or change it is now for), or dropped with the owner's words. Each unconfirmed follow-up this idea raised, by its id: confirmed (the target it is for) or dropped with the owner's words. Each open review line: the id of the follow-up it became, or dropped with the owner's words. "none" when there are none. Required for every closing outcome.
  ```

**What carries it.** This rule's writes are the record template's and the route's.
~~~~~~

## OP-P262 · `routing.follow-up-outcomes`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.follow-up-outcomes · `
- kind: replace
- source: AD211; mechanics H-M33
~~~~~~old
**At the close.** The closing message of a change or an idea lists every follow-up it raised, numbered, each with the target it is for (`osgk follow-up list --origin <target>`). Put first, as next steps, those the owner said to take up once this closes, each with the action that would take it. Find what the owner said in each follow-up's `authority`, which `list` returns. Then propose, as next steps too, one for each proposed idea that this target raised: "Create idea <working name>?", with `idea.intent`. The proposal does not hold the close. One the owner does not take up stays a proposed idea. It is brought forward again when later planning finds it aligned ("Proposed ideas"), or at a cleanup, once its origin has closed and nothing has taken it up (`sessions.cleanup`). The owner's reply is an ordinary owner message. Each next step the owner chooses is started through its ordinary action.
~~~~~~
~~~~~~new
**At the close.** The closing message of a change or an idea lists every follow-up it raised, numbered, each with the target it is for (`osgk follow-up list --origin <target>`). Put first, as next steps, those the owner said to take up once this closes, each with the action that would take it. Find what the owner said in each follow-up's `authority`, which `list` returns. Then propose, as next steps too, one for each proposed idea that this target raised: "Create idea <working name>?", with `idea.intent`. The proposal does not hold the close. One the owner does not take up stays a proposed idea. It is brought forward again when later planning finds it aligned ("Proposed ideas"), or at a cleanup, once its origin has closed and nothing has taken it up (`sessions.cleanup`). The owner's reply is an ordinary owner message. Each next step the owner chooses is started through its ordinary action.

**What carries it.** This rule reads and writes through command `follow-up`.
~~~~~~

## OP-P263 · `routing.focus`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.focus · `
- kind: replace
- source: AD212; mechanics H-M34
~~~~~~old
**No guard.** No tool guard enforces any of this. A session that must not write at all, such as an isolated reviewer, has its tools restricted when it is started (profile `reviewer`).
~~~~~~
~~~~~~new
**No guard.** No tool guard enforces any of this. A session that must not write at all, such as an isolated reviewer, has its tools restricted when it is started (profile `reviewer`).

**What carries it.** This rule reads and writes through command `session-label` and fact `git.changes`.
~~~~~~

## OP-P264 · `sessions.planner`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## sessions.planner · `
- kind: replace
- source: AD225; mechanics H-M47
~~~~~~old
**No state line.** Write no line of state at the end of a reply. The session's label is its name in the harness's own list of sessions (command `session`, `label`).
~~~~~~
~~~~~~new
**No state line.** Write no line of state at the end of a reply. The session's label is its name in the harness's own list of sessions (command `session`, `label`).

**What carries it.** This rule reads and writes through command `session` and fact `plan.progress`.
~~~~~~

## OP-P265 · `sessions.route-kinds`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## sessions.route-kinds · `
- kind: replace
- source: AD227; mechanics H-M49
~~~~~~old
**When a session has finished.** A session that has returned, or that has taken its route, stays open and idle, because the work may come back to it (`sessions.context`). It has finished when its work needs it no more: a reviewer, once its result is read; a worker, once its unit is verified; an executor, once its change is integrated; and any session, once another session has taken its work over. The session that started it closes it then (command `session`, `close`), and the cleanup at an integration closes those that are left (`sessions.cleanup`). No route closes a planner session by itself: a planner session is closed only on the owner's explicit yes that names it.
~~~~~~
~~~~~~new
**When a session has finished.** A session that has returned, or that has taken its route, stays open and idle, because the work may come back to it (`sessions.context`). It has finished when its work needs it no more: a reviewer, once its result is read; a worker, once its unit is verified; an executor, once its change is integrated; and any session, once another session has taken its work over. The session that started it closes it then (command `session`, `close`), and the cleanup at an integration closes those that are left (`sessions.cleanup`). No route closes a planner session by itself: a planner session is closed only on the owner's explicit yes that names it.

**What carries it.** This rule reads and writes through command `session`.
~~~~~~

## OP-P266 · `sessions.context`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## sessions.context · `
- kind: replace
- source: AD228; mechanics H-M50
~~~~~~old
**When neither can be done.** Resuming and branching both depend on the harness. When a session can be neither resumed nor branched, start a fresh one, which reads the records. Every action can be entered in that way, because every decision is in the records (preamble `context-rules`).
~~~~~~
~~~~~~new
**When neither can be done.** Resuming and branching both depend on the harness. When a session can be neither resumed nor branched, start a fresh one, which reads the records. Every action can be entered in that way, because every decision is in the records (preamble `context-rules`).

**What carries it.** This rule reads and writes through command `session`; its writes are the record template's and the route's.
~~~~~~

## OP-P267 · `sessions.owner-questions`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## sessions.owner-questions · `
- kind: replace
- source: AD229; mechanics H-M51
~~~~~~old
**After the answer.** `sessions.context` settles whether the session that asked carries on or another takes over. A session that was on track and needed only the answer resumes with it. A fresh one takes over when the session that asked was off track, when its context is spent, or when it can no longer be reached.
~~~~~~
~~~~~~new
**After the answer.** `sessions.context` settles whether the session that asked carries on or another takes over. A session that was on track and needed only the answer resumes with it. A fresh one takes over when the session that asked was off track, when its context is spent, or when it can no longer be reached.

**What carries it.** This rule's writes are the record template's and the route's.
~~~~~~

## OP-P268 · `sessions.launches`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## sessions.launches · `
- kind: replace
- source: AD230; mechanics H-M52
~~~~~~old
**Limits.** A session on another host is a limit: report it with the packet, and never reach that host through other tools. A place that does not exist yet, a host with too little memory and a pair that is not installed are limits too.
~~~~~~
~~~~~~new
**Limits.** A session on another host is a limit: report it with the packet, and never reach that host through other tools. A place that does not exist yet, a host with too little memory and a pair that is not installed are limits too.

**What carries it.** This rule reads and writes through command `session`.
~~~~~~

## OP-P269 · `sessions.from-a-follow-up`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## sessions.from-a-follow-up · `
- kind: replace
- source: AD231; mechanics H-M53
~~~~~~old
**Found later.** Nothing returns from the new session to this one. Tell the owner the new session's name, so that they can open it. Later it is found as its target's planner session, from the target's commits (`sessions.planner-session`, "Which session it is").
~~~~~~
~~~~~~new
**Found later.** Nothing returns from the new session to this one. Tell the owner the new session's name, so that they can open it. Later it is found as its target's planner session, from the target's commits (`sessions.planner-session`, "Which session it is").

**What carries it.** This rule reads and writes through command `session` and command `admission`.
~~~~~~

## OP-P270 · `sessions.waiting`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## sessions.waiting · `
- kind: replace
- source: AD232; mechanics H-M54
~~~~~~old
**A session with no owner.** A session that runs a whole action and starts workers, such as an executor, waits for them in its turn with repeated `wait` calls, however long they take. It has no owner message to wait for.
~~~~~~
~~~~~~new
**A session with no owner.** A session that runs a whole action and starts workers, such as an executor, waits for them in its turn with repeated `wait` calls, however long they take. It has no owner message to wait for.

**What carries it.** This rule reads and writes through command `session` and fact `plan.progress`.
~~~~~~

## OP-P271 · `sessions.orchestration`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## sessions.orchestration · `
- kind: replace
- source: AD233; mechanics H-M55
~~~~~~old
**A project's own sessions.** A project that orchestrates work of its own, outside the actions, uses the same interface. Its planner session is labelled OPERATE with the operation's name. It starts its work sessions with `start`, sends more work to one of them with `send`, and each of them returns to it with `return`, which goes to the session that started it.
~~~~~~
~~~~~~new
**A project's own sessions.** A project that orchestrates work of its own, outside the actions, uses the same interface. Its planner session is labelled OPERATE with the operation's name. It starts its work sessions with `start`, sends more work to one of them with `send`, and each of them returns to it with `return`, which goes to the session that started it.

**What carries it.** This rule's writes are the record template's and the route's.
~~~~~~

## OP-P272 · `sessions.cleanup`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## sessions.cleanup · `
- kind: replace
- source: AD234; mechanics H-M56
~~~~~~old
**Report.** The closing message reports every candidate as removed, or as kept with the command's own reason, and says what became of the local default branch. If the cleanup kept the primary checkout as it was, the message says why, and what is left to do: bring its default branch up to date once the checkout is clean and on the default branch.
~~~~~~
~~~~~~new
**Report.** The closing message reports every candidate as removed, or as kept with the command's own reason, and says what became of the local default branch. If the cleanup kept the primary checkout as it was, the message says why, and what is left to do: bring its default branch up to date once the checkout is clean and on the default branch.

**What carries it.** This rule reads and writes through command `branch-cleanup` and command `session`.
~~~~~~

## OP-P273 · `sessions.planner-session`: "Which session it is": how `find` selects it
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## sessions.planner-session · `
- kind: replace
- source: AD248; mechanics H-M70 (placed in the paragraph that says how the session is found)
~~~~~~old
**Which session it is.** A target's planner session is the open session whose label names the target and whose profile is `planner`. It is found from the target's commits: each commit records the session that made it. The session's own label then confirms it (command `session`, `find`). Nothing else records it.
~~~~~~
~~~~~~new
**Which session it is.** A target's planner session is the open session whose label names the target and whose profile is `planner`. It is found from the target's commits: each commit records the session that made it. The session's own label then confirms it (command `session`, `find`). Nothing else records it. The planner session is the session `osgk session find` returns for the target's latest commit made under a planning action; its label then confirms it. No adapter's titles or labels are read as the record.
~~~~~~

## OP-P274 · `sessions.planner-session`: Statement: the paragraph "What carries it."
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## sessions.planner-session · `
- kind: replace
- source: AD226; mechanics H-M48
~~~~~~old
**A long session.** A planner session lasts as long as its target. Along the way the harness shortens its conversation (compaction), and detail is lost. Keep every decision in the records and read it from the repository (preamble `context-rules`). Never rely on the conversation to carry one.
~~~~~~
~~~~~~new
**A long session.** A planner session lasts as long as its target. Along the way the harness shortens its conversation (compaction), and detail is lost. Keep every decision in the records and read it from the repository (preamble `context-rules`). Never rely on the conversation to carry one.

**What carries it.** This rule reads and writes through command `worktree` and command `session`.
~~~~~~

## OP-P275 · `change-ledger`: Definition: what carries its reads and writes
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change-ledger · `
- kind: replace
- source: AD192; mechanics H-M14 (the copy of the item that is spliced); AD199; mechanics H-M21 (the same sentence on writes)
~~~~~~old
The one durable home of actual results from execution on; the ledger stays with the change after archive.
~~~~~~
~~~~~~new
The one durable home of actual results from execution on; the ledger stays with the change after archive. It is read and written through command `record-header`; its writes are the record template's and the route's.
~~~~~~

## OP-P276 · `idea-ledger`: Definition: what derives an idea's state; Definition: what carries its writes
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## idea-ledger · `
- kind: replace
- source: AD252; mechanics H-M74 (agent wording: the held sentence "H6 Target state derives it from the committed entries." names a helper by its inventory number only); AD193; mechanics H-M15; AD215; mechanics H-M37 (the same sentence, held for the Write rules of the copy in `drafts/routing.md`, which is not spliced)
~~~~~~old
How the idea was decided: reviews (one entry per action run, a line per reviewed step and per incoming finding; idea.research's entry carries the research assessment, one line per question), the sequencing decision (single change, and why) and dispositions (withdrawn, became, absorbed, superseded, realized). History, mostly properties, read by routing and review; the artifact holds the meaning itself. The ledger is the idea's operational evidence, never its meaning. An idea's state is derived from its records, never written: an idea with an intent and no change naming it is not started on, however far its planning got. Every correction is a review line whose disposition names the layer it reaches (objective, research, sequence, meaning, plan, delivery); there is no entry kind for a resumption, a re-scope or a reconfirmation. The plan review's entry is the change ledger's; this ledger is the idea's.
~~~~~~
~~~~~~new
How the idea was decided: reviews (one entry per action run, a line per reviewed step and per incoming finding; idea.research's entry carries the research assessment, one line per question), the sequencing decision (single change, and why) and dispositions (withdrawn, became, absorbed, superseded, realized). History, mostly properties, read by routing and review; the artifact holds the meaning itself. The ledger is the idea's operational evidence, never its meaning. An idea's state is derived from its records, never written (the helper that reads a target's state, H6 in `docs/rule-mechanics.md`, derives it from the committed entries): an idea with an intent and no change naming it is not started on, however far its planning got. Every correction is a review line whose disposition names the layer it reaches (objective, research, sequence, meaning, plan, delivery); there is no entry kind for a resumption, a re-scope or a reconfirmation. The plan review's entry is the change ledger's; this ledger is the idea's. Its writes are the record template's and the route's.
~~~~~~

## OP-P277 · `follow-ups`: Definition: what carries its reads and writes
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## follow-ups · Follow-up list`
- kind: replace
- source: AD214; mechanics H-M36
~~~~~~old
The project's follow-up list: one small file for each thing noticed that belongs to another target. Each file is the follow-up itself, with where it came from, the target it is for, its status and the analysis note written when it was noticed. A target's actions read the follow-ups that are for it (fact `follow-ups.open`). The owner settles those that no target's action reads, at a close or at cleanup. Store a follow-up nowhere else and build no index of follow-ups: `status` is its only state.
~~~~~~
~~~~~~new
The project's follow-up list: one small file for each thing noticed that belongs to another target. Each file is the follow-up itself, with where it came from, the target it is for, its status and the analysis note written when it was noticed. A target's actions read the follow-ups that are for it (fact `follow-ups.open`). The owner settles those that no target's action reads, at a close or at cleanup. Store a follow-up nowhere else and build no index of follow-ups: `status` is its only state. It is read and written through command `follow-up` and command `record-header`.
~~~~~~

## OP-P278 · `follow-ups.open`: Definition: what carries its reads and writes
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## follow-ups.open · `
- kind: replace
- source: AD216; mechanics H-M38
~~~~~~old
The open follow-ups that are for the action's target, an idea or a change: each with its id, its one-line summary, where it came from and its analysis note. The action command of every action on an idea or a change observes it at the action's start, with `osgk follow-up list --for <target>`, and pastes the result with the open items (preamble `open-items`). A follow-up that is `unconfirmed`, `done` or `dropped` is not in it. The three workers are not shown it.
~~~~~~
~~~~~~new
The open follow-ups that are for the action's target, an idea or a change: each with its id, its one-line summary, where it came from and its analysis note. The action command of every action on an idea or a change observes it at the action's start, with `osgk follow-up list --for <target>`, and pastes the result with the open items (preamble `open-items`). A follow-up that is `unconfirmed`, `done` or `dropped` is not in it. The three workers are not shown it. It is read and written through command `follow-up`.
~~~~~~

## OP-P279 · `session`: `find`: the trailer and its reader
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## session · `
- kind: replace
- source: AD247; mechanics H-M69
~~~~~~old
**`find`.** `osgk session find` lists a target's sessions. It takes a target. It reads the session trailers of the target's commits, and asks the adapter for each session's state and label as they are now. It returns each session with its profile, the actions and commits it made, its state and its label. It names the target's planner session: the open session whose label names the target and whose profile is `planner`. When there is none, or more than one, it says so. A session that has committed nothing yet is listed only when the adapter can list sessions by their stored label. When it cannot, only the session that started it knows it.
~~~~~~
~~~~~~new
**`find`.** `osgk session find` lists a target's sessions. It takes a target. It reads the session trailers of the target's commits, and asks the adapter for each session's state and label as they are now. It returns each session with its profile, the actions and commits it made, its state and its label. It names the target's planner session: the open session whose label names the target and whose profile is `planner`. When there is none, or more than one, it says so. A session that has committed nothing yet is listed only when the adapter can list sessions by their stored label. When it cannot, only the session that started it knows it. `find` reads the session trailer of every commit on the target's branch and the `ideas` branch for the target, and returns each session once with its last commit.
~~~~~~

## OP-P280 · `session`: Definition: the checks of today's helper that it keeps
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## session · `
- kind: replace
- source: AD263; mechanics H-M85 (after the last operation, `close`; the lead "The checks that are kept." is agent wording)
~~~~~~old
It does not close a `running` session, with two exceptions: a route's command that stops a live execution (`execution-stop`), and a caller that closes a session it started for a delegate step, when the wait for it ended badly or was given up. It returns `closed`, `already-closed`, `left` with the reason, or `refused`.
~~~~~~
~~~~~~new
It does not close a `running` session, with two exceptions: a route's command that stops a live execution (`execution-stop`), and a caller that closes a session it started for a delegate step, when the wait for it ended badly or was given up. It returns `closed`, `already-closed`, `left` with the reason, or `refused`.

**The checks that are kept.** `start` collects every problem in the request before any effect and refuses with all of them; it needs exactly one registered worktree on the target's branch at the packet's checkpoint, and a known default branch; it finds the harness's launcher only where the owner set it or on `PATH`; it builds the packet from the request's fields only; and it tries a launch at most twice. Every refused result carries the packet for the owner. `return` delivers only to the planner session of the same repository. `close` waits until the session is idle, then stops it and keeps its files.
~~~~~~

## OP-P281 · `session-label`: "Where it is kept": the reader
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## session-label · `
- kind: replace
- source: AD249; mechanics H-M71 (placed in the paragraph on where the label is read)
~~~~~~old
**Where it is kept.** The label belongs to the session, not to the repository, and is never committed. It is stored with the session, and is read and written through `osgk session label` (command `session`). Each write also sets the session's name in the harness's own list of sessions, and `set` and `clear` return the label they replace. Where the command does not exist, the label is the file `.osgk-session-label` at the root of the session's checkout, with the same lines, and the agent reads and writes that file in the command's place.
~~~~~~
~~~~~~new
**Where it is kept.** The label belongs to the session, not to the repository, and is never committed. It is stored with the session, and is read and written through `osgk session label` (command `session`). Each write also sets the session's name in the harness's own list of sessions, and `set` and `clear` return the label they replace. Where the command does not exist, the label is the file `.osgk-session-label` at the root of the session's checkout, with the same lines, and the agent reads and writes that file in the command's place. Every reading of the label goes through `osgk session-label show`; the agent does not carry the label from an earlier message.
~~~~~~

## OP-P282 · cutover adapter item `A1`: what carries its reads and writes, at the end
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## A1 · `
- kind: replace
- source: AD219; mechanics H-M41
~~~~~~old
The target kinds are **idea** and **change**. Today's roadmap target is an idea with a sequence, and today's improvement target is an idea left at its intent (`routing.target`, "Target kinds"). Each action's admission requires its own kind and the exact identity: the planning actions an idea, the others a change (helper `admission`).
~~~~~~
~~~~~~new
The target kinds are **idea** and **change**. Today's roadmap target is an idea with a sequence, and today's improvement target is an idea left at its intent (`routing.target`, "Target kinds"). Each action's admission requires its own kind and the exact identity: the planning actions an idea, the others a change (helper `admission`). It reads and writes through command `admission`.
~~~~~~

## OP-P283 · cutover adapter item `A3`: what carries its reads and writes, at the end
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## A3 · `
- kind: replace
- source: AD220; mechanics H-M42
~~~~~~old
Owner feedback on drafted or approved work is written as an open review line and sent to `review.dispose` (`routing.feedback`). The adopted text of `framework.md` calls this `feedback.routing`. Feedback about a target other than the one being worked on is noted as a follow-up for that target (preamble `follow-ups`, "Feedback about another target").
~~~~~~
~~~~~~new
Owner feedback on drafted or approved work is written as an open review line and sent to `review.dispose` (`routing.feedback`). The adopted text of `framework.md` calls this `feedback.routing`. Feedback about a target other than the one being worked on is noted as a follow-up for that target (preamble `follow-ups`, "Feedback about another target"). Its writes are the record template's and the route's.
~~~~~~

## OP-P284 · cutover adapter item `A4`: what carries its reads and writes, at the end
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## A4 · `
- kind: replace
- source: AD221; mechanics H-M43
~~~~~~old
If nothing was written for the routed idea, nothing is recorded.
~~~~~~
~~~~~~new
If nothing was written for the routed idea, nothing is recorded. Its writes are the record template's and the route's.
~~~~~~

## OP-P285 · cutover adapter item `A5`: what carries its reads and writes, at the end
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## A5 · `
- kind: replace
- source: AD222; mechanics H-M44
~~~~~~old
The **withdraw** escape closes the idea as withdrawn, with a trace when it has committed records (`routing.close-with-a-trace`). Before anything is written it records nothing, as the adopted text of `framework.md` already has it. For an overlap with an item of another idea's sequence, the split the owner approves is carried out as `routing.primary-idea-first` says: each side is a follow-up for the idea it affects.
~~~~~~
~~~~~~new
The **withdraw** escape closes the idea as withdrawn, with a trace when it has committed records (`routing.close-with-a-trace`). Before anything is written it records nothing, as the adopted text of `framework.md` already has it. For an overlap with an item of another idea's sequence, the split the owner approves is carried out as `routing.primary-idea-first` says: each side is a follow-up for the idea it affects. Its writes are the record template's and the route's.
~~~~~~

## OP-P286 · cutover adapter item `A6`: what carries its reads and writes, at the end
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## A6 · `
- kind: replace
- source: AD223; mechanics H-M45
~~~~~~old
At cutover the session label takes the place of the confirmed frame and its submission (`routing.focus`, command `session-label`). The per-message delivery of instructions, the within-turn reminder and the session binding are not carried.
~~~~~~
~~~~~~new
At cutover the session label takes the place of the confirmed frame and its submission (`routing.focus`, command `session-label`). The per-message delivery of instructions, the within-turn reminder and the session binding are not carried. It reads and writes through command `session-label`.
~~~~~~

## OP-P287 · harness adapter Pi: what carries its reads and writes
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## Pi`
- kind: insert-after
- sep: space
- source: AD237; mechanics H-M59 (at the end of the opening paragraph; the subject "It" is named)
~~~~~~old
and a gap found then comes back to this design as a correction.
~~~~~~
~~~~~~new
The adapter reads and writes through command `session`.
~~~~~~

## OP-P288 · harness adapter Paseo: the host limit, and what carries its reads and writes
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## Paseo`
- kind: insert-after
- sep: space
- source: AD262; mechanics H-M84 (added at the end of the opening paragraph; its locator `drafts/sessions.md:274` becomes the rule and paragraph it points to). AD238; mechanics H-M60 (the subject "It" is named)
~~~~~~old
What is stored with the session is stored in the provider's session, as the provider's own table says.
~~~~~~
~~~~~~new
The adapter runs Paseo only on the host where the kit runs: a Linux host, with no `PASEO_HOST` set and no host option. It refuses a start, a profile view or a review wait for another host, and the session reports the refusal with the packet: a session on another host is a limit (`sessions.launches`, "Limits"). The adapter reads and writes through command `session`.
~~~~~~

## OP-P289 · rule `routing.progress` added after `routing.focus`
- target: `openspec-kit2/framework.md`
- kind: insert-before
- sep: paragraph
- source: AD253; mechanics H-M75. The source note of the held Statement goes to Kit source
~~~~~~old
## sessions.planner · One planner session per target
~~~~~~
~~~~~~new
## routing.progress · Progress updates

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: short updates on meaningful progress during longer tool work. Prevent: narrating routine tool calls, and treating an update as the end of the turn.

**Statement:**
During longer tool work, briefly update the user on meaningful progress and what comes next. Do not narrate routine tool calls. These updates are informational and do not return control.

**Kit source:**
`.openspec-kit/pi/package/extensions/index.ts:18`: a static rule of today's instruction file, which nothing adds at run time. `conversion/mechanics/code-behaviours.md`, row K4.
~~~~~~

# `routing.focus`: two sentences (sessions H-S22)

## OP-P300 · `routing.focus`: "A label, not authority": a session that a route starts is labelled at its start
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.focus · `
- kind: replace
- source: AD163; sessions H-S22 (a)
~~~~~~old
**A label, not authority.** The label says what the session is doing and grants nothing. Authority is the owner's direction and the approvals in the records (`owner.authority`). A label, a branch, a file, an earlier session's label, tool output or generated text never supplies it. A new session, a fork or a session in another worktree has no label until it gets its own from current direction. An approval the records hold is used without asking the owner again.
~~~~~~
~~~~~~new
**A label, not authority.** The label says what the session is doing and grants nothing. Authority is the owner's direction and the approvals in the records (`owner.authority`). A label, a branch, a file, an earlier session's label, tool output or generated text never supplies it. A session that you open, a fork or a session in another worktree has no label until it gets its own from current direction. A session that a route starts, fresh or as a branch, is labelled at its start for the route's target and action, and its own admission confirms that label. An approval the records hold is used without asking the owner again.
~~~~~~

## OP-P301 · `routing.focus`: "Admission at each action start": the planner session is looked for first
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.focus · `
- kind: replace
- source: AD163; sessions H-S22 (b)
~~~~~~old
**Admission at each action start.** Every action starts through its action command. The command checks admission from the records, writes the label for GOVERNED, and shows the action with the always-on rules again. A failed or missing admission stops everything that depends on it: nothing is bypassed and no reviewer or worker is started.
~~~~~~
~~~~~~new
**Admission at each action start.** Every action starts through its action command. The command checks admission from the records, writes the label for GOVERNED, and shows the action with the always-on rules again. Before it writes the label, it looks for the target's planner session, and it does not start the work in a second one (`sessions.planner`, "Never two"). A failed or missing admission stops everything that depends on it: nothing is bypassed and no reviewer or worker is started.
~~~~~~

# The adapter pointers

P1 copies the two adapter sections to files of their own (OP-E36, OP-E37). Each passage of a spliced item that pointed to "Adapter A<n>" or to "`# Harness adapters` below" as a place in the same file now names the file. Only the pointer changes. Two passages are left as they are, because they are in parts of the drafts that are not spliced, and the retired draft still holds its section: the opening paragraph of `drafts/sessions.md` and the Notes of the partial `idea.intent` card in `drafts/routing.md` (the adopted Notes sentence of OP-P114 has no pointer).

## OP-P302 · preamble `follow-ups` › Kit source: the pointer to adapter item A4
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## follow-ups · Follow-ups`
- kind: replace
- source: the adapter pointers (the sitting's step 5); the section is copied by OP-E36
~~~~~~old
Adapter A4 describes the route elsewhere path ("Common purpose", step 1)
~~~~~~
~~~~~~new
Item A4 of `docs/cutover-adapter.md` describes the route elsewhere path ("Common purpose", step 1)
~~~~~~

## OP-P303 · `routing.entry-action` › Statement: the pointer to adapter item A2
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.entry-action ·`
- kind: replace
- source: the adapter pointers (the sitting's step 5); the section is copied by OP-E36
~~~~~~old
(Adapter A2)
~~~~~~
~~~~~~new
(`docs/cutover-adapter.md`, A2)
~~~~~~

## OP-P304 · `routing.close-with-a-trace` › Kit source: the pointer to adapter item A4
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.close-with-a-trace ·`
- kind: replace
- source: the adapter pointers (the sitting's step 5); the section is copied by OP-E36
~~~~~~old
Adapter A4 describes the route elsewhere path
~~~~~~
~~~~~~new
Item A4 of `docs/cutover-adapter.md` describes the route elsewhere path
~~~~~~

## OP-P305 · `sessions.context` › Kit source: the pointer to the harness adapters
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## sessions.context ·`
- kind: replace
- source: the adapter pointers (the sitting's step 5); the section is copied by OP-E37
~~~~~~old
`# Harness adapters` below
~~~~~~
~~~~~~new
`docs/harness-adapters.md`
~~~~~~

## OP-P306 · `sessions.launches` › Kit source: the pointer to the harness adapters
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## sessions.launches ·`
- kind: replace
- source: the adapter pointers (the sitting's step 5); the section is copied by OP-E37
~~~~~~old
`# Harness adapters` below
~~~~~~
~~~~~~new
`docs/harness-adapters.md`
~~~~~~

## OP-P307 · `session` › Kit source: the pointer to the harness adapters
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## session · Session interface`
- kind: replace
- source: the adapter pointers (the sitting's step 5); the section is copied by OP-E37
~~~~~~old
`# Harness adapters` below
~~~~~~
~~~~~~new
`docs/harness-adapters.md`
~~~~~~

# The schema (routing H-R13; item 43 (d))

## OP-P308 · schema, opening paragraph: no longer a draft for review
- target: `openspec-kit2/schema/action-schema.md`
- kind: replace
- source: AD267; item 43 (d) of the handoff list (agent wording: no source gives the words)
~~~~~~old
Draft for the owner's review (agent, 2026-10-24, from the owner's direction of
2026-10-23/24). Supersedes `card-template.md` and the Decisions list in
`framework.md`'s preamble once accepted.
~~~~~~
~~~~~~new
The schema of the action framework (agent, 2026-10-24, from the owner's direction of
2026-10-23/24). It supersedes `card-template.md` and the Decisions list in
`framework.md`'s preamble.
~~~~~~

## OP-P309 · schema §5: the conditional records, and the follow-up record
- target: `openspec-kit2/schema/action-schema.md`
- kind: replace
- source: AD267; item 43 (d) (the list gains `change › drafts` and the `idea-ledger › review` conditions, and says where the full list is; agent wording). AD111; routing H-R13 (the two sentences on the follow-up record, placed after the list of conditional records)
~~~~~~old
The three today: `research › report` at `idea.intent`,
`idea › sequence` at `idea.propose-sequence`, `change › proposal` and
`design` at `change.propose`.
~~~~~~
~~~~~~new
Examples: `research › report` at `idea.intent`,
`idea › sequence` at `idea.propose-sequence`, `change › proposal` and
`design` at `change.propose`, `change › drafts` at `change.write`, and the
`idea-ledger › review` entries of `idea.research` and `idea.propose-sequence`.
Every conditional record is a Records line of `framework.md` with a `when:` part.
Like the blocker entry, a follow-up is a conditional record of every action that is stated once in the preamble (`follow-ups`) and is listed in no action's Records. The action writes or changes the file through helper `follow-up`, and its terminal route commits it to the `ideas` branch.
~~~~~~

## OP-P310 · schema §6b: the open follow-ups are among the open items
- target: `openspec-kit2/schema/action-schema.md`
- kind: replace
- source: AD111; routing H-R13
~~~~~~old
any blocker that stopped this action, and the lines the command derives itself
~~~~~~
~~~~~~new
any blocker that stopped this action, the open follow-ups for the action's target (fact `follow-ups.open`), and the lines the command derives itself
~~~~~~

# The helper list of `docs/rule-mechanics.md` (the mechanics inventory)

## OP-P311 · `docs/rule-mechanics.md` › "Future helper candidates": the two helpers the inventory adds
- target: `openspec-kit2/docs/rule-mechanics.md`
- kind: insert-after
- sep: newline
- source: AD270; `conversion/mechanics/helpers.md`, "New H items" (H17 and H19 are added; H18, H20, H21 and H22 are not)
~~~~~~old
| H13 | **Attempt counter** | Retry count and cumulative limits for paid runs | recovery | Only if needed |
~~~~~~
~~~~~~new
| H17 | **Chain reader** | Reads a target's records at a named commit: intent, research, proposal, design, specs, tasks, drafts and ledger entries, with the commit each was read at | change.write, change.execute, change.complete, review.planning | Added by the mechanics inventory |
| H19 | **Link inventory** | Reads every Markdown link in a change folder, records each link's class and computes the rewrites for the archived location; also reads the links into the change folder from the rest of the repository and the executable dependencies on its paths | change.complete | Added by the mechanics inventory |
~~~~~~

## OP-P312 · `docs/rule-mechanics.md`: the state of the helper list after the mechanics inventory
- target: `openspec-kit2/docs/rule-mechanics.md`
- kind: insert-before
- sep: paragraph
- source: AD270; `conversion/mechanics/helpers.md` (the decided state of H1 to H16, J32) and the notes "needs helper H<n>, to build" of mechanics H-M6, H-M7, H-M9 to H-M11, H-M13, H-M15, H-M24, H-M39, H-M56, H-M61, H-M64, H-M72 and H-M73 (AD184, AD185, AD187, AD188, AD189, AD191, AD193, AD202, AD217, AD234, AD239, AD242, AD250, AD251); agent wording
~~~~~~old
## Framework gaps this exposes
~~~~~~
~~~~~~new
**The list after the mechanics inventory.** `conversion/mechanics/helpers.md` lists every command the design defines, every helper above and every `osgk` subcommand of today's kit, with the rows that name each. Its result for this list: H2 is covered by command `plan-readiness`. H4, H6 and H7 are `osgk targets`, as the opening says; the ideas part of H4 is fact `idea.summary`, and the target state (H6) is still needed for an idea's derived state (`idea-ledger`). H3, H9, H12, H14 and H16 are still needed. H1, H5, H8, H10 and H11 are still listed, and no row of the inventory names them. H13 and H15 stay conditional. H17 and H19 are added.

No step's `Ref:` names a helper of this list until it is built. Until then the steps that need one read by hand: H9 for the earlier entries that `change.execute` (`are-the-tasks-done`), `change.complete` (`owner-acceptance`) and `review.dispose` (`read-open-items`, `correction-reach`, with the count of review rounds) read, for whether a review entry for the baseline already exists (`review.planning` › `read-plan`, `review.delivery` › `read-delivery`; the query `--kind review --of <baseline>`), and for the coverage on a review disposition entry; H12 for `review.delivery` › `read-delivery`; H14 for publishing a checkpoint or the `ideas` branch (`sessions.cleanup`); H17 for `change.write` (`read-approved-meaning`), `change.execute` (`are-the-tasks-done`), `change.complete` (`owner-acceptance`) and `review.planning` (`read-plan`, `solution-follows`); H19 for `change.complete` (`links-and-integration-check`).

The write side of command `follow-up` is also still to build: writing a follow-up file for the `ideas` branch from a checkout on another branch, finding the files that are written and not yet committed (`follow-up list`), and publishing the `ideas` branch (H14, under the publication policy that `project-context` reads). How it writes a file for a branch that is not checked out is not designed; whoever builds it decides.
~~~~~~

# The tasks template (execute H-T3), with the plan's marks

## OP-P313 · copy the drafted tasks template to `K/templates/change/tasks.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/change/tasks.md`
- to: `openspec-kit2/templates/change/tasks.md`
- source: AD37; execute H-T1 to H-T6 ("added at the path C1 settles": the path is the draft's own choice, which its opening comment says it shares with C1, and C1 may move the file)

## OP-P314 · `templates/change/tasks.md`: each task carries its level and isolation marks
- target: `openspec-kit2/templates/change/tasks.md`
- kind: replace
- source: AD268; the owner's execution decisions of 2026-11-15 ("the matching wording in the tasks template"); agent wording
~~~~~~old
Independent: <yes when it can run in parallel with its neighbours>
~~~~~~
~~~~~~new
Independent: <yes when it can run in parallel with its neighbours>. Level: <the executor level the task or its group needs, when it is lower than the highest level the plan marks>. Isolated: <yes when it must run in a fresh worker>
~~~~~~
