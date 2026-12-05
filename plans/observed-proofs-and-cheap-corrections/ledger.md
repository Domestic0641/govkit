# Plan ledger: observed-proofs-and-cheap-corrections

---

entry: 1
kind: approval
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: planning
route: plan written
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: Approve
base: e858f17f6
summary: The meaning of observed-proofs-and-cheap-corrections: what changes where for the four items, the constitution wording, independent first reviews, and a budget of $6 as the kit prints it.
approved: meaning

## Approved
The Meaning of plan observed-proofs-and-cheap-corrections at this commit, for items shown-summary-checked, corrections-cost-their-worth, asks-and-task-writing and proofs-observed-by-review.

## Shown to the owner
**The plan's meaning: how the four items are built.**

**1. Summary checked**
- The check fingerprints the whole approval entry, not just its summary, and prints the summary for me to show you.
- The route adds only your words and a `checked:` time.
- `govkit open` will say "check first" on its last line.

**2. Corrections**
- A new planning route, "delivery corrected", sends a delivery-only fix straight to execute. It's allowed only while the plan is unchanged since its review.
- A Meaning change that is only wording or an implementation detail can be written with a reason instead of your words. The reason is recorded, and the re-review checks it.
- Once a fresh review of a kind is on the branch, later ones of that kind may be made in my context.
- "Effectively new" (over half the meaning replaced) stays my judgment, under the existing clause 14. The kit doesn't measure it.

**3. Proofs**
- The delivery review entry gets a "Proofs run" section: the command, exit code and last lines for each task.
- Each run is stopped at 2 minutes.
- The plan review rejects suite-sized proofs.

**4. Card rules**
- The always-on rule on speaking with you gains the one-word-yes rule.
- Checking an early Meaning prints the "read the code first" step.

**Constitution:** clauses 11, 12 and 13 get the wording you approved.

**Review:** the first plan review and first delivery review go to fresh workers.

**Budget:** $6 as the kit prints it, about $10 true, since the kit leaves out cache-write tokens. Work stops for you at $9 printed.

**Left out:** wording fixes to approved items and purposes stay yours to make.

Options: approve (recommended) / revise / withdraw. Say yes to approve this meaning; I then write the tasks and send the plan to its first review.

## What changed
first approval

## Follow-ups read
- text-shown-to-the-owner-is-structured-in-20261205: applied to this summary; left open
- fold-the-constitution-into-the-capabilit-20261205: left
- The follow-ups taken up by the items are as the intent approval records; no other open follow-up bears on these items.

---

entry: 2
kind: plan-review
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: plan-review
route: findings
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: 64f69d578
summary: Not ready to pass: the meaning delivers the four items and its code paths are feasible, but the tasks leave out surfaces the meaning touches (existing tests that pin the reversed behaviour, the completion guard on offered follow-ups, the baseline and record of `--unchanged`, the re-review text on the review cards), and the constitution's definition of a small edit would contradict the new clauses 11 and 12. Eight open findings: seven on the tasks, one for the owner.
reviewer: independent · claude-bridge/claude-fable-5-2
meaning-unchanged: yes

## Read together
- Purposes: owner-approvals, Success: the owner "never finds recorded as approved something they did not see"; work-contexts, Success: "the reviews find what the author missed".
- Wanted items: the four item files in the packet, each scenario read against the Measured by lines (27 scenarios, 27 lines, one each). The exception in asks-and-task-writing ("except at completion, where one yes accepts the change, merges it and keeps every follow-up offered") and the scenario in corrections-cost-their-worth "When a re-review finds that such a correction did change the protected meaning, then it is a finding, and the owner is asked" were relied on most.
- Research: report #6 (outcome `answered`, base e858f17f6), its question 1 (a), (b), (e), question 3 item 4, and its "Not checked" list (complete.mjs not traced; govkit/standards not read).
- Meaning: the "what changes where" table, the five decisions, and Leaves out.
- Tasks: the three tasks, the six planned tests and the two documentation texts.
- Also read at 64f69d578: `govkit/bin/lib/action.mjs` 25-140 and 280-520, `plan.mjs` 386-479, `hand.mjs` 93-110 and 250-320, `records.mjs` 89-119, `complete.mjs` 165-166, the planning, execute, plan-review, delivery-review and completion cards, the plan-ledger and governance-ledger templates, the rules `independent-review` and `always`, constitution clauses 11 to 14 and its definitions, `govkit/docs/action-command.md` 100-130, `govkit/docs/hand-over.md` 51-110, `tests/govkit/check-route.test.mjs`, `govkit.yaml`, the governance-ledger approval (records branch, entry 4) and the plan ledger's approval (entry 1).

## Research sufficient
By decision and claim:
- The guard covers the whole approval entry: rests on #6, question 1 (a) (the fingerprint leaves approval entries out, action.mjs:457-464). Supported. The report also says they are left out on purpose, because they are written after the answer; the meaning reverses that order, which is consistent, but the report did not list the tests that assert the old order (see Research covers).
- `delivery corrected` as a planning route to execute: rests on #6, question 3 item 4. Supported, and checked here: `nextOf` (action.mjs:135-136) follows `last.to` for any route but `findings` and `blocked`, so no change to it is needed; `checkReviewedPlan` passes while no `plan written` commit follows the passed review and plan.md is as reviewed.
- A same-context re-review allowed by `checkIndependent`: unsupported by a report (#6 names the independent-review rule as a surface but does not read `checkIndependent`, action.mjs:303-317). Checked here: the committed ledger holds `reviewer: independent · <model>` (written by `handWait`, hand.mjs:316), so the test is feasible.
- The delivery reviewer runs the proofs, two minutes each: rests on #6, question 3 items 1 to 3, which show a Proof line cannot be run by a command. Supported.
- A wording-only Meaning correction with `--unchanged`: unsupported. No report says where the reason is recorded, what `approvedMeaning` and `meaningUnchanged` compare with afterwards, or what the plan-review card's "Blocked if … the Meaning has changed since its approval" does with it (finding 3).
- "At completion one yes covers acceptance, merge and offered follow-ups": unsupported. #6 lists `complete.mjs` under "Not checked"; it refuses `accepted` while a follow-up is `offered` (finding 2).
- Task writing (the step printed with the early-Meaning message): rests on #6, question 1 (e). Supported.
- Constitution wording: rests on the owner's approval (governance ledger entry 4), not on research; the definitions section was not read for it (finding 6).
Questions that should have been asked and were not: which existing tests assert the behaviour this change reverses; what the completion route and the follow-ups rule do with offered follow-ups; what every reader of "the approved Meaning" compares after a Meaning is written without the owner.
No report relied on has an outcome other than `answered`; the command flagged none as older than its sources (64f69d578 adds only the plan and its ledger to #6's base).

## Research covers
Checked by reading the code and files listed under Read together and by searching `tests/govkit` and `govkit/bin` for the texts the tasks change. Surfaces the meaning touches that report #6 missed:
- `tests/govkit/check-route.test.mjs` 107-110 ("the approval entry is written after the answer: editing it is not a change of what was shown") and 128-138 (an early Meaning checked "with … the approval entry unfilled", then filled after the check): both assert the order task 1 reverses.
- `tests/govkit/open.test.mjs:62` (the last line of `open`) and `tests/govkit/render.test.mjs:46` (the open-stage routes of planning are exactly `plan written, withdrawn, blocked, findings`).
- `govkit/bin/lib/complete.mjs:165-166` (`follow-ups-offered`), `govkit/rules/follow-ups.md` ("`completion` does not ask for acceptance while a follow-up this change raised is still `offered`") and the completion card's `accept` Ask.
- `govkit/cards/plan-review.md` step 1 ("Blocked if: … the Meaning has changed since its approval") and the `meaning-unchanged` line the command writes (action.mjs:437-438).
- `govkit/constitution.md` 78-82, the definition of a small, bounded, low-risk edit.
- `govkit/bin/lib/hand.mjs:104-105`: a task worker's packet carries only the Meaning labels its Realizes line names.
- `govkit/bin/lib/inputs.mjs`: `start plan-review` and `start delivery-review` print no earlier findings and no diff; only a handed re-review gets them (`reviewInputs`, hand.mjs).
- `govkit.yaml`: the completion check does not run `action.test.mjs`, `open.test.mjs`, `hand.test.mjs` or `complete.test.mjs`.

## Meaning sound
The meaning delivers the four items and serves both purposes; each table row maps to a requirement, and the decisions keep the code change small (no change to the default findings route or to `nextOf`). Nothing in it could go. What is missing is in the findings: the completion surfaces for the one-yes ask (finding 2), the baseline after `--unchanged` (finding 3) and the constitution's definition (finding 6).
One thing the owner approved and the review only notes: a Meaning written with `--unchanged` is judged by a re-review made in the planner's own context, so the author checks its own claim that the meaning did not change. The items say both things, so this is as approved; the written reason in the ledger is the only trace a later reader has, which makes finding 3 matter.
Scenarios: each can be accepted against, but several cannot be observed in this change as worded, because `bin/govkit` runs the kit as on main: this change's own approval gets no `checked:` line, its delivery review has no "Proofs run" section, and its reviews follow the old cards (finding 8).

## Tasks faithful
Meaning line → task:
- Summary checked, `route … --check`: task 1. Summary checked, planning card: task 1, though "What comes next holds the recommendation; the route taken is the owner's choice" is in no task (the approval is not rewritten because `route` is a header line left out of the fingerprint; the card text for it is not asked for). Summary checked, `govkit open`: task 1.
- Corrections, `delivery corrected`: task 2. `--unchanged`: task 2, underspecified (finding 3). `checkIndependent`: task 2. Findings rule and the two review cards: task 3 covers the rule; the review cards' re-review text is missing (finding 4).
- Proofs, delivery-review card and template: task 3. Proofs, plan-review card and testing standard: task 3.
- Asks: task 3, the always-on rule only (finding 2, finding 7).
- Task writing: task 1.
- Constitution: task 3, wording as the governance ledger approval records it.
No task realizes nothing. But the Realizes lines name one requirement each, and three requirements are named by none (finding 5).
Proofs: task 1's and task 2's proofs each run named tests and would show the behaviours those tests assert; they would not show that the same files' existing tests still pass, and several will not (finding 1). Task 3's proof (`check-cards.mjs` exits 0, observed here on the unchanged tree: "no problems") shows the schema holds, not that any text was written; that is acceptable for card text, which the delivery review reads, and each proof is one named test set or one short check as the new rule asks.
Can a cheap executor follow each task from the repository alone? Task 1: not fully; it does not say what the check does when the approval entry is not yet written, nor that existing tests must change (finding 1). Task 2: no, for `--unchanged` (finding 3). Task 3: mostly, with `placement.md`; the re-review and completion texts are missing (findings 2, 4). Tasks 1 and 2 both edit `govkit/cards/planning.md`, and all three edit `govkit/records/plan-ledger.md`; one worker at a time makes that workable, in the order 1, 2, 3. All three Where lines hand the task to a worker, so none needs judging as a small edit.

## Requirement changes right
- `change R6` (owner-approvals, "What is recorded as approved is what was shown"): aimed at the right requirement; the three present scenarios are kept in substance and two are added.
- `change R1` (work-contexts, "Fresh workers by default"): aimed at the right requirement; the four present scenarios are kept, with "first" added to the review scenario.
- No `remove`. The four `add`s use names no requirement of either capability holds.
- Reliance: owner-approvals R1 ("the summary is recorded with the approval") and R5 are consistent with the changed R6. R4 ("When the intent is one small item, then the intent and the meaning are approved in one stop") meets the new "one decision per yes" (finding 7). No other wanted item touches R6 or R1: `govkit items` shows only `wanted-items-compatible` outside this plan, and it touches the capability wanted-items. No other plan is open.

## Tests reviewed
- "an approval changed after the check is refused and the check prints its summary" (task 1): protects R6 against the guard leaving the approval out again; a route test on a fixture is the cheapest faithful method. It holds two behaviours and a third (the `checked:` line); acceptable in one fixture, but the test should also cover the check run with no approval entry written, which the plan leaves undefined (finding 1).
- "delivery corrected goes to execute only with the reviewed plan" (task 2): sound. It should assert that `execute` can then be started (the admission in `start`), since that is the point of the route.
- "a re-review may be made in context after an independent review" (task 2): sound, cheapest method.
- "plan written with --unchanged records the reason and needs no owner" (task 2): sound once finding 3 is settled; it should also show the refusal when the plan has no approval yet.
- `node govkit/bin/check-cards.mjs` (task 3): an existing cheap check; sound.
- Missing: nothing more for the card texts, which are not machine contracts. Existing tests that must change are not named (finding 1).
- Follow-up, for the kit (not part of this plan): `govkit.yaml`'s completion check does not run `tests/govkit/action.test.mjs`, where task 2's three tests go, nor `open.test.mjs`, `hand.test.mjs` or `complete.test.mjs`; a regression there is not caught before a merge. What the plan does instead: nothing; the delivery review's proof runs are the only run of those tests.

## Documentation reviewed
- `govkit/docs/action-command.md`, item 5, the replaced sentence: policy the code cannot show (why the approval is tied to the check), for whoever changes the command; true of task 1 as written. No edit needed.
- Same file, "A second exception" paragraph: policy; true only once finding 3 is settled. Edits: replace "The reason is written in the plan ledger" with the sentence naming the entry and line that hold it, once decided. And in the existing "One exception" paragraph, replace "A changed Meaning, or one never approved, is refused `needs-owner` as before." with "A changed Meaning passed without `--unchanged`, or one never approved, is refused `needs-owner` as before."; as it stands that sentence becomes untrue.
- Same file, the `delivery corrected` paragraph: policy; true of task 2. Edit: replace "is refused when the plan changed since its review passed" with "is refused (`plan-moved`) when the plan changed, or was written again, since its review passed".
- `govkit/docs/hand-over.md`, "Independent review": policy; true of task 2. No edit needed.
- Missing: nothing a reader of these two documents needs beyond the edits above; the rule and card texts are task 3's.

## Independence right
The plan's Independent review line says "yes"; nothing to judge.

## Findings
- [corrected] 1. Tasks 1 and 2 reverse behaviour that existing tests assert, and name none of them: `tests/govkit/check-route.test.mjs` 107-110 (an approval edited after the check is accepted) and 128-138 (an early Meaning checked with the approval unfilled, then filled, is accepted), `tests/govkit/open.test.mjs:62` (the last line of `open`), `tests/govkit/render.test.mjs:46` (planning's open-stage routes). `check-route` and `render` are in the completion check, and the single-test proofs will not show the breakage. Task 1 also does not say what `--check` does when the approval entry is not yet written (today it passes and prints "still to write after the owner answers", action.mjs:498, and the early-Meaning message at 476 says "after their answer write the approval entry"); under the new guard that entry must exist at the check or the route will always refuse. Name each test and its new assertion, and state the rule for an unwritten approval · evidence: the files and lines named; govkit.yaml · touches: tasks · touches tasks, as the reviewer read it: the Tests section names each existing test and its new assertion, task 1 makes an unwritten approval a refusal under --check, and task 2 changes render.test.mjs
- [corrected] 2. "At completion one yes accepts, merges and keeps every offered follow-up" is given to the always-on rule only, but three places say the opposite and no task changes them: `govkit/bin/lib/complete.mjs:165-166` refuses `accepted` while a follow-up is `offered`, `govkit/rules/follow-ups.md` says "`completion` does not ask for acceptance while a follow-up this change raised is still `offered`", and the completion card's `accept` Ask says "any follow-ups to confirm. Ask once". Say how the one yes is applied (for example the planner sets each offered follow-up `open` with the owner's words before the route, and the rule and card say so) and add it to a task; the Meaning's Where cell for Asks names only the always-on rule · evidence: complete.mjs:165-166; follow-ups rule, "The owner decides, once"; completion card step 2; report #6 "Not checked" · touches: tasks · touches tasks: task 3 changes the follow-ups rule and the completion card's accept ask (the planner sets each offered follow-up open with the owner's words before the route); complete.mjs keeps its refusal as the guard
- [corrected] 3. `plan written --unchanged` is not specified enough to build or to trust. (a) "a plan-ledger entry the template names (add the field…)" names no entry kind: planning's only plan-ledger record is the approval, which this route must not write as an approval. (b) `approvedMeaning` and `meaningUnchanged` (action.mjs:284-299) compare with the newest `plan written` commit, so after one `--unchanged` write the reworded Meaning becomes "the approved Meaning": later free routes pass against it and the plan-review entry's `meaning-unchanged` is written "yes" for text the owner never saw. (c) The plan-review card's step 1 is "Blocked if … the Meaning has changed since its approval" and task 3 does not change it. (d) Nothing says the flag is refused when the plan has no approval. Decide the entry and its field, what the baseline is after such a write, and the card text · evidence: action.mjs:284-299, 375-376, 437-438; plan-review card step 1; task 2 · touches: tasks · touches tasks: the reason goes in a Govkit-Meaning-Unchanged trailer and the next plan review's meaning-unchanged line, that commit is the baseline, the flag is refused without an approval, and task 3 changes the plan-review card's Blocked if; recorded in Decisions, shown to the owner with finding 6
- [corrected] 4. The re-review text is missing from the review cards. The Meaning row says "findings rule, delivery-review and plan-review cards"; Measured by line "A correction goes only as far back as it must · 3" says "the re-review card says a correction that did change the meaning is a finding for the owner"; task 3 writes none of this on either card (plan-review gets only the proof-size sentence). Also `start plan-review` and `start delivery-review` print no earlier findings and no diff (only a handed re-review's packet has them, hand.mjs `reviewInputs`), so the cards must say where an in-context re-review gets them · evidence: task 3; plan-review and delivery-review cards, step 1; inputs.mjs · touches: tasks · touches tasks: task 3 writes the re-review text on both review cards, with the earlier findings from the plan ledger and git diff from the reviewed commit
- [corrected] 5. Each task's Realizes line names one requirement, and three requirements are named by none: "Fresh workers by default" (built in task 2 and 3), "Every ask can be answered with one word" (task 3) and "Tasks are written from the code they change" (task 1). The delivery review traces scenarios through these lines. And because a task worker's packet carries only the Meaning labels its Realizes line names (hand.mjs:104-105), these lines give the workers no line of the Meaning. Name every requirement each task builds, and the Meaning labels it needs ("Shown to the owner", "Decisions") · evidence: the three Realizes lines; hand.mjs:104-105; plan.mjs:472-475 · touches: tasks · touches tasks: each Realizes line names every requirement its task builds and the Meaning labels its worker needs
- [accepted] 6. The constitution's definition of a small, bounded, low-risk edit ends "Only such work is done or reviewed in the planner's own context. See clauses 13 and 14." (govkit/constitution.md:78-82). With clauses 11 and 12 as approved, a re-review of any change is made in the planner's context, so the definition would contradict them. The owner's approval covers the wording of clauses 11, 12 and 13 only, and only the owner changes the constitution: this needs the owner's wording, or their word to leave it · evidence: govkit/constitution.md:78-82, 147-158; governance ledger entry 4, "Approved" · touches: meaning · touches meaning: the definition's sentence is added to the Meaning's constitution row and put to the owner with the revised meaning
- [corrected] 7. The planning card's `approve-intent` step says that for one small item the intent and the meaning are asked "together …, as one question", and owner-approvals R4 keeps "approved in one stop". The new requirement allows one yes for two decisions only at completion. No task says how the card reads afterwards (one stop, two asks, each with its own yes; or a stated second exception, which would be the owner's) · evidence: planning card step 10; item asks-and-task-writing, scenario 2; owner-approvals R4 · touches: tasks · touches tasks: task 1 makes the one-small-item case one stop with two asks, each with its own yes, which R4's one stop allows
- [corrected] 8. Several Measured by lines describe what this change's own records will show ("the recorded approval differs from the checked draft only by … the time of the check", "the delivery review entry lists, per task, the command, exit code and last lines", "a run stopped at two minutes is recorded as stopped"), but `bin/govkit` runs the kit as on main, so this change's approval, reviews and delivery review are made with the old command, cards and templates. No task or note says how these scenarios will be shown at completion (for example by the named tests, by a rendered card, or by one run of the changed command on a fixture). Say it in the tasks so the delivery review and completion know what counts · evidence: AGENTS.md, "bin/govkit runs the kit as committed on main"; Measured by lines for shown-summary-checked 1 and 4, proofs-observed-by-review 1, 2, 4 and 6 · touches: tasks · touches tasks: the Tests section says which scenarios are shown by tests and which by the rendered cards and rules

---

entry: 3
kind: approval
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: planning
route: plan written
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: Approve . But I authorize review in cotext
base: e08630fcc
summary: The revised meaning: the constitution's definition of a small edit is reworded to allow in-context re-reviews, and the wording-only correction's record is made precise.
approved: revised meaning

## Approved
The Meaning of plan observed-proofs-and-cheap-corrections at this commit, for items shown-summary-checked, corrections-cost-their-worth, asks-and-task-writing and proofs-observed-by-review.

## Shown to the owner
**The plan review found a clash in the constitution, so I need one more word from you.**

The constitution defines a small, bounded, low-risk edit, and ends:
- now: "Only such work is done or reviewed in the planner's own context. See clauses 13 and 14."
- that would contradict the re-review wording you approved for clauses 11 and 12.

Proposed:
- "Only such work, and a re-review of corrections, is done or reviewed in the planner's own context. See clauses 11 to 14."

One detail I made precise, as it touches the meaning you approved:
- A wording-only Meaning correction records its reason on the commit, and the next plan review quotes it in the plan ledger and judges it.

The other seven findings were on the tasks. I corrected them myself, with no change to the meaning.

Options: approve this wording (recommended) / reword / leave the definition as it is (then re-reviews stay with a fresh worker). Say yes to approve the revised meaning and send the corrected plan back to its review.

## What changed
Finding 6 of the plan review (entry 2): the constitution's definition of a small, bounded, low-risk edit would contradict clauses 11 and 12 as approved; its sentence is added to the Meaning's constitution row. Finding 3: the Decisions line on wording-only corrections now says where the reason is recorded and what the baseline is.

## Follow-ups read
- text-shown-to-the-owner-is-structured-in-20261205: applied to this summary; left open
- fold-the-constitution-into-the-capabilit-20261205: left; this finding is one more case of it

---

entry: 4
kind: plan-review
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: plan-review
route: findings
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: e7eecaf84
summary: Not ready to pass: the eight earlier findings are corrected as their settlements say and the revised Meaning is sound, but five gaps remain in the tasks: the `meaning-unchanged` value task 2 writes is refused by the entry validator, the one-yes acceptance cannot be checked before the ask while a follow-up is offered, the execute card says nothing about a correction, one Measured by line names the planning card and no task writes it there, and the printed `write-tasks` step has no assertion. Five open findings, all on the tasks; none needs the owner.
reviewer: independent · claude-bridge/claude-fable-5-2
meaning-unchanged: yes

## Read together
- Purposes: owner-approvals, Success: the owner "never finds recorded as approved something they did not see"; work-contexts, Why: "to have the work checked by someone who did not write it".
- Wanted items: the four items in the packet. Relied on most: corrections-cost-their-worth, scenario "When a delivery review's finding needs only the delivery corrected, then it goes to the execute step … and the fix is made in the planner's context if it is a small, bounded, low-risk edit, otherwise by a worker"; asks-and-task-writing, scenario "one yes accepts it, merges it and keeps every follow-up offered"; shown-summary-checked, "nothing else is written after the answer".
- Research: report #6 (outcome `answered`, base e858f17f6), question 1 (a), (b), (e) and question 3 item 4, and its "Not checked" list (`complete.mjs` not traced).
- Meaning: the table as revised (the constitution row now holds the definition's sentence), the fifth decision as extended (the `Govkit-Meaning-Unchanged` trailer, the baseline, the refusal without an approval), and the 27 Measured by lines.
- Tasks: the Tests section with its new note on how scenarios are shown, the two documentation entries, the three tasks.
- Also read at e7eecaf84: the plan ledger (entries 1 to 3, with the settlements of the eight earlier findings); `govkit/bin/lib/action.mjs` 25-140 and 280-520; `complete.mjs` 158-175; `hand.mjs` 93-165 and 250-310; `records.mjs` 45-65 and 89-119; the planning, execute, delivery-review and completion cards; the rule `independent-review`; `govkit/records/plan-ledger.md`; `govkit/constitution.md` definitions and clauses 2, 5, 11 to 14; `govkit/docs/action-command.md` 108-134 and 196-206, `hand-over.md` 100-112; `tests/govkit/check-route.test.mjs` 26-140, `open.test.mjs` 25-64, `render.test.mjs` 44-47, `fixtures.mjs` 25-45 and 110-130; `govkit.yaml`; the governance ledger's entry 4 on the records branch.

## Research sufficient
By decision and claim:
- The guard covers the whole approval entry: #6, question 1 (a). Supported.
- `delivery corrected` as a planning route to execute, with `nextOf` and the default findings route unchanged: #6, question 3 item 4. Supported; checked again here (`nextOf`, action.mjs:135-136, follows `last.to` for a route that is not `findings` or `blocked`; `checkReviewedPlan` 88-104 passes while plan.md is as reviewed and no `plan written` commit follows the review).
- A same-context re-review allowed by `checkIndependent`: no report; the earlier review read the code (action.mjs:303-317) and found it feasible, and this review agrees: the committed entry of a handed review reads `reviewer: independent · <model>`.
- The delivery reviewer runs the proofs, two minutes each: #6, question 3 items 1 to 3. Supported.
- `--unchanged` with the reason in a commit trailer, the commit as the baseline, quoted in the next review's `meaning-unchanged` line: no report. The decision now says where the reason goes, and the owner saw it (plan ledger entry 3). Nobody read how the entry validator treats that line (finding 1).
- "At completion one yes covers acceptance, merge and offered follow-ups": no report; #6 lists `complete.mjs` under "Not checked". The correction of earlier finding 2 keeps `complete.mjs` as it is without reading what it does under `--check` (finding 2).
- Task writing, the step printed with the early-Meaning message: #6, question 1 (e). Supported.
- Constitution wording: the owner's approvals (governance ledger entry 4 for clauses 11, 12 and 13; plan ledger entry 3 for the definition's sentence). Both quoted sentences read in the constitution as the plan quotes them (lines 78-82, 147-158, 161).
Questions that should have been asked and were not: what the route `accepted` refuses under `--check`, and in which order; which values the validator accepts on a line the command writes; what the execute card tells a planner who enters it for a correction rather than for the plan's tasks.
No report relied on has an outcome other than `answered`. The command flagged none as older than its sources; e7eecaf84 adds only the plan and its ledger to #6's base.

## Research covers
Checked by reading the files listed under Read together, by searching `govkit/` and `tests/govkit` for the texts the tasks change ("after the owner answers", `meaning-unchanged`, `offered`, `--check`, "fresh worker", "re-entry"), and by running `node govkit/bin/check-cards.mjs` ("no problems") and `node --test tests/govkit/render.test.mjs` (10 pass, 0.2 s) on the unchanged tree. The surfaces the earlier review named are now in the tasks. Surfaces still missed by the report and the plan:
- `govkit/bin/lib/records.mjs:55` and `:102`: a template line `key: <a | b>` is read as an enum, and `validateEntry` refuses any other value; `govkit/records/plan-ledger.md:39` is `meaning-unchanged: <yes | no> (written by the command)`; `tests/govkit/records.test.mjs:128-129` reads that line.
- `govkit/bin/lib/complete.mjs:165-166`: the `follow-ups-offered` refusal runs before the `--check` report, so it refuses the check too; the completion card's note "Every check runs before the owner is asked"; `tests/govkit/check-route.test.mjs:150-166` (accepted needs a check).
- `govkit/cards/execute.md` steps 1 and 2 ("Hand every task on … unless its Where line says why") and `hand.mjs:93-110` (a task packet holds the task, its Meaning lines, Tests and Documentation, and no finding).
- `govkit/cards/planning.md` Notes, last sentence ("When more than half of an approved meaning is replaced, hand planning to a fresh context").

## Meaning sound
The revised Meaning delivers the four items and serves both purposes. The two additions since the earlier review are right: the definition's sentence removes the contradiction with clauses 11 and 12 and now points to clauses 11 to 14, and the fifth decision says where the reason of a wording-only correction is kept and what later routes compare with. Nothing could go.
As the earlier review noted and the owner has since approved again: a Meaning written with `--unchanged` is judged by a re-review in the planner's own context; the trailer and the quoted line are the trace.
Two things the Meaning promises need more than the tasks give, without changing the Meaning itself: the quoted `meaning-unchanged` line (finding 1) and the one yes at completion (finding 2). Both can be settled in the tasks.
Scenarios: each can be accepted against, and the Tests section now says which are shown by tests and which by the rendered cards and rule texts. One of those is shown by neither (finding 5).

## Tasks faithful
Meaning line → task:
- Summary checked (route, planning card, `open`): task 1. Complete, including the unwritten approval refused under `--check` and the one-small-item case as one stop with two asks. Note for the executor, not a finding: adding `checked:` to the two approval templates makes it a required key (`records.mjs:100`), so the entry is validated with it under `--check` as well; the command must give it a value there as it does for `authority` (action.mjs:433).
- Corrections, `delivery corrected`: task 2. Corrections, `--unchanged`: task 2, but the value it writes is refused (finding 1). Corrections, `checkIndependent`: task 2. Corrections, findings rule and the two review cards: task 3.
- Corrections, what execute does with a correction: no task (finding 3).
- Proofs (delivery-review card and template; plan-review card and testing standard; execute card): task 3.
- Asks (always-on rule, follow-ups rule, completion card): task 3; the order it gives cannot be followed with the command as it is (finding 2).
- Task writing: task 1; no assertion on the printed step (finding 5).
- Constitution: task 3, in the wording both approvals record.
- Measured by "Fresh workers by default · 6" names the planning card; task 3 writes the sentence in the findings rule only (finding 4).
No task realizes nothing; each Realizes line now names every requirement its task builds and the labels "Shown to the owner" and "Decisions", which `hand.mjs:104-105` will put in the packet.
Proofs: each is named tests or one short check (task 2's whole `render.test.mjs` is 10 tests in 0.2 s). Task 1's and task 2's proofs would show the behaviours their tests assert. Task 2's would not show finding 1, because no named test takes a plan review after an `--unchanged` write. Task 3's proof shows the schema holds; the texts are read by the delivery review, which is acceptable.
Can a cheap executor follow each task from the repository alone? Task 1: yes. Task 2: yes except for finding 1. Task 3: yes for what it lists; findings 2, 3 and 4 are what it does not list. The order 1, 2, 3 is stated on the Where lines.

## Requirement changes right
Unchanged since the earlier review, which found them right: `change R6` (owner-approvals) and `change R1` (work-contexts) are aimed at the right requirements and keep their present scenarios in substance; no `remove`; the four `add`s use names neither capability holds. Owner-approvals R4 ("approved in one stop") and constitution clause 2 are met by task 1's one stop with two asks. No other wanted item or open plan relies on R6 or R1.

## Tests reviewed
- "an approval changed after the check is refused and the check prints its summary", with the `checked:` assertion (task 1): protects R6 against the guard leaving the approval out again; the cheapest faithful method. Sound.
- The existing tests changed in place (task 1: `check-route.test.mjs` 98-110 and 128-138, `open.test.mjs` 62; task 2: `render.test.mjs` 46): rightly named. Checked here that the shared helpers already fill the approval before the check (`fixtures.mjs:127` `checked`, `open.test.mjs:31` `takePlan`, `approveIntent`), so the reversal should not spread to other files. The changed test at 128-138 should also assert that the early-Meaning message holds the `write-tasks` step (finding 5).
- "delivery corrected goes to execute only with the reviewed plan", now also asserting that execute can be started (task 2): sound.
- "a re-review may be made in context after an independent review" (task 2): sound.
- "plan written with --unchanged records the reason and needs no owner", now with the refusal on a plan with no approval (task 2): sound for the route; it should go on to one plan-review route and assert the committed `meaning-unchanged` line, which is where finding 1 would show.
- `node govkit/bin/check-cards.mjs` (task 3): sound.
- Missing: a test for whatever `accepted --check` is made to do with offered follow-ups, if finding 2 is settled in code.
- The earlier review's follow-up stands and is not repeated as a finding: `govkit.yaml`'s completion check does not run `action.test.mjs` or `open.test.mjs`.

## Documentation reviewed
- `govkit/docs/action-command.md`, item 5, first text: policy the code cannot show, for whoever changes the command. True for the three planning routes; not for `accepted`, which the same sentence covers and whose completion entry stays written after the answer (the item's Leaves out). Edit: replace "The approval entry is written before the check." with "The approval entry is written before the check; for `accepted` the completion entry is still written after the answer and is not compared."
- Same file, "One exception" replacement sentence: true once task 2 is built. No edit needed.
- Same file, "A second exception": policy; true of task 2 as written, subject to finding 1 (if the reason goes on another line than `meaning-unchanged`, name that line here). Otherwise no edit needed.
- Same file, the `delivery corrected` paragraph: true of task 2. No edit needed.
- `govkit/docs/hand-over.md`, "Independent review": policy; true of task 2. No edit needed.
- Missing: `action-command.md:204-206` says the command writes `meaning-unchanged` as "whether the Meaning still reads as the owner approved it"; the second-exception text covers the new value, so nothing more is needed there.

## Independence right
The plan's Independent review line says "yes"; nothing to judge.

## Findings
- [corrected] 1. The value task 2 writes on a review entry is refused by the validator. `govkit/records/plan-ledger.md:39` is `meaning-unchanged: <yes | no> (written by the command)`; `records.mjs:55` reads `<yes | no>` as an enum and `validateEntry` (`records.mjs:102`, called at action.mjs:439 right after the command sets the line at 437-438) refuses any other value. So `no: written with --unchanged: <why>` makes every plan review after an `--unchanged` write fail `draft-invalid`. Task 2 names neither the template line nor `tests/govkit/records.test.mjs:128-129`, and its named test stops at the `plan written` route, so the proof would pass with the defect in. Say how the line is written so that it validates (for example the template line no longer an enum, or the reason on a line of its own that the command writes), name the template in the task, and have the test take one plan-review route and assert the committed line · evidence: records.mjs:55, 102; action.mjs:437-439; plan-ledger.md:39; task 2 · touches: tasks · touches tasks: the template line is no longer an enum, the value is `wording: <why>`, records.test.mjs is named, and the test takes one plan-review route
- [corrected] 2. The one-yes acceptance cannot be checked before the ask while a follow-up is offered. `accepted` needs a check before the owner's words (`no-check`, check-route.test.mjs:150-166), and `complete.mjs:165-166` refuses `follow-ups-offered` before it reaches the `--check` report, so the check itself is refused until every follow-up is `open` or `dropped`. Task 3's order (ask once, then "before the route the planner sets each `open` with the owner's words") therefore puts the check, with the merge and the project's check it runs, after the owner's yes, against the completion card's note "Every check runs before the owner is asked"; and the reworded follow-ups rule would still sit beside a command that refuses the check. Decide it and put it in a task: for example `accepted --check` lists the offered follow-ups in what it prints and does not refuse, while the real route keeps the refusal, with one test; and the completion card says the order (check, one ask, set each follow-up, route) · evidence: complete.mjs:158-166; completion card, Notes; task 3, follow-ups bullet · touches: tasks · touches tasks: task 2 makes `accepted --check` list offered follow-ups instead of refusing, the route keeps its refusal, with one test; task 3 gives the order check, ask, set, route
- [corrected] 3. No task says what `execute` does when it is entered for a correction. The item's scenario has the fix "made in the planner's context if it is a small, bounded, low-risk edit, otherwise by a worker"; the execute card says "Hand every task on … unless its Where line says why", which speaks of the plan's tasks and their Where lines, not of a delivery finding. A task handed again gets a packet with the task, its Meaning lines, Tests and Documentation and no finding (`hand.mjs:93-110`), so a worker is not told what to correct. Task 3's execute bullet holds only the sentence on the worker's account. Add the re-entry text to the execute card: correct only what the settled delivery findings name; which fixes the planner makes itself and how it says why; where a handed worker reads the finding (the delivery review's entry in the plan ledger, named in the card, or the packet); and that each corrected task gets a new evidence entry, which is what tells the re-review which proofs to run again · evidence: execute card steps 1-2; hand.mjs:93-110; item corrections-cost-their-worth, "A correction goes only as far back as it must", scenario 4 · touches: tasks · touches tasks: task 3 adds the execute card's re-entry text
- [corrected] 4. Measured by "Fresh workers by default · 6" says "the planning card says a plan with over half its meaning replaced starts again, with a first review". Task 3 writes that sentence in `govkit/rules/findings.md` only; the planning card's note still ends "hand planning to a fresh context" and says nothing of a first review, and no task touches that note. Since the command will allow a same-context review once an independent one is on the branch, the card text is the only thing that sends such a plan to a fresh reviewer. Add the planning card's note to task 1 or task 2, which already edit that card · evidence: planning card, Notes, last sentence; Measured by line; task 3, first bullet · touches: tasks · touches tasks: task 2 rewrites the planning card's last note
- [corrected] 5. "Tasks are written from the code they change · 1: checking an early Meaning prints the step that says to read the code before writing tasks" is a behaviour of the command, and nothing shows it. The Tests note says the scenarios of asks-and-task-writing are shown by the rendered cards, which cannot show what the check prints; the changed test at check-route.test.mjs:128-138 is described as asserting only that "the early-Meaning message says to write it before checking". Add to that test's new assertion that the message holds the `write-tasks` step (its label is enough), and correct the note · evidence: Tests section, third bullet and the closing note; task 1 · touches: tasks · touches tasks: the changed test asserts the write-tasks step's label, and the Tests note names the scenario

---

entry: 5
kind: plan-review
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: plan-review
route: findings
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: 2fdaa59b9
summary: Re-review of the corrections to entry 4's five findings: four hold against the command; the execute re-entry text leaves a handed worker with no way to learn the finding it is to correct, and task 2 states a validator fact that is not so (2 findings, both touch tasks).
reviewer: independent · claude-bridge/claude-fable-5-2
meaning-unchanged: yes

## Read together
unchanged since entry 4, except the Tasks: relied on the diff e7eecaf84..2fdaa59b9 (Tests bullets 3, 6 and the new 7, the closing Tests note, the first documentation text, and the Do lines of tasks 1, 2 and 3), read against `action.mjs` 386-409, 437-439, 457-500, `complete.mjs` 159-166 and 224-226, `records.mjs` 50-56 and 97-106, `hand.mjs` 93-110, the execute, completion and planning cards, and `check-route.test.mjs` 150-166.

## Research sufficient
unchanged since entry 4

## Research covers
unchanged since entry 4. One surface the corrections now depend on is in no report and no task: the task packet a worker is given (`hand.mjs` `tasksInputs`, 93-110) and the worker card (finding 1).

## Meaning sound
unchanged since entry 4

## Tasks faithful
The corrections, each checked against the command:

- Entry 4 finding 1 (`meaning-unchanged`): the correction works. `action.mjs:437` still finds the new template line (it matches `meaning-unchanged:.*\(written by the command\)`), the value `wording: <why>` passes `validateEntry`, and the test now goes on to one plan-review route and asserts the committed line. But the reason given in task 2 is not so: `entryDef` on the plan-review template returns no enum today (run here: `enums` is `{}`), because `records.mjs:55` reads an enum only when the whole value is `<…>`, and the line ends "(written by the command)". Entry 4's finding rested on that misreading; the old value would have validated too. What the validator does refuse is a value holding `<…>` (`records.mjs:105`), which the plan does not mention (finding 2). `records.test.mjs` 128-129 passes with either template line, since it asserts only the placeholder message; changing it to the new line is harmless.
- Entry 4 finding 2 (`accepted --check`): sound. `accepted()` already receives `report` only under `--check` (`action.mjs:501`), so the refusal at `complete.mjs:166` can be kept for the route and turned into a printed line for the check; the fingerprints of `accepted` hold no follow-up state (`action.mjs:457-464`), so setting the follow-ups between the check and the route does not trip `changed-since-check`; `follow-up.test.mjs:275-282` already shows the route's refusal and the set-then-accept order. Task 3's order (check, one ask, set, route) agrees with the completion card's note. Task 1's "(not the completion entry)" keeps `check-route.test.mjs:150-159` true.
- Entry 4 finding 3 (execute re-entry): the card text is there, but one part cannot work as written (finding 1): the worker is said to read the finding lines "in the delivery review's entry in the plan ledger, which the card names", and the card that names it is the execute card, which a worker never sees.
- Entry 4 finding 4 (planning card's last note): task 2 gives the sentence in full; it matches the Measured by line.
- Entry 4 finding 5 (the printed step): the changed test asserts the `write-tasks` label in the early-Meaning message, and the Tests note names the scenario.

Task 2 says "the four new tests" and four are named (three in `action.test.mjs`, one in `check-route.test.mjs`). A cheap executor can follow tasks 1 and 2 from the repository; task 3's execute bullet needs finding 1 settled first.

## Requirement changes right
unchanged since entry 4

## Tests reviewed
The changed and added tests each protect a named behaviour at the lowest cost: the plan-review route after `--unchanged` (the committed `meaning-unchanged` line), `accepted --check` listing offered follow-ups while the route refuses, and the `write-tasks` label in the early-Meaning message. The rest is unchanged since entry 4. Missing: nothing shows what the route does with an `--unchanged` reason that the validator will refuse later (finding 2); one more assertion in the same test is enough.

## Documentation reviewed
The one changed text (`action-command.md`, item 5) is policy for whoever changes the command, and true once tasks 1 and 2 are both delivered: the completion entry is written after the answer and not compared, and the check lists offered follow-ups. No edit needed. The other texts are unchanged since entry 4.

## Independence right
unchanged since entry 4

## Findings
- [corrected] 1. A worker handed a correction is not told what to correct. Task 3's execute bullet says "the worker reads the finding lines in the delivery review's entry in the plan ledger, which the card names", but that card is the execute card, read by the planner. A worker reads only its packet and the repository, with "no summary from whoever handed the work over" (worker card, step 1); the packet `hand --unit tasks` builds holds the task block, its Meaning lines, Tests and Documentation (`hand.mjs:93-110`) and the worker card, none of which names the plan ledger or a finding. So the worker gets a task that is already delivered, with nothing saying what is wrong, and the scenario's "otherwise by a worker" fails. Put the pointer where the worker reads it, in one of two ways: (a) in task 3, add to `govkit/cards/worker.md` step 1 one sentence (a task handed after a delivery review with findings: read the finding lines of the newest delivery-review entry in the plan's ledger, and correct only what they name for the task); or (b) in task 2, have `tasksInputs` add an input holding the finding lines of the newest delivery-review entry when its route is `findings` (`findingLines` is already in `hand.mjs`), with one assertion in a hand test. (a) is the smaller; then the execute bullet says "which the worker card names" · evidence: task 3, execute bullet; `hand.mjs:93-110`; `govkit/cards/worker.md` step 1; item corrections-cost-their-worth, "A correction goes only as far back as it must", scenario 4 · touches: tasks · touches tasks: task 3 adds the sentence to the worker card's step 1 (the reviewer's option a), and the execute bullet now says the worker card names it
- [corrected] 2. Task 2 gives a wrong reason for the template change, and misses the refusal that does exist. `meaning-unchanged` is not read as an enum today: `records.mjs:55` takes an enum only from a value that is `<…>` and nothing else, and the template line ends "(written by the command)" (`entryDef` returns `enums: {}` for plan-review; entry 4's finding 1 was mistaken on this). The template change is still fine as a description. What `validateEntry` refuses is any header value holding `<…>` (`records.mjs:105`): a reason such as `reworded the "<why>" cell` would be accepted by `plan written --unchanged`, and then every plan-review route would be refused `draft-invalid` on a line the command itself writes, until the plan is written again. Reasons that quote kit text are likely in this repository. Strike "which is no longer read as an enum (`records.mjs:55`)" from task 2, and have `plan written --unchanged` refuse a reason that is empty, holds a line break, or holds `<` or `>`, with one assertion in the test "plan written with --unchanged records the reason and needs no owner". Low severity: the refusal is loud and another `plan written` clears it · evidence: `records.mjs:55`, 105; `action.mjs:437-439`; task 2 · touches: tasks · touches tasks: task 2 drops the wrong enum reason and refuses a reason that is empty, holds a line break, or holds `<` or `>`, asserted in its named test

---

entry: 6
kind: plan-review
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: plan-review
route: passed
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: 57085fab5
summary: Re-review of the corrections to entry 5's two findings: both hold against the command and the cards. The worker card now tells a handed worker where to read the finding it corrects, and task 2 drops the wrong enum reason and refuses a reason the entry validator would later reject. No findings; the plan is ready to pass.
reviewer: independent · claude-bridge/claude-fable-5-2
meaning-unchanged: yes

## Read together
Only what the two corrections touch was read again: the diff 2fdaa59b9..57085fab5 (the Tests line for `plan written --unchanged`, task 2's Do, task 3's worker and execute bullets), the plan at HEAD, `govkit/cards/worker.md`, `govkit/cards/execute.md`, `govkit/bin/lib/records.mjs` (`entryDef`, `validateEntry`), `govkit/bin/lib/target.mjs` (`setHeader`), `govkit/bin/lib/action.mjs` 284-299 and 425-445, and `govkit/bin/lib/hand.mjs` (`tasksInputs` and the packet header). Purposes, wanted items, research and Meaning: unchanged since entry 5; the packet says the Meaning is unchanged since its approval.

## Research sufficient
unchanged since entry 5

## Research covers
unchanged since entry 5

## Meaning sound
unchanged since entry 5

## Tasks faithful
The two corrections, each checked against the repository:

- Entry 5, finding 1 (a handed worker is not told what to correct): corrected. Task 3 now adds one sentence to `govkit/cards/worker.md` step 1, and the execute bullet says "which the worker card names". The worker card is carried in every task packet, the packet's "Target: plan <name>" line and its "Work in" folder let the worker find `plans/<name>/ledger.md`, and the delivery review's entry with its settled lines is committed there by the findings route before `delivery corrected` is taken, so the worker can read it from the repository alone, as step 1's "Use nothing else" allows. The sentence is conditional ("a task handed after a delivery review with findings"), so it does not reach research or review units, or a first delivery, where the ledger holds no delivery-review entry. It adds prose to an existing step, so the card's schema is untouched and task 3's proof (`check-cards`) still covers it.
  One case was weighed and not raised: a plan rewritten and reviewed again after a delivery review also hands tasks "after a delivery review with findings". There the lines for that task are settled as touching the tasks or the meaning and say so, and the rewritten task states what to do, so the worker is not misled. The worker writing task 3 may, if it wishes, add "and no plan review since"; nothing depends on it.
- Entry 5, finding 2 (the wrong enum reason, and the placeholder refusal): corrected. The clause "which is no longer read as an enum" is gone. The refusal of a reason that is empty, holds a line break, or holds `<` or `>` matches what the command needs: `validateEntry` refuses a header value matching `<[^<>]+>`, `setHeader` writes the value on one line as plain text (no pattern replacement), and the commit trailer is one line. With those three refused, `meaning-unchanged: wording: <why>` validates for any accepted reason. Small note, no finding: the plan cites `records.mjs:105` for the placeholder check; it is at line 103 in the file as it stands, and the task's wording ("a header value holding `<…>` is refused by `validateEntry`") finds it without the number.

Everything else in the tasks: unchanged since entry 5.

## Requirement changes right
unchanged since entry 5

## Tests reviewed
The one changed line: the test "plan written with --unchanged records the reason and needs no owner" now also asserts the refusal of a reason that is empty, holds a line break, or holds `<` or `>`. It protects the plan-review route against a line the command itself writes being refused, at the cost of assertions in a test already planned, and task 2's proof pattern ("plan written with --unchanged") already runs it. The worker card sentence is card text, covered by `check-cards` and read by the delivery review on the rendered card, as the Tests note says for the card parts. The other tests: unchanged since entry 5.

## Documentation reviewed
unchanged since entry 5. The refusal of an unusable reason is read from the code and its message and needs no line in `govkit/docs/action-command.md`: no edit needed.

## Independence right
unchanged since entry 5

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: execute
route: delivered
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: 6783853a3
summary: The approval entry is written before the check, fingerprinted with it, and printed as the text to put to the owner; the route writes checked.
task: 1
outcome: done
worker: tasks-20261205030927 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/action.mjs`, `route`: under `--check` on an owner route an unwritten approval entry is refused `record-missing` (only the completion entry is still "to write after the owner answers"); approval drafts are fingerprinted with the header lines `authority`, `date`, `route`, `checked` removed (`withoutRouteLines`); a passing check prints each approval's "Shown to the owner" section after the check lines under "Put this to the owner:" (with the draft's file name when there are two); the check stores `check.at` (ISO time) and the owner route writes `checked: <that time>` in the approval entry. The early-Meaning `plan-invalid` message now says the approval entry is written before the check and the owner asked after it, and appends the text of the card's `write-tasks` step (`stepText`). `open`'s last line is `Then: govkit route planning <name> "plan written" --check, then ask the owner`.
- `govkit/records/governance-ledger.md`, `plan-ledger.md`: `checked: <time of the check> (written by the command)` on the approval entry.
- `govkit/cards/planning.md`: `write-intent` and `write-meaning` come before their ask and hold the summary in full, then run the check; each ask shows the text the check printed, unchanged; "What comes next" holds the recommendation and the route records the choice; the one-small-item case is one stop with two asks, each with its own yes; `write-tasks` reads the code each task changes first and hands unclear ones to a research worker.
- `govkit/docs/action-command.md` item 5: the task-1 documentation text.
- Tests: new "an approval changed after the check is refused and the check prints its summary; the route writes only `checked:` beside the owner's words" (check-route); changed in place "intent approved --check…", "plan written and a review route pass --check…", "an owner route refuses a draft changed since the check…", "an owner route records unchanged drafts…" (check-route), "open one wanted item" and "plan written after findings on the tasks…" (open), the labels test of planning's two stages (render, the open-stage step order), `records.test.mjs` line 51 (approval entry now has `checked`), and two prose assertions in `hand.test.mjs` ("re-review: the first plan review…", "re-review: a second delivery review…") that searched the whole packet for the word "re-review", which the cards and rules now contain; they now look for "This is a re-review".

## Proof observed
`node --test --test-name-pattern "an approval changed after the check is refused|an owner route refuses a draft changed since the check|an owner route records unchanged drafts" tests/govkit/check-route.test.mjs`: 3 pass, 0 fail. `node --test --test-name-pattern "open one wanted item" tests/govkit/open.test.mjs`: 1 pass, 0 fail. Also ran `check-route.test.mjs`, `open.test.mjs` and `render.test.mjs` whole (35 pass), and later all of `tests/govkit/*.test.mjs` once: 295 pass, 0 fail. passed

## Differs from the task
Yes, in small ways. (1) The passing check prints the approval sections after the `Ask the owner, then:` line, as "after the check lines" reads; with two approval entries (items drafted and a plan approval) it prints both, each headed by its file name. (2) The early-Meaning `plan-invalid` refusal does not print the "Shown to the owner" section; it tells the planner to show the entry's section. (3) Besides the tests the task names, the render labels test, `records.test.mjs` line 51 and two `hand.test.mjs` assertions needed changing (see Done). (4) Recorded by the planning session: the owner set aside the plan's Budget line and its stop for this change: "Also, why is there a budget for each and every run? Like, we don't need that. I choose A. Like, I don't need to be approving the budget like this." All three tasks went to one worker, as the owner directed: "the default is it just delegates the entire thing to the execution worker, all of the tasks". The kit chose Sonnet 5.5 for it; task 3's Where line asked for a strong model, and the hand command has no model choice, so the delivery review reads task 3's wording closely.

## Findings
- [accepted] The `plan-invalid` refusal for a Meaning checked before its tasks are written ends with the multi-line `write-tasks` step text, so its message is more than one line · evidence: `action.mjs` (`stepText`), check-route test "an owner route records unchanged drafts" · touches: tasks · settled by the planning session: the task asks for the step's text to be printed at that moment, and its several lines are what the scenario needs; no change
  
  (Low: the task asked for the text to be appended; noted only because other refusals are one line.)

---

entry: 8
kind: evidence
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: execute
route: delivered
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: 6783853a3
summary: delivery corrected goes to execute for a reviewed plan; plan written takes --unchanged; an in-context re-review and an accepted --check that lists follow-ups.
task: 2
outcome: done
worker: tasks-20261205030927 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/cards/planning.md`: the route `delivery corrected` → execute (Kind: next, decided by `settle-findings`); the Notes' last sentence replaced as given.
- `govkit/bin/lib/action.mjs`: on `delivery corrected` the route runs `checkReviewedPlan` (`plan-moved`). `plan written --unchanged "<why>"`: refused (`bad-reason`) when the reason is empty, holds a line break or `<` or `>`; refused (`unchanged-refused`) when given with `--owner`, when an item or purpose is drafted, on a route other than plan written, or when the plan ledger holds no approval; otherwise no owner, no approval entry, and the commit carries `Govkit-Meaning-Unchanged: <why>` (the trailer parser reads it). The baseline for `approvedMeaning` and `meaningUnchanged` is already the newest `plan written` commit, so it moves to that commit; a plan-review entry's `meaning-unchanged` is `wording: <why>` when that commit carries the trailer and the Meaning is as it left it. `checkIndependent` allows a same-context review once the branch's ledger holds an entry of that action whose `reviewer` starts with `independent`.
- `govkit/bin/lib/complete.mjs`: `accepted --check` with offered follow-ups passes and prints `offered follow-ups, to be set open or dropped with the owner's words before the route: <ids>`; the real route still refuses `follow-ups-offered`.
- `govkit/bin/govkit.mjs`: `--unchanged` option and the usage line.
- `govkit/records/plan-ledger.md`: the `meaning-unchanged` template line as given.
- `govkit/docs/action-command.md` (the changed `needs-owner` sentence, the second exception, `delivery corrected`) and `govkit/docs/hand-over.md` ("Independent review").
- Tests: new "delivery corrected goes to execute only with the reviewed plan", "a re-review may be made in context after an independent review", "plan written with --unchanged records the reason and needs no owner; the next plan review quotes it" (action.test), "accepted --check lists offered follow-ups; the route still refuses them" (check-route); `records.test.mjs` lines 128-129 and `render.test.mjs` route lists changed.

## Proof observed
`node --test --test-name-pattern "delivery corrected goes to execute|a re-review may be made in context|plan written with --unchanged" tests/govkit/action.test.mjs`: 3 pass. `node --test tests/govkit/render.test.mjs`: 10 pass. `node --test --test-name-pattern "accepted --check lists|validateEntry reports empty" tests/govkit/check-route.test.mjs tests/govkit/records.test.mjs`: 2 pass. Full `tests/govkit/*.test.mjs`: 295 pass, 0 fail. passed

## Differs from the task
Yes. (1) `delivery corrected` is decided by `settle-findings`, which is in the intent stage's steps too, so planning's intent-stage route list also shows it; `render.test.mjs` therefore changed on the intent line (45) as well as the open line (46). (2) `--unchanged` given when the Meaning is as approved is ignored (the free route already needs no owner and writes no trailer); the task did not say. (3) `--unchanged` together with `--owner` is refused; the task did not say.

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: execute
route: delivered
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: 6783853a3
summary: The cards, rules, templates, testing standard, always-on rule (AGENTS.md) and constitution say the observed-proof, correction and ask rules.
task: 3
outcome: done
worker: tasks-20261205030927 · claude-bridge/claude-sonnet-5-5

## Done
Read `govkit/docs/placement.md` first. Then, in place:
- `govkit/rules/findings.md`: the planner settles what each finding touches and writes why (saying so where it differs from the reviewer); a planning-record correction that leaves the meaning unchanged needs no owner stop, a Meaning changed only in wording goes with `plan written --unchanged "<why>"`; a delivery-only finding takes `delivery corrected`; a meaning change stops for the owner; a re-review is in the planner's context; a plan with over half its meaning replaced starts again with a first review.
- `govkit/cards/plan-review.md` and `delivery-review.md`, step 1: re-entry review in the planner's context, reading the earlier findings and `git diff <the commit the earlier review saw>..HEAD`; a correction that changed the meaning is a finding that touches the meaning. Plan-review's "Blocked if" gains the `--unchanged` exception.
- `govkit/cards/delivery-review.md` step 2 and the delivery-review entry in `govkit/records/plan-ledger.md`: a "Proofs run" section; first review runs each proof once under `timeout 120` and records command, exit code and last lines; limit hit and failing proof are findings; evidence is the worker's account; a re-review reruns only corrected tasks' proofs.
- `govkit/cards/plan-review.md` (`tasks-faithful`) and `govkit/standards/testing.md` ("A proof is small"): a proof is one named test or one short check; a suite or a long job is a finding.
- `govkit/cards/worker.md` step 1: one sentence on reading the newest delivery-review entry's finding lines.
- `govkit/cards/execute.md`: evidence records what the worker ran, as its account; on re-entry by `delivery corrected`, correct only what the settled findings name, the planner fixes small bounded low-risk edits itself and says why, otherwise hands it; each corrected task gets a new evidence entry.
- `govkit/rules/independent-review.md` (summary and default): first reviews fresh, re-reviews in the planner's context.
- `govkit/rules/follow-ups.md` and `govkit/cards/completion.md` (`accept` Ask): the order check, one ask listing every offered follow-up, each set `open`, then the route; one yes accepts, merges and keeps them all.
- `govkit/rules/always.md` rule 5 (options, one recommended, "Say yes to …", one decision per yes, one yes at completion), and `AGENTS.md` regenerated between the static-rules markers with `node govkit/bin/render.mjs --static`; its diff is only that rule.
- `govkit/constitution.md`: clauses 11 and 12 end with the approved sentence (it replaces their old "It is made by a fresh worker…" sentence); clause 13 reads "first reviews by a fresh worker"; the definition of a small, bounded, low-risk edit ends as given.

## Proof observed
`node govkit/bin/check-cards.mjs`: "6 actions, 5 rules, 7 records, 2 topics, 8 profiles: no problems", exit 0. Full `tests/govkit/*.test.mjs` after the edits: 295 pass, 0 fail. passed

## Differs from the task
Minor wording choices where the task gave the content only: the placement of the sentences (for example the plan-review "Blocked if" clause and the "A proof is small" paragraph in the testing standard) and the exact wording of the findings rule. In clauses 11 and 12 the new sentence replaces the old "It is made by a fresh worker, unless …" sentence rather than following it, since the two would repeat each other.

## Findings
none

---

entry: 10
kind: delivery-review
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: delivery-review
route: findings
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: 5b2751915
summary: All three tasks are delivered as written and every proof passed when this review ran it, but the check prints only the first line of a multi-line "Shown to the owner" summary, and three smaller gaps are open.
reviewer: independent · claude-bridge/claude-fable-5-2

## Tasks delivered
Each proof was run once by this review, in the worktree at 5b2751915, under `timeout 120` (this entry's template has no "Proofs run" section yet, so the runs are recorded here).

- **Task 1 (the approval is guarded as shown):** the delivery matches the task, except for the defect in the first finding. Read in `govkit/bin/lib/action.mjs`: an unwritten approval entry is refused `record-missing` under `--check`; approval drafts are fingerprinted without the `authority`, `date`, `route` and `checked` header lines (`withoutRouteLines`); the check stores its time and the owner route writes `checked:`; the early-Meaning message carries the `write-tasks` step; `open` ends with the `--check` line; both ledger templates hold `checked:`; the planning card puts `write-intent` and `write-meaning` before their asks. Proofs:
  - `node --test --test-name-pattern "an approval changed after the check is refused|an owner route refuses a draft changed since the check|an owner route records unchanged drafts" tests/govkit/check-route.test.mjs` · exit 0 · last lines: `# tests 3`, `# pass 3`, `# fail 0`, `# duration_ms 3343`.
  - `node --test --test-name-pattern "open one wanted item" tests/govkit/open.test.mjs` · exit 0 · last lines: `# tests 1`, `# pass 1`, `# fail 0`, `# duration_ms 803`.
  The proof shows the guard and the `checked:` line. It does not show that the check prints the whole summary: every test summary is one line (see the first finding).
- **Task 2 (corrections go only as far back as they must):** the delivery matches the task. Read: `delivery corrected` runs `checkReviewedPlan`; `--unchanged` is refused for an empty reason, a line break, `<` or `>`, with `--owner`, with an item or purpose drafted, and on a plan with no approval, and writes the `Govkit-Meaning-Unchanged` trailer; `checkIndependent` allows a same-context review once the ledger at HEAD holds an entry of that action whose `reviewer` starts with `independent`; `accepted --check` lists offered follow-ups and the real route still refuses. The three differences the evidence names (the route also listed on the intent stage; `--unchanged` ignored when the Meaning is as approved; refused with `--owner`) are as described; the first is the fourth finding. Proofs:
  - `node --test --test-name-pattern "delivery corrected goes to execute|a re-review may be made in context|plan written with --unchanged" tests/govkit/action.test.mjs` · exit 0 · `# tests 3`, `# pass 3`, `# fail 0`, `# duration_ms 7125`.
  - `node --test tests/govkit/render.test.mjs` · exit 0 · `# tests 10`, `# pass 10`, `# fail 0`, `# duration_ms 123`.
  - `node --test --test-name-pattern "accepted --check lists offered|validateEntry reports empty template keys" tests/govkit/check-route.test.mjs tests/govkit/records.test.mjs` · exit 0 · `# tests 2`, `# pass 2`, `# fail 0`, `# duration_ms 2376`.
- **Task 3 (the cards, rules and constitution say it):** the delivery matches the task, bullet by bullet: the findings rule, both review cards' step 1, the "Proofs run" section and step 2 of the delivery-review card, `tasks-faithful` and the testing standard's "A proof is small", the worker card's sentence, the execute card, the independent-review rule, the follow-ups rule and the completion ask, always-on rule 5 with AGENTS.md regenerated (its diff is only that rule), and the constitution's clauses 11, 12, 13 and definition, which read as the approved wording. The task asked for a strong model and a Sonnet worker did it; read closely, the wording is plain and faithful, and I found no sentence that says something the task did not. Replacing the old "It is made by a fresh worker" sentence in clauses 11 and 12 rather than adding after it is what the task's "end" wording means. Proof:
  - `node govkit/bin/check-cards.mjs` · exit 0 · `6 actions, 5 rules, 7 records, 2 topics, 8 profiles: no problems`.
  The proof shows only that the files load and pass the schema; the wording was judged by reading.

No run reached the two-minute limit. The evidence entries' full-suite runs (295 pass) are the worker's account and were not repeated.

## Nothing unplanned
- `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`: the plan's Documentation section, applied by tasks 1 and 2 ("apply the documentation for task …"). Planned.
- `govkit/rules/always.md`: the source of the always-on rule "Speaking with the owner", which task 3 names as "its source". Planned.
- `tests/govkit/hand.test.mjs`: not named by any task. Two assertions searched a whole packet for the word "re-review", which the cards and rules now contain, and now search for "This is a re-review". A needed consequence of task 3's wording, named in evidence entry 7; nothing else in the file changed.
- `plans/observed-proofs-and-cheap-corrections/ledger.md` (in the diff stat): the evidence entries the route committed.

## Tests and documents delivered
- Tests: each planned test exists under the planned name and was run above with exit 0: "an approval changed after the check is refused and the check prints its summary…", the two changed check-route tests, "open one wanted item", "delivery corrected goes to execute only with the reviewed plan", "a re-review may be made in context after an independent review", "plan written with --unchanged records the reason and needs no owner…", "accepted --check lists offered follow-ups; the route still refuses them", `render.test.mjs` whole, the `records.test.mjs` template line, and `check-cards.mjs`. The tests and the code are in one commit (5b2751915), as the execute route makes them; they were not committed before the code. The `--unchanged` test does not try a second `plan written` after the trailer, and no test uses a summary of more than one line.
- Documents: `action-command.md` item 5 holds the plan's first text word for word (the old "otherwise the route is refused" clause now follows it as its own sentence, which reads a little abruptly but is true), the changed `needs-owner` sentence, and the second and third texts word for word. `hand-over.md` holds its paragraph word for word. Each is true of the code, with one exception: "The check prints the approval's 'Shown to the owner' section" is true only of a one-line section (first finding), and "that review judges it" depends on a reason the reviewer is not shown (third finding). Nothing documented merely repeats the code.

## Scenarios shown
**shown-summary-checked · What is recorded as approved is what was shown**
- 1 (the check prints the summary): shown for a one-line summary by the new check-route test; NOT shown for a summary of several lines, where only the first line is printed. First finding.
- 2 (a changed approval is refused and named): shown by the new test and "an owner route refuses a draft changed since the check" (`changed-since-check`, names `governance-ledger.approval.md`).
- 3 (no check, refused): the existing test "an owner route refuses without a check" is unchanged; the code path is untouched.
- 4 (only the owner's words, route, date and time of check differ): shown by the new test (`checked` equals the stored time, `authority` the words, the body as checked) and by `withoutRouteLines`.
- 5 (another next step: the route records it, the approval is not rewritten): shown by the planning card (`write-intent`, `approve-intent`: "What comes next" holds the recommendation; the route taken records the owner's choice) and by the guard, which refuses a rewritten entry.

**corrections-cost-their-worth · Fresh workers by default**
- 1, 2 (Where lines): unchanged behaviour; this plan's three tasks each name a worker.
- 3 (first reviews by fresh workers): the test's first half (`needs-independent` for a first same-context review), the independent-review rule and constitution clauses 11 to 13; this review is one.
- 4 (a small edit's reviews in context): unchanged.
- 5 (a re-review in the planner's context, reading earlier findings and the diff): the test's second half, step 1 of both review cards, the findings rule.
- 6 (over half the meaning replaced: new plan, first review): the planning card's Notes, the findings rule and the independent-review rule. The command does not measure it, as the plan decided; note that after such a restart the command would still accept a same-context review, since an independent one is on the branch.

**corrections-cost-their-worth · A correction goes only as far back as it must**
- 1 (the planner settles what a finding touches and writes why): the findings rule.
- 2 (a wording-only correction, no owner, reason recorded): the `--unchanged` test (trailer, no new approval, `meaning-unchanged: wording: …` in the next review's entry).
- 3 (a correction that did change the meaning is a finding): step 1 of both review cards and plan-review's "Blocked if". Weakened by the third finding: the reviewer is not shown the reason.
- 4 (delivery-only finding straight to execute): the `delivery corrected` test (refused `plan-moved` on a changed plan; taken with no owner; execute starts), the planning route, the execute and worker cards.
- 5 (a meaning change stops for the owner): the same test's `needs-owner` refusal without the flag; the findings rule.

**proofs-observed-by-review · The delivery review observes each proof**
- 1 (command, exit code, last lines per task): the delivery-review card step 2 and the "Proofs run" template section; done in this entry. The second half, "or what it observed when the proof is not a command", is in neither. Second finding.
- 2 (a failing proof is a finding), 4 (stopped at two minutes, a finding that it is too slow), 5 (the evidence is the worker's account), 6 (a re-review reruns only corrected tasks' proofs): the delivery-review card step 2, the template, the execute card.
- 3 (a suite-sized proof is a finding at plan review): the plan-review card `tasks-faithful` and the testing standard.

**asks-and-task-writing · Every ask can be answered with one word**
- 1, 2, 3: always-on rule 5 in `rules/always.md` and AGENTS.md; the two asks with their own yes in `approve-intent`; the completion card's ask, the follow-ups rule and the `accepted --check` test.

**asks-and-task-writing · Tasks are written from the code they change**
- 1 (the step is printed at that moment): the changed test "an owner route records unchanged drafts" asserts the message holds the `write-tasks` step.
- 2 (unclear feasibility to a research worker): the `write-tasks` step.

The requirements, changed as the items say, are true of what was built except where the findings say: R6's first scenario for a summary longer than one line, and the first scenario of "The delivery review observes each proof" for a proof that is not a command.

## Findings
- [corrected] The check prints only the first line of a "Shown to the owner" section that has more than one line: in `shownOf` the pattern `/^## Shown to the owner\n([\s\S]*?)(?=\n## |$)/m` has the `m` flag, so `$` matches at the end of the first line and the lazy match stops there. Run in node on a body with a sentence, a table and a closing paragraph, the pattern returned only the sentence. The card now tells the planner to show the owner the printed text unchanged, so the owner would be shown one line of a summary whose whole text is recorded as approved. Every test summary is one line ("Filled in.", "Alpha adds search; nothing else."), so no test sees it. Correct the pattern (end at the next `## ` heading or the end of the text) and give the new test a summary of several lines with a blank line in it · evidence: `govkit/bin/lib/action.mjs:38` (`shownOf`), `tests/govkit/check-route.test.mjs` "an approval changed after the check…" · touches: delivery · touches delivery: a defect of task 1; the kit on main has no route from planning straight to execute, so it is corrected through task 4
- [corrected] The requirement's scenario says the reviewer records "the command, its exit code and its last lines, or what it observed when the proof is not a command"; the delivery-review card and the "Proofs run" template section say only the command case, and task 3 did not ask for the other. A proof that is an observation (as two of this plan's scenarios are shown by reading cards) has no place said for it · evidence: `govkit/cards/delivery-review.md` step 2, `govkit/records/plan-ledger.md` "Proofs run", item proofs-observed-by-review scenario 1, plan task 3 · touches: tasks · touches tasks: task 3 did not ask for it; task 4 adds the sentence
- [corrected] The plan-review card says to judge the `--unchanged` reason when the entry's `meaning-unchanged` line says so, but the command writes that line at the route, after the review is written, and nothing shows the reviewer the reason before: the bounded packet prints "Unchanged since its approval: yes" after such a commit (the baseline has moved to it), and `start` prints no reason. The reason can be found only in the commit's trailer by `git log`. Also, a second `plan written` (the free route) before the next review becomes the newest such commit, without the trailer, so that review's line reads `yes` and the reason never reaches the ledger. Print the trailer's reason in the plan-review inputs (and keep it until a plan review has quoted it), or say on the card where to read it · evidence: `govkit/bin/lib/hand.mjs:158`, `govkit/bin/lib/action.mjs` (`meaningUnchanged`, the `meaning-unchanged` line in `route`), `govkit/cards/plan-review.md` step 1 · touches: tasks · touches tasks: task 4 makes the reasons of every --unchanged commit since the last plan review reach the review's inputs, the bounded packet and the ledger line
- [corrected] The intent stage of the planning card now lists the route `delivery corrected` → execute, because `settle-findings` is a step of both stages; no change is open at that stage, so the route can never be taken there and only misleads. Low: show it on the open stage only · evidence: `tests/govkit/render.test.mjs` (intent routes list), evidence entry 8 "Differs from the task" (1), `node govkit/bin/render.mjs planning` · touches: delivery · touches delivery: corrected through task 4, as the first

---

entry: 11
kind: plan-review
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: plan-review
route: findings
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: 2584174db
summary: Task 4 answers the four delivery findings, but it points at the wrong ledger entry, gives no way to make the route open-stage only, and puts the `--unchanged` reason in a packet section that such a write never reaches.
reviewer: independent · claude-bridge/claude-fable-5-2
meaning-unchanged: yes

## Read together
Only task 4 is new; the Meaning, items, research, Tests and Documentation sections are unchanged since entry 6.
- Purposes, wanted items: the scenario "the command, its exit code and its last lines, or what it observed when the proof is not a command" (proofs-observed-by-review), which task 4's second bullet now serves.
- Research: unchanged since entry 6.
- Meaning: the row "Summary checked · the check prints that section as the text to put to the owner", which the `shownOf` correction makes true for a summary of several lines; and the Decision that the `--unchanged` reason "lands in the plan ledger", which the third bullet keeps true after a second `plan written`.
- Tasks: task 4, read against the delivery review's findings (ledger entry 10) and the code at HEAD: `govkit/bin/lib/action.mjs` (`shownOf` line 38, `writtenPlan`, `meaningUnchanged`, the `meaning-unchanged` line at 463), `govkit/bin/lib/hand.mjs` (`reviewInputs`, lines 112-162), `govkit/bin/lib/render.mjs` (`splitOf`, `renderCard`), `govkit/cards/planning.md` (Routes), `tests/govkit/render.test.mjs:45-46`, `tests/govkit/action.test.mjs:556`, `tests/govkit/hand.test.mjs:602`.

## Research sufficient
unchanged since entry 6

## Research covers
The corrections touch `action.mjs`, `hand.mjs`, `render.mjs` (named as a reference only), the planning and delivery-review cards, the plan-ledger template and three test files. Each was read at HEAD for this review. Two surfaces the task did not read far enough are the route filter in `renderCard` (second finding) and the two returns of `reviewInputs` (third finding).

## Meaning sound
unchanged since entry 6

## Tasks faithful
Task 4 realizes the three requirements its Realizes line names, one or more bullets each; no bullet realizes none. Each bullet answers one delivery finding (entry 10) and goes no further.
- `shownOf`: right diagnosis (the `m` flag ends the lazy match at the first line end), and the changed test, with a blank line and a bullet list in the summary, would fail on the present code and pass on the corrected one. Followable.
- The proof that is not a command: followable; shown by reading, with `check-cards.mjs` for the schema.
- The `--unchanged` reasons: the function, the joined line and the `start` output are followable, and the extended test (a free `plan written` between the `--unchanged` one and the review) is exactly the case the delivery review found. The packet part does not do what it is for: third finding.
- The planning card's route: the outcome and its test line are clear, the means are not: second finding.
- The task names the delivery review as "ledger entry 9"; it is entry 10: first finding.
The proof is four short commands (two named tests, the ten-test render file, the schema check), none suite-sized. The Realizes line names no Meaning label, so the worker's packet carries no Meaning line; for a correction whose every bullet is self-contained this is enough.

## Requirement changes right
unchanged since entry 6

## Tests reviewed
Task 4 writes no new test; it widens two named tests and changes one assertion.
- The multi-line summary in "an approval changed after the check is refused…": protects scenario 1 of shown-summary-checked against the one-line-only print, in the fixture that already exists. Right.
- The second, free `plan written` in "plan written with --unchanged…", asserting the committed line and the `start` output: protects the reason reaching the ledger and the reviewer in the planner's context. Right. Nothing asserts what a handed reviewer's packet holds (third finding).
- `render.test.mjs` line 45 without `delivery corrected`: right, once the means are settled (second finding).
The Tests section itself is not changed; the task carries the three changes, which is enough for its worker.

## Documentation reviewed
The diff changes no drafted text. `action-command.md`'s "the next plan review's `meaning-unchanged` line quotes it" stays true with the reasons joined. No edit needed.

## Independence right
unchanged since entry 6

## Findings
- [corrected] 1. Task 4 says "Correct what the delivery review's findings (ledger entry 9) name". Entry 9 is the evidence entry for task 3, whose Findings section is "none"; the delivery review is entry 10. The worker for this task runs with the worker card as on main, which does not yet hold the sentence that points to the newest delivery-review entry, so the number in the task is its only pointer. Replace "ledger entry 9" with "ledger entry 10" · evidence: `plans/observed-proofs-and-cheap-corrections/ledger.md`, entries 9 (`kind: evidence`, `task: 3`) and 10 (`kind: delivery-review`); plan task 4, Do, first line · touches: tasks · touches tasks: corrected to entry 10
- [corrected] 2. The fourth bullet names `govkit/cards/planning.md` as the file to change, but nothing in the card can make `delivery corrected` an open-stage route. `renderCard` (`render.mjs:81`) prints a route on a stage when one of its deciding steps is printed there; the route's only deciding step, `settle-findings`, is step 2, printed on both stages (`splitOf` returns `settle: [1]`). The other open-stage routes are open-only because their steps come after the cut, and no such step decides this route. A worker told to correct "nothing else" must either invent a step (which breaks the labels asserted at `render.test.mjs:42-43`) or change `render.mjs`, which the task names only as a reference. Say the means: in `govkit/bin/lib/render.mjs`, `renderCard`, on the intent stage a step that `splitOf` lists in `settle` does not count as a deciding step, so a route decided only by such steps is printed on the open stage alone; the card is not changed; `render.test.mjs` line 45 as the task says. (`withdrawn`, `intent approved` and the default routes are unaffected: each has another deciding step or none.) · evidence: `govkit/bin/lib/render.mjs:51-58, 71, 81`; `govkit/cards/planning.md` Routes, "delivery corrected … Decided by: `settle-findings`"; `tests/govkit/render.test.mjs:38-46` · touches: tasks · touches tasks: the bullet now names render.mjs renderCard as the means, checked at render.mjs:51-58 and 81
- [corrected] 3. The packet part of the third bullet is written into a section that an `--unchanged` write never reaches, so a handed plan reviewer is still not shown the reason (the delivery review's third finding, for the handed case). `reviewInputs` builds the bounded packet with its "Meaning" section (`hand.mjs:157-158`) only when the Meaning at HEAD equals the Meaning at the earlier review's base (`again`, line 126). `--unchanged` is accepted only when the Meaning differs from the newest `plan written`, which is that base, so after it `meaningMoved` is true and the packet is the full one (line 155, "the Meaning changed since the earlier review"; `hand.test.mjs:602`), which has no "Meaning" section; a first review after an `--unchanged` write gets the first-review packet, which has none either. The delivery review's remark that the bounded packet prints "yes" after such a commit was mistaken on this. Change the bullet: `reviewInputs` adds one input, `Written with --unchanged since the last plan review: <reasons>`, to every plan-review packet when the function returns any (first, full and bounded alike), and the test "re-review: a changed Meaning gives the full plan-review packet…" in `tests/govkit/hand.test.mjs` asserts it, or, if its fixture cannot cheaply take an `--unchanged` route, the `--unchanged` test in `action.test.mjs` hands one plan review and asserts the packet. Add to the proof the one test changed. In the same bullet say that the `meaning-unchanged` line stays `no` when the Meaning at HEAD is not the one last written, whatever the function returns · evidence: `govkit/bin/lib/hand.mjs:124-126, 155-158`; `govkit/bin/lib/action.mjs:386-399, 463`; `tests/govkit/hand.test.mjs:602-612`; ledger entry 10, third finding · touches: tasks · touches tasks: the input goes into every plan-review packet, the line stays no when the Meaning moved, and the hand test is named; checked at hand.mjs:120-126

---

entry: 12
kind: plan-review
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: plan-review
route: passed
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: 7b45d3f03
summary: The three corrections to task 4 are right against the code at HEAD: the delivery review is ledger entry 10, the route filter in `renderCard` is the place that makes `delivery corrected` open-stage only, and the `--unchanged` reasons now go into every plan-review packet. No finding.
reviewer: independent · claude-bridge/claude-fable-5-2
meaning-unchanged: yes

## Read together
Only task 4's Do and Proof lines changed since entry 11 (`git diff 2584174db 7b45d3f03`: the plan's task 4, and the ledger's entry 11).
- Purposes, wanted items: unchanged since entry 11.
- Research: unchanged since entry 11.
- Meaning: unchanged since entry 11; the packet says it is unchanged since its approval.
- Tasks: task 4 at HEAD, read against the settled findings of entry 11 and the delivery review's four findings (ledger entry 10), and against `govkit/bin/lib/render.mjs` (`splitOf` 51-58, the route filter at line 81), `govkit/bin/lib/hand.mjs` (`reviewInputs`, 120-162), `govkit/bin/lib/action.mjs` (`shownOf` 38, `writtenPlan` 78, `meaningUnchanged` 292-298, the `meaning-unchanged` line 462-463), `govkit/cards/planning.md` (Routes), `tests/govkit/render.test.mjs:45`, `tests/govkit/action.test.mjs:556-579`, `tests/govkit/hand.test.mjs:540-546, 602-612`.

## Research sufficient
unchanged since entry 11

## Research covers
The corrections name `render.mjs` `renderCard`, `hand.mjs` `reviewInputs` and one more test file (`hand.test.mjs`); each was read at HEAD. No surface the corrected bullets touch is left unnamed: `hand.mjs` already imports from `action.mjs` (`meaningUnchanged`), so the new function reaches the packet by an export.

## Meaning sound
unchanged since entry 11

## Tasks faithful
The Realizes line is unchanged. The three corrections:
- Entry 10: the ledger's entry 10 is `kind: delivery-review`, `route: findings`, and holds the four findings the four bullets answer. Right.
- `delivery corrected` on the open stage only: the route filter at `render.mjs:81` prints a route when one of its deciding steps is among the stage's labels; on the intent stage `settle-findings` (index 1, the only member of `split.settle`) is among them, and it is the only deciding step of `delivery corrected` (planning card, Routes). Leaving `settle` steps out of the count on the intent stage drops that route there and no other: `intent approved` and `intent approved and planning` are decided by `approve-intent`, `withdrawn` by `approve-intent` too, and `blocked` and `findings` are added outside the filter. The open stage's steps and routes are untouched, so the labels asserted at `render.test.mjs:42-43` and the open routes at line 46 stand; line 45 is the one assertion to change, as the bullet says. Followable from the repository alone.
- The `--unchanged` reasons in the packet: `reviewInputs` has three returns (first review, full re-review, bounded re-review), and the bullet now asks for the input on all three, which is what reaches a handed reviewer after an `--unchanged` write (the Meaning then differs from the earlier review's base, `hand.mjs:124-125`, so the packet is the full one). The line staying `no` when the Meaning at HEAD is not the one last written matches the guard already at `action.mjs:463` (`meaningUnchanged`). The hand fixture's `sendBack(…, true)` takes the owner's route (`hand.test.mjs:544-545`), so the named hand test needs one `--unchanged` route written in place; the bullet's fallback (hand one plan review inside the `--unchanged` test of `action.test.mjs`) covers the case where that is not cheap. Followable.
The proof names each changed test and stays short: two or three named tests, the render file and the schema check. If the worker takes the fallback, no hand test changes and the proof's fourth part is covered by the `action.test.mjs` command already named; the wording "the one hand test changed" allows for this, and the worker's evidence should say which way it went. Not a finding.

## Requirement changes right
unchanged since entry 11

## Tests reviewed
One assertion is added since entry 11: the packet holds `Written with --unchanged since the last plan review: <reasons>`, in the hand test "re-review: a changed Meaning gives the full plan-review packet…" or, failing that, in the `--unchanged` test of `action.test.mjs`. It protects the one behaviour entry 11 found unasserted (the reason reaching a handed reviewer) in an existing fixture, at the lowest cost. The rest is unchanged since entry 11.

## Documentation reviewed
unchanged since entry 11

## Independence right
unchanged since entry 11

## Findings
none

---

entry: 13
kind: evidence
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: execute
route: delivered
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: 1b5a70a51
summary: Task 4 corrections made: shownOf reads the whole section, non-command proofs are recorded as observed, --unchanged reasons reach the plan review and the ledger, delivery corrected prints on the open stage only.
task: 4
outcome: done
worker: tasks-20261205033433 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/action.mjs`: `shownOf` now ends the section at the next `## ` line or the end of the body (`(?=\n## |(?![\s\S]))`). New exported `unchangedReasons(repo, t)` returns the `Govkit-Meaning-Unchanged` reasons of every `plan written` commit since the last plan-review route, oldest first. The plan-review entry's `meaning-unchanged` line is `wording: <reasons joined with "; ">` when the Meaning at HEAD is the one last written and reasons exist (`yes` with none, `no` when the Meaning moved). `govkit start plan-review` prints `Written with --unchanged since the last plan review: <reasons>` in its inputs.
- `govkit/bin/lib/hand.mjs`: `reviewInputs` adds the input "Written with --unchanged" (same sentence) to every plan-review packet, first, full and bounded.
- `govkit/bin/lib/render.mjs`: on the intent stage a step in `split.settle` does not decide a route, so `delivery corrected` prints on the open stage alone. The planning card is unchanged.
- `govkit/cards/delivery-review.md` step 2 and the "Proofs run" section in `govkit/records/plan-ledger.md`: a proof that is not a command is recorded as what the reviewer observed and where.
- Tests: `check-route.test.mjs` (approval's shown section has a blank line and a bullet list, and the check prints all of it); `action.test.mjs` (a second free `plan written` after `--unchanged`, then the start output prints the reason and the committed line still quotes it); `render.test.mjs` (intent-stage routes without `delivery corrected`); `hand.test.mjs` (new test, and `sendBack` takes an optional `unchanged` reason).

## Proof observed
- `node --test --test-name-pattern "an approval changed after the check is refused" tests/govkit/check-route.test.mjs`: 1 pass, 0 fail.
- `node --test --test-name-pattern "plan written with --unchanged" tests/govkit/action.test.mjs`: 1 pass, 0 fail.
- `node --test tests/govkit/render.test.mjs`: 10 pass, 0 fail.
- `node --test --test-name-pattern "plan written with --unchanged gives" tests/govkit/hand.test.mjs`: 1 pass, 0 fail.
- `node govkit/bin/check-cards.mjs`: exit 0.
passed

## Differs from the task
Slightly: the hand test is a new test ("re-review: a plan written with --unchanged gives the full plan-review packet…") instead of an assertion added to the changed-Meaning test, because that test's fixture takes the owner route. I added an optional `unchanged` argument to `sendBack` to reach the `--unchanged` route. Nothing else differs.

## Findings
none

---

entry: 14
kind: delivery-review
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: delivery-review
route: passed
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: 505408002
summary: Task 4 corrects all four findings of entry 10 as the task says; its five proofs passed when this review ran them, and nothing is open.
reviewer: independent · claude-bridge/claude-fable-5-2

## Tasks delivered
Tasks 1 to 3: unchanged since entry 10, except where task 4 corrects them (below).

- **Task 4 (corrections after the delivery review):** the delivery matches the task, bullet by bullet, read in the diff `5b2751915..505408002` and in the files at 505408002.
  - `shownOf` (`govkit/bin/lib/action.mjs:38`) now ends the section at the next `## ` line or at the end of the body (`(?=\n## |(?![\s\S]))`). The check-route test gives the approval a summary of a sentence, a blank line and two bullets, followed in the entry by the template's "## What changed" section, and asserts the check's output ends with exactly that text. First finding of entry 10: corrected.
  - `govkit/cards/delivery-review.md` step 2 and the "Proofs run" section of `govkit/records/plan-ledger.md` each say a proof that is not a command is recorded as what the reviewer observed and where. Second finding: corrected.
  - `unchangedReasons` (`action.mjs:300-309`) returns the `Govkit-Meaning-Unchanged` reasons of this plan's `plan written` commits since the last plan-review route, oldest first. The `meaning-unchanged` line is `wording: <reasons joined with "; ">` only when `meaningUnchanged` holds, `yes` with no reasons, `no` otherwise (`action.mjs:474`). `start plan-review` prints `Written with --unchanged since the last plan review: …` in its inputs (`action.mjs:227`), and `reviewInputs` (`hand.mjs:143-144`) adds the same sentence to `inputs`, which every plan-review packet carries, full or bounded. Third finding: corrected. The plan-review card's step 1 still says to judge the reason when the entry's `meaning-unchanged` line says so, while the reviewer now reads it in the inputs; the task did not ask for the card to change, the reason is in front of the reviewer either way, and I do not raise it.
  - `renderCard` (`govkit/bin/lib/render.mjs:73-74, 83`): on the intent stage a `settle` step does not decide a route. Observed with `node govkit/bin/render.mjs planning --stage intent`: routes `intent approved`, `intent approved and planning`, `withdrawn`, `blocked`, `findings`; with `--stage open`: `plan written`, `delivery corrected`, `withdrawn`, `blocked`, `findings`. `govkit/cards/planning.md` is not in the diff. Fourth finding: corrected.
  - Differs from the task, as evidence entry 13 says: the hand assertion is a new test, "re-review: a plan written with --unchanged gives the full plan-review packet, with the reason as an input", with an optional `unchanged` argument added to the helper `sendBack`, rather than an assertion in the changed-Meaning test or in the action test, the two forms the task names. It shows what the task asked (the input in a handed packet after an `--unchanged` write, and that the packet is the full one), in the test file that owns packets, at about two seconds. Accepted as delivered.
- Proofs, each run once by this review in the worktree at 505408002 under `timeout 120` (this entry's template has no "Proofs run" section yet, so the runs are recorded here):
  - `node --test --test-name-pattern "an approval changed after the check is refused" tests/govkit/check-route.test.mjs` · exit 0 · `# tests 1`, `# pass 1`, `# fail 0`, `# duration_ms 634`.
  - `node --test --test-name-pattern "plan written with --unchanged" tests/govkit/action.test.mjs` · exit 0 · `# tests 1`, `# pass 1`, `# fail 0`, `# duration_ms 2273`.
  - `node --test tests/govkit/render.test.mjs` · exit 0 · `# tests 10`, `# pass 10`, `# fail 0`, `# duration_ms 125`.
  - `node --test --test-name-pattern "plan written with --unchanged gives" tests/govkit/hand.test.mjs` · exit 0 · `# tests 1`, `# pass 1`, `# fail 0`, `# duration_ms 2115`.
  - `node govkit/bin/check-cards.mjs` · exit 0 · `6 actions, 5 rules, 7 records, 2 topics, 8 profiles: no problems`.
  No run reached the limit. The proofs of tasks 1 to 3 were not run again. The proofs show the first, third and fourth corrections; the second (card and template wording) was judged by reading, and `check-cards` shows only that the files still load.

## Nothing unplanned
none. Every file in the diff since 5b2751915 is named by task 4 (`action.mjs`, `hand.mjs`, `render.mjs`, the delivery-review card, the plan-ledger template, the four test files); the plan and its ledger are the planning and route commits. The files entry 10 explained (`govkit/docs/action-command.md`, `govkit/docs/hand-over.md`, `govkit/rules/always.md`) are unchanged since entry 10.

## Tests and documents delivered
- Tests: the four that task 4 names were changed or added as said above and each was run with exit 0. They are small, in-process, and each asserts through the command's output or the committed entry. The new hand test is the one departure from the plan's wording, explained under task 4. All other tests: unchanged since entry 10.
- Documents: no document changed since entry 10. Entry 10's one exception is gone: `action-command.md`'s "The check prints the approval's 'Shown to the owner' section" is now true of a section of any length. Its sentence "the next plan review's `meaning-unchanged` line quotes it" stays true (the line now quotes every reason since the last plan review, not only the newest commit's). `hand-over.md`'s list of what a review packet holds does not name the new "Written with --unchanged" input; the plan did not ask for it, the input comes from the repository and not from the calling context, so the paragraph's claim holds, and it can be read from `reviewInputs`. Nothing is named for removal.

## Scenarios shown
- **shown-summary-checked · What is recorded as approved is what was shown · 1** (the check prints the summary): now shown for a summary of several lines with a blank line, by the changed check-route test, run above. Scenarios 2 to 5: unchanged since entry 10.
- **proofs-observed-by-review · The delivery review observes each proof · 1** (the command, exit code and last lines, or what was observed when the proof is not a command): now shown whole by the delivery-review card's step 2 and the "Proofs run" template section, read at 505408002. Scenarios 2 to 6: unchanged since entry 10.
- **corrections-cost-their-worth · A correction goes only as far back as it must · 2** (a wording-only Meaning correction is written without the owner, with its reason in the plan ledger): now shown also when a second, free `plan written` follows the `--unchanged` one, by the action test (the committed line reads `meaning-unchanged: wording: the budget is stated in hours, not minutes`), and the reason reaches the reviewer before the review is written, by the same test (start output) and the new hand test (packet). The other scenarios of this requirement, and of "Fresh workers by default": unchanged since entry 10.
- **asks-and-task-writing** (both requirements): unchanged since entry 10.
- The requirements, once changed as the items say, are true of what was built, with entry 10's exceptions now corrected.

## Findings
none

---

entry: 15
kind: completion
record: plan-ledger
plan: observed-proofs-and-cheap-corrections
action: completion
route: accepted
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: Yes
base: a534e3a7e
summary: Accepted: the shown summary is guarded, corrections go only as far back as they must, the delivery review observes each proof, and asks take one word; merged with both offered follow-ups kept open.
outcome: accepted

## Scenarios
All reported by the agent in the acceptance ask, item by item, with the evidence named; the owner observed the asks of this session and the constitution wording.
- shown-summary-checked · R6 · 1-5: the check-route tests (multi-line summary printed; approval change refused and named; no check refused; only words, route, date and `checked:` written), and the planning card for the owner's other choice; proofs run by the delivery reviews (entries 10 and 13).
- corrections-cost-their-worth · Fresh workers by default · 1-6: the plan's Where lines; the first plan and delivery reviews by fresh workers (ledger); the `checkIndependent` test; both review cards; the planning card's note on a replaced meaning.
- corrections-cost-their-worth · A correction goes only as far back as it must · 1-5: the findings rule and this ledger's settled lines; the `--unchanged` test; both review cards; the `delivery corrected` test; the `needs-owner` refusal.
- proofs-observed-by-review · The delivery review observes each proof · 1-6: the delivery-review card, its "Proofs run" template section, the execute card, the plan-review card and testing standard; both delivery reviews ran the proofs and recorded command, exit code and last lines.
- asks-and-task-writing · Every ask can be answered with one word · 1-3: always-on rule 5 and AGENTS.md; the planning card's two asks; the completion card and follow-ups rule; the `accepted --check` test. Observed by the owner in this session's asks.
- asks-and-task-writing · Tasks are written from the code they change · 1-2: the check-route test of the early-Meaning message; the planning card's `write-tasks` step.
The project's declared check was run by the agent before the ask (172 pass, 0 fail), because the command on main refuses `accepted --check` while follow-ups are offered.

## Waived
none

## Follow-ups raised
- the-two-rounds-rule-counts-rounds-since-20261205 · new capability · open
- the-completion-check-in-govkit-yaml-does-20261205 · new capability · open (owner: "Yes")
- text-shown-to-the-owner-is-structured-in-20261205 · owner-approvals · open
- tasks-are-decomposed-into-short-sub-step-20261205 · new capability · open
- no-budget-is-set-or-approved-for-each-ch-20261205 · new capability · open
- govkit-hand-wait-prints-cost-0-for-a-ret-20261205 · new capability · open (owner: "Yes")
- fold-the-constitution-into-the-capabilit-20261205 · new capability · open
- execute-hands-all-of-a-change-s-tasks-to-20261205 · new capability · open
- a-change-s-cost-is-measured-reliably-aft-20261205 · new capability · open

## Not accepted
none

## Integrated
- Merged: a534e3a7e (change/observed-proofs-and-cheap-corrections) into main
- owner-approvals: added R7 · Every ask can be answered with one word
- owner-approvals: changed R6 · What is recorded as approved is what was shown
- work-contexts: added R2 · A correction goes only as far back as it must
- work-contexts: added R3 · Tasks are written from the code they change
- work-contexts: added R4 · The delivery review observes each proof
- work-contexts: changed R1 · Fresh workers by default
- Items delivered: shown-summary-checked, corrections-cost-their-worth, asks-and-task-writing, proofs-observed-by-review
