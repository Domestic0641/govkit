# Design: the action command (step 7d)

Status: approved by the owner; being built. One command drives every action.
It is new code; the old kit's `action.mjs` (1,140 lines, tied to its 13
actions) is the reference, not the base. Everything specific to an action
comes from its card, so adding or changing a card needs no code.

## The verbs

| Call | What it does |
|---|---|
| `govkit next [<name>]` | Says which action is next for the plan, and why; with no name, the project view. Reads only. |
| `govkit start <action> <name> [--full]` | Checks that the action may start; prints the inputs and the card; writes the draft files the action must fill. The drafts folder is printed once, as a short path. A repeat in one session prints a line in place of the card; if that session has started the action for the plan before, it prints only what is new (routes, open and noted findings, the next command). `--full` prints the card and the inputs again. When the work will be handed (a first plan review at the level `review` or `challenge`, an `execute` whose tasks all name a worker in Where, a delivery review that needs a fresh session), the start is short: the target and its state, the open findings, what will be handed and the exact `govkit hand … --wait` line, what the planner does on the return (judge it by its entry, submit, route) and the routes; it leaves out the plan, the items, the requirements, the standards and the records' instructions, and `--full` prints everything. The drafts are still made. `hand` with no earlier `start` stays allowed: it starts the action itself. |
| `govkit rule <name>` and `govkit standard <name>` | Print one rule or standard whole, every time they are asked. An unknown name is refused with the list of names. |
| `govkit route <action> <name> <route>` | Checks the drafts and the route; `completion … accepted` runs the project's check only when no pass covers the code it will merge on the default branch's present commit: a pass recorded at the delivery review, or by an earlier `--check`, is reused (`project check: passed at the delivery review on this code; not run again`); makes the route's one commit on each branch it touches; says what is next. When this session has started the action for the plan before and it is the next action, the route starts it again first and says so in one line. |
| `govkit hand <name> --unit <unit> [--model <id>] [--thinking <effort>] [--wait [--timeout <s>]]` and `govkit hand wait <id>` | Hands a unit of the started action to a worker, and takes its result into the drafts (`hand-over.md`). `--model` and `--thinking` (either or both) choose the model and effort of this hand-over alone. `--wait` hands and waits in one call. A wait gives up after `--timeout` seconds (540 by default) and says "still running after <n> s; wait again: …"; the worker goes on, and `govkit hand wait <id>` waits again. A `hand` for a plan whose action this session started before starts it again, in one line. |
| `govkit models [<plan>]` and `govkit models set <plan> <role> [--model <id>] [--thinking <effort>] --owner "<their words>"` | The first lists each role with its model, effort, the level each was chosen at (kit, host, project, change) and the work it covers; with a plan, that change's choices are included. The second writes the change's choice for a role to `models/<plan>.yaml` on the records branch in one commit with the owner's words, and refuses, committing nothing, without the words, without `--model` or `--thinking`, or for a role the kit lacks (`hand-over.md`, "Models"). |
| `govkit measure <plan> [--json]` | After the fact, from the hosts' session logs: one line per session (role, model, turns, tokens, cost), the total, the share by role, the elapsed time, the owner's messages in the planning session and the number of review entries. Names the sessions it could not find. Reads only. |
| `govkit follow-up add / set / list / show` | Writes and reads the follow-ups on the records branch. `add` says the follow-up is `offered` and will be put to the owner at acceptance. `set <id> [<id>…]` or `set --plan <name>` (each follow-up that plan raised) moves several in one commit; `taken --item <id>` names the wanted item that took it; `open`, `dropped` and `done` need `--owner`; `done` (the work is done or overtaken; the note reads `done: <how>`, the owner's words) moves an offered, open or dropped follow-up and is not a no. `intent approved` sets taken, with the item's id, each follow-up an approved item lists under "Follow-ups taken up"; one marked "(answered …)" is left, and the output says so. |
| `govkit finding list <plan>` and `govkit finding settle <plan> <entry>.<n> <corrected\|accepted\|dropped> --touches <meaning\|tasks\|delivery> --why "<one line>"` | `list` prints the open and note lines of the plan's ledger and its drafts, numbered `<entry>.<n>`. `settle` rewrites that one `open` line in the ledger in the worktree, in the form the findings rule gives, and prints it; the next route commits it. It refuses an unknown or an already settled line. |
| `govkit deliver-check <plan> [--tasks <n,…>] [--timeout <seconds>] [--no-project-check] [--fresh]` | The mechanical delivery check: runs each task's Proof command in the worktree (expected 120 s each, stopped at 4 ×), lists the files changed since the plan review passed that no step or Read line names, the step files that did not change, the evidence that differs from the task or holds an open or note finding, the size, and the project's declared check; ends with a line `- Checked on: code <id> · default branch <commit> · project check <state>` and `flags: none` or the flags. The code id is the git tree of HEAD without `plans/<plan>`, so it does not change when only the plan's records do. Before it runs anything it prints, flushed, one line with what, the time expected and the longest it may take (`running 1 proof and the project's check: 420 s expected, stopped at 1680 s at most`). On code an earlier check covered, it reuses that check's proofs and project check and says so; `--fresh` runs them again. `start delivery-review` runs it, writes it into the draft's `## Proofs run` and `## Mechanical check` (the line `Checked on` is how the completion route knows the pass), and stores it for `route` and `hand`. |
| `govkit level <plan> <check\|review\|challenge> --owner "<their words>" \| --why "<reason>"` | Sets the level of the plan review: rewrites the plan's Review line in the worktree and adds ` · set by the owner: <words>` (or ` · raised: <reason>`) to its Why line. The owner may change it up or down at any stop, with no new approval of the Meaning: the Review and Why lines are not part of what is compared with the approval. An agent may only raise it, with `--why`; a lowering without `--owner` is refused (`lower-needs-owner`). It commits the plan file alone, with a `Govkit-Level` trailer naming the level and the words, so a review can follow; it is refused (`plan-changed`) when the plan holds other uncommitted changes. Before the change is open the planner writes the Review line itself. |
| `govkit status` | One screen: the capabilities with their live requirement counts, the wanted items, the open plans and the workers. |

Every call names one plan (`<name>`); there is no capability target. A call runs from the repository's top folder or from the plan's worktree: the command finds the worktree from the name. A file it names is given as a path that works from where the call was typed. Before
`govkit open` the plan is a planning session with no branch (the intent
stage, and the Meaning drafted in the drafts folder): its calls run in the
primary checkout. After it, they run in the change's worktree.
The command's name (`kit` here) is provisional.

## One mechanism for every record

A record is made, answered and received the same way, whatever its kind.

- `govkit record new <name|-> <kind> [--level <check|review|challenge|recheck>] [--task <n>] [--id <id>] [--items <id>,…] [--for <capability|new>]` makes the draft and prints it: the header fields the writer fills, the fields the command fills (marked "written by the command", never asked, and overwritten if filled), each section with its instruction, and the submit command. With no kind (`record new <name>`) it makes every record of the action that is not waiting on a choice. The command pre-fills what it knows: "none" in a completion's Waived, Follow-ups raised and Not accepted; the Scenarios rows, with the proof of the task for a `proof` row; an evidence entry's `worker` ("this session"), `task`, `summary` and `outcome`; a plan review's Read line and reviewer line; and, for a delivery review, Proofs run and Mechanical check from the mechanical check it runs (or the exact command to run when it cannot). The kinds are `item`, `purpose`, `plan`, `follow-up`, `approval`, `plan-review`, `recheck`, `evidence`, `delivery-review`, `completion`, `intent-approval`, `intent-review`, `question`, `report` and `note`. A plan review has one section for each question of its level, and a delivery review one for each of its five questions. A follow-up (`new -` for work outside a plan) is submitted into its own commit on the records branch; `follow-up add` stays as the short form for a line or two and says so. `govkit draft` is the same call under its old name, and `start <action>` makes its drafts through the same code and prints each one, with its fields and sections, in its own output, ending with the one submit command. A record that waits on a choice (the research question, report or note, a purpose, an item, the plan, a plan review's level) is not made by `start`: its exact `record new` line is printed instead. Each record is printed once for each kind in a session. A route that starts an action by itself prints the same.
- The instructions print once for each kind (and level) in a session. A later `record new` of the same kind prints the headings and the line `instructions as before: govkit record show <name> <kind> --instructions`.
- `govkit record show <name> <kind> [--instructions]` prints the draft; with `--instructions` it prints the instructions again.
- `govkit record submit <name> [<kind>] [--file <path>|-]` takes the answer, strips the instructions of the answered sections, checks the structure only and prints a receipt: `received: <kind> for <name>`, a line for each section (`ok`, `missing`, `still the template's text`) or structural problem, and `complete` or `incomplete: <n> sections`. A problem line ends with the fix: `edit the draft, then govkit record submit <name>`. With no kind it submits every draft of the action, one receipt each. A section that is not used is answered `not applicable: <why>` in the draft. The receipt (kind, time, hash of the text) is kept in the start record.
- Any section may be answered `not applicable: <why>`.
- The words of an answer are never judged: no word counts, no required phrases. Where the kit wants something said, the section's instruction says so.
- A route checks by itself a record that was never submitted or was changed since its receipt, and refuses with `record-incomplete` (retry-safe) only when something is missing or wrong. `route … --check` reports the same. The guards on the owner's words, the fingerprints of what the owner was shown, open findings and independence are kept.
- A review record has the same form when handed: the worker's packet holds it, tells the worker to run `govkit record submit`, and `hand wait` reports an incomplete result as incomplete.

## What is next: read from the route commits

Every route commit carries three trailers: the action, the route and the
target. The next action is the target of the last route committed for
that plan, as the card's Routes section gives it. Before the branch exists,
`planning` is next. Nothing else stores state.

- `start` refuses an action that is not next, and names the one that is.
- Always allowed: `planning` (a new request, or re-entry with findings); a
  review the owner asks for.
- A plan whose last route is `findings` or `blocked` is next at
  `planning`.

## Where drafts live

Steps only change the working tree; nothing is committed until the route.
So the action needs a place to write before the route:

| What is written | Where the draft is | What the route does |
|---|---|---|
| A ledger entry (any ledger) | `.govkit/drafts/plan-<name>/<record>.<kind>.md`, made by `start` from the template with the header filled | validates it, numbers it, appends it to the ledger as it stands at the tip, commits |
| An item or a purpose | `item.<id>.md` or `purpose.<capability>.md` in the drafts folder, made by `govkit draft` from the present record or the template | commits the whole file to the records branch (`items/<id>.md`, `capabilities/<c>/purpose.md`); refuses if the file changed there since the draft was made |
| The plan | `plans/<name>/plan.md` in the change's worktree, edited in place | commits it on the change's branch |
| The work of the tasks | the change's worktree, edited in place | commits them on the change's branch; the requirements files (`capabilities/<c>.md`) are written only by completion's merge |

`.govkit/` is ignored through the repository's own exclude file, so it never
shows as a change. A ledger entry is appended at commit time, on the tip as
it then is: two sessions adding entries to one ledger do not overwrite each
other, and the second is told to try again only if both touched the same
file in the same moment.

## What `start` prints

Each thing is printed once, and only when it is needed.

When the work will be handed, `start` prints the short form described under the `start` verb, and what follows is for `--full`.

1. The inputs, in the card's slot: the target and its state; the owner's
   request when one is passed in; the lists the card's first step names
   (the capabilities with their requirements, the wanted items in order,
   open follow-ups, research entries by summary, open plans, open
   findings). The plan is read from its file in the worktree: the inputs
   give its path and print the whole plan for the plan review and the
   delivery review, the Meaning (from the Items line to the end of Research
   relied on) for completion, the Tasks part for execute, and the path
   alone for planning at the open stage.
2. The card, as `render` builds it for an agent: the purpose; the steps of
   the stage (`planning` has an intent stage, which prints the steps up to
   writing the intent, and an open stage, which prints the step that
   settles findings and the steps from developing the meaning on; the
   routes and records shown are those of the printed steps); one line per
   record (the entry, when it is written, and the path of its draft file or
   the `govkit record new …` command that makes it; each draft is then printed once, under
   Drafts, with its fields and sections); the notes; one line per rule the
   printed steps cite (its name, its first sentence, `govkit rule <name>`);
   one line per standard the plan calls for (`govkit standard <name>`).
3. The path of each draft file it wrote.

Once per session. The command keeps, for each session (`GOVKIT_SESSION` or
`PI_SESSION_ID`), the file `.govkit/sessions/<session>.json` in the primary
checkout: the card of each action and stage the session was given, each by
a hash of its text, and the rules and standards it asked for. A repeat
`start` of a card the session holds, unchanged, prints the inputs, the
drafts list and the route hint, and in place of the card one line:
`You hold the <action> card (printed earlier in this session). To print it
again: govkit start <action> <name> --full`. A card the kit has changed
since is printed again. With no session id nothing is remembered. A rule or
standard is printed whole each time it is asked for.

A worker's packet (`hand-over.md`) is the other form: the worker card and
the full text of the rules and standards its unit uses, because a worker
cannot run a command to read them. Its result template is printed once, as
the skeleton under "Result to fill".
`node govkit/bin/render.mjs <action> [--stage intent|open]` prints the
agent's card; `--whole` prints the form with every template, rule and
standard in full.

## What `route` checks, for every action

In this order; the first failure refuses the route with one line that says
what to fix, and nothing is committed.

1. The route is one of the card's, or `blocked` or `findings`.
2. Each record the card lists has its draft. A record whose condition
   reads `when: on <route>` is required on that route and not collected on
   any other. A record with any other `when:` condition is optional: it is
   collected when its draft was touched.
3. Each draft entry is complete (`validateEntry`): every heading filled, no
   placeholder left, every required key set.
4. No finding line is `open`, unless the route is `findings` or `blocked`. A `[note]` line does not count. `plan written`, `delivery corrected`, `delivered` and `accepted` are also refused (`open-findings`) while the plan's ledger in the worktree, or the draft, holds an `open` line: `govkit finding settle` settles it first.
5. When the route is decided by a step that stops for the owner, the
   owner's words are passed (`--owner "<words>"`) and are written into the
   entry's `authority` line.
   For the owner's routes `intent approved`, `intent approved and planning`,
   `plan written` and `accepted`, a check (`--check`) must have been run
   before, and every draft it saw, the approval entry included (all but the
   header lines the route writes), must be unchanged since. The approval
   entry is written before the check; for `accepted` the completion entry is
   still written after the answer and is not compared, and the check lists
   any offered follow-up instead of refusing. The check prints the approval's
   "Shown to the owner" section as the text to put to the owner, and the
   route writes the time of the check in the entry's `checked:` line and the
   time of its own call in `recorded:`. Both approvals' summaries are
   composed by the command, whatever the draft held in "Shown to the owner",
   under `--check` and on the real route alike. An intent approval's is built
   from the drafted items and purposes, the existing capability names and its
   "What comes next" (an "Item n of m" block for each item, a new capability
   explained once before them, "If you say yes" last). A combined ask, one
   small item put with its plan, is one text: the item, how it will be built,
   and one "If you say yes"; it carries no file labels. A plan's approval entry is written by
   the command from the plan: `summary` (the first Executive summary bullet),
   `approved:` (`meaning` or `revised meaning`), "Shown to the owner" (how it
   will be built: the summary bullets, its What changes where when it has one,
   how it is reviewed in plain words, and "If you say yes"), "Approved", "Follow-ups read" and, for a first
   approval, "What changed". The fingerprint covers that text. For a revised
   meaning the agent writes "What changed" and the `re-check:` line. A
   revised meaning with no `re-check:` line, or one that is neither `in context: <why>`
   nor `fresh reviewer`, is refused. The check prints the line under the summary. When
   the Meaning passes but the tasks are not yet written, the check prints the
   summary too.
   Otherwise the route is refused (`no-check`, `changed-since-check`) and
   the changed text is shown to the owner again. This ties what is recorded as approved to
   what was checked before the owner was asked; it cannot prove what the
   owner read.
   One exception: the route `corrected` out of `planning` takes a plan whose
   ledger holds an approval, whose Meaning is as approved, and that a plan
   review has judged since it was written. It is not an owner route. It needs
   no `--owner`, no check and no approval entry, records nothing as approved,
   and commits the corrected plan. It goes to `execute`, or to
   `delivery-review` when every task is delivered. `plan written` on such a
   plan is refused (`use-corrected`). `start planning` on such a plan names
   `corrected`. A Meaning that is not as approved is refused (`meaning-changed`).
   A changed Meaning passed without `--unchanged`, or one never approved, is refused
   `needs-owner` as before.

   A second exception: `plan written --unchanged "<why>"` takes a Meaning
   changed only in wording or an implementation detail without the owner's
   words, on a plan whose ledger holds an approval. The reason is written in
   the commit's `Govkit-Meaning-Unchanged` trailer, and the next plan
   review's `meaning-unchanged` line quotes it; that review judges it, and a
   correction that did change the meaning is a finding for the owner.
   It is refused (`unchanged-refused`, naming the line) when the `Items:` line or
   the Meaning's Executive summary, What changes where, Simpler alternatives
   considered, Risks and assumptions, How each scenario is shown or Not included differs from the approved
   Meaning: a wording change is possible only in Decisions and Research
   relied on (and the level of the review, which is changed with `govkit level`), and the refusal says so. `accepted --check` prints every
   `Govkit-Meaning-Unchanged` reason on the change's commits in the text put to the owner.

   Both exceptions, and `delivery corrected`, hold only below three rounds
   of findings since the owner last answered (rules/findings.md, "Two
   rounds, then the owner"). The count is read from the plan's ledger alone:
   the entries with route `findings` or `blocked` (a review with findings, an
   execute that returned findings or was blocked; the evidence entries of one
   execute route are one round) after the last approval, completion or
   owner-answer entry that holds the owner's words. Other words of the owner
   do not restart it. At three these routes are refused (`owner-action`)
   unless `--owner "<their words>"` is given; the route then appends an
   `owner-answer` entry with those words, and the count starts again. `start
   planning` prints the count and, at three, names `--owner` instead of the
   route without it. `--unchanged` stays refused with `--owner`: at three a
   wording change goes to the owner as a revised Meaning.

   `delivery corrected`, a planning route to execute, is taken after a
   delivery review's findings that need only the delivery corrected. It needs
   no owner words and is refused (`plan-moved`) when the plan changed, or was
   written again, since its review passed.
6. The action's own checks (7e for planning, 7g for completion) pass.

Then it fills the `route` and `date` lines (`session` and `base` are
written at `start`: the base is the commit the action observed), makes the
commits (the records branch first, then the change's branch), and prints
the next action. When the next action runs in the same session it prints
that card at once.

## One commit per route, execution included

`execute` makes one commit when its route is taken: all the tasks' work and
their evidence entries together. A worker commits nothing. The delivery
review maps each changed file to a task from the files the tasks name.

## When the second commit fails

A route on a plan may commit twice: on the records branch, then in the
change's worktree. If the second fails (a hook, a lock), the first stays.
The command then holds the target in a pending state, kept in the drafts
folder: the same route taken again finishes it without appending the
entries a second time. Until then it refuses any `start` on the target, a
different route, and a retry whose drafts changed. A later change of mind is
a new entry in a later action, never an edit of what was committed.

## Owner decisions only on owner routes

A route is the owner's when a step that decides it has a stop. Such a route
needs the owner's words, whatever was drafted. The command, not the agent,
writes the `authority` line: the owner's words into the approval or
completion entry, "none needed" into every other. A record made by `record new` holds "(written by the command)" there; filling it is no error, and the route overwrites it. Owner words passed on an open change's route that needs none (a review route excepted, which reads them as the reviewer's leave) are not dropped: the route appends an `owner-answer` entry that holds them and answers no round, so the count is not restarted, and the output says so. On a route that is not
the owner's, a filled approval or completion entry, or a changed capability
record, is refused. The route `findings` needs at least one open finding.

## Opening a change

`planning` starts on a plan name and ends on a plan. Before the owner's yes to
the Meaning only the drafts folder exists. `govkit draft <name> plan --items
<id>[,<id>]` writes `plan.md` there from the template, with the Items line and
a row for each scenario; it works for drafted, unapproved items too. `govkit
route planning <name> "plan written" --check` checks that draft as it checks a
plan in a worktree, and prints the text to put to the owner.

On the yes, `govkit open <name> --items <id>[,<id>] --approved "<their
words>"` creates the branch `change/<name>` from the default branch and a
worktree under `.govkit/worktrees/`, moves the plan draft in as
`plans/<name>/plan.md`, and moves the action's drafts there. It is refused
without the words, without a check, or when the Meaning changed since the
check. The tasks are written in the worktree after it, and `plan written
--owner` is taken there. If any step fails, the branch and worktree are
removed and the drafts stay where they were. A no deletes the drafts only.

An item is opened only when it is ready: it is wanted, every item it
depends on is delivered, no open plan names it, and it is not stale (its
`change` and `remove` blocks still match the requirements at the default
branch). A plan keeps the items it was opened for. These states are derived, never written: an item is delivered when a
plan that names it has an accepted completion entry on the default branch,
and in progress when a change branch names it.

## What the command checks in a plan

At `plan written` the command refuses a plan that is not whole. The checks
are mechanical; whether the plan is right is the review's judgment.

- Every field of the Meaning is filled, and no placeholder of the template
  is left. Only the template's own placeholders count, so a plan may hold
  angle brackets of its own.
- Its items are the ones stored at `draft … plan`.
- Every scenario of the items' requirement blocks has a row in "How each scenario is shown". A row names its scenario by name or by number; a name that matches none is refused, and the valid names are given. `govkit draft … plan` writes the rows.
- The Executive summary, Simpler alternatives considered (one to three bullets), Decisions, Risks and assumptions, Not included and Research relied on are filled; each decision has its choice, why and rejected. Each bullet of Risks and assumptions is `Assumes: … (checked: <how> | not checked)` or `Risk: … → <what limits the damage>`, or the section says "none" with the reason. An unchecked assumption on a plan at the level `check` gets a note ("consider review").
- The Review line says `check`, `review` or `challenge`, and a Why line says which factors decided it. A plan finished before the three levels is read by its old line (`Independent review: yes | no`, or `Review: plan <depth> · delivery <depth>`).
- The research it cites exists. The Tests and Documentation sections are
  filled. Every task has its fields (a Read line too) and names a requirement of the items, or the Executive summary, What changes where or Decisions, in its Realizes line.
- Every step of a task is `<n>.<m> <file>: <what becomes true>`, numbered in order, and names a file or `(no file)`. A task of more than eight steps gets a note in the check output ("consider splitting"), not a refusal.
- Every requirement the items add or change is named by a task's Realizes line.
  The file of a step, and a backticked repository path (a `/` and an extension) on a task's Proof or Read
  line, exists at HEAD, unless `new:` stands before it. Every "entry N" a task cites
  is in the plan's ledger. Every task's Read line names a file that exists. All
  problems are listed at once. Plans already finished are not re-checked.

The wanted items are checked whenever they change: ids unique, every
dependency a real item, no cycle. Each item's body is checked on its own
(`checkItem`) against the requirements at the default branch.

## The plan does not move after its review

From `plan-review: passed` on, `execute`, `delivery-review` and `completion`
refuse to start or to route when the plan differs from the reviewed one.
The way back is the route `findings`, after which `planning` changes the
plan and it is reviewed again. The command writes each review entry's
`meaning-unchanged` line: whether the Meaning still reads as the owner
approved it. After a revised Meaning, a plan review may be made in context only
when the newest approval entry's `re-check:` line says `in context: …`; else it
needs an independent one (`needs-independent`). A review in context is a short entry
(`reviewer: same context`, with only "What was corrected", "Checked against" and "Findings").

## Completion

The route `completion … accepted` applies the requirement changes of the
plan's items in the merge it builds, writes the completion entry's
`## Integrated` section there, merges, publishes and cleans up; it writes
nothing on the records branch. It refuses `item-not-wanted`, `item-stale`
and `change-failed` (among them a branch that edits `capabilities/*.md`)
before anything is written. `--check` shows what the route would do and records what it checked. A call
cut short after the merge is finished by taking the route again, from any
checkout. `completion.md` has the details.

## What this design does not do yet

- **It cannot tell that the owner really answered.** The owner's words are
  passed by the agent. The old kit checked the session's own record for an
  owner turn after the question; that check comes with the session layer
  (7f).
- **Session label, model check, dispatch:** 7f.
- **Standards given with the card:** 7e, when the plan's Tests and
  Documentation sections can be read.

## Decided by the owner

1. Drafts live under `.govkit/drafts/`, ignored by git.
2. "What is next" is read from route commit trailers; there is no state
   file.
3. One commit per route, `execute` included.
4. The owner's words are passed by flag until the session layer can check
   them.
5. The command is rewritten on the old command's design, not adapted from
   its code. Before the build, every refusal and guard of the old command
   is listed with the failure it answers (`audit/action-guards.md`), and
   each is carried, moved to a later part or left.

## What is carried from the old command

From `audit/action-guards.md` (370 rows: 54 generic, 316 tied to an old
action, the idea and change targets, the `ideas` branch, OpenSpec or the
session layer).

**Carried into this part**

| Guard | The failure it answers |
|---|---|
| The first line of `start`'s output says how many lines it has | a card cut short by `head` or a redirect, so the session acted on half of it |
| One-line refusals in the form `code (class): what happened and how to fix it. Nothing was committed.`, with the classes `retry-safe`, `stop`, `owner-action`, `blocked` | refusals that gave no way forward |
| Unknown action, unknown route, not a git checkout, unknown option with a did-you-mean (`suggest.mjs`, reused) | typos silently ignored |
| Everything is checked before anything is written | half-written state after a refusal |
| A draft that does not parse, or whose body holds a second entry header (a missing `---`), is refused | two entries committed as one (found in a live run) |
| An entry that names another action or target than the route's is refused | an entry written for other work committed here |
| `route: pending` is filled only in the entries new in this commit | old entries rewritten |
| Every route commit carries trailers, and the output lists each commit made, read back from git | reports that differed from what git held |
| A review action commits nothing but its ledger entry; a dirty worktree refuses its route | a reviewer changing what it reviews |
| A commit in the change's worktree names its paths; on failure the files are put back and unstaged | a failed commit leaving the worktree changed |
| A whole-file record (an item or a purpose) is refused when it changed on the branch since `start` | overwriting another session's approval |
| A conflict on the records branch is reported as retry-safe, after the command has retried the append itself | lost entries |
| A plan's actions run in the change's worktree; planning before `open` in the primary checkout | commits landing on the wrong branch |
| Text put into a card's slot is inserted literally | `$` sequences in project text read as replace patterns |

**Moved to a later part**

| Guard | Part |
|---|---|
| The owner really answered after the question (the session's own record) | 7f |
| Session label, one planner per target, the lock, hand-off, card delivery in parts | 7f |
| A trial merge of the default branch into the delivery before `delivered` | 7g |
| Files changed outside what the tasks name, at `delivered` | 7e |
| The plan has not moved since its review; the delivery has not moved since its review | 7e and 7g |

**Not carried:** everything tied to ideas, sequences, research units,
OpenSpec, task ticks, the disposer and its rounds (the round limit is now
counted by the route command from the plan's ledger, as above).
