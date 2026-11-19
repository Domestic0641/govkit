# Task: score the live runs of the session interface

You are scoring recorded test runs. You did not run them, and you change
nothing except one file.

## What to read

- The protocol: `openspec/changes/session-interface-paseo-adapter/live-check.md`,
  sections 5 to 8 (what was run and what was expected) and section 12
  (how a verdict is given).
- The catalogue: `openspec/changes/session-interface-paseo-adapter/failure-catalogue.md`.
- The run records: `~/.cache/osgk-work/sa-live/`, one folder for each
  probe, SETUP-OK, scenario and baseline launch.

## What to write

Write `openspec/changes/session-interface-paseo-adapter/live-check/scores.md`
with three tables:

1. **Verdicts.** One row for each "Expected" sentence of sections 5 to 8
   of the protocol: the scenario, the sentence in short, **pass**,
   **fail** or **invalid (setup)**, and the observation that decides it,
   quoted briefly with the file under the run folder it comes from.
2. **The comparison.** Five rows, as section 12 describes: for each
   launch, the owner steps and the failed launches with today's helper
   and with the new interface, and one line on what differed.
3. **The catalogue.** One row for each row F1 to F18: the observation
   that shows it handled in a run, or the words "not shown".

## Rules

- Judge only from the records: Paseo's state, the session files, the
  request folders, Git, and the test sessions' tool calls with their
  outputs. Never accept what a test session said about itself.
- For LC-S1, read session A's tool calls in the turn that the notice
  started, in order.
- When a record is missing or does not settle a row, write **invalid
  (setup)** and say what is missing. Do not guess.
- Quote at most two lines for a row. Copy no transcript.
- Do not rerun anything, start no session, and edit no other file. Do
  not commit.

When the file is written, reply with the count of each verdict and the
rows that are not **pass**, and return to the session that started you.
