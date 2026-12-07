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

---

entry: 4
kind: plan-review
record: plan-ledger
plan: risky-effects-and-hold
action: plan-review
route: findings
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: none needed
base: 044985644
summary: The corrections settle entry 2, but the new hold Decision rests on a commit that does not exist (open makes no commit; the first commit on the branch is plan written), a re-ask's "approve and hold" has no way to record the hold, and on the simple path a later action's yes cannot go by corrected as step 5.3 says.
reviewer: independent · claude-bridge/claude-opus-5-5
level: challenge
meaning-unchanged: yes

## Read

The plan at 044985644 and its diff from 570e857dc, the settled lines of entry 2, research entries 25 and 26 on the records branch. Code read to check the corrections: `govkit/bin/lib/action.mjs` openRun (1249-1320), approvedMeaning/correctable (530-545), the corrected route (732-740), simple plan written to execute (742-743); `govkit/bin/lib/plan.mjs` parseTask and TASK_LABEL (505-530), checkPlan (674-690); `govkit/bin/lib/hand.mjs` tasksInputs (117-145); `govkit/bin/govkit.mjs` the open verb and option tables (48-107, 147); `govkit/cards/planning.md` settle-findings and routes.

## Do the tasks carry the whole meaning and nothing more?

Checked the corrections. PROTECTED: step 1.4 adds the section and step 1.6 tests it, so that is settled. Actions line: hand.mjs `tasksInputs` fences each task's whole block into the packet (hand.mjs 128), so the Actions line does reach the worker as step 1.5 says. Today `parseTask` would add an unlabelled "Actions:" line to the Read label (plan.mjs 513-520), so step 1.3 has to add Actions to TASK_LABEL (see note). Simple-path hold test: step 3.7 now covers it. The four scenarios marked owner match card and rule text. Task 2's proof now runs the three files it changes. The launch step is gone, as entry 2 noted it should be.

The hold tasks are wrong. Step 3.1 has open write a trailer "in the commit that opens the change", but `openRun` makes no commit: it adds the branch and worktree, writes the plan and drafts, and keeps the owner's words in the start record (action.mjs 1278-1290). The first commit on the branch is the `plan written` route. A cheap executor would not find the commit the step names (see finding 1). Step 5.3 says to take `corrected` after a later action's yes. On the simple path that route is refused: no plan review was routed (action.mjs 734-735), and the tasks are part of the whole-plan fingerprint (537). See finding 3. Parts affected lists every file the tasks change, including AGENTS.md and trace.md. The Where lines (a worker) are right.

## Are the Tests and Documentation sections sound?

Mostly sound. The new rows have a file, a failure and a task each: the hand-packets assertion, the protectedChanges case and the simple-path hold. The Documentation row for AGENTS.md "What is where" settles entry 2's note. Task 1's proof filters on the name pattern "actions" across two files. The hand-packets assertion is "beside the existing packet assertions", and if it is added inside an existing test whose name lacks "actions", the proof skips it (see note). The hold test does not cover a hold given at a re-ask (see finding 2).

## Are the stated risks true, and what was left out?

The changed assumption is true: a worker is started only through the hand command (entry 2's grep of launch.mjs). The plan leaves out one risk. The hold is kept only in the start record (an untracked file in the worktree) until `plan written` commits it. That is safe, because nothing can build before `plan written`. But the record must carry the hold into that commit, or it is lost (finding 1). A second gap: a task block with no Actions line, as in every plan written before this change, should be read as "none", so its worker stops before any listed action. That is the safe default, but no step says so (see note).

## Can the tasks deliver the meaning and serve the purposes?

The summary line "Approve and hold is recorded in the same step as your yes" can be delivered. The yes given at open is itself committed by `plan written` (action.mjs 943, "the owner's yes given at open is used"). So the hold, carried in the start record and written as a trailer on that same commit, keeps the two in one commit. But the Decision and the "What changes where" row name a commit that does not exist (finding 1). The ask offers "approve and hold" at every plan ask (step 2.3), including a re-ask after a Meaning change. There the yes goes by `route planning … "plan written" --owner`, not by open, so the hold the owner chooses there would not be recorded (finding 2). The later-action Decision keeps the Meaning closed, which holds beyond the simple path. On the simple path the only route is a new ask through `plan written --owner` (finding 3). The other requirements are unchanged since entry 2.

## Is the research enough to judge the approach?

The citation now points to #26, the survey report (question #25), which is correct. The new hold Decision was made in reply to the review, not to research. The review's own suggestion assumed that open commits, and it does not (see finding 1). The answer is a fact about the repository, and the code settles it. No new question is needed.

## Is there a better way the plan did not list?

The simplest faithful form of the chosen way: `--hold` is a switch wherever the owner's yes is recorded (open and `plan written --owner`). Open keeps it in the start record beside `approved`, and the `plan written` commit that records the approval writes the `Govkit-Hold: held` trailer. `go` stays a commit of its own. This needs no new commit at open and covers the re-ask too (findings 1 and 2). The listed "Actions:" line is simpler than handing every worker the whole list, as the plan says.

## Is the plan's level right?

unchanged since entry 2: risk high, openness high and reach high are each right. The corrections add the open option, the go verb and the task line, which only widen the reach.

## What could be improved

none

## Findings

- [corrected] The hold Decision, the "What changes where" row and step 3.1 record the hold "in the commit that opens the change", but `open` makes no commit: it creates the branch and worktree and keeps the owner's yes in the start record, and the first commit is the `plan written` route that records the approval. The hold should be kept in the start record beside `approved` and written as the `Govkit-Hold` trailer by that `plan written` commit, which keeps the yes and the hold in one commit · evidence: govkit/bin/lib/action.mjs 1278-1290 (openRun: worktree add, writes, updateStart, no commit), 943 (the yes given at open is used at plan written); plan Decision "How a hold is kept", step 3.1 · touches: meaning · why: on the owner's choice the hold is a plain command run as the next step after the yes, so the plan no longer says it is recorded in an opening commit; Decision, the What changes where row and task 3 say so
- [corrected] "Approve and hold" is offered at every plan ask (step 2.3), but `--hold` exists only on open. At a re-ask after a Meaning change, the yes is recorded by `route planning … "plan written" --owner`, so a hold chosen there is never recorded and the work goes on to be built. `--hold` must also be taken where the yes is recorded by that route, with a case in hold.test.mjs, and step 5.3 must say so · evidence: govkit/bin/govkit.mjs 96 (route takes owner, unchanged, check); plan steps 2.3, 3.1, 3.6, 3.7, 5.3 · touches: tasks · why: the plain hold command works at whichever stop the yes was given, step 5.3 says so, and no --hold option remains
- [corrected] Step 5.3 has the planner take `corrected` after the owner's yes to a later action. On the simple path `corrected` is refused, because no plan review was routed since the plan was written and the tasks are inside the whole-plan fingerprint. There the card must have the planner add the action to the task's Actions line and take `plan written --owner` with the owner's words · evidence: govkit/bin/lib/action.mjs 534-538, 734-735; plan step 5.3 · touches: tasks · why: step 5.3: on the simple path plan written --owner with the owner's words
- [note] Step 1.3 must add Actions to TASK_LABEL. Today an "Actions:" line after Read is joined to the task's Read text · evidence: govkit/bin/lib/plan.mjs 513-520
- [note] A task with no Actions line (every plan written before this change) should be read as "none", so its worker stops before any listed action; say so in 1.3 and 5.4 · evidence: plan steps 1.2, 1.3, 5.4
- [note] Task 1's proof filters on the name pattern "actions"; the hand-packets assertion must sit in a test whose name matches, or the proof does not run it · evidence: plan task 1 Proof, step 1.7

---

entry: 5
kind: approval
record: plan-ledger
plan: risky-effects-and-hold
action: planning
route: plan written
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: yes
base: b887a7f7a
summary: The always-on rules gain the six-line list of actions that always need your yes; a project adds its own in its own rules file, and cannot remove one.
approved: revised meaning
re-check: in context: the review's findings on where the hold is recorded (4.1, 4.2) and the later yes on the simple path (4.3)
checked: 2026-12-07T20:27:58.515Z
recorded: 2026-12-07T20:28:03.506Z

## Approved
The Meaning part of plans/risky-effects-and-hold/plan.md as checked (fingerprint e77d8ac243da).
## Shown to the owner
### How it will be built

- The always-on rules gain the six-line list of actions that always need your yes; a project adds its own in its own rules file, and cannot remove one.
- Every plan gets a section naming each such action the work needs, or "none"; it is part of what you approve, so changing it later needs your yes again.
- Every plan ask, simple work included, shows those actions as a numbered block, says only they are taken, and ends with one recommended choice (approve and begin) and the others (approve and hold, revise, withdraw), as in the sample you chose.
- Each task names the approved actions it takes, and its worker takes those without stopping; an action on the list that its task does not name stops the worker before it, you are asked about that one action, and your yes is recorded and added to the task.
- Each task's record says which listed actions were taken; the review of the delivery compares them with what you approved, and the report that ends simple work lists them.
- A new command holds approved work on your word, run as the very next step after your yes, and releases it on your word; held work is planned and reviewed, then waits, and the kit's status shows it as held.
- Not included: technically blocking an agent, the host's Windows approval prompt, and anything about which model each role uses.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Plan | new Meaning section "Actions that need a yes" | one line per action: what, where, why; or "none" with the reason |
| Plan ask | before "If you say yes" | "### Actions that need your yes", numbered, or "None: …" |
| Plan ask | the end | "### Your choice": approve and begin (recommended), approve and hold, revise, withdraw; "Say yes to approve and begin." |
| Task | a line "Actions:" on each task | the approved actions the task takes, each from the plan's section or a later yes, or none; its worker is given this line |
| Hold | `govkit hold <plan> --owner "<words>"`, `govkit hold <plan> go --owner "<words>"` | a commit on the change's branch with the owner's words, run as the next step after the yes; the go-ahead is a commit with theirs; while held, next says held and execute and the tasks hand refuse |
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
revised meaning; changed since the last approval: Executive summary, Parts affected, What changes where, Decisions
## Follow-ups read
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-re-check-line-of-a-revised-meaning-n-20261207 · The re-check line of a revised meaning names what the revision adds beyond the review's findings (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)

---

entry: 6
kind: plan-review
record: plan-ledger
plan: risky-effects-and-hold
action: plan-review
route: passed
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: none needed
base: ee6aa1001
summary: the revision answers the review's three findings; the hold is back to a plain command on the owner's choice; one note for task 3
reviewer: same context · claude-opus-5-5
level: challenge
meaning-unchanged: yes


## What was corrected
- The hold is a plain command again (`govkit hold`, `hold … go`), run by the session that took the yes as its next step, on the owner's choice (findings 4.1, 4.2): Decision "How a hold is kept", the What changes where row, Parts affected, task 3, step 5.3 and the Documentation lines; no `--hold` option remains.
- Step 5.3: on the simple path a later yes to an action takes `plan written --owner` (finding 4.3).
- Notes 4.4 to 4.6: "Actions" is a task label, a task without it has none (steps 1.3, 5.4), and task 1's tests are named so its proof runs them (steps 1.6, 1.7).


## Checked against
Findings 4.1 to 4.6 of entry 4; commit 1547b11ae and the plan as it stands; every line of the plan naming hold or held, read for a leftover `--hold`, `go` verb or opening-commit wording (none); `govkit/bin/lib/level.mjs` setRatings (refuses an uncommitted plan) and `action.mjs` openRun (makes no commit).

## Findings
- [note] The hold commit should hold only its trailer, so `govkit hold` works right after open, before the plan is committed; `govkit level`, its model, refuses then (task 3, step 3.1) · evidence: govkit/bin/lib/level.mjs setRatings (plan-changed refusal); govkit/bin/lib/action.mjs openRun (makes no commit)

---

entry: 7
kind: evidence
record: plan-ledger
plan: risky-effects-and-hold
action: execute
route: findings
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: none needed
base: ec3f458ba
summary: Plan and tasks name the actions that need a yes; absent section reads as none.
task: 1
outcome: done
worker: tasks-20261207202846 · claude-bridge/claude-sonnet-5-5

## Done
`govkit/bin/lib/plan.mjs`: `ACTIONS_LABEL`, `Actions` in `TASK_LABEL`, `actionsOfTask`/`actionsOfMeaning`; `parsePlan` returns `plan.actions` and per-task `actions`; `checkPlan` requires the section only when rated and `forAsk` (an older plan without it reads as none); placeholder check covers it; section added to `PROTECTED`. `govkit/records/plan.md`: the section, the task `Actions:` line and its template. Fixtures of seven test files gained the section; `plan.test.mjs` has five new `actions` tests; `hand-packets.test.mjs` asserts the Actions line reaches the packet.

## Proof observed
`node --test --test-name-pattern actions tests/govkit/plan.test.mjs tests/govkit/hand-packets.test.mjs`: 5 tests pass. passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: risky-effects-and-hold
action: execute
route: findings
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: none needed
base: ec3f458ba
summary: The plan, simple and combined asks show the actions block and end with the choice.
task: 2
outcome: done
worker: tasks-20261207202846 · claude-bridge/claude-sonnet-5-5

## Done
`plan.mjs`: `actionsBlock`, `choiceBlock`, `asksEnd`, `NO_ACTIONS`, `ACTIONS_ONLY`; every ask ends with the numbered actions (or a none line), the 'Only the actions listed above are taken' bullet, and 'Your choice' (approve and begin recommended, approve and hold, revise, withdraw) then 'Say yes to approve and begin.' `hand.mjs` `tasksInputs` tells the worker the Actions lines are approved and to return any other action as an open finding. Ask assertions in `plan.test.mjs`, `check-route.test.mjs`, `open.test.mjs` changed to the new ending; one case gives two actions and none.

## Proof observed
`node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs tests/govkit/open.test.mjs`: 204 pass, 0 fail. passed

## Differs from the task
The task's proof runs only `plan.test.mjs`; I also ran the two other files because their assertions changed.

## What could be improved
none

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: risky-effects-and-hold
action: execute
route: findings
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: none needed
base: ec3f458ba
summary: `govkit hold` and `hold … go` hold approved work and release it on the owner's words; held is its own next shape.
task: 3
outcome: done
worker: tasks-20261207202846 · claude-bridge/claude-sonnet-5-5

## Done
`level.mjs`: `hold`, `holdOf`, `heldLine`; the hold is a commit of the same tree holding only the trailer `Govkit-Hold: held|go: <words>` (works before the plan is committed). `action.mjs`: `nextOf` returns `held` in place of execute once the plan review has passed, `next` prints 'held:', `start execute` refuses with `held`. `hand.mjs`: `hand --unit tasks` refuses, `status` shows held and the go command. `govkit.mjs`: usage, example, note, flags and arity. New `tests/govkit/hold.test.mjs` (beyond the simple path and the simple path).

## Proof observed
`node --test tests/govkit/hold.test.mjs`: 2 pass, 0 fail. passed

## Differs from the task
no

## What could be improved
none

## Findings
- [note] The hold is read from the newest `Govkit-Hold` commit on the change branch; a hold made before `open` is impossible (it refuses `not-open`), so on the simple path the ask's hold step runs after the yes opens the change · evidence: govkit/bin/lib/level.mjs `hold`

---

entry: 10
kind: evidence
record: plan-ledger
plan: risky-effects-and-hold
action: execute
route: findings
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: none needed
base: ec3f458ba
summary: The evidence entry records the actions taken and the simple report lists them.
task: 4
outcome: done
worker: tasks-20261207202846 · claude-bridge/claude-sonnet-5-5

## Done
`govkit/records/plan-ledger.md`: evidence section 'Actions that needed a yes' (before 'What could be improved'). `complete.mjs` `simpleReport` lists each action taken per task under 'Actions that needed a yes, taken:' or says none was taken. `flow.mjs` `execute` takes an `actions` argument; two new cases in `complete-merge.test.mjs`; `records.test.mjs` section list updated.

## Proof observed
`node --test --test-name-pattern simple tests/govkit/complete-merge.test.mjs`: 9 pass, 0 fail; `tests/govkit/records.test.mjs`: 20 pass. passed

## Differs from the task
Two cases (action taken, none taken) instead of one, and the records test's section list changed.

## What could be improved
none

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: risky-effects-and-hold
action: execute
route: findings
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: none needed
base: ec3f458ba
summary: Rules and cards say what needs a yes and what to do; trace and AGENTS updated.
task: 5
outcome: done
worker: tasks-20261207202846 · claude-bridge/claude-sonnet-5-5

## Done
`rules/always.md` rule 1: the six actions, project additions under 'Actions that always need a yes', the publishing setting is not one, stop and ask alone; Summary line. `AGENTS.md`: managed block regenerated with `render.mjs --static`, 'What is where' names `hold`. Cards: `planning.md` (develop-meaning, write-simple-tasks, write-tasks, approve-meaning with the choice and `govkit hold`, settle-findings for a returned action), `worker.md`, `execute.md` (blocker for the planner), `delivery-review.md` (`stays-within-plan` compares). `trace.md` rows for the two new requirements and the changed one.

## Proof observed
`node govkit/bin/check-cards.mjs`: no problems; `node --test tests/govkit/render.test.mjs`: 13 pass, 0 fail. passed

## Differs from the task
The delivery review's comparison sits in the description of `stays-within-plan` and not in its Ask, because an Ask must equal a template section heading.

## What could be improved
none

## Findings
- [corrected] `stays-within-plan` runs only for simple work (`When: simple`), so work beyond the simple path has no delivery-review step that compares the actions taken with those approved · evidence: govkit/cards/delivery-review.md steps 3-4 · touches: tasks · why: task 6 adds a delivery-review step due on every path that compares the actions, and takes the comparison out of stays-within-plan

---

entry: 12
kind: evidence
record: plan-ledger
plan: risky-effects-and-hold
action: execute
route: delivered
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: none needed
base: 1ef3c222c
summary: Delivery review gets its own step on every path that compares actions taken with the approvals.
task: 6
outcome: done
worker: tasks-20261207204056 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/cards/delivery-review.md`: new step 4 `actions-match`, no `When:` line (due on every path), comparing the actions the evidence says were taken with the tasks' "Actions:" lines, the plan's "Actions that need a yes" and the owner's later yes on the ledger's lines; one none covers is a finding. `stays-within-plan` no longer carries that comparison (now step 5, still `When: simple`). Later steps renumbered; the new step is in the records list and in the decided-by lists of both routes.
- `govkit/records/plan-ledger.md`: delivery-review entry gained the section "Was every action taken covered by an approval?", placed before the "stay within" section.

## Proof observed
`node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems". `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs`: pass 19, fail 0. passed

## Differs from the task
no

## What could be improved
none

## Findings
- [note] `govkit/trace.md` line 15 still names `stays-within-plan` for the actions comparison; it should name `actions-match` · evidence: govkit/trace.md 15 (outside this task's files, not edited)
