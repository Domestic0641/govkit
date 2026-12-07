# Plan: risky-effects-and-hold

Items: risky-actions-need-a-yes
Risk: high: it is the guard that keeps agents from live data, other projects, publishing and Windows hosts without a yes; a gap in it would not show until something was done that no one approved, in projects like dagster-etl
Openness: high: the owner brought it as an open problem; what counts, where it is shown, how a hold works and what simple work does were each chosen among several ways
Reach: high: it changes the ask every plan uses, the plan template every plan follows, what decides that building may start, the always-on rules every session loads, and four cards

## Executive summary
- The always-on rules gain the six-line list of actions that always need your yes; a project adds its own in its own rules file, and cannot remove one.
- Every plan gets a section naming each such action the work needs, or "none"; it is part of what you approve, so changing it later needs your yes again.
- Every plan ask, simple work included, shows those actions as a numbered block, says only they are taken, and ends with one recommended choice (approve and begin) and the others (approve and hold, revise, withdraw), as in the sample you chose.
- An action on the list that the plan did not name stops the worker before it; you are asked about that one action, and your yes is recorded with it.
- Each task's record says which listed actions were taken; the review of the delivery compares them with what you approved, and the report that ends simple work lists them.
- A new command holds approved work on your word and releases it on your word; held work is planned and reviewed, then waits, and the kit's status shows it as held.
- Not included: technically blocking an agent, the host's Windows approval prompt, and anything about which model each role uses.

## Parts affected
- `govkit/rules/always.md`: the list, where a project adds to it, and the stop before an action not approved · used by: every session (rendered into each project's agent rules)
- `AGENTS.md`: its managed block re-rendered from the rules · used by: every session in this repository
- `govkit/records/plan.md`: a new Meaning section for the actions, due on every path · used by: every plan draft and the plan check
- `govkit/records/plan-ledger.md`: the evidence entry says which listed actions were taken · used by: every task's record, the delivery review, the simple report
- `govkit/bin/lib/plan.mjs`: the section read and checked; the actions block and the closing choice in the three composed plan asks · used by: the check before every plan ask, open, the approval record
- `govkit/bin/lib/action.mjs`: what comes next is "held" while the work is held · used by: next, start, route, hand
- `govkit/bin/lib/level.mjs`: the hold and the go-ahead, each recorded with the owner's words · used by: the new command
- `govkit/bin/govkit.mjs`: the hold command and its help line · used by: the owner's agent
- `govkit/bin/lib/hand.mjs`: status shows held work; a held plan's tasks are not handed · used by: status, hand
- `govkit/bin/lib/complete.mjs`: the simple report lists the listed actions taken · used by: completion of simple work
- `govkit/cards/`: planning (the choice, the hold, a later action's ask), worker (stop before an action not approved), execute (such a stop is a blocker), delivery-review (compare actions) · used by: every action
- `tests/govkit/`: the tests that pin the ask's ending, the plan sections, what comes next, status and the simple report, and one new test of the hold · used by: the project's check
- `govkit/trace.md`: rows for the new requirements · used by: readers of the kit
- Evidence read: the owner's lines of 6 December (22:59, 23:45) in the levels discussion and the levels plan review that recorded them left out (plans/levels/ledger.md); no logs or measurements bear on it, since nothing today names or holds a risky action.

## What changes where
| Part | Where | What changes |
|---|---|---|
| Plan | new Meaning section "Actions that need a yes" | one line per action: what, where, why; or "none" with the reason |
| Plan ask | before "If you say yes" | "### Actions that need your yes", numbered, or "None: …" |
| Plan ask | the end | "### Your choice": approve and begin (recommended), approve and hold, revise, withdraw; "Say yes to approve and begin." |
| Hold | `govkit hold <plan> --owner "<words>"`, `govkit hold <plan> go --owner "<words>"` | a commit on the change's branch with the owner's words; while held, next says held and execute and the tasks hand refuse |
| Evidence | new section "Actions that needed a yes" | each listed action taken, or "none" |
| Always rules | rule 1 | the six-line list; a project's additions under a named heading in its own rules file |

## Simpler alternatives considered
- Prose only (cards and rules, no section, no ask block, no command): cheapest, but you would not see the actions in the ask, nothing would make the plan name them, and a hold would live only in a conversation that can be lost.
- Hold as an owner instruction in the conversation only, without a command: no code, but a new session reads the repository, not the conversation, and would start building held work.
- Project additions in `govkit.yaml`: a setting the command could read, but nothing in the command needs the list (the ask is composed from the plan's own section), so it would add a parser key and fixtures for no added guarantee.

## Decisions

### Where the actions are written
- **Choice:** a new section of the Meaning, due on every path, "none" with the reason allowed.
- **Why:** it is inside what the owner approves, so a change to it after the yes needs a new yes; the plan check already checks Meaning sections; the ask is composed from it.
- **Rejected:** a line in Parts affected (outside the approved part, so it could change without a yes).

### Where the list lives
- **Choice:** the always-on rules hold the kit's six lines; a project adds its own under a heading the rule names, in its own agent rules file outside the kit's managed block.
- **Why:** it must hold in every session, inside an action or not, and every session loads those rules; no command needs to read it.
- **Rejected:** a `govkit.yaml` key (see the alternatives); a rule printed only by some cards (operational work and workers would miss it).

### How a hold is kept
- **Choice:** `govkit hold` writes a commit with the owner's words on the change's branch, beside `govkit level`; what-comes-next reads the last hold and gives "held" in place of execute until a go-ahead.
- **Why:** one reader that start, route and the tasks hand already consult; it survives a lost session; planning and the plan review still run, as the owner chose.
- **Rejected:** a new ledger entry kind (a template and its checks for a two-state record); a new route (it would cut across every card's route list).

### A listed action that turns up later
- **Choice:** the worker stops before it and returns it as an open finding; the planner asks the owner about that one action; a yes is recorded with the action named, through the existing owner-words route, and the Meaning is not reopened.
- **Why:** it is the stop the owner asked for, with no new mechanism, and it does not send an approved plan back for a second review.
- **Rejected:** rewriting the plan's section and re-approving the whole meaning (a second review for one line).

## Risks and assumptions
- Assumes: every path to building asks what comes next, so one check there stops them all; the report confirmed start, route and the tasks hand, and the task reads the other guards and the launcher (not checked)
- Assumes: workers load the project's agent rules, where the list lives (checked: the worker card and the hand-over start sessions in the project's checkout, which loads them).
- Risk: an agent takes a listed action anyway, since nothing blocks it technically → the plan names it, the worker is told, the evidence records it and the review compares; a real block is its own work.
- Risk: the new ending breaks the tests that pin the ask's ending in about six files → those tests are changed in the same task as the ending.
- Risk: held work goes stale while it waits → nothing new: the review findings and a moved main are handled as today when it is released.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| risky-actions-need-a-yes | Some actions always need the owner's yes | The work needs a listed action | The plan ask lists the action, with what, where and why, before you say yes. | owner |
| risky-actions-need-a-yes | Some actions always need the owner's yes | An action not approved turns up | The work stops before the action, and you are asked about that one action alone. | proof |
| risky-actions-need-a-yes | Some actions always need the owner's yes | A project adds to the list | A project's own rules file names more actions, and the kit's six stay as they are. | proof |
| risky-actions-need-a-yes | Some actions always need the owner's yes | The project's publishing setting | The merge and push at the end are not listed in the ask; the ratings line still says they follow the setting. | owner |
| risky-actions-need-a-yes | Some actions always need the owner's yes | What was done is checked | Each task's record says which listed actions were taken, and the delivery review compares them with what you approved. | proof |
| risky-actions-need-a-yes | Some actions always need the owner's yes | Simple work | The simple ask lists its actions, and the end report lists those taken. | proof |
| risky-actions-need-a-yes | Approved work can be held | Work beyond the simple path is held | After approve and hold, the plan is written and reviewed, then the next step shows it held. | proof |
| risky-actions-need-a-yes | Approved work can be held | Simple work is held | After approve and hold, nothing is built. | proof |
| risky-actions-need-a-yes | Approved work can be held | The owner says to go ahead | Your words are recorded and the build starts. | proof |
| risky-actions-need-a-yes | Approved work can be held | Where things stand | The status lists held work as held. | owner |
| risky-actions-need-a-yes | An approval is a plain summary | An intent to approve | The ask about what is wanted reads as today. | proof |
| risky-actions-need-a-yes | An approval is a plain summary | A new capability | A new capability is explained once, as today. | proof |
| risky-actions-need-a-yes | An approval is a plain summary | A meaning to approve | The plan ask shows the actions block and ends with the choice. | owner |
| risky-actions-need-a-yes | An approval is a plain summary | One small item with its plan | The item comes first, then how it is built, then one yes and the choice. | proof |
| risky-actions-need-a-yes | An approval is a plain summary | Simple work to approve | The simple ask shows the actions block and ends with the choice. | proof |
| risky-actions-need-a-yes | An approval is a plain summary | The actions that need a yes | A numbered block, or one line saying none, and the yes says only they are taken. | owner |
| risky-actions-need-a-yes | An approval is a plain summary | The choice at the end | Approve and begin, recommended, then approve and hold, revise and withdraw, each with what it does. | owner |
| risky-actions-need-a-yes | An approval is a plain summary | No record names in the ask | The ask names no file or section. | proof |
| risky-actions-need-a-yes | An approval is a plain summary | A summary written by hand | Hand-written text is replaced by the composed text, as today. | proof |
| risky-actions-need-a-yes | An approval is a plain summary | The full text is not shown | The summary is recorded with the approval, as today. | proof |
| risky-actions-need-a-yes | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | Simple work | Simple work is still asked once and reported at the end. | proof |
| risky-actions-need-a-yes | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | A change with nothing unusual | Three asks, or two, as today. | proof |
| risky-actions-need-a-yes | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | What is wanted is worked out in conversation | Unchanged: talked through, approved once. | proof |
| risky-actions-need-a-yes | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | Several things to ask in one action | Unchanged: one stop holds every ask. | proof |
| risky-actions-need-a-yes | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | A question the agent can settle | Unchanged: not asked. | proof |
| risky-actions-need-a-yes | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | A question only the owner can answer | Unchanged: one question. | proof |
## Not included
- Blocking a listed action technically (a sandbox or refused commands).
- The host's Windows approval prompt, which does not recognise govkit changes: its own follow-up.
- A `govkit.yaml` setting for the list.
- Which model each role runs on: the item `profiles-follow-the-ratings`; this plan does not touch its files.
- The ask about what is wanted keeps its ending; the choice block is for plan asks.

## Research relied on
- #21: the old kit named each sensitive effect and held a reviewed plan on "plan only"; outside tools keep a fixed always-ask list a project adds to and gate the run apart from the plan.
- #23: every part the work touches and the tests that pin them; what comes next is the one place that sends approved work to be built; the ask's ending is pinned in about six test files.

## Tasks

### Tests

- A plan draft without the actions section is refused at the check before the ask, and a plan opened before this change without it is not refused · a later edit drops the requirement, or old open plans (such as the one planned in another session) start failing · one in-process case in `tests/govkit/plan.test.mjs` on `checkPlan` with and without `forAsk` · task 1
- The plan ask and the simple ask show the actions block (numbered, or "None") before "If you say yes", the line that only those actions are taken, and end with the choice, approve and begin recommended · the ask loses the block or the choice, and the owner approves without seeing the actions · the existing ending assertions in `tests/govkit/plan.test.mjs`, `tests/govkit/check-route.test.mjs` and `tests/govkit/open.test.mjs` are changed to the new ending, and one case in `plan.test.mjs` gives two actions and none · task 2
- Held work: next says held in place of execute, `start execute` and `hand --unit tasks` refuse, status shows held, and the go-ahead with the owner's words lets execute start · a hold that does not stop building is the worst failure of the change · one new file `tests/govkit/hold.test.mjs` on a fixture repository, the cheapest faithful way since the hold is a commit read from git · task 3
- The simple report lists the listed actions the evidence says were taken · the report that replaces acceptance on the simple path stays silent about them · one case in `tests/govkit/complete-merge.test.mjs`, beside the simple report's existing case · task 4
- The cards and the always rules still load and render (the schema checks) · a card edit breaks the parser · the existing `tests/govkit/framework.test.mjs` and `tests/govkit/render.test.mjs`, unchanged · task 5

### Documentation

- `govkit/rules/always.md` · every agent, in every session · policy · the six actions that always need the owner's yes, that a project adds its own under the heading "Actions that always need a yes" in its own agent rules, and that one not approved stops the work before it · task 5
- `govkit/bin/govkit.mjs` (help and note for `hold`) · the agent running the kit · documentation for users · how to hold and release, with the owner's words · task 3

### 1. The plan names the actions that need a yes
Realizes: Some actions always need the owner's yes
Read: `govkit/records/plan.md`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/hand-packets.test.mjs`
- 1.1 `govkit/records/plan.md`: the Meaning has a section "Actions that need a yes", due on every path (no `When:` line), after Parts affected: one bullet per action on the list the work needs, with what, where and why, or "none" with the reason; its instruction names the always rule that holds the list
- 1.2 `govkit/bin/lib/plan.mjs`: `parsePlan` returns the section as a list of actions (empty for "none") and `checkPlan` requires it with text only when `forAsk` is set, so a plan opened before this change without it is read as "none" and not refused
- 1.3 `tests/govkit/plan.test.mjs`: one case shows a plan draft without the section refused at the check before the ask and the same plan passed without `forAsk`
- 1.4 `tests/govkit/hand-packets.test.mjs`: its list of Meaning sections that reach a packet includes the new section, if the packets carry it
Proof: `node --test --test-name-pattern "actions that need a yes" tests/govkit/plan.test.mjs` passes
Where: a worker

### 2. The plan ask shows the actions and ends with the choice
Realizes: An approval is a plain summary; Some actions always need the owner's yes
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/open.test.mjs`
- 2.1 `govkit/bin/lib/plan.mjs`: `planShown`, `askShown` and `simpleShown` put "### Actions that need your yes" before "### If you say yes": the plan's actions numbered, one line each, or one line saying none are needed beyond its own branch and the project's publishing setting
- 2.2 `govkit/bin/lib/plan.mjs`: "If you say yes" gains the line that only the actions listed are taken and that another stops the work and is asked about alone
- 2.3 `govkit/bin/lib/plan.mjs`: the three asks end with "### Your choice": approve and begin (recommended, with what it does on the plan's path), approve and hold, revise, withdraw, each with what it does, then "Say yes to approve and begin."; the ask about what is wanted alone keeps its ending
- 2.4 `tests/govkit/plan.test.mjs`: the ending assertions read the new ending, and one case shows two actions numbered and one shows none
- 2.5 `tests/govkit/check-route.test.mjs`: the ending assertions read the new ending
- 2.6 `tests/govkit/open.test.mjs`: the ending assertions read the new ending
Proof: `node --test tests/govkit/plan.test.mjs` passes, and the case with two actions shows the block and the choice in that order
Where: a worker

### 3. Approved work can be held and released on the owner's word
Realizes: Approved work can be held
Read: `govkit/bin/lib/level.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/govkit.mjs`, `govkit/bin/lib/inputs.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/fixtures.mjs`
- 3.1 `govkit/bin/lib/level.mjs`: `hold` writes, on the open change's branch, a commit with a `Govkit-Hold` trailer holding `held` or `go` and the owner's words (one line, refused without `--owner`); a hold on a plan already held, or a go on one not held, says so and writes nothing
- 3.2 `govkit/bin/lib/action.mjs`: `nextOf` reads the last hold on the change's branch; while it is `held` and the next action would be execute, it gives no action, says the work is held by the owner with their words, and names the command for the go-ahead; a hold trailer does not count as a route
- 3.3 `govkit/bin/lib/action.mjs`: `start execute` on held work refuses with that reason, not "it ended"
- 3.4 `govkit/bin/lib/hand.mjs`: `hand --unit tasks` refuses held work, and `status` prints "held by the owner" for it
- 3.5 `govkit/bin/govkit.mjs`: the verb `hold <plan> [go] --owner "<their words>"` is dispatched, with its usage, help example and note
- 3.6 `new: tests/govkit/hold.test.mjs`: on a fixture with a reviewed plan, a hold makes next say held, start execute and the tasks hand refuse, status show held; the go-ahead lets execute start; a hold before the plan review leaves the review next
- 3.7 (no file): `govkit/bin/lib/launch.mjs` is read, not changed: the task records in its evidence whether a worker for tasks can start without `handRun`, and returns a finding if it can
Proof: `node --test tests/govkit/hold.test.mjs` passes
Where: a worker

### 4. What was taken is recorded and reported
Realizes: Some actions always need the owner's yes
Read: `govkit/records/plan-ledger.md`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/records.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-shared.mjs`
- 4.1 `govkit/records/plan-ledger.md`: the evidence entry has a section "Actions that needed a yes": each action on the list the task took, with where, or "none"
- 4.2 `govkit/bin/lib/complete.mjs`: `simpleReport` lists, from the evidence entries, each action taken, or says none was taken
- 4.3 `tests/govkit/complete-merge.test.mjs`: the simple report's case shows an action from the evidence listed
Proof: `node --test --test-name-pattern "simple" tests/govkit/complete-merge.test.mjs` passes
Where: a worker

### 5. The rules and cards say what needs a yes and what to do
Realizes: Some actions always need the owner's yes; Approved work can be held; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change
Read: `govkit/rules/always.md`, `AGENTS.md`, `govkit/cards/planning.md`, `govkit/cards/worker.md`, `govkit/cards/execute.md`, `govkit/cards/delivery-review.md`, `govkit/docs/placement.md`, `govkit/trace.md`, `govkit/bin/render.mjs`
- 5.1 `govkit/rules/always.md`: rule 1 holds the six actions that always need the owner's words naming them, whatever the ratings and in any kind of work; that a project adds its own under the heading "Actions that always need a yes" in its own agent rules and cannot remove one; that the merge and push under the project's publishing setting is not one; that one not approved stops the work before it, to be asked about alone; the Summary line says so
- 5.2 `AGENTS.md`: the managed block is the output of `node govkit/bin/render.mjs --static`
- 5.3 `govkit/cards/planning.md`: `develop-meaning` writes the actions section; `approve-meaning` offers the choice the ask prints, and on approve and hold runs `govkit hold` with the owner's words after `govkit open`; `settle-findings` handles a returned action not approved: ask the owner about that one action, settle the line with the action and their words, and take `corrected` with their words
- 5.4 `govkit/cards/worker.md`: before an action on the list that the plan's actions section does not name, the worker stops and returns it as an open finding, never taking it; each action taken goes in the evidence's new section
- 5.5 `govkit/cards/execute.md`: a returned action not approved is a blocker for the planner, not something the executor approves
- 5.6 `govkit/cards/delivery-review.md`: `stays-within-plan` compares the actions the evidence says were taken with the plan's actions section and the actions the owner approved later in the ledger
- 5.7 `govkit/trace.md`: rows for the two new requirements and the changed ones
Proof: `node govkit/bin/check-cards.mjs` reports no problem, and `node --test tests/govkit/render.test.mjs` passes
Where: a worker
