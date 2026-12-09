# Plan ledger: kit-text-changes-show-proof

---

entry: 1
kind: approval
record: plan-ledger
plan: kit-text-changes-show-proof
action: planning
route: plan written
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: Yes
base: 542fe7692
summary: When a plan names a card, rule, record template or standard in its parts or tasks, the kit treats it as a kit-text change, whatever capability its items belong 
approved: meaning
checked: 2026-12-09T06:07:01.838Z
recorded: 2026-12-09T06:08:39.837Z

## Approved
The Meaning part of plans/kit-text-changes-show-proof/plan.md as checked (fingerprint bdb9c34d96e5).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the kit itself decide that a plan changes kit text and serve the requirements, or should this go through a general project setting of rules served by the files a plan touches, as you suggested?**

- Recommended: The kit decides, from the files it already measures for the size limits, and adds the kit-text requirements to the inputs and to the worker packets.
- Other options, not recommended: A general project setting (paths to the rules or requirements served): more to build and document for one user today. It is offered as a follow-up for when a project needs its own rules served by file.
- Why: Kit text exists only in this repository, so a general setting would have one user. The proof has to be refused by the plan check, which is the kit's code either way. Rules in the project's settings do not reach fresh reviewers or task workers today, so a setting would need that fixed too. Rules keyed to files are advice in every tool looked at (research 113); here the kit both serves the text and refuses the plan.

### How it will be built

- When a plan names a card, rule, record template or standard in its parts or tasks, the kit treats it as a kit-text change, whatever capability its items belong to.
- For such a plan the kit gives the kit-text requirements to the planner, the task workers, the plan reviewer and the delivery reviewer, with the rest of their inputs.
- Every plan drafted in this repository has a new section, "Kit text proof": one row per sentence added or removed, saying where the principles put it and why no command or record can hold it.
- The plan check refuses a kit-text plan whose proof is missing, or that changes a kit text file with no row, and names the file.
- The kit works out each file's size before and after from the rows, and your ask on the plan shows the total growth, the files with their sizes, and what was removed to pay for it.
- The three local rules in this repository's settings that ask for the proof in words are removed, as the kit now does their job.
- Not included: checking the proof's judgments by command (the reviewers judge them), and a general setting for other projects to serve their own rules by file.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Trigger | the plan's parts and task steps | a path under the kit's cards, rules, records, standards or preamble makes it a kit-text plan; only a project that keeps a size list for kit text has one |
| Served requirements | inputs of planning, plan review, execute, delivery review; review and task packets | a block "Kit text (this plan changes it)" with the kit-text requirements, left out when an item already belongs to kit-text |
| Proof section | plan template, Meaning | table: File, Change (add or remove), Sentence, Place, Why; drafted in every plan of a project with a size list, answered "not applicable" when no kit text changes |
| Plan check | plan check | refuses: the section missing or "not applicable" on a kit-text plan; a kit text file in parts or steps with no row; a row on a file that is not kit text |
| Sizes and ask | plan check output and the three asks | per file: size on the default branch, size after the rows, change; the total; bytes removed |
| Local rules | `govkit.yaml` | the three kit-text rules removed |

### Simpler alternatives considered

- Keep the three local rules and only add the plan check: the rules never reach the fresh reviewers or the task workers (they are not in the packets), and they reach no plan of another capability in a way the kit checks; this is what failed nine times.
- Serve the requirements only through the items' capabilities, as now: the nine plans that changed kit text belonged to other capabilities, so they would still get nothing.
- Let the kit check the sizes but not ask for rows per sentence: the size limit already stops growth; only the rows let a reviewer tell a needed sentence from a misplaced one.

### Risks and assumptions

- Assumes: every task step names its file, so the kit text a plan changes is known from its parts and steps (checked: research 113, the plan check already refuses a step outside the parts).
- Assumes: only this repository keeps a size list for kit text, so installed projects see no new section and no new inputs (checked: research 113, `text-size.mjs` reads `govkit/text-limits.txt`, which installs do not hold).
- Risk: the estimate from the rows differs from the real size after the build (line breaks, wording changed during the build) → the size limits at completion still hold the real size, and the delivery reviewer compares the rows with the diff.
- Risk: a plan check that wrongly refuses a plan → it shows at once, names the file, and the trigger is one function with its own tests.
- Risk: the served requirements make every kit-text start longer → only the kit-text requirements are added, about 2 KB, and only to plans that change kit text.

### The ratings

- Risk: middle: a wrong trigger would refuse good plans or miss kit text, but it shows at the next plan check and is undone by a revert.
- Openness: middle: how the principles reach the sessions has two workable answers, a check the kit owns or a general project setting.
- Reach: middle: the plan check, the plan template, the inputs of four actions, the worker packets, the size tool and this repository's settings, each in use by every plan.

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
- widen-the-item-kit-text-changes-show-pro-20261209 · Widen the item kit-text-changes-show-proof: whenever a plan's tasks touch kit text, the kit prints the kit-text principles to the planner, the plan reviewer and the delivery reviewer, whatever capability the change is filed under (open when the Meaning was checked)
- this-repository-s-own-rules-in-govkit-ya-20261209 · This repository's own rules in `govkit.yaml` for plan-review and delivery-review still tell the reviewers to check kit text "against the placement guide", which no longer states the principles (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: kit-text-changes-show-proof
action: plan-review
route: findings
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: none needed
base: 4513a6dc5
summary: The approach is sound and the research holds, but four things stand in the way: sizes worked out from the rows are wrong whenever a row describes text instead of quoting it (as this plan's own rows do), the "size list kept" flag as tasked would break the rated fixture plans of about eight test files no task names, the ask shows bytes removed where the item promises what was removed, and reach reads as high by the rule
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
Commit 4513a6dc5. The packet whole: the purpose and requirements of kit-text (R1, R2), the item kit-text-changes-show-proof, research 113, the plan's Meaning and Tasks, the testing and documentation standards. In the repository: `govkit/bin/lib/plan.mjs` (conditions, `follows`, `checkPlan`, `planHow`, the asks), `records.mjs` (`dueSections`, `dueOf`, `dueText`), `render.mjs` (`templateOf`, `wholeCard`), `text-size.mjs`, `inputs.mjs` (`rulesBlock`, `holdsFor`), `hand.mjs` (task packet), `action.mjs` (the draft of a plan, `checkPlanWritten`), `complete.mjs` (where requirements are written), `govkit/records/plan.md`, `govkit/text-limits.txt`, `govkit.yaml`, `govkit/docs/placement.md`, `govkit/trace.md` (kit-text rows), `govkit/rules/ratings.md`, `tests/govkit/fixtures.mjs` and the rated fixture plans of the other test files, and the Reach lines of the other plans.

## Do the tasks carry the whole meaning and nothing more?
Each of the six scenarios has a task: the rows and sizes (tasks 1 to 3), the refusal (3), the ask (3), the reviews and the served requirements (4), no extra text for other plans (4). Every file a step names exists and is in Parts affected or in `tests/govkit/`. `capabilities/kit-text.md` is listed with no step, which is right: completion writes an item's requirements (`complete.mjs:298-304`). Each proof is one or two named test files or a short check. Three gaps:
- Task 2.2 keys the new condition on "the kit folder keeps a size list". The tests run with the real kit folder (`tests/govkit/fixtures.mjs:16`), which holds `text-limits.txt`, so every rated fixture plan would then owe the section, and tests that match a drafted plan's exact text would change. No task names those files and no task's Proof runs them: see finding 2.
- Task 3.2 shows "the bytes removed" where the item's scenario and the Executive summary promise "what was removed": see finding 3.
- The sizes in tasks 1.2 and 3.2 rest on a decision that does not hold for rows that describe text: see finding 1.
Smaller points for the executor are notes 6 to 8. Each Where line says a worker, which fits; the Profile lines fit (final wording on the strong architect).

## Are the Tests and Documentation sections sound?
Tests: each names a behaviour, a risk, why it is cheap and its task; all are in-process and use existing fixtures; none is a text-presence proof of judgment. The case "drafted where no size list is kept" needs a way to say so without copying the kit, which finding 2 settles. Nothing covers the existing fixtures once the section is due (finding 2). Documentation: both documents name file, reader, kind and point. `placement.md` "A change that edits the kit" does today say the proof is a table in "What changes where" and that both reviews check it, so the update is needed and the point is right; `trace.md` has the kit-text rows that name this repository's local rules. Sound, apart from finding 2.

## Are the stated risks true, and what was left out?
- "Every step names its file": true (`plan.mjs:991` refuses a step outside the parts).
- "Only this repository keeps a size list": true for projects (`text-size.mjs:11`, and the list is not installed), but not true of the test fixtures, which run on the real kit folder (finding 2).
- "The estimate differs from the real size": understated. It is not line breaks; a row that describes text gives a number unrelated to the change, and the owner is asked on that number (finding 1).
- "A wrong refusal shows at once": true; `bin/govkit` runs the kit from `main`, so a wrong refusal would also meet the plan that repairs it, and the pin in this repository's rules covers that.
- "About 2 KB": `capabilities/kit-text.md` is 2,154 bytes now and about twice that once this item's two requirements are in it (note 9).
- Left out: plans of this repository already written when this merges owe the new section at their next `plan written` or `corrected` (note 10).
- Research against the repository: its claims on `follows`, the conditions, `dueOf`, `checkPlan`, `planHow`, `rulesBlock` and the packets hold as read. This packet itself carries no "Project rules for this action", which bears out the gap it reports. Its open point, whether a card prints the new section, I checked: `templateOf` returns only the fenced block, a card as started prints one line for each record, and the worker cards are measured with no template, so no card entry of the size list changes, and the prose to be removed is outside the fence and printed by nothing.

## Can the tasks deliver the meaning and serve the purposes?
Yes for the trigger, the section, the refusal and the served requirements, once finding 2 is settled. Not yet for "the kit fills in each file's size" and "the ask shows the total growth" (finding 1) or "what was removed to pay for it" (finding 3). R1 and R2 stay true: no limit rises, the template's limit is lowered in the same change, and the new sentences sit in a record template, where proofs belong. One added sentence says what the command does, which R1 names a finding (finding 5). The scenario "The reviews" is carried only by the served requirement text once the local rules go; that is what the item asks for, and task 4's test shows the text reaches both reviewers.

## Is the research enough to judge the approach?
Enough for the main decision (the kit owns the trigger and serves the text): research 113 rests on the code, read at the base, and on four vendor documents, and I found its code claims true. Not enough for the decision "How sizes are worked out": the report says only that a function printing before and after is "a small addition" (inferred, not written) and takes "after" from measuring the branch, which exists only after the build. That the rows can carry the bytes was never asked. The question to answer first is in finding 1. The report also did not ask how the tests see "a size list is kept" (finding 2).

## Is there a better way the plan did not list?
The three listed alternatives are fairly rejected: the local rules do not reach the packets (seen in this packet), the capability route misses plans of other capabilities, and sizes alone cannot tell a misplaced sentence. Not listed:
- Give project rules to the packets (one call in `hand.mjs`) and keep the three rules: less code, but still advice that nothing refuses, printed for every plan; the plan offers it as a follow-up, rightly (note 11).
- Add `kit-text` to the capabilities whose "Requirements now" is printed when the plan names kit text, instead of a separate block: about the same code, and one heading fewer; harmless either way (note 11).
- For the sizes: have the kit check each remove row's text against the file on the default branch and count only quoted text; this is the alternative finding 1 asks the planner to weigh.
What would make the approach fail: rows that describe (finding 1), so the owner is shown confident wrong numbers; and a trigger read from the wrong folder (finding 2).

## Is the plan's level right?
- Risk middle: agree. A revert undoes it, a wrong refusal shows at the next plan check, and it adds a guard and removes only advice the guard replaces.
- Openness middle: agree. Two workable answers, put to the owner as a decision.
- Reach middle: too low, by the rule's own words ("high for many or for a part that everything uses"). The work touches seven code parts that depend on each other, the plan template, the settings and two documents, and the plan's own reason says each is "in use by every plan". An earlier plan that changed "the ask every plan uses, the plan template every plan follows" was rated high. See finding 4. The route (a plan with a design choice, asked before review, fresh review at challenge) is unchanged by it.

## What could be improved
- The ask on a kit-text plan counts growth by file size, so prose no agent is shown can pay for text every planner reads · why: this plan's template shrinks 680 bytes while every plan drafted here gains about 500 bytes of section; the owner sees "smaller" · seen: the plan's Kit text proof, rows 1 and 2 against rows 3 to 7 · for: kit-text
- The kit-text requirements reach the planner only once the plan names kit text, after the proof rows are first written · why: at the first start of planning no parts are listed, so the planner writes the Place column before it is given the principles; the template's pointer to the capability file is all it has · seen: `inputs.mjs` `inputsBlock`, the plan's decision "When the proof section is drafted" · for: kit-text

## Findings
- [corrected] 1. The sizes cannot be worked out from the rows as decided: "after is before plus the bytes of the added sentences less those removed" is right only when each Sentence cell holds the exact text, and four of this plan's own seven rows describe it instead ("The paragraph "Which sections are due …" with its three bullets", "The table's header row, its separator and its placeholder row"). By the decided sum the two remove rows count about 300 bytes, where lines 7 to 27 of the template are 1,214, and the plan's own Sizes line was counted by hand. A paragraph or a table cannot be quoted in a table cell, the template sentences do not ask for exact text, and nothing checks the number before the owner's yes. Research 113 did not test this. The question to answer first: what must a Sentence cell hold, and what does the kit do when it does not (for example, refuse a remove row whose text is not found in the file on the default branch, and say in the ask that the size after is an estimate)? · evidence: the plan's Kit text proof rows 1, 2, 3 and 7; Decisions "How sizes are worked out"; tasks 1.2 and 3.2; `govkit/records/plan.md:7-27` · touches: meaning · why: rows hold the exact text (a long removal as first words … last words); the kit finds remove rows in the file on the default branch, refuses one it cannot find, and the ask calls the size after planned; tasks 1.2, 3.1-3.3
- [corrected] 2. Task 2.2 makes the section due "when the kit folder keeps a size list", but the tests run on the real kit folder (`tests/govkit/fixtures.mjs:16`), which holds `text-limits.txt`. Every rated fixture plan that passes the plan check (in action-corrections, action-intent, check-route, complete-merge, deliver, hand-packets, hand-rereview, open, record) would then be refused for a missing "Kit text proof", and tests that match a drafted plan's text would change. No task names these files and no task's Proof runs them, so it would show only at the project's check. The Meaning says "a project that keeps a size list": key the flag on the project's repository (`govkit/text-limits.txt` there, `LIST_PATH`), passed by the callers that hold the repository, or name the fixture edits in a task with a proof that covers them · evidence: `govkit/bin/lib/records.mjs:125`, `tests/govkit/fixtures.mjs:16`, tasks 2.2 to 2.5 and 2.8 · touches: tasks · why: the flag is read from the project's repository (govkit/text-limits.txt there), never the kit folder; task 2's proof runs the record and open tests
- [corrected] 3. The item's scenario "The owner is asked" and the Executive summary promise that the ask shows "what was removed to pay for it"; task 3.2 and the row "Sizes and ask" give only "the bytes removed". Show the remove rows (file and sentence) in the block, with the bytes · evidence: item scenario "The owner is asked"; plan, What changes where, row "Sizes and ask"; task 3.2 · touches: meaning (the reviewer said tasks) · why: the ask names each removed sentence with its file and bytes; summary, table row and task 3.2
- [corrected] 4. Reach is rated middle and reads as high by the rule: seven dependent code parts, the plan template, the settings and two documents, and the plan check, the ask and the start inputs are parts every plan passes through (the plan's reason says so itself). The route and this review's level do not change; the rating and its reason do · evidence: the plan's Reach line and Parts affected; `govkit/rules/ratings.md`, "Reach"; the Reach line of the earlier plan that changed the ask and the plan template, rated high · touches: meaning · why: reach raised to high with its reason; the way is unchanged
- [corrected] 5. The added template sentence "The kit adds each file's size before and after." says what the command does, which the requirement "Kit text is placed by its principles" names a finding whose correction removes the sentence. Once the local rule that asks for sizes is gone, nothing asks the planner to count, so the sentence guards against nothing; "Or "not applicable: no kit text changes"" can stand alone · evidence: the plan's Kit text proof, row 6; `capabilities/kit-text.md`, scenario "A sentence a command already does" · touches: meaning · why: the sentence is dropped; the proof rows replaced with exact text
- [note] 6. `text-size.mjs` imports `plan.mjs`; the plan check in `plan.mjs` (task 3.1) needs the kit-text test of task 1.1. Pass the test or its result in from the caller rather than importing `text-size.mjs` into `plan.mjs` · evidence: `govkit/bin/lib/text-size.mjs:8`
- [note] 7. Say what a part naming a folder above the kit's text folders (`govkit/`) means for the trigger; task 3.1 covers only a folder inside them · evidence: task 3.1, `plan.mjs:560`
- [note] 8. The plan gives 1,191 bytes removed; lines 7 to 27 of the template, with their blank lines, are 1,214. The lowering command settles the real size · evidence: `govkit/records/plan.md:7-27`
- [note] 9. The served block is about 4 KB, not 2: `capabilities/kit-text.md` is 2,154 bytes before this item's two requirements are added · evidence: `capabilities/kit-text.md`; the plan's last risk
- [note] 10. A plan of this repository written before this merges owes the new section at its next `plan written` or `corrected`; it shows at once and "not applicable" answers it · evidence: `govkit/bin/lib/action.mjs:1578`
- [note] 11. Two ways not listed, neither better: project rules given to the packets (advice only, and for every plan), and `kit-text` added to the capabilities printed under "Requirements now" instead of a separate block · evidence: `govkit/bin/lib/hand.mjs:263`, `inputs.mjs:445-452`

---

entry: 3
kind: approval
record: plan-ledger
plan: kit-text-changes-show-proof
action: planning
route: plan written
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: Yes
base: c7f366e27
summary: When a plan names a card, rule, record template or standard in its parts or tasks, the kit treats it as a kit-text change, whatever capability its items belong 
approved: revised meaning
re-check: in context: findings 2.1, 2.3, 2.4 and 2.5 of the plan review
checked: 2026-12-09T06:14:41.802Z
recorded: 2026-12-09T12:41:07.707Z

## Approved
The Meaning part of plans/kit-text-changes-show-proof/plan.md as checked (fingerprint 20a7d634fc63).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the kit itself decide that a plan changes kit text and serve the requirements, or should this go through a general project setting of rules served by the files a plan touches, as you suggested?**

- Recommended: The kit decides, from the files it already measures for the size limits, and adds the kit-text requirements to the inputs and to the worker packets.
- Other options, not recommended: A general project setting (paths to the rules or requirements served): more to build and document for one user today. It is offered as a follow-up for when a project needs its own rules served by file.
- Why: Kit text exists only in this repository, so a general setting would have one user. The proof has to be refused by the plan check, which is the kit's code either way. Rules in the project's settings do not reach fresh reviewers or task workers today, so a setting would need that fixed too. Rules keyed to files are advice in every tool looked at (research 113); here the kit both serves the text and refuses the plan.

### How it will be built

- When a plan names a card, rule, record template or standard in its parts or tasks, the kit treats it as a kit-text change, whatever capability its items belong to.
- For such a plan the kit gives the kit-text requirements to the planner, the task workers, the plan reviewer and the delivery reviewer, with the rest of their inputs.
- Every plan drafted in this repository has a new section, "Kit text proof": one row per sentence added or removed, saying where the principles put it and why no command or record can hold it.
- The plan check refuses a kit-text plan whose proof is missing, or that changes a kit text file with no row, and names the file.
- Each row holds the sentence's exact text, and the kit refuses a removal it cannot find in the file; from the rows it works out each file's planned size, and your ask shows the total growth, the files with their sizes before and after, and the sentences removed to pay for it.
- The three local rules in this repository's settings that ask for the proof in words are removed, as the kit now does their job.
- Not included: checking the proof's judgments by command (the reviewers judge them), and a general setting for other projects to serve their own rules by file.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Trigger | the plan's parts and task steps | a path under the kit's cards, rules, records, standards or preamble, or a folder above them such as `govkit/`, makes it a kit-text plan; only a repository holding `govkit/text-limits.txt` has one |
| Served requirements | inputs of planning, plan review, execute, delivery review; review and task packets | a block "Kit text (this plan changes it)" with the kit-text requirements, left out when an item already belongs to kit-text |
| Proof section | plan template, Meaning | table: File, Change (add or remove), Sentence, Place, Why; drafted in every plan of a project with a size list, answered "not applicable" when no kit text changes |
| Plan check | plan check | refuses: the section missing or "not applicable" on a kit-text plan; a kit text file in parts or steps with no row; a row on a file that is not kit text; a remove row whose text is not in the file on the default branch |
| Sizes and ask | plan check output and the three asks | per file: size on the default branch, planned size after the rows, change; the total; each remove row (file, sentence, bytes) |
| Local rules | `govkit.yaml` | the three kit-text rules removed |

### Simpler alternatives considered

- Keep the three local rules and only add the plan check: the rules never reach the fresh reviewers or the task workers (they are not in the packets), and they reach no plan of another capability in a way the kit checks; this is what failed nine times.
- Serve the requirements only through the items' capabilities, as now: the nine plans that changed kit text belonged to other capabilities, so they would still get nothing.
- Let the kit check the sizes but not ask for rows per sentence: the size limit already stops growth; only the rows let a reviewer tell a needed sentence from a misplaced one.

### Risks and assumptions

- Assumes: every task step names its file, so the kit text a plan changes is known from its parts and steps (checked: research 113, the plan check already refuses a step outside the parts).
- Assumes: only this repository keeps a size list for kit text, so installed projects see no new section and no new inputs (checked: research 113, `text-size.mjs` reads `govkit/text-limits.txt`, which installs do not hold).
- Risk: the planned size differs from the real size after the build (line breaks, wording changed during the build) → the ask calls it planned, the size limits at completion still hold the real size, and the delivery reviewer compares the rows with the diff.
- Risk: a plan check that wrongly refuses a plan → it shows at once, names the file, and the trigger is one function with its own tests.
- Risk: the served requirements make every kit-text start longer → only the kit-text requirements are added, about 4 KB once this item's are in, and only to plans that change kit text.

### The ratings

- Risk: middle: a wrong trigger would refuse good plans or miss kit text, but it shows at the next plan check and is undone by a revert.
- Openness: middle: how the principles reach the sessions has two workable answers, a check the kit owns or a general project setting.
- Reach: high: the plan check, the asks, the start inputs and the worker packets, which every plan passes through, with the plan template, seven dependent code parts, the settings and two documents.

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
- Proof rows hold the exact text; the kit finds each removal in the file on the default branch and refuses one it cannot find; the ask calls the size after planned (finding 2.1).
- The ask names each removed sentence with its file and bytes (finding 2.3).
- Reach raised to high (finding 2.4).
- The template sentence saying the kit adds the sizes is dropped (finding 2.5).

## Follow-ups read
- widen-the-item-kit-text-changes-show-pro-20261209 · Widen the item kit-text-changes-show-proof: whenever a plan's tasks touch kit text, the kit prints the kit-text principles to the planner, the plan reviewer and the delivery reviewer, whatever capability the change is filed under (open when the Meaning was checked)
- this-repository-s-own-rules-in-govkit-ya-20261209 · This repository's own rules in `govkit.yaml` for plan-review and delivery-review still tell the reviewers to check kit text "against the placement guide", which no longer states the principles (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: kit-text-changes-show-proof
action: plan-review
route: passed
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: none needed
base: 542fe7692
summary: Recheck in context of findings 2.1 to 2.5: each is corrected in the plan at 00ec50bf1; no new finding
reviewer: same context · claude-opus-5-5
level: challenge
meaning-unchanged: yes


## What was corrected
- 2.1: the proof rows hold exact text (the removal as a first-words … last-words span); the Decision "How sizes are worked out", the summary, the table rows "Plan check" and "Sizes and ask", and tasks 1.2, 1.3, 3.1, 3.3 and 3.5 say how the kit finds a removal (line breaks, quote marks and spaces ignored, `\|` as a pipe), refuses one it cannot find, and calls the size after planned.
- 2.2: task 2.2 reads the flag from the project's repository (`govkit/text-limits.txt` there), never the kit folder, false when not given; task 2's proof also runs the record and open tests.
- 2.3: the ask names each removed sentence with its file and bytes (summary, table row "Sizes and ask", task 3.2).
- 2.4: Reach is high, with its reason; the way stays ask-first.
- 2.5: the template sentence "The kit adds each file's size before and after." is gone from the proof rows and from task 2.6, which now allows only the sentences the rows give.
- Notes 6, 7 and 9 are taken into tasks 2.1, 1.1 and 3.1, and the last risk.

## Checked against
Findings 2.1 to 2.5 of entry 2, at commit 00ec50bf1: the plan's Executive summary, What changes where, Kit text proof, Decisions, Risks and assumptions, the Reach line, and tasks 1 to 3. The fixture repositories (`tests/govkit/fixtures.mjs`) are temporary repositories with no `govkit/text-limits.txt`, so task 2.2's flag is false for them.

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: kit-text-changes-show-proof
action: execute
route: delivered
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: none needed
base: 130a60996
summary: Kit text is told by path and each file's size change is worked out in text-size.mjs.
task: 1
outcome: done
worker: tasks-20261209124141 · claude-bridge/claude-sonnet-5-5

## Done
`govkit/bin/lib/text-size.mjs`: added isKitText, isKitTextFolder, keepsSizeList and proofSizes (before/after bytes per file, total, removed sentences with their bytes, not-found rows; matching ignores line breaks, `> ` marks and repeated spaces, reads `\|` as a pipe, handles `first … last` spans). `tests/govkit/text-limits.test.mjs`: 4 new tests.

## Proof observed
`node --test tests/govkit/text-limits.test.mjs` ran, 10 of 10 passed, new cases included.
passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: kit-text-changes-show-proof
action: execute
route: delivered
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: none needed
base: 130a60996
summary: The plan record gets a Kit text proof section, due when the project keeps a size list.
task: 2
outcome: done
worker: tasks-20261209124141 · claude-bridge/claude-sonnet-5-5

## Done
`plan.mjs`: condition `kit-text`, parseKitProof, kitProof in parsePlan; `records.mjs`, `inputs.mjs` (kitTextOf), `hand.mjs`, `action.mjs`, `record-cmd.mjs` pass the flag through; `govkit/records/plan.md`: new section with `When: kit-text`, and its opening prose removed to stay inside its size limit (`text-limits.txt` lowered for that file, 12204 to 11582). Tests added in `tests/govkit/plan.test.mjs`; the 27-ratings test updated.

## Proof observed
`node --test tests/govkit/plan.test.mjs` passed with the new cases; the whole `node --test tests/govkit/*.test.mjs` run gave 815 tests, all passed after the fixture fix noted below. `node govkit/bin/text-limits.mjs` shows every file within its limit.
passed

## Differs from the task
One existing fixture (`tests/govkit/complete-merge.test.mjs`, simpleWithLimits) needed a `Kit text proof: not applicable` section, since the section is now due in every plan of a project with a size list. Removing the opening prose of `records/plan.md` was needed to fit the size limit.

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
plan: kit-text-changes-show-proof
action: execute
route: delivered
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: none needed
base: 130a60996
summary: The plan check refuses a missing or wrong proof and the asks show the size growth.
task: 3
outcome: done
worker: tasks-20261209124141 · claude-bridge/claude-sonnet-5-5

## Done
`plan.mjs`: kitProofProblems (missing or not-applicable proof for named kit text, named file or folder part with no row, row on a non-kit-text file, bad Change, remove row not found), growthShown, and planShown/reviewedShown/askShown take the sizes. `action.mjs`: kitProofOf works out sizes from the default branch; checkPlanWritten passes them and lists them in its output. `record-cmd.mjs`: record submit runs the same check. Tests added to `tests/govkit/plan.test.mjs`.

## Proof observed
`node --test tests/govkit/plan.test.mjs` passed (177 tests), the new kit text proof cases run; the full suite passed (815).
passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: kit-text-changes-show-proof
action: execute
route: delivered
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: none needed
base: 130a60996
summary: Sessions of a plan that names kit text are given the kit-text requirements once, under a heading that says why.
task: 4
outcome: done
worker: tasks-20261209124141 · claude-bridge/claude-sonnet-5-5

## Done
`inputs.mjs`: namesKitText and kitTextBlock, added to the planning/open inputs and to the review and execute inputs; `hand.mjs`: the same block in the review packets and the task packets, not when an item already touches kit-text. `tests/govkit/hand-packets.test.mjs`: 3 new tests (task packets, review packet, plan naming no kit text).

## Proof observed
`node --test tests/govkit/hand-packets.test.mjs` passed with the new cases run; the full suite passed (815).
passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: kit-text-changes-show-proof
action: execute
route: delivered
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: none needed
base: 130a60996
summary: The three local kit-text rules are out of govkit.yaml, and the placement guide and the trace say what the kit now asks for, checks and serves.
task: 5
outcome: done
worker: tasks-20261209130136 · claude-bridge/claude-fable-5-2

## Done
- 5.1 `govkit.yaml`: the three rules under `actions` (planning, plan-review, delivery-review) are removed. Nothing was left under `actions`, so the key and its comment line went too.
- 5.2 `govkit/docs/placement.md`, "A change that edits the kit" · reader: whoever edits kit text in this repository · kind: policy · point: the proof now lives in the plan's "Kit text proof" section, one row per sentence added or removed; the plan check refuses the plan while the proof is missing or a named file has no row; the owner's ask shows each file's size before and after; and the kit gives the `kit-text` requirements to every session of such a plan. The bullet "A placement table" is replaced by "The proof" and "The requirements are given"; "Both reviews check each row" and the other bullets are unchanged. The requirement's text is not restated.
- 5.3 `govkit/trace.md`, section `kit-text` · reader: whoever checks which part serves which requirement · kind: policy · the row "Kit text is placed by its principles" no longer names the local rules in `govkit.yaml`; two rows are added, "A change to kit text proves each sentence's place" (the section in `records/plan.md`, the trigger, the plan check, the sizes, the growth in the ask, the reviewers' test, the tests) and "Whoever changes kit text is given its requirements" (`namesKitText`, `kitTextBlock`, `inputsBlock`, `tasksInputs`, `reviewInputs`, the packet test). Each name was checked against the code in the worktree.
- `govkit/design.md` was read and needs no change: it names no local rule and no placement table.

## Proof observed
`node govkit/bin/check-cards.mjs` exited 0 ("6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems"), and `grep -c "placement guide" govkit.yaml` printed 0. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] `govkit/design.md`, "How guidance is delivered", still says guidance is bound by "the two requirements" of `kit-text` and names them; once this change's two requirements are added there are four. The task lists the file under Read only, so it was left as it is · evidence: `govkit/design.md:228-234`
- [note] The two new trace rows name requirements that `capabilities/kit-text.md` in the worktree does not hold yet; they match once the item's requirements are added · evidence: `govkit/trace.md`, section `kit-text`; `capabilities/kit-text.md`

---

entry: 10
kind: delivery-review
record: plan-ledger
plan: kit-text-changes-show-proof
action: delivery-review
route: passed
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: none needed
base: aa0994ab0
summary: All five tasks are delivered as planned; the proof of kit text, its check, the growth in the asks and the served requirements are in the code and tested; notes only, no open finding
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test tests/govkit/text-limits.test.mjs` · exit 0 · 0.2 s
    # Subtest: kit text: a removal not found in its file is listed and takes nothing off
    ok 10 - kit text: a removal not found in its file is listed and takes nothing off
      ---
      duration_ms: 1.202327
      type: 'test'
      ...
    1..10
    # tests 10
    # suites 0
    # pass 10
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 192.626464
- task 2 · `node --test tests/govkit/plan.test.mjs tests/govkit/text-limits.test.mjs tests/govkit/record.test.mjs tests/govkit/open.test.mjs` · exit 0 · 43.3 s
    # Subtest: kit text: a removal not found in its file is listed and takes nothing off
    ok 242 - kit text: a removal not found in its file is listed and takes nothing off
      ---
      duration_ms: 1.178487
      type: 'test'
      ...
    1..242
    # tests 242
    # suites 0
    # pass 242
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 43184.354937
- task 3 · `node --test tests/govkit/plan.test.mjs` · exit 0 · 2.2 s
    # Subtest: kit text proof: the asks show each file's size before and after, the total growth and each sentence removed, and none for a plan with no rows
    ok 177 - kit text proof: the asks show each file's size before and after, the total growth and each sentence removed, and none for a plan with no rows
      ---
      duration_ms: 1.355487
      type: 'test'
      ...
    1..177
    # tests 177
    # suites 0
    # pass 177
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2107.444602
- task 4 · `node --test tests/govkit/hand-packets.test.mjs` · exit 0 · 94.4 s
    # Subtest: B packet kit text: a plan that names no kit text, in a project with a size list, gets no kit-text requirements
    ok 54 - B packet kit text: a plan that names no kit text, in a project with a size list, gets no kit-text requirements
      ---
      duration_ms: 1700.518832
      type: 'test'
      ...
    1..54
    # tests 54
    # suites 0
    # pass 54
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 94381.79235
- task 5 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.2 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems
- task 5 · `grep -c "placement guide" govkit.yaml` · exit 1 · 0 s
    0

## Mechanical check
- Size: 16 files changed, +360 -83 lines
- Changed, and no step or Read line names it: tests/govkit/complete-merge.test.mjs
- Named by a step, and not changed: none
- Evidence that differs from the task: task 2 (entry 6): One existing fixture (`tests/govkit/complete-merge.test.mjs`, simpleWithLimits) needed a `Kit text proof: not applicable` section, since the section is now due in every plan of a project with a size list. Removing the opening prose of `records/plan.md` was needed to fit the size limit.
- Open or note findings in the evidence: 9.1 [note] `govkit/design.md`, "How guidance is delivered", still says guidance is bound by "the two requirements" of `kit-text` and names them; once this change's two requirements are added there are four. The task lists the file under Read only, so it was left as it is · evidence: `govkit/design.md:228-234`, 9.2 [note] The two new trace rows name requirements that `capabilities/kit-text.md` in the worktree does not hold yet; they match once the item's requirements are added · evidence: `govkit/trace.md`, section `kit-text`; `capabilities/kit-text.md`
- Project check: `node --test tests/govkit/*.test.mjs` passed · 311.1 s (expected 300 s)
- Ran long: the project's check took 311.1 s (expected 300 s); it passed, and a follow-up is offered
- Proof lines: task 1 69156ddb9c5b; task 2 f9d11127a510; task 3 643e435c6dcf; task 4 92bf48380523; task 5 9395ee6b533d
- Checked on: code 357ffcfe20790504a6a74f5e42f3dcf9e24f68dc · default branch bce831416d3042203927445f54023324ed493b47 · project check passed
flags: proof failed, task 5; unplanned file (1); differs from the task, task 2

## What was read and what the check flagged?
I read the mechanical check, the plan (Meaning, Kit text proof, Tests, Documentation and tasks 1 to 5), evidence entries 5 to 9, the changed-files list, research 113, and the whole diff 130a60996..aa0994ab0 (HEAD is aa0994ab0, so nothing changed since). The check flagged three things:
- "proof failed, task 5": the second proof, `grep -c "placement guide" govkit.yaml`, exits 1 because grep exits 1 when it counts nothing; it printed 0, which is what the proof asks for. The plan's own proof was badly chosen; the outcome it names was observed. A note below.
- "unplanned file (1)": `tests/govkit/complete-merge.test.mjs`, explained under "Did anything unplanned change?".
- "differs from the task, task 2": the same fixture, and the removal of the template's opening prose, which the plan itself asked for in step 2.6 and in its proof rows, so this is not a difference from the plan.
The two notes in entry 9 (design.md's "two requirements", trace rows that name requirements not yet in `capabilities/kit-text.md`) are judged under the scenarios and findings. The project check passed in 311.1 s, just over its expected 300 s; the check offers its own follow-up.

## Is each task delivered as planned?
- Task 1: `text-size.mjs` adds `isKitText` (a `.md` file under `govkit/<FOLDERS>/`, the same list `measure` reads), `isKitTextFolder` (`govkit`, a text folder, or a folder inside one), `keepsSizeList` (`LIST_PATH` under the repository root) and `proofSizes` (before from the default-branch text, add rows by their bytes with `\|` read as a pipe, remove rows found by `squash`/`findSpan` ignoring line breaks, `> ` marks and repeated spaces, `first … last` spans, and not-found rows listed and taking nothing off). Matches 1.1 and 1.2; the tests in 1.3 are present and the proof passed (10 of 10).
- Task 2: `plan.mjs` adds `kit-text` to `CONDITIONS`, threads `kitText` through `follows` and `holdsOf`, and parses `kitProof`; `plan.mjs` does not import `text-size.mjs`, as 2.1 asks. `records.mjs` `dueOf`/`dueBlocksOf` take the flag, default false. `action.mjs`, `inputs.mjs` (`kitTextOf`, `holdsFor`), `hand.mjs` and `record-cmd.mjs` pass `kitTextOf(repo)`, read from the project's repository, never the kit folder (2.2). The template gains the section after "What changes where" with `When: kit-text` and exactly the sentences the proof rows give; the opening prose from "Which sections are due" to "outside its item." is gone (2.6). `text-limits.txt` lowers `records/plan.md` 12204 → 11582, no limit raised (2.7). The draft test in 2.8 is present. Proof passed (242 of 242).
- Task 3: `kitProofProblems` refuses, naming the file: proof missing or "not applicable" when kit text is named; a named file with no row; a folder part with no row on a file inside it; a row on a non-kit-text file; a Change other than add/remove; a remove row not found. `growthShown` gives the block (total, each file before and planned after, each sentence removed with its bytes), added to `planShown`, `reviewedShown` and `askShown`. `kitProofOf` in `action.mjs` reads each row's file on the default branch and is passed to `checkPlanWritten` (whose notes list the sizes), to every ask and to its fingerprint (`printOf`, `openRun`), so the ask stays consistent with what was checked. `record submit` (`analysePlan`) runs the same check (3.4). Proof passed (177).
- Task 4: `namesKitText` and `kitTextBlock` in `inputs.mjs` give the kit-text requirements from the default branch under "Kit text requirements (this plan changes kit text)", only where a size list is kept, the plan names kit text and no item already belongs to kit-text. They are added in `inputsBlock` for planning once a plan exists and for plan review, execute and delivery review (after Requirements now), and in `hand.mjs` to the task packets and review packets. Proof passed (54, the three new cases included).
- Task 5: the three rules and the `actions` key are gone from `govkit.yaml`; `placement.md` replaces "A placement table" with "The proof" and "The requirements are given", true to the code; `trace.md` drops the local rules and adds two rows whose names (`isKitText`, `kitProofProblems`, `growthShown`, `kitTextBlock`, `tasksInputs`, `reviewInputs` and the rest) exist in the code as named. `check-cards.mjs` passed; the grep printed 0 (see above).

## Did anything unplanned change?
One file no step names: `tests/govkit/complete-merge.test.mjs`, one line in the `simpleWithLimits` fixture adding "Kit text proof: not applicable". That fixture keeps a size list, so the section is now due in its plan, exactly as the plan's decision "When the proof section is drafted" says; without it the existing test would fail for a reason the change itself causes. It lies under `tests/govkit/`, which Parts affected lists. Every other hunk is inside its task. `plans/kit-text-changes-show-proof/ledger.md` is the change's own ledger.

Within the item, its parts, its ratings and every requirement it did not name:
1. The result is what the item asks for: the proof section with per-sentence rows, the sizes worked out by the kit, the refusal by the plan check, the growth in the ask, the requirements given to every session of a plan that names kit text whatever its capability, and the local rules replaced. Nothing it lists as not included was built: rows are not judged by command, printed messages have no proof, and no general project setting was added.
2. Every task and part serves the item. `govkit/records/plan.md`'s removed prose is the plan's way to pay for the added section, named in its proof rows; the item asks that growth be paid for.
3. Every changed file is in Parts affected (the fixture under `tests/govkit/`). `capabilities/kit-text.md` is listed but not changed by a task; the kit writes an item's requirements into it at completion (`complete.mjs`), as for every item. The ratings hold: middle risk, middle openness, high reach; nothing raised them. No other requirement is made untrue: plans in projects without `govkit/text-limits.txt` (every installed project and every test fixture without one) get no new section, input or refusal, as the passing suite shows; `design.md`'s sentence naming "the two requirements" of kit-text is narrower than the capability will be after the merge, but it says what binds placement and size, which stays true (a note).

## Was every action taken covered by an approval?
Compared: the "Actions that needed a yes" of entries 5 to 9 (each "none"), every task's "Actions: none", and the plan's "Actions that need a yes" ("none: the work runs on this host and merges under the project's publishing setting"). None taken; nothing to cover.

## Were the planned tests and documents made?
- Tests: kit text paths and sizes (task 1, `text-limits.test.mjs`); the section drafted and due only with a size list (task 2, `plan.test.mjs`); the refusals and a passing plan (task 3, `plan.test.mjs`); the growth block in the ask with a removed sentence (task 3); the requirements in the task and review packets of a plan under another capability and absent for a plan naming no kit text (task 4, `hand-packets.test.mjs`). All written and run in the proofs. The `govkit start` inputs path (`inputsBlock`) has no case of its own; the Tests section planned only the packet fixtures, so it is as planned (a note).
- Documents: `placement.md` "A change that edits the kit" makes its planned point to whoever edits kit text, and is true of the code. `trace.md` makes its point to whoever checks which part serves which requirement; its names are true of the code, and its two new rows match the requirements once completion adds them.

## Is each scenario shown by evidence?
- A plan that edits a card: the template section and `kitProofProblems` require a row per file; `proofSizes` and `sizesLine` fill each file's size before and after and the total; tests in `text-limits.test.mjs` and `plan.test.mjs`. Shown.
- The proof is missing: refused naming the file, missing or "not applicable", and a named file with no row; `plan.test.mjs` cases. Shown.
- The owner is asked: `growthShown` in all three asks, test in `plan.test.mjs`; confirmed by the owner.
  To check: at the ask on the next plan that edits a card, rule, template or standard, a block "What this does to the size of kit text" lists the total bytes now and planned, each file with its size now and planned, and under "Removed to pay for it" each sentence removed with its bytes.
- The reviews: the reviewers are given the kit-text requirements through the served block (and Requirements now when an item is kit-text, as this review was), and `placement.md` says both reviews check each row. Shown by the code and the packet tests; the judgment itself is the reviewers', as the item says. This review checked this plan's rows: the added template lines are guidance and the `When:` line a command reads, both in a record template where the principles put them; the removed prose was shown to no agent (research 110); the total change is −622 bytes.
- A plan filed under another capability: `kitTextBlock` in `inputsBlock`, `tasksInputs` and `reviewInputs`; `hand-packets.test.mjs` cases for the task and review packets. Shown.
- A plan that changes no kit text: `namesKitText` false gives no block; the `hand-packets.test.mjs` case "a plan that names no kit text … gets no kit-text requirements". Shown.

## What could be improved
- A task proof that passes by printing 0 from `grep -c` is reported by the mechanical check as failed, since grep exits 1 · why: a passing proof read as "proof failed" costs each reviewer time and hides a real failure among false ones · seen: task 5's proof, flagged "proof failed, task 5" in this change's mechanical check · for: planning
- `govkit/design.md`, "How guidance is delivered", names only the two older requirements of kit-text as binding · why: once this change merges, the capability holds four, and the explanation no longer lists what binds kit text · seen: `govkit/design.md:228-231`, entry 9's note · for: kit-text

## Findings
- [note] Task 5's proof `grep -c "placement guide" govkit.yaml` printed 0 as planned but exits 1, so the check flags it as failed; the outcome is met · evidence: mechanical check, task 5
- [note] The served kit-text block in the `govkit start` inputs (`inputsBlock`) has no test of its own; only the packets are tested, as the Tests section planned · evidence: `govkit/bin/lib/inputs.mjs` `inputsBlock`; `tests/govkit/hand-packets.test.mjs`
- [note] `govkit/design.md` names "the two requirements" of kit-text; still true for placement and size, but not the full list after the merge (offered as a follow-up) · evidence: `govkit/design.md:228-231`

---

entry: 11
kind: completion
record: plan-ledger
plan: kit-text-changes-show-proof
action: completion
route: not accepted
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: 1
base: 841327459
summary: not accepted: When a plan names a card, rule, record template or standard in its parts or tasks, the kit treats it as a kit-text change, whatever capability its
outcome: not accepted

## Scenarios
- kit-text-changes-show-proof · A change to kit text proves each sentence's place · A plan that edits a card: confirmed by proof · accepted on the proof: `node --test tests/govkit/text-limits.test.mjs` passes, with the new cases run.
- kit-text-changes-show-proof · A change to kit text proves each sentence's place · The proof is missing: confirmed by proof · accepted on the proof: `node --test tests/govkit/text-limits.test.mjs` passes, with the new cases run.
- kit-text-changes-show-proof · A change to kit text proves each sentence's place · The owner is asked: confirmed by owner · observed: "I don't really know what a bite means, so it could be better to maybe say number of words or and/or a percent in the gross of the total. Size."
- kit-text-changes-show-proof · A change to kit text proves each sentence's place · The reviews: confirmed by proof · accepted on the proof: `node --test tests/govkit/text-limits.test.mjs` passes, with the new cases run.
- kit-text-changes-show-proof · Whoever changes kit text is given its requirements · A plan filed under another capability: confirmed by proof · accepted on the proof: `node --test tests/govkit/text-limits.test.mjs` passes, with the new cases run.
- kit-text-changes-show-proof · Whoever changes kit text is given its requirements · A plan that changes no kit text: confirmed by proof · accepted on the proof: `node --test tests/govkit/text-limits.test.mjs` passes, with the new cases run.

## Waived
none

## Follow-ups raised
none

## Not accepted
none

## Integrated
none: not integrated.

---

entry: 12
kind: approval
record: plan-ledger
plan: kit-text-changes-show-proof
action: planning
route: plan written
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: Yes
base: af9097c47
summary: When a plan names a card, rule, record template or standard in its parts or tasks, the kit treats it as a kit-text change, whatever capability its items belong 
approved: revised meaning
re-check: in context: the owner's reason for not accepting, in completion entry 11 (sizes in words and percent, not bytes)
checked: 2026-12-09T13:24:35.169Z
recorded: 2026-12-09T13:25:36.342Z

## Approved
The Meaning part of plans/kit-text-changes-show-proof/plan.md as checked (fingerprint e8a99fe7a15b).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the kit itself decide that a plan changes kit text and serve the requirements, or should this go through a general project setting of rules served by the files a plan touches, as you suggested?**

- Recommended: The kit decides, from the files it already measures for the size limits, and adds the kit-text requirements to the inputs and to the worker packets.
- Other options, not recommended: A general project setting (paths to the rules or requirements served): more to build and document for one user today. It is offered as a follow-up for when a project needs its own rules served by file.
- Why: Kit text exists only in this repository, so a general setting would have one user. The proof has to be refused by the plan check, which is the kit's code either way. Rules in the project's settings do not reach fresh reviewers or task workers today, so a setting would need that fixed too. Rules keyed to files are advice in every tool looked at (research 113); here the kit both serves the text and refuses the plan.

### How it will be built

- When a plan names a card, rule, record template or standard in its parts or tasks, the kit treats it as a kit-text change, whatever capability its items belong to.
- For such a plan the kit gives the kit-text requirements to the planner, the task workers, the plan reviewer and the delivery reviewer, with the rest of their inputs.
- Every plan drafted in this repository has a new section, "Kit text proof": one row per sentence added or removed, saying where the principles put it and why no command or record can hold it.
- The plan check refuses a kit-text plan whose proof is missing, or that changes a kit text file with no row, and names the file.
- Each row holds the sentence's exact text, and the kit refuses a removal it cannot find in the file; from the rows it works out each file's planned size, and your ask shows it in words and as a percent: all kit text now and after with its change, each file's words before and after, and the sentences removed to pay for it with their words; the size limits stay in bytes, out of your sight.
- The three local rules in this repository's settings that ask for the proof in words are removed, as the kit now does their job.
- Not included: checking the proof's judgments by command (the reviewers judge them), and a general setting for other projects to serve their own rules by file.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Trigger | the plan's parts and task steps | a path under the kit's cards, rules, records, standards or preamble, or a folder above them such as `govkit/`, makes it a kit-text plan; only a repository holding `govkit/text-limits.txt` has one |
| Served requirements | inputs of planning, plan review, execute, delivery review; review and task packets | a block "Kit text (this plan changes it)" with the kit-text requirements, left out when an item already belongs to kit-text |
| Proof section | plan template, Meaning | table: File, Change (add or remove), Sentence, Place, Why; drafted in every plan of a project with a size list, answered "not applicable" when no kit text changes |
| Plan check | plan check | refuses: the section missing or "not applicable" on a kit-text plan; a kit text file in parts or steps with no row; a row on a file that is not kit text; a remove row whose text is not in the file on the default branch |
| Sizes and ask | plan check output and the three asks | the ask: all kit text on the default branch in words, now and planned after, with the change as a percent; per file the same; each remove row (file, sentence, words); the check's output keeps bytes |
| Local rules | `govkit.yaml` | the three kit-text rules removed |

### Simpler alternatives considered

- Keep the three local rules and only add the plan check: the rules never reach the fresh reviewers or the task workers (they are not in the packets), and they reach no plan of another capability in a way the kit checks; this is what failed nine times.
- Serve the requirements only through the items' capabilities, as now: the nine plans that changed kit text belonged to other capabilities, so they would still get nothing.
- Let the kit check the sizes but not ask for rows per sentence: the size limit already stops growth; only the rows let a reviewer tell a needed sentence from a misplaced one.

### Risks and assumptions

- Assumes: every task step names its file, so the kit text a plan changes is known from its parts and steps (checked: research 113, the plan check already refuses a step outside the parts).
- Assumes: only this repository keeps a size list for kit text, so installed projects see no new section and no new inputs (checked: research 113, `text-size.mjs` reads `govkit/text-limits.txt`, which installs do not hold).
- Risk: the planned size differs from the real size after the build (line breaks, wording changed during the build) → the ask calls it planned, the size limits at completion still hold the real size, and the delivery reviewer compares the rows with the diff.
- Risk: a plan check that wrongly refuses a plan → it shows at once, names the file, and the trigger is one function with its own tests.
- Risk: the served requirements make every kit-text start longer → only the kit-text requirements are added, about 4 KB once this item's are in, and only to plans that change kit text.

### The ratings

- Risk: middle: a wrong trigger would refuse good plans or miss kit text, but it shows at the next plan check and is undone by a revert.
- Openness: middle: how the principles reach the sessions has two workable answers, a check the kit owns or a general project setting.
- Reach: high: the plan check, the asks, the start inputs and the worker packets, which every plan passes through, with the plan template, seven dependent code parts, the settings and two documents.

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
- At acceptance the owner did not accept the size block in bytes: "I don't really know what a bite means, so it could be better to maybe say number of words or and/or a percent in the gross of the total. Size." (completion entry 11, observed line), and chose to fix it in this change.
- The summary, the table row "Sizes and ask", the Decision "How sizes are worked out" and the Tests row on the ask now say the ask shows words and a percent of all kit text, not bytes; the limits stay in bytes.
- New task 6 counts words beside bytes and shows them in the ask.

## Follow-ups read
- widen-the-item-kit-text-changes-show-pro-20261209 · Widen the item kit-text-changes-show-proof: whenever a plan's tasks touch kit text, the kit prints the kit-text principles to the planner, the plan reviewer and the delivery reviewer, whatever capability the change is filed under (open when the Meaning was checked)
- this-repository-s-own-rules-in-govkit-ya-20261209 · This repository's own rules in `govkit.yaml` for plan-review and delivery-review still tell the reviewers to check kit text "against the placement guide", which no longer states the principles (open when the Meaning was checked)

---

entry: 13
kind: plan-review
record: plan-ledger
plan: kit-text-changes-show-proof
action: plan-review
route: passed
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: none needed
base: bce831416
summary: Recheck in context of the owner's reason for not accepting: words and percent replace bytes in the ask, by new task 6; no new finding
reviewer: same context · claude-opus-5-5
level: challenge
meaning-unchanged: yes


## What was corrected
The owner did not accept the size block in bytes (completion entry 11, observed line). The summary bullet, the row "Sizes and ask", the Decision "How sizes are worked out" and the Tests row on the ask now say the ask shows words and a percent of all kit text; new task 6 adds the words beside the bytes (text-size.mjs), gives the words of all kit text on the default branch (action.mjs), shows them in the growth block with no bytes (plan.mjs), and tests both.

## Checked against
The owner's words in completion entry 11 and the revised plan at commit b961e1d95: the summary, What changes where, the Decision on sizes, Tests, and task 6 against tasks 1.2, 3.2 and 3.3 it builds on. The limits and the check's output for the planner stay in bytes, so the size list and its tests are untouched. Task 6 changes no kit text, so the Kit text proof needs no new row.

## Findings
none

---

entry: 14
kind: evidence
record: plan-ledger
plan: kit-text-changes-show-proof
action: execute
route: delivered
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: none needed
base: 0bec3f1cb
summary: Task 6 done: the proof sizes now give words (per file, per removal, total, and all kit text on the default branch), and the ask shows words and a percent with no bytes.
task: 6
outcome: done
worker: tasks-20261209132559 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/text-size.mjs`: new `wordsOf` (runs between whitespace). `proofSizes(rows, texts, allWords?)` now also gives `wordsBefore/wordsAfter/wordsChange` on each file and on the total, `words` on each removed row (counted on the squashed text, so quote marks `>` at line starts are not counted), and `kit: {wordsBefore, wordsAfter, wordsChange}` when `allWords` is given. Bytes fields unchanged.
- `govkit/bin/lib/action.mjs`: `kitProofOf` sums `wordsOf` over every file under `govkit` at the default ref that `isKitText` accepts, and passes it to `proofSizes`. The check's output line (`sizesLine`) still shows bytes.
- `govkit/bin/lib/plan.mjs`: `growthShown` shows all kit text in words now and planned with change in words and percent (one decimal), each file the same, each removed sentence with its words; no bytes. Without `kit` it falls back to the total of the named files.
- `tests/govkit/text-limits.test.mjs`: new words test (file, removal, whole kit text, no `kit` without allWords, quote marks); the existing proof test now compares the bytes fields it always checked.
- `tests/govkit/plan.test.mjs`: the growth-block test now asserts words and percent and that "bytes" appears nowhere.

## Proof observed
`node --test tests/govkit/text-limits.test.mjs tests/govkit/plan.test.mjs`: 188 tests, 188 pass, 0 fail, new cases included. passed

## Differs from the task
No. One detail: the percent shows "new" when a file has no words now, and the quote marks `>` in a file count as words when a file is counted (runs between spaces), but not inside a removed sentence's count.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] 6. `kitProofOf` reads every kit text file at the default ref (about 100 file reads) on each call; the ask and the check call it several times per command. Harmless now; cache it if the commands slow down · evidence: `govkit/bin/lib/action.mjs` `kitProofOf`

---

entry: 15
kind: delivery-review
record: plan-ledger
plan: kit-text-changes-show-proof
action: delivery-review
route: passed
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: none needed
base: ea830de02
summary: Task 6 delivered as planned: the ask now shows all kit text, each file and each removed sentence in words with a percent and no bytes, while the check output and the limits keep bytes; proof and project check passed; two notes, no open finding.
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 6 · `node --test tests/govkit/text-limits.test.mjs tests/govkit/plan.test.mjs` · exit 0 · 2 s
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 188 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.977326
      type: 'test'
      ...
    1..188
    # tests 188
    # suites 0
    # pass 188
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1933.928306

## Mechanical check
- Size: 5 files changed, +48 -23 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 6 (entry 14): No. One detail: the percent shows "new" when a file has no words now, and the quote marks `>` in a file count as words when a file is counted (runs between spaces), but not inside a removed sentence's count.
- Open or note findings in the evidence: 14.1 [note] 6. `kitProofOf` reads every kit text file at the default ref (about 100 file reads) on each call; the ask and the check call it several times per command. Harmless now; cache it if the commands slow down · evidence: `govkit/bin/lib/action.mjs` `kitProofOf`
- Project check: `node --test tests/govkit/*.test.mjs` passed · 314.2 s (expected 300 s)
- Ran long: the project's check took 314.2 s (expected 300 s); it passed, and a follow-up is offered
- Proof lines: task 6 4ab476aadbd7
- Checked on: code 9ae557de54bc8965e2389ea69a22b9c7202e512b · default branch bce831416d3042203927445f54023324ed493b47 · project check passed
flags: differs from the task, task 6

## What was read and what the check flagged?
Read the packet's mechanical check (task 6 proof exit 0, 188 pass; project check passed at 314.2 s, over the expected 300 s), the changed Meaning (the summary bullet, the Sizes-and-ask row and the "How sizes are worked out" choice), the plan at HEAD (task 6, Tests, Parts affected, Actions that need a yes, How each scenario is shown), evidence entry 14, the diff aa0994ab0..ea830de02 and the changed-file list. I also read `listAt` (git-store.mjs), `squash` and `isKitText` (text-size.mjs), and the callers of `kitProofOf` and `growthShown`.
The check flagged task 6 as differing from the task: the percent shows "new" for a file with no words, and `>` quote marks count as words in a file's count but not in a removed sentence's count. It also listed the evidence note 14.1, which says `kitProofOf` reads every kit text file on each call, and the project check running long.

## Is each task delivered as planned?
Tasks 1 to 5: unchanged since entry 10.
Task 6: delivered as planned.
- 6.1: `wordsOf` counts runs between whitespace. `proofSizes` adds `wordsBefore`, `wordsAfter` and `wordsChange` per file and on the total, `words` on each removed row, and `kit` when given the optional `allWords`. The bytes fields are unchanged.
- 6.2: `kitProofOf` runs `listAt(repo, ref, 'govkit')` (a recursive `ls-tree`, full paths), filters it with `isKitText`, sums `wordsOf` and passes the total in.
- 6.3: `growthShown` shows all kit text, then each file, in words with the change in words and a one-decimal percent (the regex pads whole numbers to ".0"). Each removed sentence is shown with its words, and the block has no bytes. `sizesLine` (the check's output) still shows bytes, as planned. With no `kit`, the block falls back to the named files' total; every caller goes through `kitProofOf`, so it always has one.
- 6.4 and 6.5: written as planned (see the tests section).
Proof: `node --test tests/govkit/text-limits.test.mjs tests/govkit/plan.test.mjs`, exit 0, 188 pass, the new case included; the project check passed.
The flagged difference is small:
- "new" for a file with no words before: the plan names no percent for a size of 0, so this is a reasonable reading.
- The `>` asymmetry: the Meaning counts words as runs between spaces, so a file's count includes `>` markers. A removal is counted on the squashed text, which drops them. When a removed span crosses quoted lines in a template, the planned-after word count is slightly too high (one word per `>` line). This is a note, not a defect against the Meaning.

## Did anything unplanned change?
Since entry 10, only the five files that task 6 names changed (the mechanical check reports none unnamed), besides the plan and ledger records. Each change stays inside task 6.
`tests/govkit/complete-merge.test.mjs` (no task) is unchanged since entry 10.
Scope against the item:
1. The item asks that the ask show the total growth, the files with their sizes, and what was removed. It does not name a unit, so words with a percent satisfy it, and the changed Meaning records the owner's choice of words. Nothing listed as not included was built.
2. Task 6 touches only parts already listed (text-size.mjs, plan.mjs, action.mjs, tests/govkit/), and the item calls for it through the ask scenario.
3. Every changed file is in Parts affected. The ratings are unchanged: this is display code in existing functions with in-memory tests. The limits and the completion size check stay in bytes, so the requirement "Growth needs the owner's yes" (old and new size) is untouched. No other requirement is made untrue.

## Was every action taken covered by an approval?
Compared: entry 14's "Actions that needed a yes" (none), task 6's "Actions: none", and the plan's "Actions that need a yes" (none). No owner yes was needed. None taken.

## Were the planned tests and documents made?
Tests: the Tests line for the ask (words and percent, all kit text and each file, words removed) is in `tests/govkit/plan.test.mjs`. It asserts the exact lines (−1.0% for all kit text, −18.2% for the file, 5 words removed) and that "bytes" appears nowhere.
The new case in `tests/govkit/text-limits.test.mjs` covers words per file, per removal, the whole of kit text, no `kit` without `allWords`, and quote marks in a removal. The existing proof-sizes test still checks its bytes fields. All ran in task 6's proof and in the project check.
Documents: unchanged since entry 10. Task 6 planned none, and words-not-bytes is visible to the owner only in the ask.

## Is each scenario shown by evidence?
Unchanged since entry 10, except the scenario "The owner is asked" (confirmed by the owner). It is shown by the plan.test.mjs growth-block case, which runs `planShown` and `reviewedShown` and gives all kit text and each file in words and percent, before and planned after, with the removed sentence and its words. The requirement's "sizes" is met in words.
To check: on the ask for this or any plan that edits kit text, look under "What this does to the size of kit text". You should see "All kit text: N words now, M words planned (±k words, ±x.x%)", one such line per file, and "Removed to pay for it" with each sentence's words, and no bytes anywhere.

## What could be improved
- Count a removal's words the same way as a file's (or drop `>` quote markers from both), so a removed quoted block does not leave the planned-after count slightly too high · why: the two counts disagree by one word per quoted line removed · seen: text-size.mjs `proofSizes` counts removals on `squash(cut).text` but files with `wordsOf(raw)` · for: kit-text

## Findings
- [note] A removed span's words are counted without `>` quote markers, while a file's words include them, so a removal across quoted template lines leaves the planned-after count slightly too high (one word per such line) · evidence: `govkit/bin/lib/text-size.mjs` `proofSizes`, the `remove` branch vs `wordsBefore`
- [note] The growth block's fallback with no `kit` (the total of the named files) is reached by no caller, since every caller goes through `kitProofOf`, which always passes all kit text · evidence: `govkit/bin/lib/plan.mjs` `growthShown`; `govkit/bin/lib/action.mjs` `kitProofOf`

---

entry: 16
kind: completion
record: plan-ledger
plan: kit-text-changes-show-proof
action: completion
route: accepted
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: Yes
base: a6753d6d4
summary: accepted: When a plan names a card, rule, record template or standard in its parts or tasks, the kit treats it as a kit-text change, whatever capability its ite
outcome: accepted

## Scenarios
- kit-text-changes-show-proof · A change to kit text proves each sentence's place · A plan that edits a card: confirmed by proof · accepted on the proof: `node --test tests/govkit/text-limits.test.mjs tests/govkit/plan.test.mjs` passes, with the sizes and the growth block cases run; the project's check passed (280.3 s).
- kit-text-changes-show-proof · A change to kit text proves each sentence's place · The proof is missing: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs` passes, with the four refusal cases run.
- kit-text-changes-show-proof · A change to kit text proves each sentence's place · The owner is asked: confirmed by owner · observed: shown the size block of this plan's ask in words and percent ("All kit text: 29532 words now, 29404 words planned (−128 words, −0.4%)", the file and the removed sentence with its words), the owner answered "Yes"; the earlier block in bytes was not accepted: "I don't really know what a bite means"
- kit-text-changes-show-proof · A change to kit text proves each sentence's place · The reviews: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs` passes: the review packet of a kit-text plan holds the kit-text requirements; both delivery reviews judged the proof rows.
- kit-text-changes-show-proof · Whoever changes kit text is given its requirements · A plan filed under another capability: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs` passes: a plan under another capability that names a card gets the requirements in its review and task packets.
- kit-text-changes-show-proof · Whoever changes kit text is given its requirements · A plan that changes no kit text: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs` passes: a plan that names no kit text gets no extra block.

## Waived
none

## Follow-ups raised
none

## Not accepted
none

## Integrated
- Merged: a6753d6d4 (change/kit-text-changes-show-proof) into main
- kit-text: added R3 · A change to kit text proves each sentence's place
- kit-text: added R4 · Whoever changes kit text is given its requirements
- Items delivered: kit-text-changes-show-proof
