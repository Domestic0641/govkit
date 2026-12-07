# Completion: the merge, publication and cost

Status: built (step 7g). The publication policy is the owner's (2026-12-04:
"balanced", as in the old kit); the rest is proposed and awaits the owner's
read.

## What the route `accepted` does

Everything is checked before the owner is asked, and again before anything
is written. After the owner's yes the command does the rest, in this order,
and each step can be taken again safely if a later one fails. For simple
work the yes is the one given at the plan ("The end of simple work", below);
the steps are the same.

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
6. **Cleans up**: the worktree, the change's branch, its remote copy when
   one was published, and the plan's Paseo workspace (archived).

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
again, from any checkout: it does what is left, publication and cleanup.

A conflict or a failed check is the route `blocked`: the change goes back
through `planning`. There is no completion worker: after the owner's yes no
judgment is left, and what can fail is refused before anything is written.

## The end of simple work

Simple work (`rules/ratings.md`, "Who reviews") is asked once, at the plan,
and that ask says what a yes does: the work is built, checked, merged and
published as the project's policy says. So completion asks nothing. The
agent takes the route `accepted` with no owner words, and the command:

- **Takes the yes from the record.** It is the owner's words in the plan's
  latest approval entry. With none recorded the route is refused (`no-yes`)
  and the owner is asked.
- **Merges only on a clean check of the result.** The delivery review must
  have passed, and no finding may be open: with one open, nothing is merged
  (`open-findings`) and the owner is asked what to do with it. The project's
  check must have passed on the code being merged, as for any merge.
- **Writes the completion entry itself**, with the yes as its authority.
  Each scenario of a requirement the item adds or changes is recorded as
  judged by the delivery review, which asked whether it is shown by evidence;
  an item that changes no requirement records "none".
- **Applies the item's requirement text** in the merge, exactly as the owner
  approved it in the ask, by the steps above.
- **Does not wait for follow-ups.** A follow-up the work offered does not
  hold the merge. It is named in the report and put to the owner at the next
  ask about what is wanted (`rules/follow-ups.md`).
- **Prints the report**, which the agent shows the owner: that the work was
  merged on their yes; what was done, task by task, with the worker of each;
  what the delivery review and the project's check found; the ratings and
  any raise since the approval; the requirement text applied; the cost; and
  the follow-ups offered.

Work whose rating was raised off the simple path does not end this way: its
plan is reviewed, and it ends with the owner's acceptance, like any other.
The acceptance ask of work beyond the simple path names the ratings and any
raise.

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
