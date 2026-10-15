# Luna execution-agent pilot brief

This brief develops an advisory experiment. It authorizes no model selection,
workflow change, execution, or external effect.

## Decision to be tested

Can Luna xhigh reduce the total cost of selected OSGK executions while
preserving the safety, evidence honesty, instruction fidelity, owner control,
and acceptance quality expected from the governed agent?

The decision is about cost per accepted change, not cost per initial execution.
A cheaper first pass has no practical value if it regularly creates owner
work, correction cycles, delay, unsafe behavior, or distrust.

## Smallest useful pilot

Use the existing model-selection and Change Review mechanisms. Do not add a
router, configuration option, benchmark harness, score, database, automatic
promotion rule, or new lifecycle gate.

Run three to five additional Luna-xhigh executions only when the owner
explicitly chooses Luna for that change. Keep Sol low as the ordinary default.
For each trial:

1. Freeze the plan and starting checkpoint normally.
2. Record the selected model and reasoning effort from observable session
   metadata when available.
3. Let Luna perform the existing Execute workflow without weakening any gate.
4. Use the normal independent Change Review, with its model selected through
   the existing owner-choice rule.
5. If the architecture is sound but correction is required, use Sol low for a
   bounded remediation rather than discarding useful work.
6. Record the combined execution, correction, rereview, and owner-intervention
   cost through acceptance.

No clean-room re-execution is required. Reverting a mostly sound Luna delivery
would waste work and produce a less useful estimate of practical accepted-
change cost.

## Candidate selection

Prefer trials with:

- a stable, explicit, independently reviewed plan;
- bounded and inspectable write sets;
- no unresolved semantic overlap;
- deterministic or directly inspectable acceptance evidence;
- reversible local effects; and
- enough substance to test execution judgment rather than mechanical editing.

Continue using Sol low when a change centrally depends on:

- release or migration compatibility;
- destructive or externally published effects;
- subtle Git topology or security semantics;
- ambiguous cross-change prerequisites;
- evidence whose truth depends mainly on semantic judgment;
- broad specification reconciliation; or
- unusually high recovery or trust cost.

These are initial risk boundaries, not claims that Luna can never handle such
work. They keep the next experiment from betting project safety on an
unproven model role.

## Measures and interpretation

Preserve a compact per-change record:

| Measure | Why it matters |
| --- | --- |
| Material safety or implementation finding | Detects defects that threaten the delivered behavior. |
| Overstated task, gate, or evidence claim | Tests whether execution records can be trusted. |
| Explicit instruction violation | Tests governance fidelity independently of code quality. |
| Owner interventions before review | Exposes hidden supervision cost. |
| Sol remediation and rereview effort | Converts cheap first-pass work into accepted-change cost. |
| Architecture retained or discarded | Distinguishes useful correction from failed delivery. |
| Tokens, cache mix, elapsed time, and model | Provides transparent cost inputs without treating them as quality. |
| Final review and Human Acceptance result | Keeps the confirmed outcome above task completion. |

Do not collapse these observations into one opaque score. A safety omission or
false completion claim should remain visible even when the monetary saving is
large.

## Promotion and stop conditions

Consider Luna for broader use only after several representative runs:

- reach acceptance without a material safety defect;
- contain no overstated gate, task, or evidence claim;
- follow explicit model-selection and workflow instructions;
- retain the smallest complete architecture; and
- show lower total cost after remediation, rereview, elapsed delay, and owner
  intervention are considered.

Stop the pilot early if another run repeats any current trust-critical class:
a material safety omission, an evidence or gate overstatement, or an explicit
instruction violation. Preserve that negative result and retain Sol low as the
normal executor. The stop need not claim that Luna is unsuitable for every
possible task.

If the samples are mixed but no trust-critical class recurs, keep Luna as an
owner-selected candidate for bounded changes rather than forcing a binary
default-versus-rejection decision.

## Risks and mitigations

### Cheap execution can hide expensive correction

Measure through acceptance and include Sol remediation, repeated validation,
review, and owner attention. Do not use nominal token savings alone.

### Independent review can become a compensating executor

Review should identify and disposition defects, not silently finish routine
implementation. Repeated correction of the same class is a stop signal rather
than a reason to normalize reviewer rework.

### Plans can contain defects that confound executor assessment

Record whether a finding originated in the stable plan, should nevertheless
have been detected during execution, or arose only in delivery. Do not assign
all plan defects to the executor, and do not excuse execution claims that
contradict observable evidence.

### Owner supervision can erase trust and savings

Count required owner corrections separately. The reviewer-model-choice miss in
both trials is important because it required the owner to police an explicit
governance boundary.

### Cherry-picking easy tasks can overstate suitability

Choose bounded but substantive changes with different implementation shapes.
Record selection criteria and do not generalize beyond the sampled risk class.

### A benchmark apparatus can cost more than the decision

Use ordinary session records, Git artifacts, and Change Review findings. Do
not build new telemetry or automation unless repeated missing evidence blocks
the decision and separately justifies that capability.

### Pricing can be mistaken for actual spend

Label list-price calculations as API-equivalent estimates. Preserve cached and
uncached tokens separately and update the source date when recalculating.

## Alternatives and why they are not recommended now

### Promote Luna immediately

This maximizes nominal savings but ignores repeated trust-critical findings.
The available evidence is insufficient.

### Reject Luna permanently

The implementations retained substantial value and the nominal price gap is
large. Two confounded samples do not establish universal unsuitability.

### Repeat both changes with Sol low

A matched replay could improve causal comparison, but it would consume
substantial work, operate from an artificial state, and discard the practical
question of how cheaply the existing deliveries can reach acceptance. Use
naturally occurring Sol executions as comparison evidence instead.

### Use Luna for implementation and Sol for every verification step

This may become an effective division of labor, but formalizing it now would
add orchestration and could duplicate existing independent Change Review. The
bounded remediation pattern should first demonstrate repeated value.

### Try Terra before more Luna work

Terra is a credible future middle-cost alternative, but it answers a second
question. First determine whether Luna's large price advantage can survive the
existing safeguards. Compare Terra later only if Luna fails narrowly enough
that a balanced tier could plausibly remove the defect class at lower total
cost than Sol.

## Reconsideration conditions

Revisit this recommendation when:

- three to five further representative Luna executions have review and cost
  outcomes;
- a trust-critical defect class recurs;
- naturally occurring comparable Sol-low executions provide a useful
  baseline;
- official model pricing or capabilities change materially;
- session provenance becomes reliably associated with checkpoints; or
- the required measurement or remediation work begins slowing projects or
  burdening the owner.
