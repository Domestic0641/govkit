# Review depth

Applies: pasted
Summary: Weigh the stakes, the difficulty and the value of a second opinion to pick how deep each review goes: Verification, Focused, Deep or Adversarial. From Focused up, a fresh reviewer makes the first review. Cost is one factor, never the only one.

Shared by `planning`, which sets the depths, and the two reviews and
`execute`, which act on them.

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

## The four depths

- **Verification.** Narrow, reversible, directly provable work. Confirm it
  does what it says.
- **Focused.** Bounded risks, assumptions or alternatives. Challenge those.
- **Deep.** Consequential interactions, uncertainty or several credible
  approaches. Probe the premises, the coupling and the alternatives. Say
  whether a simpler or better way reaches the same outcome, and write the
  alternatives under Findings: as notes, or as open lines when they should
  change the work.
- **Adversarial.** High-risk, hard to reverse, complex or rich in
  alternatives. Challenge the premise itself and look for the counterexample.
  Give alternatives as Deep does.

## Who reviews

- **Verification** is done in the planner's own context.
- **Focused, Deep and Adversarial** are done by a fresh reviewer at the
  first plan review and at the first delivery review.
- The depth is settled separately for the plan and for the delivery. A plan
  is mostly judgment; a delivery is mostly "does it do what the plan says".
- A re-review of corrections is made in the planner's context. A plan with
  over half its meaning replaced is new: its review is a first review.
- After a revised meaning, the planner writes on the approval entry's
  `re-check` line either `in context:` and why the revision is a small,
  bounded, low-risk edit, or `fresh reviewer`. Only the first lets the
  re-review be made in context.

A **small, bounded, low-risk edit** is work small enough to do and check in
one pass, confined to named lines or files, whose mistake would be easy to
see and undo and would reach no data, money, security or outside people.
Each task is done by a fresh worker unless it is such an edit; a task kept
here says so on its Where line.

## The decision

The planner writes the depths on the plan's Review line, and under Why one
or two plain lines naming the factors that decided them. The owner sees
them in what they approve and may overrule them with a word. A plan review
that finds a depth too light raises a finding.

## What independent means

The review is made in a fresh context that receives the work and its
evidence, and no summary from whoever produced them. The review action
hands it over with `govkit hand --unit plan-review` or `--unit
delivery-review` with `--wait`, which brings the reviewer's entry back. It
is committed as the reviewer wrote it; the action decides the route from
it. The reviewer is told its depth.

## What this does not decide

Models. Each role (planner, plan reviewer, executor, worker) has a default
model and reasoning level in `config/model-roles.yaml`, so no task names a
model. How stakes and difficulty should change the model is an open
research question.
