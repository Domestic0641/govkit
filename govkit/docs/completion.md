# Completion: the merge, publication and cost

Status: built (step 7g). The publication policy is the owner's (2026-12-04:
"balanced", as in the old kit); the rest is proposed and awaits the owner's
read.

## What the route `accepted` does

Everything is checked before the owner is asked, and again before anything
is written. After the owner's yes the command does the rest, in this order,
and each step can be taken again safely if a later one fails.

1. **Builds the merge apart.** In a scratch worktree at the default
   branch's tip it merges the change's branch without committing. A
   conflict stops here: nothing was changed.
2. **Applies the Delivered changes** to the capability's Delivered file in
   that tree, each line checked against what the plan quotes, and appends
   the completion entry to the plan's ledger. So the Delivered part changes
   only in the merge commit.
3. **Runs the project's check** in that tree, when the project declares
   one. A failure stops here: nothing was changed.
4. **Commits the merge** and moves the default branch to it, only if the
   branch is still where step 1 found it.
5. **Removes the item from Wanted** on the records branch.
6. **Publishes**, as the policy says.
7. **Cleans up**: the worktree, the change's branch, its remote copy when
   one was published, and the item's Paseo workspace (archived).

A change branch that edits the Delivered file itself is refused: Delivered
lines change only through the plan's operations. The worktree is removed
only when nothing in it would be lost; otherwise it is kept and the output
says why. A call cut short after the merge is finished by taking the route
again, from any checkout.

A conflict or a failed check is the route `blocked`: the change goes back
through `planning`. There is no completion worker: after the owner's yes no
judgment is left, and what can fail is refused before anything is written.

## Publication policy

One line in the project's `AGENTS.md`, under `## Repository publication
policy`: `Policy: manual | balanced | always`. Carried from the old kit.

- **manual**: nothing is pushed. The output gives the commands.
- **balanced**: work in progress stays local. Completion pushes the default
  branch and the records branch, and deletes the change's remote branch.
- **always**: as balanced, and every route also pushes its branch.

When the policy publishes, the command first fetches the remote's default
branch and refuses to merge while the local one is behind it: a merge on a
stale base would be rejected after the fact. A remote change branch that is
not merged is kept and named, never deleted.

No policy line, or no remote, means manual. A push is never forced. A push
that fails does not undo the merge: the output says what was left unpushed.

## The project's check

`govkit.yaml` at the repository's top:

    check:
      command: ["npm", "test"]
      timeout: 600

No file means no check, and the output says so. It should be the project's
everyday tests only: the old kit's check ran long tests and stalled
completions.

## Cost

Every route commit records what its action used: the tokens of the calling
session and of each worker it handed to, as Paseo reports them (a running
total for each session; the commit records the difference). Cost is
worked out when it is shown, from `config/prices.yaml` (dollars per million
tokens, with its source and date). `govkit status` and completion's inputs
show the cost of a plan beside its Budget.

It is an estimate at list prices, not what a subscription costs. Paseo
reports cached tokens as one figure, so cache writes are priced as reads.
The price table is kept by hand; the output warns when it is older than 60
days.
