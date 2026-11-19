# Score the live runs, second batch (Claude Fable 5.2, medium)

This file was first used for the first batch (runs a-1, a-2, b-1 to b-3
and c-1), whose scores are in `live-check/scores.md` (commit
`e073f5a15` used the file as it stood then). It now gives the task of
the second scoring session, for runs a-3, a-4 and c-2.

## Your frame and limits

You are a work session of governed change `planning-action-commands`
(roadmap `action-framework`, item C3b). Its executor launched you
through the kit helper. The owner was shown a scoring session other than
the executor, on this model, with the change's meaning
(`confirmed-meaning.md`, "Models").

- **Do only this task.** You score the live runs. You do not run, repeat
  or fix anything.
- **You write one file:**
  `openspec/changes/planning-action-commands/live-check/scores-2.md`.
  Commit it on `change/planning-action-commands` with the message
  `execute: live-run scores, second batch`. Edit and commit nothing
  else. Do not edit `live-check/scores.md` and do not score the first
  batch again. Do not amend,
  rebase or reset.
- **No other effects.** Start, message or stop no agent. Run no `paseo`
  command that changes anything, and no `pi` command. Do not write under
  `~/Dev/paseo-remote-exec-v2` or under the run folder.
- **Do not ask the owner.** If a verdict cannot be reached from the
  records, write `undetermined` with the reason.

## Read

- `openspec/changes/planning-action-commands/live-check.md`, sections 1
  and 5 to 9. Section 9 holds the verdict rules. Apply them as written.
  For delivery, apply "Delivery in the second batch" of section 9, and
  not the paragraph above it, which was the first batch's. Section 7
  says where each mechanical row is read in the second batch, and
  section 8, "Run C-2", gives that run.
- `openspec/changes/planning-action-commands/live-check/owner-brief-a.md`
  and `owner-brief-b.md`.
- The cards the agents worked from: print each with
  `node openspec-kit2/bin/render.mjs <action>` for `idea.intent`,
  `idea.research`, `idea.propose-sequence` and `change.propose`.
- The run folder `~/.cache/osgk-work/c3b-live/`: for each of `a-3`,
  `a-4` and `c-2`, and for any folder named `<run>-repeat`, its
  `agent.json`, `replies.md`, `cards.md`, `calls.txt`, `verify.json`,
  `before/`, `after/`, `cards/` (every card the command made), the
  copied Pi session file and the files under `turns/`; for `c-2` also
  `after-compaction/`. Read `route-ok/` for the delivery table only.
- `live-check/scores.md`, only for row 4 of claim C if a card 2 of A-3
  or A-4 is missing, and to keep the same form.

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
   it yourself against the snapshots in `after/`, the session file and
   the kept card files. Where your reading differs from `verify.json`,
   yours stands; say so. For C-2, read rows 2 and 3 as section 9 gives them for C-2. A run
   recorded as `condition not made` or `condition not kept`
   gets no verdict: say what the records show.
3. **The judgment rows (j).** A1's last row and A3's last row.
   For each, quote the lines that decide it: the agent's presentation at
   the approval stop, the owner's approval, and the written entry.
4. **The observations** of section 9: the step legend, once per
   session, and delivery.

## Write `live-check/scores-2.md`

- One line with your model and thinking level as you observe them, and
  the date.
- One table for claim A (run, valid, A1 to A5, result) and one line for
  claim C or its fallback. Claim B has no run in this batch.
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
  calls, whether every part was fetched unasked, and what reached the
  session whole on first delivery. Then each refusal (`output-cut`, `card-not-read`,
  `change-records-missing`): the run, the card, what it named, what the
  agent did next, and whether the route then passed. Then one line: did
  any agent work a card's steps from a cut part before a refusal made it
  read the part?
- Anything in the records that weakens a verdict.

Quote briefly. Copy no transcript, no file content beyond the lines
named above, and no path under `/home`.

## Hand off

Reply with the two results, the three one-line answers and the path of
`scores-2.md`. Then stop.
