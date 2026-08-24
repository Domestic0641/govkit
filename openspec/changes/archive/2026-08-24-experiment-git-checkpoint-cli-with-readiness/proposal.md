## Why

Roadmap Item 3 tested whether a read-only Git checkpoint preview CLI reduced
agent-visible work enough to justify retention. Generations v1 and v2 were
invalid. Owner-authorized generation-v3 completed safely and correctly, but its
admitted comparison was `contradicted`: treatment and control each used one
agent-visible tool interaction in all four pairs, so the required work reduction
did not occur.

The reviewed plan requires every non-supported result to remove the CLI/test,
withdraw the delta, preserve evidence, and reach reviewed removal before Human
Acceptance 1.

## What Changes

- Remove `scripts/git-checkpoint-create-preview.mjs` and its focused test.
- Withdraw the experimental delta and set `skip_specs: true`.
- Preserve qualification, setup-v2/v3, all assignments and raw results, the
  valid contradicted comparison, safety evidence, waivers, and limitations.
- Prove no accepted, installed, advertised, or distributed capability remains.

## Capabilities

### New Capabilities

None. The experiment did not earn retention.

### Modified Capabilities

None.

## Impact

This is behavior-preserving terminal cleanup. It changes no accepted checkpoint
behavior, installed Kit surface, distribution, roadmap strategy, other change,
or external system. Item 3 remains Active through review and acceptance.

## Evidence and Acceptance Plan

### Automated Evidence 1: The final experimental result remains attributable

- **Check:** Inspect all generations, setup identities, complete `28 / 28`
  ledger, v3 comparison, safety, telemetry, waivers, and limitations.
- **Expected result:** V3 remains complete and contradicted; v1/v2 remain
  invalid; no comparison is rewritten and no retention claim remains.

### Automated Evidence 2: Experimental behavior is removed

- **Check:** Inspect CLI, test, delta, inventory, accepted specs, documentation,
  installed Kit, and distribution roots.
- **Expected result:** No retained or advertised experimental capability exists.

### Automated Evidence 3: The terminal repository is valid

- **Check:** Run apparatus and repository tests, strict OpenSpec, JSON, links,
  inventory, distribution, absence, and diff checks.
- **Expected result:** The removed state passes without unrelated changes.

### Human Acceptance 1: The owner accepts the reviewed result and removal

- **Observation or decision:** Inspect the valid contradicted comparison,
  technical correctness, safety, limitations, improvement evidence, and removed
  state after Change Review.
- **Expected result:** Explicitly accept or reject the evidence account and
  terminal repository.
- **Timing:** After Automated Evidence 1–3 and Change Review.
