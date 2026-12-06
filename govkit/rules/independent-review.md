# Review level

Applies: pasted
Summary: Weigh the stakes, the difficulty and the value of a second opinion to pick how the plan is reviewed: a check, a review or a challenge. From review up, a fresh reviewer makes the first plan review. The planning session reviews the delivery in its own context, unless it did the tasks itself, the mechanical check has a flag, or the change is large. Cost is one factor, never the only one.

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
- A plan with over half its meaning replaced is new: its review is a first
  review.
- After a revised meaning the owner approved, the planner checks the
  revision in its own context against the findings that caused it: the
  approval entry's `re-check` line says `in context:` and which findings.
  It says `fresh reviewer:` and why only when over half the meaning is
  replaced or the revision goes beyond what the findings asked. The ask
  says which and why, and the owner may change it with a word.

A **delivery review** has no level of its own, and how the plan was reviewed
does not decide it. The planning session makes it in its own context. A fresh
session makes it when the planning session carried out the tasks itself (the
evidence says "this session"), when the mechanical check of the delivery
(`govkit deliver-check`) has any flag, or when the change is over
`review.fresh_delivery_over_lines` changed lines (`govkit.yaml`, default 400).
Once a fresh session has reviewed the delivery, the planning session reviews
what changed since, whatever else applies, unless that is more than half of
the delivered lines: then it is fresh again. A fresh reviewer runs on the
planner's model. The owner may raise it at any time, and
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

Models. Each role (planner, plan reviewer, delivery reviewer, executor, worker) has a default
model and reasoning level in `config/model-roles.yaml`, so no task names a
model. The owner chooses them per role, at four levels above the kit's
defaults: the host, the project, one change and one hand-over, the narrowest
winning (`docs/hand-over.md`, "Models"; the capability `model-selection`).
How stakes and difficulty should change the model, so that the choice is made
by the work and not by the owner, is still an open research question.
