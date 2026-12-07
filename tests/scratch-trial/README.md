# Scratch trial: a real agent on a throwaway project

The slow lane of this repository's tests (see `tests/TESTING.md`). It shows
what no unit test can: whether a fresh agent, given only what the kit's
commands print, can take a small change from planning to the merge, and
where it stumbles. Three runs on 2026-12-05 and 2026-12-06 cost about
0.40 US dollars each on Sonnet at medium and each found defects the tests
had missed; their logs are in `govkit/audit/scratch-test-*.md`.

## The method

1. **A throwaway project.** A new folder outside this repository with its own
   git repository and a bare `origin`: a tiny program with one test
   (`notes.sh`, `test_notes.sh`), an `AGENTS.md` holding the kit's rules
   (`node govkit/bin/render.mjs --static`), a `govkit.yaml`, and one
   capability seeded on its records branch (`seed-example.mjs`).
2. **The kit as committed.** `git archive HEAD govkit tests | tar -x` into a
   folder beside the project, and a one-line launcher in the project that
   runs it. `GOVKIT_LAUNCHER=none` keeps the run from starting workers or
   touching the real Paseo.
3. **One fresh agent, one small request** (`task-example.md`), the same
   request each time so runs can be compared. The agent is told:
   - to work only from what the commands print, and never to read the kit's
     source;
   - where the kit stops for the owner, to write the ask to a file exactly
     as it would show it, and to go on as if the answer were "yes";
   - to keep a log: every refusal and whether its message said how to fix
     it, every guess, every unclear instruction, everything it typed that
     the command could have written, and at the end its count of kit
     commands and its five best suggestions.
4. **Read afterwards:** the agent's log, the asks file, the records it left
   (complete? true?), whether the change it built works, and from its
   session log the number of kit commands, refusals and the cost.
5. **Compare with the last run** on the same request: commands, refusals,
   cost. Fix what it found, and note what was not fixed.

## What it does not show

One tiny change by a cheap model with the owner's answers simulated. It
says nothing about a handed reviewer, a long conversation with the owner,
or a large change.

## The other method used: a blind replay

To compare models in one role, give each the same real past input (a plan
to review, an item to plan) at the commit it had then, hidden from what the
original session produced, and score each result against the findings the
original work is known to have had. Used on 2026-12-06 for the reviewer and
planner profiles; results in the `levels` research (research entry 18).

The set-up is still done by hand from these steps; no script builds the
project yet.
