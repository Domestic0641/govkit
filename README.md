# govkit

govkit makes agents change a project the way its owner wants. Every piece
of work that changes the project is rated for risk, openness and reach, and
the ratings decide how much process it gets. It goes through up to five
actions, each with a card that says what to do and a record that shows it
was done. The owner decides at three points, or at one for simple work. Only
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

The owner is asked at three stops: what is wanted, the plan's meaning, and
the final acceptance.

**Simple work** (risk low, openness low, reach low or middle) takes the
simple path. The owner is asked once, with what is wanted, the parts
affected and the tasks. There is no plan review and no acceptance ask: the
work is built by a worker, checked, merged on that one yes, and the owner
gets a report.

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
