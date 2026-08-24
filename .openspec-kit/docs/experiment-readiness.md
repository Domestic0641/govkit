# Check whether an experiment is ready

Use this guide after you have decided that an experiment may be worth the time
and effort. It helps you answer a practical question: **Can we trust the result
enough to use it?**

This guide does not authorize an experiment. It does not authorize data
collection, tool calls, or access to private information. Get those permissions
separately before you begin.

## Start with a result that could change your decision

Imagine that a team wants to know whether a new review prompt improves issue
triage.

Before building any test tools, the team defines two measures:

- `correctly_triaged` says whether one issue was classified correctly. The
  answer comes from an answer key prepared independently of the experiment.
- `accuracy_percent` is the percentage of tested issues that were classified
  correctly:

  `100 × correctly triaged issues ÷ all accepted test issues`

The team also decides what result would matter. In this example, an improvement
of at least five percentage points would justify more adoption work. If no
possible result would change the team's decision, the experiment is not useful
and should not run.

## Before building: make sure the essentials exist

Confirm these items before building the test:

- the independent answer key;
- permission to use the selected issues and keep the necessary evidence;
- the fixed list of issues that will be tested; and
- the five-point decision threshold.

Stop here if any required item is missing. Do not build first and hope to settle
these questions later.

## Before scoring: prove the whole checking path works

The result passes through several checks:

1. A validator confirms that the response has the expected fields and value
   types.
2. If an adapter changes the response format, it is trusted only for the fields
   it actually checks.
3. The answer key determines whether each response is correct.
4. The calculation turns those yes-or-no judgments into `accuracy_percent`.
5. A checked scorer applies the five-point decision rule.
6. A final check admits only a complete, valid result into the summary.

Test this whole path with answers whose correct outcomes were prepared
independently. Include a correct response and representative failures such as:

- malformed data;
- a value with the wrong type;
- missing or unexpected fields;
- fields that contradict one another;
- a wrong percentage calculation;
- a comparison where either the control result or the treatment result is
  missing; and
- a run that ended in a failed state.

Stop before scoring if any part of the path is missing or fails its known-answer
checks.

## Keep enough evidence to check the calculation

A calculated result must remain connected to the observations used to produce
it. For each issue in this example, keep the smallest privacy-safe record that
shows:

- which permitted test issue was scored;
- what the answer key said;
- how the response was classified; and
- how that classification contributed to `accuracy_percent`.

If privacy rules allow only a sanitized count, use it only when the count still
lets a reviewer check the calculation and the claim. Otherwise, do not use that
measure in the comparison.

Do not keep raw transcripts, credentials, personal information, private paths,
or unrelated logs merely to prove where a number came from.

## Do not replace checked scoring with a manual judgment

Only the checked scorer may decide whether the final comparison passes its
rule. Suppose a person notices that the scorer forgot the five-point threshold.
They cannot apply it by hand and call the result valid. Stop, correct the setup,
and repeat the required checks before sending responses for scoring.

## Say what runtime setting you actually know

Keep these three facts separate:

- **Requested:** What the caller asked the test system to use.
- **Selected:** What the test system says it selected.
- **Observed:** What an independent signal shows was actually used.

Sometimes the actual model cannot be observed. What happens next depends on the
claim:

- If the claim is only about whether the prompt route works, record that the
  actual model is unknown as a limitation. The route test may continue.
- If the claim says that one particular model produced the result, stop. That
  claim needs independent evidence of the model that actually ran.

Permission to observe a setting is not the observation itself. A waiver is not
proof either. Permission helps only when the planned observation then occurs.

## Keep each run fixed

Once all checks pass, freeze the test tools, inputs, assignments, scoring rules,
stop rules, and any recovery rule. Record each assignment before sending it.
The standards call this fixed set of work a **generation**.

Each generation ends with exactly one status:

- `complete`: every required result passed the checks and may support the
  planned comparison;
- `invalid`: a technical problem means the comparison cannot be interpreted;
  or
- `failed-safety`: a privacy or permission rule failed, or the experiment could
  affect systems or data outside its approved limits.

Never edit or rescore an invalid or safety-failed generation. Set aside any
summary produced by broken software and do not present it as a result. You may
still keep a narrower technical observation when it is valid on its own—for
example, evidence that the validator correctly rejected malformed data.

## Repair only the exact failure the plan allows

A plan may allow no retry at all. If it does allow one, it must name:

- the exact failure that is eligible;
- the one repair allowed for that failure;
- the checks that must be repeated;
- the maximum number of new, separately identified retry runs;
- total time, effort, privacy, and safety limits; and
- the condition that ends recovery.

For example, the plan might allow one successor after a named parser timeout.
A successor is a new, separately identified retry run. The only permitted
repair is to increase that timeout, then repeat the checks that confirm the
response can be read and sent through the intended prompt path. The failed
generation remains unchanged.

Stop and ask the owner for a new decision and reviewed plan when:

- the cause is still unknown;
- the proposed repair is not the exact approved repair;
- privacy or permission failed, or a safety boundary could not prevent effects
  outside the approved systems or data;
- the observed result is being used to redesign the experiment;
- the repair would change the question, measure, comparison, test subjects,
  scoring, permissions, privacy boundary, external effects, or material risk;
  or
- the work would exceed an approved time or effort limit.

Do not invent a new repair because an unexpected failure or result appeared.
That requires a new owner decision and reviewed plan. A list of common failure
examples does not authorize a repair for a new failure.

## What the Governance Kit provides

The Governance Kit repository includes maintenance-only fixtures that test
these rules. They are examples for maintaining the kit. They are not an
installed experiment runner, API, response format, telemetry service, or
transcript store.

Build only the checks needed for the specific claim and its important risks.
