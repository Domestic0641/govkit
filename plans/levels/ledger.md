# Plan ledger: levels

---

entry: 1
kind: approval
record: plan-ledger
plan: levels
action: planning
route: plan written
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: First look is an educated guess based on the human intent and the context of the repo and history and follow Ups. The userntitnent is often highly surmisable. Appprve
base: fd81684ec
summary: Every piece of work carries three ratings: risk, openness and reach, each low, middle or high, each with one line of reason. They take the place of the review l
approved: meaning
checked: 2026-12-07T05:20:54.884Z
recorded: 2026-12-07T05:23:28.146Z

## Approved
The Meaning part of plans/levels/plan.md as checked (fingerprint 6fde057e2426).
## Shown to the owner
### How it will be built

- Every piece of work carries three ratings: risk, openness and reach, each low, middle or high, each with one line of reason. They take the place of the review level.
- The first look is an educated guess, made when planning starts from your intent and from what the repository, its history and its follow-ups show, and told to you in one line. At the ask the ratings are firm and shown with their reasons and a line "After your yes: …". After your yes an agent can only raise a rating, with a reason; only your words lower one.
- One rule turns the ratings into everything else: which path the work takes, whether its plan is reviewed, which questions that review asks, how far research goes, which sections a plan must hold, and who checks the result.
- Simple work (risk low, openness low, reach low or middle) is asked once. The ask shows what is wanted, the exact text of any requirement it changes, the parts affected, the tasks and the ratings. Then it is built by a worker you can see, checked, merged on that same yes, and you get a report. No plan review and no second ask. This replaces direct work.
- All other work goes as today: you approve what is wanted and the plan, a fresh reviewer reviews the plan, you accept at the end. The planner no longer reviews its own plan: that lightest level goes.
- On an open problem (openness middle or high) the reviewer is also asked whether the research is enough and whether a better way exists. When risk is high, a fresh session checks the result.
- Every plan, on either path, lists the parts of the repository the work affects and the evidence of the project's own that was read. Reach is rated from that list, and a task may not touch a file outside it.
- An agent is shown only the steps and the record sections the ratings call for, so what it is given for simple work is visibly shorter.
- Simple work stops for you in three cases only: a rating rises so that it no longer fits (its plan is then reviewed before more is built, and you accept at the end), a finding cannot be settled within what you approved, or it would make untrue a requirement its plan did not name.
- The texts that speak of direct work or of the three review levels are rewritten, and one live trial with a real agent on a scratch project shows the simple path working (four runs, at most 20 dollars).
- Left out: which model each role runs on (the next change), a review before your approval, and wanted items folded into the plan for work beyond the simple path.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The three ratings | `govkit/records/plan.md` (the lines above the first section), `govkit/bin/lib/plan.mjs` | Three lines, Risk, Openness and Reach, each a rating and a reason, replace the Review and Why lines. A plan that still holds a Review line is read as before. Exists as the level; changed. |
| What follows from the ratings | new: one function in `govkit/bin/lib/plan.mjs`, asked by every command below | From three ratings it gives: the path, whether a plan review is due, the review's questions, how far research goes, the plan's required sections, whether a fresh session checks the delivery, and the "After your yes" line. Missing today: the level is read in about 30 places. |
| Setting a rating | `govkit/bin/lib/level.mjs`, `govkit/bin/govkit.mjs` | `govkit level` sets one rating with a reason. Before the yes it writes to the drafts; after it, an agent may only raise, and the owner's words set any rating or name the simple path. Exists for the level, on an open change only; changed. |
| The first look | `govkit/bin/lib/action.mjs` (start of planning), `govkit/cards/planning.md` | The start of planning asks for the three first-guess ratings and prints the one line to tell the owner; no draft is made before they are given. Missing. |
| Parts affected | `govkit/records/plan.md`, `govkit/bin/lib/plan.mjs` | A required section on every path: each part with what changes there, and the project's own evidence that was read. The check refuses a task that names a file outside it. Missing ("What changes where" is optional and stays, for other work only). |
| The simple plan | `govkit/records/plan.md`, `govkit/bin/lib/action.mjs` (draft, open), `govkit/bin/lib/record-cmd.mjs` | A plan drafted with no item opens with "What is wanted" (why, what changes, you will see, not included, and requirement blocks in an item's form), then Parts affected, then the tasks. Missing. |
| A condition on a step or a section | `govkit/bin/lib/framework.mjs` (a `When:` line on a step), `govkit/bin/lib/render.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/inputs.mjs` | A step says when it is due, in fixed words the function reads; a review question's section follows its step; the plan's sections follow the function. The card, the draft and the completeness check all show and ask only what is due. Exists for stages and for the level (by a step's name); changed to one mechanism. |
| The ask | `govkit/bin/lib/plan.mjs` (what the owner is shown), `govkit/records/plan-ledger.md` (approval) | The plan ask shows the three ratings with their reasons and "After your yes: …" where it showed the level. A new ask for simple work. The acceptance ask and the report name the ratings and any raise. Exists; changed. |
| The simple path's routes | `govkit/bin/lib/action.mjs` (route, next, the reviewed-plan guards), `govkit/bin/lib/deliver.mjs` | On the simple path `plan written` goes to execute, and execute, the delivery check and completion rest on that commit where they rest today on a passed plan review. Once a rating leaves the simple path they need a passed review again. Missing. |
| The plan review | `govkit/cards/plan-review.md`, `govkit/records/plan-ledger.md`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs` | Always by a fresh reviewer at the first review. Six questions, two of them new (are all affected parts listed; are the ratings right); the two on research and a better way only when openness is middle or high. Exists; changed. |
| The delivery review | `govkit/cards/delivery-review.md`, `govkit/bin/lib/deliver.mjs` | A fresh session also when risk is high. On the simple path one question replaces two: does the result stay within its listed parts, its ratings and every requirement the plan did not name. Exists; changed. |
| Completion | `govkit/cards/completion.md`, `govkit/bin/lib/complete.mjs` | On the simple path the acceptance step is not due: the route merges on the recorded yes, applies the plan's requirement text as it does an item's, and prints the report. Exists for items with an acceptance; changed. |
| Research | `govkit/rules/research.md`, `govkit/cards/planning.md`, `govkit/bin/lib/inputs.mjs` | The start of planning says how far research goes; the research steps are not due on the simple path. Exists by the level; changed. |
| The rule on rating work | `govkit/rules/independent-review.md` becomes `govkit/rules/ratings.md` | How each factor is rated and its floors, who rates, how a rating is raised and lowered, who reviews, what independent means. It holds the criteria two actions share; what follows from a rating is the command's. Exists as the level rule; rewritten. |
| When the kit applies | `govkit/rules/always.md` rule 4, and the block generated from it in `AGENTS.md` | All directed work is rated and goes through the kit; "directly" goes. Exists; rewritten. |
| This repository's own rules | `AGENTS.md` ("Direct work", the two ways to work) | One way to work; the simple path is named. Exists; rewritten. |
| The other texts | `govkit/cards/execute.md`, `govkit/cards/worker.md`, `govkit/rules/findings.md`, `govkit/rules/follow-ups.md`, `govkit/records/README.md`, `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`, `govkit/docs/completion.md`, `govkit/docs/what-every-record-asks.md`, `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `README.md` | Each sentence about the levels or direct work says what is true now. Exists; changed. |

### Simpler alternatives considered

- Keep direct work outside the kit and give ratings to governed work only: rejected, because direct work would still leave no record and run out of your sight, which is the first thing the item is for.
- Keep the three review levels and pick one from the ratings: rejected, because one word cannot say apart the review's questions, the research, the sections and who checks the result, and the lightest level (the planner reviewing its own plan) found nothing on our own record.
- A second, short card and record for simple work: rejected, because two sets of text would have to be kept true; a condition on the steps of the one set gives the same short result.

### Risks and assumptions

- Assumes: the command can send a route to a target other than the one its card names (checked: the route `corrected` already does, in the route code)
- Assumes: a plan review can be started when it is not the next action, so a raised rating can bring one in (checked: the start of an action lets planning and both reviews through)
- Assumes: a worker can be handed the tasks of a plan with no item (checked: the hand-over writes "Items: none" in the packet)
- Assumes: the code that applies an item's requirement blocks can apply the same blocks read from a plan (checked: read in the code, which takes the changes by capability and requirement number; not run)
- Assumes: the whole plan can be checked before the change is open, where today the tasks are written after it (checked: read in the code, where the check of the tasks reads the repository's files, which exist before the branch; not run)
- Assumes: this change itself is governed to its end by the kit as it is on the main branch today, so its own plan needs no ratings (checked: the kit's launcher runs the committed kit)
- Assumes: no project holds an open change at the old level check whose review has not passed; if one does, it gets a fresh review, which costs a few dollars and loses nothing (not checked)
- Risk: work is rated low when it is not, and so skips the plan review and your acceptance → the ask shows the ratings and their reasons before anything is built; the rule gives floors for a weakened guard and for harm that cannot be undone; the check of the result asks whether it stayed within its ratings and listed parts; a changed file outside the list sends the check to a fresh session; you get a report; and a merge can be reverted.
- Risk: an agent rates low to save effort → the rule says cost alone never lowers a rating; after your yes it cannot lower one at all; on reviewed work the reviewer judges the ratings.
- Risk: a condition hides a step that was due → every condition is read by the one function, which is tested for every combination of ratings, and a card is printed with a line saying which steps were left out and why.
- Risk: the guards that today rest on a passed plan review are loosened by mistake for reviewed work → the simple path's anchor is used only while the plan's ratings, as committed, are on the simple path; the tests of today's order stay and must pass unchanged.
- Risk: the change breaks the kit for this repository once merged → the full check runs on the merged code before the merge, and the kit can be run as it was at an earlier commit while a repair is made.
- Risk: agents in projects go on doing "direct work" from their old rules → a project's update replaces the rules block with the kit's files; until then the old kit and its rules stay consistent with each other.

How it is reviewed: by a fresh reviewer, who also looks for a simpler or better way and for what would make it fail. Why: by the ratings this change builds, the work is high on openness and on reach and at least middle on risk: how the ratings, the simple path and the conditions on steps are built had several workable shapes; it touches the cards, the record templates, the rules and about a dozen commands that depend on each other; and it removes a review and an ask for simple work, which weakens two guards, in every project at its next update.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
first approval
## Follow-ups read
- the-packet-for-a-plan-review-prints-a-re-20261206 · The packet for a plan review prints a research entry by the number the plan cites without checking that the entry concerns the plan (open when the Meaning was checked)
- the-delivery-check-lists-as-unplanned-th-20261206 · The delivery check lists as unplanned the files a merge of main brought into the change (open when the Meaning was checked)
- research-entries-are-numbered-when-writt-20261206 · Research entries are numbered when written, so two changes drafting at once can take each other's numbers before a plan cites them (open when the Meaning was checked)
- completion-s-not-accepted-route-refuses-20261206 · Completion's not-accepted route refuses the owner's reasons written as [open], as its own card asks, and findings refuses an owner decision (open when the Meaning was checked)
- after-a-delivery-finding-adding-a-task-r-20261206 · After a delivery finding, adding a task refuses the route 'delivery corrected' with advice that sends the planner in a circle (open when the Meaning was checked)
- a-research-report-does-not-close-the-que-20261206 · A research report does not close the questions it answers, and a packet can carry the question without its report (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: levels
action: plan-review
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 281a287e0
summary: The approach is sound and is the owner's design (ratings in place of the level, one function, conditions on the one set of cards, the simple path through the existing routes), and nothing decided for the second item is contradicted; but the plan cannot go ahead as written: work beyond the simple path that changes no requirement is left with no path at all, a wanted item rated simple is undefined, the simple plan drops the minimum-sufficiency answer the owner asked of every change, a simple requirement change is merged with nobody checking its scenarios, and the tasks promise that today's tests pass unchanged while several of them break the shared fixtures and pinned tests.
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
Commit 281a287e0. The packet whole, in its five parts: the six purposes, the item `work-is-rated`, the requirements now of the six capabilities, research entry 18, the plan (Meaning and Tasks), the rules and both standards. Beyond the packet: the whole planning conversation (`/tmp/rev6/discussion.md`, 2,735 lines, read in order; the owner's own lines weighed, the planner's not); the item `profiles-follow-the-ratings` and research entry 20 on the records branch; the research report behind entry 18 (`/tmp/rev6/out/levels-research.md`); the follow-ups the item takes up and the one on minimum sufficiency; `capabilities/planning.md`, `execution.md`, `records.md`, `model-selection.md`; `govkit/bin/lib/level.mjs` whole, and in `action.mjs` the start admission, the reviewed-plan guards, `planNeedsFresh`, `checkIndependent`, `itemsOf`, `readyToPlan`, `draftPlan`; in `plan.mjs` the levels, `withoutLevel`, `checkItem`, `protectedChanges`; `recordNew` in `record-cmd.mjs`; `accepted` and the publication lines in `complete.mjs`; the usage checks of `govkit.mjs`; the cards `planning`, `completion`, `delivery-review`; the plan and delivery-review templates; the rule `independent-review`; `install-manifest.txt`; `govkit.yaml`; the shared test fixtures (`fixtures.mjs`, `flow.mjs`, `hand-shared.mjs`) and the tests that pin the level, the rule's name and the plan template. No test was run.

## Do the tasks carry the whole meaning and nothing more?
Each scenario of the item was matched to a task. Five are not carried, or are carried against the item's own text: "Other work" for work that changes no requirement (finding 1); "Simple work" for a plan that names a wanted item (finding 2); the delivery review's "What the review judges" for a simple requirement change (finding 4); "the owner sees the ratings ... in every ask" for the ask about what is wanted (finding 7); and "A new fact" for a raise on work that is already on the reviewed path (finding 14).

Files: every path a task names exists, and `govkit/rules/ratings.md` is marked new. Two are wrong. `govkit/install-manifest.txt` lists folders (`rules`), not files, so step 11.7 has nothing to edit. `govkit/bin/govkit.mjs` is missing from task 7, though it refuses `open` and `draft … plan` without `--items` before any library code runs (finding 11).

Doable by a cheap executor from the repository alone: not everywhere. Task 3.2 has the first look given "before any draft exists" while 2.2 has the same command write "the plan draft" (finding 9). Step 6.3 composes the simple ask from a section whose form is only defined in 7.2 and 7.4 (finding 12). Step 5.2 says a review entry of a plan with a `Review:` line "holds what it holds today" while 9.5 and 9.6 take the level question off the card and the template and 5.3 renames the steps (finding 8).

Proofs: each is one to four named test files, which is the right size, and none is a suite. But the proofs of tasks 1, 3, 9 and 11 do not run the files those tasks break (finding 10), task 12's search fails as written (finding 15), and task 11's proof (the card check and the install test) shows that the kit loads, not that the renamed rule is shipped: the install test holds no list of rule files.

Where lines: all thirteen say "a worker", which is right; none is kept in the planning session. Nothing more than the meaning: mostly, see the last section for what the scenarios do not need (steps 2.3, 2.4, 3.3, the special case in 9.1, two of the five conditions in 5.3).

## Are the Tests and Documentation sections sound?
The Tests section names each behaviour, its risk and its method; a table-driven case for the one function and scratch repositories where the behaviour depends on the branch's history are the right methods, and the rule that no test reaches the host's real Paseo is stated. The live trial follows the live-check standard (a pass written first, one run read at once, at most two setup fixes, three counted runs, judged from what the agent did, a cost cap).

Not sound in four places. (1) The sentence the whole section rests on, "the fixtures that build such plans are left as they are and the tests of today's order pass unchanged", cannot hold (findings 8, 9 and 10). (2) No test is planned for a rating lowered by editing the plan file (finding 13) or for a raise on reviewed work (finding 14). (3) The line for tasks 11 and 12 leans on "the existing install test's list of shipped files", which does not exist. (4) The live trial tries only the case that should go well; the failure the research names as the commonest, work rated low that is not, is not tried (finding 16).

Documentation: each line names its file, reader, kind and point, and the points are right as far as they go. Three gaps. `govkit/docs/install-and-update.md` says "seen in direct work" (line 155) and is in no step (finding 15). The point for `govkit/rules/always.md` and for this repository's `AGENTS.md` does not say what becomes of work that changes no file (finding 6). And tasks 11.1 to 11.3 and 12.5 write policy wording (the rule on rating, always-on rule 4, this repository's rules, two definitions in `govkit/design.md`) on the worker profile, where this repository's rules give final wording to Fable at medium effort and definitions to the owner (note).

## Are the stated risks true, and what was left out?
Assumptions, each checked in the code:
- A route can go to a target its card does not name: true (`action.mjs`, the route `corrected`, about lines 608 to 617).
- A plan review can start when it is not next: true (`action.mjs:280`).
- A worker can be handed the tasks of a plan with no item: true (`hand.mjs:189`).
- An item's requirement blocks can be read from a plan: plausible, not certain. `requirementChanges` takes parsed items (`complete.mjs:67`), and an item's headings (`## Capability:` down to `##### Scenario:`) cannot sit unchanged under a plan's `## What is wanted`, because the plan is split on `##` (note).
- The whole plan can be checked before the change is open: plausible in the library; false at the command line (finding 11).
- This change is governed by the kit on `main`: true.
- No project holds an open change at the old level check: true today (this repository's only change branch is `change/levels`, and by the conversation no hosted project has the kit on its main line yet). It falls away if finding 8 is settled as recommended.

Risks: the limits claimed for a low rating that is wrong are real (the ask, the floors, the file comparison, a fresh session on any flag, the report, a revert). Two claims are not true as stated. "After your yes it cannot lower one at all" holds only through the command: every guard compares the plan without its level lines (`withoutLevel`, used by `checkReviewedPlan` and left out of `protectedChanges`), and step 1.2 leaves the rating lines out in the same way (finding 13). "The tests of today's order stay and must pass unchanged" is the limit given for the guards being loosened by mistake, and it cannot be kept (findings 8 and 10).

Left out:
- A rating lowered by hand (finding 13). Today the same hole moves a review between the planner and a fresh reviewer; after this change it removes the plan review and the owner's acceptance.
- Thirteen tasks in a row on two shared files, each proved by a few test files, with the full check run once at the end: the breaks add up unseen, and a late failure costs rounds that stop for the owner at the third (finding 10).
- Until the second item is built nothing checks how strong the session is that rates the work, and a low rating now removes two guards. The owner said rating "really requires judgment" and asked for "a planner, not Sonnet" at the least (note).
- Simple work is merged and, under this repository's policy `balanced`, pushed on the one yes. The owner was asked three times whether pushing after each merge is standing practice and never answered (note).

Research coverage: entry 20 covers the level, the order, the guards and the texts, and I found each surface it lists. It does not cover four surfaces the meaning touches: that an item must hold a requirement block (`plan.mjs:318` and `:326`), which is finding 1; the usage checks in `govkit.mjs` (finding 11); the stored value `seen-in: direct work` and the code and tests that hold it (finding 15); and its own part 6, the tests that pin all this, was not carried into the tasks.

## Can the tasks deliver the meaning and serve the purposes?
For proportion, research and owner-approvals: yes, once the findings are corrected. For review and completion: not yet (findings 4 and 5).

Requirements the item does not name and the plan makes untrue: `planning` "A plan says what else was considered and what it assumes" and `owner-approvals` "The minimum is shown before the approval" for a simple plan (finding 3); `completion` "Ticked tasks" and the purpose of `completion` for simple work (finding 5). The item's own scenario "Simple work would make a requirement untrue" describes exactly this case.

Against the owner's words. Faithful, each traced to the owner's own lines: three factors with reach in place of size; risk as undo, notice and what the objectives stand to gain or lose "both ways"; openness as "the open-endedness of the problem" that choosing an answer does not lower; the simple path for low, low and low or middle with "one stop, no review"; a requirement change rated on its own; every affected surface "always ... explored and listed"; the project's own evidence read but no new experiments; research by openness and risk; a fresh check of the result at high risk; the agent shown only what is due; the first look as "an educated guess". The two readings the planner named: that simple work ends with a report and no acceptance ask is the owner's own word ("Agree that light should end with a report", 2026-12-06 19:25), and it was in the text approved three times; that "strong planner" is stronger than "normal planner" the owner never said in those words, but treated it so (2026-12-07 04:21, 04:35), and it belongs to the second item.

Contradicted, dropped or watered down:
- "Every single change, it should address minimum sufficiency because over-engineering is a huge risk" (19:25): dropped for simple work (finding 3).
- "Direct and strategy work can utilize the same session and subagent orchestration tools": the follow-up is marked taken by this item, which delivers the direct half and leaves strategy work out; and the item's "none is done outside the kit" leaves work that changes no file with no stated way (finding 6).
- "Every ask shows three ratings": not the ask about what is wanted (finding 7).

Stated as decided without the owner's own words, beyond the two above:
- Stops for "certain mutations and host actions" (the owner, 22:59; and "really risky work the agent may stop and identify certain risks", 23:45): the planner recommended folding them into this work, the owner never chose, and the item lists them as not included. The owner approved that text, but the change of course was never pointed out.
- Approval before review: the owner's last own statement was the opposite ("Yes to the plan can happen after the review", 23:52). It was reversed on a question ("Does it make more sense to keep approval before review ...?", 03:34) and on yeses to summaries. No follow-up keeps the idea.
- An open problem that is low on risk and reach: the owner said "I think they just need a simple review maybe. I'm not sure" (04:07). The plan gives it every question, more than closed high-risk work gets.
- Offered follow-ups of simple work wait for the next ask about what is wanted; old plans have their level frozen and their check made fresh; the owner naming the simple path rewrites the ratings; no draft before the first look. The owner discussed none of these.
- The follow-up "a wanted item is the first section of its plan" stands `open` on a question of the owner's, not a yes; the planner said so twice and got no answer.

The second item, `profiles-follow-the-ratings`: nothing is contradicted, and the one function and the stored first look make it easier. Three things to keep in view. Naming the simple path rewrites openness and reach, which will also pick the planner there (note). The first look must be readable by a session other than the one that gave it, since the owner wants the hand-over to a planner to be "a one way trip"; "kept with the drafts" allows that if it is not tied to the session. And the kit should not be released to projects between the two changes (note).

## Is the research enough to judge the approach?
For the factors and the tiers, yes: entry 18 and its report support three factors in three tiers from outside practice and from thirteen pieces of our own work, and say plainly that each model comparison is one plan. For where the level lives and which guards assume today's order, yes: entry 20, which I checked against the code.

Not enough in two places, and each is a question to answer before the tasks are corrected:
- Which path does work take that is rated beyond the simple path and changes no requirement (the speed-up of 2026-12-06 is the case: middle risk, high reach, no requirement)? Today it is direct work. The plan refuses it a plan without an item, and an item must hold a requirement block.
- Which existing tests pin the behaviour each task changes, and can the shared fixtures, which pass every plan review in the planner's context at `Review: check`, stay as they are once that review is refused?

One claim rests on no report: "the lightest level (the planner reviewing its own plan) found nothing on our own record". The record holds two such first reviews; the report says of one "I can't tell whether a fresh review was needed" and of the other that the tests caught the problem. The decision stands on the owner's words, not on this (note).

## Is there a better way the plan did not list?
The three listed alternatives are rightly rejected. Not listed:
- A plan with a `Review:` line is read wholly as today, the check in the planner's context included. It removes the unchecked assumption, the special case in 9.1 and step 2.4, and keeps the fixtures. I recommend it (finding 8).
- No refusal of drafts before the first look. The start asks for it and prints the line; the check before any ask refuses ratings that are missing or still a first guess. That holds the agent at the one place that matters and breaks no test (finding 9).
- No refusal of a plan without an item beyond the simple path, when it holds no requirement text: it gets the full sections, the review and the acceptance. That is less code, not more, since such a plan must already work after a raise (finding 1).
- The owner's word for the simple path recorded as a word on the path, with the ratings left true, in place of rewriting them (note).
- Before the yes the planner writes the three lines in the draft, as it writes the Review line today (`level.mjs:31`); the command is for the first look and for after the yes (note).

Minimum sufficiency, said plainly: what can go without losing a scenario of the item is the three refusals above (3.3, 7.4, the fresh review of old check plans), the `simple` form of the command if the owner's word on each rating is enough (2.3), two of the five conditions ("the plan names an item", "the plan holds requirement text") unless findings 2 and 4 give them a job, a second list of paths on reviewed work where "What changes where" already names them, and five of the eight rows left for the owner at acceptance, which the trial's own evidence can show. What cannot go: the one function, the conditions, the list of parts affected, the simple path's routes and its merge, and the rewritten texts.

What would make the approach fail: finding 1 (after the merge a refactor of a shared part can be done neither simply nor through an item); finding 8 (the kit's own tests cannot pass); and agents rating low what is not, which only the ask and the owner's eye stop until the second item is built.

## Is the plan's level right?
Yes. Challenge is right: the problem had many workable shapes, about fifty files that depend on each other are touched, and a review and an ask are removed for simple work. By the floor this change itself builds, its risk is high, not "at least middle", since a mistake reaches every project at its next update; so the delivery should be reviewed by a fresh session, which today's rule gives anyway for a change of this size. With open findings the route is findings.

## What could be improved
- A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes · why: 31 of this plan's 71 rows say "Unchanged", the planner writes them, the owner is shown them and completion lists them, and they carry nothing · seen: plans/levels/plan.md, "How each scenario is shown" · for: planning
- A worker for work that belongs to no plan (an experiment, an investigation, strategy work) is started through the kit and is visible · why: the follow-up on direct and strategy work is marked taken by `work-is-rated`, which delivers the direct half only, so the strategy half is no longer on any list · seen: follow-ups/direct-work-and-strategy-work-start-thei-20261206.md, status taken · for: execution
- Count how often a plan review sends an approved plan back to the owner for a second yes · why: the owner dropped "approve once, after review" on its cost, and that number says when to take it up again · seen: the conversation of 2026-12-07 03:34; two of the three changes merged on 2026-12-06 · for: owner-approvals
- A follow-up is set `open` only on the owner's yes, never on a question of theirs · why: `open` means the owner agreed to keep it · seen: follow-ups/a-wanted-item-is-the-first-section-of-it-20261207.md, whose authority line is a question · for: planning
- The planner is shown, for each file a task changes, the test files that pin it · why: this plan's proofs miss tests that its tasks break, although research entry 20 listed them · seen: plans/levels/plan.md tasks 1, 3, 9 and 11 against research entry 20, part 6 · for: planning

## Findings
- [corrected] Work rated beyond the simple path that changes no requirement has no path: a plan with no item is refused there and told to go through an item, and an item must hold at least one requirement block. Today such work is direct (the speed-up of 2026-12-06: middle risk, high reach, no requirement). Let a plan with no item and no requirement text take the reviewed path with the full sections, or say what else it goes through · evidence: the decision "The simple plan" and task 7.4; govkit/bin/lib/plan.mjs:318 and :326; the item's scenario "Other work" · touches: meaning · why: every piece of work has an item, which may change no requirement (owner: Yes)
- [corrected] A plan that names a wanted item and is rated onto the simple path is not defined. Tasks 8.2 and 10.3 go by the ratings alone, so it would be built and merged with no plan review and no acceptance, though its ask showed no tasks (they are written after `open`); if it is kept off the simple path instead, a small item gets a fresh review and an acceptance, more than it gets today. Say which, and what its one ask holds · evidence: tasks 6.2, 7.5, 8.2, 10.3; the item's scenarios "Simple work" and "Tasks on the simple path" · touches: meaning · why: the path follows the ratings; on the simple path the tasks are written before the ask and the one ask shows them
- [corrected] The simple plan drops what the owner asked of every change: "every single change, it should address minimum sufficiency because over-engineering is a huge risk" (2026-12-06 19:25), and earlier "the record has to prove before it can pass that it's considered the minimum sufficiency". It has no section for alternatives and its ask has no such line, and the requirements that hold this (`planning` "A plan says what else was considered and what it assumes", `owner-approvals` "The minimum is shown before the approval") are not among those the item changes. One line in "What is wanted" (why this is the least that does it), shown in the ask, would keep it · evidence: the decision "The simple plan"; tasks 6.3 and 7.3; capabilities/planning.md R12; capabilities/owner-approvals.md R3 · touches: meaning · why: the item holds a line on why it is the least, shown in the ask
- [corrected] On the simple path the delivery review loses the question "is each scenario shown by evidence", also when the plan holds requirement text. That text is then written into the capability with no acceptance and with nobody having checked its scenarios against what was built. Keep the question due when the plan holds requirement text · evidence: task 9.6; the row "The delivery review" in "What changes where"; the item's scenario "What the review judges" under the delivery requirement; govkit/cards/delivery-review.md, step `criteria-shown` · touches: meaning · why: the scenario question stays due when the item holds requirement text
- [corrected] The purpose of `completion` ("nothing reaches the project's main line until the owner has seen that it does what was wanted"; "the main line holds only accepted work") and its scenario "Ticked tasks" become untrue for simple work, and the item changes only R1. Only the owner rewords a purpose: put the edit to them, or scope both to work beyond the simple path · evidence: the purpose and R2 of completion in the packet; the item's block for completion · touches: meaning (the reviewer said purpose) · why: the purpose of completion reworded as the owner approved, and R2 scoped
- [corrected] The item says "none is done outside the kit" and rule 4 loses "directly", but nothing says how owner-directed work that changes no file is done: cutting a release, moving a project with the skill, an experiment, an investigation. By the floors much of it rates high (published, other projects), which would ask an item, a plan and a fresh review of running one command. The planner's own exception for experiments and research (2026-12-07 03:59) is in no record. One sentence is needed on what "a piece of work" is; tasks 11.2 and 11.3 otherwise leave it to a worker · evidence: the item's authority R4; tasks 11.2 and 11.3; the Documentation lines for always.md and AGENTS.md · touches: meaning (the reviewer said wanted items) · why: operational and read-only work are done on the owner's word, in authority R4
- [corrected] The item says the owner sees the ratings "in every ask", and the plan shows them in the plan ask, the simple ask and the acceptance ask but not in the ask about what is wanted, whose scenario is marked unchanged. Add the first-look line to that ask, or narrow the sentence with the owner · evidence: the item's requirement "Work is rated for risk, openness and reach" and "You will see"; tasks 6.2 to 6.4; the row "An intent to approve" · touches: meaning · why: the ask about what is wanted shows the first-look ratings in one line
- [corrected] "A plan at the old level check ... is reviewed by a fresh reviewer" cannot stand beside "the fixtures ... are left as they are and the tests of today's order pass unchanged": every shared fixture builds a plan at `Review: check` and passes its review in the planner's context, so most of the suite would be refused. Step 5.2 (an old plan's entry "holds what it holds today") also contradicts 5.3, 9.5 and 9.6, which rename the steps and remove the level question. Recommended: a plan with a `Review:` line is read wholly as today; otherwise name the task that converts the fixtures · evidence: the decision "A plan from before the ratings"; the Tasks preamble; tasks 5.2, 5.3, 9.1, 9.3, 9.5; tests/govkit/fixtures.mjs:200, flow.mjs:50 and :67-69, hand-shared.mjs:66 and :93-97, open.test.mjs:47-51; action-intent.test.mjs:617-628; plan.test.mjs:609; records.test.mjs:175 · touches: meaning · why: a plan with a Review line is read wholly as today
- [corrected] Task 3.3 refuses to draft an item or a plan before the first look, which breaks the existing record tests (about ten calls draft an item with no ratings) with no step to change them and outside task 3's proof; the refusal also does not cover `govkit draft`, which calls the library directly. Tasks 2.2 and 3.2 disagree on where the first look is kept before a draft exists. Recommended: no refusal of drafts; the check before any ask refuses missing or first-guess ratings · evidence: tasks 2.2, 3.2, 3.3; tests/govkit/record.test.mjs:18, :32, :45, :59, :103, :116, :153, :241; govkit/bin/govkit.mjs:147 · touches: tasks · why: no draft is refused; the check before any ask holds the first look (task 3)
- [corrected] Tasks break tests that no step changes and no proof runs: 1.5 changes the template lines that open.test.mjs:70 and :172 pin; 11.1 renames the rule that action-intent.test.mjs:111 and render.test.mjs:49 pin; 5.3 and 9.5 rename the steps and remove the level question that action-intent.test.mjs:600-628, plan.test.mjs:609 and records.test.mjs:175 pin; 8.5 changes `level.mjs`, whose tests are in action-intent.test.mjs, outside task 8's proof. For each task, name the test files it must change and add them to its proof, and take "unchanged" out of the preamble or limit it to named files · evidence: the tasks and files named; research entry 20, part 6 · touches: tasks · why: each task names the test files it changes and its proof runs them
- [corrected] The command line refuses `open` and `draft <name> plan` without `--items` before any library code runs, and task 7 names no step in `govkit/bin/govkit.mjs`. The tests call the library, so the proofs would pass while the command an agent runs still refuses; the live trial would be the first to meet it · evidence: govkit/bin/govkit.mjs:104 and :106; govkit/bin/lib/action.mjs:1050-1052; tasks 7.3, 7.5, 7.6; tests/govkit/open.test.mjs:7 · touches: tasks · why: every work has an item, so --items stays; task 2.5 changes the command line for level
- [corrected] Step 6.3 composes the ask for simple work from "What is wanted" and its requirement text, whose form is defined only in 7.2 and read only in 7.4; the tasks are handed one at a time in order, so the worker of task 6 has nothing to read. Move 6.3 into task 7, after 7.4 · evidence: tasks 6.3, 7.2, 7.4; the Tasks preamble · touches: tasks · why: the simple ask is composed in task 7, after the item's form in task 6
- [corrected] "Only you lower a rating" is held only by the command. Every guard compares the plan without its level lines, and step 1.2 leaves the rating lines out of what the approval compares in the same way, so a rating lowered by editing the plan file passes, and it would now remove the plan review and the acceptance. Add the guard (a rating lower than at the approval, with no words of the owner in a level commit, is refused by the routes) and its test · evidence: govkit/bin/lib/plan.mjs, `withoutLevel` and `protectedChanges`; govkit/bin/lib/action.mjs, `checkReviewedPlan`; task 1.2; the risk "an agent rates low to save effort" · touches: tasks · why: the routes refuse a rating lowered or a path line added without a level commit with the owner's words (task 2.4)
- [corrected] The scenario "A new fact" says the steps a higher rating calls for are done before the work goes on. The tasks deliver that only for a raise off the simple path (8.5, 8.6). For work already on the reviewed path, say what a raise brings and what holds it: openness to middle after the review passed (the two questions, the research entry), risk to high (the fresh check of the result) · evidence: the row "A new fact"; the decision "A rating rises off the simple path"; tasks 2.2, 8.5, 8.6 · touches: tasks · why: a raise on the reviewed path is covered in tasks 8.6 and 8.7
- [corrected] "direct work" is also a stored value: the follow-up code writes and requires `seen-in: direct work`, four test files pin it, and the follow-ups on the records branch hold it. Step 11.6 rewords the texts and the template but names no code, test or stored record; and task 12's proof, a search for "direct work" under `govkit/docs`, will find `install-and-update.md:155`, which no step changes. Say that the stored value stays and leave it out of the search, or plan the code, the tests and the records · evidence: govkit/bin/lib/follow-up.mjs:81-82, :124, :171; govkit/bin/lib/record-cmd.mjs:299; tests/govkit/follow-up.test.mjs:72; govkit/docs/install-and-update.md:155; tasks 11.6 and 12 · touches: tasks · why: the stored label stays; task 12's proof no longer searches for it
- [corrected] The live trial tries only a request that should take the simple path. The failure the research names as the commonest, and the first risk the plan lists, is work rated low that is not (a quiet weakening of a check). Make one of the counted runs such a request, with the pass that it does not take the simple path, inside the same cost cap · evidence: task 13.1; research entry 18, second bullet; the report's first fix · touches: tasks · why: one counted run of the live trial is a request that should not be simple
- [note] If step 7.4 stays, its refusal must hold only before the ask: after a raise off the simple path a plan with no item is rightly beyond it, and a later plan check must not refuse it · evidence: tasks 7.4 and 8.6
- [note] The delivery review's route `passed` is decided by `criteria-shown` alone, so by step 5.8 it would not exist on the simple path unless 9.8 adds the new step to it · evidence: govkit/cards/delivery-review.md, Routes; tasks 5.8, 9.8
- [note] Step 11.7 has nothing to edit: the manifest lists the folder `rules`; and the Tests line for tasks 11 and 12 names a list of shipped files that the install test does not hold · evidence: govkit/install-manifest.txt; tests/govkit/install.test.mjs
- [note] The rule on follow-ups says "When the work has no stop of its own, ask at its end", which the decision "The end of simple work" replaces; 11.6 should change that sentence too. A simple plan also has no place to name a follow-up it takes up, so the follow-up would stay open after the merge · evidence: govkit/rules/follow-ups.md, "The owner decides, once"; the decision "The end of simple work"; capabilities/planning.md R5
- [note] The summary the owner approved says simple work stops "in three cases only"; a question only the owner can answer and the third round of findings also stop it · evidence: the Executive summary, ninth bullet; owner-approvals R8; review R8
- [note] The simple ask's "what a yes does" should say that the work is built, checked, merged into the default branch and published as the project's policy says, since no later ask will; this repository's policy pushes · evidence: task 6.3; govkit.yaml `publication: balanced`; govkit/bin/lib/complete.mjs:143
- [note] Alternative: record the owner's word for the simple path as a word on the path and leave the ratings true. Rewriting them also drops the fresh check that high risk gives and, in the second item, lowers the planner's profile · evidence: the decision "Setting a rating"; task 2.3; the item `profiles-follow-the-ratings`, scenario "The planner"
- [note] Alternative: before the yes the planner writes the three rating lines in the draft, as it writes the Review line today; the command then serves the first look and the time after the yes, and one call could take all three ratings · evidence: govkit/bin/lib/level.mjs:31; task 2.2
- [note] Three conditions would do (the simple path; beyond it; openness middle or high) unless findings 2 and 4 give "the plan names an item" and "the plan holds requirement text" a job; if they stay, say which step each one gates · evidence: task 5.3
- [note] On reviewed work "Parts affected" and "What changes where" list the same paths twice; let the table's Where column be the list there, or keep one of them · evidence: the decision "Parts affected"; this plan's own table
- [note] Eight scenarios are left for the owner to confirm at acceptance; the live trial's evidence can show five of them (the first look, a step that is not due, the worker, simple work, simple work finished), leaving the wording of the asks for the owner · evidence: "How each scenario is shown", the rows confirmed by owner; task 13
- [note] The claim that the planner's own review of its plan "found nothing on our own record" rests on two changes, and the research report says of one that it cannot tell; the decision stands on the owner's words · evidence: "Simpler alternatives considered", second bullet; /tmp/rev6/out/levels-research.md, the rows for stale-item-in-lists and intent-ask-from-items
- [note] An item's requirement headings cannot sit unchanged under a plan's `## What is wanted`, since the plan is split on `##`; step 7.2 should give the heading depth, and 10.4 map it back, so that the text applied is exactly the text approved · evidence: govkit/bin/lib/plan.mjs, `parseItem`; tasks 7.2, 7.4, 10.4
- [note] Tasks 11.1 to 11.3 and 12.5 write policy and definitions; hand them on the profile this repository keeps for final wording, and show the owner the two new definitions at acceptance · evidence: AGENTS.md, "Delegate cheaply" and "Only the owner changes a requirement or a definition"
- [note] Until the second item is built nothing checks the strength of the session that rates, so the kit should not be released to projects between the two changes; and by this change's own floor its risk reads high, so its delivery is for a fresh session · evidence: the item `profiles-follow-the-ratings`, scenarios "Intake" and "A session on a weaker profile"; the item's scenario "Harm that cannot be undone or falls outside the project"
- [note] Three things the conversation left unsettled are settled by the item's "Not included" or by silence and are worth one line to the owner: the stops for risky actions (the planner recommended folding them in, then left them out), approval before review (the owner's last own statement was the other way), and pushes after a merge (asked three times, never answered) · evidence: /tmp/rev6/discussion.md, the owner's lines of 2026-12-06 22:59, 23:45 and 23:52 and of 2026-12-07 03:34

---

entry: 3
kind: approval
record: plan-ledger
plan: levels
action: planning
route: plan written
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: Yes - agree w skipping second fresh review. [then, to the one-engine change put as option A, and adding:] And the policy Shoud live in a doc .. the decisions and rationale for how work is rated and what it means for govnernave . A
base: 7f9e67dfd
summary: Every piece of work carries three ratings: risk, openness and reach, each low, middle or high, each with one line of reason. They take the place of the review l
approved: revised meaning
re-check: in context: the revision answers the findings of the plan review (entry 2) and goes no further than they asked; under half of the meaning is replaced
checked: 2026-12-07T12:28:58.434Z
recorded: 2026-12-07T12:29:08.570Z

## Approved
The Meaning part of plans/levels/plan.md as checked (fingerprint 7e575521c8b8).
## Shown to the owner
### How it will be built

- Every piece of work carries three ratings: risk, openness and reach, each low, middle or high, each with one line of reason. They take the place of the review level.
- The first look is an educated guess, made when planning starts from your intent and from what the repository, its history and its follow-ups show, and told to you in one line. At the ask the ratings are firm and shown with their reasons and a line "After your yes: …". After your yes an agent can only raise a rating, with a reason; only your words lower one, and a rating lowered any other way is refused.
- One rule turns the ratings into everything else: which path the work takes, whether its plan is reviewed, which questions that review asks, how far research goes, which sections a plan must hold, and who checks the result. The policy, with its decisions and their reasons, is written down in one guide.
- Every piece of work that changes the project has a wanted item, on either path; an item may change no requirement. Operational work (using what the project can already do, such as cutting a release) and read-only work need no item and no plan.
- Simple work (risk low, openness low, reach low or middle) is asked once. The ask shows the item (what is wanted, why this is the least that does it, the exact text of any requirement it changes), the parts affected, the tasks and the ratings, and says that a yes has it built, checked, merged and published as the project's policy says. Then it is built by a worker you can see, checked, merged on that same yes, and you get a report. No plan review and no second ask. This replaces direct work.
- All other work goes as today: you approve what is wanted and the plan, a fresh reviewer reviews the plan, you accept at the end. The planner no longer reviews its own plan: that lightest level goes.
- On an open problem (openness middle or high) the reviewer is also asked whether the research is enough and whether a better way exists. When risk is high, a fresh session checks the result.
- A plan that still holds the old review line, this change's own among them, is read entirely as today.
- Every plan, on either path, lists the parts of the repository the work affects and the evidence of the project's own that was read. Reach is rated from that list, and a task may not touch a file outside it.
- An agent is shown only the steps and the record sections the ratings call for, so what it is given for simple work is visibly shorter. When each step and section is due is written in the cards and templates themselves, in one form that one engine reads; no command decides it by name.
- Besides a question only you can answer and a third round of findings, simple work stops for you in three cases: a rating rises so that it no longer fits (its plan is then reviewed before more is built, and you accept at the end), a finding cannot be settled within what you approved, or it would make untrue a requirement its item did not name.
- The texts that speak of direct work or of the three review levels are rewritten, and one live trial with a real agent on a scratch project shows the simple path working, and work that should not take it being kept off it (four runs, at most 20 dollars).
- Left out: which model each role runs on (the next change), a review before your approval, and wanted items folded into the plan as its first section.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The three ratings | `govkit/records/plan.md` (the lines above the first section), `govkit/bin/lib/plan.mjs` | Three lines, Risk, Openness and Reach, each a rating and a reason, replace the Review and Why lines. A plan that still holds a Review line is read wholly as today, with its level, its steps and its sections. Exists as the level; changed. |
| What follows from the ratings | new: one function in `govkit/bin/lib/plan.mjs`, asked by every command below | From three ratings it gives: the path, whether a plan review is due, how far research goes, whether a fresh session checks the delivery, the "After your yes" line, and whether a condition on a step or a section holds. Missing today: the level is read in about 30 places. |
| Setting a rating | `govkit/bin/lib/level.mjs`, `govkit/bin/govkit.mjs` | `govkit level` sets one rating with a reason. Before the yes it writes to the drafts; after it, an agent may only raise, and the owner's words set any rating. The owner's word that work takes the simple path is recorded as the reason for the path and leaves the ratings as rated. The routes refuse a plan whose rating is lower than at the approval with no words of the owner. Exists for the level, on an open change only; changed. |
| The first look | `govkit/bin/lib/action.mjs` (start of planning), `govkit/cards/planning.md` | The start of planning asks for the three first-guess ratings and prints the one line to tell the owner; the check before any ask refuses while they are missing, and the ask about what is wanted shows them. Missing. |
| Parts affected | `govkit/records/plan.md`, `govkit/bin/lib/plan.mjs` | A required section on every path: each part with what changes there, and the project's own evidence that was read. The check refuses a task that names a file outside it. Missing ("What changes where" is optional and stays, for other work only). |
| An item on every path | `govkit/records/items.md`, `govkit/bin/lib/plan.mjs` (the item check), `govkit/bin/lib/action.mjs` (the check before the ask) | An item may hold no requirement text; it then names the capability it serves. An item holds one line on why it is the least that does what is wanted. For work rated onto the simple path the tasks are written before the ask, the check runs on the whole plan and the ask shows the item, the parts affected and the tasks. Exists with a requirement block required and the tasks written after the yes; changed. |
| A condition on a step or a section | `govkit/bin/lib/framework.mjs` (a `When:` line on a step), `govkit/bin/lib/records.mjs` (the same line on a template's section), `govkit/bin/lib/render.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/inputs.mjs` | A card's step and a template's section each say when they are due, in the same fixed words; the function only answers whether a condition holds. The card, the draft and the completeness check all show and ask only what is due, and no command names a step or a section to decide it. Exists for stages and for the level (by a step's name), with the plan's sections listed in code; changed to one mechanism. |
| The ask | `govkit/bin/lib/plan.mjs` (what the owner is shown), `govkit/records/plan-ledger.md` (approval) | The plan ask shows the three ratings with their reasons and "After your yes: …" where it showed the level. A new ask for simple work. The acceptance ask and the report name the ratings and any raise. Exists; changed. |
| The simple path's routes | `govkit/bin/lib/action.mjs` (route, next, the reviewed-plan guards), `govkit/bin/lib/deliver.mjs` | On the simple path `plan written` goes to execute, and execute, the delivery check and completion rest on that commit where they rest today on a passed plan review. Once a rating leaves the simple path they need a passed review again. Missing. |
| The plan review | `govkit/cards/plan-review.md`, `govkit/records/plan-ledger.md`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs` | For a plan with ratings, always by a fresh reviewer at the first review. Six questions, two of them new (are all affected parts listed; are the ratings right); the two on research and a better way only when openness is middle or high. Exists; changed. |
| The delivery review | `govkit/cards/delivery-review.md`, `govkit/bin/lib/deliver.mjs` | A fresh session also when risk is high. On the simple path one question is added: does the result stay within its listed parts, its ratings and every requirement the item did not name. The question whether each scenario is shown by evidence stays due whenever the item holds requirement text. Exists; changed. |
| Completion | `govkit/cards/completion.md`, `govkit/bin/lib/complete.mjs` | On the simple path the acceptance step is not due: the route merges on the recorded yes, applies the item's requirement text as today, and prints the report. Exists for items with an acceptance; changed. |
| Research | `govkit/rules/research.md`, `govkit/cards/planning.md`, `govkit/bin/lib/inputs.mjs` | The start of planning says how far research goes; the research steps are not due on the simple path. Exists by the level; changed. |
| The rule on rating work | `govkit/rules/independent-review.md` becomes `govkit/rules/ratings.md` | How each factor is rated and its floors, who rates, how a rating is raised and lowered, who reviews, what independent means. It holds the criteria two actions share; what follows from a rating is the command's. Exists as the level rule; rewritten. |
| When the kit applies | `govkit/rules/always.md` rule 4, and the block generated from it in `AGENTS.md` | All directed work that changes the project is rated and goes through the kit; operational work and read-only work are done on the owner's word; "directly" goes. Exists; rewritten. |
| This repository's own rules | `AGENTS.md` ("Direct work", the two ways to work) | One way to work; the simple path is named. Exists; rewritten. |
| The other texts | `govkit/cards/execute.md`, `govkit/cards/worker.md`, `govkit/rules/findings.md`, `govkit/rules/follow-ups.md`, `govkit/records/README.md`, `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`, `govkit/docs/completion.md`, `govkit/docs/what-every-record-asks.md`, `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `README.md` | Each sentence about the levels or direct work says what is true now. Exists; changed. |

### Simpler alternatives considered

- Keep direct work outside the kit and give ratings to governed work only: rejected, because direct work would still leave no record and run out of your sight, which is the first thing the item is for.
- Keep the three review levels and pick one from the ratings: rejected, because one word cannot say apart the review's questions, the research, the sections and who checks the result, and the lightest level (the planner reviewing its own plan) found nothing on our own record.
- A second, short card and record for simple work: rejected, because two sets of text would have to be kept true; a condition on the steps of the one set gives the same short result.

### Risks and assumptions

- Assumes: the command can send a route to a target other than the one its card names (checked: the route `corrected` already does, in the route code)
- Assumes: a plan review can be started when it is not the next action, so a raised rating can bring one in (checked: the start of an action lets planning and both reviews through)
- Assumes: an item with no requirement text passes through the item list, the ask and acceptance once its check allows it (checked: read in the code, where only the item check asks for a block; not run)
- Assumes: the whole plan can be checked before the change is open, where today the tasks are written after it (checked: read in the code, where the check of the tasks reads the repository's files, which exist before the branch; not run)
- Assumes: this change itself is governed to its end by the kit as it is on the main branch today, so its own plan needs no ratings (checked: the kit's launcher runs the committed kit)
- Risk: work is rated low when it is not, and so skips the plan review and your acceptance → the ask shows the ratings and their reasons before anything is built; the rule gives floors for a weakened guard and for harm that cannot be undone; the check of the result asks whether it stayed within its ratings and listed parts; a changed file outside the list sends the check to a fresh session; you get a report; and a merge can be reverted.
- Risk: an agent rates low to save effort → the rule says cost alone never lowers a rating; after your yes it cannot lower one at all, by the command or by editing the plan; on reviewed work the reviewer judges the ratings; one run of the live trial is a request that should not take the simple path.
- Risk: simple work is merged and published with no later ask → the one ask says so in what a yes does; the project's publication policy is unchanged.
- Risk: the kit reaches projects before anything checks the strength of the session that rates → no release is cut between this change and the one for the profiles.
- Risk: a condition hides a step that was due → every condition is read by the one function, which is tested for every combination of ratings, and a card is printed with a line saying which steps were left out and why.
- Risk: the guards that today rest on a passed plan review are loosened by mistake for reviewed work → the simple path's anchor is used only while the plan's ratings, as committed, are on the simple path; a plan with a Review line is read wholly as today, so the tests of today's order stay as they are.
- Risk: the change breaks the kit for this repository once merged → the full check runs on the merged code before the merge, and the kit can be run as it was at an earlier commit while a repair is made.
- Risk: agents in projects go on doing "direct work" from their old rules → a project's update replaces the rules block with the kit's files; until then the old kit and its rules stay consistent with each other.

How it is reviewed: by a fresh reviewer, who also looks for a simpler or better way and for what would make it fail. Why: by the ratings this change builds, the work is high on openness and on reach and at least middle on risk: how the ratings, the simple path and the conditions on steps are built had several workable shapes; it touches the cards, the record templates, the rules and about a dozen commands that depend on each other; and it removes a review and an ask for simple work, which weakens two guards, in every project at its next update.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
Revised after the findings of the plan review (entry 2, findings 1 to 8 and the notes the planner agreed with). The decision "The simple plan" is replaced by "An item on every path"; "A plan from before the ratings" now reads such a plan wholly as today; "The first look" holds the first look at the ask and refuses no draft; "A rating rises off the simple path" becomes "A raise after the yes" and covers the reviewed path; "Setting a rating" records the owner's word for the simple path as a path line; new decisions: a rating cannot be lowered around the command, operational and read-only work, the stored words "direct work". The summary, the table, the risks, the scenario rows and Not included follow.

## Follow-ups read
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- the-packet-for-a-plan-review-prints-a-re-20261206 · The packet for a plan review prints a research entry by the number the plan cites without checking that the entry concerns the plan (open when the Meaning was checked)
- the-delivery-check-lists-as-unplanned-th-20261206 · The delivery check lists as unplanned the files a merge of main brought into the change (open when the Meaning was checked)
- research-entries-are-numbered-when-writt-20261206 · Research entries are numbered when written, so two changes drafting at once can take each other's numbers before a plan cites them (open when the Meaning was checked)
- completion-s-not-accepted-route-refuses-20261206 · Completion's not-accepted route refuses the owner's reasons written as [open], as its own card asks, and findings refuses an owner decision (open when the Meaning was checked)
- after-a-delivery-finding-adding-a-task-r-20261206 · After a delivery finding, adding a task refuses the route 'delivery corrected' with advice that sends the planner in a circle (open when the Meaning was checked)
- a-research-report-does-not-close-the-que-20261206 · A research report does not close the questions it answers, and a packet can carry the question without its report (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: levels
action: plan-review
route: passed
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 1dbe2e1c2
summary: The revision answers all 16 findings of entry 2 and adds, on the owner's word, one mechanism for conditions (in the cards and templates) and a policy guide; no open finding.
reviewer: same context · claude-fable-5-2
level: challenge
meaning-unchanged: yes


## What was corrected
Findings 2.1 to 2.8 (meaning): every piece of work has an item, which may change no requirement; the simple path follows the ratings and its one ask shows the item, the parts affected and the tasks; a line on why the work is the least; the scenario question stays due when the item holds requirement text; the purpose of completion and its R2; operational and read-only work; the first-look line in the first ask; a plan with a Review line read wholly as today. Findings 2.9 to 2.16 (tasks): no refusal of drafts; each task names the tests it changes; the simple ask composed in task 7; the guard against a rating lowered by editing the plan; a raise on the reviewed path; the stored label "direct work" kept; one live run that should not be simple. Beyond the findings, on the owner's words of 2026-12-07: a template's section carries the same `When:` line as a card's step, so no command decides by name what is due; the final wording of changed cards and templates in task 11; a policy guide in task 12; printed examples of cards and drafts for the acceptance in task 13.

## Checked against
Each finding line of entry 2 against commit ee3f25700: the item `work-is-rated` and the purpose of completion on the records branch, the decisions "An item on every path", "A plan from before the ratings", "The first look", "How a step or a section is due", "A raise after the yes", "A rating cannot be lowered around the command", "Operational and read-only work" and "The stored words", the scenario table (every scenario of the revised item has a row, by the command's check), and tasks 1 to 13 with their proofs. The plan was searched for the wording the revision replaced ("plan did not name", a plan with no item, sections given by the function); what is left is in the rejected alternatives and the research line.

## Findings
- [note] Step 11.7 names `govkit/cards/planning.md` as its file and covers three cards and three templates; the worker is told so in its hand-over · evidence: task 11.7
- [note] Tasks 5, 9 and 12 have nine or ten steps; they are kept whole because each step is small and they share one proof · evidence: the command's notes at the check
- [note] Step 9.4 and the Tests line for task 9 say "the level the function gives", which is today's review or challenge level used for the entry's sections; with task 5 the sections come from the template's conditions, and the worker of task 9 follows task 5 · evidence: tasks 5.5, 9.4

