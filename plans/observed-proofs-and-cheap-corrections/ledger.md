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
