# Live trial of the profiles change (2026-12-07)

The slow-lane trial of the plan `profiles` (task 9): two real agents on a
throwaway project, to show what no test can: that an agent stops when its
session is weaker than the work calls for, offers a cheaper planner when it
is stronger, changes its own model, and hands planning on.

## Set-up

- The kit as committed on `change/profiles` at 34fd53770 (`git archive HEAD
  govkit tests`), beside two copies of the scratch project of
  `tests/scratch-trial/README.md` (`notes.sh`, one test, the kit's rules in
  `AGENTS.md`, one seeded capability).
- Unlike the earlier scratch trials, the runs went through Paseo, each in a
  workspace of its own, with a settings folder of their own
  (`XDG_CONFIG_HOME`), so the kit's default profiles applied and not this
  host's role lines.
- The owner's answers were given in advance; each agent wrote its asks to a
  file as it would show them.
- Cost at list prices, from the session logs: 1.90 US dollars for both runs
  and the sessions they started (cap: 10).

## Run A: a session weaker than the work calls for

Opus 5.5 at low effort (the normal planner). Request: tags and due dates
for notes, storage and display left open.

- `govkit start planning tags-due` said the session was weaker than the
  intake profile (the strong planner) and stopped nothing.
- After the first look (risk middle, openness high, reach middle) `govkit
  level` said the work calls for the strong planner and the session is
  weaker. The agent stopped before any other ask and put the three choices
  to the owner, changing the session's model first and recommended.
- On the answer "change this session's model" it changed its own session
  with Paseo's tool for agents (Opus 5.5, low to medium). Paseo's record
  showed medium afterwards. `govkit models tags-due` then said the session
  counts as the strong planner: enough.
- `govkit models set tags-due planner …` recorded the answer with the
  owner's words and the profile called for (`models/tags-due.yaml`:
  profile strong-planner).
- It then put the ask for what is wanted and took `intent approved`.
- Stumbles: it first gave Paseo's tool the session id the kit prints and was
  refused, then guessed its own agent id. After the intent route `govkit
  models tags-due` said the change "has no ratings yet".

## Run B: a session stronger than the work calls for

Fable 5.2 at medium effort (the strong architect). Request: `notes.sh
count`.

- The start and the first look (low, low, low) each said the session is
  stronger, that the work can go to the normal planner, and to carry on. It
  carried on.
- The check before its one ask (`plan written --check`) added the block
  "Cheaper planner": change this session's model (recommended), hand the
  planning on, or carry on. The agent put it to the owner with the plan's
  ask.
- On the answer "hand the work to a new session on that profile" it
  recorded the choice (`models/notes-count.yaml`: profile normal-planner)
  and the owner's yes to the plan, then ran `govkit hand notes-count --unit
  planning --brief …`. The hand started one session on Opus 5.5 at low
  effort in the change's workspace, titled `planning · notes-count`; the
  first session stopped.
- The new session took the change over from the brief and the records,
  started execute and handed task 1, whose `Profile: cheap-executor` line
  put its worker on Haiku 5.5 at medium effort. It was stopped there.
- Stumbles: the hand-on was refused three times before it ran (`not-started`
  after the plan's route had ended planning, `wrong-unit` from inside
  execute, `other-action-started` on starting planning again), and needed
  `start planning --fresh`. The card does not say whether to hand on before
  or after recording the owner's yes. On re-entry the start of planning said
  the work calls for the strong planner (the intake profile) though the plan
  was rated for the normal planner.

## What it shows

- Shown: the comparison is said at the start and at the first look; a
  weaker session stops and asks the three choices; the agent changes its own
  session and the kit names its new profile; the answer is recorded with the
  owner's words; a stronger session goes on and its next ask carries the
  offer; planning can be handed on and the new session owns the change; a
  task's Profile line reaches the worker's model.
- Not shown: the second stop after a rating is raised (a test covers it); a
  change of model to another model family (run A changed the effort on the
  same model).

## Filed as follow-ups

- Planning can be handed on only from inside a started planning, and on the
  simple path the offer comes at the last planning ask.
- Two outputs name the wrong profile called for after the first look.
- The planning card does not say which id the launcher's tool takes.

## Cleared away

The six sessions (two runs, the handed-on planner, its worker, and none
else) are archived, the three workspaces archived, the two Paseo projects
deleted and the scratch folder removed. `paseo ls` shows none of them.
