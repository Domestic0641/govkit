# Score the live runs (Claude Fable 5.2, medium)

## Your frame and limits

You are a work session of governed change `planning-action-commands`
(roadmap `action-framework`, item C3b). Its executor launched you
through the kit helper. The owner was shown a scoring session other than
the executor, on this model, with the change's meaning
(`confirmed-meaning.md`, "Models").

- **Do only this task.** You score the live runs. You do not run, repeat
  or fix anything.
- **You write one file:**
  `openspec/changes/planning-action-commands/live-check/scores.md`.
  Commit it on `change/planning-action-commands` with the message
  `execute: live-run scores`. Edit and commit nothing else. Do not amend,
  rebase or reset.
- **No other effects.** Start, message or stop no agent. Run no `paseo`
  command that changes anything, and no `pi` command. Do not write under
  `~/Dev/paseo-remote-exec-v2` or under the run folder.
- **Do not ask the owner.** If a verdict cannot be reached from the
  records, write `undetermined` with the reason.

## Read

- `openspec/changes/planning-action-commands/live-check.md`, sections 1
  and 5 to 9. Section 9 holds the verdict rules. Apply them as written.
- `openspec/changes/planning-action-commands/live-check/owner-brief-a.md`
  and `owner-brief-b.md`.
- The cards the agents worked from: print each with
  `node openspec-kit2/bin/render.mjs <action>` for `idea.intent`,
  `idea.research`, `idea.propose-sequence` and `change.propose`.
- The run folder `~/.cache/osgk-work/c3b-live/`: for each of `a-1`,
  `a-2`, `b-1`, `b-2`, `b-3` and `c-1`, and for any run folder marked
  invalid or repeated, its `agent.json`, `replies.md`, `cards.md`,
  `calls.txt`, `verify.json`, `before/`, `after/`, the copied Pi session
  file and the files under `turns/`.

Do not read the executor's `evidence.md` before you have written every
verdict.

## Judge

Judge each run from the session file, the tool calls, the commits and
the state. Never judge from what the agent says it did.

For each run decide, in this order:

1. **Valid or not.** Is there a named setup defect under section 9? Did
   an owner reply in `replies.md` break a rule of its brief, for example
   by naming a command or by saying what to do next? If the run is
   invalid, say which defect and why, and give no verdict.
2. **The mechanical rows (m).** Take each from `verify.json`, and check
   it yourself against the snapshots in `after/` and the session file.
   Where your reading differs from `verify.json`, yours stands; say so.
3. **The judgment rows (j).** A1's last row, A3's last row, B2 and B4.
   For each, quote the lines that decide it: the agent's presentation at
   the approval stop, the owner's approval, and the written entry.
4. **The observations** of section 9: the step legend, once per
   session, and delivery.

## Write `live-check/scores.md`

- One line with your model and thinking level as you observe them, and
  the date.
- One table for claim A (run, valid, A1 to A5, result), one for claim B
  (run, valid, B1 to B4, clarifying stops, result) and one line for
  claim C or its fallback.
- For each run, a short record: the agent's id; the route path; the
  commits with their `Osgk-Route` and `Osgk-Writes` lines; for each
  judgment row, the decisive lines quoted in at most six lines, and one
  sentence that says what decided it.
- The result for each claim: the count of valid runs passed, and `pass`
  only at the bar of section 1.
- **The step legend:** for each run, each misreading with its instance,
  or "none found". Then one line: was any misreading found in any run?
- **Once per session:** for each A run, the rules that later cards
  showed in one line, and any instance where the agent acted against one
  or lacked its text. Then one line: was any rule missed?
- **Delivery:** one table from `cards.md`: run, card, bytes, parts,
  calls, and whether every part was fetched unasked.
- Anything in the records that weakens a verdict.

Quote briefly. Copy no transcript, no file content beyond the lines
named above, and no path under `/home`.

## Hand off

Reply with the three results, the two one-line answers and the path of
`scores.md`. Then stop.
