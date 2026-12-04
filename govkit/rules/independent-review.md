# Independent review

Applies: pasted
Summary: A review is independent when the stakes are high or the plan depends on judgment. Otherwise it is made in the context that holds the work.

Shared by `planning`, which decides whether a plan needs independent
review, and the two reviews, which act on it.

## When a review is independent

The plan review and the delivery review are each independent when either
holds:

- **High stakes.** A mistake would be hard to undo, or would reach data,
  money, security or people outside the project.
- **Depends on judgment.** The plan is highly ambiguous or complex: its
  quality rests on the judgment of the model that wrote it, and a second
  opinion would be valuable.

Otherwise each review is made in the context that holds the work. That is
the default. A "yes" needs its reason on the plan's Independent review
line, which the owner sees with the meaning and may change. A review the
owner asks for is independent unless they say otherwise.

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
