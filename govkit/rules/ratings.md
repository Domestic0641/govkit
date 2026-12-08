# Rating work

Applies: pasted
Summary: Every piece of work that changes the project is rated low, middle or high for risk, openness and reach, by the session that plans it. The ratings are a first guess when planning starts and firm when the owner is asked; after the owner's yes an agent may only raise one, and only the owner lowers one. A plan beyond the simple path is first reviewed by a fresh reviewer. The planning session reviews the delivery in its own context, unless risk is high, it did the tasks itself, the mechanical check has a flag, or the change is large. The ratings also pick the profile, a model and an effort, that each role runs on. Cost alone never lowers a rating.

Shared by `planning`, which rates the work, and the two reviews and
`execute`, which act on the ratings.

## The three ratings

Each rating is low, middle or high, with one line of reason. Work that
adds, changes or removes a requirement is rated by the same questions as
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

## Who rates, and when

- **The session that plans the work rates it**, never the worker that will
  carry it out. A worker or a reviewer that finds a rating too low raises
  a finding.
- **The first look** is made when planning starts for a request. It is an
  educated guess, from the owner's intent as far as it can be surmised and
  from what the records and the follow-ups show, without reading code. It is
  marked as a first guess, and the owner is told it in one line.
- **At the ask the ratings are firm.** The parts the work affects have been
  listed, reach is rated from that list and risk from the way chosen. The
  owner sees the three ratings, a line of reason for each, and what follows
  after a yes. Their yes covers the ratings.

## Raising and lowering

- Before the owner's yes the planner sets each rating as the facts show.
- After it, a fact that shows a rating is too low raises it: the agent
  raises the rating and records why, what the higher rating calls for is
  done before the work goes on, and the owner is told at the next ask or
  report.
- A rating that looks too high stays. The agent says so and why, and only
  the owner lowers it.
- That the work would be cheaper is never a reason for a lower rating.
- The owner may set any rating with a word, at any time. It is changed at
  once, their words are recorded with it, and nothing already approved is
  approved again.
- The owner may say that a piece of work takes the simple path. It does,
  for the scope they name; their words are recorded as the reason for the
  path, and the ratings stay as they were rated.

`govkit level` records each of these.

## Who reviews

Work rated low for risk and for openness, and low or middle for reach, is
simple work. It takes the simple path: one ask, no review of the plan, a
review of the delivery, and a report at the end. All other work is beyond
the simple path.

- **Simple work** has no plan review. The owner sees its tasks in the one
  ask, and the delivery review reads the result against them.
- **A plan beyond the simple path** is reviewed by a fresh reviewer at the
  first plan review. When openness is middle or high the reviewer also
  judges whether the research is enough and whether a better way exists.
- A plan with over half its meaning replaced is new: its review is a first
  review.
- After a revised meaning the owner approved, the planner checks the
  revision in its own context against the findings that caused it: the
  approval entry's `re-check` line says `in context:` and which findings.
  It says `fresh reviewer:` and why only when over half the meaning is
  replaced or the revision goes beyond what the findings asked. The ask
  says which and why, and the owner may change it with a word.
- **A raised rating** brings what it calls for before more is built. Work
  that no longer fits the simple path has its plan reviewed by a fresh
  reviewer, and the owner accepts it at the end. Openness raised to middle
  or high after the plan review passed has the plan checked again on the
  two questions above. Risk raised to high has a fresh session review the
  delivery. A raise that calls for a stronger planner than the session at
  work has that session stop and ask the owner ("Who runs on what").

**The delivery review** is made by the planning session in its own context.
A fresh session makes it when the work's risk is rated high, when the
planning session carried out the tasks itself (the evidence says "this
session"), when the mechanical check of the delivery (`govkit
deliver-check`) has any flag, or when the change is over
`review.fresh_delivery_over_lines` changed lines (`govkit.yaml`, default 400).
Once a fresh session has reviewed the delivery, the planning session reviews
what changed since, whatever else applies, unless that is more than half of
the delivered lines: then it is fresh again. A fresh reviewer runs on the
planner's profile, and never under the strong planner ("Who runs on
what"). The owner may ask for a fresh review at any time, and
may say in a word that the planner reviews in context what needed a fresh
reviewer; the entry records the words.

Neither review runs tests. The reviewer judges a proof's size by reading it,
and the mechanical check is the proof of record (`standards/testing.md`).

A **small, bounded, low-risk edit** is work small enough to do and check in
one pass, confined to named lines or files, whose mistake would be easy to
see and undo and would reach no data, money, security or outside people.
A task is done by a fresh worker by default. It is done in the planning
session only when it is such an edit and cheaper to do in place. The test is
what it costs in money and in the planning session's context: will the tasks
crowd that context, or is starting a worker for one small correction
wasteful. A task kept here says why it is small enough on its Where line.

## What independent means

The review is made in a fresh context that receives the work and its
evidence, and no summary from whoever produced them. It is handed over to
a fresh session (`govkit hand --unit plan-review` or `--unit
delivery-review`; the route that makes a fresh review due starts it), and
the reviewer's entry comes back by itself: the session that handed it over
does not wait for it, and files the entry when the host says the reviewer
has ended. Only on a host that cannot wake a session is it waited for (`--wait`).
The entry is committed as the reviewer wrote it; the action decides the
route from it. A plan reviewer is told the ratings with their reasons.

## A plan from before the ratings

A plan that holds a `Review:` line and no ratings is read as it was
approved. Its level is `check`, `review` or `challenge`, each adding to the
one below: a check is made in the planner's own context, a review or a
challenge by a fresh reviewer at the first plan review. The owner may change
the level with a word; the planner may raise it; only the owner lowers it.

## Who runs on what

A profile is a model and an effort. The kit names six, weakest to
strongest: cheap executor, executor, normal planner, strong planner, normal
architect, strong architect. The ratings pick the profile each role runs
on, by the profile they call for and not by the model the planning session
happens to be on. A model the owner names for a role wins over the pick.

- **The planner** follows openness and reach only: the normal planner when
  both are low, or one is middle and the other low; the strong architect
  when both are high; the strong planner otherwise. Risk does not move it.
  One planner writes the plan. For work beyond simple the kit starts it on
  this profile at the owner's yes to what is wanted, and it owns the change
  from then on; the main session that took the request writes what is
  wanted, and plans only simple work.
- **The plan's reviewer** is the strong planner for a normal planner's
  plan and the strong architect for every other plan. No plan is reviewed
  at low effort.
- **A fresh reviewer of the delivery** runs on the planner's profile, and
  on the strong planner when the planner is the normal planner: a review at
  low effort misses too much.
- **A task** runs on the executor, unless its `Profile:` line in the plan
  names another profile with a reason: the cheap executor for small
  mechanical work whose proof a command runs, the normal planner for work
  that needs judgment, any other profile for the reason the line gives.
  Research runs on the executor.
- **Work with no ratings** (a plan from before them, research before the
  first look) runs on fixed profiles: the strong planner, the strong
  architect for the plan review, the executor.

**The session that writes the plan** is compared with the planner's
profile: a planner from its start, and a main session from the first look on
when the work is simple or the host cannot start a session. A main session
whose change goes to a planner is not compared with the planner's profile, at
the yes to what is wanted or before it.
A session counts as at least a profile when it runs that profile's
model at that profile's effort or a higher one; a session whose model no
profile names counts as weaker, and one whose model cannot be read is told
the profile called for and is not stopped.

- **On a weaker profile** it stops and asks the owner: change the session's
  own model, which is recommended because the session keeps what it has
  learned; hand the planning to a new session on the profile called for; or
  carry on. Their answer is recorded with their words and holds for the
  profile called for when they gave it.
- **On a stronger profile** it carries on, and at its next ask offers the
  owner the cheaper planner, by the same two ways.

The models and efforts behind the six names, and how the owner sets them or
names a model for a role, are in `docs/hand-over.md`, "Models"; the reasons
for the pick are in `docs/ratings-policy.md`.
