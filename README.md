# govkit

govkit makes agents change a project the way its owner wants. Every piece
of work that changes the project is rated for risk, openness and reach, and
the ratings decide how much process it gets. It goes through up to five
actions, each with a card that says what to do and a record that shows it
was done. The ratings give the work one of four ways, which say who plans
it, who checks it and where the owner is asked: once for simple work, and
three times for larger work. Only
the owner's words count as approval, and everything is read from the
repository, never from memory of a chat. What the kit must guarantee is
written as requirements in `capabilities/`. `govkit/design.md` explains the
words it uses.

## What you need

- `git`
- Node 20.11 or later (no other dependency)
- `tar`, to install or update

## Install and update

Run these in a project. The full guide, with what each refusal means, is
`govkit/docs/install-and-update.md`.

    bin/govkit install ../my-project    # from this repository
    bin/govkit update                   # in the project, later
    bin/govkit version                  # which release the project holds

## How a change goes

Planning first rates the work: risk, openness and reach, each low, middle or
high, with a line of reason. The owner sees the ratings in every ask, with
what follows from them, and only the owner lowers one.

Five actions, one after the other:

1. **planning**: rate the work, work out with the owner what is wanted, then
   the plan.
2. **plan review**: a fresh reviewer checks the plan before it is built.
3. **execute**: workers do the tasks and prove them.
4. **delivery review**: the work is checked against the plan.
5. **completion**: the owner accepts, the change is merged, the requirements
   are updated.

Not all work takes all five. Every piece of work starts with one ask about
what is wanted, and that ask ends by saying which of four ways the work
will go and when the owner next hears of it. Nothing is built before the
owner's yes: for the first two ways the yes to what is wanted, for larger
work the yes to the plan.

- **Work done in place** (all three ratings low): an edit to wording or to
  the value of a setting, in one or two files on the project's list of
  files safe to edit in place, that changes no requirement. After the yes
  the session the owner is talking to makes the edit. The kit checks it
  against the list, runs the project's check, merges it and prints a report
  that shows the change. No planner, no worker and no reviewer is started.
- **Simple work** (risk low, openness low, reach low or middle): at the yes
  a planner is started. It writes the tasks, has a worker build them, checks
  the result, merges it and reports. The owner sees no task list and is not
  asked again, unless the plan needs something the item did not say.
- **Larger work with a design choice** (openness middle or high): the owner
  is asked on the plan before it is reviewed, with the decisions that are
  theirs first. The plan is then reviewed by a fresh reviewer, built and
  checked, and the owner accepts the change at the end.
- **Larger work with no design choice** (openness low; its risk or reach
  makes it larger): the plan and its tasks are written and reviewed first.
  The owner is asked once, on the reviewed plan, with what the review
  found, and accepts the change at the end.

Work that outgrows its way moves up to the next one, and the owner is told,
or asked where a plan now needs their yes.

Operational work, which uses what the project can already do (cutting a
release, for instance), and read-only work need no item and no plan.
`govkit/docs/ratings-policy.md` says how work is rated and why.

Run `bin/govkit status` to see where things stand, and `bin/govkit next
<name>` to see which action a change needs next.

## Where things are

- `capabilities/`: the requirements, with scenarios.
- `govkit/`: the kit itself.
  - `cards/`, `records/`, `rules/`, `standards/`, `preamble/`: the text
    agents read.
  - `bin/`: the commands. `node govkit/bin/check-cards.mjs` checks the text.
  - `docs/`: how to install and update; how work is rated and why; where
    each sentence of kit text goes.
  - `design.md`, `PLAN.md`: what the parts are for; the plan for building it.
- `tests/govkit/`: the tests. `node --test tests/govkit/*.test.mjs`.
- `govkit.yaml`: this project's settings, including the check run before a
  merge. The GitHub workflow runs that check on each push.
- `AGENTS.md`: the rules for agents working here.
- `bin/govkit`: runs the kit as committed on `main`.

## The old kit

`legacy/` is the old kit (the OpenSpec Governance Kit), kept for reference.
Nothing runs from it.
