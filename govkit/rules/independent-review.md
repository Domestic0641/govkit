# Independent review

Applies: pasted
Summary: A first review is made by a fresh worker, and so is the work, unless the change is a small, bounded, low-risk edit; a re-review of corrections is made in the planner's context.

Shared by `planning`, which decides whether a change is a small, bounded,
low-risk edit, and the two reviews and `execute`, which act on it.

## The default

The first plan review and the first delivery review are each made by a
fresh worker, and each task is done by one. Only a small, bounded,
low-risk edit, and a re-review of corrections, is done or reviewed in the
planner's own context. A plan with over half its meaning replaced is new:
its review is a first review.

After a revised meaning, the planner writes on the approval entry's
`re-check` line either `in context:` and why the revision is a small,
bounded, low-risk edit, or `fresh reviewer`. Only the first lets the re-review
be made in context.

A **small, bounded, low-risk edit** is work small enough to do and check in
one pass, confined to named lines or files, whose mistake would be easy to
see and undo and would reach no data, money, security or outside people.

The plan's Independent review line reads "yes" by default and needs no
reason. A "no" needs its reason: why the change is a small, bounded,
low-risk edit. The owner sees the line with the meaning and may change it.
A task kept here says the same on its Where line.

## What independent means

The review is made in a fresh context that receives the work and its
evidence, and no summary from whoever produced them. The review action
hands it over with `govkit hand --unit plan-review` or `--unit
delivery-review`, and `govkit hand wait` brings the reviewer's entry back. It
is committed as the reviewer wrote it; the action decides the route from
it.

## What this does not decide

Models. Each role (planner, plan reviewer, executor, worker) has a default
model and reasoning level in `config/model-roles.yaml`, so no task names a
model. How stakes and difficulty should change the model is an open
research question.
