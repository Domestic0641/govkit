## Context

The project-local experiment was deliberately isolated from canonical
checkpoint instructions and the distributable kit. Synthetic tests proved its
finite-model mechanics, but the required fresh-agent comparison stopped on two
valid critical failures under Terra medium. The experiment has not been
accepted, registered for release, or distributed.

## Goals / Non-Goals

**Goals:**

- Delete every runnable and generated experimental surface.
- Preserve the evidence needed to understand the negative result and decision.
- Reclassify the final change as behavior-preserving and withdraw its delta.
- Demonstrate that canonical and distributed behavior remain unchanged.

**Non-Goals:**

- Repair or rerun the experiment.
- Generalize the model or retain a dormant implementation.
- Change canonical checkpoint instructions or accepted specifications.
- Fix unrelated repository failures.

## Decisions

### Remove implementation and preserve evidence

The experiment directory, `scripts/checkpoint-model.mjs`,
`scripts/checkpoint-shadow.mjs`, and `tests/checkpoint-shadow.test.mjs` are
removed. The proposal, design, tasks, plan-review history, and evidence remain
as the durable explanation of what was tried and why it was not retained.

### Use the no-spec classification

The corrected outcome changes no accepted behavior contract, so the change's
`.openspec.yaml` records `skip_specs: true` and the experimental delta is
withdrawn. Archive applicability is zero because there is no delta to sync.

### Keep unrelated state out of scope

The known improvement-metadata test mismatch predates this removal and is not
changed. The release-inventory failure caused by the deliberately unregistered
focused test should disappear when that test is removed.

## Risks / Trade-offs

- **Lost runnable research artifact:** Git history preserves the implementation
  if future evidence justifies revisiting it.
- **Evidence becomes hard to interpret:** The record retains exact denominator,
  failures, limitations, and removed paths.
- **Accidental behavior change:** Validation and searches prove that only
  isolated experimental surfaces were removed.

## Recovery

If a future authorized change revisits the idea, it must start from preserved
evidence and independently qualify a new plan. It must not silently restore or
promote this failed experiment.
