# Design: account for every mechanical step and code-held behaviour (A1d)

Short names: W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder, and M is `W/conversion/mechanics/`,
the folder this change creates. The protected meaning is
[`confirmed-meaning.md`](confirmed-meaning.md). This design realizes it and
adds nothing to it.

## Context

The conversion drafted thirteen actions and two designs (A6a's routing and
A6b's sessions) from the kit's standards, skills and specifications. Roadmap
item A1d checks that work against what the kit's code and tests actually do,
before A4b adopts the drafts into `K/framework.md`.

The method and the session pattern follow the archived A6b change
(`openspec/changes/archive/2026-11-17-design-planner-session-and-launches/`):
a script collects what must be covered, fresh sessions ("sittings") work
from files, a fresh session audits, and the owner reads one sheet.

One thing differs, by the owner's direction of 2026-11-17 (quoted in the
proposal). The sittings run on Opus and only catalogue and analyse. The
planner runs on Fable and makes every judgment. D5 and D6 say how the
sittings' work reaches the planner without leaning it.

Words used throughout:

- **The design text** is `K/framework.md` and the five drafts in
  `W/drafts/`: `review.md`, `execute.md`, `complete.md`, `routing.md` and
  `sessions.md`.
- **Today's kit** is the code this repository runs now.
- A **unit** is one thing the inventory must account for: a step, a draft
  item, a code file, an export, a hook, a failure code, a test file. The
  script lists the units.
- A **row** is one line of an inventory table, written by a sitting. A row
  names the units it covers.
- A **home** is where a row ends up in the v2 design: a command, a fact, a
  rule, a helper to build, a guard for the runtime, or a drop.
- A **candidate** is a home a sitting found possible for a row, with its
  evidence. A candidate is not a decision.
- An **H item** is a helper that does not exist yet, as listed in
  `K/docs/rule-mechanics.md` (H1 to H16).
- A **held item** is text kept for A4b to adopt, with its exact target.

## Goals and non-goals

**Goals:** the four parts of the confirmed outcome, each with a decided
home for every row; the held items for A4b; the helper list; one owner
sheet; and the replay of a real completion.

**Non-goals:** building any helper, guard or adapter; any edit to the kit
(`.openspec-kit/`, `.agents/`, `.pi/`, `tests/`, `scripts/`), `AGENTS.md`,
K, the five drafts and their mapping files, the ledgers, the files of
earlier conversion items, the roadmap or the improvement packets; a
per-test test mapping; and any change to the checker tools.

## Decisions

### D1. Sittings, models and sessions

The owner approved this sequence and these models with the protected
meaning (decision 3). Every Claude model uses the `claude-bridge` provider,
never `anthropic/` unless the owner names it.

| Sitting | Who | Model, thinking | Task file |
|---|---|---|---|
| 0. Collection | Execute orchestrator, script | none | `C/bin/mechanics-inventory.mjs` |
| S1. Design side: steps and the facts they need | work session | `claude-bridge/claude-opus-5-5`, high | `C/sittings/s1-design-side.md` |
| S2. Code side: behaviours, exports, observers, parts | work session | `claude-bridge/claude-opus-5-5`, high | `C/sittings/s2-code-side.md` |
| S3. Tests | work session | `claude-bridge/claude-opus-5-5`, high | `C/sittings/s3-tests.md` |
| S4. Join: candidates, the brief, the owner sheet's facts | work session | `claude-bridge/claude-opus-5-5`, high | `C/sittings/s4-join.md` |
| S5. Audit and replay | fresh work session | `claude-bridge/claude-opus-5-5`, high | `C/sittings/s5-audit.md` |
| The planner's judgments and the owner's read | the planner, with the owner | `claude-bridge/claude-fable-5-2`, medium | D6 |
| F1. Apply the judgments, the answers and the audit's list | work session | `claude-bridge/claude-opus-5-5`, high | `C/sittings/f1-apply.md` |
| F2. Spare fix sitting (only as D8 allows) | work session | `claude-bridge/claude-opus-5-5`, high | `C/sittings/f2-fix.md` |

**The launch budget is seven.** Every work-session launch counts, a
relaunch included. Six are planned (S1 to S5 and F1). The seventh is
either one relaunch of an interrupted sitting (D2) or F2. An eighth launch
needs the owner's yes, asked through the planner (D8).

Lifecycle sessions use `C/model-roles.yaml`, which the helper reads for
this change. The kit's defaults, the project file and the host file are not
changed.

| Session | Role | Model, thinking |
|---|---|---|
| Planner: Change Initiate, Plan Review Stage 2, Change Update, Change Review Stage 2 | `planner` | Fable 5.2, medium |
| Plan Review Stage 1, isolated | `plan-reviewer` | Opus 5.5, high |
| Change Review Stage 1, isolated | `change-reviewer` | Opus 5.5, high |
| Execute orchestrator | `worker` | Opus 5.5, medium |
| Change Complete | `worker` | Opus 5.5, medium (not named by the owner; proposal, "Facts refined at planning") |

The kit's defaults map `stage-1-change-review` to the planner role. The
overlay gives it its own role, so that it runs on Opus 5.5 at high as the
owner approved. `session-handoff.mjs profile` resolved all five rows to
these pairs at planning.

A model that is unavailable stops the run and is never substituted (D8).

### D2. Dispatch: launch, wait, check, close

The procedure is the one the owner confirmed on 2026-11-10, which A6a and
A6b used (archived A6b design D2). It is restated here in full, so that the
orchestrator needs no other source.

**Approval.** The owner's confirmation of the protected meaning names the
sittings and their model, and approves execution once Plan Review returns
the plan stable. The planner wrote the seven task files in `C/sittings/`
from that confirmation. They are part of the plan that Plan Review reviews,
and each launch declares them as agent-written (`--task-source agent`). No
separate question is asked before a launch: the launch setting is
`ask-on-escalation`, and the confirmed plan names every launch.
`C/evidence.md` records that no per-launch question was asked, and why. The
orchestrator never edits a task file. A needed change goes through Change
Update and Plan Review.

For each sitting the orchestrator does this, in order:

1. **Before.** Commit its own records so far (`C/tasks.md`, `C/evidence.md`
   and `C/evidence/` only). Confirm the worktree is clean on
   `change/account-for-mechanics-and-code`, and take its tip as `B`. Confirm
   that fewer than seven launches have been made.
2. **Launch** with the helper's work-launch form, with a Bash time limit of
   at least 660 s:

   ```sh
   node .openspec-kit/bin/session-handoff.mjs start --work \
     --task-file openspec/changes/account-for-mechanics-and-code/sittings/<file> \
     --model claude-bridge/claude-opus-5-5 --thinking high --task-source agent \
     --approval "Please go ahead and approve (owner, 2026-11-17, to the protected planning meaning of account-for-mechanics-and-code, which names this sitting and its model and approves execution after stable Plan Review); task file as reviewed at <reviewed commit>"
   ```

   `--workspace` and `--work-id` are omitted, so the session starts in this
   worktree and the orchestrator observes it with `paseo wait`. Recovery
   follows the helper's rule
   (`.openspec-kit/standards/harness-workspaces.md`, "Owner-approved session
   launch"):
   - a refusal with `attempts: []` launched nothing. Correct the call from
     its `correctedCommand` and run it again, up to 3 calls in total. A
     correction never changes the model, thinking, task file or approval
     meaning. A call that launched nothing does not count against the
     budget of seven;
   - after `ambiguous`, `launch-outcome-unknown` or unreadable output, wait
     at least 60 s and run `paseo ls --all --json` once, looking for the
     reported marker. If a session carries it, use that session and do not
     rerun. Only when none exists, rerun, which counts as the next call;
   - after `host-memory-insufficient`, archive a sitting of this run that
     has passed step 5 and is still open, if there is one, and run the
     launch again within the same 3 calls;
   - any other result than `launched`, or 3 calls without one, is a stop
     (D8).

   Never use `paseo send`, and never start a sitting with `paseo run`.
3. **Note** the command, the helper's JSON result (status, session id,
   requested pair) and the observed model from one `paseo inspect <id>
   --json`, under the system temporary directory. A requested or observed
   pair that differs from D1 is a stop (D8). The launch record goes into
   `C/evidence.md` only after step 5, so the worktree stays untouched while
   the sitting runs.
4. **Wait** with one blocking call: `paseo wait <id> --timeout 3300
   --json`, in one Bash call with a time limit of 3400 s. A timeout is not
   a result: run the same wait again. Run nothing between waits: no
   `sleep`, loop, `paseo logs` or `git log`. Never edit the worktree while
   a sitting runs. A sitting that is not idle 8 hours after its first
   launch is a stop (D8).
5. **Check** from commits and files, never from the transcript. The
   sitting is done only when all of these hold:
   - its final commit, with the message its task names, is on the branch
     after `B`;
   - its handoff note is in `M/progress.md`;
   - the worktree is clean;
   - `git diff --name-only B HEAD` lists only the paths its task permits;
   - the checks its task in `C/tasks.md` names give their expected result.
6. **Close.** Confirm with `paseo ls` that the sitting is idle, run `paseo
   archive <id> --json` once, and confirm that it is archived. Only a
   sitting this run launched is archived, by the full id the helper
   returned, and only after step 5 passed. Never use `--force`, `paseo
   stop` or `paseo delete`. Record the launch, the check and the archive in
   `C/evidence.md`. A failed archive is recorded and listed for the owner,
   and the run continues.

**An interrupted sitting** is one that goes idle, or reports an error,
without its final commit. It has failed step 5. The orchestrator may launch
it once more with the same task file and pair, when it can name the cause
(for example the harness stopped the session, or the host ran out of
memory), has checked that the cause is gone, and the budget of seven
allows it. Each task file tells its session to resume from the commits
already made. A second interruption in the run, or a cause the orchestrator
cannot name, is a stop (D8). The 8 hours of step 4 cover the first launch
and the relaunch together.

**Whitespace.** A sitting may leave a blank line at the end of a file or
trailing whitespace. Before the delivery checks, the orchestrator runs the
checkpoint whitespace check, removes only those two kinds of defect in
files under M, in `W/drafts/mechanics.mapping.md` and in `W/STATUS.md`,
proves the edit is whitespace-only (`git diff --ignore-all-space
--ignore-blank-lines` between the two commits is empty), and commits it as
`account-for-mechanics-and-code: whitespace normalization`. Any other
finding is a stop (D8).

### D3. The script, the units, the files and the homes

`C/bin/mechanics-inventory.mjs` (Node, no dependencies) is run from the
worktree root. It reads only, except for the collection.

**Modes.**

- **No option: collect.** It writes `M/README.md`, `M/units.md` and
  `M/units-tests.md`, and refuses to run when any of them exists. Only the
  orchestrator runs it, once.
- **`--dry-run`** prints the counts and writes nothing.
- **`--units`** prints every unit id.
- **`--check <stage>`** recomputes the units from the sources, reads the
  sittings' files and reports by section. It exits 1 when any section has
  a failure. The stages are `facts` (after S1 to S3), `join` (after S4) and
  `final` (after F1). Each later stage repeats the earlier sections.

**Scope.** The design side is `K/framework.md`, the five drafts and
`K/docs/rule-mechanics.md`. The code side is the Pi extension
(`.openspec-kit/pi/package/extensions/`), `.openspec-kit/lib/`,
`.openspec-kit/bin/`, the code file
`.openspec-kit/config/agent-actions/governance/command.mjs`, the launcher
`osgk` with `osgk.cmd`, and the shim `.pi/extensions/osgk.ts`. The test
side is every file git tracks under `tests/`.

**Units and counts** at planning, from `--dry-run` at the base:

| Unit | Id form | Count |
|---|---|---|
| Steps of the thirteen actions, joined by action and label across `K/framework.md` and the drafts | `step:<action>/<label>` | 63 (54 in `framework.md`; 35 have their current text in a draft) |
| Catalogue items and preamble topics of the five drafts | `item:<draft>/<catalogue>/<id>` | 48 |
| Facts the design defines | `fact:<id>` | 9 (8 in `framework.md`, and `follow-ups.open` in `routing.md`) |
| Commands the design defines | `command:<id>` | 26 (20 in `framework.md`, 6 more in the drafts) |
| H items | `h:<id>` | 17 (H1 to H16, and H-A1d-1) |
| Code files | `file:<path>` | 62, with 8,724 lines; 17 name Paseo |
| Exports | `export:<path>#<name>` | 324 |
| Pi hooks | `hook:<event>@<line>` | 7 |
| Pi registrations | `register:<kind>@<line>` | 1 |
| Failure-code strings | `code:<string>` | 22 (15 codes, and 7 with a cause) |
| `osgk` subcommands: the six dispatched by name, `actions` and `presentation`, the action `governance.confirm-frame`, and the updater that runs when no name matches (`default-updater`) | `subcommand:<name>` | 10 |
| Facts in today's fact catalogue | `fact-today:<id>` | 16 |
| Test files | `test:<path>` | 63, with 590 test titles |
| Support files | `support:<path>` | 9 |

`units-tests.md` also lists the 19 other files under `tests/` and the 3
test files outside it, which are not units.

A count that differs when the orchestrator runs the script is recorded with
the difference. Only an unreadable input is a stop.

**The lists are a floor.** The script can list a step, an export or a
failure-code string. It cannot list a guard inside a function, a refusal
code without the `osgk-` prefix, a command dispatched another way, or a
mechanical read buried in a sentence. The sittings read every file in full
and add rows for what they find. The audit samples files for what was
missed (D7).

**The files of M,** who writes each, and its row ids:

| File | Written by | Rows | Holds |
|---|---|---|---|
| `README.md`, `units.md`, `units-tests.md` | the script | — | The base, the counts, the file table, the homes and the units. `README.md` is the entry point for A4b's adopter and the runtime's builder, and names the change folder's place before and after the archive. Never edited |
| `progress.md` | every sitting | — | One handoff note per sitting: what it read, what it wrote, what it could not establish |
| `steps.md` | S1 | `M<n>` | Each fixed-procedure read or write in a step or a draft item |
| `facts-needed.md` | S1 | `FN<n>` | Each fact a step needs |
| `code-behaviours.md` | S2 | `K<n>` | Each guard, hook, failure code and rule that the code holds |
| `code-exports.md` | S2 | `X<n>` | Each code file and each export |
| `code-observers.md` | S2 | `O<n>` | Each function or command that reads project, Git, OpenSpec or session state |
| `code-parts.md` | S2 | `P<n>` | Each part of the Pi extension, and each part of the kit that depends on Paseo |
| `tests.md` | S3 | `T<n>` | Each behaviour a test file tests |
| `candidates.md` | S4 | by row id | The candidate homes of each row |
| `brief.md` | S4 | `Q<n>` | Each question the planner must decide, with the facts |
| `opinions.md` | S4 | by `Q<n>` | The sitting's own opinions, apart from the facts |
| `helpers.md` | S4, then F1 | — | Every command and H item, and whether today's kit has it |
| `for-owner.md` | S4, then F1 | — | The owner sheet (D6) |
| `audit.md`, `replay.md` | S5 | `A<n>`, `RP<n>` | The audit's list and the replay (D7) |
| `decisions.md` | the orchestrator, by copying | `J<n>`, `OA<n>`, `AU<n>` | The planner's judgments, the owner's answers and the dispositions of the audit's items, word for word (D6) |
| `homes.md` | F1 | by row id | The decided home of each row |

Row ids are never reused or renumbered. A row that is split gets a letter
(`K12a`). The facts files are the sittings' reading of the sources. After
S5, they change only to fix an item the audit listed and the planner
accepted.

**Which unit goes where.** The script's `--check` looks for each unit id,
in backticks, in the file below:

- every `step:` and `item:` unit in `steps.md`. A unit with no
  fixed-procedure read or write gets one row that says so, with the reason;
- every `fact:` unit in `facts-needed.md`, and every fact a step names in
  its `Ref` field;
- every `file:` and `export:` unit in `code-exports.md`;
- every `hook:`, `register:`, `code:` and `subcommand:` unit in
  `code-behaviours.md`;
- every `fact-today:` unit in `code-observers.md`;
- every `test:` and `support:` unit in `tests.md`;
- every `command:`, `h:` and `subcommand:` unit in `helpers.md` (from the
  `join` stage on).

**Rows that need a home.** Every `M`, `FN`, `K`, `P` and `T` row needs one.
An `X` row needs one only when it names no `K` row and no `O` row. An
export whose behaviour is carried by `K` rows gets its home through them.
An export that only reads state names its `O` rows, and gets its place
through the `FN` rows those observers supply. An `O` row needs no home:
observers are matched to facts in `FN` rows.

**The homes,** by kind of row. `homes.md` uses exactly these words:

| Rows | Home | Meaning | Locator |
|---|---|---|---|
| `M` | `kit-command` | A command of today's kit does it | The code unit, and the design's command id when it defines one |
| `M` | `design-command` | A command the design defines does it, and today's kit does not have it | The command id; `helpers.md` lists it as to build |
| `M` | `fact` | It is the reading of a fact | The fact id and its `FN` row |
| `M` | `h-existing` | An H item of `rule-mechanics.md`, or H-A1d-1 | The H id |
| `M` | `h-new` | A new H item | The new H id in `helpers.md` |
| `M` | `framework` | The framework's own record mechanics do it: a template, write rules, the record header, a route's writes | The item of the design text |
| `M` | `not-mechanical` | The unit has no fixed-procedure read or write | The reason |
| `FN` | `observer-exists` | Code of today's kit observes it | The `O` row, and the fact id or the held definition |
| `FN` | `observer-h` | Its observer is an H item or an unbuilt command | The H or command id, and the fact id or the held definition |
| `FN` | `not-a-fact` | It is not a fact, for example the content of a record the step already reads | The reason |
| `K` | `rule` | A rule of the design carries it | The rule and passage, or the held item that adds it |
| `K` | `helper` | A command or H item carries it | The command or H id, or the held item |
| `K` | `runtime-guard` | The runtime must enforce it | The passage of the design that states it, or the held item |
| `K` | `drop` | Not carried into v2 | What is lost |
| `P`, extension | `dropped`, `osgk-command`, `pi-adapter`, `gap-a6b` | The roadmap's four classes | For `pi-adapter`, one of the nine operations of the session interface; for `gap-a6b`, why none fits |
| `P`, Paseo | `retired`, `paseo-adapter`, `gap-a6b` | The roadmap's classes | For `paseo-adapter`, the operation or the line of the Paseo tables in `W/drafts/sessions.md` |
| `T` | `covered` | A draft rule or helper covers the behaviour | The rule, command or H id |
| `T` | `gap` | Nothing in the design covers it | The gap kind: `design`, for behaviour v2 keeps; or `outside-conversion`, for a test of this repository's own tooling that the design does not describe |
| `T` | `retired-with-code` | The code it tests is dropped | The `K` or `P` row, which must itself be a drop. An export is never dropped by its `X` row: its drop is carried by its `K` rows or its part |
| `X` | `no-behaviour` | The export holds no guard, rule or state read | The reason |

The roadmap names four homes for a step. `design-command` and `framework`
are added from `rule-mechanics.md`, which already sorts steps into "kit
helper", "future helper" and "framework". `not-mechanical`, `not-a-fact`
and `no-behaviour` record a unit that turned out to need no home, so that
nothing is left blank.

**A drop** is `drop`, `dropped` or `retired`. It stands only on an owner
answer (`OA<n>`), or on a planner judgment that cites a direction the
owner has already given, written as `J<n>; settled: <locator>`. The
roadmap settles one in advance: the failure codes of the context binding
are retired with the binding when A6a's design retires it. S4 checks
whether the drafts do retire it and cites the place. The script checks the
form. Whether the locator is an owner direction is for Change Review to
judge.

**The `--check` sections:**

- `steps`, `facts`, `code`, `tests`: every unit is named where it belongs,
  no row id appears twice, and every `P` row says `extension` or `paseo`;
- `join`: every row that needs a home has one line in `candidates.md`,
  marked `single` or `open`; every open row names a question of
  `brief.md`; every question has an entry in `opinions.md`; none of
  `brief.md`, `candidates.md`, `helpers.md` and `for-owner.md` uses one of
  a few phrases of opinion ("I recommend", "preferred option" and the
  like); and `helpers.md` names every command, H item and subcommand. At
  the `final` stage the owner's sheet is left out of the phrase check,
  because it then holds the planner's recommendations. The phrase check
  is a tripwire. Whether the brief leans is judged by the
  audit's part 8 and by Change Review;
- `held`: the items of `W/drafts/mechanics.mapping.md` are in the form
  `- **H-M<n> · title** (candidate|held|withdrawn)`, and at the `final`
  stage none is a candidate;
- `homes` (final): every row that needs a home has exactly one, from its
  vocabulary, with a locator and a decision that `decisions.md` holds; a
  drop has an owner answer, or a judgment with `settled:` and a locator; a
  held item it cites is `held`; and a test retired with its code names a
  `K` or `P` row that is a drop;
- `replay` (final): every `RP` row names inventory rows, each of which has
  a home, and no gap is open;
- `scope`: every path changed since the branch left `main`, committed or
  not, is inside the approved paths, and every unit the sources hold now is
  in `units.md`.

**Forms the script reads.** Everything else in the files is free.

- Every table is a Markdown pipe table whose first column is the row id. A
  `|` inside a cell is written `\|`.
- A unit id is written in backticks, exactly as `units.md` gives it.
- `code-parts.md`: the second column is `extension` or `paseo`.
- `code-exports.md`: a row names its `K` and `O` rows by id anywhere
  after the first column. A row that names none needs a home.
- `candidates.md`: the columns are Row, Candidates, Mark, Question and Not
  established, in that order.
- `brief.md` and `opinions.md`: each question is a heading that starts
  with its id, for example `### Q7 · …`.
- `decisions.md`: each judgment, owner answer and audit disposition is a
  heading that starts with its id, for example `### J7 · Q7`, `### OA2` or
  `### AU3`.
- `homes.md`: the columns are Row, Home, Locator and Decided by, in that
  order. Decided by holds decision ids. For a drop that rests on an
  earlier owner direction, it holds the judgment and
  `settled: <locator>`.
- `replay.md`: the first column is `RP<n>`. A step that nothing carries
  says `GAP`. When a later row or held item carries it, the cell says
  `GAP resolved: <row ids>`.
- `W/drafts/mechanics.mapping.md`: each item starts
  `- **H-M<n> · <title>** (<state>)`.

The script was run at planning in a scratch clone: on no files, on filled
files at each stage, and on files with planted defects (a drop without an
owner answer, a home outside its vocabulary, a missing decision, an open
gap, a phrase of opinion in the brief and in the owner's sheet, and a
change outside the approved paths). It reported each as described. The
opinion check finds only the listed phrases.

### D4. What S1, S2 and S3 catalogue

The three reading sittings write facts. They choose no home and propose
none. Each row quotes or cites its source by `path:line`, so that the audit
can open it. Each sitting ends with a handoff note in `M/progress.md` that
lists what it read in full, what it read in part, and what it could not
establish.

**No drift step is needed.** Every source is read at the base. The ledgers
read the kit at older commits, so they are used only as an index, and a
row's facts are never taken from a ledger.

**S1, the design side.** It reads `K/framework.md`, the schema
(`K/schema/action-schema.md`), `K/docs/rule-mechanics.md`, the five drafts
and their mapping files.

- `steps.md`, one row for each fixed-procedure read or write: the unit;
  the source locator; whether it reads or writes, and what; the text,
  shortened in the source's own words; what the text itself names for it
  (the helpers and facts of the step's `Ref`, and any command the sentence
  names); and whether the text spells the procedure out in prose where a
  helper could be named. A step with several mechanical reads or writes
  gets several rows. For the 28 steps whose text is only in
  `K/framework.md`, the adopted text is read. For the others, the draft's
  text is read, and a difference from the adopted card is noted.
- `facts-needed.md`, one row for each fact a step needs: what it is; where
  it comes from (the record, the Git state, the OpenSpec state, the
  session, the configuration); which steps read it and when; the fact id
  when the design defines one, with its "Observed by" as written; and
  whether, as the text stands, the agent would have to remember or
  reconstruct it. The nine defined facts are rows. So is every fact a step
  relies on that the design does not define.

**S2, the code side.** It reads every one of the 62 code files in full, and
as inputs `.openspec-kit/config/agent-actions/` (`facts.yaml`, the four
procedure texts and the schemas), `session-admission.yaml`,
`model-roles.yaml` and the extension's `README.md`.

- `code-exports.md`, one row for each code file and each export: what it
  does in one line; the `K` and `O` rows that carry its behaviour; or, when
  it has none, why (for example a path constant or a YAML reader).
- `code-behaviours.md`, one row for each guard (a refusal, a stop or a
  limit), each hook, each failure code with its recovery class and the
  text shown to the agent, and each rule the code enforces: the code
  locator; what triggers it and what it does; what the agent or the owner
  sees; the tests that name it, when the sitting knows them; and whether
  the sitting found the same rule stated in the kit's text
  (`.openspec-kit/standards/`, `.agents/skills/osgk-*/`,
  `openspec/specs/`), with the locator, or "not found" with where it
  looked. It also says, as a fact from the code, which failure codes belong
  to the context binding.
- `code-observers.md`, one row for each function or command that reads
  project, Git, OpenSpec or session state: what it reads; how (the Git or
  OpenSpec command, the file, the environment variable); how fresh the
  reading is; and how an agent reaches it today (a command, a fact of
  `facts.yaml`, or not at all). The 16 catalogued facts are rows.
- `code-parts.md`, two tables. The first has one row for each part of the
  Pi extension, where a part is a group of code that does one job (for
  example the governance reminder on each owner message, the context
  binding, the Bash overlap refusal, the timeout rule): the code it spans;
  the Pi interfaces it uses; what depends on it; and the `K` rows inside
  it. The second has one row for each part of today's kit that depends on
  Paseo: the code, the Paseo command or variable it uses, what it is for,
  and the `K` rows inside it. The second column of each row is `extension`
  or `paseo`.

**S3, the tests.** It reads `units-tests.md` first, then each of the 63
test files. It reads the titles and the imports of every file, and the
bodies wherever a title does not say what is tested.

- `tests.md`, one row for each behaviour a file tests: the file; the
  behaviour; the code under test, as a code unit, or the script or document
  it tests when that is outside the code scope; the titles that cover it;
  and the tier. A file that tests several behaviours gets several rows. A
  second table gives each support file and the test files that use it.

### D5. S4: the join, the brief and the opinions

S4 reads everything S1 to S3 wrote and the design text. It joins the three
sides and prepares the planner's decisions. **It decides nothing.**

**Candidates.** For every row that needs a home, `candidates.md` gives one
line: each candidate home from the row's vocabulary, with its locator and
the evidence for it; the mark `single` or `open`; the question id when
open; and what S4 could not establish.

- A row is `single` only when the sources leave one candidate and S4 can
  cite why the others do not apply. For example, a step whose `Ref` names a
  helper that today's kit has, or a failure code that the roadmap already
  settles.
- Every other row is `open`, including a row for which S4 found no
  candidate (`none found`). Every candidate drop is `open`, and so is every
  candidate `gap-a6b`.
- Evidence that a home already exists in the design is a passage of the
  design text itself, never a ledger row.
- S4 also reads `K/runtime.md`, which says what the framework's commands
  do when an action is invoked and rendered. It is not design text that
  A4b adopts. A passage of it is cited as evidence that the runtime
  already plans a behaviour, for example as the locator of a candidate
  `runtime-guard`, so that S4 neither reports `none found` nor drafts a
  held item for something the runtime design already states.

**The brief.** `brief.md` groups the open rows into questions `Q<n>`, so
that rows asking the same thing are decided once. The questions come in
this order: drops; gaps for the session design; conflicts between the
design text and the code; the classes of the extension parts; the classes
of the Paseo parts; steps; facts and observers; tests; and the state of H1
to H16. Each question has the same shape:

1. the question, and the rows it decides;
2. the facts, with locators;
3. each option, with the evidence for it, the evidence against it, and
   what follows from choosing it (what A4b would adopt, what the runtime
   would build, what would be lost);
4. what is not known, and what it would take to find out.

The options are given in the order of the row's vocabulary, never in order
of preference. No option is marked as recommended, likely or preferred.

**The opinions.** `opinions.md` has one entry for each question, under the
same `Q<n>`. It gives the sitting's own view and its reason in a few
lines, or "no opinion". It is the only place an opinion appears. The brief
does not point to it.

**The helper list.** `helpers.md` has one line for each command the design
defines, each H item and each subcommand of today's kit: what it reads or
writes; whether today's kit has it, with the code unit; the rows that would
use it; and, for H1 to H16, what the sources show about whether it is
still needed, has been renamed, or is covered by a command defined since.
Candidate new H items are numbered from H17. An id is never reused.

**Candidate held items.** In `W/drafts/mechanics.mapping.md`, S4 drafts an
item `H-M<n>` for each text that at least one candidate would need: a
rewrite of a step that spells mechanics out in prose; a new observe step; a
fact definition; a passage for a rule held only in code; a statement for a
runtime guard. Each gives its kind, its exact target (file, item, and step
or field), the text, the rows and the candidate it serves, and the state
`candidate`. The file starts with a short origin note. The texts are in
the shape of `K/schema/action-schema.md` and the style of the existing
mapping files.

**The owner sheet's facts.** S4 writes `M/for-owner.md` with five parts.
Parts 4 and 5 stay empty until D6.

1. **What was counted:** the units and rows, in a few lines.
2. **What is asked of you:** each candidate drop, each candidate gap for
   the session design, and each conflict. Each says in plain words what it
   is, what would be lost or changed, and what speaks for and against it.
   Items of the same kind are grouped. Each names its question in the
   brief.
3. **What is not known.**
4. **The planner's recommendations.**
5. **Your answers.**

The sheet is as short as the items allow, and about one page when they are
few.

### D6. The planner's judgments and the owner's read

This is the one stop of the execution. It comes after the audit, so that
the planner decides on audited facts.

**How it reaches the planner.** Change Execute never returns a decision to
the owner directly, and it may make no judgment about a home. So the stop
goes through the planner. It uses the kit's existing rules and adds none.
The section it writes in `C/plan-review.md` is called
"Execute escalation: planner judgments and owner's read (design D6)", and
is "the escalation section" below.

1. **Execute escalates.** After S5 passes its check, the next tasks need
   the planner's judgments and the owner's answers. The confirmed plan
   requires them before F1, and Change Execute may supply neither. That is
   a missing prerequisite under Change Execute's stopping rule, and no
   independent work remains, because F1 applies them. The orchestrator
   records the escalation in `C/evidence.md` under the same heading, with
   the unmet condition and the paths and commits of `M/brief.md`,
   `M/audit.md` and `M/for-owner.md`. It checkpoints and starts
   `session-handoff.mjs start --entry osgk-plan-review` with the note
   "Execute escalation: planner judgments and owner's read (design D6)".
   The helper returns the packet to this change's planner. That ends the
   Execute session.
2. **The planner judges, facts first.** The planner handles the packet as
   an Execute escalation under Plan Review Stage 2, and starts the
   escalation section with its Preflight. It reads `M/README.md`,
   `M/progress.md`, `M/brief.md`, `M/audit.md` and `M/replay.md`, and opens
   `M/candidates.md`, the facts files and the sources wherever a question
   needs it. It writes a subsection "Planner judgments" with:
   - `J<n>`, one for each question of the brief: the option chosen, or
     another home from the vocabulary, with the reason. A question that is
     a drop, a gap for the session design or a conflict gets the planner's
     recommendation for the owner in place of a decision. The exception
     is a drop that an earlier owner direction already settles: the
     judgment decides it, names that direction and gives its locator, and
     the owner is not asked again;
   - one more `J<n>` on the `single` rows as a group: accepted, with the
     exceptions the planner or the audit found, each given its home.
     Before it, the planner reads the audit's part 6 and checks a sample
     of its own against the sources: for each kind of row (`M`, `FN`, `K`,
     `P`, `T`, `X`), at least ten `single` rows, or all when there are
     fewer. The judgment records the rows it checked, what it found, and
     the error rate it relied on. When that rate is too high to accept a
     kind as a group, the planner says so and decides that kind's rows
     one by one, or returns the kind to the owner at the stop;
   - `AU<n>`, one for each item of the audit's list: accepted for F1 to
     fix, or not accepted, with the reason. An accepted item that adds a
     row gives the row's home.

   Each judgment and disposition is a heading that starts with its id
   (D3). Only then does it read `M/opinions.md`. Where an opinion changes a
   judgment, the judgment says so and why. The section records that the
   judgments were written before the opinions were read.
3. **The owner reads.** The planner presents parts 1 to 3 of the sheet
   with its recommendations. That is the one exact owner decision Plan
   Review returns. It records the owner's answers word for word as `OA<n>`
   in a subsection "Owner's answers" of the escalation section, and sorts
   each answer:
   - **no change:** the answer accepts the recommendation;
   - **change within the plan:** the answer chooses another home from the
     vocabulary;
   - **meaning change:** the answer changes an outcome part, a boundary or
     this plan.
4. **Plan Review records its result and restarts Execute.**
   - With no meaning change, the result is "prerequisite supplied; plan
     unchanged and stable at `<commit>`". Plan Review then launches a fresh
     Change Execute session under its own "Stop and return" rule, on the
     execution authority the plan already has.
   - A meaning change first goes through the protected-planning
     confirmation, Change Update and Plan Review. Execute is launched only
     after that Plan Review returns the plan stable.
5. **Execute resumes.** Its orchestrator copies the two subsections word
   for word into `M/decisions.md`, commits them, and launches F1.

The kit already keeps an Execute escalation section outside Plan Review's
round count. The escalation uses no correction cycle, because the plan is
not corrected. The stop is input to the inventory and not acceptance:
Human Acceptance 1 comes after Change Review.

### D7. S5: audit and replay

S5 is a fresh session that has not seen S1 to S4. It fixes nothing. It
writes `M/audit.md` in ten parts and `M/replay.md`.

1. **Units, mechanical.** The script's `--check join` output, copied in.
2. **What the lists cannot hold.** By a seed it names, it picks six code
   files, among them the extension's `index.ts` and one file of
   `.openspec-kit/lib/session-handoff/`, and reads each in full for a
   guard, refusal, limit or state read that no `K` or `O` row carries. It
   picks eight steps the same way, among them two of `change.complete`, and
   reads each for a mechanical read or write that no `M` row carries.
3. **Rows against sources.** A seeded sample of one row in ten from each
   of `steps.md`, `code-behaviours.md`, `code-observers.md` and `tests.md`,
   and every row of `code-parts.md`: does the row say what the source
   says?
4. **Facts.** For the eight steps of part 2 and every step of
   `change.complete`: does `facts-needed.md` hold every fact the step
   relies on? For a seeded sample of one `FN` row in five: is the observer
   that `candidates.md` names able to supply that fact, by its `O` row and
   its code?
5. **The replay** (below).
6. **Candidates.** A seeded sample of one `single` row in ten: is there a
   credible candidate that S4 did not list? The error rate is stated. For
   every `open` row with `none found`: did S4 look in the right places?
7. **Held items.** Each candidate item of `W/drafts/mechanics.mapping.md`:
   does its target exist, is the text in the schema's shape, and does it
   carry its rows without adding meaning?
8. **Balance.** Each question of the brief: does each option have evidence
   for and against; is any option worded, ordered or weighted so that it
   leans; is anything S5 knows from the sources missing; and does the
   brief hold an opinion? `opinions.md` is read only after this part is
   written.
9. **The owner sheet, read alone.** S5 reads only parts 1 to 3 of
   `M/for-owner.md` and says, for each item, whether it can be answered
   from the sheet. This is the early check of the owner's burden.
10. **List of items.** Each numbered `A<n>`, labelled material or minor,
    and by kind.

**The replay.** The real case is the Change Complete run of
`draft-execute-workflow` on 2026-11-09. Its record is the "Change
Complete" section of
`openspec/changes/archive/2026-11-09-draft-execute-workflow/evidence.md`.
Its Pi session file is
`~/.pi/agent/sessions/--home-ubuntu-.paseo-worktrees-2zzjpg1o-draft-execute-workflow--/2026-11-09T23-33-57-403Z_01a1c2a9-4c1a-71d0-b181-e8345624ad41.jsonl`
(1.4 MB, present at planning).

- S5 reads the session file with a throwaway script under the system
  temporary directory. It takes from it the order of the tool calls, the
  commands run, the failure codes returned as tool results, and counts.
  It copies no message text, no owner words and no file content into the
  repository. A step is described in S5's own words.
- `replay.md` has one row `RP<n>` for each step the run did, in order:
  what the run did; its kind (a step done by hand, a helper the run
  called, a failure code it hit, or a fact it used); the step of the
  drafted `change.complete` it belongs to; and the inventory rows that
  carry it, or `GAP`.
- It names the rows for the pre-integration check on the merged tree, the
  session-file mapping for the cost record, and the link and evidence
  steps, which the roadmap item lists. It names the rows for both failure
  codes the run hit, `osgk-native-bash-overlap-unsupported` and
  `osgk-native-timeout`, and says how it told a code the run hit from a
  code that only appears in text the run read.
- A `GAP` is an item of the audit's list. The replay is run on the
  candidates. The proof on decided homes is the script's `replay` section
  after F1.
- If the session file is missing or unreadable, S5 replays from
  `evidence.md` alone, says so, and lists it as a material item.

S5 writes `audit.md`, `replay.md` and one handoff note in `progress.md`,
and changes no other file.

### D8. F1, F2, stops and fixes

- **F1 applies and decides nothing.** From `M/decisions.md` it writes
  `M/homes.md`: one line for each row that needs a home, with the home,
  the locator and the decision (`J<n>`, `OA<n>` or `AU<n>`; and for a
  drop that rests on an earlier owner direction, the judgment with
  `settled:` and a locator). It fixes the audit's items that the planner accepted.
  It brings `W/drafts/mechanics.mapping.md` to its final state: each
  candidate becomes `held` or `withdrawn`, a held text is corrected where
  a judgment requires it, and an item is added where a decided home needs
  text that no candidate drafted. It completes `helpers.md`, fills parts 4
  and 5 of `for-owner.md`, and writes the A1d section of `W/STATUS.md`.
- **The plain-language pass.** S4 and F1 each end their writing with a
  pass over what they wrote for a reader: the held texts, the brief, the
  owner's sheet and, for F1, the A1d section of `W/STATUS.md`. The pass
  removes design, planning and review notes that leaked into a held text,
  and rewrites what is hard to follow, without changing meaning. Each
  sitting records a "Rewrite coverage" table in `M/progress.md`: each
  target, and whether it was simplified or kept as written, with the
  reason. F2 re-reads every passage it changes and adds its rows. S5
  re-reads part 10 of its audit and says so in its note. The orchestrator
  records the reconciliation in `C/evidence.md` (task 7.2).
- **What F1 cannot settle** from `decisions.md`, it lists in its handoff
  note under "Undecided", and leaves without a home. It never guesses.
- **F2, the spare.** F2 runs only when all of these hold: F1's text fails
  `--check final`, or F1 listed something undecided; the planner has
  added judgments for what was undecided, through an ordinary Execute
  escalation; and a launch is left in the budget of seven. It applies those judgments and
  fixes the failures of the check, within F1's paths. The audit does not
  run again. Change Review checks the final text.
- **A second failure comes back to the owner.** After F2, a `--check
  final` failure, an undecided row, or a front-end check that fails goes
  to the planner, which takes it to the owner. No further sitting runs
  without the owner's decision.
- **Too large to join.** If S4 is interrupted twice, or its handoff note
  says it could not join the three sides in one sitting, the run stops.
  The planner brings the owner the split the roadmap allows, through a
  roadmap update. What S1 to S3 wrote is kept.
- **Stops.** Each of these stops the affected work and is escalated to the
  planner through `session-handoff.mjs start --entry osgk-plan-review`,
  under Change Execute's own rule: an unreadable input to the script; a
  model or pair that is missing or differs from D1; a launch that does not
  succeed within D2's recovery; an eighth launch; a sitting that writes
  outside its paths; a sitting that fails its check, or a second
  interruption; a sitting not idle after 8 hours; a whitespace finding D2
  does not cover; an escalation section that lacks a judgment, an answer
  or a result, or that leaves a meaning change open, when execution
  resumes; and an owner answer that conflicts with the confirmed meaning.
- **Owner decisions** found by a sitting are written to the brief or the
  owner sheet. Sittings never ask.
- **Roles stay separate.** The orchestrator writes no inventory content: it
  copies `decisions.md` word for word and completes the sitting table of
  `W/STATUS.md` with facts. S1 to S4 choose no home. S5 fixes nothing. F1
  and F2 apply decisions and make none.

## Specification impact

`skip_specs: true`. The outcome is an inventory and held text in the
conversion workspace. No accepted requirement or scenario in
`openspec/specs/` describes those files or anything under K, and no kit
behaviour changes. Accepted owners checked: none is affected. The accepted
specifications are read only as sources, to say whether a code-held rule is
also stated in text, and they stay unchanged-compatible, because v1 is
untouched until cutover.

## Agent-behaviour surfaces

No instruction surface that an agent reads changes. The inventory and the
held text are not loaded by any agent, and the kit, `AGENTS.md` and the Pi
extension are not edited. The change-local task files instruct only this
change's own sittings. No behaviour change is expected, and no live check
is planned. The live proof of the adopted rule set is A4b's, and of the
helpers and adapters the runtime's.

## Effect envelope

All effects are on this VPS. No Windows host is used.

- **Local delivery** inside the approved paths: `M/**`,
  `W/drafts/mechanics.mapping.md`, `W/STATUS.md` (the A1d section) and
  `C/**`.
- **Paid model calls: the sittings.** At most seven work-session launches
  in this worktree, all on `claude-bridge/claude-opus-5-5` at high: S1 to
  S5 and F1, and one more that is a relaunch or F2.
  - *Purpose:* the reading, the join, the audit and replay, and the
    application of the decisions.
  - *Limits:* each sitting writes only the paths its task file names. It
    launches, messages or stops no other agent, starts no server, and
    never pushes or publishes. No token budget is set. The spend is
    bounded by the seven launches and by the time limit below.
  - *Recovery:* each sitting holds its task file and its pair fixed. The
    helper's launch recovery allows 3 calls. One interrupted sitting in
    the run may be launched once more for a named and checked cause (D2).
    The allowance is one relaunch for the whole run, not the default two
    per sitting, because the owner approved seven sessions. The time limit
    is 8 hours from a sitting's first launch, relaunch included.
  - *Stop conditions:* D8.
- **Local read-only runs:** the script's modes; `check-framework.mjs`;
  `check-server.mjs`, which starts the read-only front end on a free local
  port and stops it; and, in the sittings, `git` and `grep` reads, the
  help output of kit commands, and S5's throwaway script that reads one Pi
  session file outside the repository. No kit command that writes is run,
  and no test suite is run. The host service that runs the front end is
  not touched.
- **Private data.** S5 reads one Pi session file of this project. It
  copies none of its content into the repository (D7).
- **Publication:** nothing is pushed beyond what the balanced policy
  requires for lifecycle checkpoints.

The lifecycle sessions the kit routes are not envelope effects: Plan
Review and its isolated Stage 1, the Change Execute sessions (before and
after the escalation of D6, and after any other escalation), Change Review
and its isolated Stage 1, and Change Complete.

## Documentation Plan

| Document | Audience and need | Owner and location | Action | Proof |
|---|---|---|---|---|
| The inventory | A4b's adopter and the runtime's builder: where each mechanical step, code-held behaviour, test and fact goes | New `M/`: the facts files, `candidates.md` and `homes.md`. `M/README.md` is the entry point and says which file answers which question | Write (script, S1 to S4); decide (F1); correct (F1, F2) | Automated Evidence 1 to 3 |
| The held items | A4b: the exact text to adopt and its target | New `W/drafts/mechanics.mapping.md`, beside the other mapping files that A4b adopts from | Write as candidates (S4); finalize (F1) | Automated Evidence 4 |
| The helper list | A4b, which updates `K/docs/rule-mechanics.md` from it; the runtime's builder | New `M/helpers.md` | Write (S4); complete (F1) | Automated Evidence 4 |
| The decision records | Reviewers and later readers: what was decided, by whom, on what facts | New `M/brief.md`, `M/opinions.md`, `M/decisions.md`; the escalation section of `C/plan-review.md` (D6) is the source of `decisions.md` | Write (S4, the planner); copy (orchestrator) | Automated Evidence 6 |
| The audit and the replay | Reviewers; the roadmap's proof | New `M/audit.md`, `M/replay.md` | Write (S5) | Automated Evidence 5 |
| The owner's sheet | The owner: what is dropped, what goes back to the session design, what conflicts | New `M/for-owner.md` | Write the facts (S4); recommendations and answers (F1, from `decisions.md`); plain-language pass (S4, F1) | Audit part 9; task 7.2; Human Acceptance 1 |
| Workspace status | Anyone opening the workspace: where A1d stands and where its results are | `W/STATUS.md`, one new section after the A6b section | Add (F1), with its plain-language pass; sitting table completed by the orchestrator | Tasks 7.1 and 7.2 |
| Consumers of the inventory | `K/framework.md`, `K/docs/rule-mechanics.md` and the five drafts | Not edited here | NONE: each needed change is a held item, or the helper list, for A4b | Automated Evidence 4 and 7 |
| The roadmap item A1d | Readers of the roadmap | `roadmaps/action-framework-conversion/roadmap.md` | NONE here: reconciled at Change Complete, in the roadmap's own lane | — |

Each fact is stated once. The facts files hold what the sources say,
`candidates.md` what is possible, `decisions.md` what was decided and why,
and `homes.md` the result. The owner's sheet and the status section point
to them and do not restate them. The documentation requirements apply to
the held texts, the brief, the owner's sheet and the status section. The
plain-language pass of S4 and F1 (D8) is their rewrite, its coverage is
recorded, and S5's parts 7 to 9 check the held texts, the brief and the
sheet.

## Risks and trade-offs

- **The planner's load at the stop.** The brief may hold many questions,
  and the planner runs at medium. Rows that ask the same thing are grouped
  into one question, rows with one candidate are judged as a group, and
  the audit gives an error rate for that group. If the load still proves
  too large, the planner says so to the owner at the stop.
- **Candidates can lean without an opinion being written.** Which
  candidates S4 lists, and which rows it marks `single`, already shape the
  decision. The audit's parts 6 and 8 test both, and the planner writes
  its judgments before it reads the opinions.
- **The script's lists are a floor.** A guard inside a function is found
  only by reading. S2 reads every file, and the audit's part 2 samples six
  files in full.
- **One sitting reads all the code.** 8,724 lines with long lines is a
  large read for one session. S2 commits after each folder and can be
  relaunched once from its commits (D2).
- **Held texts are drafted before the homes are decided.** Some candidate
  items will be withdrawn. That costs drafting, and it lets the audit
  check the texts and the planner see what each option would adopt.
- **No second audit.** F1's text is checked mechanically and by Change
  Review, not audited again. A second failure comes back to the owner.
- **The session file may go.** The replay then rests on the evidence
  record alone, and the audit says so.
