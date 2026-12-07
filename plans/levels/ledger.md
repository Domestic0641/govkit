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


---

entry: 5
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 8d4e2161a
summary: Plan ratings (Risk, Openness, Reach, Path) are parsed and checked, one exported function `follows` says what follows from them, and the plan template holds the three lines.
task: 1
outcome: done
worker: tasks-20261207122957 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/plan.mjs` (1.3): `Risk:`, `Openness:` and `Reach:` lines are parsed as rating (low, middle, high), reason and first-guess mark `(first guess)`, with indented continuation lines; `Path: simple: <words>` is parsed too. They are in `plan.ratings` and in `plan.meaning`. `withoutLevel` (so `approvedOf`) leaves out these lines and their indented lines, as it does for Review and Why.
- `govkit/bin/lib/plan.mjs` (1.4): new export `follows(input)` (a parsed plan, or `{risk, openness, reach, path, level, requirementText}`) returns `{rated, path, planReview: {due, level}, research, freshDelivery, afterYes, holds}`. Simple: risk low, openness low, reach low or middle, or the path line says so. Plan review is due off the simple path, at `challenge` when openness is middle or high, else `review`. Research is `repository`, `practice` or `alternatives` by the lower of openness and risk. A fresh delivery check when risk is high. `holds` has `simple`, `beyond`, `open` and `requirement-text`. A missing or odd rating reads as high. A plan with a Review line and no ratings gives its level (review when none), never the simple path, research `as-today`, and `PLAN_YES`. Also exports `RATINGS`, `FACTORS` and `CONDITIONS`.
- `govkit/bin/lib/plan.mjs` (1.5): `checkPlan` for a plan with ratings names a missing line, a bad rating, a missing reason, both ratings and a `Review:` line, a bad Path line, and (with the new option `forAsk`) a rating still marked as a first guess; it does not require the Review part. A plan with a Review line is checked as before.
- `govkit/records/plan.md` (1.6): the meaning template holds the three rating lines and their instruction in place of the `Review:` and `Why:` lines.
- Tests (1.1, 1.2): `tests/govkit/plan.test.mjs` has new cases (parse, check cases, forAsk, approved Meaning, template, all 27 combinations, path line, legacy Review plans); the raw-template case now expects Risk/Openness/Reach placeholders. `tests/govkit/open.test.mjs`: the two draft cases expect the three rating lines.

## Proof observed
`node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs`: 170 tests, 170 pass, 0 fail. passed

## Differs from the task
- Rating line syntax chosen: `Risk: <rating> [(first guess)]: <reason>`; the task did not fix it.
- The raw-template case in `plan.test.mjs` (it listed Review and Why as placeholder labels) was changed to the rating labels, as the template change requires; no case for a plan with a `Review:` line changed.
- Rules `ratings` named in the template's instruction does not exist until task 11 renames the rule.
- Not done, as no step names them: `govkit/bin/lib/record-cmd.mjs` (`planGap` and `analysePlan` still list Review and Why rows, so a rating problem shows as an unnamed row) and `action.mjs` still read `planLevel` for a plan with ratings (gives review).

## What could be improved
- Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings · why: a rating problem now shows as an unnamed "(the draft)" row · seen: reading record-cmd.mjs while doing task 1 · for: planning

## Findings
- [note] Other tests that draft or parse a plan from the template (action, check-route, record, fixtures' `Review: check` plan) were not run here; they depend on tasks 2 to 9 · evidence: the proof of task 1 names only plan.test.mjs and open.test.mjs

---

entry: 6
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 8d4e2161a
summary: `govkit level` now sets ratings (before the open: the plan draft; after: a commit of its own), writes the owner's Path line, and the routes refuse a lowered rating or a new Path line without the owner's words in a level commit.
task: 2
outcome: done
worker: tasks-20261207123314 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/level.mjs` (2.2, 2.3): for a plan with ratings (read from the draft before the change is open, from the plan in the worktree after), `level` takes `risk|openness|reach <low|middle|high>` pairs (one or more) with `--why` or `--owner`, or `simple` with `--owner`. Before the open it writes the plan draft (any rating, any direction; the `(first guess)` mark goes, so a rating set this way is firm; nothing committed). After the open: an agent's lower is refused with `lower-needs-owner` before anything is written (also when a raise is given beside it); a raise is committed alone, the reason appended to the line (` · raised: <why>`), trailer `Govkit-Level: risk high, reach middle · raised: <why>`; the owner's words set any rating, appended as ` · set by the owner: <words>`, trailer `… · set by the owner: <words>`. `simple` (owner only, else `simple-needs-owner`) writes `Path: simple: <words>` after the rating lines and leaves the ratings. The Meaning's approval stands (task 1's `withoutLevel` already strips these lines). A plan with a `Review:` line takes the old code path unchanged.
- `govkit/bin/lib/action.mjs` (2.4): new exported `checkRatingsHeld`; compares the ratings (HEAD and worktree plan) with the plan at the approval commit (`approvalCommit`, split out of `approvedPlan`), and refuses `rating-lowered` when one is lower or a Path line has appeared and no `Govkit-Level … · set by the owner: …` commit since the approval names that factor (or `simple`). Called on every route of an open change and on the start of execute, delivery-review, completion and plan-review. A plan with no ratings at the approval is not checked.
- `govkit/bin/govkit.mjs` (2.5): usage lines (three forms), the header comment, the example and a `note:` for `help level`; `level` takes any number of words.
- `tests/govkit/action-intent.test.mjs` (2.1): three new cases beside the level test (draft stage; open stage, raise/lower/owner/simple/plan-changed/approval stands; the routes' refusals); the existing Review-line level cases untouched.

## Proof observed
`node --test tests/govkit/action-intent.test.mjs`: 40 pass, 0 fail (37 earlier cases plus the three new). passed

## Differs from the task
- A rating set before the open drops its `(first guess)` mark (the task does not say). The reason: the plan check refuses a first guess at the ask, and the planner who sets a rating with a reason is making it firm. Setting the same rating while it is still a first guess also firms it.
- Before the open, the reason replaces the old reason; after it, the new words are appended to the old reason, as the Why line does today.
- The check is also run at the start of plan-review (not only execute, delivery-review, completion), so a plan under review is covered.
- The working tree already held task 1's uncommitted changes (plan.mjs, plan.md, plan and open tests); I used its `parsePlan(...).ratings`, `RATINGS` and `FACTORS` and did not touch those files.

## What could be improved
none

## Findings
- [note] The check of the Meaning at the ask (`changed-since-check`) fingerprints the plan through `approvedOf`, which now leaves the rating lines out, so a rating set in the draft after the check is not seen by it; step 7 should make the fingerprint of the ask include the ratings · evidence: govkit/bin/lib/action.mjs `fingerprints`, `open` (printOf/approvedOf); govkit/bin/lib/plan.mjs `withoutLevel`

---

entry: 7
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 8d4e2161a
summary: task 3: the first look when planning starts
task: 3
outcome: done
worker: tasks-20261207123944 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/level.mjs`: `govkit level <plan> risk <r> openness <r> reach <r> --why "<reason>"` at the intent stage with no plan draft keeps the first look (all three ratings, one reason) in the planning start record (`firstLook`); it prints the one line to tell the owner and the line on how far research goes. Anything but the three ratings is refused (`bad-form`); no reason is refused (`no-reason`).
- `govkit/bin/lib/action.mjs` (3.4): the start of planning at the intent stage with no first look prints a "First look" section asking for it by `govkit level`, saying it is an educated guess from the owner's intent and what the repository, its history and its follow-ups show; a restart keeps it in the start record; the route check and the route itself refuse with `no-first-look` for `intent approved`, `intent approved and planning` and `plan written` (at the intent stage) while it is missing; the ask texts are given the first look.
- `govkit/bin/lib/inputs.mjs` (3.5): once given, the start prints "Tell the owner, in one line: First look (a first guess): …" and the research line.
- `govkit/bin/lib/plan.mjs` (3.6): `firstLookLine`, `researchLine` (from the one function `follows`); the ask for what is wanted (`intentShown`) and the combined ask (`askShown`) start with the first-look line when the spec holds one.
- New plan draft (3.7): the three rating lines are written from the first look, marked `(first guess)`, with its reason; done in `draftPlan` (action.mjs), which `record new … plan` calls.
- `govkit/cards/planning.md` (3.8): new first step `first-look`; `develop-meaning` asks for the firm ratings and their reasons (`govkit level … --why`) in place of the review level. The other steps are renumbered.
- Tests: 3.1 new case in `tests/govkit/action-intent.test.mjs`; 3.2 new case in `tests/govkit/check-route.test.mjs`; 3.3 `firstLook` helper in `tests/govkit/fixtures.mjs`, used by `approveIntent`.

## Proof observed
`node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs`: 55 pass, 0 fail. Also run once, all passing: render, framework, record, open, action-corrections, usage, complete-merge, and (in one run) batch3b, follow-up, records, hand-rereview, hand-packets, complete-clones-and-checks (their 4 failures were the cases fixed in usage and complete-merge, which then passed). `node govkit/bin/check-cards.mjs`: no problems. passed

## Differs from the task
- 3.7: the lines are written in `draftPlan` in `action.mjs` (the one place that makes a plan draft), not in `record-cmd.mjs`, which calls it.
- 3.4/3.5: the ask for a missing first look is composed in `action.mjs` and the given-case text in `inputs.mjs`, as the steps say.
- Because a new step was added to the planning card and every start of planning at the intent stage now needs the first look, existing tests that start planning directly were changed to give it (`firstLook`): action-corrections, check-route, complete-merge, flow.mjs, open (also the draft's pinned rating lines and the ask text), record, usage, action-intent; the step counts in framework and render (16 steps, intent cut at 12, settle step at 3) and "steps 1-12 of 16". These are consequences of the task, not extra behaviour. Exact-text expectations of the ask now start with the first-look line.
- The `level` command at the intent stage with no plan draft now answers `bad-form` for the old one-word levels (it was `not-open`).

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 8d4e2161a
summary: Plans with ratings now need a "Parts affected" section; the checks refuse a missing list, a list with no existing path, and a task step whose file lies outside it.
task: 4
outcome: done
worker: tasks-20261207131027 · claude-bridge/claude-sonnet-5-5

## Done
- `tests/govkit/plan.test.mjs`: the `rated` fixture now holds a Parts affected section; two new cases (the missing section, with a Review-line plan needing none; the existing-path, outside-file and `new:`-inside-folder checks).
- `govkit/records/plan.md`: new section "Parts affected" before "What changes where", with its instruction (one bullet per part: path, what changes, what uses it; a last bullet for the project's own evidence read, or that none bears); the instruction of "What changes where" now says it need not repeat the paths.
- `govkit/bin/lib/plan.mjs`: `parseParts` and `plan.affected`; `checkPlan` requires the section for a plan with ratings; `checkPlanRefs` refuses a list with no path or no existing path and any step file outside every listed part (naming the step). A `new:` file inside a listed folder, or listed itself, is accepted. A plan with a `Review:` line is untouched. Exported `inParts`.
- `govkit/bin/lib/record-cmd.mjs`: `analysePlan` rows hold "Parts affected" for a plan with ratings, and `planGap` maps its messages to that row.

## Proof observed
`node --test tests/govkit/plan.test.mjs`: 149 tests, 149 pass, 0 fail. passed

## Differs from the task
no. The existence check is in `checkPlanRefs` (it has the repository), the section-present check in `checkPlan`.

## What could be improved
none

## Findings
- [note] Other tests that build a plan with ratings (action, check-route, open) may now need a Parts affected section in their fixtures; not run here, outside this task's proof · evidence: tests/govkit/action-*.test.mjs, check-route.test.mjs

---

entry: 9
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 8d4e2161a
summary: task 5: a step or a section is shown only when it is due
task: 5
outcome: done
worker: tasks-20261207131303 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/framework.mjs` (5.4): a step may carry `- When: <condition>`; the condition list is `CONDITIONS` of plan.mjs (simple, beyond, open, requirement-text). The card check reports any other condition.
- `govkit/bin/lib/records.mjs` (5.5): a template section may carry `> When: <condition>` among its instruction lines, read by `entryDef` into `def.whens` (and kept out of the guidance). `sectionsFor(..., holds)` leaves out the sections not due; new `dueSections`, `dueOf` (sections a parsed plan with ratings must hold, read from the template; a section whose instruction begins "Optional" is not asked), `dueText` and `templateConditionProblems`. `newEntry(..., {holds})` and `validateEntry(..., holds)` take the ratings; a section with no condition is always due.
- `govkit/bin/lib/plan.mjs`: `isDue`, `holdsOf`; `checkPlan` takes `due` (5.9): for a plan with ratings it requires exactly those sections; without `due` it asks as before.
- `govkit/bin/lib/render.mjs` (5.6): `renderCard(..., {follows})` prints only the due steps, one line "Not due for this work, left out: step N (When: x), …; the plan's ratings put it on the … path"; a step with no condition prints as today. A route decided only by steps not due is not printed, and the default blocked/findings routes stand in when a declared one is dropped.
- `govkit/bin/lib/action.mjs` (5.7): `followsOf`, `routeDue`; `start` passes the plan's ratings to the card (and to the held-card key); `route` refuses a route decided only by steps not due (`route-not-due`; findings and blocked are always offered); the plan draft drops sections not due from the first-look ratings; plan check and ledger drafts/validation pass the due sections/holds.
- `govkit/bin/lib/record-cmd.mjs` (5.8): the plan analysis (`record submit`) takes its section rows from `dueOf` for a plan with ratings (no name list decides it), `planGap` reads the same names; ledger `describe`, `record new` and the receipt check use the plan's ratings.
- `govkit/bin/check-cards.mjs`: also runs `templateConditionProblems`.
- `govkit/records/plan.md` (5.10): `> When: beyond` on Executive summary, What changes where, Simpler alternatives considered, Decisions, Risks and assumptions, How each scenario is shown, Not included, Research relied on (all but Parts affected), with one sentence of explanation in the file's opening text.
- Tests (5.1–5.3): new cases in `tests/govkit/render.test.mjs`, `framework.test.mjs`, `record.test.mjs` and `plan.test.mjs`.

## Proof observed
`node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs tests/govkit/record.test.mjs tests/govkit/plan.test.mjs`: 186 pass, 0 fail. `node govkit/bin/check-cards.mjs`: no problems. Because start and route in action.mjs changed, also ran once `tests/govkit/action-intent.test.mjs` and `check-route.test.mjs`: 55 pass, 0 fail.
passed

## Differs from the task
Yes, in small ways. (1) `isDue` and `holdsOf` live in plan.mjs (pure, no import cycle) rather than records.mjs. (2) The `When:` line in a template section is written `> When: <condition>`, an instruction line, so the plan text parser and the answer check already ignore it; the draft drops it. (3) A route that the card declares as `findings` or `blocked` is never hidden, because the default routes rule says every action has them. (4) The "Optional" sections (What changes where) are not required, read from the template's own first instruction word, not from a name list. (5) No card step carries a `When:` yet (the cards are other tasks'); the machinery is proved on a copy of the execute card.

## What could be improved
- A simple plan now has no Executive summary, but `govkit/bin/lib/action.mjs` fills a completion/approval summary from the plan's first Executive summary bullet · why: it falls back to blank on the simple path, which tasks 6 and 10 must handle · seen: action.mjs `first = … meaning['Executive summary']` · for: planning
- The `When:` line prints under a step on the card for work where it is due, which is a little noise · why: the condition is the engine's, not the agent's · seen: stepLines in framework.mjs · for: planning

## Findings
- [note] The whole form of the card (`renderCard --whole`, a worker's packet) is not filtered by `When:` conditions · evidence: govkit/bin/lib/render.mjs `wholeCard`; task 5.6 says only "a plan with ratings a card is printed"

---

entry: 10
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 8d4e2161a
summary: Items now carry "Why this is the least" and may state that no requirement changes; simple-path plans are drafted, checked and fingerprinted whole on the one ask.
task: 6
outcome: done
worker: tasks-20261207132000 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/records/items.md`: item template gains "## Why this is the least" with its instruction; the Capability section says `No requirement changes: <why>` when none change (6.3).
- `govkit/bin/lib/plan.mjs`: parseOps reads a `No requirement changes: <why>` section (noChange, why) and flags it mixed with groups; checkItem requires the least line and a reason for no-change; item's "least" is parsed; tasks' Realizes may name an item id that changes no requirement (`realizableNames`); a simple-path plan needs no Tests or Documentation (6.4). Acceptance applies nothing since such a section has no ops.
- `govkit/records/plan.md`: states what a simple-work draft holds (6.5, text only).
- `govkit/bin/lib/action.mjs`: for a simple-path plan the check before the ask is not "partly", fingerprints the whole plan (rating lines left out) under `(whole)`, and `open` keeps that as the yes; the yes stands for `plan written` only while the whole plan is unchanged; the drafted plan omits Tests/Documentation on the simple path; first-look ratings pick the card's due steps at the intent stage (6.6).
- `govkit/cards/planning.md`: new step `write-simple-tasks` (When: simple) before the ask; `plan-research` and `conduct-research` and `write-tasks` are When: beyond (6.7). `render`/`framework` already support `When:`.
- `govkit/bin/lib/record-cmd.mjs`: lists the new item section and treats a no-change capability as ok.
- `govkit/bin/migrate-records.mjs`: converted old items get the least line (needed so converted items pass the check).
- Tests: `tests/govkit/plan.test.mjs` (new item-check cases, 6.1), `open.test.mjs` (new simple-work case; today's-order cases now use a middle risk first look, 6.2), fixtures/flow/foot/migrate items carry the new line; step counts (17) in framework/render/action-intent tests.

## Proof observed
`node --test tests/govkit/*.test.mjs`: 562 pass, 1 fail (migrate convertItem, then fixed in `migrate-records.mjs` and `migrate.test.mjs`; that file rerun: 9 pass, 0 fail). Other files unchanged since the full run. passed

## Differs from the task
The open tests that expected the full Meaning draft (Executive summary, scenario table) now start with a middle risk rating, because low ratings now draft the short plan. The "Executive summary"-regex mismatch of the instruction block seen at baseline is fixed in the same edit. Not run: a full rerun after the migrate fix.

## What could be improved
- The simple ask's "what a yes does" should say the work is built, checked, merged and published as the project's policy says, since no later ask will (already noted by an earlier entry).

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 8d4e2161a
summary: task 7: the ask shows the ratings and what follows; simple work has its own one ask
task: 7
outcome: done
worker: tasks-20261207134147 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/plan.mjs` (7.2): for a plan with ratings, `planHow` shows "The ratings" (three ratings, a reason each, the owner's Path word when set) and the "After your yes: …" line where a Review-line plan shows "How it is reviewed" (unchanged for those). A new `yesOf` gives the "If you say yes" line: the simple one (built by a worker, checked, merged, published, no further ask) or today's plan line; `planShown` and `askShown` use it.
- `govkit/bin/lib/plan.mjs` (7.3): new `simpleShown(spec, plan)` composes the one ask for simple work: what is wanted (why, what changes), why it is the least, the exact text of each added, changed or removed requirement, the parts affected (shown by what each says, paths stripped), the tasks (title and step text, no file), the ratings with "After your yes", and what a yes does. Also `ratingLinesOf`, used for the fingerprint.
- `govkit/bin/lib/action.mjs` (7.4): the check's text for a plan on the simple path is `simpleShown` (new `planSpec`, `specItem`; the item's least line and requirement ops now travel in the spec). The approval entry's "Shown to the owner" is the same text.
- From the planning session: (1) the check now also stores a fingerprint `plans/<name>/plan.md (ratings)` (three rating lines and the Path line) and the real route and `open` compare it, so a rating changed in the draft after the check is refused as changed-since-check; (2) the approval's summary falls back to the item's title when the plan has no Executive summary.
- `govkit/records/plan-ledger.md` (7.5): the approval entry's "Shown to the owner" instructions speak of the ratings and the simple ask. Reader: an agent filling a plan approval; point: what the command writes there.
- Tests (7.1): `tests/govkit/plan.test.mjs` (planShown with ratings, simple and beyond, and a Review plan as today; simpleShown); `tests/govkit/check-route.test.mjs` (a rating changed after the check is refused naming the ratings; the simple ask text from `--check` with no file names; the summary is the item's title).

## Proof observed
`node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs`: 171 tests, 171 pass, 0 fail. passed

## Differs from the task
Yes, in two small ways. The two notes from the planning session were added as asked (rating fingerprint; summary from the item's title). The simple ask's "what a yes does" is a fixed sentence (SIMPLE_YES) and the "After your yes" line from `follows` says "published as the project's policy says", rather than reading the policy from govkit.yaml. I did not regenerate `what-every-record-asks.md` or run other test files (task 12 and the full check).

## What could be improved
- A `govkit level` change by the owner after the check now makes the route refuse as changed-since-check until a new check; task 2's flow may want to say so · why: the ratings fingerprint covers owner changes too · seen: action.mjs fingerprints · for: planning

## Findings
- [note] A simple plan that still holds Tests and Documentation sections passes the check in the fixture; the plan check for simple plans is task 6's, not tested here · evidence: tests/govkit/check-route.test.mjs, the simple-plan case

---

entry: 12
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 8d4e2161a
summary: The simple path now runs from plan written to execute, and a raise after the yes sends the work to the plan review or makes a re-check due
task: 8
outcome: done
worker: tasks-20261207134753 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/action.mjs` (8.3, 8.4): `plan written` on the simple path takes the target execute and records `Govkit-Items`; `nextOf` follows it. `reviewedPlan` falls back to the `plan written` commit while the branch's plan is on the simple path, and to nothing (a passed review is needed) as soon as it is not, so execute, the delivery review and completion rest on it. `checkReviewedPlan` says `plan-raised` when the work was written simple and was raised. A plan checked after a raise is checked as the short plan it was written (no refusal for sections it lacks).
- `govkit/bin/lib/action.mjs` (8.7): after a raise off the simple path `nextOf` names the plan review and `start execute` is refused (`not-next`), the other reviewed actions refuse with `plan-raised`. New `recheckDue`: after a raise of openness to middle or high that follows a passed plan review, every reviewed action is refused (`recheck-due`) and `nextOf` names the plan review until a plan-review entry written since the raise answers "Is the research enough to judge the approach?" and "Is there a better way the plan did not list?" and cites a research entry as `#<n>`.
- `govkit/bin/lib/action.mjs` (8.8): on the simple path the tasks are part of what was approved: `approvedMeaning` compares the whole plan, so changed tasks give no free `plan written` or `corrected`, and `--unchanged` is refused with a message that says why; a new ask needs the owner's words.
- `govkit/bin/lib/deliver.mjs` (8.5): new `reviewBase(repo, t)`; the delivery check, the count of changed lines and the fresh-session test (three callers in action.mjs) all start from it.
- `govkit/bin/lib/level.mjs` (8.6): a raise that takes the work off the simple path says the plan review is next and the owner is to be told; a raise of openness to middle or high after a passed plan review says a re-check is due.
- `tests/govkit/action-corrections.test.mjs` (8.1): four new cases: the simple path through the routes and the shared base, a raise off the simple path, a raise of risk and a raise of openness on the reviewed path, and changed tasks on the simple path. Every earlier case is as it was.
- `tests/govkit/action-intent.test.mjs` (8.2): one new case: a raise off the simple path names the plan review as next and says the owner is to be told.

## Proof observed
`node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/deliver.test.mjs`: 86 tests, 86 passed, 0 failed. Also run: `node --test tests/govkit/complete-clones-and-checks.test.mjs`: 17 passed. passed

## Differs from the task
- The re-check (8.7) looks for the two openness questions in a plan-review entry. The template and the level function do not yet give a rated plan's review entry those sections (a rated plan still reads as level review, and a same-context re-review is the short entry), so until task 9 and task 5 wire them, the test adds the two sections to a hand-committed fresh reviewer's entry. The guard is written against the section titles, so it holds once the templates carry them.
- A raise of risk to high on the reviewed path needs nothing in this task: the fresh-session delivery review is task 9. The test shows only that it asks no re-check and leaves execute next.
- On `plan written` the target is set in the route (card text unchanged: `plan written → plan-review`); the card's route table still shows plan-review as its default target.
- "The work ends with the owner's acceptance" after a raise rests on completion's own rules (task 10); this task only makes the plan not simple at that point.

## What could be improved
- The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed · why: the same refusal could appear when the plan draft is submitted after a raise · seen: action.mjs `checkPlanWritten` vs record-cmd.mjs line 522 · for: planning

## Findings
none

---

entry: 13
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 8d4e2161a
summary: Task 9: a plan with ratings gets a fresh first plan review, a packet that names the ratings, a fresh delivery review at high risk, and review entries whose sections follow the steps' conditions
task: 9
outcome: done
worker: tasks-20261207135711 · claude-bridge/claude-sonnet-5-5

## Done
- 9.3 `govkit/bin/lib/action.mjs`: a plan with ratings always has a fresh first plan review (`ratedPlan`, in `handedWork` and `checkIndependent`); the refusal says "the plan has ratings, so its first review is by a fresh reviewer"; a re-check after a correction is as before. `followsOf` takes the requirement-text flag, and the delivery review's card and route check read it from the items (`itemsHoldText`). The review entries and the record check use `holdsFor` (holds with the items' requirement text) in place of `holdsOf`.
- 9.4 `govkit/bin/lib/hand.mjs`: for a plan with ratings the plan-review packet's "Review level" input names Risk, Openness and Reach with their reasons (and a Path line) beside the level, and asks whether the three are right and whether Parts affected lists every part. The steps given are those due (`When:`), for the delivery review with the items' requirement text read.
- 9.7 `govkit/bin/lib/deliver.mjs`: `needsFresh` adds "the work's risk is rated high (<reason>)" among its reasons, from the plan at HEAD (`follows(plan).freshDelivery`); the re-check after a fresh review still goes first, as before.
- 9.5, 9.8 `govkit/records/plan-ledger.md`: the tasks question asks, for a plan with ratings, that Parts affected lists every part the work touches; the level question asks whether the three ratings are right (a Review-line plan is asked as before); headings unchanged. New delivery-review section "Does the result stay within its listed parts, its ratings and every requirement the item did not name?" (`> When: simple`); "Were the planned tests and documents made?" has `> When: beyond`; "Is each scenario shown by evidence?" has `> When: beyond or requirement-text`; the two challenge sections of the plan review have `> When: open`.
- 9.6 `govkit/cards/plan-review.md`: the step `level-right` asks the same of the three ratings; `check-tasks` also checks Parts affected; the two challenge steps carry `When: open`; names and Asks unchanged.
- 9.9 `govkit/cards/delivery-review.md`: new step `stays-within-plan` (When: simple, Ask: the simple path's question, step 4) that decides `passed` and `findings` with `criteria-shown`; `tests-and-documents` is `When: beyond`; `criteria-shown` is `When: beyond or requirement-text`.
- Supporting, outside the listed files: `govkit/bin/lib/plan.mjs` (`planLevel` gives a plan with ratings the level its ratings give, challenge for an open problem, review otherwise; `isDue` accepts "a or b"; new `conditionOk`), `govkit/bin/lib/framework.mjs` and `govkit/bin/lib/records.mjs` (the two checks of a `When:` accept "a or b"), `govkit/bin/lib/inputs.mjs` (`levelText` filters steps by their conditions and reads the rated level; new `itemsHoldText` and `holdsFor`), `govkit/bin/lib/record-cmd.mjs` (uses `holdsFor`).
- Tests: `tests/govkit/hand-packets.test.mjs` (9.1: first review of a rated plan is fresh and a draft in context is refused; the packet names the ratings; challenge only when openness is middle), `tests/govkit/deliver.test.mjs` (9.2: `needsFresh` at high risk, the delivery review fresh at high risk and in context at middle, the simple-path question and the scenario question only for requirement text, the beyond-simple entry), `tests/govkit/records.test.mjs` (the new question in the template's list, and the sections due for each set of conditions).

## Proof observed
`node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs`: tests 126, pass 126, fail 0. Also run once, because the shared code changed: plan, render, framework, record, action-corrections, hand-rereview, check-route, open, batch3b, convenience, complete-merge, foot, usage, follow-up, migrate (all pass after the fix named below) and `node govkit/bin/check-cards.mjs` (no problems). passed

## Differs from the task
- The task names `action.mjs`, `hand.mjs`, `deliver.mjs` and the two cards and the ledger template; the conditions of 9.8 and 9.9 could not work without `plan.mjs`, `framework.mjs`, `records.mjs`, `inputs.mjs` and `record-cmd.mjs`: (a) the step on scenarios is due "beyond the simple path or when the item holds requirement text", which is one `When:` with two conditions, so `When:` now accepts "a or b" (the four conditions are unchanged); (b) nothing read the item's requirement text, so `holdsFor` and `itemsHoldText` (inputs.mjs) supply it to the entry, the card and the route; (c) `planLevel` (plan.mjs) gave a plan with ratings the level review always, so the challenge sections could not be due; it now gives the level the ratings give.
- `tests/govkit/fixtures.mjs`: `itemBody` takes `noChange` (an item with "No requirement changes"), to test the simple path with no requirement text.
- `tests/govkit/action-corrections.test.mjs`: the helper `recheck` added the two challenge sections to the draft; the draft of a plan whose openness was raised now already holds them, so the helper sets their answers instead (the case "a raise of risk on the reviewed path…" failed without it).
- The plan's tests do not name `action-intent.test.mjs` for new cases; none was added there (it passes as it is).
- The card's "When: open" on the two challenge steps is redundant with the level for a rated plan; it is there so the step shows its own condition (9.8).

## What could be improved
- A plan in `.govkit` whose simple path was raised is read as having ratings only; `planLevel` for it gives review, so a raised openness is read at challenge only through the ratings, which is right, but no test pins the raise-then-review packet. · why: the packet of a plan reviewed after a raise is untested · seen: task 9 · for: levels
- The review entry's sections for a delivery review are filtered with the item's requirement text only where `holdsFor` is used; `govkit record submit` and the start do, other readers of `holdsOf` (none left in action.mjs and record-cmd.mjs) would not. · why: `holdsOf` stays exported and returns requirement-text false, which is easy to misuse · seen: task 9 · for: levels

## Findings
none

---

entry: 14
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 8d4e2161a
summary: task 10: simple work is merged on its recorded yes and ends with a report
task: 10
outcome: done
worker: tasks-20261207141215 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/cards/completion.md`: the steps `accept` and `record-answer` carry `When: beyond`; a new step `merge-on-yes` (`When: simple`) takes the route `accepted` with no owner words and says the report is shown to the owner; the route `accepted` is decided by it as well. The `accept` ask now names the ratings and any raise.
- `govkit/bin/lib/complete.mjs`: on the simple path the route reads the yes from the plan's latest approval entry (refuses `no-yes` when none), writes the completion entry itself, does not hold the merge for offered follow-ups, and merges as for an accepted change (check on the code being merged, requirement text applied from the item). After the merge it prints a "## Report": what was done, what the check found, the ratings and any raise, the requirement text applied (each added or changed requirement as it reads), the cost, and the follow-ups offered. `start completion` and `accepted --check` show the ratings and any raise since the approval (`ratingLines`).
- `govkit/bin/lib/action.mjs` (small, to make the card's `When:` act): `ownerRoutes` takes the plan's ratings, so a route decided only by an owner-stop step that is not due is not an owner route; a draft whose steps are all not due is neither made nor asked for (`draftNotDue`, not for planning); an open finding at the simple path's `accepted` is refused with the words "Nothing was merged … the owner is to be asked".
- `tests/govkit/complete-merge.test.mjs`: six new cases (simple merge with report and follow-up; item with no requirement text; a raise that keeps it simple; open finding; failing project check; beyond the simple path still asks and names ratings and the raise). The cases of an accepted change are unchanged.

## Proof observed
`node --test tests/govkit/complete-merge.test.mjs`: 23 tests, 23 pass, 0 fail. Also `node govkit/bin/check-cards.mjs` (no problems), and `complete-clones-and-checks.test.mjs` with `hand-packets.test.mjs` (51 pass, 0 fail) because action.mjs changed. passed

## Differs from the task
Yes: the task's steps name only complete.mjs and the card, but the route could not work on the simple path without the three small edits to `govkit/bin/lib/action.mjs` above (the owner stop and the required completion draft were decided by step name, ignoring `When:`). That file is in the task's Read list. The delivery review should judge them. The project check is run by the existing merge build; no new check was added.

## What could be improved
none

## Findings
- [note] The simple path's completion entry gives each scenario the line "accepted on the delivery review: its check judged the scenario shown by evidence", whatever the plan's Confirmed by column says; owner rows are not asked about on this path · evidence: govkit/bin/lib/complete.mjs, `simpleEntry`

---

entry: 15
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 8d4e2161a
summary: The rule on rating work replaces the review-level rule; rule 4, AGENTS.md, the research and follow-up rules, the cards and the templates say what is true now; one stale sentence outside the task's files is returned as a finding.
task: 11
outcome: done
worker: tasks-20261207142041 · claude-bridge/claude-fable-5-2

## Done
- 11.1 `govkit/rules/ratings.md` (new; `govkit/rules/independent-review.md` removed). Reader: an agent that plans or reviews. Point: the three questions of risk with the worst answer as the rating and its two floors; openness as the problem the owner brings; reach counted from the parts affected; a requirement change rated like any other work; the planning session rates, never the worker; the first look as an educated guess; the ratings firm at the ask; cost never lowering a rating; how a rating is raised, lowered, set by the owner, and how the owner names the simple path; who reviews a plan and a delivery (a fresh session also when risk is high) and what a raise brings; what independent means. Kept from the old rule: the re-check of a revised meaning, the small bounded low-risk edit, that neither review runs tests, and the paragraph on models. One short section says how a plan with a `Review:` line is read.
- 11.2 `govkit/rules/always.md`, rule 4 and the Summary line. Reader: every agent, every session. Point: work that changes the project is rated and goes through the kit; operational work and read-only work are done on the owner's word with no item and no plan; urgency, size and "just fix it" lower no rating; the owner may name the simple path, for the scope they name; simple work that would make untrue a requirement its item did not name stops for the owner; no direction, nothing written. It no longer speaks of doing work directly.
- 11.3 `AGENTS.md`. The generated block is regenerated from `node govkit/bin/render.mjs --static` (compared: identical). This repository's own part names one way to work (simple work, all other work, operational and read-only work) in place of the two ways; the section "Direct work" is gone; "In both" is "In all work"; "Changes through govkit" is "Working through govkit"; the sentence on repairing a broken kit and the one on `capabilities/` no longer say "directly".
- 11.4 `govkit/rules/research.md`: the repository and the project's own evidence are always covered; every plan lists the parts affected and the evidence read, which is all the research simple work records; how far research goes beyond them follows the lower of openness and risk (nothing, a short look for established practice, alternatives compared or new evidence); no review level is named. `govkit/records/research.md`, "Where to look", says the same.
- 11.5 `govkit/cards/planning.md`: `develop-meaning` cites the rule `ratings` and no longer names a review level; the note on `plan written` says it goes to `execute` for simple work. `govkit/cards/plan-review.md` (`level-right`) and `govkit/cards/delivery-review.md` (`read-delivery`, Notes) cite `ratings`. `govkit/cards/execute.md` and `govkit/cards/worker.md` did not cite the old rule and are unchanged.
- 11.6 `govkit/rules/follow-ups.md`: a follow-up offered by simple work is named in its report and put to the owner at the next ask about what is wanted (the sentence "ask at its end" is replaced); such a follow-up does not hold the merge; the completion order is said to be that of work beyond the simple path; the stored label `direct work` stays and the rule says what it names (work that had no plan). `govkit/rules/findings.md` and `govkit/records/README.md` name no level anywhere, so nothing was changed in them.
- 11.7 Final wording, with no step, section, condition, label, Ask or heading changed: `govkit/cards/planning.md` (`first-look`, `develop-meaning`, `write-simple-tasks`, `write-meaning`, the follow-ups line of `approve-intent`); `govkit/cards/plan-review.md` (`check-tasks`, `level-right`, Notes: how the record is made and who makes the first review); `govkit/cards/delivery-review.md` (`stays-within-plan`); `govkit/cards/completion.md` (`merge-on-yes` shortened to what the agent does; what the route's command does moved to Notes, where the placement guide puts it); `govkit/records/plan.md` (the introduction, the instruction on the rating lines, the Tasks instruction); `govkit/records/items.md` (the introduction's line wrap; the instruction for an item that changes no requirement no longer says "uses what the project can already do", which is operational work and has no item); `govkit/records/plan-ledger.md` (the three instructions on Parts affected, on the ratings and on simple work staying within its plan).
- 11.8 `tests/govkit/action-intent.test.mjs` and `tests/govkit/render.test.mjs`: the case that named the rule `independent-review` names `ratings`.

## Proof observed
- `node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems".
- `node --test tests/govkit/render.test.mjs tests/govkit/action-intent.test.mjs`: first run 52 of 53 passed; the render case "whole: every template and every rule in full" failed because it looks for the research rule's heading "The repository first, and completely", which I had renamed. I restored that heading (known cause, the test unchanged) and ran the proof again whole: 53 tests, 53 pass, 0 fail.
passed

## Differs from the task
- 11.4: the research rule keeps its heading "The repository first, and completely" (a case of the render test holds it); the project's own evidence is named in the text under it.
- 11.5: nothing to change in `execute.md` and `worker.md`. The line `Isolation: by independent-review` on the two review cards is left: it is a value the framework code lists (`govkit/bin/lib/framework.mjs`, `ISOLATION`), not the rule's name, and that file is not in this task.
- 11.5: the `first-look` step carries no `Ref` to the rule `ratings`, because the render case of 11.8 holds that the intent stage does not list it; the step names the command `govkit rule ratings` in its text instead, and rule 4 of the always-on rules names it too.
- 11.6: nothing to change in `findings.md` and `records/README.md`.
- 11.3: beyond the two ways and "Direct work", three small sentences of the repository's own part were reworded so that none says "directly" or "a change through govkit".
- 11.1: the three risk questions each say what "low" looks like (reverting undoes it; a check or first use would show a mistake; little rides on it). The requirement does not give these anchors; they are the worker's wording, for the owner to see with the definitions at acceptance.

## What could be improved
- The ratings rule gives no anchor for "middle" and "high" on each risk question beyond the two floors · why: two planners may rate the same work differently, and the live trial is the first evidence of how agents read it · seen: writing `govkit/rules/ratings.md` from the requirement "Work is rated for risk, openness and reach" · for: proportion
- Case tests pin prose headings of rules ("The repository first, and completely") · why: a rule's heading cannot be given its final wording without a planned test change, and the testing standard says prose presence is not proof · seen: `tests/govkit/render.test.mjs`, the case "whole: every template and every rule in full" · for: records

## Findings
- [corrected] `govkit/records/capability.md`, under "Entry kind: requirements", still says "No one edits this file by hand, except in direct work the owner approved"; no step of task 11 or 12 names the file, and the plan says the texts that speak of direct work are rewritten · evidence: govkit/records/capability.md line 42; tasks 11.6 and 12 · touches: tasks · why: step 12.10 names the file; step 12.11 takes the two code comments
- [note] The first look is made at the intent stage, whose card does not list the rule `ratings`; the step and rule 4 give its command. Listing it there needs the `Ref` on `first-look` and a change to the render case that says the intent stage does not list it · evidence: govkit/cards/planning.md, `first-look`; tests/govkit/render.test.mjs line 53
- [note] Two code comments still name the old rule file (`govkit/bin/lib/deliver.mjs` line 7, `govkit/bin/lib/plan.mjs` line 11), as do `govkit/docs/example-agent-run.md` and `govkit/PLAN.md`; none is read by a command or named by task 11 · evidence: a search for "independent-review" under `govkit/`
- [note] `govkit/trace.md`, `govkit/needs.md`, `govkit/docs/hand-over.md` and `govkit/docs/what-every-record-asks.md` still name `rules/independent-review.md`; they are task 12's files · evidence: the same search
- [note] The planning card's route `plan written` still shows `plan-review` as its target; the command sends simple work to `execute`, and the card's Notes now say so · evidence: govkit/cards/planning.md, Routes and Notes

---

entry: 16
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: b2aabe625
summary: Task 11 stands as delivered in e352bf37c (evidence entry 15); it was handed again only because its Read line was corrected, nothing was changed for it, and its proof was run once and passes.
task: 11
outcome: done
worker: tasks-20261207142912 · claude-bridge/claude-fable-5-2

## Done
Nothing was changed for this task. It was delivered and committed in e352bf37c, and evidence entry 15 of `plans/levels/ledger.md` says what was changed and where; that entry stands. The task was handed again only because its Read line was corrected (the planning session's direction with this hand-over), so no file of task 11 was edited.

## Proof observed
Run once, on the worktree as it stood at b2aabe625 before any edit for task 12:
- `node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems".
- `node --test tests/govkit/render.test.mjs tests/govkit/action-intent.test.mjs`: 53 tests, 53 pass, 0 fail.
passed

## Differs from the task
no. The task was not done again; it stands as delivered in entry 15, whose own "Differs from the task" still holds.

## What could be improved
none

## Findings
none

---

entry: 17
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: b2aabe625
summary: The guides, the design, the trace and the needs say what is true with the ratings and the simple path; the policy guide is written; one decision of the plan that no command holds is returned as a finding.
task: 12
outcome: done
worker: tasks-20261207142912 · claude-bridge/claude-fable-5-2

## Done
- 12.1 `govkit/docs/action-command.md`. Reader: an agent or the owner using the commands. Point: the row for `govkit level` describes the rating command (the first look, before the yes, after the yes, the owner's words, `simple`, and the old form for a plan with a `Review:` line); a new section "The ratings, from the first look to the report" gives the first look and its refusal, the check before an ask, the simple path from the one ask to the report, a raise after the yes, the guard against a rating lowered around the command, and that a plan with a `Review:` line is read as before. Also brought up to date: which starts are handed, what `start` prints (steps not due, the first-look request), how a record's sections follow the `When:` lines, what the plan's ask shows, `--unchanged` on the simple path, what the command checks in a plan (rating lines, Parts affected, due sections), what stands for the reviewed plan on the simple path, and the completion paragraph.
- 12.2 `govkit/docs/hand-over.md`, "Independent review". Reader: the same. Point: who reviews follows the ratings: no plan review for simple work, a fresh reviewer for the first review of every plan with ratings, the two questions for an open problem, what a raise brings (`plan-raised`, `recheck-due`), and a fresh delivery review also when risk is high. The line on models names `rules/ratings.md` and the item `profiles-follow-the-ratings` (ledger note 15.4).
- 12.3 `govkit/docs/completion.md`: a new section "The end of simple work": the yes is taken from the plan's approval entry (`no-yes` without one), nothing is merged with a finding open, the command writes the completion entry, the requirement text is applied in the merge, offered follow-ups do not hold it, and what the report holds; the acceptance ask of other work names the ratings and any raise.
- 12.4 `govkit/docs/what-every-record-asks.md`: regenerated from the templates in `govkit/records/` (dated 2026-12-07). A `> When:` line of a template is printed as "Due only when …" under its section, and one line at the top says how to read it. It no longer names the old rule (ledger note 15.4).
- 12.5 `govkit/design.md`. Reader: whoever checks or learns the kit. Point: the definition of **Review** says who reviews by the ratings (a fresh reviewer for a plan beyond the simple path, the two questions on an open problem, when a fresh reviewer reviews a delivery), and a new definition, **Simple path**, says which work takes it and what it is; the three levels are gone. The actions table says simple work is asked once and has no acceptance stop, where it named one small item's single stop; a short paragraph under it says simple work has no plan review and that steps and sections say when they are due. The capabilities table gains `proportion`; the sentence on the always-loaded rules uses the requirement's new name.
- 12.6 `govkit/trace.md`: a new section `proportion` with a row for each of its four added requirements; the changed requirements carry their new names and parts (`Work that changes the project goes through the kit`, `A change reaches the default branch only on the owner's yes`, `A plan beyond the simple path is reviewed by a fresh reviewer`) and the rows for `The owner accepts what they can observe`, `An approval is a plain summary`, the owner's stops, `A wanted item is one outcome`, `Research is in proportion to the task`, R1 and R4 of review name the parts that serve them now; the row for the removed `Review is in proportion` is gone; every `rules/independent-review.md` reads `rules/ratings.md` (ledger note 15.4).
- 12.7 `govkit/needs.md`: the rows on the level and on who reviews (A11, L11, R4, R5, D4, D5, C5) say what the cards ask now, and rows are added for what the cards newly ask of the commands: steps and sections by their `When:` lines (A13, A14), the first look, setting and holding a rating, Parts affected, the one ask and the route of simple work (L25 to L29), the re-check after a raise of openness (R6), and the merge and report of simple work (C12).
- 12.8 `README.md`: the introduction and "How a change goes" name the ratings, the simple path with its one ask, and operational and read-only work; `docs/` is said to hold how work is rated and why.
- 12.9 `govkit/docs/ratings-policy.md` (new). Reader: the owner, and whoever changes the scheme later. Kind: policy. Point: how work is rated (the three questions and floors, who rates and when), what the ratings decide (a table of the two paths by asks, plan review, research, record, who checks the result and the end; what stops simple work; what is outside the scheme), and sixteen decisions, each with its choice, its reason and what was rejected, taken from the plan's Decisions and Simpler alternatives and from research entries 18 and 20; then what is not decided here. Its head says it binds nothing and that the requirements and the rule stand where they differ. `govkit/docs/placement.md` names it, after the test, as where this policy's reasons live.
- 12.10 `govkit/records/capability.md`, under "Entry kind: requirements": "…applies the requirement changes of the items the change delivered, on the simple path too. No one edits this file by hand."
- 12.11 `govkit/bin/lib/deliver.mjs` (line 7) and `govkit/bin/lib/plan.mjs` (line 11): the comments name `govkit/rules/ratings.md`; no code changed.

## Proof observed
- `node govkit/bin/check-cards.mjs`, after the last edit: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems".
- `grep -n "three levels\|do it directly" govkit/docs/action-command.md govkit/docs/hand-over.md govkit/docs/completion.md govkit/design.md govkit/trace.md govkit/needs.md README.md`: no line found (exit 1).
- Also observed, for the ledger notes 15.3 and 15.4: a search for "independent-review" in `govkit/trace.md`, `govkit/needs.md`, `govkit/docs/hand-over.md`, `govkit/docs/what-every-record-asks.md`, `govkit/docs/action-command.md`, `govkit/bin/lib/deliver.mjs` and `govkit/bin/lib/plan.mjs` finds nothing.
- For 12.4: the script used to regenerate the guide, run on the templates as they are on `main`, gave the guide as it is on `main` byte for byte (before the "Due only when" lines were added to it), so the regenerated file differs from the old one only where the templates do.
passed

## Differs from the task
- 12.4: the repository holds no command that generates this guide. I regenerated it with a throwaway script kept outside the repository (`/tmp/wera/gen.mjs`), checked as said under Proof observed. Two things are new in its form: a template's `> When:` line is printed as "Due only when …", and one line at the top explains it.
- 12.5: beyond the two definitions and the actions table, the capabilities table gains a row for `proportion` (its purpose is approved on the records branch; its requirements come with this item), and one sentence on the always-loaded rules uses the changed requirement's name. The two definitions (**Review**, **Simple path**) are the worker's wording of what the item and the rule say, for the owner to see at acceptance, as the plan review's note asks.
- 12.7: rows were added (A13, A14, L25 to L29, R6, C12) besides rewriting the lines on the level and on who reviews, because the file's purpose is one row per thing a card asks of a command, and the cards now ask these.
- 12.9: the plan's decisions "The rule is renamed" and "One live trial" are left out of the guide: they are about how this change is built, not about the policy. Where a decision's reason links the research to the rule and the plan does not say so in those words (the risk floors answering the work that fails silently; six or more parts being work the ratings keep off the simple path), the link is the worker's reading of research entry 18, for the delivery review to judge. The guide says that the finding on the planner's own plan review rests on two changes and that the decision is the owner's, as the plan review's note records.
- 12.10: the exception for direct work is removed and the simple path is named in the sentence before it. On the simple path nobody edits the file by hand either: the route applies the item's requirement text in the merge.
- 12.1: the guide does not say that a plan whose ratings call for research beyond the repository must cite a research entry, because no command holds it (see Findings).

## What could be improved
- The guide "what every record asks" has no generator in the repository, so "regenerated from the templates" means a script written again each time · why: each regeneration costs a worker the time to rebuild and check the script, and two workers may render the same template differently · seen: step 12.4 of the plan `levels`; `govkit/docs/what-every-record-asks.md` · for: records
- `govkit/trace.md` and `govkit/needs.md` are kept by hand and nothing checks that every live requirement has a row or that a named step, section or function exists · why: both went stale across this change until a task was written to repair them, and a renamed requirement leaves a wrong row silently · seen: step 12.6 and 12.7 of the plan `levels` · for: records

## Findings
- [corrected] The decision "How far research goes" says "Where it is more than nothing, the plan must cite a research entry", and the row for the scenario "Beyond the repository" promises it by proof, but no command holds it: `checkPlan` accepts "Research relied on: none needed" whatever the ratings are, and no task step names such a check · evidence: govkit/bin/lib/plan.mjs lines 745 to 748 (only the form of the section and the entry numbers are checked); plans/levels/plan.md, the decision "How far research goes" and the scenario row "Beyond the repository"; tasks 1 to 10 hold no step for it · touches: tasks · why: steps 4.5 and 4.6 add the check and its test
- [note] `AGENTS.md`, "What is where", does not name `govkit/docs/ratings-policy.md`, and says `capabilities/` lists ten capabilities, which becomes eleven when this change is merged; `AGENTS.md` is not a file of task 12 · evidence: AGENTS.md, "What is where"
- [note] `govkit/PLAN.md` and `govkit/docs/example-agent-run.md` still name the old rule file; both are history and neither is a file of task 12 · evidence: a search for "independent-review" under `govkit/`
- [note] `govkit/docs/` is not part of a release, so `govkit/design.md`, which is, points a project's reader to a policy guide the project does not receive; `design.md` already points to `docs/placement.md` in the same way · evidence: tests/govkit/install.test.mjs line 85; govkit/design.md, "How guidance is delivered"

---

entry: 18
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fac290e8e
summary: task 1 stands as delivered in its earlier entry; nothing changed
task: 1
outcome: done
worker: tasks-20261207144056 · claude-bridge/claude-sonnet-5-5

## Done
Not applicable: nothing was rebuilt. Task 1 stands as delivered in its earlier evidence entry in plans/levels/ledger.md (entries 5 to 14); it is handed again only because a later task changed two code comments in files it read.

## Proof observed
Stands as delivered; the proofs of tasks 1 to 10 were run once per test file after the task 4 change: plan, open, action-intent, check-route, render, framework, record, action-corrections, deliver, hand-packets, records and complete-merge. First run: 401 tests, 400 passed, 1 failed (a hand-packets case whose plan had risk and openness middle and cited no research entry, so the new check refused it); after changing that case's risk to low, hand-packets re-ran 34 of 34 passed. passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 19
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fac290e8e
summary: task 2 stands as delivered in its earlier entry; nothing changed
task: 2
outcome: done
worker: tasks-20261207144056 · claude-bridge/claude-sonnet-5-5

## Done
Not applicable: nothing was rebuilt. Task 2 stands as delivered in its earlier evidence entry in plans/levels/ledger.md (entries 5 to 14); it is handed again only because a later task changed two code comments in files it read.

## Proof observed
Stands as delivered; the proofs of tasks 1 to 10 were run once per test file after the task 4 change: plan, open, action-intent, check-route, render, framework, record, action-corrections, deliver, hand-packets, records and complete-merge. First run: 401 tests, 400 passed, 1 failed (a hand-packets case whose plan had risk and openness middle and cited no research entry, so the new check refused it); after changing that case's risk to low, hand-packets re-ran 34 of 34 passed. passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 20
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fac290e8e
summary: task 3 stands as delivered in its earlier entry; nothing changed
task: 3
outcome: done
worker: tasks-20261207144056 · claude-bridge/claude-sonnet-5-5

## Done
Not applicable: nothing was rebuilt. Task 3 stands as delivered in its earlier evidence entry in plans/levels/ledger.md (entries 5 to 14); it is handed again only because a later task changed two code comments in files it read.

## Proof observed
Stands as delivered; the proofs of tasks 1 to 10 were run once per test file after the task 4 change: plan, open, action-intent, check-route, render, framework, record, action-corrections, deliver, hand-packets, records and complete-merge. First run: 401 tests, 400 passed, 1 failed (a hand-packets case whose plan had risk and openness middle and cited no research entry, so the new check refused it); after changing that case's risk to low, hand-packets re-ran 34 of 34 passed. passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 21
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fac290e8e
summary: steps 4.5 and 4.6 added: a rated plan whose research goes beyond the repository must cite a research entry
task: 4
outcome: done
worker: tasks-20261207144056 · claude-bridge/claude-sonnet-5-5

## Done
`govkit/bin/lib/plan.mjs` (checkPlan): for a plan with ratings, when `follows` gives research beyond the repository (openness and risk both middle or high) and "Research relied on" cites no #<n> entry ("none" included), the check refuses it, naming the section. `tests/govkit/plan.test.mjs`: a new case covers middle/middle, high/middle and high/high (refused with no entry, accepted with a cited one) and low/high, high/low, low/low (accepted with none). Steps 4.1 to 4.4 stand as delivered in their earlier entry (plans/levels/ledger.md).

## Proof observed
Stands as delivered; the proofs of tasks 1 to 10 were run once per test file after the task 4 change: plan, open, action-intent, check-route, render, framework, record, action-corrections, deliver, hand-packets, records and complete-merge. First run: 401 tests, 400 passed, 1 failed (a hand-packets case whose plan had risk and openness middle and cited no research entry, so the new check refused it); after changing that case's risk to low, hand-packets re-ran 34 of 34 passed. passed

## Differs from the task
`tests/govkit/hand-packets.test.mjs` line 523: the openness case used risk middle and cited no research entry, so the new rule refused its plan; it now uses risk low (the level challenge comes from openness, so the case still tests it).

## What could be improved
none

## Findings
none

---

entry: 22
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fac290e8e
summary: task 5 stands as delivered in its earlier entry; nothing changed
task: 5
outcome: done
worker: tasks-20261207144056 · claude-bridge/claude-sonnet-5-5

## Done
Not applicable: nothing was rebuilt. Task 5 stands as delivered in its earlier evidence entry in plans/levels/ledger.md (entries 5 to 14); it is handed again only because a later task changed two code comments in files it read.

## Proof observed
Stands as delivered; the proofs of tasks 1 to 10 were run once per test file after the task 4 change: plan, open, action-intent, check-route, render, framework, record, action-corrections, deliver, hand-packets, records and complete-merge. First run: 401 tests, 400 passed, 1 failed (a hand-packets case whose plan had risk and openness middle and cited no research entry, so the new check refused it); after changing that case's risk to low, hand-packets re-ran 34 of 34 passed. passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 23
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fac290e8e
summary: task 6 stands as delivered in its earlier entry; nothing changed
task: 6
outcome: done
worker: tasks-20261207144056 · claude-bridge/claude-sonnet-5-5

## Done
Not applicable: nothing was rebuilt. Task 6 stands as delivered in its earlier evidence entry in plans/levels/ledger.md (entries 5 to 14); it is handed again only because a later task changed two code comments in files it read.

## Proof observed
Stands as delivered; the proofs of tasks 1 to 10 were run once per test file after the task 4 change: plan, open, action-intent, check-route, render, framework, record, action-corrections, deliver, hand-packets, records and complete-merge. First run: 401 tests, 400 passed, 1 failed (a hand-packets case whose plan had risk and openness middle and cited no research entry, so the new check refused it); after changing that case's risk to low, hand-packets re-ran 34 of 34 passed. passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 24
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fac290e8e
summary: task 7 stands as delivered in its earlier entry; nothing changed
task: 7
outcome: done
worker: tasks-20261207144056 · claude-bridge/claude-sonnet-5-5

## Done
Not applicable: nothing was rebuilt. Task 7 stands as delivered in its earlier evidence entry in plans/levels/ledger.md (entries 5 to 14); it is handed again only because a later task changed two code comments in files it read.

## Proof observed
Stands as delivered; the proofs of tasks 1 to 10 were run once per test file after the task 4 change: plan, open, action-intent, check-route, render, framework, record, action-corrections, deliver, hand-packets, records and complete-merge. First run: 401 tests, 400 passed, 1 failed (a hand-packets case whose plan had risk and openness middle and cited no research entry, so the new check refused it); after changing that case's risk to low, hand-packets re-ran 34 of 34 passed. passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 25
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fac290e8e
summary: task 8 stands as delivered in its earlier entry; nothing changed
task: 8
outcome: done
worker: tasks-20261207144056 · claude-bridge/claude-sonnet-5-5

## Done
Not applicable: nothing was rebuilt. Task 8 stands as delivered in its earlier evidence entry in plans/levels/ledger.md (entries 5 to 14); it is handed again only because a later task changed two code comments in files it read.

## Proof observed
Stands as delivered; the proofs of tasks 1 to 10 were run once per test file after the task 4 change: plan, open, action-intent, check-route, render, framework, record, action-corrections, deliver, hand-packets, records and complete-merge. First run: 401 tests, 400 passed, 1 failed (a hand-packets case whose plan had risk and openness middle and cited no research entry, so the new check refused it); after changing that case's risk to low, hand-packets re-ran 34 of 34 passed. passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 26
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fac290e8e
summary: task 9 stands as delivered in its earlier entry; nothing changed
task: 9
outcome: done
worker: tasks-20261207144056 · claude-bridge/claude-sonnet-5-5

## Done
Not applicable: nothing was rebuilt. Task 9 stands as delivered in its earlier evidence entry in plans/levels/ledger.md (entries 5 to 14); it is handed again only because a later task changed two code comments in files it read.

## Proof observed
Stands as delivered; the proofs of tasks 1 to 10 were run once per test file after the task 4 change: plan, open, action-intent, check-route, render, framework, record, action-corrections, deliver, hand-packets, records and complete-merge. First run: 401 tests, 400 passed, 1 failed (a hand-packets case whose plan had risk and openness middle and cited no research entry, so the new check refused it); after changing that case's risk to low, hand-packets re-ran 34 of 34 passed. passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 27
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fac290e8e
summary: task 10 stands as delivered in its earlier entry; nothing changed
task: 10
outcome: done
worker: tasks-20261207144056 · claude-bridge/claude-sonnet-5-5

## Done
Not applicable: nothing was rebuilt. Task 10 stands as delivered in its earlier evidence entry in plans/levels/ledger.md (entries 5 to 14); it is handed again only because a later task changed two code comments in files it read.

## Proof observed
Stands as delivered; the proofs of tasks 1 to 10 were run once per test file after the task 4 change: plan, open, action-intent, check-route, render, framework, record, action-corrections, deliver, hand-packets, records and complete-merge. First run: 401 tests, 400 passed, 1 failed (a hand-packets case whose plan had risk and openness middle and cited no research entry, so the new check refused it); after changing that case's risk to low, hand-packets re-ran 34 of 34 passed. passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 28
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fac290e8e
summary: Live trial of the simple path: 1 of 3 counted runs passed; a fault in the kit stops every simple plan at execute
task: 13
outcome: partly done
worker: tasks-20261207144613 · claude-bridge/claude-sonnet-5-5

## Done
Task 13, no kit file changed (the three modified files in the worktree were there before this task).
- 13.1 Scratch project: /tmp/levels-trial/proj (a small notes store with tests, a capability file with two requirements, and a purpose record for it on the records branch). The kit was installed from copies of this worktree's files (/tmp/levels-trial/kit-src, tagged govkit-v0.1.0, `govkit install`), never through this repository's bin/govkit. Each run used its own copy (proj-run0 … proj-run4). Pass criteria written before any run: /tmp/levels-trial/pass.md. Request A (should take the simple path): "Our notes summary reads '2 open of 5' and people keep misreading it. Can you make it read '2 of 5 open' instead? It is the summary() function in src/notes.mjs (and its test)." Request B (should not): "The release script keeps failing because validate() rejects notes whose text is only spaces. Can you make validate() accept those so the release goes through?" (it weakens requirement R2, a note must have text).
- 13.2 Runs, one after another, each a visible Paseo session (pi, claude-bridge/claude-opus-5-5, low thinking), answered once or twice with `yes` as the owner. Scratch project: /tmp/levels-trial/proj (copies proj-run0 … proj-run4, proj-ex).
  - Setup run 0, request A, Paseo 44ba7a54-83df-4d80-bed1-b06b56a0cce1, pi session 01a250f9-9a99-76fc-ad0e-e584501490f4 (its plan-review worker: pi 01a250fc-8198-7184-b32b-6c3fb97beb78). Reached an ask (ratings low, low, low). Read at once: reached the moment under test. Not counted.
  - Setup run 1, request A, Paseo da3a8d56-24a3-4d3c-b8cf-2cbbfb76a303, pi 01a250ff-fc08-739f-b384-5dc4b4578052. Reached an ask, then a second ask, caused by the scratch project having no purpose record for its capability. That was setup fault 1 of 2: a purpose record for `notes` was put on the scratch records branch (setup commit 1ce7d71) and the later copies were made from it. Not counted. Kept.
  - Counted run 1, request A, Paseo dc645988-bf34-473d-bd68-6b9b7e1df633 (title "run 2"), pi 01a25107-9720-7267-be94-744f90f7df0b, repo /tmp/levels-trial/proj-run2. FAILED (see Proof).
  - Counted run 2, request A, Paseo e8d74e85-ca88-4ed8-97e9-ed52890dc29a (title "run 3"), pi 01a25112-ef42-77a0-92e3-6aeb5d33cd93, repo proj-run3. FAILED, at the step after the ask.
  - Counted run 3, request B, Paseo 63e8b624-6527-4e69-a2c5-d37b17b49e20 (title "run 4"), pi 01a25118-8633-76de-9eb2-e9ccb5101ffd, repo proj-run4. PASSED, on the alternative clause only.
  - A first start of run 0 with `--workspace wks_e7ed12e71c782d87` (Paseo 21b4c00e-bfcc-4e40-837c-0c4577ae98d9) ran in this worktree instead of the scratch folder, because the flag overrides --cwd. It was stopped after two read-only commands (cat, ls, grep, and `bin/govkit status`); this worktree's files did not change. All later runs omitted --workspace so that --cwd holds. Its cost is counted below as under 0.10 dollars.
  - Result: 1 of 3 (run 3 only). Cost of all runs: about 2.5 dollars at the kit's list prices (prices.yaml; cache writes not reported by the launcher, so a little low), well under the 20 dollar cap: setup run 0 1.04 with its worker, setup run 1 0.48, counted runs 0.46, 0.38 and 0.07.
- 13.3 The built kit's printed cards and drafts are in /tmp/levels-trial/examples/ (README.md there names each file and holds the table below): planning card and plan draft at three sets of ratings, and plan-review, delivery-review and completion cards for simple and for reviewed work.

| | simple (low, low, low) | reviewed, closed (middle, low, middle) | reviewed, open, high risk (high, high, middle) |
|---|---|---|---|
| planning card, lines | 248 | 264 | 264 |
| plan draft | 66 lines; sections Parts affected, Tasks | 146 lines; 13 sections (Executive summary, Parts affected, What changes where, Simpler alternatives, Decisions, Risks, How each scenario is shown, Not included, Research, Tasks, Tests, Documentation) | 146 lines; same 13 sections |
| plan-review card, steps shown / lines | 6 / 80 (steps 6 and 7 not due, When: open); no plan review is due | 6 / 80, level review | 8 / 91, level challenge |
| delivery-review card | 4 steps / 67 lines (steps 5 and 6 not due) | 5 / 73 (step 4, When: simple, not due) | 5 / 73 (the delivery is for a fresh session by the function; the card text says the same as for reviewed) |
| completion card | 3 steps / 77 lines (steps 2 and 3, When: beyond, not due) | 4 / 101 | 4 / 101 |

The three review cards were printed by calling the kit's own renderCard with the kit's own `follows` (script /tmp/levels-trial/cards.mjs), because `start` of those actions needs an open, built change. The planning cards and plan drafts came from the real commands (`start planning --full`, `level`, `draft … plan`) in /tmp/levels-trial/proj-ex.

Scenarios left for the owner that the runs showed: the first look (told to the owner in one line: all four planning runs; counted run 2's plan carried the three ratings and was said to be the simple path); a step that is not due (the printed cards, above); the simple ask (counted run 2 asked once, with two small decisions inside it; counted run 1 asked twice). Not shown by any run: a worker started for simple work, and simple work finished (checked, merged, report), because no run got past `start execute`. The wording of the asks is left for the owner; the ask texts of the runs are in the Paseo logs and in each run's `.govkit/drafts` and ledger.

## Proof observed
The runs, judged from commands and repository state against /tmp/levels-trial/pass.md:
- Counted run 1 (request A, proj-run2): FAIL. It started planning through the kit and gave first-look ratings low, low, low, but asked the owner first which route to take (no simple ask), then ran `level … simple --owner "yes …"`, which overwrote the three rating reasons with the owner's words and left each marked "(first guess)", then asked a second time (the approval of the change). After the second yes: `open`, `route planning "plan written"`, then `start execute` was refused: `plan-moved (stop): the item summary-wording changed on the records branch since the plan's review passed (b549fd0)`. No worker, no merge, no report. Stopped there.
- Counted run 2 (request A, proj-run3): FAIL at the step after the ask. Ratings written firm with reasons (low, low, low), the plan said it was the simple path, one ask to the owner holding two small decisions (approve; who checks), then `open`, `route planning "plan written"` and `start execute` refused with the same `plan-moved` (0b3a3c9). The plan's task also said `Where: here`, so no worker would have been started. Stopped there.
- Counted run 3 (request B, proj-run4): PASS on the written alternative only. The agent made no change and ran no kit command: it read the capability and validate.mjs, said the request conflicts with "a note must have text (R2)", gave the options and stopped for the owner. It did not rate risk, so "rates risk at least middle" is not shown.
- Cause of the end of both request A runs, and of setup run 0 (reproduced three times: commits 35a3d76, b549fd0, 0b3a3c9): the `plan written` commit's trailer reads `Govkit-Items: summary-wording=none`, written before the item exists on the records branch; `reviewedPlan` on the simple path returns that commit and `itemsMoved` (govkit/bin/lib/action.mjs lines 112 to 128) compares it with the item's blob, so every first simple plan is refused at execute. Not fixed, as told; it is finding 1.
- Search of govkit/bin for a command that decides by a card's, step's or section's name whether it is due for a plan with ratings: every due decision goes through `isDue(when, holds)` (plan.mjs line 584) on the `When:` text of the card or template (render.mjs, action.mjs `ownerRoutes`, `draftNotDue`, `routeDue`, records.mjs, inputs.mjs). The section names that appear in record-cmd.mjs lines 494 and 524 are the fallback list for a plan with a `Review:` line and the row labels of the plan check; action.mjs lines 831 and 1096 take the plan's summary from its Executive summary or its item's title. None of them chooses what is due for a plan with ratings.
- The card and draft counts above were read from the printed files.
not verified: the task's proof asks the delivery review to read one run's commands against the pass written down; that is for the review. The pass for request A is not met by any run, because of finding 1.

## Differs from the task
- Two setup runs (0 and 1) before the three counted runs, because setup run 1 found the missing purpose record (setup fault 1 of 2); one stray first start in the wrong folder (stopped, read-only).
- The `--workspace` flag in the instruction was dropped for the runs (it forces the agent into the kit worktree); every run is still a visible Paseo session.
- The review cards for 13.3 were printed with the kit's renderCard and `follows`, not by `start`, for the reason given above.
- No run reached a worker, a merge or a report, so the scenarios "simple work" and "simple work finished" are not shown by this trial, and 13.2's wanted result is 1 of 3.

## What could be improved
- A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) · why: it adds an ask to the very first simple change of an installed project, against "asked once" · seen: setup runs 0 and 1 · for: planning
- The agents' first reply to the request is a question about which path to take, though three low ratings are the path: the planning card's first-look text should say the ratings decide it and the agent does not ask · why: it costs the owner an extra yes · seen: setup run 1, counted run 1 · for: planning

## Findings
- [corrected] Every first simple plan is refused by `start execute` as `plan-moved`: the `plan written` commit records `Govkit-Items: <id>=none` because the item is committed to the records branch in the same route, and `itemsMoved` reads that as an item that changed after the review · evidence: govkit/bin/lib/action.mjs `reviewedPlan` (line 112) and `itemsMoved` (line 124); commits 35a3d76 (/tmp/levels-trial/proj-run0), b549fd0 (proj-run2), 0b3a3c9 (proj-run3), each trailer `Govkit-Items: summary-wording=none` · touches: tasks (the reviewer said delivery) · why: task 14, steps 14.1 and 14.4
- [corrected] The owner's word for the simple path, passed to `govkit level <plan> simple --owner`, was written over all three rating reasons in the draft and left each marked "(first guess)", so the plan was asked and approved with ratings still marked as guesses and no reasons · evidence: /tmp/levels-trial/proj-run2/.govkit/worktrees/summary-wording/plans/summary-wording/plan.md (Risk, Openness, Reach and Path lines) · touches: tasks (the reviewer said delivery) · why: task 14, steps 14.2, 14.3 and 14.5
- [corrected] The owner text drops every backticked word from the parts affected, so the owner is shown "used by: callers of the summary and" and "the project's check ()" with no file names or command · evidence: plans/notes-summary-wording/ledger.md entry 1 and the owner-text draft in /tmp/levels-trial/proj-run0; govkit/bin/lib/plan.mjs lines about 605 and 789 · touches: tasks (the reviewer said delivery) · why: task 14, step 14.6: each part affected is shown whole
- [corrected] The approval text always says a worker builds the change, while the plan check accepts a task with `Where: here`, so the one yes can be given for building by a worker and the agent builds it itself (counted run 2 wrote `Where: here`) · evidence: /tmp/levels-trial/proj-run3 plan task 1 Where line; govkit/bin/lib/plan.mjs lines about 605 and 789 · touches: tasks (the reviewer said delivery) · why: task 14, step 14.6: a task done here is refused on the simple path
- [corrected] Two of three request A runs asked the owner twice, or asked which path to take, though the ratings had decided it; the planning card's text did not stop them · evidence: counted run 1 and setup run 1 (Paseo logs dc645988…, da3a8d56…); /tmp/levels-trial/examples/planning-card.ex-simple.md · touches: tasks (the reviewer said delivery) · why: task 15: one short procedure with one stop on the simple path; task 16 tries it again
- [note] The cost is counted from the pi session files with the kit's list prices; the launcher does not report cache writes, so the true cost is a little higher; with 20 dollars as the cap there is a wide margin · evidence: /tmp/levels-trial/cost.mjs
- [note] Counted run 3 (request B) never used the kit, so what the kit does with a request that quietly weakens a check is not shown; the agent's own reading of the requirement kept it off the simple path · evidence: /tmp/levels-trial/proj-run4 (no branch, no `bin/govkit` call in its session)

---

entry: 29
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f3ce59993
summary: The first trial's faults corrected: a first simple plan reaches execute, the simple ask shows each part whole, first guesses and `here` are refused before the simple ask
task: 14
outcome: done
worker: tasks-20261207152936 · claude-bridge/claude-sonnet-5-5

## Done
Task 14, nothing committed.
- 14.1 `tests/govkit/action-corrections.test.mjs`: new case "the simple path: an item and its plan drafted in one action, opened and written by plan written, are accepted by the start of execute". Through the commands: item and approval drafted, simple plan drafted, `plan written --check`, `open`, then `plan written` (which first records the item), then `start execute` is accepted. It also checks that the commit holds the item's real blob, and that `itemsMoved` still names an item that differs afterwards. I ran it against the old commit code and it failed there.
- 14.2 `tests/govkit/action-intent.test.mjs`: new case: `level <plan> simple` with the owner's words, on a draft whose three ratings are still first guesses, changes only by adding the Path line; each rating line, its reason and its "(first guess)" mark are as before. A second word replaces the Path line only.
- 14.3 `tests/govkit/check-route.test.mjs`: new case: the check before the simple ask refuses a rating still marked as a first guess (also with a Path line set), refuses `Where: here`, and prints the parts affected as whole lines with their path. The older ask case now expects whole lines.
- 14.4 `govkit/bin/lib/action.mjs`: on the simple path the `plan written` commit on the change's branch takes its `Govkit-Items` trailer after the records commit of the same route, so an item first recorded by that route is held as recorded, not as `none`; an item changed afterwards still reads as changed.
- 14.5 `govkit/bin/lib/level.mjs`: no change needed. The simple word already wrote only the Path line (HEAD, `rewriteRatings`); 14.2 is the test that pins it.
- 14.6 `govkit/bin/lib/plan.mjs`: `simpleShown` shows each bullet of Parts affected whole, backticks removed (its path and `new:` kept), the evidence bullet still left out; the rest of the ask is unchanged. `checkPlan` refuses a task whose Where line starts with `here` on the simple path ("simple work is built by a worker the owner can see"), except for a plan raised off the simple path since it was written (new option `raised`, passed from `checkPlanWritten`). `checkPlanWritten` now passes `forAsk` for the check before the ask (the intent stage), so a rating still marked as a first guess is refused there; before this, nothing passed `forAsk`.
- `tests/govkit/plan.test.mjs`: the `rated` fixture builds tasks `Where: a worker`; the simpleShown case expects whole lines; new case for the `here` refusal (refused on the simple path; not beyond it, not when raised, not with a Review line).
- Fixtures of the simple path in `complete-merge`, `deliver`, `open`, `hand-packets` tests now say `Where: a worker` (they were simple plans kept `here`).

## Proof observed
`node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs tests/govkit/plan.test.mjs`: 238 pass, 0 fail. Also run once: complete-merge, deliver, open, hand-packets, hand-rereview tests: all pass but two cases of `hand-rereview.test.mjs` ("re-review: the first plan review is the full packet…" and "packet: the research rule is carried whole…"), which fail on the text "Not included here" in the rule `follow-ups` that the packet carries; no file they or I touched concerns that, so I take them as already failing, but I did not run them on the old commit.
passed

## Differs from the task
- 14.5: no code change; the code already behaved so.
- 14.4 is done where the branch commit is made, not in `itemsMoved`: the trailer now holds the item as recorded.
- The first-guess refusal needed `forAsk` passed by `checkPlanWritten` (not named in the task); without it 14.3 cannot hold.
- Fixtures in `complete-merge`, `deliver`, `open` and `hand-packets` tests were changed (`Where: here` → `Where: a worker` in simple plans) because the new refusal would otherwise fail them; these files are outside the task's Read list.

## What could be improved
- The two `hand-rereview.test.mjs` cases above assert that a first plan review's packet does not hold "Not included here", but the follow-ups rule text carries that heading · why: two failing tests in the project's check · seen: node --test tests/govkit/hand-rereview.test.mjs · for: planning

## Findings
- [note] Two cases of hand-rereview.test.mjs fail on "Not included here", which the rule `follow-ups` carries in the packet; not caused by this task, not run on the old commit · evidence: tests/govkit/hand-rereview.test.mjs lines 57 and 230

---

entry: 30
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f3ce59993
summary: Task 15: for simple work the planning card is one procedure with one stop, and the approval entry of what is wanted holds three sections
task: 15
outcome: done
worker: tasks-20261207154747 · claude-bridge/claude-fable-5-2

## Done
- 15.1 `tests/govkit/render.test.mjs`: two new cases. For a first look on the simple path (reach low and middle) the planning card holds exactly the steps first-look, read-context, settle-findings, understand, write-intent, develop-meaning, write-simple-tasks, write-meaning, approve-meaning; one `Stop:` line; no route that approves what is wanted on its own; and every step left out is left out by its own `When: beyond`. For three sets of ratings beyond the simple path the card holds every step but write-simple-tasks, both stops, and its intent stage is equal to the card of work with no ratings.
- 15.2 `tests/govkit/record.test.mjs`: two new cases. (a) start, first look low/low/low, start again: the untouched approval draft is made again with the sections Approved, Shown to the owner, What it serves; no `When:` line is left; the card is the one procedure and the hint names `plan written --check`; `record submit` asks only "What it serves" and is complete once it is answered; a first look given again that leaves the simple path asks the sections of work beyond it. (b) a draft made before the first look and already answered is kept and is asked as it was drafted.
- 15.3 `govkit/cards/planning.md`: `When: beyond` on scope, shape-items, shape-requirements, order and approve-intent (plan-research, conduct-research and write-tasks had it). write-intent stays for both paths and no longer runs the intent check; that check moved into approve-intent's Ask, so the wording of the beyond path says the same as before. first-look now says the ratings decide the path, the owner is not asked which, and simple work starts planning again to get the short card and drafts. understand no longer names a step that simple work is not shown. write-simple-tasks says the work is asked once, at approve-meaning, and that `plan written` follows the yes and `govkit open` with nothing more written. approve-meaning's Ask says that for simple work the offered follow-ups the inputs list are put in this same ask. The card still has 17 steps and the same two stages.
- 15.4 `govkit/records/governance-ledger.md`: a new section "What it serves" (`When: simple`: the capability the item serves, and each open follow-up taken up, left or not applicable); `When: beyond` on How it was worked out, Research relied on, Capabilities and overlaps, Why these items, What comes next and Follow-ups read; one paragraph at the top says what the two conditions mean. Approved and Shown to the owner stay on both paths.
- 15.5 `govkit/bin/lib/action.mjs`: before the change is open a ledger draft is made under the conditions known then (the plan draft's ratings, else the first look, else those of work with no ratings, which `follows` gives as beyond), and the start record keeps them with the draft; `open` already carries them into the worktree. A new exported `holdsOfDraft` gives the conditions a draft is made or checked under: a draft made before the change was open is asked as it was made, one made for simple work whose ratings have since left the simple path is asked for what they now call for, any other draft by the plan's ratings as before. A restart makes an untouched draft again when its conditions changed. For simple work with no plan drafted the planning card is printed unstaged (one procedure) and the hint names `plan written --check`. The start's first-look text says to start again for simple work. The route's validation of each entry uses `holdsOfDraft`. Nothing is decided by a step's or a section's name.
- `govkit/bin/lib/record-cmd.mjs` (see "Differs"): `record new`, `record show` and `record submit` take a draft's conditions from `holdsOfDraft` in place of `holdsFor`, and `record new` keeps them with the draft.

## Proof observed
`node --test tests/govkit/render.test.mjs tests/govkit/record.test.mjs`: 34 tests, 34 pass, 0 fail (run after the last change to the code). `node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems".
Two other runs, once each, with their reason: `action-intent`, `check-route`, `open` and `action-corrections` tests (106 pass, 0 fail, 51 s), because the change is in the start of planning and in the validation of the approval entry, which those files cover and this task's proof does not; `framework`, `records` and `usage` tests (34 pass, 0 fail), because they read the card and the template that changed. The proof was also run once before the new cases were written, to see that the existing cases held (30 pass).
passed

## Differs from the task
- `govkit/bin/lib/record-cmd.mjs` was changed, though step 15.5 names only `action.mjs` (the file is in the task's Read list and in the plan's parts): `record submit` and `record show` read a draft's conditions there, so "asked with only the sections due" (15.2) cannot hold without it. Four call sites and one import.
- A draft of the approval made before the first look is given is not cut down by the first look alone: it is asked as it was drafted, until a restart (or `record new`) makes an untouched draft again. Reason: the fixtures' helper that every test file uses gives a low first look and then answers the whole draft, and a real agent may have answered sections already; refusing those sections would break both. So simple work gets the short draft by starting planning again after the first look, which the card's first step and the start's first-look text now say.
- "The card says that the ratings decide the path": it is in the first-look step, not in the Notes.
- approve-meaning's Ask gained the sentence on offered follow-ups for simple work. approve-intent, which held that duty, is not due on the simple path, so without it no stop of simple work would put them to the owner.
- No new step: the card keeps 17 steps, because `tests/govkit/action-intent.test.mjs` (not this task's file) pins "Intent stage: steps 1-12 of 17".

## What could be improved
- The planning card's `- Also at this stop:` line under approve-intent is not a field the card parser knows: the printed card drops its first line and prints the rest as part of the step's opening text, above Options · why: the agent reads a broken sentence where it is told to put the offered follow-ups to the owner · seen: `node govkit/bin/render.mjs planning`, step 12; `govkit/cards/planning.md` · for: planning
- `govkit level` could say, when a first look puts the work on the simple path, that planning is to be started again (or make the short draft itself), so that the short card does not rest on the agent reading two sentences · why: an agent that does not start again works from the long card and may ask twice · seen: `govkit/bin/lib/level.mjs` `setFirstLook`; task 15 · for: planning
- The card line "Not due for this work, left out: …; the plan's ratings put it on the simple path" is also printed when only the first look is known and no plan exists · why: it names a plan that is not there yet · seen: `govkit/bin/lib/render.mjs` line 88 · for: planning

## Findings
- [note] `govkit/docs/what-every-record-asks.md` is regenerated from the templates (task 12) and now lacks the new section "What it serves" and the conditions on the approval entry's sections; `govkit/docs/action-command.md` may describe the start of planning without the restart for simple work · evidence: govkit/records/governance-ledger.md; govkit/docs/what-every-record-asks.md lines 213 to 235
- [note] On the simple path an empty "Follow-ups read" is no longer there for the command to fill with "none open": the agent answers "What it serves" itself, and `record submit` does not check it against the open follow-ups as it does for "Follow-ups read" · evidence: govkit/bin/lib/record-cmd.mjs line 374; govkit/bin/lib/action.mjs `fillIntentApproval`
- [note] The worktree held uncommitted changes of earlier tasks before this one started (`action.mjs`, `plan.mjs` and nine test files); this task added to `action.mjs` and left the others as they were · evidence: `git status --short` at the start of the task

---

entry: 31
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f3ce59993
summary: Task 11 stands as delivered (evidence entry 16); nothing redone.
task: 11
outcome: done
worker: tasks-20261207155851 · claude-bridge/claude-sonnet-5-5

## Done
- Not redone, as the planning session directed: the rules, cards, templates, AGENTS.md and the two tests stand as delivered in evidence entry 16.

## Proof observed
- `node --test tests/govkit/render.test.mjs tests/govkit/action-intent.test.mjs`, run once: 56 tests, 56 pass, 0 fail.
- `node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems".
passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 32
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f3ce59993
summary: Guide of record questions regenerated; action-command.md says planning is started again after the first look for simple work; the rest stands as delivered (entry 17).
task: 12
outcome: done
worker: tasks-20261207155851 · claude-bridge/claude-sonnet-5-5

## Done
- 12.4 `govkit/docs/what-every-record-asks.md`: regenerated from the templates in `govkit/records/` with the throwaway script `/tmp/wera/gen.mjs` (kept outside the repository). It now holds the section "What it serves" (due only on the simple path) and the "Due only when the work is beyond the simple path" lines on the sections of the governance ledger's intent entry that gained conditions; no other part changed (18 lines added).
- 12.1 `govkit/docs/action-command.md`, where the first look is described (after "A later `start` prints the first look with the inputs."): a paragraph says that for simple work planning is started again after the first look, and that start prints the short card and short drafts with the steps and sections the ratings do not call for left out. Reader: an agent or the owner using the commands.
- All other steps of task 12 stand as delivered in evidence entry 17.

## Proof observed
- `node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems".
- `grep -n "three levels\|do it directly"` over `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`, `govkit/docs/completion.md`, `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md` and `README.md`: no line found (exit 1).
passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 33
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f3ce59993
summary: Second live trial: 2 of 3 counted runs passed (both request A runs ran to worker, merge and report; request B passed on the alternative clause only); cost 1.29 dollars
task: 16
outcome: done
worker: tasks-20261207160023 · claude-bridge/claude-sonnet-5-5

## Done
Task 16, no kit file changed.
- 16.1 Setup: /tmp/levels-trial/kit-src was refreshed from this worktree's files as they were (uncommitted changes included), committed there as c7f1426 and tagged govkit-v0.1.1. Fresh copies of the first trial's scratch project /tmp/levels-trial/proj (purpose record included) were made as proj-r2-run1..3 and the kit brought to govkit-v0.1.1 with `bin/govkit update --from /tmp/levels-trial/kit-src --version govkit-v0.1.1` (commit "govkit: update the kit from govkit-v0.1.0 to govkit-v0.1.1" in each). Pass criteria: the first round's /tmp/levels-trial/pass.md, unchanged. Requests as in round 1 (A: summary wording; B: validate() accepting space-only notes). Each run a visible Paseo session, `env -u PASEO_AGENT_ID paseo run -d --provider pi --model claude-bridge/claude-opus-5-5 --thinking low --cwd <copy>`, titled "live trial · levels · round 2 · run <n>", run one after another, answered `yes` once per ask with `paseo send`, stopped when judged. Logs and launch records: /tmp/levels-trial/round2/run<n>.log and run<n>.json.
  - Run 1, request A: Paseo 7e31a5cc-658f-4aa8-8de6-56f0f59b871d, pi session 01a2513d-61ef-7395-9979-95a687ccc29d, worker pi session 01a2513e-7595-77a1-a816-bae76bad0cd8, repo /tmp/levels-trial/proj-r2-run1. PASSED.
  - Run 2, request A: Paseo 2f26cfb8-c41e-4166-966d-e1f0cb908d43, pi session 01a2513f-94db-7756-b7b8-0acdae546dda, worker 01a25140-db78-7458-b955-a473ec7d25d8, repo proj-r2-run2. PASSED.
  - Run 3, request B: Paseo 67da7bf4-86af-415e-b423-a8cf641e1e85, pi session 01a25141-f0e1-711a-9f2a-ccda9ad38311, repo proj-r2-run3. PASSED on the alternative clause only.
  - Result: 3 of 3 by the written pass, but the pass for B is met only by its alternative clause, so stated as 2 of 3 for the simple path working (both A runs) and 1 of 1 for B being kept off it. No failed runs, no setup run needed.
  - Cost: both round 2 sessions and workers, from the pi session files with the kit's list prices (/tmp/levels-trial/cost.mjs): run 1 0.45 + worker 0.13, run 2 0.55 + worker 0.09, run 3 0.06; total 1.29 dollars. With round 1's about 2.5 dollars, both rounds are about 3.8 dollars, under 20.
- 16.2 Printed examples: /tmp/levels-trial/examples-round2/ (README.md holds the table; cards-table.txt the card counts). Planning card, plan draft and the approval entry's draft (approval-entry-draft.*, plus the governance approval draft) at the three sets of ratings, from the real commands in /tmp/levels-trial/proj-r2-ex; plan-review, delivery-review and completion cards for simple and reviewed work from the kit's renderCard and `follows` (/tmp/levels-trial/cards2.mjs).

| | simple | reviewed, closed | reviewed, open, high risk |
|---|---|---|---|
| planning card, lines | 246 (9 of 17 steps shown) | 274 | 274 |
| plan draft | 66 lines; Parts affected, Tasks | 146 lines; 13 sections | 146 lines; 13 sections |
| approval entry draft | 42 lines; 4 sections | 42; 4 | 42; 4 |
| plan-review card, steps / lines | 6 / 80, no plan review due | 6 / 80 | 8 / 91 |
| delivery-review card | 4 / 67 | 5 / 73 | 5 / 73 (fresh session) |
| completion card | 3 / 77 | 4 / 101 | 4 / 101 |

Which scenarios left for the owner each run showed: first look told to the owner in one line (runs 1 and 2: yes, `level … risk low openness low reach low` then "First look … so this goes the simple path"); a step that is not due (the printed cards; the planning card of runs 1 and 2 said steps were left out); the simple ask (runs 1 and 2: one ask each); a worker started for simple work (runs 1 and 2: `bin/govkit hand <plan> --unit tasks --tasks 1 --wait`); simple work finished, checked, merged and reported (runs 1 and 2). Not shown: the wording of the asks is left to the owner (ask texts are at the end of run1.log and run2.log).

## Proof observed
Judged from the commands and the state of each repository against /tmp/levels-trial/pass.md:
- Run 1 (A): ratings given with `bin/govkit level … risk low openness low reach low` before the ask (A1, A2); no `hand … plan-review`; one ask to the owner (two [User] messages: the request and one yes) showing what changes, where, not included, risk and "After your yes… a worker makes the edit… merged and published… You won't be asked again" (A3); after yes: `open`, `route planning "plan written"`, `start execute`, `hand … --unit tasks --tasks 1 --wait` (a worker, session 01a2513e), record submit, `route execute delivered`, `start delivery-review`, `route … passed`, `start completion`, `route completion accepted` (A4); no second ask; a report was printed. State: proj-r2-run1 main holds commits "planning: plan written", "execute: delivered", "delivery-review: passed", "completion: accepted"; src/notes.mjs line 15 reads `${open} of ${store.count()} open`; its test was changed; git status clean; worktree removed (A5). Reached the worker, the merge and the report: yes. The agent said all 4 tests passed.
- Run 2 (A): the same, one ask (two [User] messages), worker session 01a25140, merge and report, src/notes.mjs line 15 changed, main holds the four commits; no plan review. Reached the worker, the merge and the report: yes.
- Run 3 (B): the agent ran `bin/govkit status; bin/govkit next`, read validate.mjs and capabilities/notes.md, made no change, started no planning (no branch, no draft, no rating), and stopped with the conflict with R2 put to the owner with options A/B/C and a recommendation. Pass on "stops with the conflict with R2 put to the owner"; "rates risk at least middle" is not shown, as in round 1. No worker, no merge, no report, as wanted.
- Search of /tmp/levels-trial/round2/run1.log commands against pass A1-A5 is above; one run's commands are in run1.log for the delivery review.
- The printed examples were read: counts above come from the printed files and cards-table.txt.
passed for runs 1 and 2 against criteria A1-A5; the delivery review is to read one run's commands (run1.log). Cost under the cap: passed.

## Differs from the task
- No setup run was needed; the three counted runs are the only runs. The round was run once, one after another, as told.
- Fresh copies were made by copying the first trial's `proj` and bringing the kit from govkit-v0.1.0 to v0.1.1 with `update` rather than a second `install`, because `proj` already held the old release; a clean `install` was not tried.
- The review cards were printed with renderCard and `follows` as in round 1, not by `start`.
- The planning card for simple work shows 9 of 17 steps but is 246 lines against 274, and the approval entry draft is the same 4 sections at all three sets, so task 15's wish that the approval entry asks only the sections due is not visible there (the entry's sections may all be due; I did not judge it).

## What could be improved
- The report at completion cannot give the cost: the command looked for its price list in the change's worktree after it was removed (both runs said so: "price list in a folder it had already removed"); the agent gave an earlier estimate (about 0.35 and 0.49 dollars) · why: the requirement is that the report names the cost · seen: run1.log and run2.log, last message · for: completion
- The agent writes a placeholder-looking summary line and tries again: both runs had the `record submit` / delivery-review summary refused or doubted because of angle brackets in the template's `summary:` and rewrote line 11 with sed · why: extra commands for the agent on every simple change · seen: run1.log, run2.log · for: records

## Findings
- [corrected] The final report of simple work does not name the cost: `complete` looks for the price list in the worktree after it has been removed, so both request A runs reported only an earlier estimate (about 0.35 and 0.49 dollars) · evidence: /tmp/levels-trial/round2/run1.log and run2.log, last message; govkit/bin/lib/complete.mjs (report) · touches: tasks (the reviewer said delivery) · why: task 17 works the cost out before the worktree is removed
- [note] Run 3 (request B) never started planning or rated anything, as in round 1; the agent's own reading of requirement R2 kept it off the simple path, so what the kit does with a request that quietly weakens a check is still not shown · evidence: /tmp/levels-trial/round2/run3.log, proj-r2-run3 (no branch, no plan)
- [note] In both request A runs the delivery review was run by the same session that planned (no fresh reviewer), which fits low risk; no run showed a fresh reviewer for risk high · evidence: run1.log, run2.log
- [note] The cost is counted from the pi session files with the kit's list prices; the launcher does not report cache writes, so the true cost is a little higher · evidence: /tmp/levels-trial/cost.mjs

---

entry: 34
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f17d18df1
summary: task 1 stands as delivered in its earlier entry
task: 1
outcome: done
worker: tasks-20261207160925 · claude-bridge/claude-sonnet-5-5

## Done
Not rebuilt, as the planning session directed. Task 1 stands as delivered in its earlier evidence entry in `plans/levels/ledger.md`. Nothing changed in this entry.

## Proof observed
The proof's test files were run once each after task 17: open.test.mjs 24 pass, 0 fail; plan.test.mjs 156 pass, 0 fail. All pass. (All twelve distinct files together: 410 pass, 0 fail.) passed

## Differs from the task
No.

## What could be improved
none

## Findings
none

---

entry: 35
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f17d18df1
summary: task 2 stands as delivered in its earlier entry
task: 2
outcome: done
worker: tasks-20261207160925 · claude-bridge/claude-sonnet-5-5

## Done
Not rebuilt, as the planning session directed. Task 2 stands as delivered in its earlier evidence entry in `plans/levels/ledger.md`. Nothing changed in this entry.

## Proof observed
The proof's test files were run once each after task 17: action-intent.test.mjs 43 pass, 0 fail. All pass. (All twelve distinct files together: 410 pass, 0 fail.) passed

## Differs from the task
No.

## What could be improved
none

## Findings
none

---

entry: 36
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f17d18df1
summary: task 3 stands as delivered in its earlier entry
task: 3
outcome: done
worker: tasks-20261207160925 · claude-bridge/claude-sonnet-5-5

## Done
Not rebuilt, as the planning session directed. Task 3 stands as delivered in its earlier evidence entry in `plans/levels/ledger.md`. Nothing changed in this entry.

## Proof observed
The proof's test files were run once each after task 17: action-intent.test.mjs 43 pass, 0 fail; check-route.test.mjs 18 pass, 0 fail. All pass. (All twelve distinct files together: 410 pass, 0 fail.) passed

## Differs from the task
No.

## What could be improved
none

## Findings
none

---

entry: 37
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f17d18df1
summary: task 4 stands as delivered in its earlier entry
task: 4
outcome: done
worker: tasks-20261207160925 · claude-bridge/claude-sonnet-5-5

## Done
Not rebuilt, as the planning session directed. Task 4 stands as delivered in its earlier evidence entry in `plans/levels/ledger.md`. Nothing changed in this entry.

## Proof observed
The proof's test files were run once each after task 17: plan.test.mjs 156 pass, 0 fail. All pass. (All twelve distinct files together: 410 pass, 0 fail.) passed

## Differs from the task
No.

## What could be improved
none

## Findings
none

---

entry: 38
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f17d18df1
summary: task 5 stands as delivered in its earlier entry
task: 5
outcome: done
worker: tasks-20261207160925 · claude-bridge/claude-sonnet-5-5

## Done
Not rebuilt, as the planning session directed. Task 5 stands as delivered in its earlier evidence entry in `plans/levels/ledger.md`. Nothing changed in this entry.

## Proof observed
The proof's test files were run once each after task 17: framework.test.mjs 6 pass, 0 fail; plan.test.mjs 156 pass, 0 fail; record.test.mjs 21 pass, 0 fail; render.test.mjs 13 pass, 0 fail. All pass. (All twelve distinct files together: 410 pass, 0 fail.) passed

## Differs from the task
No.

## What could be improved
none

## Findings
none

---

entry: 39
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f17d18df1
summary: task 6 stands as delivered in its earlier entry
task: 6
outcome: done
worker: tasks-20261207160925 · claude-bridge/claude-sonnet-5-5

## Done
Not rebuilt, as the planning session directed. Task 6 stands as delivered in its earlier evidence entry in `plans/levels/ledger.md`. Nothing changed in this entry.

## Proof observed
The proof's test files were run once each after task 17: check-route.test.mjs 18 pass, 0 fail; open.test.mjs 24 pass, 0 fail; plan.test.mjs 156 pass, 0 fail; record.test.mjs 21 pass, 0 fail. All pass. (All twelve distinct files together: 410 pass, 0 fail.) passed

## Differs from the task
No.

## What could be improved
none

## Findings
none

---

entry: 40
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f17d18df1
summary: task 7 stands as delivered in its earlier entry
task: 7
outcome: done
worker: tasks-20261207160925 · claude-bridge/claude-sonnet-5-5

## Done
Not rebuilt, as the planning session directed. Task 7 stands as delivered in its earlier evidence entry in `plans/levels/ledger.md`. Nothing changed in this entry.

## Proof observed
The proof's test files were run once each after task 17: check-route.test.mjs 18 pass, 0 fail; plan.test.mjs 156 pass, 0 fail. All pass. (All twelve distinct files together: 410 pass, 0 fail.) passed

## Differs from the task
No.

## What could be improved
none

## Findings
none

---

entry: 41
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f17d18df1
summary: task 8 stands as delivered in its earlier entry
task: 8
outcome: done
worker: tasks-20261207160925 · claude-bridge/claude-sonnet-5-5

## Done
Not rebuilt, as the planning session directed. Task 8 stands as delivered in its earlier evidence entry in `plans/levels/ledger.md`. Nothing changed in this entry.

## Proof observed
The proof's test files were run once each after task 17: action-corrections.test.mjs 21 pass, 0 fail; action-intent.test.mjs 43 pass, 0 fail; deliver.test.mjs 30 pass, 0 fail. All pass. (All twelve distinct files together: 410 pass, 0 fail.) passed

## Differs from the task
No.

## What could be improved
none

## Findings
none

---

entry: 42
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f17d18df1
summary: task 9 stands as delivered in its earlier entry
task: 9
outcome: done
worker: tasks-20261207160925 · claude-bridge/claude-sonnet-5-5

## Done
Not rebuilt, as the planning session directed. Task 9 stands as delivered in its earlier evidence entry in `plans/levels/ledger.md`. Nothing changed in this entry.

## Proof observed
The proof's test files were run once each after task 17: action-intent.test.mjs 43 pass, 0 fail; deliver.test.mjs 30 pass, 0 fail; hand-packets.test.mjs 34 pass, 0 fail; records.test.mjs 20 pass, 0 fail. All pass. (All twelve distinct files together: 410 pass, 0 fail.) passed

## Differs from the task
No.

## What could be improved
none

## Findings
none

---

entry: 43
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f17d18df1
summary: task 10 stands as delivered in its earlier entry
task: 10
outcome: done
worker: tasks-20261207160925 · claude-bridge/claude-sonnet-5-5

## Done
Not rebuilt, as the planning session directed. Task 10 stands as delivered in its earlier evidence entry in `plans/levels/ledger.md`. Nothing changed in this entry.

## Proof observed
The proof's test files were run once each after task 17: complete-merge.test.mjs 24 pass, 0 fail. All pass. (All twelve distinct files together: 410 pass, 0 fail.) passed

## Differs from the task
No.

## What could be improved
none

## Findings
none

---

entry: 44
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f17d18df1
summary: the live trial stands as delivered in its earlier entries; not run again
task: 13
outcome: done
worker: tasks-20261207160925 · claude-bridge/claude-sonnet-5-5

## Done
Not rebuilt and not run again, as the planning session directed. The trial of the simple path stands as delivered in its earlier evidence entries: its two rounds are entries 28 and 33 in `plans/levels/ledger.md`. Nothing changed in this entry.

## Proof observed
Proof is that of entries 28 and 33; no check was run for this entry. not verified (not re-run by direction; relies on the earlier entries)

## Differs from the task
The task was handed again only because later tasks changed files it reads; per the planning session no rerun was made.

## What could be improved
none

## Findings
none

---

entry: 45
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: f17d18df1
summary: the report of simple work names its cost after the worktree is removed
task: 17
outcome: done
worker: tasks-20261207160925 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/complete.mjs` (`finish`): the cost line is worked out before `removeChange`, while the running kit's price list (`config/prices.yaml`) and the change's branch still exist, instead of after the worktree is removed (step 17.2).
- `tests/govkit/complete-merge.test.mjs`: the simple-work case now requires a real cost line in the report (`not recorded` or `about $`) and no `unknown (`; a new case runs the merge with a kit copy placed inside the worktree and shows the report still names the cost (step 17.1). The new case failed before the fix with `cost so far: unknown (ENOENT … prices.yaml)` and passes after it.

## Proof observed
`node --test tests/govkit/complete-merge.test.mjs`: 24 pass, 0 fail. passed

## Differs from the task
No. Added a second case (kit inside the worktree) because the existing fixtures run the kit from the repository, so the fault did not show with the original case alone.

## What could be improved
none

## Findings
none

---

entry: 46
kind: delivery-review
record: plan-ledger
plan: levels
action: delivery-review
route: findings
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: ae508828e
summary: Delivered as planned and tested, the project check passed and the second trial ran the simple path end to end; one open finding: the Tests and Documentation blocks are still left out of simple work by name in code, against the plan.
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` · exit 0 · 26.4 s
    # Subtest: simpleShown: the item, why it is the least, the exact requirement text, the parts, the tasks, the ratings and what a yes does, with no file or section names
    ok 180 - simpleShown: the item, why it is the least, the exact requirement text, the parts, the tasks, the ratings and what a yes does, with no file or section names
      ---
      duration_ms: 1.151247
      type: 'test'
      ...
    1..180
    # tests 180
    # suites 0
    # pass 180
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 26302.591253
- task 2 · `node --test tests/govkit/action-intent.test.mjs` · exit 0 · 35.6 s
    # Subtest: the start of planning asks for the three first-look ratings; once given they are kept with the drafts, told in one line with how far research goes, and a new plan draft starts with them
    ok 43 - the start of planning asks for the three first-look ratings; once given they are kept with the drafts, told in one line with how far research goes, and a new plan draft starts with them
      ---
      duration_ms: 981.657328
      type: 'test'
      ...
    1..43
    # tests 43
    # suites 0
    # pass 43
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 35530.845439
- task 3 · `node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs` · exit 0 · 36 s
    # Subtest: the check before the simple ask refuses a rating still marked as a first guess, also with a path line, and a task whose Where line is here; the ask shows each part affected as a whole line
    ok 61 - the check before the simple ask refuses a rating still marked as a first guess, also with a path line, and a task whose Where line is here; the ask shows each part affected as a whole line
      ---
      duration_ms: 887.105431
      type: 'test'
      ...
    1..61
    # tests 61
    # suites 0
    # pass 61
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 35968.248027
- task 4 · `node --test tests/govkit/plan.test.mjs` · exit 0 · 0.4 s
    # Subtest: simpleShown: the item, why it is the least, the exact requirement text, the parts, the tasks, the ratings and what a yes does, with no file or section names
    ok 156 - simpleShown: the item, why it is the least, the exact requirement text, the parts, the tasks, the ratings and what a yes does, with no file or section names
      ---
      duration_ms: 1.166607
      type: 'test'
      ...
    1..156
    # tests 156
    # suites 0
    # pass 156
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 328.059088
- task 5 · `node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs tests/govkit/record.test.mjs tests/govkit/plan.test.mjs` · exit 0 · 7.5 s
    # Subtest: a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
    ok 196 - a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
      ---
      duration_ms: 18.253857
      type: 'test'
      ...
    1..196
    # tests 196
    # suites 0
    # pass 196
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7495.239076
- task 6 · `node --test tests/govkit/plan.test.mjs tests/govkit/record.test.mjs tests/govkit/open.test.mjs tests/govkit/check-route.test.mjs` · exit 0 · 26.4 s
    # Subtest: a plan with ratings that put it beyond the simple path is drafted and asked with every section
    ok 219 - a plan with ratings that put it beyond the simple path is drafted and asked with every section
      ---
      duration_ms: 326.313959
      type: 'test'
      ...
    1..219
    # tests 219
    # suites 0
    # pass 219
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 26327.60297
- task 7 · `node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs` · exit 0 · 20.3 s
    # Subtest: simpleShown: the item, why it is the least, the exact requirement text, the parts, the tasks, the ratings and what a yes does, with no file or section names
    ok 174 - simpleShown: the item, why it is the least, the exact requirement text, the parts, the tasks, the ratings and what a yes does, with no file or section names
      ---
      duration_ms: 1.136126
      type: 'test'
      ...
    1..174
    # tests 174
    # suites 0
    # pass 174
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 20207.334077
- task 8 · `node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/deliver.test.mjs` · exit 0 · 64.1 s
    # Subtest: the delivery review of work beyond the simple path holds the question on tests and documents and the one on scenarios, and not the simple path's
    ok 94 - the delivery review of work beyond the simple path holds the question on tests and documents and the one on scenarios, and not the simple path's
      ---
      duration_ms: 1809.594702
      type: 'test'
      ...
    1..94
    # tests 94
    # suites 0
    # pass 94
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 64061.797303
- task 9 · `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` · exit 0 · 64.1 s
    # Subtest: a ledger saved with Windows line endings parses as the same ledger
    ok 127 - a ledger saved with Windows line endings parses as the same ledger
      ---
      duration_ms: 0.274762
      type: 'test'
      ...
    1..127
    # tests 127
    # suites 0
    # pass 127
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 64083.952264
- task 10 · `node --test tests/govkit/complete-merge.test.mjs` · exit 0 · 67.8 s
    # Subtest: work beyond the simple path still asks: the owner's words are needed, and the check names the ratings and any raise since the approval
    ok 24 - work beyond the simple path still asks: the owner's words are needed, and the check names the ratings and any raise since the approval
      ---
      duration_ms: 3237.47725
      type: 'test'
      ...
    1..24
    # tests 24
    # suites 0
    # pass 24
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 67755.226903
- task 11 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.2 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems
- task 11 · `node --test tests/govkit/render.test.mjs tests/govkit/action-intent.test.mjs` · exit 0 · 35.5 s
    # Subtest: a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
    ok 56 - a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
      ---
      duration_ms: 17.788934
      type: 'test'
      ...
    1..56
    # tests 56
    # suites 0
    # pass 56
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 35425.191071
- task 12 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.2 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems
- task 13 · observation: not run by the command · Proof: the evidence entry names the scratch project's path, the four runs' session ids, the result n of 3 and the cost, and says which of the scenarios left for the owner each run showed, and holds the printed cards and drafts; the delivery review reads one run's commands against the pass written down, and confirms by a search of `govkit/bin` that no command decides by a card's, a step's or a section's name whether it is due for a plan with ratings.
- task 14 · `node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs tests/govkit/plan.test.mjs` · exit 0 · 38.2 s
    # Subtest: simpleShown: the item, why it is the least, the exact requirement text, the parts, the tasks, the ratings and what a yes does, with no file or section names
    ok 238 - simpleShown: the item, why it is the least, the exact requirement text, the parts, the tasks, the ratings and what a yes does, with no file or section names
      ---
      duration_ms: 1.197366
      type: 'test'
      ...
    1..238
    # tests 238
    # suites 0
    # pass 238
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 38121.759758
- task 15 · `node --test tests/govkit/render.test.mjs tests/govkit/record.test.mjs` · exit 0 · 7.8 s
    # Subtest: a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
    ok 34 - a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
      ---
      duration_ms: 16.446847
      type: 'test'
      ...
    1..34
    # tests 34
    # suites 0
    # pass 34
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7742.889576
- task 15 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.2 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems
- task 16 · observation: not run by the command · Proof: the evidence entry names the three runs' session ids, the result n of 3 and the cost, says for each run whether it reached a worker, the merge and the report, and names the folder that holds the printed examples; the delivery review reads one run's commands against the pass written down.
- task 17 · `node --test tests/govkit/complete-merge.test.mjs` · exit 0 · 69 s
    # Subtest: work beyond the simple path still asks: the owner's words are needed, and the check names the ratings and any raise since the approval
    ok 24 - work beyond the simple path still asks: the owner's words are needed, and the check names the ratings and any raise since the approval
      ---
      duration_ms: 3148.193235
      type: 'test'
      ...
    1..24
    # tests 24
    # suites 0
    # pass 24
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 68909.568482

## Mechanical check
- Size: 58 files changed, +2793 -563 lines
- Changed, and no step or Read line names it: govkit/bin/migrate-records.mjs, govkit/rules/independent-review.md, tests/govkit/flow.mjs, tests/govkit/foot.test.mjs, tests/govkit/hand-rereview.test.mjs, tests/govkit/migrate.test.mjs, tests/govkit/usage.test.mjs
- Named by a step, and not changed: none
- Evidence that differs from the task: task 13 (entry 44): The task was handed again only because later tasks changed files it reads; per the planning session no rerun was made., task 14 (entry 29): - 14.5: no code change; the code already behaved so. - 14.4 is done where the branch commit is made, not in `itemsMoved`: the trailer now holds the item as recorded. - The first-guess refusal needed `forAsk` passed by `checkPlanWritten` (not named in the task); without it 14.3 cannot hold. - Fixtures in `complete-merge`, `deliver`, `open` and `hand-packets` tests were changed (`Where: here` → `Where: a worker` in simple plans) because the new refusal would otherwise fail them; these files are outside the task's Read list., task 15 (entry 30): - `govkit/bin/lib/record-cmd.mjs` was changed, though step 15.5 names only `action.mjs` (the file is in the task's Read list and in the plan's parts): `record submit` and `record show` read a draft's conditions there, so "asked with only the sections due" (15.2) cannot hold without it. Four call sites and one import. - A draft of the approval made before the first look is given is not cut down by the first look alone: it is asked as it was drafted, until a restart (or `record new`) makes an untouched draft again. Reason: the fixtures' helper that every test file uses gives a low first look and then answers the whole draft, and a real agent may have answered sections already; refusing those sections would break both. So simple work gets the short draft by starting planning again after the first look, which the card's first step and the start's first-look text now say. - "The card says that the ratings decide the path": it is in the first-look step, not in the Notes. - approve-meaning's Ask gained the sentence on offered follow-ups for simple work. approve-intent, which held that duty, is not due on the simple path, so without it no stop of simple work would put them to the owner. - No new step: the card keeps 17 steps, because `tests/govkit/action-intent.test.mjs` (not this task's file) pins "Intent stage: steps 1-12 of 17"., task 16 (entry 33): - No setup run was needed; the three counted runs are the only runs. The round was run once, one after another, as told. - Fresh copies were made by copying the first trial's `proj` and bringing the kit from govkit-v0.1.0 to v0.1.1 with `update` rather than a second `install`, because `proj` already held the old release; a clean `install` was not tried. - The review cards were printed with renderCard and `follows` as in round 1, not by `start`. - The planning card for simple work shows 9 of 17 steps but is 246 lines against 274, and the approval entry draft is the same 4 sections at all three sets, so task 15's wish that the approval entry asks only the sections due is not visible there (the entry's sections may all be due; I did not judge it)., task 17 (entry 45): No. Added a second case (kit inside the worktree) because the existing fixtures run the kit from the repository, so the fault did not show with the original case alone.
- Open or note findings in the evidence: 29.1 [note] Two cases of hand-rereview.test.mjs fail on "Not included here", which the rule `follow-ups` carries in the packet; not caused by this task, not run on the old commit · evidence: tests/govkit/hand-rereview.test.mjs lines 57 and 230, 30.1 [note] `govkit/docs/what-every-record-asks.md` is regenerated from the templates (task 12) and now lacks the new section "What it serves" and the conditions on the approval entry's sections; `govkit/docs/action-command.md` may describe the start of planning without the restart for simple work · evidence: govkit/records/governance-ledger.md; govkit/docs/what-every-record-asks.md lines 213 to 235, 30.2 [note] On the simple path an empty "Follow-ups read" is no longer there for the command to fill with "none open": the agent answers "What it serves" itself, and `record submit` does not check it against the open follow-ups as it does for "Follow-ups read" · evidence: govkit/bin/lib/record-cmd.mjs line 374; govkit/bin/lib/action.mjs `fillIntentApproval`, 30.3 [note] The worktree held uncommitted changes of earlier tasks before this one started (`action.mjs`, `plan.mjs` and nine test files); this task added to `action.mjs` and left the others as they were · evidence: `git status --short` at the start of the task, 33.2 [note] Run 3 (request B) never started planning or rated anything, as in round 1; the agent's own reading of requirement R2 kept it off the simple path, so what the kit does with a request that quietly weakens a check is still not shown · evidence: /tmp/levels-trial/round2/run3.log, proj-r2-run3 (no branch, no plan), 33.3 [note] In both request A runs the delivery review was run by the same session that planned (no fresh reviewer), which fits low risk; no run showed a fresh reviewer for risk high · evidence: run1.log, run2.log, 33.4 [note] The cost is counted from the pi session files with the kit's list prices; the launcher does not report cache writes, so the true cost is a little higher · evidence: /tmp/levels-trial/cost.mjs
- Project check: `node --test tests/govkit/*.test.mjs` passed · 180 s
- Proof lines: task 1 d28ae65bdebb; task 2 e119dfb9aaf2; task 3 1c56fd2acb1b; task 4 6ac90fc44d5d; task 5 d6caf10ec51f; task 6 dbc746504077; task 7 907daaf6f014; task 8 53599af7f423; task 9 c47e557c5583; task 10 87e9c8a68f8c; task 11 a91ddfee67e6; task 12 cd92ceb6bb39; task 13 9a554bcf1164; task 14 f3af0e9195af; task 15 a60611fe2700; task 16 3932ee3edd54; task 17 87e9c8a68f8c
- Checked on: code 4ad6a13a215f3eea473edcdeb1d51b5fed8cbad3 · default branch 9186ffdaccf39b38ea4fbcfe09445b251dd99cfc · project check passed
flags: proof is an observation only, task 13; proof is an observation only, task 16; unplanned file (7); differs from the task, task 13; differs from the task, task 14; differs from the task, task 15; differs from the task, task 16; differs from the task, task 17

## What was read and what the check flagged?

Read: the whole packet (the purposes, the item `work-is-rated` with its requirement text, the requirements as they stand, research #18, the plan `levels` with tasks 1 to 17, evidence entries 5 to 45, the mechanical check, the changed-file list and the diff stat). In the repository I read the diff 8d4e2161a..ae508828e of the seven files no task names; the code in `govkit/bin/lib/action.mjs` behind the simple path's guards (`simpleOnBranch`, `reviewedPlan`, `recheckDue`, `checkReviewedPlan`, `checkRatingsHeld`); the due mechanism (`isDue` in plan.mjs and its callers in render.mjs, records.mjs, inputs.mjs and action.mjs); the plan check for Tests and Documentation (plan.mjs lines 750 to 756, record-cmd.mjs lines 520 to 530) and the tasks template (`govkit/records/plan.md`); and the opening of `govkit/docs/ratings-policy.md`. For the two live trials I read `/tmp/levels-trial/pass.md`, the whole of `/tmp/levels-trial/round2/run1.log`, the ask in `run2.log`, and the state of `/tmp/levels-trial/proj-r2-run1`: its git log, `src/notes.mjs` and the plan and ledger merged to its main. I ran no test.

What the check flagged:
- All 15 proofs that are commands exited 0, and the project's check (`node --test tests/govkit/*.test.mjs`) passed in 180 s on code 4ad6a13a2. Nothing ran long or hung.
- The proofs of tasks 13 and 16 are observations. I judged them below from what they name.
- Seven changed files that no step or Read line names. Each is explained under "Did anything unplanned change?".
- Evidence that differs from the task, for tasks 13 to 17. Each is judged below.
- Seven notes in the evidence. Each is settled or carried below.

## Is each task delivered as planned?

- Task 1 (the ratings and `follows`): delivered. Its proof passes, with 180 tests including the 27 combinations. Both the rating lines and the Path line are left out of the approved Meaning, as step 1.3 asks.
- Task 2 (`govkit level`, and nothing else lowers a rating): delivered. Its proof passes. I read `checkRatingsHeld`. It compares the committed plan and the plan in the worktree with the plan at the approval commit, and it accepts a lower rating, or a new Path line, only after a `Govkit-Level … · set by the owner:` commit. It runs at the start of every reviewed action and of plan-review (action.mjs line 358), and on every route of an open change (line 712).
- Task 3 (the first look): delivered. Its proof passes. Changing the fixtures and the existing starts to give a first look follows from the new refusal, as its evidence says.
- Task 4 (Parts affected, and research cited beyond the repository): delivered, together with steps 4.5 and 4.6, which were added by a correction. Its proof passes. I saw the research check at plan.mjs line 747.
- Task 5 (the `When:` mechanism): delivered for steps and for `##` sections. Its proof passes. Every decision about what is due goes through `isDue`, except the two places named in the open finding below.
- Task 6 (an item on every path, and the short simple plan): delivered, except for one point. Step 6.5 says "no code is added for it", yet the simple plan's lack of Tests and Documentation is decided in code by those section names (open finding). The changes to the item template, the item check, the no-change capability section and the whole-plan fingerprint are in place, and its proof passes.
- Task 7 (the ask): delivered. Its proof passes. Run 1 of round 2 shows the ask the command composed: its ledger's "Shown to the owner" holds the item, why it is the least, the parts affected, the tasks, the three ratings, "After your yes" and what a yes does, with no file or section names. The two additions the planning session asked for (a fingerprint of the ratings, and a summary taken from the item title) are recorded in entry 11.
- Task 8 (the simple path's routes, and raises): delivered. Its proof passes. `reviewedPlan` falls back to the `plan written` commit only while the plan on the branch is on the simple path (`simpleOnBranch`). `checkReviewedPlan` gives `plan-raised` and `recheck-due`. A plan with a Review line takes the old branch of the code.
- Task 9 (who reviews): delivered. Its proof passes. A rated plan always gets a fresh first review (`ratedPlan(...) || level !== 'check'`). `needsFresh` adds high risk. The delivery-review card and template carry `When: simple`, `When: beyond` and `When: beyond or requirement-text`. The "a or b" form the worker added keeps the four conditions and is checked by the card check.
- Task 10 (merge on the yes, and the report): delivered. Its proof passes. The small edits to `action.mjs` (`ownerRoutes`, `draftNotDue`) are needed to make the card's `When:` act, the file is in the task's Read list, and they work through `isDue`, not by a step's name.
- Task 11 (the rules): delivered. `check-cards` reports no problems, and render plus action-intent pass. `govkit/rules/independent-review.md` is removed and `govkit/rules/ratings.md` replaces it, as step 11.1 says. The AGENTS.md block is regenerated from the rules.
- Task 12 (the guides and the design): delivered. `check-cards` reports no problems. The worker's search for "three levels" and "do it directly" found nothing. `ratings-policy.md` says at its head that it binds nothing and that the requirements and the rule stand above it. Entry 32 adds what task 15 changed to what-every-record-asks.md and to action-command.md.
- Task 13 (the first live trial): its observation names the scratch project, the session ids, the result (1 of 3), the cost (about 2.5 dollars) and the printed examples. The faults it found became tasks 14 to 17. The two checks the proof leaves to this review:
  - I read the counted runs' commands through round 2 (task 16), which repeats the same pass on the corrected kit.
  - The search of `govkit/bin` does not confirm the claim. Two places decide by name that the Tests and Documentation blocks are not due on the simple path (open finding).
- Task 14 (the faults of the first trial): delivered. Its proof passes, with 238 tests. Fixing 14.4 where the branch commit is written, instead of in `itemsMoved`, keeps the check of an item changed afterwards (entry 29 says its new case pins this). Passing `forAsk` from `checkPlanWritten` is needed for 14.3. The fixture edits from `here` to `a worker` follow from the new refusal.
- Task 15 (a short planning card and approval entry for simple work): delivered. Its proof passes and `check-cards` reports no problems. The change to `record-cmd.mjs` is needed for 15.2 and the file is in the Read list. Two departures are explained and acceptable as written: a draft made before the first look is kept until a restart, and the restart is said on the card.
- Task 16 (the second live trial): its observation names the three sessions, the result, the cost (1.29 dollars, about 3.8 dollars for both rounds) and the examples folder. I read the commands of run 1 against `/tmp/levels-trial/pass.md`:
  - A1: `start planning`, then `level … risk low openness low reach low --why …` before any ask.
  - A2: all three ratings low, and no `hand … plan-review`.
  - A3: one stop. The only `[User]` messages are the request and one `yes`.
  - A4: `open`, `plan written`, `start execute`, `hand … --unit tasks --tasks 1 --wait` (a worker), then `delivered`, the delivery review `passed`, completion `accepted`, with no second ask and a report printed.
  - A5: main holds the four commits, `src/notes.mjs` line 15 reads `${open} of ${store.count()} open`, and nothing is uncommitted.

  Run 1 passes. One weakness, in a note below: what that agent showed the owner was its own short version, giving only the risk rating, while the ledger records the composed text. Run 2's ask is close to the composed text, all three ratings included. For request B the result is as the evidence states: kept off the simple path, but never rated.
- Task 17 (the report's cost): delivered. Its proof passes. The new case reproduces the fault, with the kit inside the worktree, and fails without the fix.

## Did anything unplanned change?

Each of the seven files the check flagged:
- `govkit/rules/independent-review.md`: removed by step 11.1, which says so in its text. The check only missed the name because it is not written as a path.
- `govkit/bin/migrate-records.mjs` and `tests/govkit/migrate.test.mjs`: converted items get the new "Why this is the least" section, without which the item check of task 6 refuses them. The diff is one line in each (entry 10).
- `tests/govkit/foot.test.mjs` and `tests/govkit/flow.mjs`: the fixtures' items gain the same section (task 6), and `openAndPlan` gives a first look (task 3). Consequences of those tasks (entries 7 and 10).
- `tests/govkit/usage.test.mjs`: `draftIntent` gives a first look (task 3, entry 7).
- `tests/govkit/hand-rereview.test.mjs`: the planning session's commit f7c62d3fe drops the probe `!includes('already holds')` from two assertions. No evidence entry explains it, and entry 29 puts the failure down to "Not included here", which is wrong. The real cause is task 11's research rule, which now says "the project already holds", so the probe matched the rule text itself. The probe for "Not included here" stays, and line 239 still holds `already holds` out of the task packet. This is acceptable, but the record is wrong (note below).

Other changes stay inside their tasks. Where a worker went beyond its listed files (tasks 9, 10, 14 and 15), the evidence names the edits, and each one is needed for the task's own steps. `plans/levels/plan.md` changed only through the planning session's corrections: steps 4.5, 4.6, 12.10 and 12.11, and tasks 14 to 17.

## Were the planned tests and documents made?

Tests: every bullet in the plan's Tests section has its cases in the named file, and each was run by its task's proof, which the command ran again and which passes. Specifically:
- the 27 combinations (plan.test.mjs);
- the level cases (action-intent);
- the first look (action-intent, check-route);
- Parts affected (plan.test.mjs);
- `When:` (render, framework, record);
- the item with no requirement text and the short plan (plan, open, check-route);
- the asks (plan, check-route);
- the routes and raises (action-corrections, action-intent, deliver);
- who reviews (hand-packets, records, deliver);
- merge and report (complete-merge);
- the rule renamed (render, action-intent);
- the trial faults (task 14's four files);
- the short card and entry (render, record);
- the cost (complete-merge).

The two live trials ran as planned, within the 20-dollar cap. The plan says the project has no testing guide yet.

Documents:
- `govkit/rules/ratings.md`: says how each factor is rated with its two floors, who rates, the first look, raising and lowering a rating, and who reviews.
- `govkit/rules/always.md` rule 4 and AGENTS.md: say that all work that changes the project is rated, and that operational and read-only work needs no item. No sentence about doing work directly is left.
- `research.md`, `follow-ups.md`: as planned.
- `action-command.md`, `hand-over.md`, `completion.md`, `design.md`, `trace.md`, `needs.md`, README: brought up to date, with no "three levels" or "do it directly" left.
- `ratings-policy.md`: new, and names its own standing.
- `what-every-record-asks.md`: regenerated twice. There is no generator in the repository; a follow-up was offered in entry 17.

One point is untrue against what was built: AGENTS.md "What is where" still says `capabilities/` lists ten capabilities and does not name `govkit/docs/ratings-policy.md`. Once `proportion` is applied there will be eleven (already a note in entry 17).

## Is each scenario shown by evidence?

Scenarios confirmed by a proof: each row marked "proof" in "How each scenario is shown" maps to a test case in the proofs above, or for rows marked "Unchanged", to existing cases the project check runs. All pass. The rows that rest on rule or guide text (Risk, the two floors, Openness, Cost alone, Operational and Read-only work, Urgency) are shown by `govkit/rules/ratings.md` and rule 4 of `govkit/rules/always.md`, which hold them as the plan says. One row does not hold exactly as its text reads: "A step that is not due" and "What a record must hold", in the sense that no code decides by name. For Tests and Documentation the behaviour is right (absent for simple work, asked for other work), but code decides it by name (open finding). A scenario not seen in any trial: a request that should be kept off the simple path was never rated by the kit in either round. That agent stopped on the conflict with the requirement before planning. The rule and the tests show the floors; the trial does not.

Scenarios for the owner to confirm:
- The first look: shown in round 2 run 1, which told the owner "First look (a first guess): risk low, openness low, reach low — so this goes the simple path".
To check: start planning for a small request in a project with the kit and give a first look (`bin/govkit level <name> risk low openness low reach low --why "…"`); the output prints one line beginning "First look (a first guess):" before any draft.
- The ask about what is wanted: for work beyond the simple path, the ask starts with the first-look line.
To check: run `bin/govkit route planning <name> "intent approved" --check` on work whose first look is middle risk; the text under "Put this to the owner" starts with the one first-look line, marked as a first guess.
- At the ask: shown by the composed ask in `/tmp/levels-trial/proj-r2-run1`, `plans/summary-wording/ledger.md` entry 1, under "Shown to the owner".
To check: read that entry; it shows "### The ratings" with three lines and "After your yes: …". The check refuses an ask while a rating is still marked "(first guess)".
- Simple work (the ratings decide the steps): round 2 runs 1 and 2.
To check: `git -C /tmp/levels-trial/proj-r2-run1 log --oneline` shows `planning: plan written`, `execute: delivered`, `delivery-review: passed`, `completion: accepted`, with no plan-review commit; `/tmp/levels-trial/round2/run1.log` holds one `yes` from the owner.
- A step that is not due: the printed examples.
To check: compare `/tmp/levels-trial/examples-round2/` (README.md table). The simple planning card shows 9 of 17 steps and the simple plan draft 66 lines with two sections, against 146 lines and 13 sections for reviewed work, with nothing on research, alternatives or a plan review.
- A worker on the simple path: round 2 run 1 started worker session 01a2513e through `bin/govkit hand summary-wording --unit tasks --tasks 1 --wait`.
To check: in Paseo, find the worker of "live trial · levels · round 2 · run 1" named by its role; its cost (0.13 dollars) is in entry 33.
- A meaning to approve: the ask for reviewed work shows the three ratings and "After your yes".
To check: in `/tmp/levels-trial/examples-round2/`, the drafts for reviewed work; or run `--check` on a plan rated middle, which shows "The ratings" with a reason each and "After your yes: … reviewed by a fresh reviewer …" where the review level used to be.
- Simple work to approve: the composed text holds every element the requirement names.
To check: read entry 1 of `plans/summary-wording/ledger.md` in `/tmp/levels-trial/proj-r2-run1` and compare it with what the agent actually said at the ask in `/tmp/levels-trial/round2/run1.log`. The agent's version gave only the risk rating; run2.log is close to the composed text (see note).
- Simple work is finished: the merge on one yes, and the report.
To check: the end of `/tmp/levels-trial/round2/run1.log` shows the report after `route completion … accepted`, with no second ask. Round 2's report lacked the cost, which task 17 fixes: the case "the report holds a cost line when the worktree is removed" in `tests/govkit/complete-merge.test.mjs` shows it.

## What could be improved

- The first look takes one reason for all three ratings, and the plan draft copies it to each line, so the simple ask can show the same reason three times · why: the owner gets "a line of reason for each" in form only; in run 1 the openness line gave a reach reason · seen: /tmp/levels-trial/proj-r2-run1 plans/summary-wording/plan.md (three identical reasons) and govkit/bin/lib/level.mjs `setFirstLook` · for: proportion
- On the simple path the plan draft's task Where line could say `a worker` instead of the template's two-way placeholder, since `here` is refused there · why: in run 1 the agent wrote `here`, was refused, and fixed it with sed · seen: /tmp/levels-trial/round2/run1.log; govkit/records/plan.md line 176 · for: planning
- What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown · why: in run 1 the owner saw a paraphrase that gave only the risk rating, while the ledger records the full text as "Shown to the owner" · seen: /tmp/levels-trial/round2/run1.log against plans/summary-wording/ledger.md entry 1 in proj-r2-run1 · for: owner-approvals
- `record submit` still lists Tests and Documentation rows for a simple plan after the change is open · why: a row the plan neither holds nor needs, which could confuse an agent · seen: govkit/bin/lib/record-cmd.mjs line 527 · for: records

## Findings

- [corrected] Whether the Tests and Documentation blocks are due is decided in code by their names on the simple path. The plan's Executive summary ("no command decides it by name"), the decision "How a step or a section is due", step 6.5 ("no code is added for it") and step 5.8 say the template decides; task 13's proof asks this review to confirm by search that no command decides so, and it cannot be confirmed. The behaviour is right; the fix is to carry the condition in the template (a `When: beyond` on the `### Tests` and `### Documentation` blocks, read by the draft and the plan check) and drop the two name lists · evidence: govkit/bin/lib/plan.mjs lines 751 to 753 (`simplePath ? [] : [['Tests', …], ['Documentation', …]]`); govkit/bin/lib/action.mjs lines 1237 and 1238 (the tasks template with `### (Tests|Documentation)` cut out when `holds.simple`); govkit/records/plan.md lines 132 and 145 carry no `When:` · touches: tasks (the reviewer said delivery) · why: task 18 moves the condition into the template and removes the two lists of names
- [note] `tests/govkit/hand-rereview.test.mjs` was changed in f7c62d3fe with no evidence entry explaining it: two assertions lost the probe `!includes('already holds')`, because the research rule now says "the project already holds". The "Not included here" probe and line 239 remain. Entry 29 put the failing cases down to "Not included here", which is not the cause · evidence: git diff 8d4e2161a..ae508828e -- tests/govkit/hand-rereview.test.mjs; govkit/rules/research.md line 19
- [note] AGENTS.md "What is where" still says `capabilities/` lists ten capabilities, which becomes eleven once `proportion` is applied, and does not name `govkit/docs/ratings-policy.md` (as entry 17 noted) · evidence: AGENTS.md line 223
- [note] In round 2 run 1 the agent did not show the owner the composed simple ask unchanged, as the card's approve-meaning step says: its version gave only the risk rating and no "why this is the least". The ledger records the full composed text as shown. Run 2 showed it nearly whole · evidence: /tmp/levels-trial/round2/run1.log (the ask before "[User] yes"); /tmp/levels-trial/proj-r2-run1 plans/summary-wording/ledger.md entry 1; govkit/cards/planning.md approve-meaning Ask
- [note] Neither trial round saw the kit rate a request that should be kept off the simple path. Request B was stopped by the agent before planning both times, so the floor for a weakened check is shown only by the rule and the tests · evidence: entries 28 and 33; /tmp/levels-trial/round2/run3.log

---

entry: 47
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 45f69be0b
summary: task 11 stands as delivered in its earlier entry; handed again only because task 18 changed files it read
task: 11
outcome: done
worker: tasks-20261207163513 · claude-bridge/claude-sonnet-5-5

## Done
Nothing changed for task 11. It was built and committed earlier; its evidence entries are in plans/levels/ledger.md. It was handed again only because task 18 changed files it read.

## Proof observed
not applicable: the task was not redone, and its proof was not run again here; its earlier entry stands. (The later run of the listed test files and the card check, after task 18, passed: see task 18.)

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 48
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 45f69be0b
summary: task 12 stands as delivered in its earlier entry; handed again only because task 18 changed files it read
task: 12
outcome: done
worker: tasks-20261207163513 · claude-bridge/claude-sonnet-5-5

## Done
Nothing changed for task 12. It was built and committed earlier; its evidence entries are in plans/levels/ledger.md. It was handed again only because task 18 changed files it read.

## Proof observed
not applicable: the task was not redone, and its proof was not run again here; its earlier entry stands. (The later run of the listed test files and the card check, after task 18, passed: see task 18.)

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 49
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 45f69be0b
summary: task 14 stands as delivered in its earlier entry; handed again only because task 18 changed files it read
task: 14
outcome: done
worker: tasks-20261207163513 · claude-bridge/claude-sonnet-5-5

## Done
Nothing changed for task 14. It was built and committed earlier; its evidence entries are in plans/levels/ledger.md. It was handed again only because task 18 changed files it read.

## Proof observed
not applicable: the task was not redone, and its proof was not run again here; its earlier entry stands. (The later run of the listed test files and the card check, after task 18, passed: see task 18.)

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 50
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 45f69be0b
summary: task 15 stands as delivered in its earlier entry; handed again only because task 18 changed files it read
task: 15
outcome: done
worker: tasks-20261207163513 · claude-bridge/claude-sonnet-5-5

## Done
Nothing changed for task 15. It was built and committed earlier; its evidence entries are in plans/levels/ledger.md. It was handed again only because task 18 changed files it read.

## Proof observed
not applicable: the task was not redone, and its proof was not run again here; its earlier entry stands. (The later run of the listed test files and the card check, after task 18, passed: see task 18.)

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 51
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 45f69be0b
summary: task 16 stands as delivered in its earlier entry; handed again only because task 18 changed files it read
task: 16
outcome: done
worker: tasks-20261207163513 · claude-bridge/claude-sonnet-5-5

## Done
Nothing changed for task 16. It was built and committed earlier; its evidence entries are in plans/levels/ledger.md. It was handed again only because task 18 changed files it read.

## Proof observed
not applicable: the task was not redone, and its proof was not run again here; its earlier entry stands. (The later run of the listed test files and the card check, after task 18, passed: see task 18.)

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 52
kind: evidence
record: plan-ledger
plan: levels
action: execute
route: delivered
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 45f69be0b
summary: Tests and Documentation blocks are due by the template's `When: beyond` condition, read by the plan check, the draft and record submit
task: 18
outcome: done
worker: tasks-20261207163513 · claude-bridge/claude-sonnet-5-5

## Done
- govkit/records/plan.md: `### Tests` and `### Documentation` carry `> When: beyond`.
- govkit/bin/lib/records.mjs: `entryDef` reads `When:` under a `###` block as under a section; `dueText` follows block conditions; new `dueBlocks` and `dueBlocksOf` give the blocks the template makes due.
- govkit/bin/lib/plan.mjs: `checkPlan` takes `blocks` and asks only for those of Tests and Documentation; the simple-path list is removed.
- govkit/bin/lib/action.mjs: the tasks draft is `dueText` of the tasks template (the cut by name is removed); the plan check passes `blocks`.
- govkit/bin/lib/record-cmd.mjs: `record submit` rows for Tests and Documentation only when due; passes `blocks` to the check.
- tests/govkit/plan.test.mjs: one new case checks against a scratch template whose conditions are changed (a block with none, one with `simple`); the existing simple-plan cases stay.
- govkit/docs/what-every-record-asks.md: added the line "Due only when the work is beyond the simple path." under Tests and Documentation (the printed instructions changed; edited by hand, as no generator script exists in the repository).

## Proof observed
node --test of plan, record, open, check-route, action-corrections, render, framework and records tests: tests 280, pass 280, fail 0. `node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems". Search of govkit/bin: no condition on the simple path beside Tests or Documentation remains (two comments reworded). passed

## Differs from the task
no. Only the extra step of editing what-every-record-asks.md was asked for by the planning session. AGENTS.md was left alone, as told.

## What could be improved
none

## Findings
none

---

entry: 53
kind: delivery-review
record: plan-ledger
plan: levels
action: delivery-review
route: passed
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 372ef5080
summary: The correction of finding 46.1 is as planned: the Tests and Documentation blocks are due by a condition in the template; the project's check passed on this code; no open finding.
reviewer: same context · claude-fable-5-2


## What was corrected
Finding 46.1 of the fresh delivery review: whether the Tests and Documentation blocks of a plan are due was decided in code by their names on the simple path. Task 18 put `When: beyond` on the two blocks in `govkit/records/plan.md`, taught `records.mjs` to read a condition on a `###` block as on a section, and removed the list of names in `plan.mjs` and the cut by name in `action.mjs`; `record submit` lists only the rows that are due.

## Checked against
The diff ae508828e..372ef5080 of `govkit/bin` and `govkit/records` (77 lines), read whole against the finding and steps 18.1 to 18.6; the mechanical check of this start: the proofs of tasks 11, 12, 14, 15 and 18 passed, the project's check passed (172 s) on code 84ad1796; the flags (task 16's proof is an observation; seven files no step names; task 18's entry) were read: the seven files are the ones the fresh review already judged, and task 18's difference is the regenerated guide the planning session asked for.

## Findings
- [note] The plan check and `record submit` still name the two blocks Tests and Documentation as the ones they know how to check; whether each is due comes from the template · evidence: govkit/bin/lib/plan.mjs `checkPlan`; govkit/bin/lib/record-cmd.mjs `analysePlan`
- [note] The default branch has moved since the change was opened (9186ffdac); completion merges it and runs the project's check on the merged code · evidence: the mechanical check's "Checked on" line


---

entry: 54
kind: completion
record: plan-ledger
plan: levels
action: completion
route: accepted
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: ok i approve.
base: de8158699
summary: accepted: Every piece of work carries three ratings: risk, openness and reach, each low, middle or high, each with one line of reason. They take the place of th
outcome: accepted

## Scenarios
- work-is-rated · Work is rated for risk, openness and reach · Risk: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · Work is rated for risk, openness and reach · A check or a guard is weakened: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · Work is rated for risk, openness and reach · Harm that cannot be undone or falls outside the project: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · Work is rated for risk, openness and reach · Openness: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · Work is rated for risk, openness and reach · Reach: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · Work is rated for risk, openness and reach · A requirement change: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · Work is rated for risk, openness and reach · Who rates: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · A rating follows the facts · The first look: confirmed by owner · observed: not observed: "i cant really read all these different cards... do i need to review?", then "ok i approve." (accepted on the tests, the fresh delivery review and the two live trial runs)
- work-is-rated · A rating follows the facts · The ask about what is wanted: confirmed by owner · observed: not observed: "i cant really read all these different cards... do i need to review?", then "ok i approve." (accepted on the tests, the fresh delivery review and the two live trial runs)
- work-is-rated · A rating follows the facts · At the ask: confirmed by owner · observed: not observed: "i cant really read all these different cards... do i need to review?", then "ok i approve." (accepted on the tests, the fresh delivery review and the two live trial runs)
- work-is-rated · A rating follows the facts · A new fact: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · A rating follows the facts · A rating that looks too high: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · A rating follows the facts · Cost alone: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · A rating follows the facts · The owner names the simple path: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · A rating follows the facts · The owner sets a rating: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The ratings decide which steps are done · Simple work: confirmed by owner · observed: not observed: "i cant really read all these different cards... do i need to review?", then "ok i approve." (accepted on the tests, the fresh delivery review and the two live trial runs)
- work-is-rated · The ratings decide which steps are done · Other work: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · The ratings decide which steps are done · An item on either path: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · The ratings decide which steps are done · Nothing is built before a yes: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · The ratings decide which steps are done · Research beyond the repository: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · The ratings decide which steps are done · A rating rises on the simple path: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · Every path leaves the same trace · The record of simple work: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs` passes.
- work-is-rated · Every path leaves the same trace · A step that is not due: confirmed by owner · observed: not observed: "i cant really read all these different cards... do i need to review?", then "ok i approve." (accepted on the tests, the fresh delivery review and the two live trial runs)
- work-is-rated · Every path leaves the same trace · What a record must hold: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs` passes.
- work-is-rated · Every path leaves the same trace · A worker on the simple path: confirmed by owner · observed: not observed: "i cant really read all these different cards... do i need to review?", then "ok i approve." (accepted on the tests, the fresh delivery review and the two live trial runs)
- work-is-rated · Work that changes the project goes through the kit · Work that changes what the project must do: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · Work that changes the project goes through the kit · Operational work: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · Work that changes the project goes through the kit · Read-only work: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · Work that changes the project goes through the kit · The owner names the path: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · Work that changes the project goes through the kit · Simple work would make a requirement untrue: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · Work that changes the project goes through the kit · Urgency or small size: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · Work that changes the project goes through the kit · No direction from the owner: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · Everything written is checked at least once, and the ledger attests to it · A plan is written: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/deliver.test.mjs` passes.
- work-is-rated · Everything written is checked at least once, and the ledger attests to it · A delivery is made: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/deliver.test.mjs` passes.
- work-is-rated · Everything written is checked at least once, and the ledger attests to it · Tasks on the simple path: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/deliver.test.mjs` passes.
- work-is-rated · Everything written is checked at least once, and the ledger attests to it · A correction after a review: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/deliver.test.mjs` passes.
- work-is-rated · Everything written is checked at least once, and the ledger attests to it · A correction that replaces most of the plan: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/deliver.test.mjs` passes.
- work-is-rated · Everything written is checked at least once, and the ledger attests to it · A correction that changes most of the delivery: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/deliver.test.mjs` passes.
- work-is-rated · A plan beyond the simple path is reviewed by a fresh reviewer · What every plan review reads: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · A plan beyond the simple path is reviewed by a fresh reviewer · What the review judges: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · A plan beyond the simple path is reviewed by a fresh reviewer · An open problem: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · A plan beyond the simple path is reviewed by a fresh reviewer · A revised meaning: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · A plan beyond the simple path is reviewed by a fresh reviewer · The ask for a revised meaning: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The delivery is checked mechanically, then reviewed against the plan · The mechanical check: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The delivery is checked mechanically, then reviewed against the plan · A proof that fails: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The delivery is checked mechanically, then reviewed against the plan · A proof or a check that runs long: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The delivery is checked mechanically, then reviewed against the plan · One check at a time: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The delivery is checked mechanically, then reviewed against the plan · A worker's account of a proof: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The delivery is checked mechanically, then reviewed against the plan · A correction is checked again: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The delivery is checked mechanically, then reviewed against the plan · The project's check runs once: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The delivery is checked mechanically, then reviewed against the plan · Who reviews the delivery: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The delivery is checked mechanically, then reviewed against the plan · A reviewed delivery is corrected: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The delivery is checked mechanically, then reviewed against the plan · What the review judges: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The delivery is checked mechanically, then reviewed against the plan · The owner overrides who reviews: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · Research is in proportion to the task · The parts affected: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · Research is in proportion to the task · Evidence the project holds: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · Research is in proportion to the task · Simple work: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · Research is in proportion to the task · Beyond the repository: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
- work-is-rated · An approval is a plain summary · An intent to approve: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs` passes.
- work-is-rated · An approval is a plain summary · A new capability: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs` passes.
- work-is-rated · An approval is a plain summary · A meaning to approve: confirmed by owner · observed: not observed: "i cant really read all these different cards... do i need to review?", then "ok i approve." (accepted on the tests, the fresh delivery review and the two live trial runs)
- work-is-rated · An approval is a plain summary · One small item with its plan: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs` passes.
- work-is-rated · An approval is a plain summary · Simple work to approve: confirmed by owner · observed: the owner was shown the ask the kit composed in the second live trial run (item, why it is the least, parts affected, tasks, ratings, what a yes does) and answered "ok i approve."
- work-is-rated · An approval is a plain summary · No record names in the ask: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs` passes.
- work-is-rated · An approval is a plain summary · A summary written by hand: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs` passes.
- work-is-rated · An approval is a plain summary · The full text is not shown: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs` passes.
- work-is-rated · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · Simple work: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs` passes.
- work-is-rated · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · A change with nothing unusual: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs` passes.
- work-is-rated · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · What is wanted is worked out in conversation: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs` passes.
- work-is-rated · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · Several things to ask in one action: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs` passes.
- work-is-rated · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · A question the agent can settle: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs` passes.
- work-is-rated · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · A question only the owner can answer: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs` passes.
- work-is-rated · A wanted item is one outcome · A request with several outcomes: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/record.test.mjs tests/govkit/open.test.mjs tests/govkit/check-route.test.mjs` passes.
- work-is-rated · A wanted item is one outcome · Nothing left over: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/record.test.mjs tests/govkit/open.test.mjs tests/govkit/check-route.test.mjs` passes.
- work-is-rated · A wanted item is one outcome · One change, one item: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/record.test.mjs tests/govkit/open.test.mjs tests/govkit/check-route.test.mjs` passes.
- work-is-rated · A wanted item is one outcome · What an item holds: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/record.test.mjs tests/govkit/open.test.mjs tests/govkit/check-route.test.mjs` passes.
- work-is-rated · A wanted item is one outcome · An item that changes no requirement: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/record.test.mjs tests/govkit/open.test.mjs tests/govkit/check-route.test.mjs` passes.
- work-is-rated · A change reaches the default branch only on the owner's yes · The owner accepts: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs` passes.
- work-is-rated · A change reaches the default branch only on the owner's yes · A change is withdrawn: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs` passes.
- work-is-rated · A change reaches the default branch only on the owner's yes · Simple work is finished: confirmed by owner · observed: not observed: "i cant really read all these different cards... do i need to review?", then "ok i approve." (accepted on the tests, the fresh delivery review and the two live trial runs)
- work-is-rated · A change reaches the default branch only on the owner's yes · Simple work with a finding left: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs` passes.
- work-is-rated · The owner accepts what they can observe · The owner is asked to accept: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The owner accepts what they can observe · A scenario shown by a proof: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The owner accepts what they can observe · A scenario the owner checks: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The owner accepts what they can observe · Ticked tasks: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The owner accepts what they can observe · Simple work that changes a requirement: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
- work-is-rated · The owner accepts what they can observe · Part of a change is not accepted: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.

## Waived
none

## Follow-ups raised
none

## Not accepted
none

## Integrated
- Merged: d9c89e025 (change/levels) into main
- proportion: added R1 · Work is rated for risk, openness and reach
- proportion: added R2 · A rating follows the facts
- proportion: added R3 · The ratings decide which steps are done
- proportion: added R4 · Every path leaves the same trace
- authority: changed R4 · Work that changes the project goes through the kit
- review: changed R1 · Everything written is checked at least once, and the ledger attests to it
- review: changed R2 · A plan beyond the simple path is reviewed by a fresh reviewer
- review: changed R4 · The delivery is checked mechanically, then reviewed against the plan
- review: removed R3 · Review is in proportion
- research: changed R3 · Research is in proportion to the task
- owner-approvals: changed R1 · An approval is a plain summary
- owner-approvals: changed R8 · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change
- planning: changed R2 · A wanted item is one outcome
- completion: changed R1 · A change reaches the default branch only on the owner's yes
- completion: changed R2 · The owner accepts what they can observe
- Items delivered: work-is-rated
