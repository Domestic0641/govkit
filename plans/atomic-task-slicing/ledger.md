# Plan ledger: atomic-task-slicing

---

entry: 1
kind: approval
record: plan-ledger
plan: atomic-task-slicing
action: planning
route: plan written
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: 1
base: 8f993ccde
summary: Make each task one small job. List the files they can edit, the files they only need to read, and how to tell when the job is done.
approved: meaning
checked: 2026-12-12T12:43:03.338Z
recorded: 2026-12-12T12:43:14.854Z

## Approved
The Meaning part of plans/atomic-task-slicing/plan.md as checked (fingerprint 1ef832ed7b36).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should govkit check both that the assignment stayed the same and that the worker stuck to the edit list, or just check the assignment?**

- Recommended: Check both. Save the terms and starting file state before sending one mechanical task. If the terms change or the worker leaves an edit outside the list, keep the work but don't count it as a pass.
- Other options, not recommended: Checking the assignment alone can't tell us whether an edit was left outside the list.
- Why: Govkit catches the problem at the hand-off without asking you for another approval.

### How it will be built

- Make each task one small job. List the files they can edit, the files they only need to read, and how to tell when the job is done.
- Keep a code change and its direct test in the same task unless the planner explains why they need to be split.
- Send simple, checkable jobs to a low-cost worker. Send jobs that need judgment or final wording to a worker suited to that work, with the same clear limits.
- For each low-cost mechanical job, govkit saves a structured record of the assignment before work starts and checks the return against it. The existing approval and review steps stay the same.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Simple job | Low-cost worker | Fix blank search so it returns no results. Edit the search code and its test. Run one short check with a stated result. |
| Job that needs judgment | Worker suited to the job | Rewrite the setup section so a new user knows when they need an account. Edit only the guide. A reviewer compares it with what a new user sees. The strong architect writes final wording. |
| Hand-off | One record per mechanical task | Govkit saves the task, the file lists, the check, the expected result, and the starting file state. That record is the manifest; there's no separate one for the whole plan. |
| Return | Before counting a pass | If the task terms changed, the worker left an edit outside the list, or govkit can't check, keep the work and flag the problem. No automatic retry or cleanup. |
| Trial | Disposable local project | Check whether a low-cost worker can return code and a passing direct test without planner repair. One pilot, then three counted runs if setup works. At most six launches and US$2 in total. |

### Simpler alternatives considered

- We could check only that the assignment wording stayed the same. That would miss edits outside the allowed files.
- We could just name files in the instructions. That would leave it unclear which files the worker may edit and which are there for context.

### Risks and assumptions

- Assumes: the existing hand-off can save and check these terms without changing delivery review (checked: read the current hand-off and approval code; still to be tested in use).
- Risk: a worker can make and undo an edit before the check → govkit checks the changes left behind; this isn't a sandbox or a record of every edit.
- Risk: a worker can weaken what a test covers without changing its command → keep the expected result fixed, reject a substitute check, and still have the reviewer judge whether the evidence shows the right behavior.
- Risk: a direct test can pass while something else breaks → keep the normal project checks and independent review.
- Risk: the new instructions make the kit longer → cut repeated wording first and show any increase when asking you to accept the change.

### The ratings

- Risk: high: A weak task boundary could accept unauthorized tracked edits or evidence for a different proof without making the mistake visible.
- Openness: middle: There is a real choice between recording only the handed task and also measuring its net edit boundary at return.
- Reach: high: The contract links all task-writing approval paths, plan validation, worker selection, hand-over records and return evidence.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 23210 words now, 23153 words planned (−57 words, −0.2%)
- govkit/records/plan.md: 2151 words now, 2125 words planned (−26 words, −1.2%)
- govkit/cards/execute.md: 345 words now, 314 words planned (−31 words, −9.0%)

Removed to pay for it:
- govkit/records/plan.md: "A task states outcomes." (4 words)
- govkit/records/plan.md: "Read: the files read to write the task: the code, the tests and the texts it changes, and any test, card or rule that today says the opposite." (28 words)
- govkit/records/plan.md: "the file is written the same way as in Read, or (no file)." (13 words)
- govkit/records/plan.md: "Read: <the files read to write the task: … and any test, card or rule that today says the opposite>" (28 words)
- govkit/records/plan.md: "The test is what it costs in money and in the planning session's context: will the tasks crowd that context, or is starting a worker for one small correction wasteful." (30 words)
- govkit/cards/execute.md: "Use the fewest workers." (4 words)
- govkit/cards/execute.md: "Hand tasks sequentially … and hand the next group when the last one is back." (42 words)

### Actions that need your yes

1. Create and use a disposable test project inside this change's folder, then remove only that test project and the test files created for it. No other projects, Windows hosts, installation, publishing, or live systems.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
- parseparts-in-govkit-bin-lib-plan-mjs-tr-20261210 · parseParts in govkit/bin/lib/plan.mjs treats backticked CLI commands in Parts affected as repository folder paths (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-live-check-standard-asks-that-a-live-20261208 · The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)
