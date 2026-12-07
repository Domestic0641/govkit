# Handing work to a worker

Status: approved by the owner on 2026-12-04; built (step 7f).

## Decided by the owner

1. Workers are started through Paseo, so that every session can be watched
   there. A plain command line is the fallback on a host without Paseo.
2. One Paseo workspace for each wanted item, on the change's worktree, and
   one for each capability, on the primary checkout. Every session for an
   item or a capability belongs in its workspace.
3. The owner's answer is not checked against the session record. The route
   needs the owner's words and records them; no failure has shown that more
   is needed.
4. Session labels as rules, the per-target lock and messages between
   sessions are not carried. A worker's session carries a readable name.

## What the old kit had

About 2,800 lines in ten files (`audit/session-guards.md`, an unverified
inventory: 97 refusals and guards, 27 fixed limits). A session was created,
held, labelled, verified, sent a packet, polled and closed; one planner
held a lock per target; sessions returned results to each other by packets.

## The launcher

One module knows how a session is started (`bin/lib/launch.mjs`). It has
two forms with the same four operations: make sure a workspace exists,
start a worker, read a worker's state, read its last words.

- **Paseo.** `paseo workspace create` on a folder with a title; `paseo run
  --background` in that workspace with a title, labels, the provider, model
  and reasoning level; `paseo inspect` for the state. Used when the `paseo`
  command is present.
- **Command line.** `pi -p`, detached, its output to a file. No workspace.

Another host is another form of this module, and nothing else changes.

## Workspaces

Targets are plans now, so a workspace is one per plan (decision 2 above
spoke of items and capabilities); the title is the plan's name. `govkit
start` makes none. `govkit open` makes the plan's one workspace on the new
worktree, found by its folder and title before any is made, and every
later `govkit hand` starts its session there. Before `open` a hand-over
starts its session in the planning session's own workspace and makes none.
A running session cannot be moved, so at `open` the planning session
stays where it is; the output says so.

Every session the kit starts is independent: it is detached from the
session that started it (a failed detach is printed), so the GUI lists it
in its workspace. Titles start with the role: `research · <plan>`, `plan
review · <plan>`, `execution · tasks 1,2 · <plan>`, `delivery review ·
<plan>`. A session under Paseo that starts `planning` or `open`s a plan, or
is the first to `start` an action of an open plan, is renamed `planning ·
<plan>` once; with no Paseo, or if the rename fails, one line says so.

When the plan ends, by `accepted` or by the route `withdrawn`, every
workspace titled with the plan's name on the primary checkout or on the
worktree is archived. No workspace step fails a call: the output says what
was not made or kept, and the work goes on.

## `govkit hand`

`govkit hand <name> --unit research | tasks | plan-review |
delivery-review [--questions <n,…> | --tasks <n,…>]`, where `<name>` is the
plan's.

It is called inside a started action, and the unit must suit the action:
research in `planning`, at either stage, tasks in `execute`, each review
in its own action. A fifth unit, `planning`, hands no work to a worker: it
hands the planning itself on to a new session, from inside any action or
none ("Handing planning on", below).

- **The packet** is the worker card, the result skeleton (the unit's
  template, filled with its header, printed once), the rules the unit needs, and the unit's inputs: the questions as drafted; or
  the tasks with the Executive summary, the scenario rows for the
  requirements they realize and any other Meaning part they name, and the
  plan's Tests and Documentation sections; or, for a review, the purpose of each capability
  the plan's items touch, each item's file, those capabilities'
  requirements at the default branch, the research the plan cites, the
  plan, and for a delivery review the evidence, the range of commits and
  its diff stat. The result section is last. A tasks packet also prints the
  `- [note]` lines of the plan's plan reviews, and, when handed after a
  delivery review with findings, that entry's number and its `open` and
  `note` lines and its `corrected` lines that touch the delivery. Nothing else from the calling
  context.
- **A re-review** is a review of a kind the plan's ledger already holds
  (a committed review with route `findings` or `passed`). Its packet says so
  first, and gives the finding lines, with their settlements, of the newest
  such review only (the entry numbers of the earlier ones are named, their
  findings having been settled before it), the diff since the commit that
  review read (for a delivery review, without `plans/<name>/`, with the
  evidence added since and the changed files), what the Meaning is, and the
  other inputs and the standards by path or name only. The research rule is
  named, not carried. The result section lets a part the corrections do not
  touch read `unchanged since entry <n>`. The Meaning is one of three things:
  unchanged since its approval; changed since the earlier review (the packet
  says so first, gives the Meaning's diff, and has it reviewed where it
  changed and where the tasks depend on it); or, after `plan written
  --unchanged`, "changed in wording only, as the planner says: <why>", with
  the diff against the last owner-approved Meaning, for the reviewer to judge
  that reason. When more than half of the Meaning's lines changed since the
  earlier review, the packet is a first review again, says so, and is the
  full packet.
- **The launch prompt** gives the packet's line count. A packet over 36,000
  characters is also written as part files `packet.1.md`, `packet.2.md`, …
  beside it, each at most 36,000 characters, cut at a heading or a blank
  line, and the prompt names them to read in order, each whole (the host's
  reading tool stops at 50 KB). The part files are removed when the hand is taken or has failed. The research rule is carried whole for
  research and for a first plan review; every other packet names it with
  `govkit rule research`.
- **The worker** runs in the plan's workspace (before `open`, the
  planning session's), titled by its role (see Workspaces), on the model
  and effort of the profile the ratings pick for its role, or on the model
  the owner named for that role (see "Models" below). The output names the
  model, the profile and what picked it. A model the host does not offer is
  refused.
- **Roles.** Research and tasks run on the worker role. An independent plan
  review runs on the plan-reviewer role. A fresh delivery review runs on the
  delivery-reviewer role. Planning handed on runs on the `planner` role. No
  hand-over runs on the `live-check` role; it can be chosen like the
  others, and the choice is shown, but it changes nothing the kit starts.
- **Tasks of different profiles** are not handed in one call. The hand is
  refused and names which task numbers go together; hand each group on its
  own.
- **The result** is the entry the unit's template asks for, written by the
  worker to a file the packet names. The worker commits nothing.
- `govkit hand wait <id>`, or `govkit hand … --wait` in the same call as the
  hand, waits and reports `running`, `returned` or `failed`
  (the session ended with no valid result). A returned worker's cost is
  printed when the launcher reports one; a cost of 0 is "not reported by the
  launcher". On `returned` it also prints the result's open and noted findings
  (or `findings: none`) and the first lines of what it did, so the result need
  not be read by hand. It puts the entry
  into the calling action's drafts, once: in the worktree once the change
  is open (also for research handed at the intent stage), otherwise in the
  primary checkout. Each bullet of the entry's "What could be improved" that is
  not "none" and names no existing follow-up id is filed as an `offered`
  follow-up of the plan, for the capability the text names or else `new`, and
  listed in the output (`filed follow-up: <id> · offered · for <target>: <summary>`).
  A bullet is `- <summary> · why: … · seen: … · for: <capability>`; a missing part is tolerated.
- One worker at a time for a target.
- A start that may have happened is never denied. When Paseo does not
  answer, the hand is kept in the state `unknown` and blocks another hand
  until it is settled; the session can be found in Paseo by its
  `govkit-hand` label. A finished worker's result that has not been taken
  also blocks another hand, so that paid work is not thrown away.

## Models

For agents handing work, and for the owner choosing models.

### The six profiles

A profile is a model and an effort (`thinking`). The kit names six, weakest
to strongest. The names and their order are fixed; a settings file may
change a profile's model or its effort, and may not add or remove one.

| Profile | The kit's default | Used for |
|---|---|---|
| `cheap-executor` | Haiku 5.5, medium | a task the plan marks as small mechanical work whose proof a command runs |
| `executor` | Sonnet 5.5, medium | tasks and research |
| `normal-planner` | Opus 5.5, low | planning work rated low for openness and reach, or middle for one of them and low for the other; a task the plan marks as needing judgment |
| `strong-planner` | Opus 5.5, medium | planning all other work, unless both ratings are high; reviewing a normal planner's plan; a fresh review of a delivery planned on the normal or the strong planner |
| `normal-architect` | Fable 5.2, low | taking in requests, where a project names it for that |
| `strong-architect` | Fable 5.2, medium | planning work rated high for openness and for reach, and a fresh review of its delivery; reviewing every plan that is not a normal planner's |

The ratings pick the profile for each role. The rule is in
`rules/ratings.md`, "Who runs on what", and its reasons are in
`docs/ratings-policy.md`. Work with no ratings (a plan from before them,
research before the first look) runs on the profile the kit's file names
as the role's `default`: the strong planner for the planner and the
delivery reviewer, the strong architect for the plan reviewer, the executor
for the worker.

The live check is a role outside the profiles. It has a model and an effort
of its own in the kit's file, no profile is picked for it, and no hand-over
runs on it.

### Setting a profile

A profile is set in the same three files as a role, in a `profiles` block,
in block form. Name only what you change: a profile that names only
`thinking` keeps its model from the next file out.

For the host, in `$XDG_CONFIG_HOME/govkit/model-roles.yaml` when that
variable is an absolute path, else `$HOME/.config/govkit/model-roles.yaml`:

```yaml
version: 1
profiles:
  strong-planner:
    model: claude-bridge/claude-opus-5-5
    thinking: high
```

For a project, in its `govkit.yaml`, read at the default branch. `intake`
names the profile that takes in new requests: a planner or an architect
profile, the strong planner when the line is absent.

```yaml
intake: normal-architect
profiles:
  executor:
    thinking: high
```

The project's `profiles` win over the host's, and the host's over the
kit's, for the model and for the effort separately. A name that is not one
of the six, an empty profile or an executor profile for `intake` is
refused, naming the file and the key.

### Naming a model for a role

The owner may also name a model, an effort or both for a role, at four
levels. A role named at any of them wins over the profile the ratings
pick.

| Level | Where it is written | Written by |
|---|---|---|
| kit | `config/model-roles.yaml`: the six profiles' defaults, each role's profile for work with no ratings, and the only list of which work a role covers | the kit; never edited in a project |
| host | `roles` in the host's file (above); no variable, no host choice; no file, no choice | the owner, by hand |
| project | `models` in the project's `govkit.yaml`, read at the default branch; an update leaves it alone | the owner, by hand |
| change | `models/<plan>.yaml` on the records branch | `govkit models set` |
| hand-over | `--model` and/or `--thinking` on one `govkit hand` | the caller; the next hand-over is back on the usual choice |

A setting is written in block form, one key to a line; an inline `{…}` value
is not the kit's YAML and is refused. In the project:

```yaml
models:
  worker:
    model: claude-bridge/claude-opus-5-5
    thinking: high
```

In the host file a role names only `default`, as `model` and/or `thinking`;
any other tier, a `role:` or `profile:` reference or an unknown role is
refused:

```yaml
version: 1
roles:
  worker:
    default:
      model: claude-bridge/claude-opus-5-5
```

### The order of what wins

For the model and for the effort separately, the first of these that names
one:

1. one hand-over's `--model` or `--thinking`;
2. the owner's choice for the change;
3. the role in the project's `models`;
4. the role in the host's `roles`;
5. the profile the ratings pick, or the task's `Profile:` line; that
   profile's model and effort come from the project's `profiles`, then the
   host's, then the kit's.

So a role that names only a model takes its effort from the picked profile.
A host or a project whose file names a role gets no pick for that role
until the line is removed. The reviews follow the profile the ratings call
for, whatever model the owner named for the planner.

### The commands

- `govkit models [<plan>]` lists each role with its model and effort, the
  level each came from, its profile and what picked it (the ratings, the
  plan's line on a task, or the owner's choice at a named level), and the
  work it covers. With a plan, that change's choices and ratings are used,
  and the last line says which model and effort the session at work is on,
  which profile that counts as, and whether it is weaker than, enough for
  or stronger than the profile the work calls for.
- `govkit models set <plan> <role> [--model <id>] [--thinking <effort>] --owner
  "<their words>"` writes the change's choice for a role in one commit on the
  records branch, with the owner's words in the commit message and beside the
  choice in the file; the role's entry is replaced whole. It works once
  planning has started for the plan. A choice of planner also keeps the
  profile the work called for when it was made. It refuses, committing
  nothing, without the words, without `--model` or `--thinking`, or for a role
  the kit lacks.
- `govkit hand <name> --unit <unit> --model <id> --thinking <effort>` (either or
  both) applies to that one hand-over, for the role of its unit. The hand
  record keeps the level, the profile and what picked it beside the model.
- **Refusals**, each before anything is written: a file or setting that cannot
  be read is refused, naming the place and the fault (`bad-model-choice`); a
  model the host does not offer is refused with the model's name, the profile
  that named it when one did, and the level that chose it (`no-such-model`).
  Nothing else runs in place of it. On the plain command line the host cannot
  say which models it offers, so there only Paseo gives the second refusal.

### The session that plans

The kit reads the model and effort of the session a command runs in: from
Paseo's record of the session, else from pi's environment (`PI_PROVIDER`,
`PI_MODEL`, `PI_REASONING_LEVEL`). It is read on every call, so a change of
model made inside a session shows on the next command.

- A session counts as at least a profile when it runs that profile's model
  at that profile's effort or a higher one. The efforts are ordered
  minimal, low, medium, high, xhigh, max. No model is ranked against
  another: only the order of the six profiles is used.
- A session whose model no profile names counts as weaker than all of them.
- A session whose model or effort cannot be read is told the profile called
  for, and is not stopped.

`govkit start planning` says where the session stands against the project's
intake profile, and stops nothing. After the first look, and after every
rating set with `govkit level`, the output names the profile the work calls
for and where the session stands. From then on, while the session is weaker
and no choice of planner the owner made for the change covers that profile,
the routes that put something to the owner in planning (`intent approved`,
`intent approved and planning`, `plan written`) are refused
(`planner-weaker`), naming the three choices: change the session's model,
hand the planning on, or carry on. The owner's answer is recorded with
`govkit models set <plan> planner … --owner "<their words>"`; it covers the
profile called for when it was given and every weaker one. While the
session is stronger, nothing is refused: the text the check prints for the
owner ends with a block that offers the cheaper planner, until a choice of
planner is recorded.

The kit does not change a session's model. The agent does it with the
host's own tool where it has one (Paseo's tool for agents), or the owner
does; `govkit models <plan>` then says which profile the session is on.

### Handing planning on

`govkit hand <name> --unit planning --brief <file>`, called in a started
`planning`, starts one session on the planner's profile (or on the model
the owner named for the planner; `--model` and `--thinking` apply to it as
to any hand-over). The session is titled `planning · <name>`, runs in the
plan's workspace (before `open`, the planning session's own) and gets the
brief as its first message. The cards say what a brief holds
(`cards/planning.md`, Notes).

Nothing is waited for and nothing returns: the hand is recorded as
`handed-on`, the new session owns the change to its end (`rules/always.md`,
6), and the first session writes nothing more for it. The first look and
the drafts stay where they are for the new session, which runs `govkit
next <name>` to see which action is next. The command refuses without a brief, or
with one that is empty or cannot be read (`no-brief`); `--brief` with
another unit is refused (`no-brief-here`).

## Independent review

Who reviews follows the work's ratings (`rules/ratings.md`, "Who reviews").

Simple work has no plan review: `plan written` goes to `execute`, and the
tasks of simple work are handed to a worker with `govkit hand --unit tasks`
like any others, so the worker's session is seen and its cost counted.

The first review of a plan with ratings is always a fresh reviewer's:
`plan-review` takes the route `passed` or `findings` only with a returned
review for the commit under review, and the entry must be as the reviewer
wrote it. The reviewer's packet gives the three ratings with their reasons,
and the entry it fills holds the two questions for an open problem (is the
research enough, is there a better way) only when openness is middle or
high. The same holds for a plan with a `Review:` line that says `review` or
`challenge`; one that says `check` is reviewed in the planner's context. The command
writes the entry's `reviewer` line: for a review in the planner's context, `same context` and the model of the session (read from the host's log of the session when the environment does not say, else `model unknown`), written again when the draft is submitted, so that it is never typed; for a handed review, `independent` and the model of the role.

This holds for the first plan review on the branch. Once an independent
review of it is committed there, a later review, a re-review of corrections,
may be made in the planner's context, with `reviewer: same context`.

A rating raised after the owner's yes brings its review with it. Simple work
that no longer fits the simple path has the plan review as its next action,
by a fresh reviewer, and `execute` is refused until it has passed
(`plan-raised`). Openness raised to middle or high after the plan review
passed makes a re-check of the plan due on the two questions for an open
problem, and `execute` is refused until it is recorded (`recheck-due`).

`delivery-review` follows the rule `ratings`: the command reads the plan's
ratings, the mechanical check stored with the start (`govkit deliver-check`),
the evidence in the ledger and the size of the change. A fresh reviewer is
needed when the work's risk is rated high, the planning session carried out
a task itself (the evidence says "this session"), the check has a flag, or
the change is over `review.fresh_delivery_over_lines` changed lines
(`govkit.yaml`, default 400); how the plan was reviewed does not decide. This
holds on the simple path too, where the planning session otherwise reviews
the delivery itself. When a fresh reviewer is needed, the route is refused
(`needs-independent`) without a returned review, unless the owner's words
are given with `--owner`; the entry's reviewer line then ends `· the owner
said: <words>`. The delivery review packet carries the check. A fresh
reviewer may be handed at any time. The start output says in one line which
case holds and what to do.

A review belongs to the commit it was handed at: if the branch has moved,
the review is handed again. A review taken from a worker is committed as
written on every route, whatever the plan says. A reviewer line that says
`independent` is refused without such a review.

## `govkit status`

One screen: each capability with its number of live requirements; the
wanted items, with their state; each open plan, its items, what is next and
its cost; each worker handed out, its unit and state.

## Not carried

- Holding, labelling, verifying and closing sessions; packets between
  sessions (`return`, `send`, `wait`, `branch`); the per-target lock.
- Starting a whole action in a fresh session by command, except planning
  handed on ("Handing planning on"). Every action can be started in any
  session, since its state is in git and its drafts; the owner opens the
  session in the plan's workspace.
- The check that the owner took a turn after a question.
