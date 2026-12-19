# Placement guide

For whoever writes kit text: a card, a rule, a template, a standard. It
says where each sentence lives. It is read when a change edits the kit; no
project session loads it. Adapted from the old kit's placement model and
its draft of 2026-12-03.

## What binds

The principles of where kit text lives are the requirement "Kit text is
placed by its principles" of the capability `kit-text`
(`capabilities/kit-text.md`). They bind there, a sentence that breaks one
is a finding at any review, and this guide does not state them again. The
test below is the way to apply them.

## This guide's own advice

No requirement holds these two. They are advice, and a sentence that goes
against one is not by that alone a finding.

- **A rule states policy, not mechanics.** It gives the criteria for a
  judgment. It does not say how a command enforces it or what a record
  holds.
- **Ordered steps go on a card.**

## The test

Ask row 0 first. For guidance, ask the rows below in order and stop at the
first yes.

| # | Question | Then it lives in |
|---|---|---|
| 0 | Is it a guarantee the owner would approve before it changes, a value a project chooses, or advice on how to judge? | a guarantee: a requirement of a capability (`capabilities/`); a value: a setting (`govkit.yaml`); advice: guidance, which rows 1 to 8 place |
| 1 | Does a built command do this or refuse it, and say what to do? | the command; no text |
| 2 | Is it the shape of something written, or a judgment the writer must record? | the record's template, as a field or a question |
| 3 | Is it what happens when the action ends? | the card's Routes |
| 4 | Does only one action need it? | that card's step, in one line |
| 5 | Does only some work need it (tests, documents, agent text)? | a standard, given when the plan's section for it is not "none" |
| 6 | Do two or more actions judge by it? | a rule, loaded with those cards |
| 7 | Must it hold before any action starts? | `rules/always.md` |
| 8 | None of these | removed; say what holds its purpose now |

A command that could hold a sentence but is not built does not count: the
sentence stays as text and is listed in `needs.md`.

The reasons for a policy live in none of these places. The policy on how
work is rated, and what the ratings decide, has its decisions, their
reasons and what was rejected in `docs/ratings-policy.md`; the rule
`ratings` holds only the criteria.

## What each place holds

| Place | Holds | Does not hold |
|---|---|---|
| Command | reads, checks, refusals that name the repair, fields it writes | judgment |
| Template | headings, fields, each section's instruction and the criteria for judging its answer | policy that two or more actions share (a rule) |
| Card | purpose, typed steps in order, stops, records, routes | method inside a step; anything a second card needs |
| Standard | criteria for one kind of work | steps; what every change needs |
| Rule | criteria two or more actions share | mechanics, step order, record shapes |
| Always-on | what holds outside any action | what one action's session acts on |
| Records line on a card | the entry, its producing steps, and `when: on <route>` for a record a route requires | conditions a command cannot read, where a route name would do |
| Notes on a card | what the route's command does; rare cases | instructions the ordinary path needs |

## The size limits

The requirement "Kit text cannot grow without the owner's yes" of `kit-text`
binds here.

- **The list** is `govkit/text-limits.txt`: one line for each file of kit
  text and for each card as an action prints it at a stage, with its limit
  in bytes. `node govkit/bin/text-limits.mjs --check` fails on an entry over
  its limit, with no line, or stale (a removed file still listed), and warns
  without failing on an entry under its limit (suggesting `--lower`).
- **Text made smaller:** run `node govkit/bin/text-limits.mjs --lower` in
  the same change. It lowers each limit to its size and removes the line of
  a file that is gone. It never raises a limit and never adds a line.
- **A raise, a new file's first line, or a removed line** needs the
  owner's yes, so prefer paying for added text by removing other text. A
  raised or new line is written by hand, copied from what
  `node govkit/bin/text-limits.mjs` prints. Exact named raises or new lines
  approved at plan approval merge without a second completion stop (as long
  as the merge goes no higher than the approved size); unplanned raises,
  raises above the approved size, and removed lines are printed at the start
  of completion to put to the owner, and the merge refuses until their words
  for them are passed.
- **A clash in the list at a merge:** take the default branch's list whole,
  then run the lowering command. A line this change itself raises or adds
  is then written again at its size, and is covered or asked about as above.

## A change that edits the kit

- **The proof.** A plan that names kit text in its parts or task steps
  fills its "Kit text proof" section: one row for each sentence added or
  removed, with its place by the test and why. The plan check refuses the
  plan while the proof is missing or a named file has no row, and the
  owner's ask shows from the rows each file's size before and after.
- **The requirements are given.** The kit gives the requirements of
  `kit-text` to every session of such a plan (the planner, the task
  workers and both reviewers), whatever capability its items belong to.
- **Both reviews check each row** against the test.
- **Read first.** Read the whole card or rule you would change, and its
  neighbours. Prefer changing existing text to adding text.
- **Write in final form.** The plan's Documentation section names the file,
  the reader and the point; the task writes the wording in place, and the
  delivery review reads it. Reread the whole card or rule.
- **Coin no new name** where an existing one serves. Each duty says which
  action does it, and when.
- **A live check** follows `standards/live-check.md` when the text changes
  what an agent does.
