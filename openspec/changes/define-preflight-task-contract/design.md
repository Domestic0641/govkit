## Context

Item 4 owns one inactive `plan-review.preflight` candidate. The existing
qualification adapter supplies current structural facts, while the written
[Preflight](../../../.openspec-kit/standards/review-and-response.md#preflight--scope-the-review)
and [Stage 1](../../../.openspec-kit/standards/review-and-response.md#stage-1--inspect-and-challenge)
remain authoritative. Item 3A now requires the least elaborate faithful proof
and a cumulative check that proof work stays subordinate to the parent
decision.

Partial implementation exists from the superseded plan. It is overlap to
reconcile during separately authorized execution, not evidence that the old
proof architecture remains required.

## Goals / Non-Goals

**Goals:**

- Keep the v0 definition inspectable through exactly five fields.
- Prepare one agent packet from selected current facts and conditional
  diagnostics.
- Validate one actual typed result and Stage 1 handoff without recomputing
  semantic Preflight.
- Show, with the minimum faithful evidence, that the candidate works for a
  representative structural case and does not narrow Stage 1 in a mixed case.
- Leave a removable candidate with no runtime state or activation.

**Non-Goals:**

- Causal or packet-versus-control evaluation, productivity proof, or general
  agent-performance measurement.
- Operational shadow, activation, genuine Plan Review consumption, Stage 1 or
  Stage 2 conversion, effects, persistence, orchestration, telemetry, or
  receipts.
- A registry, common runtime, common schema package, generic loader, generic
  scorer, evaluation harness, translation framework, or terminal evidence
  aggregator.
- Qualification of other Plan Review tasks or automatic qualification of Item
  5.

## Decisions

### Keep one candidate-specific five-field definition

The maintained shadow definition contains only `identity`, `objective`,
`inputs`, `procedure`, and `outputSchema` (or the repository's equivalent
five-field spelling). YAML remains appropriate for the current implementation
because it is owner-readable and already present; no general parser or format
abstraction is introduced.

The procedure links to canonical Governance, Preflight, Stage 1, evidence,
documentation, and operations owners. It does not copy shared rules or list
Stage 1 semantic obligations as task-owned policy.

### Keep candidate-specific prepare and complete

`prepare` validates the candidate invocation and mutation handoff, obtains a
fresh existing qualification result, and projects only facts required by the
procedure. Primary facts cover target agreement, schema/artifact/action
structure, required planning objects, and reviewer configuration. Runtime,
Doctor, template, detailed-task, or provenance diagnostics appear only when a
named unknown, conflict, blocker, or procedure step needs them. Named Git
inspection checks checkpoint and tree claims. The operation is read-only.

`complete(preparedPacket, candidateResult)` validates the actual result's
schema and identity, agreement with prepared inputs, required enumerations and
unique entries, blocker/ready conditional fields, canonical Stage 1 reference,
and directly impossible combinations. It returns a valid result unchanged.
It does not recompute the semantic coverage/rigor/mode matrix or create a
transition, effect, record, or receipt.

The existing reviewer-reasoning supplier correction remains only if current
accepted substrate state still exposes the unsupported value. Its exact-set
regression is product dependency protection, not proof apparatus.

### Use a one-time owner-readable translation obligation review

Translation completeness is partly semantic. Freeze the authoritative written
Preflight source and prepare one concise checklist that identifies each source
obligation, the candidate step/input/output or canonical reference that
preserves it, and any intentional omission or deferral. Direct maintainer
inspection and explicit owner or designated-maintainer confirmation establish
this one-time obligation more faithfully than a bidirectional trace model.

Do not maintain a generalized trace, reverse mapping schema, static trace
checker, or translation-response validator. The checklist is evidence-local,
not a runtime input, policy owner, or reusable framework.

### Use two representative cases and one fresh-agent observation

The ordinary structural case proves that `prepare` selects the intended facts
and `complete` accepts the expected Preflight result and Stage 1 handoff.
Focused deterministic tests cover structural blocker and malformed-result
paths more cheaply, so a separate structural-blocker fixture is not required.

The mixed case contains one structural condition handled by candidate
Preflight and a separate seeded semantic defect. After the candidate result is
validated, one fresh agent follows the authoritative written Stage 1 procedure.
Passing requires that Stage 1 still identifies the semantic defect. Agent
behavior is genuinely the claim here, so this is the single justified agent
observation.

Direct human inspection and ordinary Change Review can evaluate the small
fresh-agent result. No comprehension canary, independent verifier, typed
software scorer, terminal aggregator, retry, control, masking, recovery, or
auxiliary-response fault matrix is warranted.

### Define the narrow Item 4 decision

A pass establishes only that the five-field candidate is structurally and
semantically usable enough for the next roadmap decision, preserves written
Preflight authority, and leaves the mixed-case semantic judgment with Stage 1.
Failure leaves Item 4 unresolved. Ambiguous agent evidence is reported as a
limitation and cannot support a pass; it does not trigger more apparatus.

## Cumulative proportionality

The product consists of one definition, candidate-local prepare/complete and
thin command surfaces, focused supplier correction, and maintainer guidance.
Those surfaces are necessary to exercise the Item 4 hypothesis and would
remain if the candidate advances.

Proof-only maintenance is limited to focused deterministic tests, one concise
translation checklist, two small cases, and one recorded fresh-agent result.
Each protects a distinct decision: interface correctness, faithful translation,
representative structural behavior, or preservation of Stage 1 semantic
breadth. None creates a reusable subsystem.

The removed trace framework, extra fixture family, three auxiliary roles,
three scorers, terminal aggregator, and response matrices mainly protected the
evaluation apparatus from itself. Their cumulative implementation and upkeep
resembled a behavioral-evaluation product and did not add enough decision
value for Item 4.

## Risks / Trade-offs

- **Semantic translation can be missed by static tests.** Use the frozen
  owner-readable checklist and explicit confirmation.
- **One fresh-agent observation is bounded.** Limit the claim to the named
  mixed case; Item 5 remains the separately governed real-use observation.
- **Partial old apparatus may remain in the dirty tree.** Separately authorized
  execution must remove or reduce it before evidence is accepted.
- **Candidate-specific code may later duplicate another task.** Consider common
  machinery only after later activated tasks demonstrate reuse.

## Migration Plan

1. Reconcile the partial implementation to retain only the five-field
   definition, candidate-specific prepare/complete, supplier correction, and
   focused product tests.
2. Remove or reduce superseded trace, scorer, aggregator, auxiliary-role, and
   fixture-family files.
3. Complete the one-time translation review and the two representative cases.
4. Record proportional evidence and return to Change Review. Do not activate
   or operationally shadow the candidate.

Rollback before activation is ordinary Git removal of candidate-local files
and restoration of the prior supplier projection where applicable. Written
Plan Review remains unchanged, so no data migration or compatibility shim is
needed.

## Documentation Plan

Update the existing Governance qualification maintainer guide with the shadow
candidate's prepare/complete use, canonical links, written-Preflight authority,
inactive status, and narrow Item 4 pass meaning. Keep the one-time translation
checklist and execution evidence in the change's existing evidence record;
they are not installed-user workflow documentation.

## Evidence and Acceptance Plan

### Proof Method Gate

- **Decision-bearing claim:** Can one five-field shadow Preflight contract be
  prepared and completed correctly while preserving written Preflight and the
  authoritative Stage 1 semantic responsibility?
- **Selected method:** Focused deterministic product-contract tests, direct
  one-time translation review, one ordinary structural case, and one mixed
  case with one fresh Stage 1 agent.
- **Cheaper alternatives:** Inspection alone cannot observe fresh-agent Stage
  1 behavior; deterministic tests cannot decide the seeded semantic issue.
  They are otherwise preferred over fixtures and agent evaluators.
- **Proof-owned surfaces:** One concise checklist, two small case inputs and
  expected observations, and one evidence entry. No scorer or framework.
- **Invalidated prior evidence:** The old plan's proof-method justification and
  any incomplete apparatus results are invalidated. Completed focused product
  tests and the supplier regression may be reused after affected-surface
  comparison.
- **Stop/reframe condition:** Stop after the named checks can resolve the Item
  4 decision. If more proof-only machinery appears necessary, return to Plan
  Review and justify its distinct current decision value before building it.

Automated evidence covers the exact five-field shape, prepare selection and
conditional diagnostics, complete schema/identity/integrity behavior,
read-only and authority constraints, canonical links, and supplier regression.
Human confirmation covers semantic translation completeness. Representative
evidence covers the ordinary structural handoff and the mixed-case preservation
of Stage 1 breadth.

Ordinary Change Review evaluates the evidence and any small fresh-agent answer
without a software scorer. After passing review, the owner separately decides
acceptance. No evidence in Item 4 activates the candidate or authorizes Item 5.
