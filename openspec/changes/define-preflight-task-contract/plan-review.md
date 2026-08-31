# Plan Review — define the first Preflight task-contract candidate

## Review Preflight

- **Entry provenance:** Automatic from Change Initiate, followed by automatic
  return from one bounded Change Update.
- **Roadmap relationship:** Item 4, “Define and synthetically qualify the first
  task-contract candidate,” in
  [`roadmaps/deterministic-governance-action-packets-roadmap.md`](../../../roadmaps/deterministic-governance-action-packets-roadmap.md#4-define-and-synthetically-qualify-the-first-task-contract-candidate).
- **Immutable run base:** `9b656dbb575f75af8c44adef74e70aa79a9886b3`.
- **Initial plan checkpoint:**
  `0f0995fb25ff2867873decc17fcdba4cdf797c81`.
- **Corrected plan checkpoint:**
  `41b98e738d8ce9dee4047219e99ea0805a3831c7` before this record.
- **Prior stable reviewed-plan checkpoint:**
  `b8ff5d0f5ec462f27b8186c29826411d747584a5`, before the later owner-approved
  fact-use and supervised-translation correction.
- **Checkpoint relationship:** The prior stable checkpoint was published while
  the approved correction was in progress, so it was preserved. The corrected
  tree is carried by one linked consolidated `update:` successor with the
  published checkpoint and the correction work as parents; its final hash is
  reported in the workflow handoff.
- **Review baseline:** New plan target; no prior independently reviewed plan
  checkpoint. The stable reviewed roadmap and minimum-architecture review at
  `9b656db` are the protected strategic baseline.
- **Schema state:** OpenSpec `1.8.0`, healthy repository root,
  `spec-driven`, `isPlanningComplete: true`; proposal, delta specification,
  design, and tasks resolve at their schema-reported paths.
- **Record path:**
  `openspec/changes/define-preflight-task-contract/plan-review.md`.
- **Changed plan paths:** `.openspec.yaml`, `proposal.md`, `design.md`,
  `tasks.md`, and
  `specs/governance-action-qualification/spec.md` within this change.
- **Direct effect:** Establish an Apply-ready plan for one candidate-specific,
  five-field shadow `plan-review.preflight` contract, fixed synthetic
  qualification, and the minimum correction required for its reused
  reviewer-configuration fact.
- **Implemented labels:** Initial Change Initiate plan; Review Findings 1–3
  corrected through bounded Change Update.
- **Affected surfaces:** Governance qualification behavior, candidate task
  definition and command boundary, deterministic supplier compatibility,
  typed Preflight result and Stage 1 handoff, fixture-specific evidence
  scoring, generated qualification projections, maintainer documentation,
  rollback, proof, and later Item 5 eligibility.
- **Preserved claims:** Written Preflight and Stage 1 remain authoritative;
  Governance owns the reliable frame; `frameRef` remains opaque provenance;
  semantic judgments remain agent-owned; the generic v0 shape has only five
  fields; no operational shadow, activation, effect, persistence,
  orchestration, generic runtime, generic scorer, or mechanically resolved
  rule delivery is included.
- **Invalidated claims:** The initial plan's noncanonical coverage/rigor enum,
  trust in the substrate's incorrect `max` reviewer value, and unvalidated
  fresh-agent pass aggregation were invalidated and replaced at `41b98e7`.
- **Evidence dependencies:** Current plan artifacts; accepted
  `governance-action-qualification` specification; current qualification
  manifest, validator, projections, tests, and guide; canonical Governance,
  Plan Review, isolated-profile, evidence, documentation, architecture,
  roadmap, and operations standards; reviewed roadmap/support material.
- **Overlap:** No other active OpenSpec change exists. Item 5 remains a later,
  separately authorized roadmap item.
- **Limitations:** No candidate implementation or synthetic runtime result
  exists yet. Actual isolated Stage 1 runtime identity was unavailable.

## Review calibration and Stage 1 selection

- **Initial coverage:** `new`, because this target had no prior reviewed plan.
- **Initial rigor:** Focused. The plan is consequential and has bounded
  architecture, supplier, and evidence-readiness risks, but the owner and
  reviewed roadmap already froze the candidate, sequence, and minimum-v0
  architecture.
- **Initial Stage 1 mode:** Isolated, read-only, one shot, because automatic
  new Plan Review with Focused rigor requires isolation.
- **Owner selection source:** Current owner Direction: “use sol medium for
  review.”
- **Selected/requested reviewer:** `gpt-5.6-sol`, reasoning `medium`.
- **Actual reviewer identity:** Unavailable from an independent runtime source.
- **Correction-return coverage:** `bounded`; only the four existing planning
  artifacts changed, protected meaning remained stable, and every affected
  claim was directly recheckable.
- **Correction-return rigor and mode:** Focused, context-integrated. The same
  governed run permits no second isolated Stage 1 for this target and baseline.

## Isolated Stage 1 result

### Review Finding 1 — Use canonical Preflight classifications

- **Claim:** The initial result schema used coverage and rigor values that
  could not represent the authoritative Plan Review classifications or the
  `unbounded` stop.
- **Affected surfaces:** Result schema, completion validation, fixtures, and
  Stage 1 handoff.
- **Evidence:** The Plan Review standard requires coverage `new`, `bounded`,
  `effectively new`, or `unbounded` and rigor `Verification`, `Focused`,
  `Deep`, or `Adversarial`.
- **Stage 2 disposition:** Accepted as a bounded plan defect.
- **Correction:** The delta and design now use those exact canonical values,
  make `unbounded` fail closed before dispatch, and require conditional tests
  for every mode-changing provenance/coverage/rigor combination.
- **Bounded recheck:** Resolved. No roadmap or protected-outcome effect.

### Review Finding 2 — Close the reviewer-value supplier dependency

- **Claim:** The reused qualification substrate currently accepts reasoning
  `max`, although the canonical isolated-profile standard explicitly supports
  only `low`, `medium`, `high`, and `xhigh`.
- **Affected surfaces:** Existing qualification manifest/projections/test,
  preparation trust boundary, fixtures, and documentation plan.
- **Evidence:** Direct comparison of the isolated-agent profile with
  `.openspec-kit/lib/governance-qualification/manifest.mjs` and the existing
  focused test exposed a source-text false positive.
- **Stage 2 disposition:** Accepted as the smallest dependency-closure fix
  required before the candidate may trust this supplier.
- **Correction:** The plan now limits implementation to removing `max`,
  regenerating existing projections, and strengthening the exact-set test. It
  explicitly rejects broader catalog redesign.
- **Bounded recheck:** Resolved. The correction is necessary and smaller than
  a candidate-local competing profile rule.

### Review Finding 3 — Check every qualification response end to end

- **Claim:** The initial plan froze answers and checklists but did not define
  checked validation, scoring, and terminal admission for the comprehension,
  mixed-case Stage 1, and independent-verifier responses.
- **Affected surfaces:** Fixture shapes, candidate-specific qualification
  code/tests, evidence tasks, and acceptance.
- **Evidence:** The experiment-readiness method requires every
  decision-changing response to pass a defined validator, scorer, and final
  admission rule, including malformed and contradictory known answers.
- **Stage 2 disposition:** Accepted as a bounded evidence-integrity defect.
- **Correction:** The plan now requires three fixture-specific typed
  validators/scorers and one terminal `pass`/`fail`/`inconclusive` aggregator,
  with known-good, wrong, missing, malformed, contradictory, inconclusive, and
  wrongly admitted tests. It prohibits a reusable or generic scoring system.
- **Bounded recheck:** Resolved. The task-specific checked path is the simplest
  credible complete alternative.

## Final Stage 1 and Stage 2 assessment

The bounded recheck found no new material defect. The corrected plan preserves
the roadmap's objective-to-change outcome and closes the change outcome through
definition, preparation, semantic agent execution, strict completion,
synthetic qualification, documentation, evidence, and rollback. It also
preserves the minimum-sufficiency hierarchy: every new field and module has a
concrete first-candidate requirement, existing repository mechanisms are
reused where sufficient, task-specific procedure/schema remains preferred,
and all elegance-only extensions are deferred.

The delta remains archive-applicable: it adds uniquely named requirements and
does not partially replace an accepted requirement. Documentation ownership is
explicit, including the generated projection changed by the substrate fix.
The evidence plan states the decision each result can change, pre-build and
pre-score gates, typed validation/scoring, runtime-setting truth, privacy-safe
retention, no-retry behavior, terminal aggregation, and stopping condition.

Review Findings 1–3 were resolved at the first stable checkpoint. The later
owner feedback below supersedes that checkpoint's execution readiness until
its bounded correction and recheck complete.

## Feedback Item 1 — Colocate fact use and supervise Preflight translation

- **Source:** Owner feedback and subsequent explicit approval.
- **Concern:** The prior plan supplied the complete qualification report and
  explained fact roles outside the procedure. That duplicated task meaning and
  did not prove that the complete written Preflight had been deliberately
  translated and human-supervised.
- **Protected meaning affected:** Agent-readable resolved inputs, procedure
  authorship, qualification readiness, and evidence integrity.
- **Preserved meaning:** Exactly five generic task fields; ordinary canonical
  rule references; existing neutral fact substrate; candidate-specific
  prepare/complete; agent-owned semantic judgment; no rule bindings,
  projection framework, generic engine, operational shadow, Stage 1, or Stage
  2 implementation.
- **Stage 2 disposition:** Accept as a bounded required correction. The roadmap
  already requires selected facts rather than catalog dumping, and explicit
  human supervision strengthens translation proof without adding a runtime
  abstraction.
- **Owner-approved correction:** Declare only invocation, primary facts, and
  conditional diagnostics in `inputs`; state each fact's use and consequence
  at the applicable procedure step; add a fixture-local bidirectional trace
  from every authoritative Preflight obligation to candidate steps and back;
  require explicit owner or designated-maintainer translation acceptance
  before any fresh-agent or synthetic scoring; and validate fact selection,
  diagnostic triggers, links, judgments, stops, outputs, and Stage 1 handoff.
- **Affected paths:** Existing `proposal.md`, `design.md`, `tasks.md`, delta
  specification, and this review record only.
- **Roadmap effect:** None. This correction implements the roadmap's existing
  fact-selection and complete-task boundaries.

## Final bounded recheck after Feedback Item 1

The corrected plan no longer exposes the entire qualification report to the
agent. It names ten primary structural facts and four conditional diagnostic
groups, gives each diagnostic an exact activation condition, and keeps the
complete report internal to candidate-specific preparation. Input declarations
own shape, source, availability, and limitation; the procedure owns use,
consequence, judgment, stop, and output at the point they matter.

The fixture-local translation trace is evidence only. It is not a sixth task
field, runtime input, rule binding, policy owner, or generic projection. The
explicit human gate occurs after static freeze and before behavioral scoring,
and absence or ambiguity stops qualification. Static bidirectional checks,
human supervision, fresh comprehension, fixed synthetic execution, mixed-case
Stage 1, independent verification, and terminal aggregation now form one
complete evidence chain.

The correction preserves the minimum-sufficiency rule: fixed field selection
and a fixture-local trace meet the concrete first-candidate need, while a
generic fact selector, translation system, or registry remains deferred. No
new material defect, strategic choice, roadmap effect, or owner decision
remains. Review Findings 1–3 and Feedback Item 1 are resolved. The corrected
plan is stable and Apply-ready.

## Acceptance and execution preview

- **Automated evidence:** Static contract/link/distribution/read-only checks;
  exact reviewer-profile projection; bidirectional Preflight translation and
  fact-use checks; primary/diagnostic selection; strict prepare/complete and
  mode-routing tests; three frozen synthetic cases; typed canary, mixed-case,
  and verifier scoring; terminal aggregation; generated-drift checks; strict
  OpenSpec and focused regressions. These are planned, not yet executed.
- **Human translation supervision:** Required after the translation packet is
  frozen and before any fresh-agent or synthetic scoring. It is planned, not
  yet performed.
- **Human acceptance:** After separately authorized delivery and Change Review,
  the owner decides whether Item 4 is accepted. Passing Item 4 neither
  activates the candidate nor authorizes Item 5.
- **Execution authority:** Absent. Stable Plan Review supplies no permission to
  implement.
- **Next eligible action:** Separately owner-authorized Change Execute for
  `define-preflight-task-contract`.

## Validation

- Exact OpenSpec `1.8.0` preflight passed at the corrected checkpoint.
- `openspec status --change define-preflight-task-contract --json` reported
  every schema artifact complete at its resolved path.
- `openspec validate define-preflight-task-contract --strict --json` passed.
- `git diff --check` passed.
- Focused governance-qualification and review-selection tests passed 27 of 27.
- The isolated reviewer independently found no delta archive-applicability
  defect; bounded recheck confirmed all six delta requirement names are unique.
