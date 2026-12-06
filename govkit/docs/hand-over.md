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
in its own action.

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
  planning session's), titled by its role (see Workspaces), on the
  model its role has in `config/model-roles.yaml`. A model the host does
  not offer is refused.
- **Roles.** Research and tasks run on the worker role. An independent plan
  review runs on the plan-reviewer role. A fresh delivery review runs on the
  delivery-reviewer role, which defaults to the planner's model (owner,
  2026-12-05).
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

## Independent review

When the plan's Review line says `review` or `challenge`, `plan-review` takes
the route `passed` or `findings` only with a returned review for the commit
under review, and the entry must be as the reviewer wrote it. The command
writes the entry's `reviewer` line: for a review in the planner's context, `same context` and the model of the session (read from the host's log of the session when the environment does not say, else `model unknown`), written again when the draft is submitted, so that it is never typed; for a handed review, `independent` and the model of the role.

This holds for the first plan review on the branch. Once an independent
review of it is committed there, a later review, a re-review of corrections,
may be made in the planner's context, with `reviewer: same context`.

`delivery-review` follows the rule `independent-review`: the command reads
the mechanical check stored with the start (`govkit deliver-check`), the
evidence in the ledger and the size of the change. A fresh reviewer is needed
when the planning session carried out a task itself (the evidence says "this
session"), the check has a flag, or the change is over
`review.fresh_delivery_over_lines` changed lines (`govkit.yaml`, default 400);
how the plan was reviewed does not decide. When a fresh reviewer is needed, the route is refused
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
- Starting a whole action in a fresh session by command. Every action can
  be started in any session, since its state is in git and its drafts; the
  owner opens the session in the plan's workspace.
- The check that the owner took a turn after a question.
