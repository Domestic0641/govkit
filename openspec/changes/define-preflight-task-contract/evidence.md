# Execution evidence — define the first Preflight task-contract candidate

## Automated Evidence 1: The candidate has the approved minimum contract and boundaries

**Current result:** The first candidate attempt was rejected at human
translation supervision. Only the reviewer-value prerequisite remains valid;
the candidate interface and static translation evidence must be replaced under
the corrected YAML and fact-source plan.

- The rejected definition at
  `.openspec-kit/config/governance-tasks/plan-review.preflight.v0.json` contained
  exactly `identity`, `objective`, `inputs`, `procedure`, and `outputSchema`,
  but its invocation omitted the canonical mutation handoff and its maintained
  JSON format violated the corrected human-readable-artifact requirement.
- The rejected production prepare command accepted only change identity and
  entry provenance. Its healthy-path output did not make the missing mutation
  facts visible.
- `node --test tests/plan-review-preflight-task.test.mjs tests/governance-qualification.test.mjs`
  passed 28 of 28 focused tests, but those tests established structural label
  presence rather than semantic fact availability. The result is retained as
  evidence of the gap, not candidate correctness.
- `git diff --check` passed.

**Limitation:** This rejected evidence proves neither the corrected YAML
contract nor truthful Preflight translation. Behavioral qualification did not
begin, and the result does not activate the candidate.

## Rejected translation packet

The owner rejected packet
`plan-review.preflight-translation-v0-2026-08-31`. Its static test proved that
11 labels, five procedure steps, and five projection names were present, but
did not prove the claimed facts were available from those projections. The
packet and trace are retained temporarily as scoped execution dirt only for
correction and review; they are not accepted evidence and must not be used for
behavioral qualification.

## Automated Evidence 2: The written Preflight translation is complete and supervised

**Current result:** Failed for the rejected JSON packet. A new source-attributed
YAML trace and review packet require static verification and fresh human
supervision.

- Packet identity:
  `plan-review.preflight-translation-v0-2026-08-31`.
- Frozen authoritative source:
  `.openspec-kit/standards/review-and-response.md#preflight--scope-the-review`,
  source checkpoint `6af5ddf16ff7840972c9ffcbeb5dca824cf18206`, SHA-256
  `ca625102220338c3f32b1b7a709db7040a9e39415204432f51c06ca71b1dbb64`.
- Frozen task definition SHA-256:
  `469bd4159fc9bb0f855ebb6d8f4b3030f3de787944f261e5e3faef268a55c6bb`.
- The fixture-local trace listed all 11 authoritative Preflight obligations
  and all five candidate steps, but several entries named projections that did
  not contain the claimed facts.
- The static test confirmed projection-name use and canonical-looking links;
  it did not verify source-to-claim fit. Its prohibited-machinery check remains
  a valid narrow observation only.

**Human supervision:** Failed. The owner inspected and rejected the packet,
identified the source-attribution defect, required YAML or Markdown for all
maintained human-readable artifacts, and confirmed the protected correction.
A corrected packet with a new identity requires fresh supervision before
behavioral qualification.

### Corrected YAML packet awaiting supervision

- Packet identity: `plan-review.preflight-translation-v1-2026-08-31`.
- Task definition:
  `.openspec-kit/config/governance-tasks/plan-review.preflight.v0.yaml`, SHA-256
  `7b818213d474956cbdc9cded04b34cd307345b3571c433cb703cd7be1cf37e74`.
- Translation trace:
  `tests/fixtures/plan-review-preflight/translation-trace.yaml`, SHA-256
  `e6c195c066bd7724e2e362289dcff4f9e8efc8a0dd36a34906d6732a810f1564`.
- Frozen authoritative source remains
  `.openspec-kit/standards/review-and-response.md#preflight--scope-the-review`,
  checkpoint `6af5ddf16ff7840972c9ffcbeb5dca824cf18206`, SHA-256
  `ca625102220338c3f32b1b7a709db7040a9e39415204432f51c06ca71b1dbb64`.
- `node --test tests/plan-review-preflight-task.test.mjs tests/governance-qualification.test.mjs`
  passes 30 of 30 focused tests. The corrected checks cover fixed-subset YAML
  loading, the canonical mutation handoff, all five source classes, source-to-
  claim mappings, conditional diagnostics, read-only behavior, narrow
  completion, and actual named Git checkpoint inspection.
- The static checker exposed and then rejected one missing `qualification`
  source label in the eligibility mapping before the packet hash was frozen.

**Current supervision status:** Pending for the corrected YAML packet. No
behavioral qualification has begun.

## Automated Evidence 3: The fixed synthetic qualification produces the known results

**Current result:** Pending the Automated Evidence 2 human-supervision gate.

## Automated Evidence 4: The structural handoff preserves full Stage 1 semantic review

**Current result:** Pending the Automated Evidence 2 human-supervision gate.

## Automated Evidence 5: Reviewer configuration matches its canonical owner

**Current result:** Passed for the implemented prerequisite slice.

- The source manifest and validator now admit exactly `low`, `medium`, `high`,
  and `xhigh`.
- The existing JSON projection was regenerated.
- The focused regression compares the exact reasoning set.
- `node .openspec-kit/bin/generate-governance-qualification.mjs --check`
  passed, and the focused qualification suite passed.

**Limitation:** Final generated-drift and distribution checks will be repeated
with the complete delivery.

## Human Acceptance 1: Item 4 delivers only the bounded inactive candidate

**Current result:** Pending independent Change Review. Translation supervision
for Automated Evidence 2 is not delivery acceptance and cannot activate this
candidate or authorize roadmap Item 5.
