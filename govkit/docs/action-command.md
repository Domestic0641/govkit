# Design: the action command (step 7d)

Status: approved by the owner; being built. One command drives every action.
It is new code; the old kit's `action.mjs` (1,140 lines, tied to its 13
actions) is the reference, not the base. Everything specific to an action
comes from its card, so adding or changing a card needs no code.

## The verbs

| Call | What it does |
|---|---|
| `govkit next [<name>] [--timed]` | Says which action is next for the plan, and why; with no name, the project view. With a name it is also the one command a session runs when the host tells it that a worker has ended, or wakes it at a set time: it checks the change's workers first ("What a command prints first", below). `--timed` is the form a timed wake-up's message names; it changes only what is recorded of how the result came back. It writes nothing else. |
| `govkit start <action> <name> [--full]` | Checks that the action may start; prints the inputs and the card; writes the draft files the action must fill. The drafts folder is printed once, as a short path. A repeat in one session prints a line in place of the card; if that session has started the action for the plan before, it prints only what is new (routes, open and noted findings, the next command). `--full` prints the card and the inputs again. When the work will be handed (the first review of a plan with ratings, or of a plan whose `Review:` line says `review` or `challenge`; an `execute` whose tasks all name a worker in Where, a delivery review that needs a fresh session), the start is short: the target and its state, the open findings, what will be handed and the exact `govkit hand …` line (or, when a route already started the reviewer for this commit, that it was handed and returns by itself), what the planner does on the return (judge it by its entry, submit, route) and the routes; it leaves out the plan, the items, the requirements, the standards and the records' instructions, and `--full` prints everything. The drafts are still made. `hand` with no earlier `start` stays allowed: it starts the action itself. |
| `govkit rule <name>` and `govkit standard <name>` | Print one rule or standard whole, every time they are asked. An unknown name is refused with the list of names. |
| `govkit route <action> <name> <route>` | Checks the drafts and the route; `completion … accepted` runs the project's check only when no pass covers the code it will merge on the default branch's present commit: a pass recorded at the delivery review, or by an earlier `--check`, is reused (`project check: passed at the delivery review on this code; not run again`); makes the route's one commit on each branch it touches; says what is next. When this session has started the action for the plan before and it is the next action, the route starts it again first and says so in one line. **What a route starts:** `plan written` starts the plan's fresh reviewer when one is due, and `delivered` runs the mechanical check and starts the delivery's fresh reviewer when one is due; the output is the hand-over's, followed by what the session does when the review is back and how to print the review's card. Held work still has its plan reviewed. For work beyond simple, `intent approved and planning` makes the change's place and starts its planner ("The change's place", below). No route starts tasks: the output names the command. With no launcher, outside any session, or when the start fails, the route stands and names the command to run by hand; a route taken again starts no second reviewer for the same commit. **When a route is refused for a worker:** while a worker handed for the route's action is out (`worker-out`, naming the worker, the check and the stop). `blocked`, `findings` and `withdrawn` are taken all the same: they stop that worker first, record its hand-over as failed, remove its wake-ups and say so. A route that commits a filed result records the worker's kind, its minutes and how the result came back (`Govkit-Worker-Result`). `completion … accepted` and `withdrawn` close every worker session of the change and remove its wake-ups, and list what could not be closed. |
| `govkit hand <name> --unit <unit> [--brief <file>] [--items <id>[,<id>]] [--model <id>] [--thinking <effort>] [--minutes <n>] [--wait [--timeout <s>]]`, `govkit hand wait <id>`, `govkit hand stop <id> [--why "<reason>"]` and `govkit hand again <id> --minutes <n>` | Hands a unit of the started action to a worker (`hand-over.md`). **It does not wait:** it starts the worker with the host's finish notice to this session, sets the first check at twice the expected time and then every ten minutes, and prints the worker's name, `expected: <n> minutes` with where the figure comes from (the middle of the recorded results of that kind, the starting figure, or `--minutes`), whether the notice is set, and when the first check is due. Tell the owner the name and that time, and end the turn; the result is filed by `govkit next <name>` when the notice or a check comes. On a host that cannot tell or wake a session, and outside any session, it prints `waiting:` with the reason and the `govkit hand wait <id>` to run. **`hand stop <id>`** interrupts a worker that is out, records its hand-over as failed with the reason and its last words, removes its wake-ups and leaves its session open. **`hand again <id> --minutes <n>`** moves the next check to that many minutes from now, repeating every ten minutes after it. Both are for the session that made the hand-over; another session is refused (`not-owner`). The worker starts on the model and effort of the profile the ratings pick for its role, unless the owner named a model for that role; the output names the profile and what picked it. Tasks whose `Profile:` lines call for different profiles are refused in one hand, and the refusal names which go together. `--model` and `--thinking` (either or both) choose the model and effort of this hand-over alone. **The unit `planning`** hands the planning itself on: with `--brief <file>` it starts one session on the planner's profile with the brief as its first message, records the hand as `handed-on` and waits for nothing; the new session owns the change (`hand-over.md`, "Handing planning on"). It is refused without a readable, non-empty brief (`no-brief`), and `--brief` is refused with any other unit (`no-brief-here`). With `--items <id>[,<id>]` in place of the brief, a main session starts the planner of an item that is already wanted: the change's place is made and the planner started as at a yes to what is wanted (`hand-over.md`, "The planner of a change"). `--wait` hands and waits in one call, for a host that cannot wake a session or for whoever asks for it; a wait that files a result closes the worker's session as the check does. A wait gives up after `--timeout` seconds (540 by default) and says "still running after <n> s; wait again: …"; the worker goes on, and `govkit hand wait <id>` waits again. A `hand` for a plan whose action this session started before starts it again, in one line. |
| `govkit models [<plan>]` and `govkit models set <plan> <role> [--model <id>] [--thinking <effort>] --owner "<their words>"` | The first lists each role with its model, effort, the level each was chosen at (kit, host, project, change), its profile and what picked it (the ratings, the plan's line on a task, or the owner's choice) and the work it covers; with a plan, that change's choices and ratings are used, and the last line names the model and effort of the session at work, the profile it counts as, and whether that is weaker than, enough for or stronger than the profile the work calls for. The second writes the change's choice for a role to `models/<plan>.yaml` on the records branch in one commit with the owner's words; it works once planning has started for the plan, and a choice of planner keeps the profile the work called for when it was made. It refuses, committing nothing, without the words, without `--model` or `--thinking`, or for a role the kit lacks (`hand-over.md`, "Models"). |
| `govkit measure <plan> [--json]` | After the fact, from the hosts' session logs: one line per session (role, model, turns, tokens, cost), the total, the share by role, the elapsed time, the owner's messages in the planning session and the number of review entries. Names the sessions it could not find. Reads only. |
| `govkit follow-up add / set / list / show` | Writes and reads the follow-ups on the records branch. `add` says the follow-up is `offered` and will be put to the owner at acceptance. `set <id> [<id>…]` or `set --plan <name>` (each follow-up that plan raised) moves several in one commit; `taken --item <id>` names the wanted item that took it; `open`, `dropped` and `done` need `--owner`; `done` (the work is done or overtaken; the note reads `done: <how>`, the owner's words) moves an offered, open or dropped follow-up and is not a no. `intent approved` sets taken, with the item's id, each follow-up an approved item lists under "Follow-ups taken up"; one marked "(answered …)" is left, and the output says so. |
| `govkit finding list <plan>` and `govkit finding settle <plan> <entry>.<n> <corrected\|accepted\|dropped> --touches <meaning\|tasks\|delivery> --why "<one line>"` | `list` prints the open and note lines of the plan's ledger and its drafts, numbered `<entry>.<n>`. `settle` rewrites that one `open` line in the ledger in the worktree, in the form the findings rule gives, and prints it; the next route commits it. It refuses an unknown or an already settled line. |
| `govkit deliver-check <plan> [--tasks <n,…>] [--timeout <seconds>] [--no-project-check] [--fresh]` | The mechanical delivery check: runs each task's Proof command in the worktree (expected 120 s each, stopped at 4 ×), lists the files changed since the plan review passed that no step or Read line names, the step files that did not change, the evidence that differs from the task or holds an open or note finding, the size, and the project's declared check; ends with a line `- Checked on: code <id> · default branch <commit> · project check <state>` and `flags: none` or the flags. The code id is the git tree of HEAD without `plans/<plan>`, so it does not change when only the plan's records do. Before it runs anything it prints, flushed, one line with what, the time expected and the longest it may take (`running 1 proof and the project's check: 420 s expected, stopped at 1680 s at most`). On code an earlier check covered, it reuses that check's proofs and project check and says so; `--fresh` runs them again. `start delivery-review` runs it, writes it into the draft's `## Proofs run` and `## Mechanical check` (the line `Checked on` is how the completion route knows the pass), and stores it for `route` and `hand`. |
| `govkit level <plan> risk\|openness\|reach <low\|middle\|high> […] --why "<reason>" \| --owner "<their words>"` and `govkit level <plan> simple --owner "<their words>"` | Sets the work's ratings (rule `ratings`); one call may set one, two or all three. **The first look:** when planning has started and no plan is drafted, it takes all three with one line of reason, keeps them in the start record, and prints the line to tell the owner (`First look (a first guess): risk …, openness …, reach ….`) and the line saying how far research goes. **Before the owner's yes** it writes the rating lines of the plan draft; the planner may set any rating, or write the three lines in the draft itself, and nothing is committed. **After the yes** an agent may only raise a rating, with `--why`: the raise is committed on its own, with a `Govkit-Level` trailer, and its reason is added to the rating's line (` · raised: <reason>`); a lower without `--owner` is refused (`lower-needs-owner`). The owner's words set any rating, up or down, and are recorded on its line (` · set by the owner: <words>`). The rating lines are not part of the Meaning that is compared with the approval, so the approval stands. It is refused (`plan-changed`) when the plan holds other uncommitted changes. When a raise takes the work off the simple path, or raises openness after the plan review passed, the output says what is due next. **`simple`** records the owner's word that the work takes the simple path as a line `Path: simple: <their words>`; the ratings stay as they were rated, and it is refused without the owner's words (`simple-needs-owner`). **A plan with a `Review:` line** and no ratings is set as before: `govkit level <plan> <check\|review\|challenge> --owner "<their words>" \| --why "<reason>"` rewrites its Review line on an open change, the owner up or down, an agent only up. |
| `govkit status` | One screen: the capabilities with their live requirement counts, the wanted items, the open plans and the workers. It checks the workers of every change first. |
| `govkit name <keyword>` | Run inside a session: names that session `main · <keyword>`. A session named as a planner or for a finished change keeps its name. On a host that cannot name sessions, or outside any session, it says so and names nothing. It names no plan and writes nothing in the repository. |

Every call names one plan (`<name>`); there is no capability target. A call runs from the repository's top folder or from the plan's worktree: the command finds the worktree from the name. A file it names is given as a path that works from where the call was typed. A change
stands in one of three places ("The change's place", below). Before its
place is made the plan is a planning session with no branch (the intent
stage, and for simple work the Meaning drafted in the drafts folder): its
calls run in the primary checkout. Once the place is made, they run in the
change's worktree, before the plan is approved (the meaning stage) and
after (open).
The command's name (`kit` here) is provisional.

**A command refused for the planner.** A command that writes for a named
change is refused first (`planner-holds`) when the calling session handed
that change's planning on and the planner's session is there; the refusal
names the planner, its workspace and its folder (`hand-over.md`, "The
planner of a change").

**What a command prints first.** A command run for a change by its name
first checks that change's workers that are out, and prints the outcome
before its own output; `start` prints it after the card's first line, which
gives the card's length. With no worker out it prints nothing.

- **A worker that has stopped with a result in form:** the result is filed
  into the drafts, the worker's session is closed and its wake-ups are
  removed. The lines are `<id>: returned`, where it was taken into, its
  findings, the first lines of what it did, its cost, and `Read the draft;
  then go on with <action>`.
- **A worker that stopped without one:** `<id>: failed: <why>`, its last
  words, and the command to hand the work again. Its session stays open.
- **A worker still running:** one line with its minutes against the
  expected time, its last lines, and the next check when one was set. An
  hour past its first check the line offers two choices only: stop it, or
  tell the owner.
- **From a terminal, or from another session while the one that made the
  hand-over is open:** the state is shown with `(shown only: …)` and
  nothing is filed. When that session is closed or gone, the session that
  runs the command takes the hand-over over and says so first.

`hand-over.md`, "How a result comes back", gives the reasons.

## One mechanism for every record

A record is made, answered and received the same way, whatever its kind.

- `govkit record new <name|-> <kind> [--level <check|review|challenge|recheck>] [--task <n>] [--id <id>] [--items <id>,…] [--for <capability|new>]` makes the draft and prints it: the header fields the writer fills, the fields the command fills (marked "written by the command", never asked, and overwritten if filled), each section with its instruction, and the submit command. With no kind (`record new <name>`) it makes every record of the action that is not waiting on a choice. The command pre-fills what it knows: "none" in a completion's Waived, Follow-ups raised and Not accepted; the Scenarios rows, with the proof of the task for a `proof` row; an evidence entry's `worker` ("this session"), `task`, `summary` and `outcome`; a plan review's Read line and reviewer line; and, for a delivery review, Proofs run and Mechanical check from the mechanical check it runs (or the exact command to run when it cannot). The kinds are `item`, `purpose`, `plan`, `follow-up`, `approval`, `plan-review`, `recheck`, `evidence`, `delivery-review`, `completion`, `intent-approval`, `intent-review`, `question`, `report` and `note`. For a plan with ratings, a record holds the sections that are due for them: each section of a template may carry a `When:` condition, and the draft, the instructions and the completeness check leave out a section whose condition does not hold (so a plan review holds the two questions for an open problem only when openness is middle or high, and the plan of simple work holds the ratings, Parts affected and the tasks). For a plan with a `Review:` line, a plan review has one section for each question of its level, as before (`--level`). A follow-up (`new -` for work outside a plan) is submitted into its own commit on the records branch; `follow-up add` stays as the short form for a line or two and says so. `govkit draft` is the same call under its old name, and `start <action>` makes its drafts through the same code and prints each one, with its fields and sections, in its own output, ending with the one submit command. A record that waits on a choice (the research question, report or note, a purpose, an item, the plan, a plan review's level) is not made by `start`: its exact `record new` line is printed instead. Each record is printed once for each kind in a session. A route that starts an action by itself prints the same.
- The instructions print once for each kind (and level) in a session. A later `record new` of the same kind prints the headings and the line `instructions as before: govkit record show <name> <kind> --instructions`.
- `govkit record show <name> <kind> [--instructions]` prints the draft; with `--instructions` it prints the instructions again.
- `govkit record submit <name> [<kind>] [--file <path>|-]` takes the answer, strips the instructions of the answered sections, checks the structure only and prints a receipt: `received: <kind> for <name>`, a line for each section (`ok`, `missing`, `still the template's text`) or structural problem, and `complete` or `incomplete: <n> sections`. A problem line ends with the fix: `edit the draft, then govkit record submit <name>`. With no kind it submits every draft of the action, one receipt each. A section that is not used is answered `not applicable: <why>` in the draft. The receipt (kind, time, hash of the text) is kept in the start record.
- Any section may be answered `not applicable: <why>`.
- The words of an answer are never judged: no word counts, no required phrases. Where the kit wants something said, the section's instruction says so.
- A route checks by itself a record that was never submitted or was changed since its receipt, and refuses with `record-incomplete` (retry-safe) only when something is missing or wrong. `route … --check` reports the same. The guards on the owner's words, the fingerprints of what the owner was shown, open findings and independence are kept.
- A review record has the same form when handed: the worker's packet holds it, tells the worker to run `govkit record submit`, and the command that files the result (the check, or `hand wait`) reports an incomplete result as incomplete.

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
   writing the intent, an open stage, which prints the step that
   settles findings and the steps from developing the meaning on, and a
   meaning stage for a planner whose plan is not approved yet, which prints
   the steps of both less the ask for the item, answered at the yes that
   made the place, and the settling of findings, which needs the plan's
   ledger; the first look is kept from the start record; the
   routes and records shown are those of the printed steps); one line per
   record (the entry, when it is written, and the path of its draft file or
   the `govkit record new …` command that makes it; each draft is then printed once, under
   Drafts, with its fields and sections); the notes; one line per rule the
   printed steps cite (its name, its first sentence, `govkit rule <name>`);
   one line per standard the plan calls for (`govkit standard <name>`).
   For a plan with ratings, and at the intent stage for the first look's
   ratings, a step whose `When:` condition does not hold is not printed,
   and one line names the steps left out and why; the routes shown are
   those the printed steps decide. A plan with a `Review:` line is given
   every step of its level, as before.
3. The path of each draft file it wrote.

When planning starts for a request and no first look has been given, the
inputs end with "First look": the agent is asked for the three ratings as
an educated guess, before anything is drafted, with the `govkit level` line
that gives them. A later `start` prints the first look with the inputs.

For simple work, planning is started again after the first look
(`start planning` once more, now that the ratings are known): that start
prints the short card and the short drafts, with the steps and sections
the ratings do not call for left out.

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
   approval, "What changed". For a plan with ratings, "how it is reviewed" is
   the three ratings, a line of reason for each, and the line "After your
   yes: …" that says what follows from them. The fingerprint covers that text. For a revised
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
   relied on (and the ratings, or the level of a plan with a `Review:` line, which are changed with `govkit level`), and the refusal says so. It is refused on the simple path, where the tasks are part of what the owner approved: more than was approved is a new ask. `accepted --check` prints every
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

## The ratings, from the first look to the report

One function (`follows` in `bin/lib/plan.mjs`) turns the three ratings
into what follows: the path, whether a plan review is due, how far
research goes, whether a fresh session reviews the delivery, the "After
your yes" line, and whether a `When:` condition holds. Every command asks
it; none reads a rating itself. `rules/ratings.md` is the policy and
`docs/ratings-policy.md` its reasons.

- **The profile.** `start planning` prints a `## Profile` section: the
  profile the project takes requests in on (`intake` in `govkit.yaml`,
  else the strong planner) and where the session stands against it; it
  stops nothing. After the first look and after every rating set, `govkit
  level` ends with the profile the work calls for, where the session
  stands and what follows. Once the work has ratings, the routes `intent
  approved`, `intent approved and planning` and `plan written` are refused
  (`planner-weaker`) while the session is weaker than the planner's
  profile and no choice of planner recorded for the change covers it; the
  refusal names the three choices and the command that records the answer.
  While the session is stronger, the text for the owner ends with a
  "Cheaper planner" block, until a choice of planner is recorded.
  `hand-over.md`, "The session that plans", says how a session is placed.
- **A main session whose change goes to a planner** is left out of that
  comparison: for work beyond simple, where the planner can be started,
  the first look ends with the profile the planner will start on, the two
  intent routes refuse nothing for the session's profile and add no
  "Cheaper planner" block, and the ask about what is wanted carries a line
  naming the planner's profile, its model and effort and the ratings that
  picked it. The route decides this before it writes: when the branch or
  the folder is taken, the host cannot start a session or the profile
  cannot be worked out, the session will carry on as the planner and is
  compared as above (`ratings-policy.md`, "A main session is not compared
  with the planner's profile").
- **The first look.** `start planning` for a request asks for it (above).
  The routes `intent approved`, `intent approved and planning` and `plan
  written` are refused at the intent stage while it is missing
  (`no-first-look`): nothing is put to the owner unrated. The ask about
  what is wanted begins with the first-look line, and a plan draft starts
  with the three ratings marked `(first guess)`.
- **The check before an ask.** `plan written --check` refuses a plan whose
  rating is missing, malformed or still marked a first guess, one that
  holds both ratings and a `Review:` line, and one whose Parts affected is
  missing, lists no existing path, or leaves out the file of a task's step.
  It then prints the text to put to the owner.
- **The simple path.** For work rated low for risk and openness and low or
  middle for reach, or named simple by the owner, the tasks are written in
  the plan draft before the ask, and the check runs on the whole plan and
  fingerprints all of it. The one ask shows the item (what is wanted, why
  it is the least, any requirement text), the parts affected, the tasks,
  the ratings and what a yes does, with no file or section names. On the
  yes, `open` makes the branch; `plan written --owner` commits the item,
  the plan and the approval and goes to `execute`, not to the plan review.
  `execute`, the delivery check and completion rest on that commit where
  other work rests on a passed plan review. The delivery review holds the
  simple path's own question (does the result stay within its listed
  parts, its ratings and every requirement the item did not name), and the
  question on scenarios when the item holds requirement text. Completion
  merges on the recorded yes and prints the report (`completion.md`, "The
  end of simple work").
- **A raise after the yes.** When a raise takes work off the simple path,
  `next` names the plan review, by a fresh reviewer, and `execute` is
  refused until it has passed (`plan-raised`); the work then ends with the
  owner's acceptance. The plan keeps the sections the owner approved. On
  the reviewed path, openness raised to middle or high after the plan
  review passed makes a re-check of the plan due before more is built
  (`recheck-due`), and risk raised to high makes the delivery review a
  fresh session's. The next ask or the report names every raise.
- **A rating is not lowered around the command.** Each route compares the
  ratings and the path line with what they were at the approval. A rating
  lower than it was, or a path line added, with no `govkit level` commit
  that holds the owner's words, is refused (`rating-lowered`).
- **A plan with a `Review:` line** and no ratings is read as before, in
  every command: its level, the steps and sections of that level, who
  reviews it, and `govkit level` for it.

## The change's place

A change's place is its branch `change/<name>`, cut from the default
branch, its folder (a worktree under `.govkit/worktrees/`), the action's
drafts moved into that folder, and its workspace. It is made at one of two
moments:

- **For work beyond simple, at the owner's yes to what is wanted**, by the
  route `intent approved and planning`, or by `govkit hand <name> --unit
  planning --items …` for an item already wanted. The planner is started in
  it (`hand-over.md`, "The planner of a change").
- **Otherwise at the owner's yes to the plan**, by `govkit open`: for
  simple work, on a host that cannot start a session, and where the place
  could not be made earlier.

**Where a change stands** is read in one place (`stageOf` in
`bin/lib/target.mjs`), and has three answers:

| Reading | What holds | The drafts and the calls |
|---|---|---|
| intent | no branch | the primary checkout |
| meaning | the branch exists, has no commits of its own, and the start record in its folder was made with the place and carries no approval of the plan | the change's folder |
| open | the plan is approved: the branch has commits of its own, or its start record carries the approval | the change's folder |

- **Why a third reading.** Until the place was made at the first yes, "a
  branch exists" meant "the plan is approved", and about 130 places in 12
  files read it so (the research report on where the stage of a change is
  read). The approval of the plan is the one fact they need, and the start
  record holds it until `plan written` commits it. Reading the approval
  only from the committed ledger was rejected: a change opened before this
  was built would be asked for its yes again. Such a change, and a branch
  with no start record in its folder, read as open.
- **At "meaning" the kit acts as at the intent stage**, in the change's
  folder. What needs an approved plan is refused as it is with no branch
  (`not-open`): starting any action but planning, a plan-ledger record,
  `finding`, `deliver-check`, `level` for a Review line and `hold`. `draft
  plan`, `record new … plan` and `open` run. `status`, `next` and the
  inputs of `start` say "meaning, not approved".
- **Nothing is committed on the branch before the yes to the plan.** The
  owner has approved what is wanted and not yet how it is built, so the
  branch stays as it was cut. A route taken at "meaning" commits on the
  records branch only, and `next` reads the last route from there. `hold`
  is refused for the same reason: it would commit on the branch.
- **A withdrawal at "meaning" removes the branch and the drafts:** the
  owner's words are recorded on the records branch. The folder is made
  again empty, and the workspace on it is left, so the planner can still
  answer (`completion.md`, "The end of the change's place").
- **The carry-on in the same session is kept for two cases only.** After
  `intent approved and planning` the calling session goes on to the
  meaning itself, and is given those steps at once, for simple work and on
  a host that cannot start a session. For all other work the planner goes
  on and the route prints its name and workspace.

## Opening a change

`planning` starts on a plan name and ends on a plan. Before the owner's yes to
the Meaning the plan is a draft in the drafts folder: in the primary checkout
at the intent stage, in the change's folder at the meaning stage. `govkit draft <name> plan --items
<id>[,<id>]` writes `plan.md` there from the template, with the Items line and
a row for each scenario; it works for drafted, unapproved items too. `govkit
route planning <name> "plan written" --check` checks that draft as it checks a
plan in a worktree, and prints the text to put to the owner.

On the yes, `govkit open <name> --items <id>[,<id>] --approved "<their
words>"` moves the plan draft in as `plans/<name>/plan.md` and records the
approval in the start record. Where the place does not exist yet it makes it
first, as above. Where it exists, `open` uses it and first brings the branch
up to the default branch: the branch has no commits of its own, so this is
one fast-forward, and without it a planner and its workers would build on
code as old as the yes to what is wanted. It is refused
without the words, without a check, or when the Meaning changed since the
check. The tasks are written in the worktree after it, and `plan written
--owner` is taken there; for simple work the tasks are already in the draft
that `open` moves in. If any step fails, a branch and worktree that `open`
itself made are removed and the drafts stay where they were; a place made
earlier is left as it was. A no deletes the drafts only, where there is no
place; where there is one, the route `withdrawn` removes it.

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
- A plan with ratings holds the sections that are due for them, read from the `When:` lines of `records/plan.md`: for simple work the ratings, Parts affected and the tasks; for other work every section below. What follows on the Meaning's sections holds for the sections that are due.
- The Executive summary, Simpler alternatives considered (one to three bullets), Decisions, Risks and assumptions, Not included and Research relied on are filled; each decision has its choice, why and rejected. Each bullet of Risks and assumptions is `Assumes: … (checked: <how> | not checked)` or `Risk: … → <what limits the damage>`, or the section says "none" with the reason. An unchecked assumption on a plan at the level `check` gets a note ("consider review").
- The three lines Risk, Openness and Reach each hold `low`, `middle` or `high` and one line of reason, and none is still marked `(first guess)` at the ask. A plan with ratings holds a Parts affected section: one bullet for each part with its path, and a last bullet naming the evidence read; at least one listed path exists, and the file of every task step lies inside a listed part (`new:` marks a file the work creates).
- A plan with a `Review:` line and no ratings is checked as before: the line says `check`, `review` or `challenge`, and a Why line says which factors decided it; it needs no Parts affected. A plan that holds both is refused. A plan finished before the levels is read by its old line (`Independent review: yes | no`, or `Review: plan <depth> · delivery <depth>`).
- The research it cites exists. The Tests and Documentation sections are
  filled. Every task has its fields (a Read line too) and names a requirement of the items, or the Executive summary, What changes where or Decisions, in its Realizes line.
- A task may hold one line `Profile: <name>: <reason>`. The name is one of the six profiles and the reason is not empty; a line with an unknown name or no reason is named in the check. A task without the line runs on the executor.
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
refuse to start or to route when the plan differs from the reviewed one. On
the simple path, where no plan review is due, the `plan written` commit
stands in its place for as long as the plan's ratings keep the work on that
path, and the tasks are held as well as the Meaning.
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
checkout. For simple work the route takes no owner words: it merges on the
yes recorded at the plan and prints the report, and the acceptance ask of
other work names the ratings and any raise. `completion.md` has the details.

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
| A plan's actions run in the change's worktree; planning before the change's place is made in the primary checkout | commits landing on the wrong branch |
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
