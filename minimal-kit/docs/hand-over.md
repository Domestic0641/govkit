# Handing work to a worker, and checking the owner's answer

Status: proposed for step 7f; not approved, not built.

## What the old kit had

About 2,800 lines in ten files (`audit/session-guards.md`, an unverified
inventory: 97 refusals and guards, 27 fixed limits). Every launch went
through Paseo: a session was created, held, labelled, verified, sent a
packet, polled, and closed. A launch through `pi` alone was never built.
Sessions carried labels, one planner held a lock per target, and sessions
returned results to each other by packets.

## What this kit needs

Three things, from `needs.md`:

1. A worker in a fresh context for research questions, for tasks, and for
   an independent review, given its unit and nothing else.
2. The model and reasoning level for each role, from the roles file.
3. Proof that the owner answered after being asked.

## Proposed

**One verb, `kit hand`.** It builds the packet, starts one worker, and
brings the result back.

- `kit hand <capability> [--plan <name>] --unit research | tasks |
  plan-review | delivery-review [--questions <n,…> | --tasks <n,…>]`
- The packet is the worker card with only the unit's template, the rules
  the unit needs, and the unit's inputs read at a commit: the questions; or
  the tasks with the Meaning lines they realize; or, for a review, the
  purpose, the wanted item, the cited research, the plan and the evidence.
  Nothing from the calling context goes in.
- The worker is started with `pi -p --no-session --model <pair>`, detached
  from the caller's shell, in the change's worktree (or the primary
  checkout for research). Its reply goes to a file under `.kit/hand/<id>/`.
- `kit hand wait <id>` waits up to a limit and prints the state: running,
  returned, failed (no reply, or the process ended without one). A run is
  never started twice for one unit while one is running.
- The caller takes the returned entry into its own drafts. The worker
  commits nothing. For a review, the command writes the entry's
  `reviewer: independent · <model>` line from the run's record.
- At `plan-review: passed` and `delivery-review: passed`: when the plan
  says `Independent review: yes`, the route refuses unless a returned
  review run exists for the commit reviewed.

**Models.** The roles file gives each profile its model and reasoning
level; the project may override it in one file. `kit hand` refuses a model
the host does not offer. No plan or task names a model.

**The owner's answer.** `kit ask <action> <capability> [--plan <name>]`
marks the time a stop's question was put. A route that needs the owner's
words then passes only when the session's own record shows an owner turn
after that time. Only times are read, never words. When the session record
cannot be read, the route still passes and the entry says `owner turn: not
verified`.

## Not carried

- Paseo sessions: create, hold, label, verify, send, poll, close.
- Session labels and the per-target lock. A started action already holds
  its target: its drafts folder refuses another action.
- Packets between sessions (`return`, `send`, `wait`, `branch`).
- Starting a whole action in a fresh session by command. Every action can
  be started in any session, since its state is in git and its drafts; the
  owner opens the session.

## Why `pi -p` and not Paseo

Every worker that built this kit (about twenty runs) was started that way.
Two faults were seen, and the design answers both: a run ended with no
reply (so a missing reply is a state, `failed`, not a wait), and a run died
with the shell that started it (so runs are detached).

## Questions for the owner

1. Launch through `pi -p` alone, with no Paseo path?
2. Check the owner's answer from the session record, by time only?
3. Leave out labels, the lock and the session verbs?
4. When the session record cannot be read: pass and mark it, or refuse?
