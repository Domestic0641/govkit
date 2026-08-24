# Plan Review

## Preflight

- **Entry:** Automatic handoff from Change Initiate.
- **Target:** Standalone change
  `strengthen-experiment-evidence-qualification`.
- **Immutable run base:**
  `95a285577e45bb272d589564010b14e9a1872743`.
- **Working commit:**
  `3c016d9c92cf9584891f9d40271ef91de81dfe9a`.
- **Review baseline:** None. This is the first review of a new plan.
- **Roadmap relationship:** No active roadmap applies. The archived
  evidence-driven experimentation roadmap is background only.
- **Planning state:** OpenSpec reports all four schema artifacts complete and
  strict validation passes under OpenSpec 1.8.0.
- **Changed surface:** The schema-reported proposal, design, tasks, and six
  delta-spec paths; the change metadata; and the intact adoption of
  `experiment-recovery-and-schema-qualification` with its disposition record.
- **Evidence dependencies:** The archived improvement and evidence packet,
  the six current accepted specifications, the shared research and testing
  standards, the active owner-readability plan, and the working tree named
  above.
- **Overlap:** `make-planning-artifacts-owner-readable` may change Change
  Initiate and Plan Review. This plan sequences execution after that change by
  default and requires execution-time requalification.
- **Known limits:** The motivating evidence is one local four-case experiment;
  its retained session records are environment-local; and this plan does not
  decide a superseding historical comparison.

### Coverage and rigor

- **Coverage:** `new`. There is no prior plan-review baseline.
- **Scope:** Six related lifecycle capabilities and one shared evidence method
  form one coherent rules-and-enforcement outcome.
- **Risk:** The plan controls when experimental evidence may support a
  conclusion. An unclear or excessive rule could either admit a misleading
  result or block useful evidence.
- **Complexity:** Several measurement, privacy, runtime, scoring, recovery, and
  lifecycle rules interact.
- **Uncertainty:** Direct local evidence establishes the observed defects, but
  it does not establish general effectiveness across all experiments.
- **Reversibility:** Implementation is locally revertible and has no data or
  service migration.
- **Alternatives:** Leaving the method unchanged, adding prose only, or
  building a common platform remain credible comparison points.
- **Direct proof:** Requirements, fixtures, distribution checks, and a human
  walkthrough can prove the bounded contract, but structural tests cannot
  prove universal agent behavior.
- **Rigor:** Deep challenge. Because entry is automatic and coverage is new,
  Stage 1 used one isolated, read-only reviewer and the read-only Explore
  stance.

### Reviewer configuration

- **Profile:** `stage-1-reviewer`.
- **Producer:** Codex, `gpt-5.6-sol`, high reasoning, recovered from the
  current rollout immediately before packet freeze.
- **Selected and requested reviewer:** `gpt-5.6-sol`, xhigh reasoning.
- **Actual reviewer configuration:** Not independently exposed by the host.
- **Permission:** Read-only.
- **Override or fallback:** None.
- **Limitation:** The requested configuration is recorded truthfully; it is not
  represented as independently verified actual runtime identity.

### Specification admission

The change correctly omits `skip_specs`: accepted behavior changes and six
schema-reported delta paths exist. The first delta inventory contained nine
`ADDED` requirements and passed strict validation. Direct comparison found no
name collision or direct contradiction, but Stage 1 found semantic duplication
that blocks archive applicability until corrected under Review Finding 4.

## Stage 1 findings and Stage 2 dispositions

### Review Finding 1: The fixed recovery taxonomy is too broad

- **Source and evidence:** Stage 1 at working commit `3c016d9`. The proposed
  experiment-readiness and initiation rules require every eligible failure to
  fit one of six classes, while the accepted recovery envelope already governs
  exact named failure-and-repair pairs and rejects a required fault matrix.
- **Assessment:** The fixed classes overlap, some are always terminal, and the
  unconditional planning fields conflict with the simple no-recovery case.
- **Disposition:** `accept`.
- **Response class:** `plan correction`.
- **Governing response:** Make recovery optional. Require each authorized
  failure-and-repair pair to state its repeated checks, successor and cumulative
  limits, unchanged decisions, and stop. Keep the six fault types only as
  examples. Safety, meaning-changing, and unresolved failures remain terminal
  unless a new owner decision and reviewed plan authorize a changed result.
- **Affected surfaces:** Proposal, design, tasks, experiment-readiness delta,
  change-initiation delta, evidence labels, guidance, and planned fixtures.
- **Authority and route:** The correction removes unnecessary machinery while
  preserving the confirmed fault-specific finite-recovery outcome. Existing
  planning authority covers Change Update -> Plan Review.
- **Status:** Resolved by the consolidated Change Update and bounded recheck.

### Review Finding 2: Privacy fallback can leave a comparison unverifiable

- **Source and evidence:** Stage 1 at working commit `3c016d9`. The provenance
  rule allows a safe aggregate and limitation but does not say whether that
  aggregate must still verify the dependent calculation.
- **Assessment:** A harmless retained aggregate could satisfy the record rule
  while remaining too weak to qualify the measure.
- **Disposition:** `accept`.
- **Response class:** `plan correction`.
- **Governing response:** Require the privacy-safe observation or aggregate to
  remain sufficient for the dependent claim. If none can verify the
  derivation, mark the measure unqualified, block the dependent comparison, and
  preserve only narrower valid evidence. Add one focused scenario and matching
  planned proof.
- **Affected surfaces:** Experiment-readiness, execution, and review deltas;
  design; tasks; walkthrough and provenance fixtures.
- **Authority and route:** This closes an ambiguity inside the approved privacy
  and truthful-proof boundary. Existing planning authority covers Change
  Update -> Plan Review.
- **Status:** Resolved by the consolidated Change Update and bounded recheck.

### Review Finding 3: Permission cannot prove an unobserved runtime fact

- **Source and evidence:** Stage 1 at working commit `3c016d9`. The runtime
  delta says a dependent claim stops until the claim, method, or authority
  changes, although authority alone cannot make an unobserved fact true.
- **Assessment:** New permission may enable an observation, but a waiver or
  approval cannot qualify the original runtime-dependent claim.
- **Disposition:** `accept`.
- **Response class:** `plan correction`.
- **Governing response:** Separate permission-blocked observation from
  technical unobservability. A permission change helps only when it enables an
  observation that is then performed. Otherwise the claim or method must
  change through its owning workflow. State that waiver or approval alone is
  not proof.
- **Affected surfaces:** Proposal wording if needed, experiment-readiness,
  execution, and Plan Review deltas; design; tasks; runtime fixtures and guide.
- **Authority and route:** This preserves the approved requested, selected,
  and observed distinction and makes its stop truthful. Existing planning
  authority covers Change Update -> Plan Review.
- **Status:** Resolved by the consolidated Change Update and bounded recheck.

### Review Finding 4: Several added requirements duplicate accepted rules

- **Source and evidence:** Stage 1 and direct archive-applicability comparison
  at working commit `3c016d9`. The new selection rule repeats the accepted
  decision-value rule and scenario. The new initiation and Plan Review rules
  repeat their existing experiment requirements. Strict validation does not
  detect this semantic duplication.
- **Assessment:** The behavior is compatible, but archive would create two
  canonical obligations for the same decision.
- **Disposition:** `accept`.
- **Response class:** `plan correction`.
- **Governing response:** Use full `MODIFIED` blocks where this plan extends an
  existing requirement and preserve every accepted scenario. Keep `ADDED`
  blocks only for genuinely new provenance or runtime-setting behavior. Repeat
  the delta inventory and direct accepted-spec comparison.
- **Affected surfaces:** All six delta-spec files and any proposal, design, or
  task wording that depends on their operation shape.
- **Authority and route:** This is a specification-shape correction with no
  change to the confirmed outcome. Existing planning authority covers Change
  Update -> Plan Review.
- **Status:** Resolved by the consolidated Change Update and bounded recheck.

### Review Finding 5: Automated proof claims universal behavior

- **Source and evidence:** Stage 1 at working commit `3c016d9`. Automated
  Evidence 1 and 3 say an experiment cannot pass incorrectly and lifecycle
  steps perform their checks, although the planned methods are document
  inspection, fixtures, structural tests, and the project suite.
- **Assessment:** Those checks can prove the written contract and
  representative executable fixtures, not every future agent execution.
- **Disposition:** `accept`.
- **Response class:** `plan correction`.
- **Governing response:** Limit automated claims to the normative contract,
  representative fixture behavior, thin lifecycle duties, and distribution
  boundaries. State that structural checks do not certify universal future
  agent behavior. Add a real workflow observation only if an operational claim
  remains.
- **Affected surfaces:** Proposal Evidence and Acceptance Plan, design proof
  approach, tasks, and future evidence record.
- **Authority and route:** This narrows proof to what the approved methods can
  establish. Existing planning authority covers Change Update -> Plan Review.
- **Status:** Resolved by the consolidated Change Update and bounded recheck.

## Consolidated correction packet

- **Target:** `strengthen-experiment-evidence-qualification`.
- **Changed protected meaning:** No fixed universal recovery taxonomy; each
  optional recovery pair is exact and finite. Privacy-safe provenance must
  verify its dependent claim or block comparison. Permission alone cannot
  establish an unobserved runtime fact. Automated proof is bounded to the
  written contract and representative behavior.
- **Preserved protected meaning:** Decision-critical measures remain defined
  and useful; the complete executable evidence path remains qualified; safe
  raw-to-derived provenance remains required; requested, selected, and observed
  settings remain separate; pre-build and pre-score gates remain; manual score
  substitution remains forbidden; historical generations remain immutable;
  no platform, transcript rule, experiment, implementation, roadmap, or
  external effect is added.
- **Exact planning surfaces:** `proposal.md`, `design.md`, `tasks.md`, and the
  six files under `specs/`. `plan-review.md` records the correction and its
  return. The archived improvement packet remains unchanged.
- **Direct consequences:** Delta operation shape and scenario coverage change;
  fixture and evidence wording becomes more precise; implementation boundary,
  dependency order, documentation plan, and human acceptance stay the same.
- **Validation dependencies:** OpenSpec 1.8.0 status and strict validation,
  delta inventory, complete accepted-scenario comparison for every `MODIFIED`
  requirement, focused planning/improvement/evidence tests, packet links, and
  `git diff --check`.
- **Authority:** Owner confirmation of the exact plan plus Plan Review's
  accepted within-outcome corrections.
- **Authorized return:** Change Update -> Plan Review. No implementation or
  later lifecycle authority is granted.

## Current review result

The plan is complete but not stable. Five accepted plan corrections must be
applied as one consolidated Change Update and returned for bounded Plan Review.
Automated Evidence 1–3 and Human Acceptance 1 will be previewed again after the
correction. No roadmap effect or owner decision is required at this point.

## Change Update return

- **Implemented findings:** Review Findings 1–5.
- **Exact changed paths:** `proposal.md`, `design.md`, `tasks.md`, all six
  schema-reported files under `specs/`, and this review record.
- **Recovery correction:** The fixed taxonomy is removed. Recovery is optional;
  every authorized failure-and-repair pair is exact and finite; common fault
  types are examples; and no-recovery plans state that no successor is
  authorized.
- **Provenance correction:** A privacy-safe record must still verify its
  dependent derivation and claim. Otherwise the measure is unqualified and the
  comparison is blocked while narrower safe evidence remains.
- **Runtime correction:** Permission helps only when it enables an observation
  that is then performed. Approval or waiver alone cannot prove an unobserved
  fact or admit its dependent comparison.
- **Specification correction:** The plan now uses full `MODIFIED` blocks for
  existing experiment-selection, readiness, initiation, review, execution, and
  delivery-review rules. Genuinely new provenance and runtime requirements
  remain `ADDED`.
- **Proof correction:** Automated Evidence 1–3 now claim only the written
  contract, representative fixture behavior, lifecycle instruction presence,
  and distribution boundaries. They explicitly do not claim universal future
  agent compliance.
- **Prior checkpoint:** Working commit
  `3c016d9c92cf9584891f9d40271ef91de81dfe9a`; immutable run base
  `95a285577e45bb272d589564010b14e9a1872743`.
- **Current tree:** Run-owned correction is uncommitted pending bounded Plan
  Review and safe amendment of the working commit.
- **Archive applicability:** OpenSpec 1.8.0 reports 11 deltas across the same six
  capabilities. Each `MODIFIED` requirement exists in the accepted spec and
  preserves every accepted scenario; each `ADDED` requirement name is new.
- **Validation:** Status remains complete, strict OpenSpec validation passes,
  30 focused planning, improvement, evidence, readiness, and distribution
  tests pass, and `git diff --check` passes.
- **Invalidated claims:** The original fixed-taxonomy design, the ambiguous
  privacy fallback, authority-as-runtime-cure wording, nine-addition delta
  shape, and universal-looking automated proof claims are superseded.
- **Preserved claims:** The approved outcome, six capability boundary,
  standalone route, packet adoption, dependency order, documentation plan,
  Human Acceptance 1, historical immutability, privacy boundary, and lack of
  implementation or external authority remain unchanged.
- **Limitations:** Fixture and structural tests still do not prove universal
  agent compliance. The motivating evidence remains one local experiment.
- **Return route:** Automatic bounded Plan Review of the corrected complete
  plan.

## Bounded Plan Review return

- **Entry:** Automatic return from the consolidated Change Update.
- **Coverage:** `bounded`. The correction changed only the exact nine planning
  paths named in the packet plus this review record. The outcome, capability
  boundary, standalone route, dependency, documentation plan, and human
  acceptance meaning stayed fixed.
- **Stage 1 mode:** Context-integrated. The initial review already used the one
  permitted isolated Stage 1 reviewer for this target and run.
- **Review Finding 1:** Resolved. Recovery is optional and pair-specific; fault
  types are examples; no-recovery plans grant no successor.
- **Review Finding 2:** Resolved. Privacy-safe provenance must verify the
  dependent derivation and claim or the measure and comparison are rejected.
- **Review Finding 3:** Resolved. Permission matters only when it enables an
  observation that then occurs; waiver alone does not prove identity or admit
  the dependent comparison.
- **Review Finding 4:** Resolved. The final inventory has 11 deltas across the
  same six capabilities. Every `MODIFIED` requirement preserves the full
  accepted scenario set, and both `ADDED` requirement names are new.
- **Review Finding 5:** Resolved. Automated proof is limited to the normative
  contract, representative fixture behavior, lifecycle instruction presence,
  and distribution boundaries, with universal agent compliance excluded.
- **Simpler complete alternative:** Updating only the shared testing prose
  would not close the observed lifecycle enforcement gap. The corrected plan
  keeps one canonical method, uses thin lifecycle duties, adds no platform,
  and requires only claim-relevant fixtures. Removing another planned surface
  would leave either experiment selection, pre-build execution, or final
  provenance review without its required behavior contract.
- **Archive applicability:** Passed by direct comparison under OpenSpec 1.8.0.
  Validator and manual scenario-set inspection agree.
- **Minimum sufficiency:** Passed. The plan forms one coherent rules-and-
  enforcement outcome, has present risk-reduction value, includes its required
  documentation and proof, and can be delivered in one governed execution
  after its overlapping dependency is resolved.
- **Roadmap impact:** None. The change remains standalone and the archived
  roadmap remains background.
- **Overlap:** Safe for planning. Execution remains gated on completing or
  otherwise resolving `make-planning-artifacts-owner-readable` and re-reading
  its accepted overlapping surfaces.

## Evidence and acceptance preview

- **Automated Evidence 1:** Clear, proportional, and feasible. It proves the
  written measurement and provenance contract against representative cases,
  not universal behavior.
- **Automated Evidence 2:** Clear, proportional, and feasible. It exercises one
  maintenance-only complete path and rejects the named malformed, derived, and
  manual-scoring cases without claiming to cover every apparatus.
- **Automated Evidence 3:** Clear, proportional, and feasible. It checks
  lifecycle duties, direct distribution, absence of a second source mirror,
  OpenSpec, and project integration while preserving the structural-test
  limitation.
- **Human Acceptance 1:** Clear and appropriately timed after delivery review.
  It asks the owner to explain the practical evidence boundary from one plain
  example. Acceptance remains pending and is not inferred by this review.

## Final result

The corrected plan is Apply-ready and **Plan-Reviewed stable**. Review Findings
1–5 are resolved. Strict OpenSpec validation, focused tests, archive-
applicability comparison, link and packet checks, and formatting checks pass.
No implementation, experiment, acceptance, completion, publication, or
external authority is granted. Change Execute requires a separate qualified
owner instruction after the overlapping owner-readability change is complete
or otherwise resolved.

## Execution requalification correction

- **Trigger:** After the owner-readability predecessor completed, Change
  Execute found that the reviewed plan still required nonexistent
  `.openspec-kit/skills/` mirrors even though the accepted distribution
  contract ships `.agents/skills/osgk-*/` directly.
- **Owner direction:** On 2026-08-24 the owner authorized correcting the plan
  and asked whether the active bounded adaptive experiment authority proposal
  should be included.
- **Correction:** Proposal, design, tasks, and this record now require direct
  skill distribution and explicitly prohibit a second source mirror. No delta
  specification, capability, lifecycle duty, evidence label, acceptance
  obligation, dependency, or external effect changed.
- **Adaptive-authority assessment:** Not adopted. That proposal would permit
  one unpredicted technical repair, while this reviewed plan deliberately
  requires exact named failure-and-repair pairs. Adoption would materially
  change recovery authority, owner-control boundaries, requirements, tests,
  and risks. The proposal remains active advisory work for a separately
  authorized change.
- **Return route:** Bounded Plan Review of these four corrected paths, followed
  by resumption of the already authorized Change Execute only if the plan is
  stable.

## Execution requalification bounded review

- **Coverage and mode:** Bounded, context-integrated review of `proposal.md`,
  `design.md`, `tasks.md`, and this record. No delta specification or approved
  behavior changed, so no second isolated reviewer was warranted.
- **Distribution correction:** Passed. `.openspec-kit/distribution.txt`
  declares `.openspec-kit/` and `.agents/skills/osgk-*/`; the corrected plan
  updates the four source skills directly, creates no `.openspec-kit/skills/`
  mirror, and preserves the generated `openspec-*` exclusion.
- **Adaptive-authority disposition:** Passed as `not adopted`. The active
  proposal is related advisory evidence but would add unpredicted-repair
  authority that contradicts this plan's exact pair-specific recovery model.
  It remains available for a separate governed change and has no effect here.
- **Protected meaning:** Preserved. Measurement usefulness, full executable
  qualification, safe provenance, runtime-setting truth, exact finite
  recovery, four lifecycle duties, documentation, Automated Evidence 1–3,
  Human Acceptance 1, standalone status, permissions, and external-effect
  boundaries are unchanged.
- **Validation:** Strict OpenSpec validation passed; eight focused readiness
  and direct-distribution tests passed; `git diff --check` passed.
- **Result:** The corrected plan is Plan-Reviewed stable and Apply-ready. The
  owner's earlier Change Execute authority remains applicable, so execution
  resumes automatically from the corrected plan.
