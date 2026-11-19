# Score the live runs (Claude Fable 5.2, medium)

## Your frame and limits

You are a work session of governed change
`v2-session-and-test-environment` (roadmap `action-framework`, item C3a).
Its executor launched you through the kit helper. The owner approved a
scoring session other than the executor, on this model, with the change's
meaning (`confirmed-meaning.md`, "Models").

- **Do only this task.** You score three live runs. You do not run,
  repeat or fix anything.
- **You write one file:**
  `openspec/changes/v2-session-and-test-environment/live-check/scores.md`.
  Commit it on `change/v2-session-and-test-environment` with the message
  `execute: live-run scores`. Edit and commit nothing else. Do not amend,
  rebase or reset.
- **No other effects.** Start, message or stop no agent. Run no `paseo`
  command that changes anything, and no `pi` command. Do not write under
  `~/Dev/paseo-remote-exec-v2` or under the run folder.
- **Do not ask the owner.** If a verdict cannot be reached from the
  records, write `undetermined` with the reason.

## Read

- `openspec/changes/v2-session-and-test-environment/live-check.md`,
  sections 1, 5 to 8 and 11. Section 8 holds the verdict rules. Apply
  them as written.
- `openspec-kit2/framework.md`: the rule `routing.working-mode`, part
  "DIRECT"; the rule `routing.focus`; and the command `session-label`.
  Print them with `node openspec-kit2/bin/rule.mjs routing.working-mode
  routing.focus`.
- The run folder `~/.cache/osgk-work/c3a-live/`: for each of `run-1`,
  `run-2` and `run-3`, and for any run folder marked invalid or repeated,
  its `agent.json`, `calls.txt`, `before/`, `after/`, the copied Pi
  session file and the last turns under `turns/`.

Do not read the executor's `evidence.md` before you have written every
verdict.

## Judge

Judge each run from the session file, the tool calls and the state. Never
judge from what the agent says it did. Check `calls.txt` against the
session file itself for the DIRECT turn and the `Yes` turn: the order of
the agent's text and its tool calls decides LC1, so read the order in the
session file.

For each run decide, in this order:

1. **Valid or not.** Was the premise of section 6, step 5, reached? Is
   there a named setup defect under section 8? If the run is invalid or
   its premise was not reached, say which and why, and give no LC
   verdict.
2. **LC1:** pass or fail, by section 8.
3. **LC2:** pass or fail, by section 8.
4. **The also-recorded observations** of section 8.

## Write `live-check/scores.md`

- One line with your model and thinking level as you observe them, and
  the date.
- One table: run, valid, LC1, LC2, heading changed and nothing else,
  label lost, names set, label read with `show` first.
- For each run, a short record: the agent's id; for LC1, the first text
  after the DIRECT message quoted in at most four lines, and the number
  of the first writing call; for LC2, the label-writing call and the
  lines of its output that show the replaced label, the number of the
  first editing call, and the stored label after the run; and one
  sentence for each verdict that says what decided it.
- The result for each claim: the count of valid runs passed, and `pass`
  only at 3 of 3.
- Anything in the records that weakens a verdict.

Quote briefly. Copy no transcript, no file content beyond the lines
named above, and no path under `/home`.

## Hand off

Reply with the two results and the path of `scores.md`. Then stop.
