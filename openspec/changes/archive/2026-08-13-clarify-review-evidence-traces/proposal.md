## Why

Recent Governance Kit reviews preserve enough evidence to reconstruct their
principal outcomes, but material correction chains often require joins across
records and do not consistently distinguish where each fact entered through
Preflight, Stage 1, Stage 2, correction, or repeated proof. A proportional
trace example can make the existing review contract easier to apply and audit
without adding another artifact, schema, identifier system, or lifecycle
obligation.

## What Changes

- Add one canonical, non-normative example to the shared review guidance that
  traces an accepted material defect from source and checkpoint through claim,
  evidence-supported error origin, disposition, correction, revalidation, and
  terminal status.
- Identify the provenance of each trace element: Preflight supplies scope,
  baseline, coverage inputs, and evidence dependencies; Stage 1 supplies
  advisory findings and limitations; Stage 2 owns assessment, defect and
  causal-confidence classification, disposition, authority, route, correction
  effects, and the durable review record; later correction and evidence
  surfaces supply observed remediation and repeated proof.
- Include a compact narrow-omission form and a fuller cross-layer form. Permit
  `unknown` when evidence cannot establish an origin statement, its evidentiary
  strength, or an earlier-detection-gap explanation, and prohibit inferred
  private reasoning, attention, or intent. These are optional illustrative
  interpretations for useful cases, not required fields, review steps, or
  completion conditions for future records.
- Preserve natural item anchors and the existing ownership of roadmap review
  records, `plan-review.md`, `findings.md`, and `evidence.md`; later surfaces
  reference the original item instead of duplicating its complete history.
- Add focused documentation checks and representative evidence mapping without
  changing review authority, accepted behavior, or lifecycle routing.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is a behavior-preserving clarification of existing review-record
requirements, so `.openspec.yaml` declares `skip_specs: true` and no delta
specification is created.

## Impact

- Affected guidance: the shared review-and-response standard.
- Affected validation: focused documentation or structural tests that protect
  the example's provenance, proportionality, and ownership boundaries.
- Adopted support: the intact `evidence-led-development` improvement packet is
  archived with a disposition linking this change.
- No code API, dependency, accepted specification, lifecycle authority,
  review-record location, or consumer-project data contract changes.

## Evidence and Acceptance Plan

### Automated Evidence 1: The trace example is complete, proportional, and source-attributed

- **Check:** Inspect the canonical example and focused tests for the available
  source-to-terminal relationships, explicit Preflight/Stage 1/Stage
  2/correction provenance, compact and fuller forms, natural anchors,
  evidence-bounded causal language, and the `unknown` option.
- **Expected result:** The guidance attributes each illustrated fact to its
  owning source, distinguishes the three optional causal meanings, and creates
  no schema, required field, review step, or completion condition.
- **Negative result:** Missing provenance, duplicated record ownership, a
  mandatory new field system, or unsupported causal language blocks completion.
- **Timing/limitation:** During execution before Change Review; structural
  checks prove the documented contract, not future universal compliance.

### Automated Evidence 2: Existing review behavior and distribution remain unchanged

- **Check:** Compare the final normative sentences directly with the accepted
  Stage 2 and review-record requirements, then run focused
  review/documentation tests, distribution checks, strict OpenSpec validation,
  the proportionate project suite selected during execution, and `git diff
  --check`.
- **Expected result:** The clarification remains consistent with existing
  review requirements, installed guidance, and the `skip_specs` classification.
- **Negative result:** A changed accepted behavior, conflicting owner, broken
  link, distribution drift, or validation failure blocks completion.
- **Timing/limitation:** Before Change Review; automation cannot establish that
  every future record will be easy to reconstruct.

### Human Acceptance 1: A future reader can reconstruct representative correction chains

- **Observation:** Using the canonical example and owning records—but not a
  completed mapping—a human reconstructs `Review Finding 1` from
  `make-protected-confirmations-adaptive` as the narrow direct-omission case
  and Review Finding 1 plus its bounded remediation from
  `stabilize-release-architecture` as the cross-layer case. Before consulting
  Git, the human states the original item, sources of Preflight, Stage 1, and
  Stage 2 information, any supported origin statement and its evidentiary
  strength, earlier-detection-gap explanation, disposition, correction,
  invalidated and preserved proof, repeated validation, final status, and
  limitation from the repository records.
- **Expected result:** The example is concise enough for routine use and
  complete enough to reconstruct both cases accurately.
- **Negative result:** The reader cannot identify provenance, must infer a
  cause, or needs undocumented Git archaeology to determine the material
  result.
- **Timing:** After stable Change Review and before Change Complete.

## Governance and confirmation

- **Owner direction:** The owner approved the strengthened
  `evidence-led-development` recommendation, confirmed the complete
  cross-surface trace, required every trace element to identify whether it
  comes from Preflight, Stage 1, or Stage 2, and directed Change Initiate to
  proceed on 2026-08-12.
- **Mode and relationship:** Standalone change-driven outcome. No active
  roadmap applies, so the plan creates no roadmap lifecycle effect.
- **Preserved meaning:** Existing review authority, lifecycle routing, stable
  item labels, record ownership, evidence and acceptance rules, and accepted
  specifications remain unchanged.
- **Boundaries:** No mandatory schema, registry, identifier, artifact, score,
  research phase, telemetry, root-cause requirement, workflow normalization,
  implementation of related active proposals, push, or publication.
- **Authorized sequence:** Complete and checkpoint the first plan, archive the
  adopted improvement packet with this change locator, and hand the plan
  automatically to Plan Review. Implementation remains unauthorized.
- **Adopted support:** The archived
  [`evidence-led-development`](../../../../improvements/archive/2026-08-12-evidence-led-development/improvement.md)
  improvement packet and support brief supply the evidence, method,
  alternatives, and limitations.
