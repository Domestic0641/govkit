# Recovery

Use this standard whenever an attempt fails during authorized work. Most
failures are ordinary: a failing test or fixture, a build, tool or environment
error, or a run against a real system that did not work. Controlled scored
experiments are one specialist case; the testing standard's [experiment
recovery rules](testing-and-evidence.md#5-recover-only-within-approved-limits)
add their integrity rules on top of this standard. The [shared workflow
rules](workflow-rules.md#recover-proportionately) summarize this standard and
treat its escalation as a stop.

Keep correcting while correction is working, and escalate as soon as it is
not.

## Correct when the result is unchanged

A correction may proceed only within the receiving workflow's existing scope
and permissions. It must preserve the approved result or claim, required
behavior, success and failure conditions, effect targets and limits, and
material risk.

During implementation, this permits fixing implementation, tests or fixtures to
achieve the approved result. During a run that deliberately holds a subject or
condition fixed, preserve those fixed items, including applicable prompts or
inputs, code or skills under test, models, tools and comparisons. Do not change
a fixed subject or condition to improve an observed result.

Establish the cause before making a correction. Safe authorized inspection may
continue to identify it; an unknown cause does not justify another attempted
run. Setup the work does not test is correctable only when the correction
preserves these boundaries and its effects are already authorized.

Make the permitted correction, repeat affected checks, record the change and
reason, and preserve the failed run unchanged. This standard grants no mutation
or effect permission and does not override a workflow-specific stop or retry
prohibition.

## Give each retry a new reason

Before trying again, state the cause you now believe, what you changed, and why
the result should now differ. Do not repeat a correction already tried. An
intermittent failure counts as a cause only when it is named and checked, such
as a service outage confirmed to have ended.

## Prefer fast loops

Use the fastest faithful check available, such as a focused test, dry run, or
local or smaller-scope run. When such a check can exercise the correction,
confirm it before repeating a slow, expensive or risky run.

If no smaller check can faithfully confirm the correction, record why,
establish the known cause and expected difference from available evidence, and
use only an already-authorized bounded run for confirmation. Do not repeat a
slow run merely to search for a cause.

Consider a faster check when reaching the first failure is costly. Build one
only when it is faithful, proportionate and within scope; otherwise use the
existing escalation route if no permitted confirmation remains.

## Stop when correction stops working

Stop the affected work and escalate when:

- the same failure returns after a correction aimed at it; or
- two consecutive corrections leave the failure at the same point.

A failure that moves further, such as setup passing and a later step failing,
is recovery progress. A numeric allowance never postpones an earlier stop.
Sunk effort is never a reason to continue.

## Limit retries where cost, time or effects are real

For a live, paid, external, shared-system or long-running run, the default
recovery allowance is at most 2 additional attempts after the original attempt.
Count every retry, replacement, continuation, redrive or successor in that same
recovery sequence. A new run or generation identity does not reset the
allowance.

The sequence stays within approved cumulative run, spend, effect and
wall-clock limits. State the wall-clock deadline or duration and its starting
point; it covers the original attempt and its recovery, not a fresh duration
for each successor. Stop before another attempt when any limit is exhausted.

A plan may set a lower allowance, including zero, for a named risk, such as a
high cost or long duration per run, an irreversible effect, a shared production
system, privacy or safety exposure, or the integrity of a controlled scored
comparison. It may set a higher allowance only when justified and approved by
the owner. The default allowance never authorizes effects or resources beyond an
existing grant. Cheap, fast local loops need no numeric allowance; the other
recovery rules still apply.

## Escalate anything else

Stop before another attempt and escalate along the receiving workflow's
route when a correction would change
anything a correction must preserve, including a fixed subject or condition,
responds to an unwelcome result rather than a cause, has an unknown cause, or
needs effects beyond current approval, or when privacy, permission, safety or
containment fails. Continue other independent authorized work.

The route is the workflow's own. Change Execute escalates to Plan Review
Stage 2. Plan Review escalates to the owner only when the fix would change
protected plan meaning, including the effect envelope, or a true blocker
remains after its correction cycles. Execute stops a privacy, permission,
safety or containment failure at once and escalates it to Plan Review, which
decides whether it goes to the owner. A workflow without
its own route asks the owner.

When escalating, report what failed, each correction tried and its result, the
best current explanation, the options, and a recommendation.

## Plan recovery permissively

When a plan proposes runs that touch real systems, cost money or take a long
time, its recovery terms name what each run holds fixed, its recovery allowance
and its time limit, and freeze nothing else. Where practical, plan a fast check
that can catch setup problems before the slow run. Set limits from real risk. Do
not write terms that leave a reasonable attempt no way to recover from an
ordinary setup slip. Specialist methods, such as controlled experiments, may add
integrity rules but do not replace this standard.
