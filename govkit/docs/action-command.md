# Design: the action command (step 7d)

Status: approved by the owner; being built. One command drives every action.
It is new code; the old kit's `action.mjs` (1,140 lines, tied to its 13
actions) is the reference, not the base. Everything specific to an action
comes from its card, so adding or changing a card needs no code.

## The verbs

| Call | What it does |
|---|---|
| `govkit next [<name>] [--timed]` | Says which action is next for the plan, and why; with no name, the project view. With a name it is also the one command a session runs when the host tells it that a worker has ended, or wakes it at a set time: it checks the change's workers first ("What a command prints first", below). `--timed` is the form a timed wake-up's message names; it changes only what is recorded of how the result came back. It writes nothing else. |
| `govkit advance <name> [--owner "<words>"] [--check]` | Single happy-path transition command. Validates open findings, ratings, and section hashes, evaluates Gates 0–7 against the trusted governing `govkit/config/gates.yaml`, commits with `Govkit-Gate:` trailers, auto-skips non-due gates, dispatches workers/reviewers idempotently, and prints a deterministic 1-line gate trace (`Gates [sha256:...]: G0=... G1=... ... G7=...`). `--check` previews the gate verdict and any owner ask without committing; `--owner` supplies the owner's words at due owner stops (Gates 0, 2, 4, or 7). |
| `govkit framework [gates\|cards\|rules\|records\|profiles]` | Human-readable CLI inspector for the governing framework. With no slice, prints all sections; with `gates`, prints `# Gates` rendered in plain English from trusted `govkit/config/gates.yaml`: policy source and SHA-256 digest, the gate flow (`Gate 0: Intent` → … → `Gate 7: Completion`), a decision overview table (criteria, decision, consequences), and per-gate details. Other slices print `# Cards`, `# Rules`, `# Records`, or `# Profiles`. |
| `govkit research <name> "<question>" [--where "<paths>"] [--concerns "<c>"] [--budget "<b>"] [--wait] [--timeout <s>]`, `govkit research list [--for <capability>]`, and `govkit research show <n> [<n> ...]` | One-command Gate 1 research dispatch and inspection. Records the question in `research.question.md`, validates and submits its receipt, and hands it to a research worker via `govkit hand <name> --unit research --questions <pos>` (defaulting `--where` to related repository surfaces and `--concerns` to `<name>`). `list` lists committed research entries (optionally filtered by `--for`); `show` prints full entries by number. |
| `govkit start <action> <name> [--full]` | Checks that the action may start; prints the inputs and the card; writes the draft files the action must fill. The drafts folder is printed once, as a short path. A repeat in one session prints a line in place of the card; if that session has started the action for the plan before, it prints only what is new (routes, open and noted findings, the next command). `--full` prints the card and the inputs again. When the work will be handed (the first review of a plan with ratings, or of a plan whose `Review:` line says `review` or `challenge`; an `execute` whose tasks all name a worker in Where, a delivery review that needs a fresh session), the start is short: the target and its state, the open findings, what will be handed and the exact `govkit hand …` line (or, when a route already started the reviewer for this commit, that it was handed and returns by itself), what the planner does on the return (judge it by its entry, submit, route) and the routes; it leaves out the plan, the items, the requirements, the standards and the records' instructions, and `--full` prints everything. The drafts are still made. `hand` with no earlier `start` stays allowed: it starts the action itself. |
| `govkit rule <name>` and `govkit standard <name>` | Print one rule or standard whole, every time they are asked. An unknown name is refused with the list of names. |
| `govkit route <action> <name> <route>` | Compatibility adapter over the gate evaluator. Checks the drafts and the route; `completion … accepted` reuses the project's check only when its verified inputs still cover the merge it builds — the code it checked, the settings trusted at the default branch, the base and the requirement edits it applies before comparing — and runs the check again otherwise, naming the check it stands on; makes the route's one commit on each branch it touches; says what is next. When this session has started the action for the plan before and it is the next action, the route starts it again first and says so in one line. **What a route starts:** `plan written` starts the plan's fresh reviewer when Gate 3 requires one, and `delivered` starts the mechanical check and hands off to the delivery's fresh reviewer once the check has a completed result for the current code and Gate 6 requires an isolated reviewer (for a background check, `govkit next <name> --timed` starts the reviewer after the check ends); the output is the hand-over's, followed by what the session does when the review is back and how to print the review's card. Held work still has its plan reviewed. `intent approved and planning` makes the change's place and starts its planner. `plan approved` is taken by name when the owner approves a reviewed plan at Gate 4. No route starts tasks: the output names the command (or `govkit advance <name>` dispatches them). With no launcher, outside any session, or when the start fails, the route stands and names the command to run by hand; a route taken again starts no second reviewer for the same commit. **When a route is refused for a worker:** while a worker handed for the route's action is out (`worker-out`, naming the worker, the check and the stop). `blocked`, `findings` and `withdrawn` are taken all the same: they stop that worker first, record its hand-over as failed, remove its wake-ups and say so. A route that commits a filed result records the worker's kind, its minutes and how the result came back (`Govkit-Worker-Result`). `completion … accepted` and `withdrawn` close every worker session of the change and remove its wake-ups, and list what could not be closed. |
| `govkit hand <name> --unit <unit> [--brief <file>] [--items <id>[,<id>]] [--provider <name>] [--model <id>] [--thinking <effort>] [--minutes <n>] [--wait [--timeout <s>]]`, `govkit hand wait <id>`, `govkit hand stop <id> [--why "<reason>"]` and `govkit hand again <id> --minutes <n>` | Hands a unit of the started action to a worker (`hand-over.md`). **It does not wait:** it starts the worker with the host's finish notice to this session, sets the first check at twice the expected time and then every ten minutes, and prints the worker's name, `expected: <n> minutes` with where the figure comes from (the middle of the recorded results of that kind, the starting figure, or `--minutes`), whether the notice is set, and when the first check is due. Tell the owner the name and that time, and end the turn; the result is filed by `govkit next <name>` when the notice or a check comes. On a host that cannot tell or wake a session, and outside any session, it prints `waiting:` with the reason and the `govkit hand wait <id>` to run. **`hand stop <id>`** interrupts a worker that is out, records its hand-over as failed with the reason and its last words, removes its wake-ups and leaves its session open. **`hand again <id> --minutes <n>`** moves the next check to that many minutes from now, repeating every ten minutes after it. Both are for the session that made the hand-over; another session is refused (`not-owner`). The worker starts on the provider, model and effort of the tier or worker slot the ratings (or the task's `Profile:` line) pick for its role, unless the owner named a choice for that role; the output names the slot and what picked it. Tasks whose `Profile:` lines call for different slots are refused in one hand, and the refusal names which go together. `--provider`, `--model` and `--thinking` choose the provider, model and effort of this hand-over alone. **The unit `planning`** hands the planning itself on: with `--brief <file>` it starts one session on the planner's tier slot (`<tier>.planner`) with the brief as its first message, records the hand as `handed-on` and waits for nothing; the new session owns the change (`hand-over.md`, "Handing planning on"). It is refused without a readable, non-empty brief (`no-brief`), and `--brief` is refused with any other unit (`no-brief-here`). With `--items <id>[,<id>]` in place of the brief, a main session starts the planner of an item that is already wanted: the change's place is made and the planner started as at a yes to what is wanted (`hand-over.md`, "The planner of a change"). `--wait` hands and waits in one call, for a host that cannot wake a session or for whoever asks for it; a wait that files a result closes the worker's session as the check does. A wait gives up after `--timeout` seconds (540 by default) and says "still running after <n> s; wait again: …"; the worker goes on, and `govkit hand wait <id>` waits again. A `hand` for a plan whose action this session started before starts it again, in one line. |
| `govkit models [<plan>]`, `govkit models set <plan> <role> [--provider <name>] [--model <id>] [--thinking <effort>] --owner "<their words>"`, `govkit models use <set>`, and `govkit models provider <target> <provider\|default>` / `govkit models provider default` | The first lists any active profile set and active provider selections, each role with its provider, model, effort, the level each was chosen at (kit, host, project, change), its tier or worker slot (`low.planner` through `high.reviewer`, `cheap-executor`, `executor`, with unrated work defaulting to `low`) and what picked it (the ratings, the plan's line on a task, or the owner's choice) and the work it covers, followed by all eight tier and worker slots; with a plan, that change's choices and ratings are used, and the last line names the provider (when not `pi`), model and effort of the session at work, any slot(s) it matches, the `<tier>.planner` slot the work calls for, and whether the session is `weaker`, `matching` or `stronger`. The second writes the change's choice for a role to `models/<plan>.yaml` on the records branch in one commit with the owner's words; it works once planning has started for the plan, and a choice of `planner` records the `<tier>.planner` slot the work called for when it was made. It refuses, committing nothing, without the words, without `--provider`, `--model` or `--thinking`, or for a role the kit lacks. The third switches `active_set` in the host's `model-roles.yaml` (`default` clears it) and refuses an unknown set without touching the file. The fourth switches or clears `active_providers` in the host's `model-roles.yaml` by role group or profile (`hand-over.md`, "Provider model matrix"). |
| `govkit measure <plan> [--json]` | After the fact, from the hosts' session logs: one line per session (role, model, turns, tokens, cost), the total, the share by role, the elapsed time, the owner's messages in the planning session and the number of review entries. Names the sessions it could not find. Reads only. |
| `govkit follow-up add / set / list / show` | Writes and reads the follow-ups on the records branch. `add` says the follow-up is `offered` and will be put to the owner at acceptance. `set <id> [<id>…]` or `set --plan <name>` (each follow-up that plan raised) moves several in one commit; `taken --item <id>` names the wanted item that took it; `open`, `dropped` and `done` need `--owner`; `done` (the work is done or overtaken; the note reads `done: <how>`, the owner's words) moves an offered, open or dropped follow-up and is not a no. `intent approved` sets taken, with the item's id, each follow-up an approved item lists under "Follow-ups taken up"; one marked "(answered …)" is left, and the output says so. |
| `govkit finding list <plan>` and `govkit finding settle <plan> <entry>.<n> <corrected\|accepted\|dropped> --touches <meaning\|tasks\|delivery> --why "<one line>"` | `list` prints the open and note lines of the plan's ledger and its drafts, numbered `<entry>.<n>`. `settle` rewrites that one `open` line in the ledger in the worktree, in the form the findings rule gives, and prints it; the next route commits it. It refuses an unknown or an already settled line. |
| `govkit deliver-check <plan> [--tasks <n,…>] [--timeout <seconds>] [--no-project-check] [--fresh]` | The mechanical delivery check: materializes the committed candidate (`HEAD`) into a private temporary snapshot (removed afterwards; uncommitted, staged or untracked worktree files are never read) and runs each task's Proof command (expected 120 s each, stopped at 4 ×) and the project's declared check (using settings from the trusted default branch) inside that snapshot. A Proof command identical to the project's full check (with ordinary exit-0 success and no stated output) is covered by a passing project check instead of running twice. It lists the files changed since the plan review passed outside all task `Write:` scopes (never `Read:`; older plans without `Write:` use exact step files), the step files that did not change, the evidence that differs from the task or holds an open or note finding, the size, and the project's declared check; ends with `- Inputs:`, `- Verdicts:`, `- Checked on: code <id> · default branch <commit> · project check <state>` and `flags: none` or the flags. The code id is the git tree of HEAD without `plans/<plan>`, so it does not change when only the plan's records do. Before it runs anything it prints, flushed, one line with what, the time expected and the longest it may take (`running 1 proof and the project's check: 420 s expected, stopped at 1680 s at most`). A check whose verified inputs still cover the candidate is reused and named; a check that is starting, running or uncertain is shown as that state and no request replaces it, `--fresh` included. A host that can both tell a session the check ended and wake it runs the check in the background with a recovery wake-up set; any other host runs it in the foreground and says so. Wait for the finish notice or run `govkit next <plan> --timed` to collect a background check's completed result. `start delivery-review` starts or reuses it, writes it into the draft's `## Proofs run` and `## Mechanical check`, and stores it for `route` and `hand`; no delivery reviewer is chosen or handed (`check-not-ready`) until the check has a completed result for the current code and inputs. |
| `govkit level <plan> risk\|openness\|reach <low\|middle\|high> […] --why "<reason>" […] [--items <id>,…]` | Rate the starting items at Gate 0 or raise ratings under the post-Gate-0 one-way ratchet; supply a separate `--why` for each factor, in factor order, and use `--items` to scope the starting items. Only the owner (`--owner`) can lower a rating after Gate 0 approval. Changing ratings updates the separate rating hash without invalidating the `# Intent` scope hash and re-evaluates Gates 0–7 from `govkit/config/gates.yaml`. |
| `govkit status` | One screen: the capabilities with their live requirement counts, the wanted items, the open plans and the workers. It checks the workers of every change first. |
| `govkit name <keyword>` | Run inside a session: names that session `main · <keyword>`. A session named as a planner or for a finished change keeps its name. On a host that cannot name sessions, or outside any session, it says so and names nothing. It names no plan and writes nothing in the repository. |

Every call names one plan (`<name>`); there is no capability target. A call runs from the repository's top folder or from the plan's worktree: the command finds the worktree from the name. A file it names is given as a path that works from where the call was typed. A change
stands in one of three places ("The change's place", below). Before its
place is made the plan is a planning session with no branch (the intent
stage): its calls run in the primary checkout. Once the place is made, they
run in the change's worktree, before the plan is recorded there (the
meaning stage) and after (open).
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

## What is next: read from the route and gate commits

Every route commit carries three trailers (`Govkit-Action`, `Govkit-Route`,
`Govkit-Target`), and `govkit advance` commits carry `Govkit-Gate:` trailers
recording each gate's number, status, mode, isolation, policy digest, and
reason (for example `Govkit-Gate: gate=5 status=pass mode=loop digest=sha256:...`).
The next action is derived from the committed trail and the evaluated Gates
0–7 verdict; nothing else stores state.

**Compatibility adapters.** `govkit route`, `govkit record submit`, `govkit
open`, and legacy `plans/<name>/plan.md` readers remain available as thin
compatibility adapters over the same gate evaluator and section-hash checks,
so existing scripts and historical plans continue to work while `govkit
advance <name>` serves as the single happy-path transition command.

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
| The active change | `plans/<name>/change.md` in the change's worktree, edited in place (legacy `plans/<name>/plan.md` remains readable at historical refs) | commits it on the change's branch |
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
2. The card: planning uses an additive-reveal card — `Intent View` before
   Gate 0 approval (only `# Intent` instructions and `govkit advance`), and
   `Expanded View` after Gate 0 approval (unlocking `# Plan` and
   execution-prep instructions with `# Intent` locked by default). Research is
   available in both phases; settling findings appears on re-entry only when
   findings are open. Other actions render their applicable steps and records.
3. The path of each draft file it wrote.

The intent approval routes accept `--start <id>[,<id>]` to select what
starts now: the approved sequence and its dependencies are recorded in full,
but Phase 2 starts only for the selected items. The in-place approval prints
its Phase 2 card directly. A rating change that switches paths during Phase 2
prints the new card immediately and preserves authored plan sections.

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
   `plan written`, `plan approved` and `accepted`, a check (`--check`) must have been run
   before, and every checked `change.md` section (`# Intent`, `plan.meaning`,
   `plan.exceptions`, `plan.tasks`, `# Delivery`) and checked approval input
   must be unchanged since. Independent SHA-256 section hashing lets `# Plan`
   or `# Delivery` edits proceed without invalidating an approved `# Intent`,
   while editing a checked section or input causes the route to refuse, name
   what changed, and require a re-check. The check prints the command-composed
   above-the-line "Shown to the owner" text to put to the owner (for intent,
   plan, and completion acceptance asks alike), and the route writes the time
   of the check in `checked:`, the time of its own call in `recorded:`, the
   section hashes, and the owner's verbatim words with no hand-written essays
   or duplicate manual fields. An intent ask is composed from `# Intent` (or
   drafted items and purposes), existing capability names, mechanical Phase 1
   ordering when multiple items are ordered, and "If you say yes". A plan ask
   is composed from the above-the-line `# Plan` sections (Executive summary,
   Decisions, Simpler alternatives considered, Risks and assumptions, How each
   scenario is shown, Execution exceptions when present, Actions that need a
   yes, Not included), ratings, and "If you say yes" (and diff-only revisions
   on revised meanings); `Parts affected`, `Tasks`, test/doc tables, and
   research citations stay below the line. A completion acceptance ask is
   composed from `# Delivery` (including `Diff summary`, `What the agent
   proved`, `Human acceptance`, command-written `Follow-ups raised`, and
   `What acceptance does`). For a revised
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
   `delivery-review` when every task is delivered and none reopens.
   `plan written` on such a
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
   relied on (and the ratings, or the level of a plan with a `Review:` line, which are changed with `govkit level`), and the refusal says so. It is refused when Gate 3 was skipped under a Gate 0-only approval: a plan that goes outside its approved `# Intent` is put to the owner, with `--owner`. It is refused too on a plan the owner has not approved yet, where a changed Meaning needs neither the owner nor `--unchanged`. `accepted --check` prints every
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

   For an unchanged plan, simple or reviewed, use `delivery corrected`.
   A changed plan is refused (`plan-moved`). If the tasks themselves need
   amendment, return to planning. On a reviewed plan with approved Meaning
   unchanged, use `corrected` for the amendment, not for a delivery fix alone.
   If the active gate rules bar the amendment, stop for the owner.

   On either route, give one `--disposition` per finding settled as
   `corrected` or `accepted` with `touches: delivery` in the latest delivery
   review. Use its `entry.number` from `govkit finding list`. For example:

   ```
   govkit route planning <name> "delivery corrected" --disposition 8.1=2,4 --disposition 8.2=review
   ```

   This reopens approved tasks 2 and 4 for the first finding despite earlier
   done evidence. The second needs only evidence or a decision. An `accepted`
   delivery finding reopens no task and must be mapped to `=review` so the
   delivery reviewer verifies the evidence or decision before delivery passes.
   Omit the option if no such findings exist. Missing declarations
   (`no-disposition`), malformed values, repeated or unrelated findings,
   earlier rounds, task mappings on `accepted` findings and unknown tasks
   (`bad-disposition`) are refused.

   A reopened or unfinished task goes to `execute`. With every task done
   and none reopened, `delivery corrected` goes straight to `delivery-review`
   unless a corrected finding in that review touches tasks or Meaning, in
   which case it goes to `execute`.

   `plan written` needs no new owner words when Gate 0 already covers an all-low (`risk`, `openness`, `reach` all `low`) unprotected plan (Gate 3 skipped), or when Gate 2 has no design stop and the plan goes to Gate 3 review before the Gate 4 owner ask.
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

`plan written --check` refuses whatever `plan written` would refuse for want
of the owner's words or of the right profile. For a plan that is recorded
with no ask and reviewed first, the check refuses a filled approval draft
(`needs-owner-route`), as the route does once the change is open. While an
item or a purpose is drafted beside such a plan, the plan needs the owner:
the check prints the ask and promises no recording without one, and the
route without the owner's words is refused (`not-open`). A session weaker
than the planner's tier slot (`<tier>.planner`) is refused by both
(`planner-weaker`).

## The ratings and Gates 0–7

One pure verdict owner (`evaluateGates` in `bin/lib/gates-core.mjs`, backed by
schema-validated `govkit/config/gates.yaml` loaded via `gates-config.mjs`)
turns the ratings, touched files, diff size, and recorded evidence into Gates
0–7 verdicts. `govkit framework gates` prints the active policy, protected
surfaces, thresholds, and required sections/records. `rules/ratings.md` is the
policy and `docs/ratings-policy.md` its reasons.

- **Gate 0–7 projection.** Every Gate 0 ask displays the `# Intent` ratings
  with reasons and a 1-line projected gate trace. After Gate 0, ratings and
  gate rigor follow a one-way ratchet: new facts can escalate a rating or gate
  without invalidating the `# Intent` scope hash, and shrinking a diff does
  not downgrade an escalated gate.
- **Protected-surface floors.** Touching protected prefixes (`govkit/`,
  `bin/govkit`, `.github/`, `capabilities/`, `AGENTS.md`, `govkit.yaml`,
  `govkit/config/gates.yaml`) or declared capability deltas forces `isolated`
  review at Gates 3 and 6 and disables Gate 5 `in-context` and Gate 7
  `auto-merge`.

- **The profile.** `start planning` prints a `## Profile` section and stops
  nothing. When taking in a new request (the `intent` stage, or before ratings
  exist), there is no `intake` profile setting, warning or comparison:
  `## Profile` prints only the planning reading budget (`planning.read_budget_lines`, default 400 lines).
  Once the change has its place and ratings, the session that starts planning
  there is its planner, and it is measured directly against the difficulty
  tier's planner slot (`<tier>.planner`) picked by `max(openness, reach)`:
  `low.planner` when both are low (or unrated), `medium.planner` when the
  higher is middle, and `high.planner` when either is high, which is the slot
  the kit started it on. A planner matching that slot is told it is
  on the right slot, and it asks the owner nothing about its model. The refusal
  `planner-weaker` uses the same direct single-slot comparison. After the Phase
  1 ratings and after every rating set, `govkit level` ends with the
  `<tier>.planner` slot the work calls for (or that the planner will start on)
  and what follows. Once the work has ratings, for a session that writes the
  plan itself, the routes `intent approved`, `intent approved and planning`,
  `plan written` and `plan approved` are refused (`planner-weaker`) while the
  session is weaker than `<tier>.planner` (a lower effort or any different
  provider or model) and no choice of `planner` recorded for that tier or a
  higher tier covers it; the refusal names the three choices and the command
  that records the answer. While the session is `stronger` (same provider and
  model at a strictly higher effort), the text for the owner ends with a
  "Cheaper planner" block offering the slot's lower effort, until a choice of
  `planner` is recorded. `hand-over.md`, "The session that plans", says how a
  session is placed.
- **A main session whose change goes to a planner** is left out of that
  comparison: for all governed changes where the planner can be
  started, the Phase 1 ratings name the difficulty tier and `<tier>.planner`
  slot the planner will start on, the two intent routes refuse nothing for the
  session's model and add no "Cheaper planner" block, and the ask about what is
  wanted carries a line naming the difficulty tier, its `planner` slot, its
  provider, model and effort and the ratings that picked it. The route decides
  this before it writes: when the branch or the folder is taken, the host
  cannot start a session or the slot cannot be worked out, the session will
  carry on as the planner and is compared as above (`ratings-policy.md`, "A
  main session is not compared with the planner's slot").
- **Phase 1 ratings.** Rate the item or items starting now at the end of
  Phase 1, with a separate reason for each factor. The intent routes refuse
  an unrated ask. The plan draft keeps these as first guesses until made
  firm from the parts affected.
- **The check before an ask.** `plan written --check` refuses a plan whose
  rating is missing, malformed or still marked a first guess, one that
  holds both ratings and a `Review:` line, and one whose Parts affected is
  missing, lists no existing path, or leaves out the file of a task's step.
  It then prints the text to put to the owner.
- **Gate 3 skip (all-low, unprotected).** When ratcheted risk, openness, and reach are all `low` and no protected surface or capability delta is touched, the Gate 0 ask about `# Intent` is the only pre-build ask (legacy `simple` plans are handled through the same gate rule). It shows the item whole (what is wanted, why it is
  the least, what is not included, any requirement text), the Phase 1 ratings with their reasons and each action needing the owner's yes that is known, with no
  parts, no tasks and no file or section names. The route `intent approved
  and planning` makes the change's place, keeps the owner's words and the
  ask as shown with it, and starts the planner. The planner lists the
  parts, sets the ratings firm and writes the tasks in the plan draft.
  `plan written --check` then says that the owner's yes to what is wanted
  covers the plan, and puts nothing to the owner. `plan written`, with no
  owner's words, opens the change itself (no `govkit open` is typed),
  commits the plan with an approval entry that says `approved: what is
  wanted` and goes to `execute`, not to the plan review. That entry holds
  the words of the yes and the ask as shown, and says that the owner was
  not shown the plan: it is no approval of the plan's Meaning or tasks. No
  fingerprint of the whole plan is kept, since no plan was shown.
  `execute`, the delivery check and completion rest on that commit where
  other work rests on a passed plan review. The delivery review holds the
  simple path's own question (does the result stay within its listed
  parts, its ratings and every requirement the item did not name), which
  asks first whether the result is what the item asks for and nothing
  more, and the question on scenarios when the item holds requirement
  text. Completion merges on the recorded yes and prints the report
  (`completion.md`, "The end of simple work").
- **A plan of simple work that is put to the owner.** The planner compares
  its plan with the item before it records it; no command can, since an
  item says what is wanted in words. A plan that goes outside the item is
  put to the owner. The check and the route are then both taken with
  `--owner "<their words>"`: the check composes the ask on a plan as for
  other work, and the route records those words and that text as the
  plan's approval (`approved: meaning`). The same holds where the place
  keeps no yes to the item (an item approved earlier with nothing started):
  the check prints the plan's ask.
- **A raise.** Simple work whose planner sets ratings that no longer fit
  the simple path, before its plan is recorded, takes the way those ratings
  give. With openness low, `plan written` records the plan with no owner's
  words, under no approval, and the reviewer is started; the owner is asked
  on the reviewed plan. With openness middle or high it is refused
  (`not-simple`): the plan is put to the owner before its review, by
  `plan written --check` and `govkit open`. When a raise takes work off the
  simple path after its plan was recorded, `next` names the plan review, by
  a fresh reviewer, and `execute` is refused until it has passed
  (`plan-raised`). After it, `next` names `planning`, to put the reviewed
  plan to the owner, and `execute`, the delivery review and completion are
  refused (`plan-not-approved`) until the route `plan approved` has
  recorded their yes: the yes to what is wanted is not an approval of the
  plan. The work then ends with the owner's acceptance, and the plan keeps
  the sections it had. On the reviewed path, openness raised to middle or
  high after the plan review passed makes a re-check of the plan due
  before more is built (`recheck-due`), and risk raised to high makes the
  delivery review a fresh session's. The next ask or the report names
  every raise.
- **A rating is not lowered around the command.** Each route compares the
  ratings and the path line with what they were at the approval. A rating
  lower than it was, or a path line added, with no `govkit level` commit
  that holds the owner's words, is refused (`rating-lowered`). A plan the
  owner has not approved yet (one reviewed before the ask, or simple work
  recorded under the yes to what is wanted) is held from its first `plan
  written` on the branch, each rating at the highest it has been since. So
  a plan cannot be rated down onto the simple path to get past the ask.
- **A plan with a `Review:` line** and no ratings is read as before, in
  every command: its level, the steps and sections of that level, who
  reviews it, and `govkit level` for it.

## The order of approval and review

A plan beyond the simple path is approved by the owner and reviewed by a
fresh reviewer before anything is built. Which comes first follows the
plan's openness (`ratings-policy.md`, "A plan with no design choice is
reviewed before the ask").

**A design choice (openness middle or high): the ask, then the review.**

1. `plan written --check` on the plan draft prints the text to put to the
   owner. It opens with the decisions that are theirs: each decision of the
   plan that carries an `Ask` line, with the question, the choice
   recommended, the options rejected and the reason. A plan with no such
   line prints as before.
2. On the yes, `govkit open … --approved "<their words>"` moves the plan
   into the change's folder. The tasks are written there, and `plan written
   --owner` commits the plan with its approval and starts the reviewer.
3. `plan-review: passed` goes to `execute`.

Without the owner's words `plan written` is refused here (`needs-owner`).

**No design choice (openness low): the review, then the ask.**

1. The planner writes the whole plan, its tasks too, in the draft. `plan
   written`, with no owner's words, checks it whole, moves it into the
   change's folder, commits it and its ledger on the change's branch with
   no approval entry, and starts the reviewer. Its output says `no ask`.
2. `plan-review: passed` goes back to `planning`, not to `execute`.
   Findings are corrected by the route `corrected` with no owner's words,
   the Meaning's too, since the owner has approved nothing yet; the
   planner checks its own correction. When more than half of the Meaning
   was replaced since the last review, `corrected` is refused
   (`meaning-replaced`) and `plan written` has a fresh reviewer read the
   plan again.
3. `govkit route planning <name> "plan approved" --check` composes the
   ask: the plan as it now stands, then "What the review found", with each
   finding and what was done about it, then the choice. It is refused while
   a finding is open (`open-findings`).
4. `govkit route planning <name> "plan approved" --owner "<their words>"`
   writes the plan's approval entry and goes to `execute`. It is refused
   without that check or when the plan, its ratings or the ask changed
   since (`no-check`, `changed-since-check`). For "approve and hold", take
   the route and then `govkit hold <name> --owner "<their words>"`, before
   anything is built.

Between steps 1 and 4 the plan is "reviewed, not yet approved". No mark
says so: it is read from the plan's ledger, which holds no approval of the
plan. While that holds:

- `execute`, `delivery-review` and `completion` are refused
  (`plan-not-approved`), and `next` names `planning` with the two commands
  of steps 3 and 4.
- No rating can be lowered without the owner's words.
- Openness raised to middle or high makes the re-check on the two
  questions of an open problem due first (`recheck-due`); the planner then
  gives each decision that is the owner's its `Ask` line, and the ask
  opens with them.
- The owner's no is the route `withdrawn`, which removes the branch with
  the plan and its review, and the drafts, and ends the change's place as
  any withdrawal does. A change whose ledger holds an approval and whose
  branch holds commits is kept on a withdrawal, as before.

A change approved before its review, as every change was before this was
built, goes on in that order: a ledger that holds an approval of the plan
is never read as "not yet approved".

## The four ways: the routes, the mark and the refusals

For an agent or a person who meets one of them. Each refusal changes
nothing and names the next command; this says what each means.

**The mark `in-place`.** `govkit level <name> in-place '<the look or
command>'` marks work as done in place by the calling session, after the
Phase 1 ratings and before the ask about what is wanted. It names, in one line,
what will show the edit right. A command written first, in backticks, is
run by the route that closes the work; any other look is one the session
makes itself. The mark is kept with the Phase 1 ratings, also when planning is
started again. `govkit level <name> in-place off` takes it off, and so
does a raise of any rating. Once the yes was given, taking it off starts
the planner in the change's place (`hand-over.md`, "The planner of a
change").

**The yes to work done in place** has one route: `intent approved and
planning` with the owner's words, which records the yes and opens the
change for the edit. The check before the ask names that route, and names
`intent approved` only for an owner who says to hold the work. A yes
recorded on `intent approved` all the same keeps the mark, the Phase 1 ratings
and the yes in the start record: the route and `next` then name `govkit
open <name> --items <id>`, which makes the change's place under that yes,
with no plan and no second ask. `govkit open` with `--approved "<their
words>"` does the same for marked work whose item is already wanted and
whose yes the session did not keep. After either, the edit and the route
`done in place` are next.

**The route `done in place`** of `planning` closes work done in place: it
checks the edit, records it, merges it and prints the report
(`completion.md`, "The end of work done in place").

**The route `plan approved`** of `planning` records the owner's yes to a
plan reviewed before they were asked (above).

| The command says | What it means | What to do |
|---|---|---|
| `in-place-not-low` | The mark was asked for work with a rating above low. | Leave it unmarked: it goes to a planner at the owner's yes. |
| `in-place-requirement` | The item adds, changes or removes a requirement, so the work is not done in place. | At the mark: leave it unmarked. At the route: put the edit back and take the mark off. |
| `bad-form` (the mark) | The mark was given `--owner` or `--why`, no look, more than one line, or a `<` or `>`. | Name the look or command in one plain line, in single quotes. |
| `edit-in-folder` | The mark is being taken off while the change's folder holds an edit. | Put the edit back (`git restore .`, and remove any new file), then take the mark off. |
| `not-in-place` | `done in place` was taken for work that is not marked, has no place yet, or has a plan on its branch; or the edit fails the test, and each file is named with the reason: under `capabilities/`, not on the project's list, a third file, or a change in `govkit.yaml` to the list, the project's check or the publishing setting. | For work that is not marked, take the routes of its card. For work with no place yet, take the route the refusal names. For an edit that fails: put the edit back and take the mark off with the command the refusal names, and tell the owner the work turned out larger and goes to a planner; an edit that went further than the item says is cut back to it and the route taken again. The owner is not asked to widen the edit, to allow the file or to change the list. |
| `item-not-approved` | `govkit open` was taken for work marked as done in place whose item is drafted and not approved. `open` records no approval of what is wanted. | Ask the owner, and take the one route that records the yes and opens the change: `intent approved and planning`. |
| `no-edit` | The change's folder holds no edit. | Make the edit there, then take the route again. |
| `look-failed` | The command the mark names failed, or did not finish in 600 seconds. Nothing was merged. | Correct the edit and take the route again; or put it back and take the mark off. |
| `check-failed` (done in place) | The project's check failed on the merge. Nothing was merged, and the edit is back in the folder, uncommitted. | The same two ways on. |
| `no-yes` | No owner's yes is recorded for the work: for `done in place` in the change's place, for the merge of simple work in the plan's ledger. | Ask the owner. |
| `not-simple` | The planner of simple work set ratings that no longer fit the simple path, and the plan has a design choice. The yes to what is wanted does not cover it. | Check the plan (`plan written --check`), put it to the owner, and open the change with their words (`govkit open`). |
| `needs-owner` (`plan written`) | The plan has a design choice, or its place keeps no yes to what is wanted. | Check the plan, ask the owner, and pass their words. |
| `plan-raised` | A rating was raised after the plan of simple work was recorded, and no plan review has passed. | Tell the owner; start the plan review. |
| `plan-not-approved` | The plan was reviewed and the owner has not approved it: it was reviewed before the ask, or the work left the simple path. Nothing is built, reviewed as delivered or merged. | In `planning`: `plan approved --check`, put the text to the owner, then `plan approved --owner "<their words>"`. |
| `not-due` (`plan approved`) | The plan is not on its branch yet, is on the simple path, or is already approved. | Before the plan is recorded, take `plan written`; otherwise take the route `next` names. |
| `open-findings` (`plan approved`) | A finding of the plan review is still open. | Settle each (`govkit finding settle`), correct the plan, then check again. |
| `meaning-replaced` | More than half of the Meaning was replaced since the last plan review, on a plan not yet approved. | Take `plan written`: a fresh reviewer reads the plan again. |
| `unchanged-refused` (a plan not yet approved) | `--unchanged` was given where a changed Meaning needs no owner. | Take the route without it. |
| `planner-weaker` | The session does not match the `<tier>.planner` slot the ratings call for at that slot's effort or higher; nothing is put to the owner or recorded from it. | Ask the owner the three choices the refusal names, and record their answer (`govkit models set <name> planner …`). |

## The change's place

A change's place is its branch `change/<name>`, cut from the default
branch, its folder (a worktree under `.govkit/worktrees/`), the action's
drafts moved into that folder, and its workspace. It is made at one of two
moments:

- **At the owner's yes to what is wanted**, by the route `intent approved
  and planning`, or by `govkit hand <name> --unit planning --items …` for
  an item already wanted. For all-low unprotected changes, the command
  creates the isolated worktree and branch without creating a second Paseo
  workspace or starting a second planner; the calling session continues in
  that worktree (`hand-over.md`, "Workspaces" and "The planner of a change",
  for session and workspace ownership). Beyond all-low unprotected work, the
  workspace is created and the planner is started there. For simple work and
  for work done in place the place keeps the owner's words and the ask as
  shown: the yes under which the plan of simple work, or the edit done in
  place, is later recorded. For work done in place no planner is started, and
  the calling session makes its edit in the folder.
- **Otherwise at the owner's yes to the plan**, by `govkit open`: where the
  place could not be made earlier.

**Where a change stands** is read in one place (`stageOf` in
`bin/lib/target.mjs`), and has three answers:

| Reading | What holds | The drafts and the calls |
|---|---|---|
| intent | no branch | the primary checkout |
| meaning | the branch exists, has no commits of its own, and the start record in its folder was made with the place and carries no approval of the plan | the change's folder |
| open | the plan is recorded: the branch has commits of its own, or its start record carries the approval, or says that the plan is reviewed before the ask | the change's folder |

"Open" no longer means "approved by the owner" in one case: a plan with no
design choice is committed for its review with no approval. Such a branch
reads as open, so that planning and the plan review run on it, and the
commands that need an approved plan refuse it by its ledger
(`plan-not-approved`), not by where it stands ("The order of approval and
review", above).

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
- **Nothing is committed on the branch at "meaning".** The first commit is
  the one that records the plan, and what allows it differs by the way: for
  a plan with a design choice the owner's yes to the plan; for simple work
  the yes to what is wanted, which the place keeps; for a plan with no
  design choice nothing, since it is committed for its review and built
  only after the owner's yes. Work done in place is committed by its
  closing route, edit and record together. Until then the branch stays as
  it was cut: a route taken at "meaning" commits on the records branch
  only, and `next` reads the last route from there. `hold` is refused for
  the same reason: it would commit on the branch.
- **A withdrawal at "meaning" removes the branch and the drafts:** the
  owner's words are recorded on the records branch. The folder is made
  again empty, and the workspace on it is left, so the planner can still
  answer (`completion.md`, "The end of the change's place").
- **The carry-on in the same session is kept for one case only.** After
  `intent approved and planning` the calling session goes on to the plan
  itself, and is given those steps at once, on a host that cannot start a
  session. Everywhere else the planner goes on and the route prints its
  name and workspace. For work done in place the route prints the folder
  to edit in and the route that closes the work, and `next` names that
  route.

## Opening a change

`planning` starts on a plan name and ends on a plan. Until it is recorded
the active change is a progressive `change.md` draft in the drafts folder: in the primary checkout
at the intent stage, in the change's folder at the meaning stage. `govkit draft <name> plan --items
<id>[,<id>]` writes `change.md` there from the template, with the Items line and
a row for each scenario; it works for drafted, unapproved items too. `govkit
route planning <name> "plan written" --check` checks that draft as it checks a
change in a worktree, hashes its checked sections, and prints the command-composed text to put to the owner.

For a plan with a design choice, on the yes, `govkit open <name> --items
<id>[,<id>] --approved "<their words>"` moves the draft in as
`plans/<name>/change.md` and records the approval in the start record. On
the other ways nobody types `open`: the route `plan written` opens the
change itself, on the yes to what is wanted that the place keeps (simple
work) or with no approval (a plan reviewed before the ask), and brings the
branch up to the default branch in the same way. Where the place does not exist yet it makes it
first, as above. Where it exists, `open` uses it and first brings the branch
up to the default branch: the branch has no commits of its own, so this is
one fast-forward, and without it a planner and its workers would build on
code as old as the yes to what is wanted. It is refused
without the words, without a check, or when the Meaning changed since the
check. The tasks are written in the worktree after it, and `plan written
--owner` is taken there; on the other two ways the tasks are already in the
draft when the route moves it in. If any step fails, a branch and worktree that `open`
itself made are removed and the drafts stay where they were; a place made
earlier is left as it was. A no deletes the drafts only, where there is no
place; where there is one, the route `withdrawn` removes it, with a plan
committed for its review when the owner has approved nothing.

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
- The Executive summary, Simpler alternatives considered (one to three bullets), Decisions, Risks and assumptions, Not included and Research relied on are filled; each decision has its choice, why and rejected. A decision that is the owner's to make may carry one more line, first: `- **Ask:** <the question, in the owner's words>`; the ask on the plan opens with those decisions. Each bullet of Risks and assumptions is `Assumes: … (checked: <how> | not checked)` or `Risk: … → <what limits the damage>`, or the section says "none" with the reason. An unchecked assumption on a plan at the level `check` gets a note ("consider review").
- The three lines Risk, Openness and Reach each hold `low`, `middle` or `high` and one line of reason, and none is still marked `(first guess)` at the ask. A plan with ratings holds a Parts affected section: one bullet for each part with its path, and a last bullet naming the evidence read; at least one listed path exists, and the file of every task step lies inside a listed part (`new:` marks a file the work creates).
- A plan with a `Review:` line and no ratings is checked as before: the line says `check`, `review` or `challenge`, and a Why line says which factors decided it; it needs no Parts affected. A plan that holds both is refused. A plan finished before the levels is read by its old line (`Independent review: yes | no`, or `Review: plan <depth> · delivery <depth>`).
- The research it cites exists. The Tests and Documentation sections are
  filled. Every task has its fields (a Read line too) and names a requirement of the items, or the Executive summary, What changes where or Decisions, in its Realizes line.
- Each task separates allowed edit targets (`Write:`) from read-only files (`Read:`), each as exact repository-relative paths in backticks (`new:` for files the task creates) or `none` alone. Exact files are the default; globs, leading `./`, paths outside the repository and protected paths (`.git`, `.govkit`, `plans/`, `items/`) are refused. `Read:` lists exact files only and never grants write permission; a path cannot appear on both lists, and every step naming a file must fall inside `Write:`. To authorize editing a whole folder (subtree), the approved task must expressly name that folder on `Write:` with a trailing `/` (for example, `path/to/dir/`); bare paths never grant a subtree, and a `Write:` folder cannot overlap another `Write:` or `Read:` entry or cross a symbolic link or nested repository.
- A task may hold one line `Profile: <slot>: <reason>`. The slot is one of the eight canonical slots (`cheap-executor`, `executor`, or `low.planner` through `high.reviewer`) and the reason is not empty; a line with an unknown slot or no reason is named in the check. A task without the line runs on `executor`.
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

## A result that is not a pass

A run is not a pass until its own record says it passed on the inputs it
covered, so no operator reads one as a pass for want of a result or of a
notice. What to do by the state the command shows:

- **Waiting or running:** wait for the finish notice or read it again with
  `govkit next <plan> --timed`. A second check is not started while one
  runs, no delivery reviewer is chosen or handed (`check-not-ready`) until
  the check completes for the current code and inputs, and `govkit next
  <plan> --timed` collects the completed result and starts the fresh
  reviewer when one is due.
- **Incomplete:** the result names what is missing. Nothing is recorded as
  a pass from it, and the review's verdict waits for current, complete
  evidence.
- **Lost:** a check whose process is gone and whose stop is not proved is
  uncertain. Read it again; it is replaced only once its stop is proved,
  never because a session or an operator guesses that it stopped.
- **A notice that never came, or a session that ended:** the run's own
  record holds the result, and the first `govkit next <plan> --timed` takes
  it up in any session of the change. A lost notice costs nothing, and it
  never makes a result a pass.
- **Invalidated:** a result stops covering a delivery when the code, the
  settings trusted at the default branch, the base, the proofs or the
  requirement edits it was read against change. It stays as history, and
  the check is taken again before a pass.
- **A stopped route:** a route that stopped with findings, or refused for
  want of a check, needs judgment by planning when the cause or the
  decision is unsettled, and current evidence when what is held no longer
  covers what will merge. Neither stands for the other; an owner's word on
  another matter answers neither.

## Smoke proof verification

For project owners and planners. Changes that touch CLI or workflow paths
require a real, non-mocked end-to-end smoke proof at Gate 6 before delivery
passes.

- **Configuring applicable paths (`govkit.yaml`).** Project owners may set
  `review.smoke_paths` in `govkit.yaml` to a non-empty list of repository-relative
  files or folders (no leading `/`, `..`, backslashes, or wildcards). When
  omitted, the default paths are `bin/`, `cli/`, `govkit/bin/`,
  `govkit/cards/`, and `govkit/rules/`. The kit reads `review.smoke_paths`
  from the trusted default branch; a change branch that weakens or narrows
  the list is refused at Gate 6.
- **Declaring `## Smoke` in `# Plan`.** Planners add a `## Smoke` section
  under `# Plan` naming the real, non-mocked command bound to a task's
  `Proof:` line and its expected observable output (for example,
  `` `node --test tests/govkit/cli-smoke.test.mjs` (Task 8): invokes ... ``).
  Use `not applicable: <reason>` only when no path under `review.smoke_paths`
  is touched.
- **Gate 6 enforcement.** When a change touches any path under
  `review.smoke_paths`, Gate 6 (`deliver-check`, `advance`, and
  `delivery-review`) refuses delivery if `## Smoke` is missing, marked
  `not applicable`, stale, failed, or unbound to a passing task proof, and
  requires a delivery review of the real changed path even when Gate 6 would
  otherwise skip review.

## Completion

The route `completion … accepted` applies the requirement changes of the
plan's items in the merge it builds, writes the completion entry's
`## Integrated` section there, merges, publishes and cleans up; it writes
nothing on the records branch. It refuses `item-not-wanted`, `item-stale`
and `change-failed` (among them a branch that edits `capabilities/*.md`)
before anything is written. `--check` shows what the route would do and records what it checked. A call
cut short after the merge is finished by taking the route again, from any
checkout. For simple work the route takes no owner words: it merges on the
yes to what is wanted, which the plan's ledger records, and prints the
report, and the acceptance ask of other work names the ratings and any
raise. Work done in place does not take this route: `planning`'s route
`done in place` merges it. `completion.md` has the details.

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
