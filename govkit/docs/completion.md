# Completion: the merge, publication and cost

Status: built (step 7g). The publication policy is the owner's (2026-12-04:
"balanced", as in the old kit); the rest is proposed and awaits the owner's
read.

## What the route `accepted` does

Everything is checked before the owner is asked, and again before anything
is written. After the owner's yes the command does the rest, in this order,
and each step can be taken again safely if a later one fails. For simple
work the yes is the one given to what is wanted, before its plan was
written ("The end of simple work", below); the steps are the same. Work
done in place does not take this route: its own route merges it ("The end
of work done in place", below).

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

## The end of simple work

Simple work (`rules/ratings.md`, "Who reviews") is asked once, about what
is wanted, and that ask says what a yes does: the work is planned, built,
checked, merged and published as the project's policy says. So completion
asks nothing. The session that owns the change, its planner, takes the
route `accepted` with no owner words, and the command:

- **Takes the yes from the plan's own ledger.** It is the owner's words in
  the latest approval entry there. For simple work that entry says
  `approved: what is wanted`: the route `plan written` wrote it when the
  planner recorded the plan, from the words of the owner's yes to the item
  and the ask as it was shown, which were kept with the change's place. The
  entry claims no approval of the plan, which the owner did not see. Where
  the plan itself was put to the owner (it went outside its item, or the
  item was approved earlier with nothing started), the entry says
  `approved: meaning` and holds the words of that yes. The completion entry
  and the report say which it was: "the owner's yes to what is wanted" or
  "the owner's yes given at the plan". With no such entry the route is
  refused (`no-yes`) and the owner is asked.
- **Why the plan's ledger.** The yes to the item is first recorded in the
  project's governance ledger, on the records branch. A merge reads only
  the change's own branch, so the words are copied to the plan's ledger
  when the plan is recorded, marked as a yes to what is wanted. Reading
  them from the governance ledger at the merge was rejected: the change's
  branch would then hold a plan with no approval beside it.
- **Merges only on a clean check of the result.** The delivery review must
  have passed, and no finding may be open: with one open, nothing is merged
  (`open-findings`) and the owner is asked what to do with it. The project's
  check must have passed on the code being merged, as for any merge.
- **Writes the completion entry itself**, with the yes as its authority.
  Each scenario of a requirement the item adds or changes is recorded as
  judged by the delivery review, which asked whether it is shown by evidence;
  an item that changes no requirement records "none".
- **Applies the item's requirement text** in the merge, exactly as the owner
  approved it in the ask about what is wanted, by the steps above.
- **Does not wait for follow-ups.** A follow-up the work offered does not
  hold the merge. It is named in the report and put to the owner at the next
  ask about what is wanted (`rules/follow-ups.md`).
- **Prints the report**, which the agent shows the owner: that the work was
  merged on their yes; what was done, task by task, with the worker of each;
  what the delivery review and the project's check found; the ratings as
  the planner set them firm, and any raise since; the requirement text
  applied; the cost; and the follow-ups offered.

Work whose rating was raised off the simple path does not end this way: its
plan is reviewed and put to the owner, and it ends with the owner's
acceptance, like any other. Until the owner has approved that plan (the
route `plan approved` of `planning`), the delivery review and this route
are refused (`plan-not-approved`): the yes to what is wanted is not an
approval of the plan. The acceptance ask of work beyond the simple path
names the ratings and any raise.

## The end of work done in place

Work done in place (`rules/ratings.md`, "Who reviews") has no tasks, no
delivery review and no completion action. The session that made the edit
closes it from the change's folder with one route of `planning`:

    govkit route planning <name> "done in place"

`--check` runs the comparison and the look and merges nothing. The route
does this, in order, and merges nothing unless every step passes:

1. **Finds the mark and the yes.** The work must be marked as done in place
   and its place made at the owner's yes to what is wanted, whose words the
   place holds. Otherwise it refuses (`not-in-place`, `no-yes`).
2. **Compares the edit with the test.** It lists every file changed or
   added in the change's folder and refuses (`not-in-place`), naming each
   file and why, when one is under `capabilities/`, one is not on the
   project's list of files safe to edit in place, there are more than two,
   or `govkit.yaml` changes that list, the project's check or the
   publishing setting. The list is read from the default branch as it stood
   when the branch was cut. An item that holds requirement text is refused
   too (`in-place-requirement`), and a folder with no edit (`no-edit`).
3. **Runs the look named at the first look.** A command written first in
   the mark, in backticks, is run in the change's folder, with 600 seconds
   to finish; a failure refuses (`look-failed`). Any other look is the
   session's own: the route records that the session took it as made.
4. **Records the work on the change's branch,** in one commit: the edit, a
   plan that holds the item, the three ratings, the line `Path: in place:
   <the look>` and the files changed, and an approval entry that says
   `approved: what is wanted`, with the owner's words and the ask as shown.
5. **Builds the merge and runs the project's check on it,** as the route
   `accepted` does, with a completion entry that names the files, what the
   look showed, the kit's check of the files and the project's check.
6. **Merges, publishes as the policy says, ends the change's place and
   prints the report,** which the session shows the owner: that the work
   was done in place on their yes to what is wanted, with no planner and no
   reviewer; the files changed; what the look, the kit's check of the files
   and the project's check showed; the change itself, as a diff (its first
   120 lines when it is longer, with the command that shows the rest); and
   the cost.

A refusal or a failing check merges nothing, and the edit stays in the
change's folder, uncommitted. There are two ways on: correct the edit and
take the route again; or put the edit back and take the mark off (`govkit
level <name> in-place off`), which sends the work to a planner as simple
work. The mark is not taken off while the folder holds an edit
(`edit-in-folder`), so that the planner starts from the folder as it was
cut.

- **Why the refusals are the review.** No second session reads this work.
  What stands in for one is a test a command can apply, the project's
  check, and a report that puts the change itself in front of the owner; a
  revert undoes it.
- **Why a branch for two lines.** Nothing in the kit merges without a
  change branch, and an item counts as delivered when a completion entry
  merged from such a branch names it. A merge straight onto the default
  branch would have needed a second way to do both.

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
