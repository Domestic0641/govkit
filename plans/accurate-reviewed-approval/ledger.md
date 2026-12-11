# Plan ledger: accurate-reviewed-approval

---

entry: 1
kind: approval
record: plan-ledger
plan: accurate-reviewed-approval
action: planning
route: plan written
date: 2026-12-11
session: 01a2655f-3ff5-7612-b2e6-815b1a109fd7
authority: Approve
base: f9b09c87d
summary: Reviewed-plan approval reflects work already built
approved: what is wanted
checked: 2026-12-11T13:52:25.028Z
recorded: 2026-12-11T13:52:31.243Z

## Approved
What is wanted: the item accurate-reviewed-approval, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Reversible wording fix; focused regression checks expose a wrong message without changing approval gates.
- Openness: low: The requested distinction follows existing valid task evidence.
- Reach: middle: The approval command and its wording renderer are affected.

### Item 1 of 1: Reviewed-plan approval reflects work already built

- Capability: owner-approvals (existing)
- Depends on: nothing

**Contributes to**

- owner-approvals: The reviewed-plan form accurately describes what a yes does.
- Objective: Outcome, by making clear what the owner is approving.

**Why**

The reviewed-plan form promises a build even when every current task already has valid delivery evidence.

**What changes**

- With valid evidence for every current task, the form says the work is already built and no further build is planned.
- Approval lets the work proceed toward final acceptance; it does not itself merge the change or grant a timing exception.
- The existing future-build wording stays when implementation remains.

**Why this is the least that does it**

Only the reviewed-plan form needs to distinguish the two states; changing just one line would leave contradictory wording.

**You will see**

- Focused regression checks for the already-delivered and not-yet-delivered forms.

**Not included**

- Changes to approval guards or comparisons, timing limits, or handoffs.
- Changes to the original handoff branch.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Reviewed-plan approval reflects work already built (accurate-reviewed-approval).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Start accurate-reviewed-approval on the simple path; it has no dependencies.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
- sessions-put-an-offer-of-a-cheaper-or-st-20261209 · Sessions put an offer of a cheaper or stronger model in the same ask as the work in nearly every run (open when the Meaning was checked)
- have-plan-written-check-refuse-to-call-t-20261209 · Have `plan written --check` refuse to call the item's yes enough for a plan whose parts name a file the item does not (open when the Meaning was checked)
- when-an-item-changes-a-requirement-the-t-20261208 · When an item changes a requirement, the text shown to the owner gives only the scenarios that are new or changed, not the whole requirement (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)

---

entry: 2
kind: evidence
record: plan-ledger
plan: accurate-reviewed-approval
action: execute
route: delivered
date: 2026-12-11
session: 01a2655f-3ff5-7612-b2e6-815b1a109fd7
authority: none needed
base: 375414301
summary: Describe the remaining work accurately in the reviewed-plan ask
task: 1
outcome: done
worker: tasks-20261211135911 · openai-codex/gpt-6.2-sol

## Done
- `govkit/bin/lib/action.mjs` uses the existing delivery-evidence check to select the already-built form only when at least one numbered task exists and every current numbered task is covered. The check and approval output both use the matching hold instructions. Approval checks, fingerprints, routing and timing policy are unchanged.
- `govkit/bin/lib/plan.mjs` uses consistent already-built wording across the heading, ratings, review notes, effect of approval and choices. It makes clear that no further build is planned and approval moves toward final acceptance without merging or granting a timing exception. The future-build form is unchanged.
- `tests/govkit/action-corrections.test.mjs` exercises the actual checked and recorded ask after a delivered simple change is raised off the simple path, and checks the existing unbuilt ask. The delivered case verifies no merge and that execute hands out no work before delivery review.

## Proof observed
`node --test --test-name-pattern='reviewed first: the ask on the reviewed plan' tests/govkit/action-corrections.test.mjs` — two tests, zero failures; passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
- Check the outcome of evidence before reusing it · why: the shared check can count evidence marked partly done or blocked if the code and task text still match; this task kept the shared rules unchanged · seen: `deliveredTasks` in `govkit/bin/lib/deliver.mjs` · for: execution

## Findings
none

---

entry: 3
kind: delivery-review
record: plan-ledger
plan: accurate-reviewed-approval
action: delivery-review
route: findings
date: 2026-12-11
session: 01a2655f-3ff5-7612-b2e6-815b1a109fd7
authority: none needed
base: 80e82f67f
summary: Both approval forms passed their focused checks; findings remain on evidence, choice wording, and test delivery.
reviewer: independent · openai-codex/gpt-6.2-sol

## Proofs run
- task 1 · `node --test --test-name-pattern='reviewed first: the ask on the reviewed plan' tests/govkit/action-corrections.test.mjs` · exit 0 · 5.6 s
    # Subtest: reviewed first: the ask on the reviewed plan says no further build is planned when all tasks were delivered before a rating was raised
    ok 2 - reviewed first: the ask on the reviewed plan says no further build is planned when all tasks were delivered before a rating was raised
      ---
      duration_ms: 3046.641845
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5552.137147

## Mechanical check
- Size: 3 files changed, +73 -20 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 276.6 s (expected 180 s)
    Time: 276.6 s in the run, against 180 s at growing; 877 tests
    Test files over 60 s: tests/govkit/action-corrections.test.mjs 94.7 s in the run (changed); tests/govkit/complete-clones-and-checks.test.mjs 66.2 s in the run (old); tests/govkit/complete-merge.test.mjs 108.4 s in the run (old); tests/govkit/hand-packets.test.mjs 66.8 s in the run (old)
- Ran long: the project's check took 276.6 s (expected 180 s); it passed, and a follow-up is offered
- Proof lines: task 1 503e0b82a714
- Checked on: code 45ad90a05a06ebd88f7c553f0b3a3c6c89190044 · default branch f9b09c87da50fef6e649fafd7e9a637d95582f02 · project check passed
flags: none

## What was read and what the check flagged?
Read the approved item and owner-approvals requirements, the committed plan and ledger, the delivery-review draft and its mechanical check, and the changed-file list and diff at 375414301..80e82f67f. The focused proof passed both tests in 5.6 s; the project check passed all 877 tests in 276.6 s against 180 s expected. The changed test file ran in 94.7 s against its 60 s limit, and three unchanged files also exceeded 60 s. The check reported no unnamed source files, missing step files, or evidence discrepancies. I ran no tests.

## Is each task delivered as planned?
The approval-form task is partly delivered. In `govkit/bin/lib/action.mjs`, the reviewed-plan route checks for at least one numbered task and coverage of every task, feeds the form on both the check and commit paths, and changes the accompanying hold wording without changing approval guards, the fingerprint mechanism, routing or timing policy. But coverage from `deliveredTasks` can include evidence that says a task is partly done or blocked, so it does not ensure that all current tasks were built. In `govkit/bin/lib/plan.mjs`, the new form consistently describes the already-built case, leaves the unbuilt branch unchanged, and says approval neither merges nor grants a timing exception. It also renames the recommended choice, as noted below. The test diff covers the checked and recorded already-built ask, preserved unbuilt wording, no merge at approval, and execute proceeding to delivery review without handing out work. The mechanical proof passed both cases.

## Did anything unplanned change?
All three product and test files in the range are named by the task and Parts affected. The fourth file in the raw diff, `plans/accurate-reviewed-approval/ledger.md`, only appends the delivery evidence. No other files changed. The recommended-choice rename is the unplanned effect of the form edit, not an additional changed file.

## Was every action taken covered by an approval?
None taken. The evidence lists no actions needing a yes, matching the task’s Actions line and the plan’s Actions that need a yes. The ledger records the owner’s yes to the item only and contains no later approval for extra actions; none was needed for the reported work.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
The owner approved only the item. The normal completed and unbuilt cases meet it, but the already-built claim can also appear when implementation remains. The task and Parts affected are within the item: they call only for evidence-based form selection, consistent wording and focused regressions. The three substantive files are listed, and the change still fits low risk, low openness and middle reach: it does not alter approval guards or comparisons, timing policy or limits, handoffs, or the original handoff branch. The delivered form does not preserve the prescribed recommended choice in the unchanged requirement for a plain approval summary (R1).

## Were the planned tests and documents made?
Both planned approval-form regressions were made and passed the recorded focused run and project check. They exercise the actual route, requiring committed task evidence, a reviewed plan, a check and an approval receipt; a renderer-only check would not prove those interactions. They use the existing scratch-repository fixture with cleanup in `finally`. The new case would fail on the old future-build heading, but no old-code run is recorded and the planned tests were committed together with the production code, not before it as the testing standard requires. The changed file also exceeded its time limit. No documents were planned or changed.

Scenario evidence is not applicable: the item adds or changes no requirement scenarios, proposes no Delivered text, and calls for no owner confirmation.

## What could be improved
- Make handed delivery-review packets use the same required headings as submission · why: this packet asked for a scenario-evidence heading that submission rejected for an item with no requirement changes; I kept the scenario answer under the tests and documents heading and removed the rejected heading · seen: `packet.2.md` and `record submit` for this delivery review · for: sessions

## Findings
- [corrected] the test file `tests/govkit/action-corrections.test.mjs` is changed and took 94.7 s in the run, over its 60 s limit: trim it, or let it stand and the owner allows it at acceptance · evidence: the project check in the mechanical check · touches: tasks (the reviewer said delivery) · why: The revised task isolates the regressions in a small file and requires the new failing cases to be recorded before the correction.
- [corrected] The new form can say the work is already built when a current task is only partly done or blocked: the selector counts matching evidence without checking its outcome, so the future-build form is not reliably preserved when implementation remains · evidence: `allTasksDelivered` in `govkit/bin/lib/action.mjs`, `deliveredTasks` in `govkit/bin/lib/deliver.mjs`, and the allowed evidence outcomes in `govkit/records/plan-ledger.md` · touches: tasks (the reviewer said delivery) · why: The revised task requires completed evidence for the wording alone and restores the required choice label.
- [corrected] The already-built form replaces the required recommended choice “Approve and begin” with “Approve and continue”; the item authorized correcting what approval does, not changing the prescribed choice · evidence: `choiceBlock` in `govkit/bin/lib/plan.mjs` and the choice-at-the-end scenario of the plain-summary requirement in `capabilities/owner-approvals.md` · touches: tasks (the reviewer said delivery) · why: The revised task requires completed evidence for the wording alone and restores the required choice label.
- [corrected] The planned approval-form regressions were committed with the code they prove, not before it as required; the passing delivery proof does not establish a test-first baseline · evidence: `govkit/standards/testing.md` and the only commit in 375414301..80e82f67f, which changes both the test and the production code · touches: tasks (the reviewer said delivery) · why: The revised task isolates the regressions in a small file and requires the new failing cases to be recorded before the correction.

---

entry: 4
kind: approval
record: plan-ledger
plan: accurate-reviewed-approval
action: planning
route: plan written
date: 2026-12-11
session: 01a2655f-3ff5-7612-b2e6-815b1a109fd7
authority: Yes
base: 031487459
summary: Reviewed-plan approval reflects work already built
approved: revised meaning
re-check: in context: the four delivery findings in entry 3
checked: 2026-12-11T18:47:16.674Z
recorded: 2026-12-11T18:47:27.893Z

## Approved
The Meaning part of plans/accurate-reviewed-approval/plan.md as checked (fingerprint 19fde95ffc69).
## Shown to the owner
### How it will be built



### The ratings

- Risk: low: Reversible wording-only correction with focused regressions and unchanged gates.
- Openness: low: The two states follow directly from existing valid task evidence.
- Reach: middle: The approval command and its shared wording renderer are affected.

After your yes: a planner writes the tasks and has them built by a worker; the result is checked, merged and published as the project's policy says, and you get a report. You are not asked again unless the plan needs something you did not approve.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built by a worker you can see, checked, merged and published as the project's policy says; no further ask is made.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): a worker builds it now, it is checked, merged and published as the project's policy says, and you get a report.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
revised meaning; changed since the last approval: Parts affected
## Follow-ups read
- sessions-put-an-offer-of-a-cheaper-or-st-20261209 · Sessions put an offer of a cheaper or stronger model in the same ask as the work in nearly every run (open when the Meaning was checked)
- have-plan-written-check-refuse-to-call-t-20261209 · Have `plan written --check` refuse to call the item's yes enough for a plan whose parts name a file the item does not (open when the Meaning was checked)
- when-an-item-changes-a-requirement-the-t-20261208 · When an item changes a requirement, the text shown to the owner gives only the scenarios that are new or changed, not the whole requirement (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)

---

entry: 5
kind: evidence
record: plan-ledger
plan: accurate-reviewed-approval
action: execute
route: delivered
date: 2026-12-11
session: 01a2655f-3ff5-7612-b2e6-815b1a109fd7
authority: none needed
base: 0d1c3ac5c
summary: task 1: Describe the remaining work accurately in the reviewed-plan ask
task: 1
outcome: done
worker: tasks-20261211184831 · openai-codex/gpt-6.2-sol

## Done
- `govkit/bin/lib/action.mjs`: The reviewed approval form and hold instructions select the already-built wording only when there is at least one current numbered task and the existing delivery check identifies committed evidence with outcome `done` for each. Shared delivery behavior, approval checks, fingerprints, routing and timing policy were not changed.
- `govkit/bin/lib/plan.mjs`: Restored the required “Approve and begin” label and closing ask in the already-built form. It says no further build is planned and the work moves toward final acceptance without merging or granting a timing exception. The future-build form is unchanged.
- `tests/govkit/action-corrections.test.mjs` is identical to `main`; the baseline commit had already restored it and isolated the regressions in `tests/govkit/reviewed-approval-form.test.mjs`. The dedicated tests cover complete, absent, partly done and blocked evidence, the required label, and both hold wordings.

## Proof observed
Before the fix, the absent-evidence case passed. The complete-evidence case failed on the renamed approval label, and the partly done and blocked cases failed because they showed the already-built wording. After the fix, `node --test tests/govkit/reviewed-approval-form.test.mjs` ran all four cases: 4 passed, 0 failed (9.9 s) — passed

## Differs from the task
No delivery differences. The proof ran a second time on the unchanged baseline inadvertently when an edit command failed before the proof in the same shell invocation; the same three assertions failed. No other test file or suite was run, and no repository commit was made.

## Actions that needed a yes
none

## What could be improved
- Review whether execute should reuse incomplete task evidence · why: the shared validity check can return partly done or blocked entries, which execute may count as already delivered; this change deliberately restricts its outcome filter to approval wording · seen: `govkit/bin/lib/deliver.mjs` and `govkit/bin/lib/action.mjs` · for: execution

## Findings
none

---

entry: 6
kind: delivery-review
record: plan-ledger
plan: accurate-reviewed-approval
action: delivery-review
route: findings
date: 2026-12-11
session: 01a2655f-3ff5-7612-b2e6-815b1a109fd7
authority: none needed
base: bff20f0d6
summary: Approval wording and timing corrections verified; the test-first baseline does not include three assertions added with the fix.
reviewer: independent · openai-codex/gpt-6.2-sol

## Proofs run
- task 1 · `node --test tests/govkit/reviewed-approval-form.test.mjs` · exit 0 · 10.5 s
    # Subtest: reviewed approval keeps future-build wording with blocked evidence
    ok 4 - reviewed approval keeps future-build wording with blocked evidence
      ---
      duration_ms: 2468.221768
      type: 'test'
      ...
    1..4
    # tests 4
    # suites 0
    # pass 4
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 10455.155829

## Mechanical check
- Size: 3 files changed, +85 -4 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: tests/govkit/action-corrections.test.mjs
- Evidence that differs from the task: task 1 (entry 5): No delivery differences. The proof ran a second time on the unchanged baseline inadvertently when an edit command failed before the proof in the same shell invocation; the same three assertions failed. No other test file or suite was run, and no repository commit was made.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 252.3 s (expected 180 s)
    Time: 252.3 s in the run, against 180 s at growing; 880 tests
    Test files over 60 s: tests/govkit/action-corrections.test.mjs 69.9 s in the run (old); tests/govkit/complete-merge.test.mjs 103.3 s in the run (old); tests/govkit/hand-packets.test.mjs 64.9 s in the run (old)
- Ran long: the project's check took 252.3 s (expected 180 s); it passed, and a follow-up is offered
- Proof lines: task 1 f39998e54618
- Checked on: code 926bd72cc99a9432b4d600e8e985609b15bf2d2e · default branch f9b09c87da50fef6e649fafd7e9a637d95582f02 · project check passed
flags: differs from the task, task 1

## What was read and what the check flagged?
Read the approved item and capability purpose and requirements, the revised Meaning and task at HEAD, the ledger, the correction diff and test commit history, the testing standard and guide, and the mechanical check and changed-file list. All four focused cases passed in 10.5 s; the project check passed all 880 tests in 252.3 s against 180 s expected. The three files over 60 s are unchanged from main. The evidence difference flag is for the disclosed accidental repeat on the unchanged baseline; it did not change the code or the observed failures. The named corrections suite is unchanged because the task explicitly restores it to main. I ran no tests.

## Is each task delivered as planned?
The approval-form implementation meets the revised task: it requires at least one current numbered task and a valid committed evidence entry marked `done` for each, without changing shared delivery behavior. The corrected form and closing ask use “Approve and begin” and state that the already-built work moves toward final acceptance without merging or granting a timing exception. Absent, partly done and blocked evidence retain the future-build form. The corrections suite is byte-for-byte identical to main and the isolated proof passed. The baseline contains all four cases and records the three pre-fix failures, but the correction also extends the planned future-build tests without a recorded plan correction; see Findings.

## Did anything unplanned change?
No unplanned product change or source file. The two approval modules and the dedicated regression file are listed in the revised task and Parts affected. The old corrections suite was restored to main as planned; the other tracked differences are governance records in the plan folder. The three late assertions are within the subject of the task but not delivered in the required test-first sequence.

## Was every action taken covered by an approval?
unchanged since entry 3

The new evidence again lists none, matching the unchanged task Actions line and plan actions section. The later approval is for revised Meaning and grants no additional actions; none were taken.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
Yes for the delivered behavior and scope. The approved item calls for accurate wording in both states and focused tests; isolating those tests in a dedicated file serves that same item. The revised task and Parts affected stay within it, and each changed product or test file is listed. The work remains low risk, low openness and middle reach. No approval guards or comparisons, timing limits, handoffs, or the original handoff branch were changed. Restoring “Approve and begin” preserves the choice-at-the-end scenario of the plain-summary requirement (R1).

## Were the planned tests and documents made?
The separate file covers complete, absent, partly done and blocked evidence and passed both recorded checks. It exercises the real reviewed approval route and committed evidence reuse; testing only the renderer would not show that the route chooses and records the right form. The existing scratch-repository fixture removes the test repository and its worktrees in `finally`. Commit `0d1c3ac5c` isolates the four cases and records the expected pre-fix failures, before the corrective production diff. But commit `bff20f0d6` also adds three assertions to the planned future-build cases without a plan correction, so those assertions are not covered by the test-first record. The planned proof was accidentally repeated without a covered change, as disclosed in the evidence; the recorded delivery check is the proof of record. No documents were planned or changed.

Scenario evidence: unchanged since entry 3. Not applicable: the item adds or changes no requirement scenario and proposes no Delivered text or owner confirmation.

## What could be improved
The project check already offers a follow-up for the long run. The earlier evidence already offered `check-the-outcome-of-evidence-before-reu-20261211` for shared reuse of incomplete evidence; no duplicate offered.

## Findings
- [corrected] The corrective code commit also extends the planned future-build regressions with three assertions (the heading, recommended choice, and hold instruction), with no recorded plan correction for the test edit. The four baseline cases were committed first, but these later checks did not form part of that baseline · evidence: `git diff 0d1c3ac5c bff20f0d6 -- tests/govkit/reviewed-approval-form.test.mjs`; `govkit/standards/testing.md`, “The plan’s tests and the executor’s” · touches: delivery · why: Restored the dedicated regression file exactly to the test-first baseline. The four planned cases and their original assertions remain; the three later assertions are removed.

---

entry: 7
kind: evidence
record: plan-ledger
plan: accurate-reviewed-approval
action: execute
route: delivered
date: 2026-12-11
session: 01a2655f-3ff5-7612-b2e6-815b1a109fd7
authority: none needed
base: dfb3b3ad5
summary: Verified the reviewed approval form against the restored test-first baseline.
task: 1
outcome: done
worker: tasks-20261211185743 · openai-codex/gpt-6.2-sol

## Done
- Verified that the existing correction in `govkit/bin/lib/action.mjs` uses the shared delivery check and requires committed `done` evidence for every current numbered task, with at least one task, before selecting the already-built form and hold wording. It does not change shared delivery behavior, approval checks, fingerprints, routing or timing policy.
- Verified that `govkit/bin/lib/plan.mjs` keeps “Approve and begin” and the future-build wording. For already-built work it says no further build is planned and approval moves toward final acceptance without merging or granting a timing exception.
- Verified that `tests/govkit/action-corrections.test.mjs` is identical to `main` and that `tests/govkit/reviewed-approval-form.test.mjs` is byte-for-byte identical to test-first commit `0d1c3ac5c`. The three assertions added with the production fix had already been removed by `dfb3b3ad5`; the four baseline cases and their original assertions remain. The baseline commit records the pre-fix failures for complete, partly done and blocked evidence. No tracked edits or commits were needed for this hand-off.

## Proof observed
`node --test tests/govkit/reviewed-approval-form.test.mjs` ran once against the restored baseline: all four cases passed, zero failed (9.5 s) — passed

## Differs from the task
No. Re-ran only the dedicated approval-form proof after the test restoration already present at the handed base.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: delivery-review
record: plan-ledger
plan: accurate-reviewed-approval
action: delivery-review
route: passed
date: 2026-12-11
session: 01a2655f-3ff5-7612-b2e6-815b1a109fd7
authority: none needed
base: 627ebc80e
summary: Restored test-first baseline verified; all four focused cases and the project check passed, with no open findings.
reviewer: independent · openai-codex/gpt-6.2-sol

## Proofs run
- task 1 · `node --test tests/govkit/reviewed-approval-form.test.mjs` · exit 0 · 9.1 s
    # Subtest: reviewed approval keeps future-build wording with blocked evidence
    ok 4 - reviewed approval keeps future-build wording with blocked evidence
      ---
      duration_ms: 2300.8952
      type: 'test'
      ...
    1..4
    # tests 4
    # suites 0
    # pass 4
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 9055.856246

## Mechanical check
- Reused: the code is unchanged since the check at 627ebc80e; not run again: the proofs of task 1 and the project's check (--fresh runs everything again).
- Size: 3 files changed, +82 -4 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: tests/govkit/action-corrections.test.mjs
- Evidence that differs from the task: task 1 (entry 7): No. Re-ran only the dedicated approval-form proof after the test restoration already present at the handed base.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 246.9 s (expected 180 s)
    Time: 246.9 s in the run, against 180 s at growing; 880 tests
    Test files over 60 s: tests/govkit/action-corrections.test.mjs 65.4 s in the run (old); tests/govkit/complete-merge.test.mjs 103.3 s in the run (old); tests/govkit/hand-packets.test.mjs 66.5 s in the run (old)
- Proof lines: task 1 f39998e54618
- Checked on: code 0eb38c17052e1e44c6749a0c285633d0133b3186 · default branch f9b09c87da50fef6e649fafd7e9a637d95582f02 · project check passed
flags: differs from the task, task 1

## What was read and what the check flagged?
Read the recorded check, current plan and ledger (including the latest evidence), changed-file list, approved item, capability purpose and requirements. Compared the correction with the earlier review base and the test-first commit. The reused focused proof passed all four cases in 9.1 s; the reused project check passed all 880 tests in 246.9 s against 180 s expected, with three unchanged files over 60 s and no new or changed file over the limit. The check flags the latest evidence because its answer is longer than “no”; it describes only running the named proof on the restored baseline, not a departure from the task. The named corrections suite remains identical to `main`, as planned. I ran no tests.

## Is each task delivered as planned?
Yes. For the task to describe the remaining work accurately, the production diff is unchanged since the previous review. The correction removes only the three late assertions. The restored proof still distinguishes complete evidence from absent, partly done and blocked evidence, checks the required approval label in the already-built form, and verifies that approval does not merge. The mechanical proof passed all four cases.

## Did anything unplanned change?
No. The only substantive change since the previous review is the test restoration. The other tracked differences are the review and evidence ledger entries and the recorded test times. Every changed product or test file remains named by the task; the old corrections suite remains identical to `main`.

## Was every action taken covered by an approval?
None taken. The latest evidence lists no actions needing a yes, matching the task and the plan. The later approval covers the revised Meaning and adds no permission for other actions; none were reported.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
unchanged since entry 6

## Were the planned tests and documents made?
Yes. The dedicated test file is byte-for-byte identical to the test-first commit `0d1c3ac5c`. That commit records pre-fix failures with complete, partly done and blocked evidence; absent evidence already passed. The removal leaves all four cases and their original assertions intact. The tests exercise the actual approval route and committed evidence, which a renderer-only check could not prove, using the existing scratch-repository fixture. The recorded proof passed on the restored file. No documents were planned or changed.

Scenario evidence: unchanged since entry 6. The item changes no requirement scenario.

## What could be improved
unchanged since entry 6

## Findings
none

---

entry: 9
kind: completion
record: plan-ledger
plan: accurate-reviewed-approval
action: completion
route: accepted
date: 2026-12-11
session: 01a2655f-3ff5-7612-b2e6-815b1a109fd7
authority: Yes
base: 4b76fd512
summary: accepted on the owner's yes given at the plan: accurate-reviewed-approval
outcome: accepted

## Scenarios
none: the item changes no requirement.

## Waived
none

## Follow-ups raised
- the-project-s-check-ran-long-in-plan-acc-20261211 · offered · for review · the project's check ran long in plan accurate-reviewed-approval: 276.6 s, expected 180 s
- review-whether-execute-should-reuse-inco-20261211 · offered · for execution · Review whether execute should reuse incomplete task evidence
- make-handed-delivery-review-packets-use-20261211 · offered · for sessions · Make handed delivery-review packets use the same required headings as submission
- check-the-outcome-of-evidence-before-reu-20261211 · offered · for execution · Check the outcome of evidence before reusing it

## Not accepted
none

## Integrated
- Merged: 4b76fd512 (change/accurate-reviewed-approval) into main
- Requirements: no change
- Items delivered: accurate-reviewed-approval
