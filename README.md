# govkit

govkit makes agents change a project the way its owner wants. A change goes
through five actions, each with a card that says what to do and a record that
shows it was done. The owner decides at three points. Only the owner's words
count as approval, and everything is read from the repository, never from
memory of a chat. What the kit must guarantee is written as requirements in
`capabilities/`. `govkit/design.md` explains the words it uses.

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

Five actions, one after the other:

1. **planning**: work out with the owner what is wanted, then the plan.
2. **plan review**: the plan is checked before it is built, by a fresh
   reviewer when the change deserves one.
3. **execute**: workers do the tasks and prove them.
4. **delivery review**: the work is checked against the plan.
5. **completion**: the owner accepts, the change is merged, the requirements
   are updated.

The owner is asked at three stops: what is wanted, the plan's meaning, and
the final acceptance.

Run `bin/govkit status` to see where things stand, and `bin/govkit next
<name>` to see which action a change needs next.

## Where things are

- `capabilities/`: the requirements, with scenarios.
- `govkit/`: the kit itself.
  - `cards/`, `records/`, `rules/`, `standards/`, `preamble/`: the text
    agents read.
  - `bin/`: the commands. `node govkit/bin/check-cards.mjs` checks the text.
  - `docs/`: how to install and update; where each sentence of kit text goes.
  - `design.md`, `PLAN.md`: what the parts are for; the plan for building it.
- `tests/govkit/`: the tests. `node --test tests/govkit/*.test.mjs`.
- `govkit.yaml`: this project's settings, including the check run before a
  merge. The GitHub workflow runs that check on each push.
- `AGENTS.md`: the rules for agents working here.
- `bin/govkit`: runs the kit as committed on `main`.

## The old kit

`legacy/` is the old kit (the OpenSpec Governance Kit), kept for reference.
Nothing runs from it.
