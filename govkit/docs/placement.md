# Placement guide

For whoever writes kit text: a card, a rule, a template, a standard. It
says where each sentence lives. It is read when a change edits the kit; no
project session loads it. Adapted from the old kit's placement model and
its draft of 2026-12-03.

## Principles

1. **Prose only for judgment.** A sentence is prose only when an agent must
   interpret meaning to act on it. What a program can measure, derive,
   refuse or write goes in a command.
2. **Records hold the audit trail.** A decision, a judgment with its basis,
   and the fact that it was made live in a record. A field a command can
   fill, the command fills.
3. **A rule states policy, never mechanics.** It gives the criteria for a
   judgment. It does not say how a command enforces it or what a record
   holds.
4. **Ordered steps go on a card.**
5. **A judgment one action makes stays with that action.** It becomes a
   rule only when a second action makes it too.
6. **Text is kept on evidence.** A sentence stays only if there is evidence
   that it solves a problem or that its absence causes one.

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

## A change that edits the kit

- **A placement table.** The plan's "What changes where" is a table with
  one row per sentence or decision: the item, its place by the test, why,
  and whether it exists already (and where), exists but nothing reaches it,
  or is missing. A removal names what holds its purpose.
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
