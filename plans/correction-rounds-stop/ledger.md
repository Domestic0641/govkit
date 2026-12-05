# Plan ledger: correction-rounds-stop

---

entry: 1
kind: approval
record: plan-ledger
plan: correction-rounds-stop
action: planning
route: plan written
date: 2026-12-05
session: 01a24859-fce6-718c-96d3-f2890ea5f2f9
authority: Yes
base: 2213544e5
summary: After a third review with findings since your last recorded answer, the kit refuses to send the work back for another correction until you answer.
approved: meaning
checked: 2026-12-05T22:43:48.812Z
recorded: 2026-12-05T22:43:53.259Z

## Approved
The Meaning part of plans/correction-rounds-stop/plan.md as checked (fingerprint a23d050bc054).
## Shown to the owner
### How it will be built

- After a third review with findings since your last recorded answer, the kit refuses to send the work back for another correction until you answer.
- The count is read from the change's own ledger: reviews that sent the work back, after the last entry that holds your words; nothing else is kept.
- Plan reviews and delivery reviews count together; a worker's finding or a blocker is not a round.
- Your answer at the stop is passed to the refused route, and the kit writes it into the ledger as its own short entry, so the count starts again from it.
- When planning starts again on the change, it prints the count, so the agent comes to you before it makes corrections that would be refused.
- Left out: no limit after you have answered, and no change to how findings are raised, settled or reviewed.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The stop | the route command (`govkit/bin/lib/action.mjs`) | `plan written` without a new approval (unchanged Meaning or `--unchanged`) and `delivery corrected` are refused at three findings reviews since the owner's last words, unless the owner's words are passed |
| The owner's answer | the plan ledger template (`govkit/records/plan-ledger.md`) | a new short entry kind holding the owner's words at the stop |
| The count shown | planning's inputs | on re-entry, a line with the rounds since the owner's last answer |
| The rule | `govkit/rules/findings.md`, "Two rounds, then the owner" | says the command holds the limit and how the owner's answer is passed |
| The trace | `govkit/trace.md` | names the command for the requirement |

### Simpler alternatives considered

- Keep it as a written rule only: that is today, and nothing stops an agent that forgets it.
- Only print a warning with the count: an unattended agent can read past a warning, so it would not hold.
- Refuse the third review's own findings route: the review's findings would then not be recorded, and the owner could not see what keeps failing.

### Risks and assumptions

- Assumes: every plan review and delivery review, a re-check in the planner's context included, writes a ledger entry with its route (checked: research #9, the route code and a past ledger).
- Assumes: only owner-decided entries carry an authority other than "none needed" (checked: the route code writes "none needed" for every other entry).
- Risk: an agent passes words the owner did not say to lift the stop → the same as any `--owner` route today: the words are recorded where the owner sees them, and the authority rule forbids it.
- Risk: the stop refuses a route in a case not foreseen, and a change is held up → the refusal says what to do, and the owner's words always let it go on.

How it is reviewed: by a fresh reviewer, who tests each risk and assumption it states. Why: A gate in the route command that is rarely triggered, so a mistake would go unnoticed for a long time; it also decides how the owner's answer is recorded.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
first approval
## Follow-ups read
none open

---

entry: 2
kind: plan-review
record: plan-ledger
plan: correction-rounds-stop
action: plan-review
route: findings
date: 2026-12-05
session: 01a24859-fce6-718c-96d3-f2890ea5f2f9
authority: none needed
base: e86f00cd6
summary: The approach holds and its assumptions are true in the code and the past ledgers, but two places that tell the agent "no owner is needed" for a correction are left unchanged: the route hint of `start planning` and `govkit/docs/action-command.md`.
reviewer: independent · claude-bridge/claude-fable-5-2
level: review
meaning-unchanged: yes

## Read
At e86f00cd6: the packet (the review purpose, the item third-round-stopped-by-command, the review requirements R1 to R8, research #9, the plan's Meaning and Tasks, the rules and both standards). In the repository: `govkit/bin/lib/action.mjs` (start, route, the withdrawn entry, the commit), `finding.mjs`, `records.mjs`, `framework.mjs` (how `records/README.md` gives the entry kinds), `inputs.mjs` (the findings block), `deliver.mjs` (how a Proof line is run), `govkit/records/plan-ledger.md`, `header.md`, `README.md`, `governance-ledger.md` (withdrawn), `govkit/rules/findings.md`, `govkit/trace.md`, `govkit/cards/planning.md` and the routes of the other cards, `govkit/docs/action-command.md`, the five ledgers under `plans/`, and `tests/govkit/action.test.mjs` and `flow.mjs` for the fixtures the Tests section names.

## Do the tasks carry the whole meaning and nothing more?
Each of the five scenarios has its step: the count and what is not counted (1.1), the refusal on the three correction routes (1.3), the owner's answer written to the ledger and the restart (1.2, 1.4), the count read from the ledger text alone (1.1), the count shown to planning (1.5), the rule and the trace (task 2). Nothing in the tasks goes beyond the Meaning. Every file named exists; `findingsOnPlan` and `findingsOnDelivery` are local to `tests/govkit/action.test.mjs` (lines 522 and 671) and `passPlanReview` and `execute` are in `tests/govkit/flow.mjs`. The owner-answer entry can be built as the plan says: `withdrawnEntry` (action.mjs:444) is a working precedent for an entry the command writes whole, the commit step appends every plan-ledger entry in `entries` to the worktree ledger (action.mjs:748), and an entry kind exists once `records/README.md` lists it (framework.mjs:446), so step 1.6 is needed for the code and not only as a document, and it is rightly in task 1. The proofs are short checks: I ran the three files of task 1's second command once (32 tests, under a second) and `check-cards.mjs` (exit 0); `render.mjs planning --whole` prints the rule today. Task 2's Where line is right: two short paragraphs in two files. One step is incomplete, see finding 2: the bullet "planning prints the count, so the agent comes to you before it makes corrections" is undercut by a hint the same output keeps printing.

## Are the Tests and Documentation sections sound?
Tests: sound. The first test is a pure function of ledger text and names what counts and what does not; the second is the only place the refusal and the release can be shown, and says why no smaller test reaches the route. It holds several assertions (three refused routes, the printed count, the recorded answer), which is acceptable for one flow whose fixture is costly; the plan says so. "No existing test changes" is believable: no route refuses on a count today. Documentation: the three documents named each have a file, a reader and a point, and the points are right. It is not complete, see finding 1: `govkit/docs/action-command.md` states the behaviour that changes, in two places, and is not named. `govkit/records/header.md` also lists the entry kinds and is only in task 1's Read line (a note).

## Are the stated risks true, and what was left out?
Assumption 1 (every review writes a ledger entry with its route): true. A review action's only routes are `passed` and `findings` (plan-review.md:66-70, delivery-review.md:46-50), the route writes the header's route line (action.mjs:596), and the five ledgers under `plans/` show it, in-context re-checks included. Assumption 2 (only owner-decided entries carry an authority other than "none needed"): true. action.mjs:594 writes the owner's words only for an approval or a completion entry on an owner's route and "none needed" for everything else; all 53 entries of the five ledgers agree. A completion `not accepted` therefore restarts the count too, which is right: the owner has answered. Research #9's sample checks out: in `plans/observed-proofs-and-cheap-corrections/ledger.md` the findings reviews after the approval at entry 3 are entries 4, 5 and 10. Risk 3 (invented owner words): limited as claimed, no worse than any `--owner` route. Risk 4 (an unforeseen refusal): limited as claimed; the count can only reach three straight after a third findings review, since any correction after it needs an answer that restarts it, and the two execute entries with route `findings` in `plans/stale-item-in-lists/ledger.md` show why the count must go by kind and not by route alone, as 1.1 says.
Left out: (a) what the count does when the ledger cannot be parsed. `findingsOf` (finding.mjs:16) swallows a parse error and returns nothing; a count written the same way would silently never stop anything, which is the very risk the plan's Why names. (b) A change already open with three rounds when this merges is stopped at its next correction; "Plans opened before this change are not looked at again" can be read as saying otherwise. (c) Owner words recorded elsewhere with the change (the reviewer line, and the plan's Review line written by `govkit level --owner`) do not restart the count; the plan rejects the first on purpose and is silent on the second. All three are notes. The research did not cover two surfaces the meaning touches: the route hint in `start` and `govkit/docs/action-command.md` (findings 1 and 2).

## Can the tasks deliver the meaning and serve the purposes?
Yes, once the two findings are corrected. The stop sits where every way back to correction passes: after a review's `findings` the next action is planning, whose only routes onward are `plan written` (with a new approval, which is the owner's answer, or without one, which is refused) and `delivery corrected` (refused); `withdrawn`, `findings` and `blocked` send nothing back for correction. The third review is still committed with its findings, so the owner can be shown what keeps failing. The meaning delivers the item as written and serves the review purpose and the Owner's time and Cost objectives. The other review requirements stay true: R7's corrections "with no stop for the owner" already yield to R8 at the third round today; R1 to R6 are untouched, since no review, finding or level changes. `approvedPlan`, `hasApproval` and `checkIndependent` find entries by kind, so a new entry kind between them does not disturb them. At the stop a Meaning changed only in wording goes as a revised Meaning with the owner (1.3), which is heavier than `--unchanged` but consistent with "the owner is asked".

## Is the plan's level right?
Yes. The change adds a refusal to the route command that every change passes, it is seldom triggered so a mistake would lie unseen, and it sets how an owner's answer is recorded; that deserves a fresh reviewer testing its assumptions. Challenge is not needed: the approach follows from the repository, the alternatives are few and are listed, and a wrong stop is lifted by the owner's words.

## What could be improved
One follow-up, returned as text for the planning session to add (for the capability owner-approvals): "`--owner` given on a route that needs no owner is dropped without a word. Why: `plan written` with the Meaning unchanged and `delivery corrected` accept `--owner "<words>"` and record nothing (action.mjs:523-526), so words the owner did give at a first or second round are lost and the agent is not told. Seen: while reviewing the plan correction-rounds-stop, whose step 1.4 keeps this below three rounds. Approach: refuse it, or record it. Not checked: whether any caller relies on passing it."

## Findings
- [corrected] The Documentation section and the tasks leave out `govkit/docs/action-command.md`, which states the behaviour this change makes untrue: that `plan written` with the Meaning unchanged "needs no `--owner`" and that `start planning` names the route without it (lines 166-172, and 175-177 for `--unchanged`), and that "the round limit is in the findings rule; counting rounds by command is not built" (lines 357-358). The documentation standard asks for every place that makes a changed statement; add the file to Documentation and to a task (the route's checks gain the refusal at three rounds and the owner-answer entry; the "not built" sentence goes). · evidence: govkit/docs/action-command.md:166-177, 357-358; plan.md Documentation and tasks 1 and 2 · touches: tasks · why: action-command.md added to Documentation and to task 2 (step 2.3)
- [corrected] Step 1.5 adds the count line in `govkit/bin/lib/inputs.mjs` only, but `start planning` on a plan whose Meaning is unchanged also prints the hint "To send corrected tasks back, no owner is needed: govkit route planning <name> "plan written"" (action.mjs:320-322). At three rounds the same output would say both that the corrections need the owner's answer first and that no owner is needed, which undoes the summary's "so the agent comes to you before it makes corrections that would be refused". Add a step: at three or more rounds the hint in `start` says the owner's answer is needed and how to pass it, and the second test asserts the hint as well as the count. · evidence: govkit/bin/lib/action.mjs:320-322; plan.md step 1.5 and the second test · touches: tasks · why: step 1.6 replaces the start hint at three rounds, and the second test asserts it
- [note] `govkit/records/header.md` line 2 lists the entry kinds and would lack `owner-answer`; it is in task 1's Read line but no step changes it. The executor should add the kind there with step 1.2. · evidence: govkit/records/header.md:2
- [note] Step 1.1 should refuse, not count zero, when the plan ledger cannot be parsed: `findingsOf` swallows a parse error, and a count that did the same would never stop anything. · evidence: govkit/bin/lib/finding.mjs:16
- [note] "Plans opened before this change are not looked at again" (Not included) reads as if open changes were exempt; as built, a change open at the merge with three rounds since the owner's last words is stopped at its next correction. Only this change is open now, so nothing is affected. · evidence: plan.md Not included; `git branch` shows one change branch
- [note] The owner's words written on the plan's Review line by `govkit level --owner` are recorded with the change and do not restart the count, like the reviewer line the Decisions reject; the item's scenario "The owner answers" is thus met only for answers that become a ledger entry. This errs towards asking the owner sooner. · evidence: plan.md Decisions "What counts as a round and as the owner's answer"; govkit/docs/action-command.md:21
- [note] Task 2's proof shows that the rule renders and the cards load, not that the text makes the point; the delivery review reads the wording, as the documentation standard has it. · evidence: plan.md task 2 Proof

---

entry: 3
kind: plan-review
record: plan-ledger
plan: correction-rounds-stop
action: plan-review
route: passed
date: 2026-12-05
session: 01a24859-fce6-718c-96d3-f2890ea5f2f9
authority: none needed
base: 2213544e5
summary: Re-check of the two corrected task findings: both are met; the notes on header.md and an unparsable ledger are folded into task 1.
reviewer: same context · claude-bridge/claude-opus-5-5
level: review
meaning-unchanged: yes


## What was corrected
- Finding 2.1: `govkit/docs/action-command.md` added to Documentation and as step 2.3 of task 2 (the two `plan written` exceptions hold below three rounds; the "not built" sentence goes); task 2's title, Read and Where lines follow.
- Finding 2.2: new step 1.6 replaces the `start planning` hint "no owner is needed" at three rounds; the second test now asserts the hint.
- Notes 2.3 and 2.4 folded in: step 1.8 lists `owner-answer` in `govkit/records/header.md`; step 1.1 refuses an unparsable ledger.

## Checked against
The two findings of entry 2; `git diff a85b3a62a..ff81d79f6 -- plans/correction-rounds-stop/plan.md`; `govkit/docs/action-command.md` lines 166-177 and 357-358; `govkit/bin/lib/action.mjs` lines 320-323 (the hint); `govkit/records/header.md` line 2. The Meaning is unchanged (the route said so); each step names one file.

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: correction-rounds-stop
action: execute
route: delivered
date: 2026-12-05
session: 01a24859-fce6-718c-96d3-f2890ea5f2f9
authority: none needed
base: d2d835c67
summary: task 1: the route command counts the rounds and stops the third correction
task: 1
outcome: done
worker: tasks-20261205224838 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/finding.mjs`: new exported `roundsSince(text)` gives `{count, entries}`: plan-review and delivery-review entries with route `findings` after the last entry whose authority is not "none needed". A ledger that cannot be parsed throws (not counted as zero).
- `govkit/records/plan-ledger.md`: new entry kind `owner-answer` (whole entry written by the command; authority is the owner's words; summary says how many rounds; section "Rounds answered" lists the review entries).
- `govkit/bin/lib/action.mjs`: `STOP_AT = 3`. In `route`, on an open change, `plan written` taken ownerless (Meaning unchanged or `--unchanged`) and `delivery corrected` are refused with `owner-action` at three or more rounds unless `--owner` is given (also under `--check`; nothing written). The refusal names the rounds and says to show the owner what keeps failing and why, and to retake the route with `--owner "<their words>"`. With `--owner` the route appends an owner-answer entry (`ownerAnswerEntry`, built like `withdrawnEntry`, validated) to the plan ledger in the same commit; below three nothing new is written. `--unchanged` with `--owner` stays refused, and at three or more the message adds that a wording change goes as a revised Meaning with the owner. An unreadable ledger at those routes is refused (`ledger-unreadable`). The `start planning` hint for an unchanged Meaning is replaced at three or more rounds by one that says the owner's answer is needed first and how to pass it with `--owner`.
- `govkit/bin/lib/inputs.mjs`: planning's inputs on an open change print, under the open findings, "Rounds since the owner's last answer: N (entries …)." and at three or more that the corrections need the owner's answer first.
- `govkit/records/README.md`: plan-ledger row lists `owner-answer`. `govkit/records/header.md`: `kind` line lists `owner-answer`. (Readers: whoever reads the records; point: the plan ledger holds the owner-answer kind.)
- `tests/govkit/action.test.mjs`: the two tests named in Tests ("rounds since the owner: counted from the ledger text alone" and "…a third round's correction needs the owner, whose answer is recorded").

## Proof observed
- `node --test --test-name-pattern "rounds since the owner" tests/govkit/action.test.mjs`: 2 pass, 0 fail.
- `node --test tests/govkit/framework.test.mjs tests/govkit/records.test.mjs tests/govkit/render.test.mjs`: 32 pass, 0 fail (after the one-line change under "Differs").
- Also run: whole `tests/govkit/action.test.mjs` 41 pass, 0 fail; `node govkit/bin/check-cards.mjs`: no problems.
passed

## Differs from the task
`tests/govkit/framework.test.mjs` line 27 asserts the plan ledger's entry kinds exactly; it failed once `owner-answer` was added to the README (step 1.7), so I added `'owner-answer'` to that list (before `completion`). The plan said no existing test changes; this one line was forced by 1.7. Also, the stop check comes before the open-findings check, so at three rounds a route with an open finding is refused with owner-action first. The owner-answer entry's `route` header holds the route the owner's words let through (`plan written` or `delivery corrected`). Under `--check` the entry is not built (nothing is written).

## What could be improved
none

## Findings
- [note] The tests/govkit/framework.test.mjs entry-kind list changed with step 1.7 and was not in the task's file list · evidence: tests/govkit/framework.test.mjs:27

---

entry: 5
kind: evidence
record: plan-ledger
plan: correction-rounds-stop
action: execute
route: delivered
date: 2026-12-05
session: 01a24859-fce6-718c-96d3-f2890ea5f2f9
authority: none needed
base: d2d835c67
summary: task 2: the findings rule, the trace and the command's design say the command holds the limit
task: 2
outcome: done
worker: here · claude-bridge/claude-opus-5-5

## Done
- `govkit/rules/findings.md`, "Two rounds, then the owner" (reader: the agents running the kit; policy): plan and delivery reviews count together, a worker's finding or a blocker is not a round, the command counts from the plan's ledger and refuses `plan written` without a new approval and `delivery corrected` at three, `start planning` prints the count; the owner's answer is passed with `--owner` and recorded, restarting the count.
- `govkit/trace.md` (reader: whoever maintains the kit; context): the row for the requirement names `roundsSince` in `bin/lib/finding.mjs`, the stop in `route` and the `owner-answer` entry beside the rule.
- `govkit/docs/action-command.md` (reader: whoever maintains the kit; context): a paragraph after the two `plan written` exceptions says they and `delivery corrected` hold below three rounds, what happens at three, what `start planning` prints and that `--unchanged` stays refused with `--owner`; the "Not carried" sentence no longer says counting rounds is not built.

## Proof observed
`node govkit/bin/render.mjs planning --whole` prints the new "Two rounds, then the owner" text (lines 644-656 of its output); `node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 8 profiles: no problems", exit 0. passed

## Differs from the task
no

## What could be improved
none

## Findings
none
