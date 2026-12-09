# Needs: what the cards ask of a command

One row per input, write, check, git operation and dispatch that a card, a
record template or a rule asks a command to do. Step 5 of the plan matches
each row against the old kit's machinery. A row says what is needed, not
how.

Kinds: **input** (the command prints it for the action), **write** (the
command writes it into a record), **check** (the command refuses the route
until it holds), **git** (a branch, commit or merge), **dispatch** (the
command starts another context).

## Every action

| # | Kind | Need | Asked by |
|---|---|---|---|
| A1 | input | Render the action's card, with the rules its steps `Ref` and the templates of its Records | the schema (`legacy/schema/action-schema.md` §1, §2) |
| A2 | write | The header of each ledger entry | `records/header.md` |
| A3 | check | Every record whose producing step ran is drafted, with no template heading left empty | every card, Records |
| A4 | check | No finding line is `open`, unless the route is `findings` | `rules/findings.md` |
| A5 | git | One commit per route, holding the action's records; nothing is committed before the route | the schema §1, "The one commit invariant" |
| A6 | input | `rules/always.md` loaded in every session | `rules/always.md` |
| A7 | check | The cards parse: step types, labels, `Produces`, `Decided by`, `Options` | the schema §9 |
| A8 | check | A ledger entry already committed is not edited, except a bracketed status or a tick | `records/README.md` |
| A10 | input | What is next for a capability or a plan, derived from its entries; a start that is out of order is refused, with the action that is next | `records/README.md`; reuse of the old admission code |
| A11 | check | A started session's model and reasoning level are the owner's choice for its role at the narrowest of the hand-over, change, project and host levels, else those of the profile the ratings pick; anything else is refused | `rules/ratings.md`, "Who runs on what"; `docs/hand-over.md`, "Models"; `audit/underway.md`, addition 11 |
| A12 | write | The session's label (target, action), written by the action command and never by the agent | `audit/underway.md` |
| A9 | input | List a ledger's entries by header summary; print an entry by number | `records/README.md` |
| A13 | input | Only the steps of a card and the sections of a record whose `When:` condition holds for the plan's ratings, with a line on the card naming the steps left out and why; a plan with a `Review:` line is given all of them | the `When:` lines of the cards and of `records/plan.md` and `records/plan-ledger.md` |
| A14 | check | A record is complete when every section due for the plan's ratings is answered; a route decided only by steps that are not due is not offered | the same `When:` lines |
| A15 | dispatch | A hand-over that does not wait: the worker is started so that the host tells this session when it ends and wakes it at twice the expected time; the command prints the worker's name, the expected time and where that figure comes from, and when the first check is due | `conduct-research`, `hand-tasks`; Notes "A worker that is out" of the four cards that hand work |
| A16 | write | One command (`govkit next <name>`) for the notice and for a timed wake-up: a stopped worker's result in form is filed into the drafts, its session closed and its wake-ups removed, and what it found printed; one that stopped without a result is recorded as failed with its last words; one still running is shown with its minutes against the expected time and its last lines, and a next check lies ahead | `rules/always.md` 6; Notes "A worker that is out" |
| A17 | write | Move the next check of a worker that is out; stop a worker, which records its hand-over as failed and keeps its session; an hour past the first check only stopping or telling the owner is offered | Notes "A worker that is out" |
| A18 | input | On a host that cannot tell or wake a session, and outside any session: the hand-over says so and names the command that waits for the worker | Notes "A worker that is out"; `rules/ratings.md`, "What independent means" |

## purpose

| # | Kind | Need | Asked by |
|---|---|---|---|
| P1 | input | The owner's request, in their words | `read-context` |
| P2 | input | Every capability record | `read-context` |
| P3 | input | The research entries with their summaries | `read-context` |
| P4 | input | The `open` follow-ups for this capability or for `new capability`, with their notes | `read-context` |
| P5 | git | Commit the Purpose part, the approval entry and any research entries on the records branch | card Notes |

## planning

| # | Kind | Need | Asked by |
|---|---|---|---|
| L1 | input | The capability record | `read-context` |
| L2 | input | The owner's request, in their words, when there is a new one | `read-context` |
| L3 | input | The research entries with their summaries | `read-context` |
| L4 | input | The `open` follow-ups for this capability, with their notes | `read-context` |
| L18 | input | Every other capability's purpose and wanted items, in summary | `read-context` |
| L19 | input | The open plans, with the files and Delivered lines each touches | `read-context` |
| L20 | input | A flag on each research entry whose sources changed since its commit | `read-context` |
| L21 | check | A report the plan cites has the outcome `answered`, or the approval entry shows the owner saw that it has not | card Notes |
| L22 | check | Every `change` and `remove` names a Delivered line that exists and quotes it as it reads | `records/plan.md`, Meaning |
| L24 | git | On `withdrawn`: record the owner's words. A change whose ledger holds no approval of its plan loses its branch, folder and drafts, a plan recorded for its review included; a branch that holds an approval and commits is kept, and removed only on their release | card Notes |
| L5 | input | On re-entry: the plan as it stands and the `open` findings in its ledger | `read-context` |
| L6 | input | Which wanted items have every dependency delivered | `develop-meaning` |
| L7 | check | Every `Depends on` names a wanted item that exists; no cycle | `records/capability.md`, Wanted |
| L8 | git | Create the change's place: its branch, its folder and its workspace, at the owner's yes to what is wanted with "plan now", on each of the four ways. Nothing is committed on the branch until the plan is recorded: for simple work under that yes; for a plan with no design choice with no approval, for its review; for a plan with a design choice at the owner's yes to it, when the branch is first brought up to the default branch. Where no place was made at that yes, it is made when the plan is recorded | `approve-intent`, `develop-meaning`, `write-simple-tasks`, `write-tasks-for-review`, `approve-meaning` |
| L9 | git | At the route: commit the Wanted part, its approval and the research on the records branch, then the plan and its ledger on the change's branch | card Notes |
| L10 | check | Every scenario of the wanted item has a row in How each scenario is shown | `records/plan.md`, Meaning |
| L11 | check | The plan holds the three rating lines, Risk, Openness and Reach, each `low`, `middle` or `high` with a reason, and none is still marked a first guess when the owner is asked; a plan with a `Review:` line holds `check`, `review` or `challenge` with a Why, and not both | `records/plan.md`; `rules/ratings.md` |
| L25 | write | The first look: the three first-guess ratings with their reason, kept with the start; the one line to tell the owner and the line saying how far research goes; nothing is put to the owner while it is missing | `first-look`; `rules/ratings.md`, "Who rates, and when" |
| L26 | write | A rating set in the draft before the yes; after it a raise committed with its reason, a lower refused without the owner's words, the owner's words for a rating or for the simple path recorded on the line; a route refuses a rating lowered, or a path line added, in any other way | `develop-meaning`; `rules/ratings.md`, "Raising and lowering" |
| L27 | check | Parts affected lists at least one path that exists, and every file a task step names lies inside a listed part | `records/plan.md`, "Parts affected" |
| L28 | check | For simple work the one ask is the ask about what is wanted: the item whole, the first-look ratings, each known action that needs a yes, and the way the work goes; no parts and no tasks. Its plan, tasks included, is checked whole before `plan written`, which records the plan, its tasks and an approval entry holding the words of that yes, with no owner's words on the route; taken with the owner's words, for a plan put to them, it records those | `approve-intent`, `compare-with-item`, `write-simple-tasks` |
| L29 | git | For simple work `plan written` goes to `execute`. A plan whose firm ratings no longer fit the simple path is not recorded under the yes to what is wanted: it takes the way its ratings give. When a raise takes the work off the simple path after its plan was recorded, the plan review is next, then the ask on the reviewed plan (`plan approved`), and `execute` is refused until that yes is recorded | card Notes; `compare-with-item`; `rules/ratings.md`, "Who reviews" |
| L41 | write | The mark of work done in place, set by the session at the first look with the look or command that will show the edit right (`govkit level <name> in-place`): refused unless all three ratings are low and the item adds, changes or removes no requirement; removed by a raise of any rating; taken off by the same command, which sends the work to a planner as simple work | `first-look`, `edit-in-place`; `rules/ratings.md`, "Who reviews" |
| L42 | git | For work marked done in place: at the owner's yes to what is wanted the place is made and no planner is started. The route `done in place` compares the edit with the test (no requirement, at most two files, each on the project's list as the default branch held it before the edit, no change to that list, to the project's check or to its publishing setting), runs the command the mark names and the project's check, writes the record, merges, and prints a report that holds the change; it refuses an edit that fails the test, and a failed check merges nothing | `approve-intent`, `edit-in-place`; card Notes |
| L43 | check | For a plan beyond simple with openness low, `plan written` taken before any approval needs no owner's words: it commits the plan, its tasks and its ledger on the change's branch with no approval entry and starts the fresh reviewer. With openness middle or high it is refused without the owner's words | `write-tasks-for-review`, `approve-meaning` |
| L44 | write | The ask on a reviewed plan: the check of `plan approved` composes it from the plan and the ledger (the plan as it stands, what the review found, what was done about each point) and stores what was shown; the route, taken with the owner's words, writes the plan's approval entry and goes to `execute`. Until then no rating can be lowered, and `next` names this ask | `approve-reviewed-plan`; card Notes |
| L45 | input | The ask about what is wanted ends, for the item to begin on, with the way its first-look ratings and mark give, and when the owner is next asked or told. An ask on a plan prints first each decision that carries an "Ask" line | `approve-intent`, `develop-meaning`, `approve-meaning`, `approve-reviewed-plan` |
| L13 | check | Every task has a proof and names a line of the Meaning that exists | `records/plan.md`, Tasks |
| L16 | check | The Tests and Documentation sections are filled: "none" with a reason, or their entries | `records/plan.md` |
| L17 | input | The testing standard when the Tests section is not "none"; the documentation standard when the Documentation section is not "none": to the planner, to the worker of each such task, and to both reviewers | `standards/` |
| L14 | check | Every research entry number the plan cites exists | `records/plan.md`, Meaning |
| L15 | write | A follow-up's bracket becomes `taken: <item>` when an approved item takes it up | `rules/follow-ups.md` |
| L30 | input | The profile line: at the start of planning, the profile the project takes requests in on and where the session stands against it; after the first look and after every rating set, the profile the work calls for, where the session stands (weaker, enough, stronger, or cannot tell) and what follows | `read-context`, `first-look`, `develop-meaning`; card Notes; `rules/ratings.md`, "Who runs on what" |
| L31 | check | Once the work has ratings, nothing is put to the owner from a session that writes the plan and is weaker than the planner's profile, unless a choice of planner recorded with the owner's words covers that profile; a stronger session's ask carries the offer of the cheaper planner until such a choice is recorded. On the two ways where no ask comes before the plan is recorded (simple work, and a plan reviewed before the ask), `plan written` is refused for such a weaker session. A main session whose change goes to a planner, simple work included, is not checked | card Notes; `rules/ratings.md`, "Who runs on what" |
| L32 | input | After a change of the session's model: the profile the session is now on, as the last line of `govkit models <plan>` | card Notes |
| L33 | dispatch | Planning handed on: one visible session on the planner's profile, with the brief as its first message, recorded with the session that handed it on and not waited for; the first look and the drafts stay for it | card Notes; `rules/always.md` 6 |
| L35 | dispatch | The hand-on at the yes: the route `intent approved and planning` commits the intent, makes the change's place (L8) and starts one planner there, for simple work as for work beyond it: a session of its own titled `planning · <change>`, on the profile the ratings call for, with a first message written from the records; it prints the planner's name and workspace. The planner of simple work is told that the owner's yes to the item covers its plan, and when the plan goes to the owner all the same. For work marked done in place no planner is started (L42). On a host that cannot start a session the calling session carries on as the planner and is told so. A start that fails leaves the place and prints how to go on. `intent approved` starts nothing | `approve-intent`; the card's Purpose; `rules/always.md` 6 |
| L36 | dispatch | For an item that is already wanted: one command of a main session (`govkit hand <name> --unit planning --items <id>`) makes the place and starts the planner as L35 does, and refuses without a first look | `understand` |
| L37 | check | The refusal: while a change's planner is there (its session running or idle), every command that writes for the change is refused from the session that handed it on, naming the planner and its workspace; it lifts when the planner's session is closed, gone or never came up, or cannot be read; the planner and any other session are not refused | `rules/always.md` 6; the card's Purpose; `approve-intent` |
| L38 | write | The session's name: `main · <change>` for a session that starts planning outside a change's folder and `planning · <change>` inside it, set by the command; `main · <keyword>` set by `govkit name <keyword>`, which says so on a host that cannot name sessions and never replaces a planner's or a finished change's name | `rules/always.md` 6 |
| L39 | input | For a main session whose change goes to a planner: at the first look, the profile the planner will start on, with no stop; in the ask about what is wanted, a line naming that profile, its model and effort and the ratings that picked it | `first-look`, `approve-intent`; card Notes, "The session's profile" |
| L40 | input | The number of files a planning session reads itself before research, three unless the project sets another, printed at the start of planning | `conduct-research`; `rules/research.md`, "The session that plans reads little itself" |
| L34 | check | A task's `Profile:` line names one of the six profiles and gives a reason | `records/plan.md`, Tasks |

## plan-review

| # | Kind | Need | Asked by |
|---|---|---|---|
| R1 | input | At the plan's commit: the Purpose, the wanted item, the research entries the plan cites, the Meaning and the Tasks | `read-plan` |
| R2 | write | The commit reviewed, each input supplied, the reviewer and model | `records/plan-ledger.md, plan-review` |
| R3 | check | Whether the owner has approved the plan yet. For an approved plan: the Meaning is unchanged since its approval entry; write the result. For a plan reviewed before the owner is asked: the inputs say that it is not yet approved, and nothing in it is given as approved | `read-plan` |
| R4 | dispatch | For the first review of a plan with ratings, and for a plan whose Review line says review or challenge: a worker in a fresh context that gets R1, the template and the ratings with their reasons, and nothing from the planner; started by the route `plan written`, which names the command where it could not start one; the review comes back as A16 says | `rules/ratings.md`, "Who reviews" and "What independent means"; card Notes |
| R5 | check | When R4 holds, the entry's reviewer is `independent` | `rules/ratings.md` |
| R6 | check | When openness is raised to middle or high after the plan review passed, `execute` is refused until the plan is checked again on the two questions for an open problem | `rules/ratings.md`, "Who reviews" |
| R7 | check | While a plan's review has passed and the owner has not approved the plan (a plan reviewed before the ask, or simple work raised off its path after its plan was recorded): `passed` goes to `planning`, and `execute`, the delivery review and completion are refused, naming the ask (L44) | card Notes; `read-tasks` of `cards/execute.md`; `rules/ratings.md`, "Who reviews" |
| R8 | check | A correction of a plan the owner has not approved yet, of its Meaning too, is recorded by `corrected` with no owner; a fresh reviewer reads the plan again only when over half of its meaning was replaced | `rules/findings.md`, "Who settles it"; `approve-reviewed-plan` |

## execute

| # | Kind | Need | Asked by |
|---|---|---|---|
| E1 | input | The Tasks and, for each, the Meaning lines it realizes | `read-tasks` |
| E2 | dispatch | An executor in a fresh context for the whole action, when the planner hands it over | card Notes |
| E3 | dispatch | A worker for a task or a group of tasks, with E1 for those tasks and nothing else, started on the profile the tasks call for (the executor, or their `Profile:` line); tasks of different profiles are refused in one hand, naming which go together; handed by the planner's own command and never by a route, without a wait (A15) | `hand-tasks` |
| E4 | write | The commit and the task number on each evidence entry | `records/plan-ledger.md, evidence` |
| E5 | check | Every task has an evidence entry with a proof observed | card Records |
| E6 | input | The model and reasoning level for each role: the owner's choice at the hand-over, the change, the project or the host, the narrowest winning; else the profile the ratings pick, with its model and effort from the project's, the host's or the kit's `profiles` | `config/model-roles.yaml`; `bin/lib/models.mjs`; `bin/lib/profiles.mjs` |

## delivery-review

| # | Kind | Need | Asked by |
|---|---|---|---|
| D1 | input | The plan, the diff from the branch's start and the evidence entries | `read-delivery` |
| D2 | write | Every changed file with the task that names it, or "no task" | `read-delivery` |
| D3 | write | The commits reviewed, the reviewer and model | `records/plan-ledger.md, delivery-review` |
| D4 | dispatch | When the work's risk is rated high, the planning session carried out a task itself, the mechanical check (D7) has a flag or the change is over the size set in `govkit.yaml`, and the review is the first or substantially new: a worker in a fresh context that gets D1, D2 and D7, and nothing from the planner or executor; started by the route `delivered`, after the mechanical check (D7) has run; the review comes back as A16 says. Work done in place has no delivery review and is asked for none (L42) | `rules/ratings.md`, "Who reviews"; card Notes |
| D5 | check | When D4 holds, the entry's reviewer is `independent`, unless the owner's words are given with `--owner` and the entry records them | `rules/ratings.md` |
| D6 | check | Each evidence entry's commit is on the branch | `read-delivery` |
| D7 | check | `govkit deliver-check`: each task's Proof command run in the worktree, the changed files against the files the tasks name, the evidence that differs, the size, the project check, and a `flags:` line; written into the draft | `read-delivery` |

## completion

| # | Kind | Need | Asked by |
|---|---|---|---|
| C1 | input | The done criteria, the How each scenario is shown rows, the evidence and both reviews | `read-evidence` |
| C2 | input | The follow-ups this change raised | `read-evidence` |
| C3 | check | Each Delivered line the plan changes or removes still reads, on the default branch, as the plan quotes it | `read-evidence` |
| C4 | check | Every done criterion has evidence, and both reviews passed | `read-evidence` |
| C5 | check | For work beyond the simple path, no follow-up this change raised is still `offered` | `rules/follow-ups.md` |
| C6 | write | Apply the plan's Delivered changes line by line: add with the next number, change in place, remove; refuse if any line does not match | `apply-delivered` |
| C11 | write | After the merge, remove the delivered item from Wanted on the records branch; safe to retry, since the item's state is derived from the completion entry | card Notes |
| C7 | git | On the route `accepted`: merge the change's branch into the default branch | card Notes |
| C8 | write | The Integrated section of the completion entry | `records/plan-ledger.md, completion` |
| C10 | check | The project's declared check passes on the tree the merge would produce, when the project declares one | card Notes |
| C9 | input | The wanted items whose dependencies are now delivered | card Notes |
| C13 | git | The end of a change's place, on `accepted` and on `withdrawn`: close its workers, remove the branch and the folder, make the folder again, empty, and leave the change's workspace; on `accepted` name the calling planner `done · <change>`; print, last, what was kept and the main folder that later commands run from | `apply-delivered`, `merge-on-yes`; card Notes of `cards/completion.md` and `cards/planning.md` |
| C12 | git | For simple work whose delivery review passed with no open finding: merge on the owner's yes to what is wanted, read from the approval entry of the plan's ledger (their yes to the plan, where it was put to them), with no acceptance ask, and refuse when the ledger holds no yes; write the completion entry; print the report (what was done, what the check found, the ratings and any raise, the requirement text applied, the cost, the follow-ups offered). Offered follow-ups do not hold this merge | `merge-on-yes`; card Notes |

## worker

| # | Kind | Need | Asked by |
|---|---|---|---|
| W1 | input | The packet: the unit, its template, the rules it needs | `read-packet` |
| W2 | write | Take the returned drafts into the calling action's working tree, by the handing session's own command (A16) and once; the worker commits nothing | card Notes |

## Follow-ups

| # | Kind | Need | Asked by |
|---|---|---|---|
| F1 | write | Add a follow-up file on the records branch, whatever branch raised it | `rules/follow-ups.md` |
| F2 | write | Change a follow-up's status: `open`, `dropped` with the owner's words, `taken` with the item | `rules/follow-ups.md` |
| F3 | input | List the follow-ups by target and status, and by the plan that raised them | P4, L4, C2 |

## Not yet settled

| Need | What is open |
|---|---|
| every row | The folder names on each branch, and the name of the records branch. |

Settled by `audit/recommendations.md`: the framework is read from files by
a loader; records live on three branches; commits to the records branch
reuse the old kit's guarded commit.

## Clauses no command is asked to serve

- Clause 19 (no credentials, personal data or raw transcripts in records).
- Clause 14, "more than half of an approved meaning is replaced": left to
  the planner's judgment.

## Checks not built

Rules of the testing standard (`standards/testing.md`, "One behaviour, small
by default") that no command checks. A review reads for them, and a breach is
a finding of that review.

- A decision is a plain function of its inputs, with file, git and clock work
  at the edge: no command can tell a decision from wiring.
- A test does not sleep on the real clock. A rough check, a search of the
  changed tests for timers and sleeps, was considered and not built: it would
  flag the fake clock and timed commands.
