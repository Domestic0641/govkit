# Rating work

Applies: pasted
Summary: Every piece of work that changes the project is rated low, middle or high for risk, openness and reach.

## The three ratings

Work that adds, changes or removes a requirement is rated by the same questions as
any other work, asked of what that requirement governs.

**Risk.** Answer three questions. The worst answer is the rating.

- Can the work be undone? Low when reverting it undoes all of it.
- Would a mistake be noticed at once? Low when a check or the first use
  would show it.
- How much do the project's objectives stand to gain or lose on the work
  being done well? Low when little rides on it.

Two floors hold whatever the answers:

- Work that weakens or removes a check or a guard is at least middle.
- Work that cannot be undone, or whose mistake would affect other people,
  other projects, live data, money or anything published, is high.

**Openness.** Rate the problem as the owner brings it: low when it allows
one obvious answer, middle when it allows a few, high when it allows many
or the problem itself is still to be defined. Choosing an answer does not
lower it.

**Reach.** Count, from the plan's list of parts affected, the parts the
work touches that are in use and depend on each other: low for one part,
middle for a few or for one part that others depend on, high for many or
for a part that everything uses. Removing what nothing uses adds no reach.

Phase 1 rates what starts now; Phase 2 makes the ratings firm from the parts and approach. A worker or reviewer who finds a rating too low raises a finding. After approval, raise a rating when facts warrant it; meet the higher rating before building more and tell the owner at the next ask or report. Only the owner lowers it. The yes to simple work does not approve a plan outside its item. Use `govkit level` for changes to ratings or path.

A fresh reviewer receives the work and its evidence, without the author's summary. The owner can name a fresh or in-context delivery reviewer; record their words.

An approved revision is checked against the findings that led to it, with a fresh review for a revision beyond those findings or replacement of over half the meaning; record the choice and reason at approval. The ask says which and why, and the owner may change it with a word.

Work done in place is simple work rated low on all three and marked at the end of Phase 1 because the whole of it is an edit to wording or to the value of a setting, in one or two files on the project's list of files safe to edit in place, that changes no requirement.

A small, bounded, low-risk edit can be done and checked in one pass, on named lines or files, with mistakes easy to see and undo and no effect on data, money, security or outside people. Keep a task with the planner only if it meets that test and costs less there; explain the choice on its Where line.

## Who runs on what

A profile is a model and an effort. Use `govkit models` for the configured profiles. Use a cheap executor only for a small mechanical task with a command-run proof. A stronger planning session offers the cheaper profile at the next owner ask; a weaker one stops for the owner's choice as the kit says.
