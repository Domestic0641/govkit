# Plan: observed-proofs-and-cheap-corrections

Items: shown-summary-checked, corrections-cost-their-worth, asks-and-task-writing, proofs-observed-by-review

## Executive summary
- The approval is checked as shown. `route … --check` fingerprints the whole approval entry and prints its "Shown to the owner" section as the text to put to the owner.
- The route writes the time of the check as `checked:` beside the owner's words.
- The owner is asked after the approval entry is written and checked, not before.
- A delivery-only finding goes back through a new planning route, `delivery corrected`, to execute. There is no owner stop and no plan review.
- A wording-only change to the Meaning can be written with `--unchanged "<why>"`. The reason is recorded in the plan ledger.
- After one independent review of an action is on the branch, a re-review may be made in the planner's context.
- The delivery reviewer runs each task's proof under `timeout 120` and records the command, exit code and last lines. The kit runs nothing.
- A proof must be one named test or one short check. A suite or a long job is a finding.
- Every ask gives options, recommends one and ends "Say yes to …". At completion one yes covers acceptance, merge and offered follow-ups.
- Tasks are written after reading the code they change. Unclear feasibility goes to a research worker.
- Constitution clauses 11, 12, 13 and the small-edit definition get the approved wording.
- Independent review: yes.
- Budget: $6 as the kit prints it (about $10 true, because the kit leaves out cache-write tokens). Work stops for the owner at $9 printed.
- The owner is most likely to correct "What changes where", below.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Summary checked | `route … --check` (action.mjs) | the approval entry, its "Shown to the owner" included, is fingerprinted with the drafts (all but the header lines the route writes); the check prints that section as the text to put to the owner; the route writes the time of the check as `checked:` beside the owner's words |
| Summary checked | planning card | the approval entry is written before the ask, then checked; after the answer only the route runs. "What comes next" holds the recommendation; the route taken is the owner's choice |
| Summary checked | `govkit open` | its last line says to check first, not to route with the owner's words |
| Corrections | planning card and a new planning route `delivery corrected` → execute | taken when the plan is unchanged since its review passed; no owner words, no plan review |
| Corrections | `route planning … "plan written"` | a Meaning changed only in wording or implementation detail may be written with `--unchanged "<why>"` instead of the owner's words; the reason is recorded in the plan ledger |
| Corrections | review routes (`checkIndependent`) | once an independent review of that action is committed on the branch, a later one may be made in the planner's context (`reviewer: same context`) |
| Corrections | findings rule, delivery-review and plan-review cards | the planner settles what each finding touches and writes why; a re-review reads the earlier findings and the diff since |
| Proofs | delivery-review card and template | a "Proofs run" section: per task, the command, exit code and last lines, each run under `timeout 120`; re-reviews rerun only corrected tasks' proofs |
| Proofs | plan-review card, testing standard | a proof is one named test or one short check; a suite or a long job is a finding |
| Asks | always-on rule "Speaking with the owner" | options, one recommended, "Say yes to …", one decision per yes; at completion one yes covers acceptance, merge and offered follow-ups |
| Task writing | planning card `write-tasks`, and the `plan written --check` message for an early Meaning | read the code each task changes first; unclear feasibility goes to a research worker; the step's text is printed with the message |
| Constitution | clauses 11, 12, 13, and the definition of a small, bounded, low-risk edit | the approved wording on first reviews and re-reviews; the definition's sentence "Only such work is done or reviewed in the planner's own context. See clauses 13 and 14." becomes "Only such work, and a re-review of corrections, is done or reviewed in the planner's own context. See clauses 11 to 14." |

## Decisions

### Guard the whole approval entry
- **Choice:** the guard covers the whole approval entry, not only its "Shown" section.
- **Why:** it is simpler, and nothing written before the ask can drift.
- **Rejected:** fingerprinting one section.

### Delivery corrections go through a planning route
- **Choice:** a delivery correction goes back through a planning route to execute.
- **Why:** the default findings route to planning and `nextOf` stay as they are, and the planner holds the judgment.
- **Rejected:** a new findings route on delivery-review, which changes the default route (more code, two places decide).

### A same-context re-review is allowed by the command
- **Choice:** the command allows a same-context re-review once an independent review of that action is on the branch. "Effectively new" (over half the meaning replaced) is the planner's judgment, as clause 14 already makes it, and starts planning again.
- **Why:** the command does not need to measure it.
- **Rejected:** a command-side measure.

### The delivery reviewer runs the proofs
- **Choice:** the delivery reviewer runs proofs, with a two-minute stop per run. The kit runs nothing.
- **Why:** the owner chose the simpler form.
- **Rejected:** the command running proofs.

### A wording-only Meaning correction needs a written reason
- **Choice:** the reason goes in the commit's `Govkit-Meaning-Unchanged` trailer. The next plan review's `meaning-unchanged` line quotes it, so it lands in the plan ledger. That commit becomes the baseline for later free routes. The flag is refused on a plan with no approval.
- **Why:** the re-review checks the reason, so the drift is not invisible.
- **Rejected:** no record.

## How each scenario is shown
The numbers follow the order of the scenarios in each item.

| Item | Requirement | Scenario | What the owner will see |
|---|---|---|---|
| shown-summary-checked | What is recorded as approved is what was shown | 1 | the check prints the summary that I then show the owner |
| shown-summary-checked | What is recorded as approved is what was shown | 2 | after a word of the approval changes, the owner route refuses and names it |
| shown-summary-checked | What is recorded as approved is what was shown | 3 | with no check, the owner route refuses and says to check first |
| shown-summary-checked | What is recorded as approved is what was shown | 4 | the recorded approval differs from the checked draft only by the owner's words, the route, the date and the time of the check |
| shown-summary-checked | What is recorded as approved is what was shown | 5 | when the owner picks another next step, the route taken records it and the approval text is as checked |
| corrections-cost-their-worth | Fresh workers by default | A task is handed | a handed task's Where line names a worker |
| corrections-cost-their-worth | Fresh workers by default | A task is kept | a task kept by the planner says why on its Where line |
| corrections-cost-their-worth | Fresh workers by default | A first review | the first plan review and first delivery review of this change come from fresh workers |
| corrections-cost-their-worth | Fresh workers by default | A small change reviews itself | a plan marked as a small edit may have its reviews made by the planner, with the reason in the plan |
| corrections-cost-their-worth | Fresh workers by default | A re-review | a re-review after corrections is recorded as made in the planner's context and reads the earlier findings and what changed |
| corrections-cost-their-worth | Fresh workers by default | A correction makes the plan new | the planning card says a plan with over half its meaning replaced starts again, with a first review |
| corrections-cost-their-worth | A correction goes only as far back as it must | A finding is settled | each settled finding line says what it touches and why, and where it differs from the reviewer |
| corrections-cost-their-worth | A correction goes only as far back as it must | A wording correction | a wording-only Meaning correction is written without the owner, with its reason in the plan ledger |
| corrections-cost-their-worth | A correction goes only as far back as it must | A correction that did change the meaning | the re-review card says a correction that did change the meaning is a finding for the owner |
| corrections-cost-their-worth | A correction goes only as far back as it must | A delivery-only finding | a delivery-only finding goes from planning straight to execute and back to the delivery review, with no plan review and no owner stop |
| corrections-cost-their-worth | A correction goes only as far back as it must | A finding that changes the meaning | a finding that changes the meaning still stops for the owner |
| proofs-observed-by-review | The delivery review observes each proof | 1 | the delivery review entry lists, per task, the command, exit code and last lines |
| proofs-observed-by-review | The delivery review observes each proof | 2 | a failing proof appears as a finding for its task |
| proofs-observed-by-review | The delivery review observes each proof | 3 | the plan review card names a suite-sized proof as a finding |
| proofs-observed-by-review | The delivery review observes each proof | 4 | a run stopped at two minutes is recorded as stopped, with a finding that the proof is too slow |
| proofs-observed-by-review | The delivery review observes each proof | 5 | the delivery review card says the worker's evidence is its account and the review's run is the proof of record |
| proofs-observed-by-review | The delivery review observes each proof | 6 | a re-review reruns only the corrected tasks' proofs |
| asks-and-task-writing | Every ask can be answered with one word | 1 | every ask I put to the owner gives the options, one recommended, and "Say yes to …" |
| asks-and-task-writing | Every ask can be answered with one word | 2 | two decisions are asked as two, each with its own yes |
| asks-and-task-writing | Every ask can be answered with one word | 3 | the completion ask takes one yes for acceptance, merge and offered follow-ups |
| asks-and-task-writing | Tasks are written from the code they change | 1 | checking an early Meaning prints the step that says to read the code before writing tasks |
| asks-and-task-writing | Tasks are written from the code they change | 2 | the planning card sends an unclear task's feasibility to a research worker before review |

How they are shown at completion: `bin/govkit` runs the kit as on main, so this change's own approvals and reviews are made with the old command and cards. Tests show the scenarios of shown-summary-checked, the code parts of corrections-cost-their-worth, and "Tasks are written from the code they change · 1". The delivery review reads the rendered cards (`node govkit/bin/render.mjs <action>`) and the changed rule texts. That covers proofs-observed-by-review, the rest of asks-and-task-writing and the card parts of corrections-cost-their-worth.

## Not included
- Wording corrections to approved items and purposes on the records branch. They stay the owner's to change.
- The acceptance at completion. It keeps its own guard.
- Resuming the earlier reviewer.
- The kit running proofs.
- A re-send record.
- Counting review rounds by command.
- Folding the constitution into capabilities. Its follow-up stays open.
- Faster tests.
- No open plan overlaps.

## Research relied on
- `#6`: the approval is fingerprinted nowhere today; the route order in action.mjs; how a delivery correction can reach execute; where the write-tasks step is printed.

## Tasks

### Tests
- An approval changed after the check is refused, and the check prints its "Shown to the owner" section · risk: the guard leaving the approval out again, as it does now · one route test on a fixture plan shows both · task 1 (`tests/govkit/check-route.test.mjs`, new test "an approval changed after the check is refused and the check prints its summary").
- The route writes `checked:` and nothing else after the check · risk: a later edit writing more than the owner's words · same fixture, one more assertion on the committed entry · task 1 (same test).
- Existing tests that assert the order this change reverses, changed in place · risk: the old order passing unseen · they are already in the completion check · task 1:
  - `check-route.test.mjs` "an owner route refuses a draft changed since the check, and names it" (last part, lines 107-110: an approval edited after the check is now refused `changed-since-check`);
  - `check-route.test.mjs` "an owner route records unchanged drafts; tasks and withdraw are not compared" (lines 128-138: the approval entry is written before the check; the early-Meaning message says to write it before checking and holds the `write-tasks` step, asserted by its label);
  - `tests/govkit/open.test.mjs` "open one wanted item" (line 62, the new last line);
  - any other test in those two files that writes the approval after the check changes the same way, and the evidence names it;
  - task 2: `tests/govkit/render.test.mjs` line 46 (planning's open-stage routes include `delivery corrected`).
- `delivery corrected` goes to execute only while the plan is unchanged since its review, and execute can then be started · risk: a delivery correction slipping a plan change past the plan review · one route test with the plan edited and one without · task 2 (`tests/govkit/action.test.mjs`, "delivery corrected goes to execute only with the reviewed plan").
- A second review of the same action may be made in the planner's context once an independent one is committed · risk: first reviews losing their independence · one route test: the first same-context review is refused, the second is taken · task 2 (`tests/govkit/action.test.mjs`, "a re-review may be made in context after an independent review").
- `plan written --unchanged "<why>"` takes a wording-only Meaning change without the owner and writes the trailer. It is refused on a plan with no approval, and with a reason that is empty, holds a line break, or holds `<` or `>`. The next plan-review route commits `meaning-unchanged: wording: <why>` · risk: a real meaning change passing without the owner unrecorded, or the review entry refused by the validator · one route test that goes on to one plan-review route · task 2 (`tests/govkit/action.test.mjs`, "plan written with --unchanged records the reason and needs no owner"); `tests/govkit/records.test.mjs` lines 128-129 change to the new template line.
- `accepted --check` with an offered follow-up passes and lists it; the real route still refuses `follow-ups-offered` · risk: the one-yes acceptance being impossible to check before the ask · one route test · task 2 (`tests/govkit/check-route.test.mjs`, "accepted --check lists offered follow-ups; the route still refuses them").
- The cards, rules, templates and standards still load and pass the schema checks · risk: a card edit breaking the schema · `node govkit/bin/check-cards.mjs` is the existing check · task 3.

### Documentation
- `govkit/docs/action-command.md`, "What `route` checks", item 5 · reader: whoever changes the command · kind: policy · tasks 1 and 2. Points to make:
  - A check must have been run before, and every draft it saw, the approval entry included (all but the header lines the route writes), must be unchanged since.
  - The approval entry is written before the check. For `accepted` the completion entry is still written after the answer and is not compared. The check lists any offered follow-up instead of refusing.
  - The check prints the approval's "Shown to the owner" section as the text to put to the owner. The route writes the time of the check in `checked:`.
  - A second exception: `plan written --unchanged "<why>"` takes a wording-only Meaning change without the owner's words, on a plan whose ledger holds an approval. The reason goes in the `Govkit-Meaning-Unchanged` trailer, the next plan review quotes it and judges it, and a correction that did change the meaning is a finding for the owner.
  - A changed Meaning passed without `--unchanged`, or one never approved, is still refused `needs-owner`.
  - `delivery corrected` is a planning route to execute, taken after delivery findings that need only the delivery corrected. It needs no owner words. It is refused (`plan-moved`) when the plan changed, or was written again, since its review passed.
- `govkit/docs/hand-over.md`, "Independent review" · reader: whoever changes the command · kind: policy · task 2. Point: the independence holds for the first review of each kind on the branch. After that, a re-review may be made in the planner's context, with `reviewer: same context`.

### 1. The approval is guarded as shown
Realizes: What is recorded as approved is what was shown; Tasks are written from the code they change; Every ask can be answered with one word
Read: govkit/bin/lib/action.mjs, govkit/records/governance-ledger.md, govkit/records/plan-ledger.md, govkit/cards/planning.md, tests/govkit/check-route.test.mjs, tests/govkit/open.test.mjs, govkit/docs/action-command.md
- 1.1 govkit/bin/lib/action.mjs: under `--check` on an owner route, an unwritten approval entry is refused (`record-missing`), not reported as "still to write after the owner answers". The completion entry is excepted.
- 1.2 govkit/bin/lib/action.mjs: the approval drafts are fingerprinted with the header lines `authority`, `date`, `route` and `checked` removed, so a later change to anything else in them is refused.
- 1.3 govkit/bin/lib/action.mjs: a passing check prints the entry's "Shown to the owner" section after the check lines, headed "Put this to the owner:".
- 1.4 govkit/bin/lib/action.mjs: the owner route writes `checked: <ISO time of the stored check>`, the time being stored in the start record's `check`.
- 1.5 govkit/bin/lib/action.mjs: the early-Meaning `plan-invalid` message says the approval entry is written before the check and the owner asked after it, and carries the text of the planning card's `write-tasks` step.
- 1.6 govkit/records/governance-ledger.md: the approval entry template has `checked:` "(written by the command)".
- 1.7 govkit/records/plan-ledger.md: the approval entry template has `checked:` "(written by the command)".
- 1.8 `govkit open` (the file is not named in the original plan): its last line reads `Then: govkit route planning <name> "plan written" --check, then ask the owner`.
- 1.9 govkit/cards/planning.md: `write-intent` and `write-meaning` come before their ask, with the summary written in full. Each ask says to show the text the check printed, unchanged, and that "What comes next" holds the recommendation while the route taken records the owner's choice.
- 1.10 govkit/cards/planning.md: `approve-intent`'s one-small-item case is one stop with two asks, intent and meaning, each with its own yes.
- 1.11 govkit/cards/planning.md: `write-tasks` says to read the code each task changes at the current commit before writing it, and to hand any task whose feasibility is unclear to a research worker.
- 1.12 tests/govkit/check-route.test.mjs: the new test and the two changed tests named in Tests are in place, and any other test that asserts the old order is changed.
- 1.13 tests/govkit/open.test.mjs: "open one wanted item" asserts the new last line, and any other test there that asserts the old order is changed.
- 1.14 govkit/docs/action-command.md: "What `route` checks", item 5, describes the check as in Documentation.
Proof: `node --test --test-name-pattern "an approval changed after the check is refused|an owner route refuses a draft changed since the check|an owner route records unchanged drafts" tests/govkit/check-route.test.mjs` passes, and `node --test --test-name-pattern "open one wanted item" tests/govkit/open.test.mjs` passes.
Where: a worker.

### 2. Corrections go only as far back as they must
Realizes: A correction goes only as far back as it must; Fresh workers by default
Read: govkit/cards/planning.md, govkit/bin/lib/action.mjs, govkit/bin/lib/complete.mjs, govkit/bin/govkit.mjs, govkit/records/plan-ledger.md, tests/govkit/render.test.mjs, tests/govkit/records.test.mjs, tests/govkit/action.test.mjs, govkit/docs/hand-over.md. Task 1 comes first, because both tasks edit `govkit/cards/planning.md`.
- 2.1 govkit/cards/planning.md: a route `delivery corrected` → execute (Kind: next) exists, decided by a re-entry step that settles a delivery review's findings as needing only the delivery corrected. It does not stop for the owner.
- 2.2 govkit/cards/planning.md: the last sentence of Notes says that when more than half of an approved meaning is replaced, planning goes to a fresh context, the plan is new, and its review is a first review by a fresh worker.
- 2.3 govkit/bin/lib/action.mjs: the `delivery corrected` route runs `checkReviewedPlan`, and is refused `plan-moved` when the plan changed or was written again since its review.
- 2.4 govkit/bin/lib/action.mjs: `plan written` accepts `--unchanged "<why>"` in place of `--owner` when the Meaning differs from the approved one.
- 2.5 govkit/bin/lib/action.mjs: `--unchanged` is refused when the plan ledger holds no approval, and when the reason is empty, holds a line break, or holds `<` or `>` (a header value holding `<…>` is refused by `validateEntry`, `records.mjs:105`, so such a reason would break every later plan-review route).
- 2.6 govkit/bin/lib/action.mjs: a commit made with `--unchanged` carries the trailer `Govkit-Meaning-Unchanged: <why>`, and `approvedMeaning` and `meaningUnchanged` take that commit as the baseline.
- 2.7 govkit/bin/lib/action.mjs: a plan-review entry's `meaning-unchanged` is written `wording: <why>` when the newest `plan written` commit carries the trailer and the Meaning is as it left it.
- 2.8 govkit/bin/lib/action.mjs: `checkIndependent` allows a same-context review when the branch already holds a committed route of the same action whose ledger entry's `reviewer` line starts with `independent`.
- 2.9 govkit/records/plan-ledger.md: the template line reads `meaning-unchanged: <yes, no, or "wording: " and the reason> (written by the command)`.
- 2.10 govkit/bin/govkit.mjs: the `--unchanged` flag is passed through and appears in the usage line.
- 2.11 govkit/bin/lib/complete.mjs: `accepted --check` with offered follow-ups passes and prints `offered follow-ups, to be set open or dropped with the owner's words before the route: <ids>`. The real route keeps its `follow-ups-offered` refusal.
- 2.12 tests/govkit/render.test.mjs: line 46 lists `delivery corrected` among planning's open-stage routes.
- 2.13 tests/govkit/records.test.mjs: lines 128-129 match the new template line.
- 2.14 tests/govkit/action.test.mjs: the three new tests named in Tests for task 2 are in place.
- 2.15 tests/govkit/check-route.test.mjs: the test "accepted --check lists offered follow-ups; the route still refuses them" is in place.
- 2.16 govkit/docs/action-command.md: the "One exception" paragraph and the added paragraphs match Documentation.
- 2.17 govkit/docs/hand-over.md: "Independent review" says what Documentation says.
Proof: `node --test --test-name-pattern "delivery corrected goes to execute|a re-review may be made in context|plan written with --unchanged" tests/govkit/action.test.mjs` passes; `node --test tests/govkit/render.test.mjs` passes; `node --test --test-name-pattern "accepted --check lists offered|validateEntry reports empty template keys" tests/govkit/check-route.test.mjs tests/govkit/records.test.mjs` passes.
Where: a worker, after task 1.

### 3. The cards, rules and constitution say it
Realizes: The delivery review observes each proof; A correction goes only as far back as it must; Fresh workers by default; Every ask can be answered with one word
Read: govkit/docs/placement.md, then each file named below.
- 3.1 govkit/rules/findings.md: the planner settles what each finding touches (meaning, tasks or delivery) and writes why, saying so where it differs from the reviewer. A planning-record correction that leaves the meaning unchanged needs no owner stop (a changed Meaning goes with `plan written --unchanged "<why>"`). A delivery-only finding takes `delivery corrected`. A meaning change stops for the owner. A re-review is made in the planner's context. A plan with over half its meaning replaced starts again, with a first review.
- 3.2 govkit/cards/plan-review.md: on re-entry the review is made in the planner's context, reading the earlier findings in the plan ledger and `git diff <the commit the earlier review saw>..HEAD`. A correction that changed the meaning is a finding that touches the meaning.
- 3.3 govkit/cards/plan-review.md: step 1's "Blocked if … the Meaning has changed since its approval" gains "unless its `meaning-unchanged` line says it was written with `--unchanged`; then judge the reason".
- 3.4 govkit/cards/plan-review.md: a proof is one named test or one short check; a suite or a long job is a finding.
- 3.5 govkit/cards/delivery-review.md: on re-entry the review is made in the planner's context, with the same reading as 3.2.
- 3.6 govkit/cards/delivery-review.md: the first review runs each task's proof once under `timeout 120` and records the command, exit code and last lines. A run stopped at the limit is a finding that the proof is too slow. A failing proof is a finding. The worker's evidence is its account. A re-review reruns only corrected tasks' proofs.
- 3.7 govkit/records/plan-ledger.md: the delivery-review entry has a "Proofs run" section.
- 3.8 govkit/standards/testing.md: a proof is one named test or one short check; a suite or a long job is a finding.
- 3.9 govkit/cards/worker.md: step 1 has one sentence: a task handed after a delivery review with findings reads the finding lines of the newest delivery-review entry in the plan's ledger, and corrects only what they name for the task.
- 3.10 govkit/cards/execute.md: the worker's evidence records what it ran, as its account.
- 3.11 govkit/cards/execute.md: on re-entry by `delivery corrected`, only what the settled delivery findings name is corrected. The planner fixes it if it is a small, bounded, low-risk edit and says why in the evidence. Otherwise it hands it to a worker. Each corrected task gets a new evidence entry, which tells the re-review which proofs to run again.
- 3.12 govkit/rules/independent-review.md: first reviews are fresh, re-reviews are in the planner's context.
- 3.13 govkit/rules/follow-ups.md: the order is the check (`accepted --check`, which lists the offered follow-ups), one ask listing every offered follow-up, each set `open` with the owner's words, then the route. One yes accepts, merges and keeps them all.
- 3.14 govkit/cards/completion.md: the `accept` Ask follows the same order as 3.13.
- 3.15 the source of the always-on rule "Speaking with the owner": every ask gives the options, recommends one and ends "Say yes to …"; one decision per yes; at completion one yes accepts, merges and keeps every offered follow-up.
- 3.16 AGENTS.md: regenerated from that source with `node govkit/bin/render.mjs --static`.
- 3.17 govkit/constitution.md: clauses 11 and 12 end "Its first review is made by a fresh worker, unless the change is a small, bounded, low-risk edit; a re-review of corrections is made in the planner's context."
- 3.18 govkit/constitution.md: clause 13 reads "first reviews by a fresh worker".
- 3.19 govkit/constitution.md: the definition of a small, bounded, low-risk edit ends "Only such work, and a re-review of corrections, is done or reviewed in the planner's own context. See clauses 11 to 14."
Proof: `node govkit/bin/check-cards.mjs` exits 0.
Where: a worker on a strong model, with `govkit/docs/placement.md` in its packet, after task 2.

### 4. Corrections after the delivery review
Realizes: What is recorded as approved is what was shown; The delivery review observes each proof; A correction goes only as far back as it must
Read: delivery review findings (ledger entry 10), govkit/bin/lib/action.mjs, govkit/bin/lib/hand.mjs, govkit/bin/lib/render.mjs, the four test files named below. This task corrects what those findings name, and nothing else.
- 4.1 govkit/bin/lib/action.mjs (`shownOf`, line 38): the "Shown to the owner" section runs to the next line starting `## ` or to the end of the body, not to the end of its first line (the `m` flag makes `$` match at each line end).
- 4.2 tests/govkit/check-route.test.mjs: in the test "an approval changed after the check is refused and the check prints its summary…", the approval has a several-line "Shown to the owner" section with a blank line and a bullet list, and the test asserts the check prints all of it.
- 4.3 govkit/cards/delivery-review.md: step 2 says a proof that is not a command is recorded as what the reviewer observed and where.
- 4.4 govkit/records/plan-ledger.md: the "Proofs run" section of the delivery-review entry says the same.
- 4.5 govkit/bin/lib/action.mjs: a function returns the reasons from the `Govkit-Meaning-Unchanged` trailers of every `plan written` commit on the branch since the last plan-review route.
- 4.6 govkit/bin/lib/action.mjs: when it returns any reasons, the plan-review entry's `meaning-unchanged` line is `wording: ` and the reasons joined with `; `. It stays `no` when the Meaning at HEAD is not the one last written, whatever the function returns.
- 4.7 govkit/bin/lib/action.mjs: `govkit start plan-review` prints the reasons in its inputs.
- 4.8 govkit/bin/lib/hand.mjs: `reviewInputs` adds the input `Written with --unchanged since the last plan review: <reasons>` to every plan-review packet, first, full and bounded alike (after an `--unchanged` write the packet is the full one, `hand.mjs:124-126, 155`).
- 4.9 tests/govkit/action.test.mjs: in "plan written with --unchanged records the reason and needs no owner…", a second, free `plan written` comes after the `--unchanged` one and before the plan-review route. The test asserts the committed line still quotes the reason and the start output prints it.
- 4.10 tests/govkit/hand.test.mjs: "re-review: a changed Meaning gives the full plan-review packet…" asserts the new input. If its fixture cannot cheaply take an `--unchanged` route, the `--unchanged` test in `action.test.mjs` hands one plan review and asserts the packet instead.
- 4.11 govkit/bin/lib/render.mjs (`renderCard`, line 81): on the intent stage, a step that `splitOf` lists in `settle` does not count as a deciding step. A route decided only by such steps (`delivery corrected`) is printed on the open stage alone. The planning card is not changed.
- 4.12 tests/govkit/render.test.mjs: line 45 lists the intent-stage routes without `delivery corrected` again.
Proof: `node --test --test-name-pattern "an approval changed after the check is refused" tests/govkit/check-route.test.mjs` passes; `node --test --test-name-pattern "plan written with --unchanged" tests/govkit/action.test.mjs` passes; `node --test tests/govkit/render.test.mjs` passes; the one hand test changed passes, named by `--test-name-pattern`; `node govkit/bin/check-cards.mjs` exits 0.
Where: a worker.

## Record
- Source: plans/observed-proofs-and-cheap-corrections/plan.md, the current plan. Approvals, reviews, evidence and completion are in the plan ledger beside it.
- Approved by the owner before the tasks were written, from the summary recorded in the approval entry.
- Independent review: yes
- Budget: $6 printed; stop at $9 printed.
