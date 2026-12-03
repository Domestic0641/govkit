# Stakes

Shared by `planning`, which sets the stakes, and the two reviews, which act
on them.

## Two values

A plan's stakes are `low` or `high`.

- **High** when a mistake would be hard to undo, or would reach data, money,
  security or people outside the project, or when the owner says so.
- **Low** otherwise. Low is the default; high needs its reason on the
  Stakes line. The owner sees the line with the meaning and may change it.

## What the stakes decide

- **High:** the plan review and the delivery review are each independent:
  made in a fresh context that receives the work and its evidence, and no
  summary from whoever produced them.
- **Low:** each review is made in the context that holds the work.
- A review the owner asks for is independent unless they say otherwise.

## What the stakes do not decide

Models. Each role (planner, plan reviewer, executor, worker) has a default
model and reasoning level in `config/model-roles.yaml`, so no task names a
model. How difficulty should change the model is an open research question.
