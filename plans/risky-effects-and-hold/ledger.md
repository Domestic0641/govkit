# Plan ledger: risky-effects-and-hold

---

entry: 1
kind: approval
record: plan-ledger
plan: risky-effects-and-hold
action: planning
route: plan written
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: approve.
base: ee6aa1001
summary: The always-on rules gain the six-line list of actions that always need your yes; a project adds its own in its own rules file, and cannot remove one.
approved: meaning
checked: 2026-12-07T19:26:07.248Z
recorded: 2026-12-07T19:29:27.039Z

## Approved
The Meaning part of plans/risky-effects-and-hold/plan.md as checked (fingerprint b434f6ef0dfe).
## Shown to the owner
### How it will be built

- The always-on rules gain the six-line list of actions that always need your yes; a project adds its own in its own rules file, and cannot remove one.
- Every plan gets a section naming each such action the work needs, or "none"; it is part of what you approve, so changing it later needs your yes again.
- Every plan ask, simple work included, shows those actions as a numbered block, says only they are taken, and ends with one recommended choice (approve and begin) and the others (approve and hold, revise, withdraw), as in the sample you chose.
- An action on the list that the plan did not name stops the worker before it; you are asked about that one action, and your yes is recorded with it.
- Each task's record says which listed actions were taken; the review of the delivery compares them with what you approved, and the report that ends simple work lists them.
- A new command holds approved work on your word and releases it on your word; held work is planned and reviewed, then waits, and the kit's status shows it as held.
- Not included: technically blocking an agent, the host's Windows approval prompt, and anything about which model each role uses.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Plan | new Meaning section "Actions that need a yes" | one line per action: what, where, why; or "none" with the reason |
| Plan ask | before "If you say yes" | "### Actions that need your yes", numbered, or "None: …" |
| Plan ask | the end | "### Your choice": approve and begin (recommended), approve and hold, revise, withdraw; "Say yes to approve and begin." |
| Hold | `govkit hold <plan> --owner "<words>"`, `govkit hold <plan> go --owner "<words>"` | a commit on the change's branch with the owner's words; while held, next says held and execute and the tasks hand refuse |
| Evidence | new section "Actions that needed a yes" | each listed action taken, or "none" |
| Always rules | rule 1 | the six-line list; a project's additions under a named heading in its own rules file |

### Simpler alternatives considered

- Prose only (cards and rules, no section, no ask block, no command): cheapest, but you would not see the actions in the ask, nothing would make the plan name them, and a hold would live only in a conversation that can be lost.
- Hold as an owner instruction in the conversation only, without a command: no code, but a new session reads the repository, not the conversation, and would start building held work.
- Project additions in `govkit.yaml`: a setting the command could read, but nothing in the command needs the list (the ask is composed from the plan's own section), so it would add a parser key and fixtures for no added guarantee.

### Risks and assumptions

- Assumes: every path to building asks what comes next, so one check there stops them all; the report confirmed start, route and the tasks hand, and the task reads the other guards and the launcher (not checked)
- Assumes: workers load the project's agent rules, where the list lives (checked: the worker card and the hand-over start sessions in the project's checkout, which loads them).
- Risk: an agent takes a listed action anyway, since nothing blocks it technically → the plan names it, the worker is told, the evidence records it and the review compares; a real block is its own work.
- Risk: the new ending breaks the tests that pin the ask's ending in about six files → those tests are changed in the same task as the ending.
- Risk: held work goes stale while it waits → nothing new: the review findings and a moved main are handled as today when it is released.

### The ratings

- Risk: high: it is the guard that keeps agents from live data, other projects, publishing and Windows hosts without a yes; a gap in it would not show until something was done that no one approved, in projects like dagster-etl
- Openness: high: the owner brought it as an open problem; what counts, where it is shown, how a hold works and what simple work does were each chosen among several ways
- Reach: high: it changes the ask every plan uses, the plan template every plan follows, what decides that building may start, the always-on rules every session loads, and four cards

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
first approval
## Follow-ups read
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-re-check-line-of-a-revised-meaning-n-20261207 · The re-check line of a revised meaning names what the revision adds beyond the review's findings (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: risky-effects-and-hold
action: plan-review
route: findings
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: none needed
base: 570e857dc
summary: The approach is sound and the ratings are right, but four things need fixing first: the new actions section is not protected from a wording-only change; task packets would not carry it, so the worker's stop cannot work; one research citation points at the wrong entry; and five scenarios marked "proof" have no test or check.
reviewer: independent · claude-bridge/claude-opus-5-5
level: challenge
meaning-unchanged: yes

## Read
Commit 570e857dc. The plan `plans/risky-effects-and-hold/plan.md` and its ledger (approval entry 1). The item risky-actions-need-a-yes, the purposes of authority and owner-approvals, and the requirements of both capabilities as they stand. Research #21 (old kit and outside tools), #25 and #26 (the repository survey for this item) and #23 on the records branch (`git show records:research.md`). Code: `govkit/bin/lib/plan.mjs` (MEANING_LABELS, meaningOf, approvedOf, parsePlan, checkPlan, planShown, askShown, simpleShown, PROTECTED/protectedChanges), `action.mjs` (nextOf, nextRun, startRun admission, autoStart, approvedMeaning, the `--unchanged` path at 744-761, checkPlanWritten), `hand.mjs` (handRun, tasksInputs 117-140, status 478-490), `level.mjs`, `launch.mjs` (callers of startWorker), `complete.mjs` simpleReport, `records.mjs` dueOf. Also `govkit/records/plan.md`, `govkit/rules/always.md`, `govkit/cards/execute.md`, `govkit/cards/planning.md` (options and withdraw), `govkit.yaml`, and `tests/govkit/hand-packets.test.mjs` 54-70.

## Do the tasks carry the whole meaning and nothing more?
Mostly. Each requirement has a task: the list and the stop (task 5), the plan section (1), the ask block and the choice (2), the hold (3), the record and the report (4). Every file a task changes is in Parts affected or a listed folder. The files and functions named exist. The proofs are one test file or one named pattern each, except that task 2's proof runs only `plan.test.mjs`, although steps 2.5 and 2.6 change `check-route.test.mjs` and `open.test.mjs` (see the notes). All tasks are handed to workers, which is right for high risk.
Gaps:
- The Decision says a change to the actions section after the yes needs a new yes. But no task adds the section to `PROTECTED` in `plan.mjs` (line 916), which `plan written --unchanged` checks. As written, the section could be changed as a wording change without the owner (see finding 1).
- The worker's stop (5.4) needs the plan's actions section in the task packet. `hand.mjs` `tasksInputs` (117-140) gives a worker only the Executive summary, the scenario rows for its tasks, and the What changes where or Decisions parts that a task's Realizes line names. Step 1.4 hedges with "if the packets carry it", and they do not. An action the owner approved later, recorded in a settled finding line, would not reach a re-handed worker either (see finding 2).
- The hold test (3.6) covers only a reviewed plan, not simple work (see finding 4).
- Step 1.2 has to work around `checkPlan`, which requires every section in `due` from the template (`plan.mjs` 685, `records.mjs` `dueOf`) whether or not `forAsk` is set. The new label also has to go into the fallback list used when `due` is null. A worker can work this out from the files named, but it is not stated (note).
- `nextOf` returning no action is read as "ended" in three places: `nextRun` (action.mjs 239), the refusal in `startRun` (354) and `status` (hand.mjs 487). Steps 3.2-3.4 cover next, start and status, so a held result needs its own field, not `ended` (note).

## Are the Tests and Documentation sections sound?
Tests: each line names the behaviour, the risk, why this test is the cheapest, and the task. The new `hold.test.mjs` on a fixture repository is justified, because a hold is a commit read from git. The existing render and framework tests cover the card edits. Gaps: no simple-path hold case, and no test or check for four other scenarios the plan marks "proof" (findings 4 and 5). `govkit.yaml` runs `tests/govkit/*.test.mjs`, so the new file joins the project's check without a settings change.
Documentation: two documents, each with its file, reader, kind and point. Both are right. One small omission: the project's own text in `AGENTS.md` ("What is where") lists every command, and `hold` will be missing from that list. AGENTS.md is in Parts affected only for its managed block (note).

## Are the stated risks true, and what was left out?
- "Every path to building asks what comes next": true for `start execute` (action.mjs 352), for `autoStart` (671, which goes through `start`), and for the refusal in `handRun` (262). It does not hold for `hand --unit tasks` when execute was already started, which is why step 3.4's own refusal is needed. That step is in the plan.
- The launcher: `startWorker` is called only from `hand.mjs` 327, so a worker for tasks cannot start except through `handRun`. Checked; step 3.7 only has to record this.
- Workers load the project's agent rules: plausible, as stated.
- The six tests that pin the ask's ending: confirmed. `check-route` has 8 places, `plan.test` 3 and `open.test` 2.
- Left out:
  - The PROTECTED gap (finding 1).
  - The packet gap (finding 2).
  - The gap between `open` and `hold`: the hold is a separate command run after `open`. On the simple path, `plan written` goes straight to execute, so if `hold` is skipped or the session is lost in between, the owner's "approve and hold" sits only in the approval words, which no command reads (see the note on the alternative).
- The research covers the repository surfaces. Checked against the code above, `hand.mjs` `tasksInputs` and `plan.mjs` `PROTECTED` were missed.

## Can the tasks deliver the meaning and serve the purposes?
Yes, once findings 1 and 2 are fixed. The section-plus-ask-plus-evidence design delivers the requirement that some actions always need the owner's yes. The trailer read in `nextOf`, plus the refusal in `hand`, delivers "Approved work can be held". The changed approval and stop requirements (owner-approvals R1 and R8) are carried by task 2 and by the card text in task 5. The authority requirements R1-R4 stay true: a later yes for one action is the owner's words naming it, and an approval still covers only what it names. Rule 5's "Say yes to <recommended>" stays true with "Say yes to approve and begin." The purposes are served: nothing listed happens without the owner's words, and the owner does not have to watch the work to catch a risky step.

## Is the research enough to judge the approach?
Enough. #21 gives the old kit's envelope and "plan only", and outside practice (a fixed always-ask list that a project adds to, applying only what was approved, and a gate apart from the plan). #26 gives the repository surfaces, the choke point in `nextOf`, and the cost in tests. Each Decision rests on one of them. One error: the Meaning cites "#23" for the repository survey, but #23 on the records branch is the report for profiles-follow-the-ratings. The survey is #26, answering question #25 (finding 3). No question that mattered was left unasked. #26's open points (the launcher, whether every guard goes through `nextOf`) are now checked above.

## Is there a better way the plan did not list?
- **Hold as a flag of `open`** (`govkit open … --approved "<words>" --hold`), with `govkit hold <plan> go` for the go-ahead. The yes and the hold would then be one commit, and an "approve and hold" could never be recorded without its hold. That matters most on the simple path, where `plan written` goes straight to execute. It costs one flag on an existing command, against a separate step the planning card must remember. Not listed. I recommend it but do not insist (note).
- **Project additions in `govkit.yaml`**: rightly rejected, since no command reads the list.
- **Prose only**: rightly rejected.
- What would make the approach fail: an agent that ignores the list (stated, accepted), and the two gaps in findings 1 and 2.

## Is the plan's level right?
- **Risk high:** agreed. It guards live data, other projects, publishing and Windows hosts. A miss is silent and may not be undone; the ratings rule puts these at high.
- **Openness high:** agreed. Where the list lives, where it is shown, how a hold is kept and how simple work is treated were each chosen among several workable ways. The owner's approved sample narrows only the ask's wording.
- **Reach high:** agreed. It changes every plan ask, the plan template, `nextOf` (used by next, start, route, hand and status), the always rules in every session and project, and four cards.
- **Path:** challenge-level review and a fresh delivery check follow, as the plan says.

## What could be improved
- A plan's "Research relied on" can cite an entry number that points at another item's research once the records are committed · why: this plan cites #23, which is the profiles report, and the right entry is #26 · seen: plans/risky-effects-and-hold/plan.md "Research relied on" against records:research.md · for: research

## Findings
- [corrected] The new section "Actions that need a yes" is not added to `PROTECTED` in `plan.mjs`, so `plan written --unchanged` would let the section change after the yes without the owner, contrary to the Decision "Where the actions are written"; task 1 needs a step that adds it to PROTECTED, with a case in its test · evidence: govkit/bin/lib/plan.mjs 916-920; govkit/bin/lib/action.mjs 758-761 · touches: tasks · why: task 1 step 1.4 adds the section to PROTECTED, with a case in step 1.6
- [corrected] A worker cannot do the stop in step 5.4, because a tasks packet does not carry the plan's actions section, nor the actions the owner approved later in settled finding lines; `hand.mjs` `tasksInputs` must add both to every tasks packet, with the hand-packets assertion firm rather than "if the packets carry it" · evidence: govkit/bin/lib/hand.mjs 117-140; tests/govkit/hand-packets.test.mjs 54-70; plan step 1.4 · touches: meaning (the reviewer said tasks) · why: narrowed on the owner's choice: each task names its approved actions on an Actions line that travels in its own block (new Decision, steps 1.2, 1.5, 1.7), not the whole list in every packet; the owner said yes to this
- [corrected] "Research relied on" cites #23 for the repository survey, but #23 on the records branch is the profiles report; the survey is #26 (question #25), so the citation must be corrected (a wording change in Research relied on) · evidence: git show records:research.md, entries 23, 25 and 26 · touches: meaning · why: Research relied on now cites #26
- [corrected] The scenario "Simple work is held" is marked proof, but `hold.test.mjs` (step 3.6) covers only a reviewed plan beyond the simple path; add a simple-path case in which, after open and hold, `plan written` leads to held and start execute refuses · evidence: plan task 3.6; scenario table row "Simple work is held" · touches: tasks · why: step 3.7 adds the simple-path case
- [corrected] Four scenarios are marked "proof" with no test or check in any task: "An action not approved turns up", "A project adds to the list", "What was done is checked" (the delivery review's comparison) and "Simple work" under the always-ask requirement (only the report half is tested). They are carried by card and rule text, so either mark them owner or name the check that shows each · evidence: plan "How each scenario is shown" against Tasks and Tests; govkit/records/plan.md (proof = a test or check shows it) · touches: meaning · why: the four scenarios are marked owner: card and rule text, judged by the delivery review and the owner; the owner said yes to this
- [note] Alternative not listed: record the hold as a flag of `open`, so the yes and the hold are one commit and the gap between them, on the simple path especially, cannot occur · evidence: govkit/bin/lib/action.mjs 943 (open, then the route), plan step 5.3
- [note] Step 1.2 must take the new section out of the template's `due` list when `forAsk` is not set, and add it to the fallback label list; `checkPlan` requires every label in `due` regardless of `forAsk` · evidence: govkit/bin/lib/plan.mjs 685; govkit/bin/lib/records.mjs 125
- [note] A held `nextOf` should not reuse the "ended" shape: `nextRun` (action.mjs 239), the `startRun` refusal (354) and `status` (hand.mjs 487) print "ended" or "nothing" when no action is returned · evidence: those lines
- [note] Task 2's proof runs only `plan.test.mjs`, although steps 2.5 and 2.6 change `check-route.test.mjs` and `open.test.mjs`; the delivery check's suite run covers them · evidence: plan task 2
- [note] `launch.mjs` `startWorker` is called only from `hand.mjs` 327, so step 3.7 has nothing to find · evidence: grep of govkit/bin
- [note] The command list in `AGENTS.md` "What is where" (outside the managed block) will lack `hold` · evidence: AGENTS.md "What is where"

---

entry: 3
kind: approval
record: plan-ledger
plan: risky-effects-and-hold
action: planning
route: plan written
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: yes
base: 00ce29216
summary: The always-on rules gain the six-line list of actions that always need your yes; a project adds its own in its own rules file, and cannot remove one.
approved: revised meaning
re-check: fresh reviewer: the revision goes beyond what the findings asked: the hold moves into open (a review note) and each task names its approved actions, both on the owner's choice
checked: 2026-12-07T19:55:57.587Z
recorded: 2026-12-07T20:02:35.040Z

## Approved
The Meaning part of plans/risky-effects-and-hold/plan.md as checked (fingerprint 88b765b5454a).
## Shown to the owner
### How it will be built

- The always-on rules gain the six-line list of actions that always need your yes; a project adds its own in its own rules file, and cannot remove one.
- Every plan gets a section naming each such action the work needs, or "none"; it is part of what you approve, so changing it later needs your yes again.
- Every plan ask, simple work included, shows those actions as a numbered block, says only they are taken, and ends with one recommended choice (approve and begin) and the others (approve and hold, revise, withdraw), as in the sample you chose.
- Each task names the approved actions it takes, and its worker takes those without stopping; an action on the list that its task does not name stops the worker before it, you are asked about that one action, and your yes is recorded and added to the task.
- Each task's record says which listed actions were taken; the review of the delivery compares them with what you approved, and the report that ends simple work lists them.
- Approve and hold is recorded in the same step as your yes, so nothing can start in between; a new command releases it on your word; held work is planned and reviewed, then waits, and the kit's status shows it as held.
- Not included: technically blocking an agent, the host's Windows approval prompt, and anything about which model each role uses.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Plan | new Meaning section "Actions that need a yes" | one line per action: what, where, why; or "none" with the reason |
| Plan ask | before "If you say yes" | "### Actions that need your yes", numbered, or "None: …" |
| Plan ask | the end | "### Your choice": approve and begin (recommended), approve and hold, revise, withdraw; "Say yes to approve and begin." |
| Task | a line "Actions:" on each task | the approved actions the task takes, each from the plan's section or a later yes, or none; its worker is given this line |
| Hold | `govkit open <plan> … --approved "<words>" --hold`, `govkit go <plan> --owner "<words>"` | the hold is recorded in the commit that opens the change, with the owner's words; the go-ahead is a commit with theirs; while held, next says held and execute and the tasks hand refuse |
| Evidence | new section "Actions that needed a yes" | each listed action taken, or "none" |
| Always rules | rule 1 | the six-line list; a project's additions under a named heading in its own rules file |

### Simpler alternatives considered

- Prose only (cards and rules, no section, no ask block, no command): cheapest, but you would not see the actions in the ask, nothing would make the plan name them, and a hold would live only in a conversation that can be lost.
- Hold as an owner instruction in the conversation only, without a command: no code, but a new session reads the repository, not the conversation, and would start building held work.
- Project additions in `govkit.yaml`: a setting the command could read, but nothing in the command needs the list (the ask is composed from the plan's own section), so it would add a parser key and fixtures for no added guarantee.

### Risks and assumptions

- Assumes: every path to building asks what comes next, so one check there stops them all (checked: the survey confirmed start, route and the tasks hand, and the plan review found that a worker is started only by the hand command)
- Assumes: workers load the project's agent rules, where the list lives (checked: the worker card and the hand-over start sessions in the project's checkout, which loads them).
- Risk: an agent takes a listed action anyway, since nothing blocks it technically → the plan names it, the worker is told, the evidence records it and the review compares; a real block is its own work.
- Risk: the new ending breaks the tests that pin the ask's ending in about six files → those tests are changed in the same task as the ending.
- Risk: held work goes stale while it waits → nothing new: the review findings and a moved main are handled as today when it is released.

### The ratings

- Risk: high: it is the guard that keeps agents from live data, other projects, publishing and Windows hosts without a yes; a gap in it would not show until something was done that no one approved, in projects like dagster-etl
- Openness: high: the owner brought it as an open problem; what counts, where it is shown, how a hold works and what simple work does were each chosen among several ways
- Reach: high: it changes the ask every plan uses, the plan template every plan follows, what decides that building may start, the always-on rules every session loads, and four cards

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
revised meaning; changed since the last approval: Executive summary, Parts affected, What changes where, Decisions, Risks and assumptions, How each scenario is shown, Research relied on
## Follow-ups read
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-re-check-line-of-a-revised-meaning-n-20261207 · The re-check line of a revised meaning names what the revision adds beyond the review's findings (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)
