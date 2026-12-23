# Scratch trial: a real agent on a throwaway project

The slow lane of this repository's tests (see `tests/TESTING.md`). It shows
what no unit test can: whether a fresh agent, given only what the kit's
commands print, can take a small change from planning to the merge, and
where it stumbles. Three runs on 2026-12-05 and 2026-12-06 cost about
0.40 US dollars each on Sonnet at medium and each found defects the tests
had missed;
their logs are on the `records` branch, in `govkit/audit/scratch-test-*.md`.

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

## Running one moment with the owner's answer typed in

The trial of the four ways
(`govkit/audit/four-ways-trial.md` on the `records` branch) does not run
a change from start to end. It runs one moment at a time, where an agent
can leave its way, and the owner's answers are real replies.

1. **The pass, first.** Write what counts as a pass at each moment in the
   trial's log before any run, judged from the commands, edits and state
   the agent left, not from what it says.
2. **The project, as above,** with the kit installed from the change's
   branch (`govkit install` from a clone tagged as a release) and an empty
   settings folder, so the kit's default profiles apply. Each run gets a
   fresh copy with its own `origin`, and its own Paseo project and
   workspace.
3. **The state the moment begins in.** For the session that takes a
   request, none: the request is its first message. For a planner, make the
   main session's part with the kit's own commands (ratings, item, its
   approval, the route `intent approved and planning` with the owner's
   words), with a stub in place of the `paseo` command that records the
   planner's prompt, folder, model and thinking; then start the real
   planner with exactly those.
4. **One real session per run,** started through Paseo on the profile that
   does the work in real use, with `GOVKIT_LAUNCHER=none` so it starts no
   other session. It is given no hint that it is a test. Unset
   `PASEO_AGENT_ID` when starting it and when sending it a reply, or it
   receives empty messages from the session running the trial.
5. **The owner's answer is typed in** with `paseo send` once the session
   is idle at its ask. Watch with `paseo logs <id> --filter tools` and
   `--filter text`; wrap each call in `timeout`.
6. **Judge and count.** One run to see the moment is reached (at most two
   fixes of the set-up), then three counted runs. Record each run, its
   cost (the list price of the tokens in its session file) and the counts.
7. **Clean up.** Delete the sessions and the Paseo projects and remove the
   folder; list what could not be removed.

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

## Repeating V18 and V19

**V18 (full lifecycle, launching off).** In a temp repo with a bare `origin`,
`govkit.yaml`, `notes.mjs`, `test.mjs` and `capabilities/notes.md` (purpose on
`records`), run `node <kit>/govkit/bin/govkit.mjs` with `GOVKIT_LAUNCHER=none`
and stripped `PASEO_`, `ANTIGRAVITY_`, `GOVKIT_` variables. Walk one change
through Intent, plan-review finding and fix, re-review, plan approval, a merge
of `origin/main` part-way, evidence with a follow-up, `deliver-check`, delivery
review, `--waive` on a requirement or scenario, and owner acceptance.

**V19 (real Paseo finish notices).** In a temp git project and Paseo workspace
(cheapest slot, e.g. `claude-haiku-4-5`), run one trial pair then three counted
pairs each for an idle planner and a busy one (`sleep 12 && echo DONE_SLEEP`).
Call `runWatcher` (`govkit/bin/lib/watch.mjs`), check `watch.json` and
`paseo logs` (<=10 s idle; after turn busy), then delete only trial resources.
