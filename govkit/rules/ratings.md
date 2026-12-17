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

Two stakes anchors hold whatever the answers:

- Rate risk middle or high when changing agent-facing instructions, review/approval sequencing, or core gates, or when weakening a check or guard.
- Rate risk high when work cannot be undone, or a mistake could affect other people, other projects, live data, money, or anything published.

**Openness.** Rate the problem as the owner brings it: low when it allows
one obvious answer, middle when it allows a few, high when it allows many
or the problem itself is still to be defined. Choosing an answer does not
lower it.

**Reach.** Count, from the plan's list of parts affected, the parts the
work touches that are in use and depend on each other: low for one part,
middle for a few or for one part that others depend on, high for many or
for a part that everything uses. Removing what nothing uses adds no reach.

Rate what starts before Gate 0; make it firm in `# Plan` from Parts affected and approach. A worker or reviewer flags a rating that is too low. Only the owner lowers a rating or overrides a gate. Use `govkit level` to record ratings or overrides.

A fresh reviewer receives the work and its evidence, without the author's summary. The owner can name a fresh or in-context delivery reviewer; record their words.

An approved revision is checked against the findings that led to it, with a fresh review for a revision beyond those findings or replacement of over half the meaning; record the choice and reason at approval. The ask says which and why, and the owner may change it with a word.

A small, bounded, low-risk edit can be done and checked in one pass, on named lines or files, with mistakes easy to see and undo and no effect on data, money, security or outside people. Keep a task with the planner only if it meets that test and costs less there; explain the choice on its Where line.

## Who runs on what

A profile is a model and an effort. See `govkit models`. Default tasks to `executor`; use `strong-executor` only with a stated reason.
