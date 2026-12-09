# Plan ledger: kit-text-principles

---

entry: 1
kind: approval
record: plan-ledger
plan: kit-text-principles
action: planning
route: plan written
date: 2026-12-09
session: 01a2592c-4775-70d0-9499-2b26c047f1b5
authority: Yes
base: 029ea74bf
summary: The seven principles of where kit text lives become requirements of the kit, so a sentence that breaks one is a finding at any review; the design notes and the 
approved: meaning
checked: 2026-12-09T05:07:19.990Z
recorded: 2026-12-09T05:07:24.965Z

## Approved
The Meaning part of plans/kit-text-principles/plan.md as checked (fingerprint b509023f713d).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the limit on what an action shows at each stage count only the card it prints, and leave the follow-ups and research listed with it to the later item on what a start shows?**

- Recommended: The card as printed for each action and stage, at its largest path; the listed inputs are left to the start item, which can add its own limit once they are selected.
- Other options, not recommended: Counting the whole start output: it is 75% inputs today and would move with the records, not with the text.
- Why: The inputs change with every follow-up filed, so a limit on them would fail changes that touched no kit text; the card is fixed by the text alone and can be measured in memory in well under a second.

**2. Where should your yes to raising a limit, or giving a new file its first limit, be taken?**

- Recommended: In the ask to accept the change, which names each raise with the old and new size; simple work and work done in place, which merge without that ask, are refused at the merge when they raise one.
- Other options, not recommended: A separate ask whenever a raise appears: one more stop for you. A flag for the reviewers only: it rests on reviewers, which is what failed.
- Why: It uses the stop you already have for larger work and adds no new ask; the acceptance text is recorded as shown, so the raise you approved is on the record.

### How it will be built

- The seven principles of where kit text lives become requirements of the kit, so a sentence that breaks one is a finding at any review; the design notes and the placement guide stop restating them and point to the requirements.
- Every card, rule, record template, standard and default-route text gets a size limit in bytes, starting at its size today, recorded in one list the kit keeps.
- The card each action prints at each stage (planning's three stages, each review level, the worker's packet, the always-loaded block) gets a limit too, held by its largest form.
- The project's check fails when any of them is over its limit, naming it with its size and limit, and also when one is smaller than its limit, until the limit is lowered to match; one command lowers them all.
- A raise, or a new file with its first limit, is shown to you by name with the old and new size in the ask to accept the change; simple work and work done in place that raise a limit are refused at the merge, because nobody would ask you.
- Left out: trimming any text (the three trim items), the proof per sentence (its own item), and the follow-ups and research listed at a start (the item on what a start shows).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Limits list | `govkit/text-limits.txt` | one line per entry: the bytes, then `file <path>` or `card <action> <stage>`; not shipped to projects |
| Files measured | `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/standards/`, `govkit/preamble/` | every `.md` file, bytes on disk |
| Cards measured | the card as `govkit start` prints it | planning intent, meaning and open; plan-review at each level; delivery-review; completion; execute; the worker packet for research and for review; the always-loaded block; each at its largest path |
| The check | the new test | over: fails, naming it, its size and limit; under: fails, saying to run the lowering command; no line for a file: fails, naming the file |
| Acceptance | text shown at completion | "Text limits raised" with each entry, old and new size, or nothing when none |
| Paths with no acceptance | simple merge, done in place | refused with `limit-raised`, naming the entries |

### Simpler alternatives considered

- Keep today's local rule only, which asks each plan for sizes in words: it failed nine times by the audit, as nothing checks it.
- One total budget for all kit text: one trim would pay for growth elsewhere, and a failure would not name the file that grew.
- Limits as a setting in the project's settings file: a change cannot use a setting it adds, as main's reader refuses it (research 102, point 8), and kit text is the kit's, not the project's.

### Risks and assumptions

- Assumes: kit text is every `.md` file under `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/standards/` and `govkit/preamble/` (checked: research 102, point 4, lists each with its size).
- Assumes: the card for each stage can be rendered in memory by the function `govkit start` uses, with each path's options (checked: research 102, point 4, measured every variant that way).
- Assumes: `bin/govkit` runs main's code, so the refusal of a raise starts with the merge of this change; the first limits are today's sizes, approved with this plan (checked: AGENTS.md, "Working through govkit").
- Risk: the new test slows a check that already runs over its 300 s → it reads files and renders cards in memory, with no git, and its time is shown at delivery.
- Risk: two trim changes in flight both lower lines of the list and clash at the merge → one line per entry, and the lowering command rewrites the list from the text, so a clash is settled by running it again.
- Risk: a limit set at today's size blocks a needed fix of one sentence → the raise is allowed, named in the acceptance ask; this is the yes the item asks for.

### The ratings

- Risk: middle: A new check can stop every merge of the kit, and a wrong limit or refusal shows only when a later change is blocked; it is undone by one revert.
- Openness: middle: Two choices are the owner's: what the stage limit counts and where a raise is approved; the rest follows from the item.
- Reach: middle: A new list, measure, command and test, plus the acceptance text and two merge refusals in complete and deliver, and two documents; no card, rule or template changes.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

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
none open

---

entry: 2
kind: plan-review
record: plan-ledger
plan: kit-text-principles
action: plan-review
route: findings
date: 2026-12-09
session: 01a2592c-4775-70d0-9499-2b26c047f1b5
authority: none needed
base: 6df69e87f
summary: The size check itself is sound and the ratings are right, but the owner's yes to a raise is not delivered as the plan says: the acceptance ask is written by the agent and recorded nowhere, simple work that raises a limit has no way on, the refusal for work done in place already exists, the comparison of lists gives false raises, and the trace table is left out.
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
Commit 6df69e87f. The packet whole: the purpose kit-text, the item kit-text-principles-bind, research 102, the plan's Meaning and Tasks, the rules and the two standards. Beyond it: research 103 and 104 on the records branch (summaries only of 105 to 110); the approval entry in `plans/kit-text-principles/ledger.md`; `govkit/bin/lib/render.mjs` whole; `complete.mjs` 120-345 and 485-560; `deliver.mjs` 300-334; `integrate.mjs` 60-110; `config.mjs` 11-30; `action.mjs` 80-95, 560-596 and 1110-1135; `plan.mjs` 618-642; `govkit/cards/completion.md`; the completion entry in `govkit/records/plan-ledger.md` 334-376; `govkit/rules/ratings.md`; `govkit/docs/placement.md`; `govkit/design.md` 215-255; `govkit/trace.md` (head and headings); `govkit.yaml`; `tests/TESTING.md`; `capabilities/completion.md` 10-27 and `capabilities/owner-approvals.md` 131-137; the test names of `complete-merge.test.mjs` and `deliver.test.mjs`. No test was run.

## Do the tasks carry the whole meaning and nothing more?
Not yet; see findings 1 to 5.
- Scenarios against tasks: "Text over its limit", "Text gets smaller" and the check half of "A new file" are delivered by task 1. The three scenarios of the principles are delivered by the item's text at acceptance and by task 3. "A limit is raised" and the yes half of "A new file" rest on task 2, which does not deliver them (findings 1 and 2).
- Parts affected against the tasks: every file a task changes is listed. `govkit/trace.md` is touched by the work and listed nowhere (finding 5).
- Files named exist, except what task 2.7 says of `tests/govkit/deliver.test.mjs`: it holds no case of the in-place file test; those are in `tests/govkit/complete-merge.test.mjs` 487-492 (finding 3).
- Can an executor do each from the repository: task 1 yes (render.mjs is pure on the loaded kit and its files; `follows` gives each path's options). Task 2.1 as written leads to a wrong comparison (finding 4). Task 3 leaves one thing unsaid (note on the placement guide's own principles).
- Proofs: each is one or two named commands and small. Task 1's second half and task 3's second command prove less than they claim (notes).
- Where lines: all three say "a worker"; none is kept here.

## Are the Tests and Documentation sections sound?
- Tests: each line names the behaviour, the regression, the method and the task. The measure, the comparison and the raises are pure functions tested in memory, which fits a check that already runs over its time (tests/TESTING.md: target 180 s; `complete-merge` 45 s and `deliver` 46 s alone against 60 s a file). Two cases build git state, in the two slowest files; the one in `deliver.test.mjs` is not needed and is in the wrong file (finding 3), which leaves one. No large test.
- Documentation: each of the three documents names its file, reader, kind and point, and the points are right for a statement that moves to one maintained source. The local rules in `govkit.yaml` still point to `govkit/docs/placement.md`, which will point to the requirements, so the reviews still reach them. Missing: the rows for the two new requirements in `govkit/trace.md` (finding 5).

## Are the stated risks true, and what was left out?
- Assumption 1 (kit text is the `.md` files of five folders): true; 27 files, 167,333 B at this commit. The planning card is 32,794 B now, not the 32,713 B the plan quotes (note).
- Assumption 2 (cards rendered in memory): true; `renderCard` and `renderStatic` take the loaded kit and read only template and standard files; no git.
- Assumption 3 (the refusal starts with the merge of this change): true; `bin/govkit` runs main's code.
- Risk 1 (check time): limited as claimed for task 1; see Tests for task 2.
- Risk 2 (two changes clash in the list): the damage is understated. Git reports a conflict when two branches change neighbouring lines, so two changes that touch different files still clash when their lines are next to each other, and a change that edits one card changes that card's file line and up to four stage lines. The remedy named also falls short: the lowering command cannot read a file with conflict marks and never raises, so the settler first takes main's list and then lowers, and writes any raise of its own by hand (note).
- Risk 3 (a limit blocks a one-sentence fix): the raise is allowed only where an acceptance ask exists; for simple work it is a dead end as planned (finding 2).
- Left out: changes under way when this merges. `change/test-budget` is open now. Such a branch has no list and no test of it, so its own delivery check passes and the fault shows only on the merge tree, as `check-failed`, once it edits kit text (note).
- Left out: the comparison of the lists reports raises the change did not make (finding 4).
- Research against the repository: research 102 is accurate where I checked it (the renderer, the settings reader, the merge, the in-memory measures). It did not look at how the acceptance ask is made or recorded, or at the list of files safe to edit in place; the plan's decision 2 rests on both (findings 1 and 3).

## Can the tasks deliver the meaning and serve the purposes?
- The first requirement (the principles bind) is delivered: the text is the item's, applied by the command, and the two documents point to it.
- The second requirement is delivered as far as the check goes: over, under and no line each fail it, on every delivery and on the merge tree (`integrate.mjs` 93-103).
- The owner's yes to a raise is not delivered. The item says a raise "is put to you by name, with the old and new size, and merged only on your yes". The plan puts the raise into what `govkit start completion` prints for the agent (task 2.2). The ask itself is written by the agent (`govkit/cards/completion.md`, step `accept`, its Ask line names three parts and the follow-ups, not limits), the plan changes no card, and the route `accepted` does not refuse a raise for work beyond simple. So the yes rests on the planner relaying a block nothing tells it to relay; this is the reliance on an agent the item was written to end (finding 1).
- Other requirements: `capabilities/completion.md` 16-22 says simple work that is delivered with no open finding and a passed check is merged, and that with a finding the agent cannot settle nothing is merged and the owner is asked. The new refusal for simple work keeps these true only if it leads to an ask and a recorded answer; the plan stops at the refusal (finding 2). `capabilities/owner-approvals.md` R6 and R8 stay true.
- The purpose (the kit's text gets shorter; no sentence a command could hold) is served: the plan adds no card, rule or template text and puts the guard in a command and a test.

## Is the research enough to judge the approach?
Enough for the check and the list; not for where the yes is taken.
- Reports 103 and 104 support a limit for each text and for what a reader is given together, a figure that only falls, bytes, and a raise read by someone other than the author. The plan follows all four.
- Report 102, point 10, covers the asks about what is wanted and on the plan, which the command composes and fingerprints. It says nothing about acceptance. The plan's "Research relied on" line for 102 ("the acceptance text is composed by the command") and the Why of decision 2 ("the acceptance text is recorded as shown") are in no report, and the code says otherwise: the completion entry has no "Shown to the owner" section (`govkit/records/plan-ledger.md` 334-376) and `complete.mjs` composes and fingerprints no ask.
- The question that must be answered first: at acceptance, which command-held step puts a raise before the owner and records that their yes covered it, given that the agent writes that ask? I read the code for it, so it is answered here as far as today's behaviour goes; the design that follows is the planner's and the owner's (finding 1).
- A second question was not asked and the code answers it: can work done in place reach kit text or the list at all? It cannot (finding 3).

## Is there a better way the plan did not list?
The three listed alternatives are rightly rejected: the local rule alone is what failed; one total hides which file grew; a new setting cannot be used by the change that adds it (`config.mjs` 38, read at the merge). Not listed:
- The merge lowers the list itself, so no trim fails the check and two trims never clash. Not better: the merge is code every project runs, and it would carry a step that only this repository needs (note).
- The yes to a raise is taken in the ask on the plan, as a ceiling for each file named there. That ask is composed by the command and recorded as shown today, and a no costs nothing built. It needs an estimate before the build and a second comparison at the merge. It is a real option for settling finding 1; I do not say it is better than a route that refuses a raise without the owner's words (note).
- The raise is read from git, by the sizes of the files on the default branch and on the merge tree, instead of from the two lists. It would not trust the change's own test, but it cannot give the stage sizes, so the list is still needed. Not better (note).
What would make the approach fail: the owner approving raises by habit because the ask gives sizes and no reason (report 104, point 1); the yes resting on an agent's message (finding 1); and the list becoming the file most changes clash on.

## Is the plan's level right?
- Risk: middle, agreed. A revert undoes it; a wrong limit or refusal shows only when a later change is blocked, which is not at once; it adds a guard and weakens none; no effect outside the repository until a release. The reason leaves out that the new code in the route `accepted` is shipped to every project; the existing merge tests run with no list and cover that, so it does not lift the rating.
- Openness: middle, agreed. The item fixes most of it; what the stage limit counts and where the yes is taken each allow a few answers.
- Reach: middle, agreed. A handful of dependent parts in use, one of them the route every change ends by, of which one section and one refusal change; the same weighing as earlier plans that touched one widely used part. Finding 3 would take `deliver.mjs` out.
- The route these give (asked on the plan first, then a fresh review at the level challenge) is the one taken. No rating is too low.

## What could be improved
- The ask to accept a change is written by the agent and its text is recorded nowhere, unlike the asks about what is wanted and on the plan · why: what the owner accepted cannot be read from the record, and anything a command wants shown at acceptance rests on the agent passing it on · seen: `govkit/cards/completion.md` step `accept`; `govkit/records/plan-ledger.md` 334-376; `govkit/bin/lib/complete.mjs` · for: completion
- This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` · why: a planner told to pick a capability from that list is given a wrong list · seen: `AGENTS.md` 324-327 against the twelve files in `capabilities/` · for: planning

## Findings
- [corrected] The owner's yes to a raise is not delivered or recorded as the plan says. The raise is added to what `govkit start completion` prints for the agent (task 2.2), but the acceptance ask is written by the agent, no card line tells it to name limits, the route `accepted` does not refuse a raise for work beyond simple, and the completion entry holds no shown text. The Why of decision 2 ("the acceptance text is recorded as shown, so the raise you approved is on the record"), which the owner read, and the line for research 102 under "Research relied on" are untrue. The plan needs a step a command holds: for instance the check before the ask prints the raises, the route refuses a raise until the owner's words for it are passed, and the command writes the raises into the entry · evidence: `govkit/cards/completion.md` step `accept`; `govkit/records/plan-ledger.md` 334-376; `govkit/bin/lib/complete.mjs` 163-207 and 243-340; `plans/kit-text-principles/ledger.md` entry 1, decision 2 · touches: meaning · why: Decision 2 revised: the route accepted finds each raise on the merged result, refuses until the owner's words are passed, and writes the raises with the words into the completion entry; the start of completion prints them for the acceptance ask.
- [corrected] Simple work that raises a limit is refused with no way on: task 2.3 refuses whatever the owner has said, and the plan does not say how their yes is then recorded so that the route merges, or which way the work takes instead. A trim that moves text into an existing rule or a new file raises a limit, so the trim items will meet this. `capabilities/completion.md` 16-22 stays true only if the refusal leads to an ask and a recorded answer · evidence: plan task 2.3 and "Paths with no acceptance"; `govkit/bin/lib/complete.mjs` 243-275; `capabilities/completion.md` 16-22 · touches: meaning · why: Simple work that raises a limit stops to ask the owner that one question (owner-approvals R8: only the owner can settle it), and merges once their words are passed.
- [accepted] The refusal for work done in place already exists, so task 2.4, task 2.7, the Tests line for it and `deliver.mjs` in Parts affected are not needed. Work done in place may touch only `README.md`, `govkit.yaml` and `docs/**`; this project sets no other list, and a change to the list is itself refused, so an edit of any kit text file or of `govkit/text-limits.txt` is refused today as "not in the project's list", and no project receives the list. Task 2.7 also names a file with no such cases: they are in `tests/govkit/complete-merge.test.mjs` 487-492 · evidence: `govkit/bin/lib/config.mjs` 19; `govkit.yaml`; `govkit/bin/lib/deliver.mjs` 312-333 · touches: meaning · why: The in-place refusal already holds; deliver.mjs, its test and the in-place line are taken out.
- [corrected] Task 2.1 compares the list "as the default branch holds it and as the change holds it". A branch cut before main lowered a line still holds the higher figure for a file it never touched, so the comparison shows a raise the change did not make, and for simple work refuses its merge; the trims will lower main's lines while other changes are open. Compare the default branch with the merge result (the merge's own step is given the merged tree and its base), and at the start of completion the branch with the commit it was cut from · evidence: `govkit/bin/lib/integrate.mjs` 69-90; `govkit/bin/lib/complete.mjs` 163-166 and 284-307 · touches: tasks · why: The route compares the default branch's list with the merged result; the start of completion compares the branch with the commit it was cut from.
- [corrected] `govkit/trace.md` says every live requirement has a row. The change adds two requirements and several parts that serve them, and no task adds the rows; Parts affected does not list the file · evidence: `govkit/trace.md` 1-6 and its twelve sections; plan Parts affected and task 3 · touches: tasks · why: Task 3 adds a kit-text section to govkit/trace.md, and Parts affected lists it.
- [note] The list's lines clash more than the plan says: git reports a conflict for changes to neighbouring lines, and the lowering command cannot settle one by itself. Sort the list by the entry's name, not by the line's text (which starts with the bytes and would reorder on every lowering), and say in the placement guide how a clash is settled: take main's list, then lower · evidence: plan Risks, second risk; task 1.2 "sorted"
- [note] A change open when this merges (`change/test-budget` today) has no list and no test of it; if it edits kit text it fails only at the merge, as `check-failed`. Worth one line in the report at completion · evidence: `git worktree list`; `govkit/bin/lib/integrate.mjs` 93-103
- [note] Task 2.1 does not count a line removed for a file that still exists; with an edit of the measure in the same change that takes a file out of the limits with no ask. Report it with the raises · evidence: plan tasks 1.3 and 2.1
- [note] Task 1's proof has a second half no command runs (a sentence added to a copy of the execute card in a temporary kit). Make it a case of the test, on a kit loaded and grown in memory, so the proof of record covers it · evidence: plan task 1 Proof; `govkit/bin/lib/deliver.mjs` 63
- [note] Task 3's second proof command, `git diff --stat main -- AGENTS.md`, gives counts and not places, so it does not show the generated block untouched; compare the block with `node govkit/bin/render.mjs --static` instead · evidence: plan task 3 Proof
- [note] The placement guide's six principles are not the requirement's seven: its 3 ("a rule states policy, never mechanics") and 4 ("ordered steps go on a card") are in no requirement. Task 3.2 should say they stay in the guide as its own advice, so the worker neither drops them nor presents them as binding · evidence: `govkit/docs/placement.md` 8-24; the item's first requirement
- [note] The lowering command never adds a line, so the first list and the line of each new file are written by hand; let its plain output print each entry in the list's own form, so a line is copied and not typed · evidence: plan tasks 1.3 and 1.4
- [note] The plan quotes the planning card at 32,713 B; it is 32,794 B at this commit. The list is measured at the build, so nothing follows from it · evidence: `wc -c govkit/cards/planning.md`
- [note] Alternative not listed: the merge lowers the list itself. Not taken up: it would put a step only this repository needs into the merge every project runs · evidence: `govkit/bin/lib/complete.mjs` 284-307
- [note] Alternative not listed: the yes to a raise taken in the ask on the plan, as a ceiling for each file named, where the command composes and records the text today. An option for settling the first finding · evidence: research 102, point 10; `govkit/bin/lib/plan.mjs` 862-890
- [note] Alternative not listed: read a raise from the sizes of the files in git on the default branch and the merge result, not from the two lists. Not taken up: it cannot give the stage sizes · evidence: `govkit/bin/lib/integrate.mjs` 81-90

---

entry: 3
kind: approval
record: plan-ledger
plan: kit-text-principles
action: planning
route: plan written
date: 2026-12-09
session: 01a2592c-4775-70d0-9499-2b26c047f1b5
authority: Yes
base: e82ef036c
summary: The seven principles of where kit text lives become requirements of the kit, so a sentence that breaks one is a finding at any review; the design notes and the 
approved: revised meaning
re-check: in context: plan review entry 2, findings 2.1 to 2.5 (decision 2 and the in-place path revised; tasks corrected)
checked: 2026-12-09T05:16:39.028Z
recorded: 2026-12-09T05:18:59.876Z

## Approved
The Meaning part of plans/kit-text-principles/plan.md as checked (fingerprint 239638e417e4).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the limit on what an action shows at each stage count only the card it prints, and leave the follow-ups and research listed with it to the later item on what a start shows?**

- Recommended: The card as printed for each action and stage, at its largest path; the listed inputs are left to the start item, which can add its own limit once they are selected.
- Other options, not recommended: Counting the whole start output: it is 75% inputs today and would move with the records, not with the text.
- Why: The inputs change with every follow-up filed, so a limit on them would fail changes that touched no kit text; the card is fixed by the text alone and can be measured in memory in well under a second.

**2. Where should your yes to raising a limit, giving a new file its first limit, or taking a file's limit away be taken?**

- Recommended: At the merge: the route that merges finds each raise on the merged result and refuses until your words for it are passed, then writes the raises with your words into the change's completion record. For larger work the start of completion prints the raises to put to you with the acceptance, so your one answer covers both; simple work that raises a limit stops to ask you that one question, which it otherwise would not.
- Other options, not recommended: A flag for the reviewers only: it rests on reviewers, which is what failed. The yes in the ask on the plan: the sizes are not known until the text is written.
- Why: A command holds it, so no agent can merge a raise without your words on the record; it adds no stop for larger work, and for simple work only when only you can settle it.

### How it will be built

- The seven principles of where kit text lives become requirements of the kit, so a sentence that breaks one is a finding at any review; the design notes and the placement guide stop restating them and point to the requirements.
- Every card, rule, record template, standard and default-route text gets a size limit in bytes, starting at its size today, recorded in one list the kit keeps.
- The card each action prints at each stage (planning's three stages, each review level, the worker's packet, the always-loaded block) gets a limit too, held by its largest form.
- The project's check fails when any of them is over its limit, naming it with its size and limit, and also when one is smaller than its limit, until the limit is lowered to match; one command lowers them all.
- A raise, a new file's first limit, or a limit taken off a file is found by the merge itself, comparing the default branch with the merged result; the merge refuses until your words for it are passed, and the kit writes each raise, with both sizes and your words, into the change's completion record.
- For larger work the raise is printed with what you are shown at acceptance, so one answer covers both; simple work that raises a limit stops once to ask you, because only you can allow it.
- Left out: trimming any text (the three trim items), the proof per sentence (its own item), and the follow-ups and research listed at a start (the item on what a start shows).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Limits list | `govkit/text-limits.txt` | one line per entry: `file <path>` or `card <action> <stage>`, then the bytes, sorted by the entry's name; not shipped to projects |
| Files measured | `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/standards/`, `govkit/preamble/` | every `.md` file, bytes on disk |
| Cards measured | the card as `govkit start` prints it | planning intent, meaning and open; plan-review at each level; delivery-review; completion; execute; the worker packet for research and for review; the always-loaded block; each at its largest path |
| The check | the new test | over: fails, naming it, its size and limit; under: fails, saying to run the lowering command; no line for a file: fails, naming the file |
| Start of completion | what it prints | each limit raised, added or removed, with both sizes, as text to put to the owner; nothing when none |
| The merge | route `accepted`, every path | compares the default branch's list with the merged result's; with any raise and no owner's words: refused with `limit-raised`, naming each entry and both sizes; with them: merged, and the raises and the words written into the completion entry |
| Work done in place | unchanged | it already may not touch kit text or the list (only the read-me, the settings file and `docs/` here) |

### Simpler alternatives considered

- Keep today's local rule only, which asks each plan for sizes in words: it failed nine times by the audit, as nothing checks it.
- One total budget for all kit text: one trim would pay for growth elsewhere, and a failure would not name the file that grew.
- Limits as a setting in the project's settings file: a change cannot use a setting it adds, as main's reader refuses it (research 102, point 8), and kit text is the kit's, not the project's.

### Risks and assumptions

- Assumes: kit text is every `.md` file under `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/standards/` and `govkit/preamble/` (checked: research 102, point 4, lists each with its size).
- Assumes: the card for each stage can be rendered in memory by the function `govkit start` uses, with each path's options (checked: research 102, point 4, measured every variant that way).
- Assumes: `bin/govkit` runs main's code, so the refusal of a raise starts with the merge of this change; the first limits are today's sizes, approved with this plan (checked: AGENTS.md, "Working through govkit").
- Risk: the new test slows a check that already runs over its 300 s → it reads files and renders cards in memory, with no git, and its time is shown at delivery.
- Risk: two changes in flight change neighbouring lines of the list and clash at the merge → the list is sorted by the entry's name, so a lowering does not reorder it, and the placement guide says how a clash is settled: take the default branch's list, then run the lowering command.
- Risk: a branch cut before another change lowered the list still holds the old, higher figures → the merge compares the default branch with the merged result, not with the branch, so it sees only what the change itself raised.
- Risk: a change open when this merges (today `test-budget`) has no list and meets the check only at its merge → its merge fails the check with the file named, and its planner adds the line.
- Risk: a limit set at today's size blocks a needed fix of one sentence → the raise is allowed, named in the acceptance ask; this is the yes the item asks for.

### The ratings

- Risk: middle: A new check can stop every merge of the kit, and a wrong limit or refusal shows only when a later change is blocked; it is undone by one revert.
- Openness: middle: Two choices are the owner's: what the stage limit counts and where a raise is approved; the rest follows from the item.
- Reach: middle: A new list, measure, command and test, plus the refusal and record of a raise in the route that merges, and three documents; no card, rule or template changes.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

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
revised meaning; changed since the last approval: Reach, Executive summary, Parts affected, What changes where, Decisions, Risks and assumptions, How each scenario is shown, Research relied on
## Follow-ups read
none open

---

entry: 4
kind: plan-review
record: plan-ledger
plan: kit-text-principles
action: plan-review
route: findings
date: 2026-12-09
session: 01a2592c-4775-70d0-9499-2b26c047f1b5
authority: none needed
base: 0a6ab85ca
summary: One open finding: the route that merges does not pass the owner's words to the merge step, and no task changes that; the rest holds.
reviewer: same context · claude-opus-5-5
level: challenge
meaning-unchanged: yes

## Read
Commit 0a6ab85ca: plans/kit-text-principles/plan.md; items kit-text-principles-bind; purposes kit-text; the inputs printed by the start. Also `govkit/bin/lib/action.mjs` 1000-1050 and 1279, `govkit/bin/lib/complete.mjs` 116-138 and 243-262, `govkit/bin/govkit.mjs` 53 and 183, and the five findings of entry 2 with their settlements.

## Do the tasks carry the whole meaning and nothing more?
Each scenario of the item has a task: limits and the check (task 1), the raise refused and recorded (task 2), the principles as requirements and their pointers (task 3, the requirement file written at acceptance). Entry 2's findings are carried: deliver.mjs is gone, trace.md is in Parts affected and task 3.3, the comparison is with the merged result (task 2.3). One gap: tasks 2.3 and 2.4 need the owner's words inside the merge step, but the route calls it without them (see finding 1). Proofs are one named test command each; task 3's proof is a short check.

## Are the Tests and Documentation sections sound?
Tests name the cases, what each catches, where it sits and its task; all run in memory or beside existing completion cases, so the check's time grows little. Documentation names each file, its reader and point: design.md, placement.md (with the clash rule and the kept advice) and trace.md.

## Are the stated risks true, and what was left out?
The risks hold: the merged-result comparison removes the stale-branch raise; sorting by name keeps a lowering from reordering lines; `test-budget` would fail at its merge with the file named. Left out: nothing beyond finding 1, which is a gap in the tasks rather than a risk.

## Can the tasks deliver the meaning and serve the purposes?
Yes, once finding 1 is corrected: the merge refuses a raise without the owner's words and writes them, which keeps completion R1 true for simple work (one ask, a recorded answer). Owner-approvals stays true: the raise is an owner-only question. The kit-text purpose is served by the requirements and the check.

## Is the research enough to judge the approach?
Yes: research 102 measured every file and card variant and found no size check; entry 2 checked the merge, the in-place list and trace.md against the code. The decisions rest on those.

## Is there a better way the plan did not list?
Reading the raise from file sizes in git rather than from the list was noted in entry 2 and is no better: the list is what the owner approves. None better found. The approach fails if the owner's words never reach the merge step (finding 1).

## Is the plan's level right?
Risk middle: a wrong check stops merges but one revert undoes it; agree. Openness middle: two owner choices, both answered; agree. Reach middle: one new list, command, test and a change in the merge route, three documents; agree.

## What could be improved
Task 2.4's line that the report of simple work names the raises could say which part of the report, to save the worker a search.

## Findings
- [corrected] The route `accepted` calls the merge step without the owner's words (`govkit/bin/lib/action.mjs` 1279 passes no `owner`), so tasks 2.3 and 2.4 cannot see whether they were passed or write them; `action.mjs` is read by task 2 but no task changes it and Parts affected omits it. Add to task 2 that the route passes the owner's words (`--owner`) to the merge, and list `action.mjs` in Parts affected · evidence: `govkit/bin/lib/action.mjs` 1036 and 1279; `govkit/bin/lib/complete.mjs` 244 · touches: tasks · why: Task 2.3 makes the route pass the owner's words to the merge; action.mjs is listed in Parts affected.

---

entry: 5
kind: plan-review
record: plan-ledger
plan: kit-text-principles
action: plan-review
route: passed
date: 2026-12-09
session: 01a2592c-4775-70d0-9499-2b26c047f1b5
authority: none needed
base: 63589db75
summary: Passed: finding 4.1 is corrected by task 2.3 and Parts affected; the --unchanged reason holds, as the Meaning's only change names a file that carries an approved step.
reviewer: same context · claude-opus-5-5
level: challenge
meaning-unchanged: wording: Parts affected adds action.mjs, which only passes the owner's words already approved to the merge step; an implementation detail, no change to what is built or asked.

## Read
Commit 63589db75: plans/kit-text-principles/plan.md; items kit-text-principles-bind; purposes kit-text; the inputs printed by the start. Also the diff of the plan since 0a6ab85ca, and `govkit/bin/lib/action.mjs` 1036 and 1279.

## Do the tasks carry the whole meaning and nothing more?
Yes. Task 2.3 now makes the route pass the `--owner` words to the merge step (action.mjs 1279 calls `accepted` without them today; 1036 already collects them), and Parts affected lists action.mjs. Every scenario has a task; each proof is one named test command or a short check.

## Are the Tests and Documentation sections sound?
Unchanged since entry 4 and sound: the cases name what they catch and where they sit; each document names its file, reader and point.

## Are the stated risks true, and what was left out?
Unchanged since entry 4 and true. Passing the words adds no risk: the route already takes `--owner` and records it for other routes.

## Can the tasks deliver the meaning and serve the purposes?
Yes: with the words reaching the merge step, the refusal and the record of a raise in tasks 2.4 and 2.5 can be built as the Meaning says. The --unchanged reason is right: the Meaning's only change lists the file that carries an approved step; nothing built or asked changes.

## Is the research enough to judge the approach?
Yes, as in entry 4; the new line rests on the code read at action.mjs 1036 and 1279.

## Is there a better way the plan did not list?
None: reading the words from the ledger instead would tie the merge to a record not yet written at the route; passing them is the plain way.

## Is the plan's level right?
Risk, openness and reach stay middle; one more file passing an existing value does not move reach. Agree.

## What could be improved
Nothing that changes the work.

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: kit-text-principles
action: execute
route: delivered
date: 2026-12-09
session: 01a2592c-4775-70d0-9499-2b26c047f1b5
authority: none needed
base: dd4343e51
summary: task 1: kit text measured and held to a list of limits
task: 1
outcome: done
worker: tasks-20261209052114 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/text-size.mjs` (new): `measure` gives the bytes of every `.md` under cards, rules, records, standards and preamble (`file <path>`), and of each card as `renderCard` prints it (`card <action> <stage>`): planning intent, meaning, open and simple; plan-review check, review and challenge; delivery-review, completion and execute (each `whole`); worker research and worker review (whole form, both standards); and `card always block`. Each card entry is the largest over the paths (unrated, simple, in place, ask first, review first, each with and without requirement text); the plan-review, execute and delivery-review cards carry both standards. It also reads and writes the list (`<name> <bytes>`, sorted by name), and has `compare`, `lower`, `describe`.
- `govkit/bin/text-limits.mjs` (new): prints each entry with size and limit, then each entry with no line in the list's own form; `--lower` lowers limits and removes lines with no entry, never raises or adds, and names what it left for the owner's yes.
- `govkit/text-limits.txt` (new): 40 lines, today's sizes, made by copying the command's own output of lines with no entry. Not added to `govkit/install-manifest.txt`.
- `tests/govkit/text-limits.test.mjs` (new): the kit matches its list; over, under, missing and stale entries each reported with size and limit; the lowering never writes a larger figure or a new line; sorting and parsing; a doc loaded in memory with one sentence added to the execute card's Purpose is reported over its limit.

## Proof observed
`node --test --test-name-pattern="limit" tests/govkit/text-limits.test.mjs tests/govkit/complete-merge.test.mjs`: 8 tests, 8 passed (6 of them in text-limits.test.mjs, all passing; the file's own proof `node --test tests/govkit/text-limits.test.mjs` is the same 6 cases). passed

## Differs from the task
- The in-memory test changes the parsed kit (`load(kit)`, then a field of the card), so the file entries stay as on disk; it reports the `card execute whole` entry over its limit, and no file entry, because the file on disk is not changed. The task asked for "the card's file and its card entries"; a file entry cannot be over without a file change in memory, which `measure` does not take.
- `card always block` names the always-loaded block; `card planning simple` is measured on the simple path only, as the task's wording gives one procedure for simple work.
- Sizes today: planning.md is 32794 B, as the plan review's note says.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: kit-text-principles
action: execute
route: delivered
date: 2026-12-09
session: 01a2592c-4775-70d0-9499-2b26c047f1b5
authority: none needed
base: dd4343e51
summary: task 2: a limit raise is put to the owner and recorded at the merge
task: 2
outcome: done
worker: tasks-20261209052114 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/text-size.mjs`: `changes(before, after)` returns raised (both sizes), added and removed entries; no old list gives none (so the first list is not growth), and no list on either side gives none; helpers `changesBetween`, `changesText`, `changeLines`, `LIST_PATH` (`govkit/text-limits.txt`).
- `govkit/bin/lib/complete.mjs`: the start of completion prints a "Kit text limits" section (branch tip against the merge-base with the default branch, both sizes) with a line to put it to the owner with the acceptance, and nothing when there is none. The route `accepted`, inside the merge's change step (so on every path that builds a merge), compares the default tip's list with the merged tree's; with any raise, added line or removed line and no owner's words it refuses `limit-raised` before the project check, naming each entry and both sizes and `--owner`, and nothing is merged. With the words it merges and writes each change, with both sizes and the words, into the completion entry's Integrated section (`- Kit text limit: …`); the simple-work report has a "Kit text limits changed" part; under `--check` the report notes it and does not refuse.
- `govkit/bin/lib/action.mjs`: the route `accepted` passes `owner` (the `--owner` words, or for larger work the acceptance words) to the merge step.
- `tests/govkit/complete-merge.test.mjs`: two cases: simple work refused without words (tips unchanged) and merged with them, entry and report holding the raise and words; work beyond simple shows it at start and records it with the acceptance words, and a lowered limit alone shows and records nothing.
- The pure cases of 2.6 are in `tests/govkit/text-limits.test.mjs` (task 1's entry).

## Proof observed
`node --test --test-name-pattern="limit" tests/govkit/text-limits.test.mjs tests/govkit/complete-merge.test.mjs`: tests 8, pass 8, fail 0, skipped 0; the new cases ran. passed

## Differs from the task
- A list that exists only on the merged side (the default branch has none) is the start of the list and counts as no growth; otherwise the very change that adds the list would be refused. A list removed whole is reported as removals.
- For work beyond simple the route already needs the owner's words (`needs-owner`), so `limit-raised` can only be reached on simple work; the larger-work case is tested as the words being recorded, not refused.
- Done-in-place merging does not run the comparison (its files are on a safe list that excludes the limits list).

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The whole everyday run and the other complete-merge cases were not run (the task says run only its Proof); the added code is inside the shared merge path of `accepted`, so the delivery check should show them · evidence: `govkit/bin/lib/complete.mjs` change step

---

entry: 8
kind: evidence
record: plan-ledger
plan: kit-text-principles
action: execute
route: delivered
date: 2026-12-09
session: 01a2592c-4775-70d0-9499-2b26c047f1b5
authority: none needed
base: dd4343e51
summary: task 3: the design notes, the placement guide, the trace and this repository's rules point to the kit-text requirements and name the list of limits
task: 3
outcome: done
worker: tasks-20261209052519 · claude-bridge/claude-fable-5-2

## Done
- `govkit/design.md`, "How guidance is delivered" · reader: agents and the owner reading why the kit is built as it is · policy and context. It keeps the three kinds (guarantee, setting, guidance), then says that where guidance lives and how much there may be is bound by the two requirements of `kit-text` (`capabilities/kit-text.md`), stated there and nowhere else. The order of preference for enforcing a guarantee, "judgments and proofs are stated in the record template" and "a rule exists only in two cases" are removed, as the first requirement states them. Kept as explanation that binds nothing: why text is kept small, what "a command" covers (it also supplies a fact), and which rules are always loaded and for which capabilities.
- `govkit/docs/placement.md` · reader: an agent that edits kit text · documentation for users. "Principles" (six numbered) is replaced by "What binds" (the principles are the requirement of `kit-text`, a breach is a finding at any review, the test is the way to apply them) and "This guide's own advice" (a rule states policy, not mechanics; ordered steps go on a card; marked as advice that no requirement holds). The test and the other sections are unchanged. New section "The size limits": the list `govkit/text-limits.txt` and what the check fails on, the lowering command `node govkit/bin/text-limits.mjs --lower`, that a raise, a new line or a removed line needs the owner's yes at the merge, and how a clash is settled (take the default branch's list whole, then lower; a line the change itself raises or adds is written again).
- `govkit/trace.md` · reader: whoever checks that every part serves a requirement · policy and context. New section `kit-text`, between `execution` and `model-selection`, with one row for each of the two requirements, naming the parts that serve it.
- `AGENTS.md`, "What is where" · reader: every session in this repository · documentation for users. One new bullet for `govkit/text-limits.txt`: what it limits, that the project's check enforces it, the printing and lowering command, that a raise, a new line or a removed line is put to the owner at acceptance and refused at the merge without their words, and a pointer to the placement guide. The generated block is untouched.
- Claims checked against `govkit/bin/lib/text-size.mjs`, `govkit/bin/text-limits.mjs`, the uncommitted change to `govkit/bin/lib/complete.mjs` and `govkit.yaml`.

## Proof observed
- `node --test tests/govkit/text-limits.test.mjs`: 6 tests, 6 passed, 0 failed (no measured file changed size: the four documents are outside the measured folders).
- The lines between the BEGIN and END GOVKIT STATIC RULES markers of `AGENTS.md`, compared with `cmp` against the output of `node govkit/bin/render.mjs --static`: identical, 9558 bytes each.
passed

## Differs from the task
- No. One point for the delivery review: `capabilities/kit-text.md`, which the four documents name, does not exist on the branch; the plan writes it at acceptance, so the pointers hold from the merge.
- In the placement guide the old principles 1, 2, 5 and 6 are removed without a restatement, as the requirement holds them; the test's rows carry their application.

## Actions that needed a yes
none

## What could be improved
- This repository's own rules in `govkit.yaml` for plan-review and delivery-review still tell the reviewers to check kit text "against the placement guide", which no longer states the principles · why: once the requirement is live the reviewers should be pointed to it, or to the proof item that replaces these rules · seen: `govkit.yaml`, `actions`; `govkit/docs/placement.md`, "What binds" · for: kit-text

## Findings
- [note] The merge reports every removed line of the list, also the line of a file the change deleted (which the lowering command removes itself), so deleting a file of kit text needs the owner's words at the merge; the placement guide and `AGENTS.md` say "a removed line" to match the code, which is wider than the plan's "a limit taken off a file" · evidence: `changes` in `govkit/bin/lib/text-size.mjs`; `acceptedRun` in `govkit/bin/lib/complete.mjs`

---

entry: 9
kind: delivery-review
record: plan-ledger
plan: kit-text-principles
action: delivery-review
route: passed
date: 2026-12-09
session: 01a2592c-4775-70d0-9499-2b26c047f1b5
authority: none needed
base: 13dfbf8b1
summary: passed with notes: all three tasks delivered as planned, proofs and the project's check pass, no unplanned change and no action needing a yes
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test tests/govkit/text-limits.test.mjs` · exit 0 · 0.2 s
    # Subtest: limit: a raise, an added line and a removed line are found between two lists; a lowered or unchanged line is not one
    ok 6 - limit: a raise, an added line and a removed line are found between two lists; a lowered or unchanged line is not one
      ---
      duration_ms: 0.778924
      type: 'test'
      ...
    1..6
    # tests 6
    # suites 0
    # pass 6
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 203.512149
- task 2 · `node --test --test-name-pattern="limit" tests/govkit/text-limits.test.mjs tests/govkit/complete-merge.test.mjs` · exit 0 · 12.5 s
    # Subtest: limit: a raise, an added line and a removed line are found between two lists; a lowered or unchanged line is not one
    ok 8 - limit: a raise, an added line and a removed line are found between two lists; a lowered or unchanged line is not one
      ---
      duration_ms: 0.767965
      type: 'test'
      ...
    1..8
    # tests 8
    # suites 0
    # pass 8
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 12455.208875
- task 3 · `node --test tests/govkit/text-limits.test.mjs` · exit 0 · 0.3 s
    # Subtest: limit: a raise, an added line and a removed line are found between two lists; a lowered or unchanged line is not one
    ok 6 - limit: a raise, an added line and a removed line are found between two lists; a lowered or unchanged line is not one
      ---
      duration_ms: 0.768724
      type: 'test'
      ...
    1..6
    # tests 6
    # suites 0
    # pass 6
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 288.343714
- task 3 · `node govkit/bin/render.mjs --static` · exit 0 · 0.1 s
      and holds the whole change in view: what was approved, what was found,
      what is left.
    - Research, the tasks and the reviews may go to workers in fresh contexts.
      Every worker returns to the session that handed it the work, and commits
      nothing. A worker that is blocked gets its direction from that session.
    - When the host tells this session that a worker has ended, or wakes it at
      a set time, run `govkit next <name>` before anything else, in the form
      the message gives when it names one. A turn that is running finishes what
      it was doing first. The command files the result or says how the worker
      stands; nothing is decided from the words of the notice.
    - Judge each return when it comes in, by its entry: was the proof observed,
      and does the result match what was asked? Do not re-read the worker's
      work in full; the delivery review does that.
    - If the session is lost, a new one takes over from the records. The
      command says what is next.

## Mechanical check
- Size: 11 files changed, +385 -37 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 6): - The in-memory test changes the parsed kit (`load(kit)`, then a field of the card), so the file entries stay as on disk; it reports the `card execute whole` entry over its limit, and no file entry, because the file on disk is not changed. The task asked for "the card's file and its card entries"; a file entry cannot be over without a file change in memory, which `measure` does not take. - `card always block` names the always-loaded block; `card planning simple` is measured on the simple path only, as the task's wording gives one procedure for simple work. - Sizes today: planning.md is 32794 B, as the plan review's note says., task 2 (entry 7): - A list that exists only on the merged side (the default branch has none) is the start of the list and counts as no growth; otherwise the very change that adds the list would be refused. A list removed whole is reported as removals. - For work beyond simple the route already needs the owner's words (`needs-owner`), so `limit-raised` can only be reached on simple work; the larger-work case is tested as the words being recorded, not refused. - Done-in-place merging does not run the comparison (its files are on a safe list that excludes the limits list)., task 3 (entry 8): - No. One point for the delivery review: `capabilities/kit-text.md`, which the four documents name, does not exist on the branch; the plan writes it at acceptance, so the pointers hold from the merge. - In the placement guide the old principles 1, 2, 5 and 6 are removed without a restatement, as the requirement holds them; the test's rows carry their application.
- Open or note findings in the evidence: 7.1 [note] The whole everyday run and the other complete-merge cases were not run (the task says run only its Proof); the added code is inside the shared merge path of `accepted`, so the delivery check should show them · evidence: `govkit/bin/lib/complete.mjs` change step, 8.1 [note] The merge reports every removed line of the list, also the line of a file the change deleted (which the lowering command removes itself), so deleting a file of kit text needs the owner's words at the merge; the placement guide and `AGENTS.md` say "a removed line" to match the code, which is wider than the plan's "a limit taken off a file" · evidence: `changes` in `govkit/bin/lib/text-size.mjs`; `acceptedRun` in `govkit/bin/lib/complete.mjs`
- Project check: `node --test tests/govkit/*.test.mjs` passed · 342.8 s (expected 300 s)
- Ran long: the project's check took 342.8 s (expected 300 s); it passed, and a follow-up is offered
- Proof lines: task 1 fe8f12a9eea9; task 2 3d9539197d66; task 3 483e1e1f8c72
- Checked on: code 31a6a041bd5c73232d6d4be5c163acdb1614f7df · default branch 029ea74bff23c4ea103f13c53d1ad148a2141c1f · project check passed
flags: differs from the task, task 1; differs from the task, task 2; differs from the task, task 3

## What was read and what the check flagged?
Read the whole packet: the purpose and item for kit-text, research 102, the plan with its tasks, Tests and Documentation sections, evidence entries 6, 7 and 8, the mechanical check, the changed-file list and the diff dd4343e51..13dfbf8b1 (code, tests, list and the four documents), plus `capabilities/owner-approvals.md` R8, `govkit.yaml` and the owner-word handling in `govkit/bin/lib/action.mjs` routeRun. The check flagged only "differs from the task" for each task; every proof exited 0 (6/6, 8/8, 6/6, render --static 0), the project's check passed at 342.8 s against the expected 300 s (ran long; the command offers its own follow-up), no file changed outside the plan and none named and left unchanged. The two evidence notes (7.1, 8.1) are judged below.

## Is each task delivered as planned?
- Task 1 (measure and list): `text-size.mjs` measures every `.md` under cards, rules, records, standards and preamble, and each card through `renderCard`/`renderStatic` (planning intent, meaning, open and simple; plan-review per level; delivery-review, completion, execute; worker research and review; the always block), each the largest over the paths, as 1.1 asks. List read/write sorted by name, `compare`, `lower` (never raises, never adds; removes stale lines) and `describe` (names entry, size, limit, and the lowering command for under/stale) match 1.2-1.3. `text-limits.txt` has 40 lines and is not in the install manifest (1.4). The test covers 1.5 and 1.6. Its deviation is sound: a card changed in memory can only move card entries, because file entries are read from disk, and the whole-kit test already holds the files. Proof passed (6/6).
- Task 2 (raise at the merge): `changes`/`changesBetween` find raised, added and removed lines, and a list missing on the old side counts as the start (2.1). The start of completion prints "Kit text limits", comparing the branch with its merge-base (2.2). `accepted` passes `owner` (2.3); `collapse(opts.owner) || yes` is only non-empty for completion when `--owner` is given, because `yes` applies to `plan written` alone, so simple work cannot get past the refusal by accident. Inside the merge's change step the default tip is compared with the merged tree. With no words it refuses `limit-raised` before the project's check and merges nothing (2.4). With words, `- Kit text limit:` lines go into the entry and the simple report (2.5). Both deviations are sound. The first list counts as no growth; otherwise this change could not merge. Larger work always carries the acceptance words, as the plan's decision intends. Proof passed (8/8, none skipped).
- Task 3 (documents): design.md, placement.md, trace.md and AGENTS.md are changed as 3.1-3.4 ask. Proof: the list test still passes, and the evidence reports the generated block equal by `cmp` (9,558 B), which the render output in the check supports.

## Did anything unplanned change?
None. All 11 code and document files are named by a task, and the mechanical check reports none unnamed. `plans/kit-text-principles/ledger.md` is the change's own record. No card, rule, template or standard file changed, so the measured kit text is the same size as at base apart from the list that now holds it.

Within the item, the parts and the ratings:
1. Item: the result makes the principles requirements (written at acceptance from the item), gives each file and stage a limit the check enforces, makes a limit fall only (the check fails on under, and the command lowers), and puts a raise or a new line to the owner by name with both sizes. It does no trimming, counts no tokens and does not limit command output, as "Not included" says.
2. Plan: every task and listed part serves the item. The merge-time refusal and the completion record are how the item's "merged only on your yes" is held, and the owner approved that choice as a decision of the plan.
3. Every changed file is in Parts affected. The ratings hold (middle, middle, middle; no card, rule or template changed). The added stop for simple work that raises a limit keeps to owner-approvals R8 ("no work stops at any other point unless only the owner can settle it"), since only the owner can allow a raise. I found no other requirement made untrue. This repository's own reviewer rule on proof for kit text does not apply, because no kit text file changed.

## Was every action taken covered by an approval?
None taken. Evidence entries 6, 7 and 8 each say "Actions that needed a yes: none", every task's "Actions:" line is none, and the plan's "Actions that need a yes" is none. The diff shows no push, install, Windows host action or write outside the branch.

## Were the planned tests and documents made?
- Tests: all four planned tests were written and run. The list test covers the whole kit plus over, under, missing and stale lines. The comparison and lowering test is pure. The raises-between-lists case is in text-limits.test.mjs. The two merge cases are in complete-merge.test.mjs: simple work is refused and then merged with the words; larger work shows the raise, records it, and records nothing for a lowered limit. All are small or reuse existing fixtures, and the new tests take about 12.5 s of the check.
- Documents: design.md now points to the kit-text requirements and keeps only explanation. placement.md has "What binds", its two pieces of its own advice marked as advice, the test, and "The size limits" with the list, the lowering command and how to settle a clash. trace.md has a kit-text section with two rows. AGENTS.md's own part has a bullet and the generated block is untouched. I checked their claims against the code, and they are true, with one omission noted in the findings. The pointer to `capabilities/kit-text.md` holds once acceptance writes that file, as evidence entry 8 says.

## Is each scenario shown by evidence?
- A sentence a command already does: the item's requirement text, written to `capabilities/kit-text.md` at acceptance; placement.md "What binds" points to it. To check: after the merge, open `capabilities/kit-text.md` and see the requirement "Kit text is placed by its principles" with the seven principles and the scenario saying that a sentence restating what a command does is a finding.
- Text said in two places: same source. To check: in `capabilities/kit-text.md`, see the scenario that text said in two cards, or in a card and a rule, is a finding kept once in a shared rule.
- A sentence with no evidence: same source. To check: in `capabilities/kit-text.md`, see the scenario that a sentence added with no follow-up, finding, run or owner's words behind it is a finding; and in `govkit/design.md`, "How guidance is delivered", that the principles are stated only there.
- Text over its limit: shown by the in-memory test (`card execute whole` over, with size and limit) and by `describe` ("over its limit: <entry>: <size> bytes, limit <limit>"); the whole-kit test fails the project's check on any over entry.
- Text gets smaller: shown by the under case in the comparison test (it fails and names `--lower`) and by the lowering test, which never raises or adds.
- A limit is raised: shown by the simple-work merge case (refused `limit-raised` with both sizes and nothing merged; merged with the words, which the completion entry and report hold) and by the larger-work case (shown at the start of completion and recorded with the acceptance words).
- A new file of kit text: shown by the missing-line case (the check fails and prints the line to copy) and the added case in `changes`. The merge treats an added line like a raise.
The plan's "What the owner will see" text is true of what was built.

## What could be improved
none

## Findings
- [note] AGENTS.md's new bullet says the check fails on "an entry over its limit, under it or with no line". The check also fails on a line with no entry (a stale line), which placement.md and `describe` cover · evidence: `AGENTS.md` "What is where", `compare`/`isClean` in `govkit/bin/lib/text-size.mjs`
- [note] Card entries are measured with `renderCard` and leave out the draft-location lines that `govkit start` adds (research 102: 24,361 B printed against 24,113 B rendered). The limit holds the card text, not the exact start output. This is harmless because those lines come from the command, which the item leaves out · evidence: `cardSizes` in `govkit/bin/lib/text-size.mjs`; research 102 point 4
- [note] Evidence note 8.1 is accepted as built: a removed line, including the line of a deleted file, needs the owner's words at the merge. That fits the plan's decision that taking a file's limit away needs a yes, and the documents say so · evidence: `changes` in `govkit/bin/lib/text-size.mjs`; plan, "Where your yes to a raise is taken"
- [note] Evidence note 7.1 is settled by the delivery check: the project's check, which runs every complete-merge case, passed on code 31a6a041b · evidence: mechanical check, "Project check"

---

entry: 10
kind: completion
record: plan-ledger
plan: kit-text-principles
action: completion
route: accepted
date: 2026-12-09
session: 01a2592c-4775-70d0-9499-2b26c047f1b5
authority: 1 (accept, merge, keep the four follow-ups, and widen the next item so the principles are served whenever kit text is touched)
base: b940885ab
summary: accepted: The seven principles of where kit text lives become requirements of the kit, so a sentence that breaks one is a finding at any review; the design note
outcome: accepted

## Scenarios
- kit-text-principles-bind · Kit text is placed by its principles · A sentence a command already does: confirmed by owner · observed: the owner read the requirement text and the placement guide's pointer shown in the ask, asked where the principles are written and how an agent sees them, and accepted with "1"
- kit-text-principles-bind · Kit text is placed by its principles · Text said in two places: confirmed by owner · observed: the owner read the requirement text and the placement guide's pointer shown in the ask, asked where the principles are written and how an agent sees them, and accepted with "1"
- kit-text-principles-bind · Kit text is placed by its principles · A sentence with no evidence: confirmed by owner · observed: the owner read the requirement text and the placement guide's pointer shown in the ask, asked where the principles are written and how an agent sees them, and accepted with "1"
- kit-text-principles-bind · Kit text cannot grow without the owner's yes · Text over its limit: confirmed by proof · accepted on the proof: `node --test tests/govkit/text-limits.test.mjs` passes.
- kit-text-principles-bind · Kit text cannot grow without the owner's yes · Text gets smaller: confirmed by proof · accepted on the proof: `node --test tests/govkit/text-limits.test.mjs` passes.
- kit-text-principles-bind · Kit text cannot grow without the owner's yes · A limit is raised: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="limit" tests/govkit/text-limits.test.mjs tests/govkit/complete-merge.test.mjs` passes (8 of 8).
- kit-text-principles-bind · Kit text cannot grow without the owner's yes · A new file of kit text: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="limit" tests/govkit/text-limits.test.mjs tests/govkit/complete-merge.test.mjs` passes (8 of 8).

## Waived
none

## Follow-ups raised
- this-repository-s-own-rules-in-govkit-ya-20261209 · for kit-text · open
- this-repository-s-agent-rules-list-the-k-20261209 · for planning · open
- the-project-s-check-ran-long-in-plan-kit-20261209 · for review · open
- the-ask-to-accept-a-change-is-written-by-20261209 · for completion · open
- widen-the-item-kit-text-changes-show-pro-20261209 · for kit-text · open (the owner's direction: widen the next item)

## Not accepted
none

## Integrated
- Merged: b940885ab (change/kit-text-principles) into main
- kit-text: added R1 · Kit text is placed by its principles
- kit-text: added R2 · Kit text cannot grow without the owner's yes
- Items delivered: kit-text-principles-bind
