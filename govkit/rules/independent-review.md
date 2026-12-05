# Review level

Applies: pasted
Summary: Weigh the stakes, the difficulty and the value of a second opinion to pick how the plan is reviewed: a check, a review or a challenge. From review up, a fresh reviewer makes the first plan review; a delivery review needs one when its mechanical check has a flag or the level asks, and it is new. Cost is one factor, never the only one.

Shared by `planning`, which sets the level, and the two reviews and
`execute`, which act on it.

## What to weigh

Weigh all of these. None decides alone: cost was never the only factor.

Toward a deeper or independent review:

- What could break, and how badly.
- How hard a mistake would be to notice later.
- How hard it is to undo.
- How new or unfamiliar the ground is.
- How much the author is judging its own design.
- How many files and places are touched.
- How much judgment and nuance the work needs: black and white, or
  trade-offs and wording that carries meaning.
- How much a second opinion could add: one right answer, or several
  credible approaches.

Toward a lighter one:

- Cost and time. A fresh review costs about one to three dollars and a few
  minutes.
- Small size.
- What already checks it: tests that would catch the mistake, the owner's
  own eyes at acceptance.

## The three levels

Check, review and challenge: each does what the one below it does and adds
to it. The sections of the plan-review entry say what each level asks.

## Who reviews

- A **check** is done in the planner's own context.
- A **review** or a **challenge** is done by a fresh reviewer at the first
  plan review.
- A re-review of corrections is made in the planner's context. A plan with
  over half its meaning replaced is new: its review is a first review.
- After a revised meaning, the planner writes on the approval entry's
  `re-check` line either `in context:` and why the revision is a small,
  bounded, low-risk edit, or `fresh reviewer`. Only the first lets the
  re-review be made in context.

A **delivery review** has no level of its own. A fresh reviewer makes it
when the mechanical check of the delivery (`govkit deliver-check`) has any
flag or the plan's level is review or challenge, and this is the change's
first delivery review or the delivery is substantially new: over half of the
lines the last delivery review saw were changed again. Otherwise the planner
makes it in its own context, in the same entry. A correction after a delivery
review is re-checked by the planner. The owner may raise it at any time, and
may say in a word that the planner reviews in context what needed a fresh
reviewer; the entry records the words.

A **small, bounded, low-risk edit** is work small enough to do and check in
one pass, confined to named lines or files, whose mistake would be easy to
see and undo and would reach no data, money, security or outside people.
A task is done by a fresh worker by default. It is done in the planning
session only when it is such an edit and cheaper to do in place. The test is
what it costs in money and in the planning session's context: will the tasks
crowd that context, or is starting a worker for one small correction
wasteful. A task kept here says why it is small enough on its Where line.

## The decision

The planner writes the level on the plan's Review line, and under Why one
or two plain lines naming the factors that decided it. The owner sees them
in what they approve. They may change the level with a word, at any stop,
with no new approval of the Meaning and no extra review round. The planner
may raise the level on its own; only the owner lowers it. A plan review
that finds a level too light raises a finding.

## What independent means

The review is made in a fresh context that receives the work and its
evidence, and no summary from whoever produced them. The review action
hands it over with `govkit hand --unit plan-review` or `--unit
delivery-review` with `--wait`, which brings the reviewer's entry back. It
is committed as the reviewer wrote it; the action decides the route from
it. The reviewer is told its level.

## What this does not decide

Models. Each role (planner, plan reviewer, executor, worker) has a default
model and reasoning level in `config/model-roles.yaml`, so no task names a
model. How stakes and difficulty should change the model is an open
research question.
