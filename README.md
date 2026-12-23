# govkit

govkit makes agents change a project the way its owner wants. Every piece
of work that changes the project is rated for risk, openness and reach, and
the ratings decide how much review and approval it gets. Each governed
change moves through four milestones—Intent, Plan, Delivered and
Accepted—with `bin/govkit advance <name>` checking each step and naming
what comes next. Only the owner's words count as approval, and everything
is read from the repository, never from memory of a chat. What the kit must
guarantee is written as requirements in `capabilities/`. `govkit/design.md`
explains the words it uses.

## What you need

- `git`
- Node 20.11 or later (no other dependency)
- `tar`, to install or update

## Install and update

Run these in a project. The full guide is
`govkit/docs/install-and-update.md`.

    bin/govkit install ../my-project    # from this repository
    bin/govkit update                   # in the project, later
    bin/govkit version                  # which release the project holds

## How a change goes

Planning first rates the work: risk, openness and reach, each low, middle or
high, with a line of reason. The owner sees the ratings in every ask, and
only the owner lowers one.

Every governed change moves through four milestones, driven by
`bin/govkit advance <name>`:

1. **Intent**: the owner agrees what is wanted, as one item or an ordered
   sequence, with ratings for what starts now.
2. **Plan**: the approach and tasks are written, reviewed by a fresh
   reviewer when due, and approved by the owner.
3. **Delivered**: the work is built, its proofs pass, and a delivery review
   checks the result against the plan.
4. **Accepted**: on the owner's yes, the change is squash-merged onto the
   default branch and any capability changes are applied. All-low,
   unprotected work with no open findings, waivers or owner-observed checks
   may merge automatically once its check passes.

Operational work, which uses what the project can already do (cutting a
release, for instance), and read-only work need no item and no plan.

Run `bin/govkit status` to see where things stand, and `bin/govkit next
<name>` to see which action a change needs next.

## Where things are

- `capabilities/`: the requirements, with scenarios.
- `govkit/`: the kit itself.
  - `cards/`, `records/`, `rules/`, `standards/`, `preamble/`: the text
    agents read.
  - `bin/`: the commands.
  - `docs/`: how to install and update; where each rule of kit text goes.
  - `design.md`: what the parts are for.
- `tests/govkit/`: the tests. `node --test tests/govkit/*.test.mjs`.
- `govkit.yaml`: this project's settings, including the check run before a
  merge. The GitHub workflow runs that check on each push.
- `AGENTS.md`: the rules for agents working here.
- `bin/govkit`: runs the kit as committed on `main`.
