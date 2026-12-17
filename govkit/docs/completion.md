# Completion: the merge, publication and cost

Status: built (step 7g). The publication policy is the owner's (2026-12-04:
"balanced", as in the old kit); the rest is proposed and awaits the owner's
read.

## What Gate 7 (`accepted` / `govkit advance`) does

Everything is checked before the owner is asked, and again before anything
is written. Gate 7 (`completion-and-merge` in `govkit/config/gates.yaml`)
evaluates two modes: `auto-merge` and `owner-accept` ("Gate 7: auto-merge vs
owner-accept", below). After the required approval holds, the command does the
rest in this order, and each step can be taken again safely if a later one
fails.

1. **Builds the merge apart.** In a scratch worktree at the default
   branch's tip it merges the change's branch without committing. A
   conflict stops here: nothing was changed.
2. **Applies the requirement changes** in that tree: for each capability
   the plan's items touch, every add, change and remove of those items,
   taken from the items as they are on the records branch, is applied to
   `capabilities/<c>.md` (a new file when the capability has none yet). A
   requirement's number is never reused; a removed one keeps its heading,
   marked "(removed)". The completion entry is appended to the plan's
   ledger, its `## Integrated` section naming the commit merged, each
   requirement added, changed or removed per capability, and the items
   delivered. So the requirements change only in the merge commit.
3. **Runs the project's check** in that tree, when the project declares
   one and no pass covers it: a pass recorded at the delivery review (or by
   an earlier `--check`) covers the merge when the code is the same (the
   tree without `plans/<name>`) and the default branch has not moved since.
   The route says "not run again" then, and never merges on a pass for
   different code. A failure stops here: nothing was changed.
4. **Commits the merge** and moves the default branch to it, only if the
   branch is still where step 1 found it.
5. **Publishes**, as the policy says.
6. **Ends the change's place**: it closes the change's workers and removes
   the worktree, the change's branch and its remote copy when one was
   published; it then makes the folder again, empty, and leaves the
   change's workspace for its planner ("The end of the change's place",
   below).

Nothing is written on the records branch. An item is delivered once a
completion entry on the default branch names it: `govkit items --all`
shows it so, and the items that depended on it become ready.

Before the merge is built the route refuses, and changes nothing, when:
an item of the plan is no longer wanted (`item-not-wanted`); a requirement
an item changes or removes has moved on the default branch since the item
was approved (`item-stale`); the change's branch edits a
`capabilities/*.md` file itself, or the changes cannot be applied
(`change-failed`): requirements change only through the items' blocks.
`start completion` shows each of these under "The route accepted will
refuse", and `--check` reports the merge, the check and the requirement
lines the route would write. The worktree is removed
only when nothing in it would be lost; otherwise it is kept and the output
says why. A call cut short after the merge is finished by taking the route
again, from any checkout: it does what is left, publication and the end of
the place.

A conflict or a failed check is the route `blocked`: the change goes back
through `planning`. There is no completion worker: after the owner's yes no
judgment is left, and what can fail is refused before anything is written.

## The end of the change's place

For whoever changes how a change ends. Acceptance and the route `withdrawn`
end a change's place the same way, and leave its planner able to answer:
the owner talks to a finished planner, which reports the end and offers the
follow-ups.

- **The workers are closed**, each session the change's hand-overs name,
  and their wake-ups removed.
- **The folder is removed with the branch, then made again, empty.** A
  session whose folder is gone can be read and cannot take another turn;
  with the folder made again its next turn works (tried live, research
  entry 49). A folder kept because something in it would be lost is not
  emptied. The empty folder is ignored by git, and a later change of the
  same name is made in it.
- **The change's workspace is left open**, and a workspace of that name on
  the primary checkout is archived. Closing a workspace closes every
  session in it at once, in the middle of a turn too, so closing the
  change's would cut the planner off in its report. Closing the workspace
  as the last step was rejected for that reason, and a planner that can be
  read and not answered was rejected by the owner.
- **On acceptance the planner is renamed `done · <change>`**, and only the
  planner: the session that runs the route in the change's folder, or the
  one the planning hand-over names. The planner of simple work is renamed
  like any other. Work done in place has no planner: the session that
  made the edit and closed it keeps its name, though it ran the route in
  the change's folder. A withdrawal renames nothing. On a host without
  session names nothing is named.
- **Later commands run from the main folder.** A command that names a
  change runs in that change's checkout wherever it is typed, and after
  the end the main folder is the only checkout. The route's last lines say
  what was kept and name the main folder.
- **The owner closes the planner and its workspace.** Until then one empty
  folder and one listed workspace stay for each ended change; tidying them
  was left out.

`hand-over.md`, "When a session is closed", says when each other session
is closed.

## Gate 7: `auto-merge` vs `owner-accept`

Gate 7 (`completion-and-merge`) replaces the retired `simple` and `in-place`
completion paths with a single mechanical decision evaluated by
`evaluateGates` against trusted `govkit/config/gates.yaml`:

- **`auto-merge`** is eligible only when every condition holds:
  - `risk: low` and `reach: low` (firm ratings, never lowered after Gate 0 without owner words),
  - all prior gates (Gates 0–6) pass with no open findings,
  - no protected surface (`govkit/`, `bin/govkit`, `.github/`, `capabilities/`, `AGENTS.md`, `govkit.yaml`, `govkit/config/gates.yaml`) or declared capability delta is touched,
  - affirmative proof and scope fit hold: current `deliver-check` + project check passed on the merge-candidate `HEAD`, every task proof passed, every requirement scenario is confirmed by passing proof (no `owner` / human-only scenarios), and no unplanned or excluded edits exist,
  - no waiver or text-limit raise is requested.
  When eligible, completion merges on the owner's Gate 0 approval (recorded in
  the plan's ledger), applies any approved requirement deltas, does not wait
  for offered follow-ups (they are named in the report and offered at the next
  ask), and prints the diff, proof report, ratings, and cost.
- **`owner-accept`** is required whenever any `auto-merge` condition fails:
  middle or high risk or reach, any protected surface or capability delta, any
  manual (`owner`) scenario, any waiver or limit raise, missing/stale/failing
  proof, or any open finding. Nothing merges until the owner explicitly
  accepts (`govkit advance <name> --owner "<words>"` or the compatibility
  adapter `govkit route completion <name> accepted --owner "<words>"`) and
  the project's check passes on the merged code.
- **Open findings always block.** An open finding stops both `auto-merge` and
  `owner-accept` (`open-findings`) until settled.

Legacy plans created under the retired `simple` or `in-place` routes remain
readable through compatibility adapters, but new changes use Gate 7
`auto-merge` or `owner-accept` via `govkit advance <name>`.

## Publication policy

The `publication:` key of `govkit.yaml` on the default branch: `manual |
balanced | always`.

- **manual**: nothing is pushed. The output gives the commands.
- **balanced**: work in progress stays local. Completion pushes the default
  branch and the records branch, and deletes the change's remote branch.
- **always**: as balanced, and every route also pushes its branch.

When the policy publishes, the command first fetches the remote's default
branch and refuses to merge while the local one is behind it: a merge on a
stale base would be rejected after the fact. A remote change branch that is
not merged is kept and named, never deleted.

No `publication:` key, or no remote, means manual. A push is never forced. A push
that fails does not undo the merge: the output says what was left unpushed.

## The project's check

`govkit.yaml` at the repository's top:

    check:
      command: ["npm", "test"]
      timeout: 600

A project with no check says why, in the same file:

    check:
      none: "a documentation project; there is nothing to run"

`none` needs a reason and cannot be given with `command`. With no command a
completion says `no check: <the reason>`, or `no check named` when neither is
set; install and update add a notice in that case. Nothing is refused.
`timeout` is the time the
check is expected to take. A run that takes longer passes and is noted; a
follow-up is offered. `ceiling` (default 4 × `timeout`) is where a run is
stopped as a hang, which fails. `exclusive` is `project` (default) or `host`:
one check runs at a time in the repository, or on the machine; another waits
its turn. A proof's time limit works the same way. The check should be the
project's everyday tests only, and short: the old kit's check ran long tests
and stalled completions. It runs once for each state of the code: at the delivery
review, and again only when the code or the default branch has changed
since. `review.fresh_delivery_over_lines` (default 400) in the same file
sets the size of change over which a fresh session reviews the delivery.

## Cost

Every route commit records what its action used: the tokens of the calling
session and of each worker it handed to, as Paseo reports them (a running
total for each session; the commit records the difference). Cost is
worked out when it is shown, from `config/prices.yaml` (dollars per million
tokens, with its source and date). `govkit status` and completion's inputs
show the cost of a plan so far. A plan has no budget; the cost is for
measuring afterwards.

It is an estimate at list prices, not what a subscription costs. Paseo
reports cached tokens as one figure, so cache writes are priced as reads.
The price table is kept by hand; the output warns when it is older than 60
days.
