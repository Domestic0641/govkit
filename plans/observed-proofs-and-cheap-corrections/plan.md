# Plan: observed-proofs-and-cheap-corrections

Items: shown-summary-checked, corrections-cost-their-worth, asks-and-task-writing, proofs-observed-by-review

## Meaning

Approved by the owner before the tasks are written. Approved by the owner from the summary recorded in the approval entry. What the change makes true is in its
items: the requirements they add, change or remove. The meaning says how.

- **Shown to the owner:** what changes where:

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

- **Decisions:**
  - The guard covers the whole approval entry, not only its "Shown" section: simpler, and nothing written before the ask can drift. Rejected: fingerprinting one section.
  - Delivery corrections go back through a planning route to execute, not a new findings route on delivery-review: the default findings route to planning and `nextOf` stay as they are, and the planner holds the judgment. Rejected: changing the default route (more code, two places decide).
  - A same-context re-review is allowed by the command once an independent review of that action is on the branch. "Effectively new" (over half the meaning replaced) is the planner's judgment, as clause 14 already makes it, and starts planning again; the command does not measure it. Rejected: a command-side measure.
  - The delivery reviewer runs proofs, with a two-minute stop per run; the kit runs nothing. Rejected: the command running proofs (the owner chose the simpler form).
  - A wording-only Meaning correction needs a written reason the re-review checks. Rejected: no record (the drift would be invisible). The reason goes in the commit's `Govkit-Meaning-Unchanged` trailer, and the next plan review's `meaning-unchanged` line quotes it, so it lands in the plan ledger; that commit becomes the baseline for later free routes, and the flag is refused on a plan with no approval.
- **Measured by:**
  - `shown-summary-checked · What is recorded as approved is what was shown · 1: the check prints the summary that I then show the owner.`
  - `shown-summary-checked · What is recorded as approved is what was shown · 2: after a word of the approval changes, the owner route refuses and names it.`
  - `shown-summary-checked · What is recorded as approved is what was shown · 3: with no check, the owner route refuses and says to check first.`
  - `shown-summary-checked · What is recorded as approved is what was shown · 4: the recorded approval differs from the checked draft only by the owner's words, the route, the date and the time of the check.`
  - `shown-summary-checked · What is recorded as approved is what was shown · 5: when the owner picks another next step, the route taken records it and the approval text is as checked.`
  - `corrections-cost-their-worth · Fresh workers by default · 1: a handed task's Where line names a worker.`
  - `corrections-cost-their-worth · Fresh workers by default · 2: a task kept by the planner says why on its Where line.`
  - `corrections-cost-their-worth · Fresh workers by default · 3: the first plan review and first delivery review of this change come from fresh workers.`
  - `corrections-cost-their-worth · Fresh workers by default · 4: a plan marked as a small edit may have its reviews made by the planner, with the reason in the plan.`
  - `corrections-cost-their-worth · Fresh workers by default · 5: a re-review after corrections is recorded as made in the planner's context and reads the earlier findings and what changed.`
  - `corrections-cost-their-worth · Fresh workers by default · 6: the planning card says a plan with over half its meaning replaced starts again, with a first review.`
  - `corrections-cost-their-worth · A correction goes only as far back as it must · 1: each settled finding line says what it touches and why, and where it differs from the reviewer.`
  - `corrections-cost-their-worth · A correction goes only as far back as it must · 2: a wording-only Meaning correction is written without the owner, with its reason in the plan ledger.`
  - `corrections-cost-their-worth · A correction goes only as far back as it must · 3: the re-review card says a correction that did change the meaning is a finding for the owner.`
  - `corrections-cost-their-worth · A correction goes only as far back as it must · 4: a delivery-only finding goes from planning straight to execute and back to the delivery review, with no plan review and no owner stop.`
  - `corrections-cost-their-worth · A correction goes only as far back as it must · 5: a finding that changes the meaning still stops for the owner.`
  - `proofs-observed-by-review · The delivery review observes each proof · 1: the delivery review entry lists, per task, the command, exit code and last lines.`
  - `proofs-observed-by-review · The delivery review observes each proof · 2: a failing proof appears as a finding for its task.`
  - `proofs-observed-by-review · The delivery review observes each proof · 3: the plan review card names a suite-sized proof as a finding.`
  - `proofs-observed-by-review · The delivery review observes each proof · 4: a run stopped at two minutes is recorded as stopped, with a finding that the proof is too slow.`
  - `proofs-observed-by-review · The delivery review observes each proof · 5: the delivery review card says the worker's evidence is its account and the review's run is the proof of record.`
  - `proofs-observed-by-review · The delivery review observes each proof · 6: a re-review reruns only the corrected tasks' proofs.`
  - `asks-and-task-writing · Every ask can be answered with one word · 1: every ask I put to the owner gives the options, one recommended, and "Say yes to …".`
  - `asks-and-task-writing · Every ask can be answered with one word · 2: two decisions are asked as two, each with its own yes.`
  - `asks-and-task-writing · Every ask can be answered with one word · 3: the completion ask takes one yes for acceptance, merge and offered follow-ups.`
  - `asks-and-task-writing · Tasks are written from the code they change · 1: checking an early Meaning prints the step that says to read the code before writing tasks.`
  - `asks-and-task-writing · Tasks are written from the code they change · 2: the planning card sends an unclear task's feasibility to a research worker before review.`
- **Independent review:** yes
- **Budget:** $6 as the kit prints it (the kit leaves out cache-write tokens; about $10 true). Work stops for the owner at $9 printed.
- **Leaves out:** wording corrections to approved items and purposes on the records branch: they stay the owner's to change. The acceptance at completion keeps its own guard. Resuming the earlier reviewer; the kit running proofs; a re-send record; counting review rounds by command; folding the constitution into capabilities (its follow-up stays open); faster tests. No open plan overlaps.
- **Research relied on:**
  - `#6`: the approval is fingerprinted nowhere today; the route order in action.mjs; how a delivery correction can reach execute; where the write-tasks step is printed.

## Tasks

Written after the approval: the tests, the documentation, then the tasks.
Each task traces to a line of the meaning.

### Tests

Always filled, so that the plan shows tests were considered.

- A changed approval entry is refused after the check, and the check prints its "Shown to the owner" section · the guard leaving the approval out again, as it does now · one route test on a fixture plan is the cheapest way to see both · task 1 (`tests/govkit/check-route.test.mjs`, new test "an approval changed after the check is refused and the check prints its summary")
- The route writes `checked:` and nothing else after the check · a later edit writing more than the owner's words · the same fixture, one more assertion on the committed entry · task 1 (same test)
- Existing tests that assert the order this change reverses, changed in place · the old order passing unseen · they are already in the completion check · task 1: `check-route.test.mjs` "an owner route refuses a draft changed since the check, and names it" (its last part, lines 107-110: an approval edited after the check is now refused `changed-since-check`), and "an owner route records unchanged drafts; tasks and withdraw are not compared" (lines 128-138: the approval entry is written before the check; the early-Meaning message says to write it before checking and holds the `write-tasks` step, asserted by its label); `tests/govkit/open.test.mjs` "open one wanted item" (line 62, the new last line); any other test in `check-route.test.mjs` or `open.test.mjs` that writes the approval after the check changes the same way, and the evidence names it; task 2: `tests/govkit/render.test.mjs` line 46 (planning's open-stage routes include `delivery corrected`)
- `delivery corrected` goes to execute only while the plan is unchanged since its review, and execute can then be started · a delivery correction slipping a plan change past the plan review · one route test with the plan edited and one without · task 2 (`tests/govkit/action.test.mjs`, test "delivery corrected goes to execute only with the reviewed plan")
- A second review of the same action may be made in the planner's context once an independent one is committed · first reviews losing their independence · one route test: the first same-context review is refused, the second is taken · task 2 (`tests/govkit/action.test.mjs`, test "a re-review may be made in context after an independent review")
- `plan written --unchanged "<why>"` takes a wording-only Meaning change without the owner, writes the trailer, and is refused on a plan with no approval or with a reason that is empty, holds a line break, or holds `<` or `>`; the next plan-review route commits `meaning-unchanged: wording: <why>` · a real meaning change passing without the owner unrecorded, or the review entry refused by the validator · one route test that goes on to one plan-review route · task 2 (`tests/govkit/action.test.mjs`, test "plan written with --unchanged records the reason and needs no owner"); `tests/govkit/records.test.mjs` lines 128-129 change to the new template line
- `accepted --check` with an offered follow-up passes and lists it; the real route still refuses `follow-ups-offered` · the one-yes acceptance being impossible to check before the ask · one route test · task 2 (`tests/govkit/check-route.test.mjs`, test "accepted --check lists offered follow-ups; the route still refuses them")
- The cards, rules, templates and standards still load and pass the schema checks · a card edit breaking the schema · `node govkit/bin/check-cards.mjs` is the existing check · task 3

How the scenarios are shown at completion: `bin/govkit` runs the kit as on main, so this change's own approvals and reviews are made with the old command and cards. The scenarios of shown-summary-checked, of the code parts of corrections-cost-their-worth, and asks-and-task-writing's "Tasks are written from the code they change · 1" (the printed step) are shown by the tests above; those of proofs-observed-by-review, asks-and-task-writing and the card parts of corrections-cost-their-worth by the rendered cards (`node govkit/bin/render.mjs <action>`) and the rule texts as changed, read by the delivery review.

### Documentation

Always filled, so that the plan shows documentation was considered. Only
two things are documented: the policy or context that shaped or constrained
the code, and documentation for users. Nothing that can be read from the
code.

- `govkit/docs/action-command.md`, "What `route` checks", item 5 · whoever changes the command · policy · task 1 replaces its sentence "a check (`--check`) must have been run before, and every draft it saw must be unchanged since" with the first text below; task 2 replaces, in the "One exception" paragraph, "A changed Meaning, or one never approved, is refused `needs-owner` as before." with "A changed Meaning passed without `--unchanged`, or one never approved, is refused `needs-owner` as before.", and adds the second and third texts after that paragraph:

  > a check (`--check`) must have been run before, and every draft it saw, the approval entry included (all but the header lines the route writes), must be unchanged since. The approval entry is written before the check; for `accepted` the completion entry is still written after the answer and is not compared, and the check lists any offered follow-up instead of refusing. The check prints the approval's "Shown to the owner" section as the text to put to the owner, and the route writes the time of the check in the entry's `checked:` line.

  > A second exception: `plan written --unchanged "<why>"` takes a Meaning changed only in wording or an implementation detail without the owner's words, on a plan whose ledger holds an approval. The reason is written in the commit's `Govkit-Meaning-Unchanged` trailer, and the next plan review's `meaning-unchanged` line quotes it; that review judges it, and a correction that did change the meaning is a finding for the owner.

  > `delivery corrected`, a planning route to execute, is taken after a delivery review's findings that need only the delivery corrected. It needs no owner words and is refused (`plan-moved`) when the plan changed, or was written again, since its review passed.

- `govkit/docs/hand-over.md`, "Independent review" · whoever changes the command · policy · task 2 adds after the first paragraph:

  > This holds for the first review of each kind on the branch. Once an independent review of an action is committed there, a later review of that action, a re-review of corrections, may be made in the planner's context, with `reviewer: same context`.

### 1. The approval is guarded as shown

- **Realizes:** Shown to the owner; Decisions; shown-summary-checked · What is recorded as approved is what was shown; asks-and-task-writing · Tasks are written from the code they change; asks-and-task-writing · Every ask can be answered with one word (the planning card's asks)
- **Do:** In `govkit/bin/lib/action.mjs`, `route`: under `--check` on an owner route, an unwritten approval entry (governance-ledger or plan-ledger approval; not the completion entry) is refused (`record-missing`), no longer reported as "still to write after the owner answers"; fingerprint the approval drafts (governance-ledger and plan-ledger approval) with the header lines `authority`, `date`, `route` and `checked` removed, so a later change to anything else in them is refused; on a passing check print the entry's "Shown to the owner" section after the check lines, headed "Put this to the owner:"; on the owner route write `checked: <ISO time of the stored check>` (store the time in the start record's `check`). Change the early-Meaning `plan-invalid` message to say the approval entry is written before the check and the owner asked after it, and append the text of the planning card's `write-tasks` step. Add `checked:` "(written by the command)" to the approval entry in `govkit/records/governance-ledger.md` and `govkit/records/plan-ledger.md`. In `open`, change the last line to `Then: govkit route planning <name> "plan written" --check, then ask the owner`. In `govkit/cards/planning.md`: `write-intent` and `write-meaning` come before their ask, with the summary written in full; each ask says to show the text the check printed, unchanged, and that "What comes next" holds the recommendation while the route taken records the owner's choice; `approve-intent`'s one-small-item case becomes one stop with two asks, intent and meaning, each with its own yes; `write-tasks` says to read the code each task changes at the current commit before writing it, and to hand to a research worker any task whose feasibility is unclear. Write the new test and change the existing ones named in Tests for task 1; while working, run `check-route.test.mjs` and `open.test.mjs` whole and change any other test that asserts the old order; apply the documentation for task 1.
- **Proof:** `node --test --test-name-pattern "an approval changed after the check is refused|an owner route refuses a draft changed since the check|an owner route records unchanged drafts" tests/govkit/check-route.test.mjs` passes, and `node --test --test-name-pattern "open one wanted item" tests/govkit/open.test.mjs` passes.
- **Where:** a worker.

### 2. Corrections go only as far back as they must

- **Realizes:** Shown to the owner; Decisions; corrections-cost-their-worth · A correction goes only as far back as it must; corrections-cost-their-worth · Fresh workers by default
- **Do:** In `govkit/cards/planning.md`, add the route `delivery corrected` → execute (Kind: next), decided by a step on re-entry that settles a delivery review's findings as needing only the delivery corrected; it does not stop for the owner. In `govkit/bin/lib/action.mjs`: on that route run `checkReviewedPlan` (refused `plan-moved` when the plan changed or was written again since its review). On `plan written`, accept `--unchanged "<why>"` in place of `--owner` when the Meaning differs from the approved one: refused when the plan ledger holds no approval, and refused when the reason is empty, holds a line break, or holds `<` or `>` (a header value holding `<…>` is refused by `validateEntry`, `records.mjs:105`, so such a reason would break every later plan-review route); adds the trailer `Govkit-Meaning-Unchanged: <why>` to the commit; `approvedMeaning` and `meaningUnchanged` then take that commit as the baseline; a plan-review entry's `meaning-unchanged` is written `wording: <why>` when the newest `plan written` commit carries the trailer and the Meaning is as it left it. So that it validates, change the template line in `govkit/records/plan-ledger.md` from `meaning-unchanged: <yes | no> (written by the command)` to `meaning-unchanged: <yes, no, or "wording: " and the reason> (written by the command)`, and change `tests/govkit/records.test.mjs` lines 128-129 to match. In `govkit/bin/lib/complete.mjs`, `accepted --check` with offered follow-ups passes and prints `offered follow-ups, to be set open or dropped with the owner's words before the route: <ids>`; the real route keeps its `follow-ups-offered` refusal. In `govkit/cards/planning.md` Notes, the last sentence becomes "When more than half of an approved meaning is replaced, hand planning to a fresh context; the plan is new, and its review is a first review, by a fresh worker." Pass the flag through `govkit/bin/govkit.mjs` and its usage line. In `checkIndependent`, allow a same-context review when the branch already holds a committed route of the same action whose ledger entry's `reviewer` line starts with `independent`. Change `tests/govkit/render.test.mjs` line 46 and `records.test.mjs` lines 128-129, and write the four new tests named in Tests for task 2; apply the documentation for task 2.
- **Proof:** `node --test --test-name-pattern "delivery corrected goes to execute|a re-review may be made in context|plan written with --unchanged" tests/govkit/action.test.mjs` passes; `node --test tests/govkit/render.test.mjs` passes; `node --test --test-name-pattern "accepted --check lists offered|validateEntry reports empty template keys" tests/govkit/check-route.test.mjs tests/govkit/records.test.mjs` passes.
- **Where:** a worker, after task 1 (both edit `govkit/cards/planning.md`).

### 3. The cards, rules and constitution say it

- **Realizes:** Shown to the owner; proofs-observed-by-review · The delivery review observes each proof; corrections-cost-their-worth · A correction goes only as far back as it must; corrections-cost-their-worth · Fresh workers by default; asks-and-task-writing · Every ask can be answered with one word
- **Do:** Read `govkit/docs/placement.md` first. Then:
  - `govkit/rules/findings.md`: the planner settles what each finding touches (meaning, tasks or delivery) and writes why on its line, saying so where it differs from the reviewer; a planning-record correction that leaves the meaning unchanged needs no owner stop (a changed Meaning goes with `plan written --unchanged "<why>"`); a delivery-only finding takes `delivery corrected`; a meaning change stops for the owner; a re-review is made in the planner's context; a plan with over half its meaning replaced starts again, with a first review.
  - `govkit/cards/plan-review.md` and `govkit/cards/delivery-review.md`, step 1: on re-entry the review is made in the planner's context, reading the earlier review's findings in the plan ledger and `git diff <the commit the earlier review saw>..HEAD`; a correction that changed the meaning is a finding that touches the meaning. Plan-review step 1's "Blocked if … the Meaning has changed since its approval" gains "unless its `meaning-unchanged` line says it was written with `--unchanged`; then judge the reason".
  - `govkit/cards/delivery-review.md` and the delivery-review entry in `govkit/records/plan-ledger.md`: a "Proofs run" section; the first review runs each task's proof once under `timeout 120`, recording the command, exit code and last lines; a run stopped at the limit is a finding that the proof is too slow; a failing proof is a finding; the worker's evidence is its account; a re-review reruns only corrected tasks' proofs.
  - `govkit/cards/plan-review.md` and `govkit/standards/testing.md`: a proof is one named test or one short check; a suite or a long job is a finding.
  - `govkit/cards/worker.md` step 1: one sentence: a task handed after a delivery review with findings reads the finding lines of the newest delivery-review entry in the plan's ledger, and corrects only what they name for the task.
  - `govkit/cards/execute.md`: the worker's evidence records what it ran, as its account. On re-entry by `delivery corrected`: correct only what the settled delivery findings name; the planner makes a fix itself when it is a small, bounded, low-risk edit and says why in the evidence, otherwise hands it, and the worker reads the finding lines in the delivery review's entry in the plan ledger, which the worker card names; each corrected task gets a new evidence entry, which tells the re-review which proofs to run again.
  - `govkit/rules/independent-review.md`: first reviews fresh, re-reviews in the planner's context.
  - `govkit/rules/follow-ups.md` and `govkit/cards/completion.md` `accept` Ask: the order is the check (`accepted --check`, which lists the offered follow-ups), one ask listing every offered follow-up, then each set `open` with the owner's words, then the route; one yes accepts, merges and keeps them all.
  - The always-on rule "Speaking with the owner" (its source, then `node govkit/bin/render.mjs --static` into AGENTS.md): every ask gives the options, recommends one and ends "Say yes to …"; one decision per yes; at completion one yes accepts, merges and keeps every offered follow-up.
  - `govkit/constitution.md`: clauses 11 and 12 end "Its first review is made by a fresh worker, unless the change is a small, bounded, low-risk edit; a re-review of corrections is made in the planner's context."; clause 13 reads "first reviews by a fresh worker"; the definition of a small, bounded, low-risk edit ends "Only such work, and a re-review of corrections, is done or reviewed in the planner's own context. See clauses 11 to 14."
- **Proof:** `node govkit/bin/check-cards.mjs` exits 0.
- **Where:** a worker on a strong model, with `govkit/docs/placement.md` in its packet, after task 2.

### 4. Corrections after the delivery review

- **Realizes:** shown-summary-checked · What is recorded as approved is what was shown; proofs-observed-by-review · The delivery review observes each proof; corrections-cost-their-worth · A correction goes only as far back as it must
- **Do:** Correct what the delivery review's findings (ledger entry 9) name, and nothing else:
  - `govkit/bin/lib/action.mjs:38`, `shownOf`: the section runs to the next line starting `## ` or to the end of the body, not to the end of its first line (the `m` flag makes `$` match at each line end). In `tests/govkit/check-route.test.mjs`, test "an approval changed after the check is refused and the check prints its summary…": give the approval a "Shown to the owner" section of several lines with a blank line and a bullet list in it, and assert the check prints all of it.
  - `govkit/cards/delivery-review.md` step 2 and the "Proofs run" section of the delivery-review entry in `govkit/records/plan-ledger.md`: a proof that is not a command is recorded as what the reviewer observed and where.
  - The `--unchanged` reason reaches the plan reviewer and the ledger. A function in `action.mjs` returns the reasons from the `Govkit-Meaning-Unchanged` trailers of every `plan written` commit on the branch since the last plan-review route. When it returns any: the plan-review entry's `meaning-unchanged` line is `wording: ` and those reasons joined with `; ` (not only the newest commit's); `govkit start plan-review` prints them in its inputs; the bounded re-review packet's "Meaning" section (`govkit/bin/lib/hand.mjs`, near line 158) adds `Written with --unchanged since the earlier review: <reasons>.` In `tests/govkit/action.test.mjs`, test "plan written with --unchanged records the reason and needs no owner…": take a second, free `plan written` after the `--unchanged` one and before the plan-review route, and assert the committed line still quotes the reason and the start output prints it.
  - `govkit/cards/planning.md`: the route `delivery corrected` is listed on the open stage only, as the stage split in `govkit/bin/lib/render.mjs` (`splitOf`) does for other open-stage routes; `tests/govkit/render.test.mjs` line 45 lists the intent-stage routes without it again.
- **Proof:** `node --test --test-name-pattern "an approval changed after the check is refused" tests/govkit/check-route.test.mjs` passes; `node --test --test-name-pattern "plan written with --unchanged" tests/govkit/action.test.mjs` passes; `node --test tests/govkit/render.test.mjs` passes; `node govkit/bin/check-cards.mjs` exits 0.
- **Where:** a worker.
