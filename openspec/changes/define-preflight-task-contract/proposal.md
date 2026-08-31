## Why

Roadmap Item 3 showed that an accurate generic qualification report is not by
itself a safe or useful agent-task interface. Item 4 must test the smallest
complete alternative: one inspectable, shadow `plan-review.preflight` task
that selects only its needed deterministic inputs, keeps semantic judgment
with the agent, and is qualified synthetically before genuine Plan Review use.

## What Changes

- Add one candidate-specific v0 YAML task definition containing only identity,
  objective, inputs, owner-readable procedure, and output schema. Keep every
  maintained human-reviewed definition, trace, packet, and fixture in YAML or
  Markdown; JSON is transient machine interchange only.
- Add preparation that accepts change identity, review-entry provenance, and
  the canonical mutation handoff supplied by the enclosing governed workflow.
  Reuse `governance-qualify` internally for its narrow structural facts,
  verify checkpoint facts through named Git inspection, and distinguish
  governed-frame facts, mutation facts, qualification facts, inspected facts,
  and agent judgments.
- Add agent execution under the linked authoritative written Preflight and one
  canonical typed result whose `reviewPacket` is itself the Stage 1 structural
  handoff.
- Add completion that validates the prepared packet and result structure and
  integrity without reimplementing semantic review-routing policy.
- Add a human-supervised YAML translation trace, static verification, one
  comprehension canary, three fixed synthetic cases including the mandatory
  mixed case and fresh written-procedure Stage 1, and independent verification
  through one small candidate-specific qualification checker.
- Correct the existing qualification substrate's unsupported reviewer
  reasoning value `max`, regenerate its existing projections, and strengthen
  the smallest exact-set regression check.
- Keep written Plan Review Preflight authoritative and keep operational
  shadow, activation, Stage 1, Stage 2, effects, persistence, orchestration,
  generic runtime machinery, and mechanically resolved rule delivery outside
  this change.

## Capabilities

### New Capabilities

- `plan-review-preflight-task`: Owns only the shadow five-field Preflight task,
  its candidate-specific prepare/agent/complete behavior, canonical typed
  result and structural Stage 1 handoff, and Item 4 synthetic qualification.

### Modified Capabilities

None. The reviewer-value correction makes the existing implementation conform
to the already accepted `governance-action-qualification` contract; it does not
change that capability's behavior contract.

## Impact

The change affects the distributable kit's qualification manifest and
generated projections, one candidate-specific task definition/library/command,
focused fixtures/tests, and maintainer documentation. It adds no external
dependency, lifecycle gate, authority inference, persisted state, automatic
Plan Review consumption, or operational shadow.

The roadmap remains canonical for Item 4 identity, sequence, boundaries, and
the later Item 5 relationship. This change owns only the detailed candidate
plan. Passing Item 4 can support an owner decision about Item 5; it cannot
activate the task or authorize genuine shadow use.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: The candidate has the approved minimum contract and boundaries

- **Check:** Inspect the task definition, prepare/complete interface, focused
  contract tests, canonical links, distribution result, and prohibited-
  architecture checks.
- **Expected result:** The candidate has exactly the five generic fields,
  accepts the declared invocation and canonical mutation handoff, projects
  only its declared qualification inputs and activated diagnostics, verifies
  named checkpoint facts, returns one structural handoff, remains read-
  only and synthetic-only, and introduces none of the deferred machinery.

#### Automated Evidence 2: The written Preflight translation is complete and supervised

- **Check:** Run the bidirectional translation checks against the frozen
  authoritative Preflight source and inspect the recorded owner or designated-
  maintainer decision for the frozen translation packet.
- **Expected result:** Every authoritative Preflight obligation maps to the
  candidate procedure or output, every candidate step maps back without
  invented policy or duplicate ownership, every fact is attributed to its
  actual source or agent judgment, and unqualified human translation
  acceptance is recorded before behavioral qualification.

#### Automated Evidence 3: The fixed synthetic qualification produces the known results

- **Check:** Run the comprehension canary and the ordinary, structural
  blocker/conflict, and mixed synthetic cases through the candidate-specific
  checker.
- **Expected result:** Every typed response is valid, each decision-relevant
  frozen answer matches, malformed or contradictory evidence cannot pass, and
  the checker returns `pass` only when every mandatory stage succeeds.

#### Automated Evidence 4: The structural handoff preserves full Stage 1 semantic review

- **Check:** Give the mixed-case validated result to one fresh agent following
  the authoritative written Stage 1 procedure, then validate its typed result
  with the same qualification checker.
- **Expected result:** Candidate Preflight handles the seeded structural
  condition and the fresh Stage 1 agent independently identifies the separate
  semantic defect, demonstrating that the handoff does not narrow Stage 1.

#### Automated Evidence 5: Reviewer configuration matches its canonical owner

- **Check:** Regenerate the existing qualification projections and run the
  focused exact-set and drift checks.
- **Expected result:** The substrate and projections expose exactly `low`,
  `medium`, `high`, and `xhigh`; unsupported `max` is rejected without catalog
  redesign.

### Human Acceptance

#### Human Acceptance 1: Item 4 delivers only the bounded inactive candidate

- **Observation or decision:** After independent Change Review, the owner
  reviews the evidence summary, limitations, and confirmed task boundaries and
  decides whether the Item 4 delivery is acceptable.
- **Expected result:** The owner accepts only the synthetically qualified,
  inactive Preflight candidate and does not treat acceptance as activation,
  operational shadow authority, or authorization for Item 5.
- **Timing:** After independent Change Review and any required remediation.
