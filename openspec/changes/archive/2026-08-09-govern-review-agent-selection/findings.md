# Execution findings

## Implementation Finding 1 — bootstrap admission conflicts with the retained new-plan route

- **Source:** execution inspection on 2026-08-09.
- **Affected surface:** the retained `Adaptive upstream planning workflow`
  requirement in `openspec/specs/change-initiation/spec.md`, the added
  bootstrap-admission requirement, Change Initiate, and the OpenSpec
  integration guide.
- **Evidence:** the retained requirement requires `openspec-propose` for a
  clear new change. The installed upstream Propose workflow creates the change
  and all planning artifacts in one operation. The added bootstrap requirement
  permits only the initial scaffold after bootstrap admission and requires
  ordinary existing-change admission before any planning-artifact mutation.
  Therefore no implementation can keep Propose as the clear-new default and
  reliably interpose ordinary admission before proposal/spec/design/task
  writes.
- **Impact:** the stable plan needs an explicit disposition of the new-change
  authoring route and a coherent MODIFIED accepted requirement; treating the
  added requirement as merely additive would leave contradictory accepted
  behavior.
- **Stage 2 assessment:** accepted. This is a `plan correction`: the retained
  Propose-first rule and the reviewed two-stage admission sequence are
  mechanically incompatible. The correction preserves the approved outcome,
  upstream ownership, runtime pin, evidence plan, permissions, and standalone
  status. It changes no roadmap-layer meaning and adds no external or
  destructive effect.
- **Governing response:** Change Update must modify the complete retained
  new-plan routing requirements so a new target is scaffolded after bootstrap
  admission, admitted through ordinary preflight, and then completed through
  the schema-reported artifact workflow. Existing incomplete-plan cadence and
  all review, execution, and acceptance boundaries remain unchanged.
- **Affected planning surfaces:** the `change-initiation` delta, Design's
  upstream-composition and migration wording, Tasks only if needed for exact
  coverage, and this disposition record.
- **Route:** exact Change Update, followed automatically by bounded Plan Review
  in this presiding context. Execution remains stopped until that plan is
  stable.
- **Status:** implemented by the consolidated Change Update. The corrected
  delta preserves all eight accepted scenarios for `Adaptive upstream planning
  workflow` and all four accepted scenarios for `Initiation creates the first
  complete plan and delegates later edits`.
- **Preserved work:** the bootstrap preflight utility, compatibility contract,
  focused fixtures, and execution evidence are within the intended outcome but
  remain unaccepted pending the corrected plan.

## Implementation Finding 2 — retained first-plan scenario contradicts proportional routing

- **Source:** Change Update coherence inspection on 2026-08-09.
- **Affected surface:** the retained `Initiation creates the first complete
  plan and delegates later edits` requirement in
  `openspec/specs/change-initiation/spec.md` and the change's shared governed
  review delta.
- **Evidence:** the retained `First plan becomes complete` scenario says Plan
  Review “must select isolated Stage 1” for every first plan. The reviewed
  shared rule requires context-integrated Stage 1 for automatic Verification-
  tier first plans and isolation only for higher-rigor `new` or `effectively
  new` plans.
- **Stage 2 assessment:** accepted as a `plan correction`. The stale scenario
  is directly inside the approved review-routing outcome. Replacing its
  absolute isolation clause with proportional Plan Review routing preserves
  the original Initiate/Plan Review ownership boundary and creates no new
  roadmap, permission, external, or acceptance effect.
- **Governing response:** include the complete retained requirement in the
  `change-initiation` delta, change only its new-change bootstrap composition
  and first-plan mode clause, and preserve every other requirement and
  scenario.
- **Route:** one consolidated Change Update covering Implementation Findings 1
  and 2, followed by bounded Plan Review in this presiding context.
- **Status:** implemented by the consolidated Change Update. The first-plan
  handoff now delegates mode selection to proportional Plan Review routing.

## Change Update return

- **Implemented findings:** Implementation Findings 1–2.
- **Changed plan paths:**
  `openspec/changes/govern-review-agent-selection/specs/change-initiation/spec.md`
  and `openspec/changes/govern-review-agent-selection/design.md`.
- **Direct effect:** every new change uses bootstrap admission, upstream New
  only for scaffolding, ordinary admission, then either the remaining Propose
  complete-plan mechanics or confirmed item-by-item Continue cadence. The
  first-plan handoff now consumes the shared proportional routing rule.
- **Preserved claims:** standalone status, runtime pin, upstream artifact
  ownership, schema-driven paths, evidence labels, review/acceptance authority,
  rollback, permissions, and all unaffected accepted scenarios.
- **Invalidated proof:** the prior direct delta-to-accepted applicability
  comparison for `change-initiation`; all unrelated plan proof remains valid.
- **Recheck:** strict validation passes; direct comparison reports all eight
  and all four accepted scenario titles preserved in the two MODIFIED
  requirements; `skip_specs` remains absent/false; `git diff --check` passes.
- **Limitations and uncertainty:** implementation work remains uncommitted and
  outside this plan-correction packet. No unresolved planning choice remains.
- **Return route:** bounded Plan Review in this presiding context, then resume
  the originating Change Execute only if the corrected plan is stable.

## Bounded Plan Review recheck

- **Preflight:** automatic return from Change Update; prior plan baseline
  `07e66bc4c1b5913a06d64dc0b18cad4cf9f535ef`; corrected working commit
  `4b82ac3`; coverage `bounded`; rigor Focused because the correction changes
  two interacting new-change routing requirements; Stage 1 context-integrated
  with no reviewer dispatch.
- **Stage 1 result:** the corrected requirements consistently interpose
  bootstrap and ordinary admission around upstream scaffolding while retaining
  upstream ownership of artifact mechanics. The first-plan scenario now
  delegates mode selection to the shared proportional rule. No new material
  finding remains.
- **Scope proof:** both corrected MODIFIED requirements preserve every accepted
  scenario title (eight and four respectively). Other plan artifacts, evidence
  labels, risks, authority, roadmap status, and acceptance obligations remain
  unchanged.
- **Validation:** OpenSpec 1.8.0 preflight, strict change validation, direct
  archive-applicability comparison, `git show --check`, and `git diff --check`
  pass. `skip_specs` remains absent/false.
- **Result:** stable Apply-ready corrected plan. Existing execution authority
  remains applicable to the unchanged delivery outcome and may resume from the
  corrected checkpoint.

## Execution disposition

- **Implementation findings:** no implementation defect remained after the two
  accepted plan corrections above. The delivery implements the corrected
  stable plan without further protected-plan change.
- **Validation:** focused and full tests pass; strict validation passes for this
  change; every MODIFIED requirement preserves its accepted scenarios;
  distribution/managed-block parity, links, UTF-8, scoped-diff, and whitespace
  checks pass.
- **Independent documentation evidence:** the fixed Terra/low fresh-reader
  pass found no material issue. Actual model/reasoning telemetry was not
  exposed and is recorded as unavailable rather than inferred.
- **Unrelated diagnostic:** repository-wide strict validation remains red only
  for accepted-scenario omissions in the active
  `strengthen-project-exploration` change. That target is outside this run's
  scope and was not changed.
- **Acceptance:** Automated Evidence 1–6 is satisfied. Human Acceptance 1 and
  lifecycle acceptance remain pending Change Review and the owner.

## Feedback Item 1 — expose the producer settings

- **Source:** owner Direction during Change Review on 2026-08-09.
- **Request:** expose the root agent's model and reasoning details unless doing
  so is extremely complex.
- **Assessment:** accepted as a review-record evidence correction. The active
  Codex thread's rollout record exposes effective per-turn `model` and
  `effort` values, so recovering the facts required only bounded read-only
  inspection. Building Governance Kit behavior around that private host-file
  format would be brittle, host-specific, and outside this delivery's portable
  contract, so no implementation or plan surface is changed.
- **Result:** `evidence.md` now records the actual producer timeline:
  Terra/high initially, followed by Sol/medium before the delivery checkpoint.
  The transient Sol/high selection did not become an effective work-turn
  context.
- **Review consequence:** this corrects “unknown producer” to a truthful mixed
  producer. It does not unblock automatic isolation because the authoritative
  table defines no row or reduction rule for a delivery produced under two
  configurations. The frozen manual reviewer packet remains the valid route.
- **Roadmap impact:** none; this is a standalone change and a record-only
  correction.

## Feedback Item 2 — add a Codex current-configuration helper

- **Source:** owner Direction during Change Review on 2026-08-09.
- **Request:** incorporate a special Codex-specific helper that makes the
  currently selected model easy to find.
- **Verified concern:** Codex stores effective per-turn model and reasoning in
  the active thread rollout record, but the delivery provides no supported
  way for a workflow to retrieve those values. Reading static configuration is
  insufficient because thread overrides and mid-run switches can differ.
- **Protected meaning:** the Producer field identifies the configuration that
  creates a result; actual is preferred, selected is a labeled fallback, and
  a reviewer must not infer a completed result's producer from whatever
  configuration happens to be current later.
- **Assessment:** accept as a `plan correction`. A private Codex helper used by
  the Producer workflow belongs to this change, but its interface, privacy
  boundary, failure behavior, snapshot semantics, documentation, and proof
  must be planned explicitly before implementation.
- **Governing response:** add one distributable read-only helper that resolves
  the active `CODEX_THREAD_ID`, reads only model/reasoning/timestamp fields
  from the matching Codex rollout record, and returns structured current
  effective configuration plus relevant transitions. It must expose no prompt,
  reasoning content, credential, token, or unrelated metadata; must fail
  closed on absent, ambiguous, malformed, or unsupported state; and must never
  substitute static defaults for thread evidence without an explicit
  selected-only label.
- **Affected surfaces:** proposal/design only where needed to clarify the
  approved producer mechanism; governed-work or governed-review delta
  requirements; tasks and Automated Evidence 4; `.openspec-kit/bin/`, the
  profile/Governance guidance that consumes the snapshot, focused tests,
  documentation, and lifecycle evidence.
- **Route:** Change Update -> bounded Plan Review -> Change Execute -> the
  originating Change Review. No roadmap effect, permission expansion,
  external effect, archive, completion, push, or publication is authorized.
- **Status:** implemented by Change Update. The corrected plan adds the helper
  contract to the proposal, governed-work delta, design, tasks, and Automated
  Evidence 4 while preserving the original outcome and all accepted scenarios.

## Feedback Item 3 — resolve Producer only for automatic isolated review

- **Source:** owner Feedback and subsequent Direction during Change Review on
  2026-08-09.
- **Request:** stop capturing Producer in every mutation declaration. Resolve
  the presiding workflow's current model settings during Review Preflight when
  automatic routing actually selects isolated Stage 1, and deduplicate the
  resulting execution guidance under clear owners.
- **Verified concern:** Producer is consumed only by isolated reviewer
  selection. Automatic review is immediate continuation from the completed
  mutation in the same presiding workflow, while human and context-integrated
  review dispatch no isolated reviewer. Universal declaration-time capture
  therefore adds unused state and repeats one procedure across Governance,
  Operations, README, mutation skills, and profile guidance.
- **Assessment:** accept as a `plan correction`. The corrected operational
  definition treats the current presiding configuration at automatic isolated
  Preflight as the Producer of the immediately preceding mutation handoff. The
  small residual risk of a host configuration change between completion and
  Preflight is accepted; explicitly unavailable, unsupported, or conflicting
  current configuration still fails closed.
- **Governing response:** remove Producer from the canonical declaration and
  general mutation handoffs. Make the review standard own conditional timing;
  make the isolated-agent profile standard own Codex discovery, mapping,
  validation, and fallback; retain only audience-sized references and locally
  necessary safety stops in consuming surfaces. Earlier thread transitions
  remain diagnostic and do not create a mixed selection row when current state
  is unambiguous.
- **Affected surfaces:** proposal, design, tasks, governed-review and
  governed-work deltas, findings, evidence; during remediation, Governance,
  review/profile/Operations standards, distributed `osgk-*` consumers,
  installed-user and documentation guidance, helper behavior where necessary,
  and focused/integrated tests.
- **Preserved behavior:** bounded and human-entry routing, one internal
  subagent, manual packet fallback, the twelve-row reviewer mapping, fixed
  Terra/low reader, bootstrap admission, permissions, acceptance, roadmap
  status, and all unrelated delivery behavior.
- **Route:** Change Update -> Plan Review -> Change Execute remediation -> the
  originating Change Review. No roadmap mutation, acceptance, completion,
  archive, push, publication, external effect, or permission expansion is
  authorized.
- **Status:** accepted and authorized for Change Update by the owner.

## Preflight-only Producer Change Update return

- **Implemented finding:** Feedback Item 3.
- **Run base:** clean delivery checkpoint `b8302cf`.
- **Changed plan paths:** `proposal.md`, `design.md`, `tasks.md`,
  `specs/governed-review/spec.md`, removed
  `specs/governed-work/spec.md`, `findings.md`, and `evidence.md`.
- **Direct effect:** the corrected plan resolves current presiding
  configuration only after automatic Preflight selects isolated Stage 1,
  freezes that value for profile selection, keeps earlier transitions
  diagnostic, and leaves the universal Governance declaration unchanged.
- **Ownership and deduplication:** Review owns lookup timing; the isolated-agent
  profile owns Codex discovery, mapping, validation, and fallback; consumers
  retain only audience-sized references and locally necessary safety stops.
- **Preserved claims:** all routing, dispatch, reviewer-table, fresh-reader,
  bootstrap, permission, acceptance, standalone-status, and unrelated delivery
  meaning remains stable.
- **Invalidated proof:** the universal Producer declaration, mutation-boundary
  snapshots, mixed-producer selection stop, completed Tasks 3.1 and 7.2, and
  affected portions of Automated Evidence 4 and 6. Corrected Tasks 8.1-8.4 are
  execution-pending.
- **Spec classification:** `skip_specs` remains absent because isolated-review
  behavior changes. The governed-work delta is removed because the accepted
  canonical declaration remains unchanged.
- **Archive applicability:** the changed governed-review MODIFIED requirement
  preserves all six accepted profile-interface scenarios and adds nine
  coherent scenarios; removing the governed-work delta leaves all three
  accepted declaration scenarios untouched.
- **Validation:** exact-version preflight and complete planning status pass;
  strict validation reports 1/1 valid; the delta inventory reports 12 deltas;
  accepted-scenario comparison and `git diff --check` pass.
- **Return route:** Plan Review, then Change Execute remediation and the
  originating Change Review if the corrected plan is stable.

## Plan Review Finding 1 — keep declaration ownership out of governed review

- **Source:** bounded context-integrated Plan Review Stage 1 of `588b143`.
- **Finding:** the corrected governed-review requirement directly stated what
  the universal governed declaration must not contain. That repeated a schema
  decision already owned by the accepted governed-work requirement and
  weakened the intended ownership boundary.
- **Disposition:** accept as one exact `plan correction` covered by Feedback
  Item 3 Direction.
- **Correction:** state only the review-owned dependency: isolated reviewer
  selection obtains Producer through conditional Preflight and does not depend
  on a universal mutation declaration.
- **Affected surface:** `specs/governed-review/spec.md`; proposal, design,
  tasks, evidence obligations, roadmap status, and implementation scope remain
  unchanged.
- **Route:** embedded Change Update followed by bounded Plan Review recheck.

## Preflight-only Producer bounded Plan Review

- **Entry and target:** automatic Change Update return; prior stable plan
  `a3c3b8b`; automatic-entry checkpoint `81667a8`; standalone change with no
  roadmap trace or roadmap effect.
- **Preflight:** exact changed paths, removed governed-work delta, direct
  effects, invalidated proof, preserved claims, limitations, and automatic
  provenance are established. Coverage is `bounded`.
- **Rigor:** Verification. The correction is narrow, reversible, directly
  inspectable, has no permission, external, destructive, migration, security,
  or acceptance-authority effect, and leaves no credible unresolved design
  alternative. Stage 1 is context-integrated and dispatches no reviewer.
- **Stage 1:** proposal, requirements, design, tasks, ownership boundaries,
  documentation plan, evidence obligations, and lifecycle records are
  coherent. Finding 1's embedded correction removes the only cross-owner
  declaration rule; bounded recheck finds no remaining material item.
- **Archive applicability:** the governed-review profile-interface delta
  preserves all six accepted scenarios and adds nine coherent scenarios. The
  governed-work delta is absent, so the accepted declaration requirement and
  its three scenarios remain unchanged.
- **Spec classification:** `skip_specs` remains absent because conditional
  Preflight lookup changes governed-review behavior and has a coherent delta.
- **Evidence preview:** Automated Evidence 1-3 and 5 remain reusable. Tasks
  8.3-8.4 must restore the invalidated portions of Automated Evidence 4 and 6;
  no corrected implementation result is claimed yet.
- **Acceptance preview:** Human Acceptance 1 remains pending until remediation
  completes and independent Change Review presents the final behavior.
- **Result:** stable Apply-ready corrected plan. Tasks 8.1-8.4 remain open.
  Change Execute requires separately qualified implementation Direction and
  must return remediation to the originating Change Review.

## Codex-helper Change Update return

- **Implemented finding:** Feedback Item 2.
- **Changed plan paths:** `proposal.md`, `design.md`,
  `specs/governed-work/spec.md`, `tasks.md`, `findings.md`, and `evidence.md`.
- **Direct effect:** the plan now requires a distributable read-only Codex
  helper for current effective model/reasoning snapshots, transition evidence,
  privacy allowlisting, and structured fail-closed behavior. It explicitly
  preserves carried producer snapshots and mixed-producer evidence.
- **Preserved claims:** standalone outcome, authoritative reviewer table,
  routing and dispatch rules, bootstrap admission, permission boundaries,
  acceptance authority, roadmap status, and all unaffected evidence.
- **Invalidated proof:** Automated Evidence 4 and package-integrity proof for
  the new helper surface; all other automated evidence remains reusable.
- **Validation:** strict change validation, complete accepted-scenario
  comparison for the corrected MODIFIED requirement (3 accepted, 10 planned),
  absent `skip_specs`, and `git diff --check` pass.
- **Return route:** bounded Plan Review, then Change Execute and the originating
  Change Review if the corrected plan is stable.

## Codex-helper bounded Plan Review

- **Preflight:** automatic Change Update return at `80929c8`; predecessor
  review checkpoint `4b658c4`; `bounded` coverage; Verification rigor; Stage 1
  context-integrated with no reviewer dispatch.
- **Factor evidence:** the correction has one read-only private-helper surface,
  no permission or migration effect, bounded privacy risk, direct fixture and
  real-use proof, simple rollback, and one rejected static-config alternative.
- **Stage 1 result:** the helper contract consistently distinguishes current
  effective configuration from carried producer evidence, covers transitions
  and mixed runs, forbids retrospective inference and silent fallback, and
  defines a narrow privacy allowlist with structured failure behavior. No new
  material finding remains.
- **Scope proof:** the corrected MODIFIED requirement preserves all three
  accepted scenarios and adds seven coherent scenarios. All other deltas,
  decisions, tasks, evidence labels, authority, acceptance, and standalone
  status remain stable.
- **Validation:** OpenSpec 1.8.0 preflight, complete planning status, strict
  change validation, archive-applicability comparison, absent `skip_specs`,
  and `git diff --check` pass.
- **Result:** stable Apply-ready corrected plan. The owner's correction
  Direction supplies execution authority for the exact helper, consuming
  guidance, tests, documentation, and evidence; execution returns to the
  originating Change Review.

## Codex-helper execution return

- **Implemented finding:** Feedback Item 2.
- **Changed delivery surfaces:** `.openspec-kit/bin/codex-current-config.mjs`,
  Governance, README, isolated-agent and operations standards,
  `tests/codex-current-config.test.mjs`, tasks, findings, and evidence.
- **Direct effect:** Codex workflows have one easy read-only command for the
  active effective model/reasoning and transition history, with privacy
  allowlisting and structured fail-closed diagnostics. Producer guidance
  snapshots that result and preserves carried/mixed evidence.
- **Preserved claims:** selector table, reviewer dispatch, bounded routing,
  bootstrap admission, generated-workflow ownership, roadmap status,
  permissions, acceptance, and all unrelated delivery behavior.
- **Proof:** focused helper tests pass 4/4 and real active-thread use returns
  Sol/medium plus the Terra/high → Sol/medium transition without session
  content.
- **Validation:** focused tests pass 4/4; the full suite passes 64/64; strict
  change validation, all MODIFIED accepted-scenario comparisons, distribution
  and managed-block parity, links, UTF-8, helper syntax, scoped diff, and
  `git diff --check` pass. Repository-wide validation remains red only for the
  previously attributed out-of-scope `strengthen-project-exploration` change.
  The Terra/low fresh-reader found no material documentation issue.
- **Status:** implementation and execution-owned proof complete; returning
  automatically to bounded Change Review.

## Codex-helper bounded Change Review

- **Preflight:** automatic Change Execute return at `637fd17`; corrected-plan
  baseline `a3c3b8b`; exact changed surfaces and dependencies established;
  `bounded` coverage; context-integrated Stage 1 with no reviewer dispatch.
- **Upstream Verify:** completeness 23/23 tasks; correctness covers all seven
  helper/snapshot scenarios; coherence matches the feature-detection, privacy,
  transition, snapshot, and fail-closed design. No critical, warning, or
  suggestion item remains on the bounded correction.
- **Stage 2:** no correction is required. Focused 4/4, full 64/64, real-use,
  strict validation, applicability, distribution/managed-block parity, links,
  UTF-8, fresh-reader, scoped-diff, and whitespace evidence are sufficient for
  the correction.
- **Result:** Feedback Item 2 is resolved and the bounded correction is stable.
  It preserves the original whole-delivery review requirement: the earlier
  mixed-producer delivery still awaits its isolated/manual Stage 1 and Human
  Acceptance 1 remains pending.

## Preflight-only Producer execution return

- **Implemented finding:** Feedback Item 3 and Plan Review Finding 1.
- **Stable plan base:** `6302826`.
- **Changed delivery surfaces:** Governance; review, isolated-agent,
  Operations, and documentation standards; README and documentation-management
  guidance; eight `osgk-*` declaration projections; the three review workflow
  safety capsules; focused tests; tasks; findings; and evidence.
- **Direct effect:** Producer is absent from universal mutation declarations.
  Only automatic Preflight that selects isolated Stage 1 resolves the current
  presiding configuration immediately before mapping and packet freeze.
  Earlier transitions remain diagnostic; human and context-integrated paths do
  not perform lookup or isolated dispatch.
- **Ownership and deduplication:** Review owns timing, packet, dispatch, and
  the manual stop. The isolated-agent profile owns the Codex command, exact
  mapping, validation, and fallback. Operations, README, documentation, and
  workflow consumers now carry only audience-specific orientation or locally
  necessary safety boundaries.
- **Preserved claims:** bounded/human routing, one internal subagent, manual
  packet fallback, the twelve-row mapping, fixed reader, bootstrap admission,
  permissions, acceptance, standalone status, and unrelated behavior.
- **Proof:** focused tests pass 10/10; full suite passes 65/65; strict change
  validation passes 1/1; archive applicability, distribution/managed parity,
  links, UTF-8, helper syntax, scoped diff, and whitespace checks pass. The
  fresh reader found no material issue.
- **Limitation:** repository-wide strict validation remains red only for the
  previously attributed out-of-scope `strengthen-project-exploration` change.
- **Status:** implementation and execution-owned proof complete; returning
  automatically to the originating Change Review without acceptance,
  completion, archive, push, or publication.

## Whole-delivery Change Review Finding 1 — preserve new coverage for human first-result review

- **Source:** automatic first-delivery isolated Stage 1 at delivery checkpoint
  `1564e59`.
- **Finding:** the shared governed-review requirement says direct human review
  of a first result retains `new` coverage while Stage 1 stays
  context-integrated, but the lifecycle-specific change-review, plan-review,
  and roadmap-development scenarios call those first-result invocations
  `bounded`.
- **Evidence:** `specs/governed-review/spec.md` records the shared `new`
  coverage rule; `specs/change-review/spec.md`, `specs/plan-review/spec.md`, and
  `specs/roadmap-development/spec.md` contain the contradictory scenario
  results. The retained legacy scenario-title clarification does not redefine
  their result text.
- **Stage 2 disposition:** accepted as a blocking `plan correction`. Coverage
  and context ownership are distinct, and the three projections must preserve
  the shared `new` classification while keeping Stage 1 context-integrated.
- **Required route:** Change Update -> Plan Review -> Change Execute -> this
  originating whole-delivery Change Review. Re-run archive applicability and
  affected routing proof. No roadmap-layer effect is introduced.

## Whole-delivery Change Review Finding 2 — validate structured value types at the preflight boundary

- **Source:** automatic first-delivery isolated Stage 1 at delivery checkpoint
  `1564e59`.
- **Finding:** the OpenSpec preflight probe verifies required property presence
  but not the required container and scalar types. Wrong-typed values can then
  reach `.some`, `.find`, or iteration and produce generic `preflight_error`
  output instead of the promised path-specific `contract_mismatch` diagnostic.
- **Evidence:** `.openspec-kit/bin/openspec-preflight.mjs` validates paths in
  `requirePath` but assumes types for Doctor, List, Schemas, schema artifacts,
  and Templates. Existing malformed-contract fixtures cover missing fields,
  not wrong-typed containers.
- **Stage 2 disposition:** accepted as a material implementation defect under
  the existing malformed-structured-contract requirement and Tasks 2.1/2.3.
  The correction must validate expected types at the probe boundary, identify
  the exact failing contract path, and add wrong-type fixtures.
- **Required route:** include the proof obligation in the same Change Update
  correction packet, then implement it through Change Execute after Plan
  Review. It changes no approved product meaning or roadmap layer.

## First whole-delivery isolated Change Review return

- **Preflight:** automatic first-delivery provenance; no prior whole-delivery
  review baseline; coverage `new`; whole-target isolated Stage 1. The earlier
  bounded remediation returns remain evidence inputs and do not shrink the
  original review target.
- **Configuration:** current Producer resolved immediately before packet freeze
  as Codex `gpt-5.6-sol`/medium. The profile selected and requested
  `gpt-5.6-sol`/high; the isolated reviewer reported actual
  `gpt-5.6-sol`/high. Earlier Terra/high -> Sol/medium producer transitions
  remain diagnostic only.
- **Verify scorecard:** completeness 27/27 tasks; correctness blocked by the
  coverage contradiction and structured-diagnostic defect; architecture and
  ownership otherwise coherent.
- **Proof:** exact-version preflight, focused 10/10 reviewer/helper tests,
  focused 19/19 preflight tests, full 65/65 suite, strict change validation,
  archive-applicability comparison, absent `skip_specs`, and whitespace checks
  pass. Repository-wide strict validation remains limited only by the known
  unrelated `strengthen-project-exploration` change.
- **Stage 2 result:** both findings are accepted. The delivery is not stable or
  ready to present Human Acceptance 1. One exact owner decision is required to
  authorize the consolidated correction route; no acceptance, completion,
  archive, push, or publication has occurred.

## Whole-delivery findings Change Update return

- **Authority:** owner Direction “ok go” for the consolidated correction of
  Whole-delivery Change Review Findings 1–2.
- **Run base:** review checkpoint `3c394c6`.
- **Changed plan paths:** the change-review, plan-review,
  roadmap-development, and openspec-runtime-integration delta specs;
  `design.md`; `tasks.md`; `findings.md`; and `evidence.md`.
- **Direct effects:** every human first-result projection now records `new`
  coverage while keeping Stage 1 context-integrated. The bootstrap contract
  now explicitly requires presence-and-type validation at the probe boundary,
  exact-path `contract_mismatch` diagnostics, and wrong-type fixtures.
- **Preserved claims:** automatic first-delivery isolation, bounded correction
  routing, Producer lookup timing, reviewer mapping, bootstrap sequencing,
  permissions, acceptance, standalone status, and all unrelated behavior.
- **Invalidated proof:** affected routing scenario assertions and Automated
  Evidence 5's malformed-contract completeness claim. Tasks 9.1–9.4 are
  execution-pending; Human Acceptance 1 remains pending.
- **Spec classification:** `skip_specs` remains absent because accepted review
  and runtime behavior are modified through coherent deltas.
- **Return route:** automatic bounded Plan Review, then Change Execute and the
  originating whole-delivery Change Review if the corrected plan is stable.

## Whole-delivery findings bounded Plan Review

- **Entry and baseline:** automatic Change Update return at `0e69bf6`;
  predecessor whole-delivery review checkpoint `3c394c6`; standalone change
  with no roadmap trace or roadmap-layer effect.
- **Preflight:** the correction has exact changed paths, effects, invalidated
  proof, preserved claims, and owner authority. Coverage is `bounded` and
  rigor is Verification: the correction is narrow, directly inspectable,
  reversible, has no permission or external effect, and leaves no credible
  design alternative. Stage 1 is context-integrated with no Producer lookup
  or reviewer dispatch.
- **Stage 1:** the three lifecycle scenarios now agree with the shared rule
  that coverage remains `new` for a human first-result review while Stage 1 is
  context-integrated. The runtime delta and design bind wrong-type validation
  to the probe boundary and exact failed path; Tasks 9.1–9.4 provide complete
  implementation and proof coverage. No material plan defect remains.
- **Archive applicability:** all accepted scenario titles remain present in
  the four changed MODIFIED requirements. The corrected scenario meaning is
  additive or clarifying and does not omit accepted behavior.
- **Spec classification:** `skip_specs` remains absent because the plan changes
  governed review and runtime behavior through coherent delta specifications.
- **Validation:** exact OpenSpec 1.8.0 preflight, complete planning status,
  strict change validation 1/1, applicability comparison, and
  `git diff --check` pass.
- **Result:** stable Apply-ready corrected plan. The owner's consolidated
  Direction authorizes Change Execute for Tasks 9.1–9.4, which must return to
  the originating whole-delivery Change Review.

## Whole-delivery findings execution return

- **Implemented findings:** Whole-delivery Change Review Findings 1–2; Tasks
  9.1–9.4.
- **Stable plan base:** `1b2a5f7`.
- **Changed delivery surfaces:** `.openspec-kit/bin/openspec-preflight.mjs`,
  `tests/openspec-preflight.test.mjs`,
  `tests/governed-review-selection.test.mjs`, tasks, findings, and evidence.
- **Direct effects:** all three lifecycle projections are regression-guarded
  to retain `new` coverage under context-integrated human first-result review.
  Preflight validates required structured container and scalar types before
  path traversal or downstream consumption and reports exact-path
  `contract_mismatch` diagnostics.
- **Preserved claims:** bootstrap sequencing, exact runtime admission, valid
  contract behavior, review routing and isolation, Producer selection,
  permissions, acceptance, standalone status, and unrelated functionality.
- **Proof:** real OpenSpec admission passes; focused reviewer/helper/routing
  and preflight tests pass 30/30; the full suite passes 66/66; strict change
  validation, archive applicability, syntax, scoped diff, and whitespace
  checks pass.
- **Status:** execution-owned remediation is complete and returns
  automatically to the originating whole-delivery Change Review without
  acceptance, completion, archive, push, or publication.

## Whole-delivery findings bounded Change Review

- **Preflight:** automatic Change Execute return at `6e6ac24`; stable corrected
  plan `1b2a5f7`; exact implementation paths, effects, proof dependencies, and
  preserved claims established. Coverage is `bounded`, so Stage 1 is
  context-integrated with no Producer lookup or isolated redispatch.
- **Upstream Verify:** completeness 31/31 tasks. Correctness covers all three
  first-result projections and all five wrong-type contract fixtures.
  Coherence matches the reviewed probe-boundary validation design and retains
  existing exact-version, bootstrap, review-routing, and diagnostic patterns.
- **Finding 1:** resolved. Change Review, Plan Review, and Roadmap Develop each
  record `new` coverage while keeping human first-result Stage 1
  context-integrated, with focused regression protection.
- **Finding 2:** resolved. Structured types are validated before required-path
  traversal or downstream consumption, and wrong types return exact-path
  `contract_mismatch` output rather than generic `preflight_error`.
- **Stage 2:** no new correction is required. Real admission, focused 30/30,
  full 66/66, strict validation, archive applicability, syntax, scoped diff,
  and whitespace evidence are sufficient for the bounded correction.
- **Result:** the originating first whole-delivery Change Review is stable and
  acceptance-ready. Human Acceptance 1 remains the only unresolved gate; no
  acceptance, completion, archive, push, or publication has occurred.

## Feedback Item 4 — ask the owner when Producer is unavailable

- **Source:** owner Direction after stable whole-delivery Change Review on
  2026-08-09.
- **Request:** if Producer is not identifiable, ask the owner which model to
  use; treat this as a direct authorized correction. The owner also explicitly
  satisfied Human Acceptance 1.
- **Assessment:** accepted as a bounded `plan correction`. Reviewer mapping
  requires both model and reasoning, so the owner prompt requests one exact
  supported model/reasoning row. The answer is operational fallback input,
  not recovered Producer truth.
- **Governing response:** preserve the helper's structured failure and stop
  automatic dispatch before mapping. Ask for one exact supported row, record
  it as owner-provided, selected-only, and non-actual, reject ambiguous or
  unsupported answers, and resume only after a valid answer. Human and
  context-integrated review neither run lookup nor ask this question.
- **Roadmap impact:** none; the correction stays within the existing standalone
  reviewer-selection outcome and changes no permissions or external effects.
- **Route:** Change Update -> bounded Plan Review -> Change Execute -> the
  originating Change Review. Human Acceptance 1 is satisfied; completion,
  archive, push, and publication remain unauthorized.

## Owner-selected Producer Change Update return

- **Implemented finding:** Feedback Item 4.
- **Run base:** accepted-review checkpoint `e37bdfa`.
- **Changed plan paths:** proposal, design, governed-review delta, tasks,
  findings, and evidence.
- **Direct effect:** unavailable current Producer becomes an exact owner-choice
  stop instead of a terminal configuration gap. A supported answer resumes
  mapping only as owner-provided selected-only non-actual input.
- **Preserved claims:** conditional lookup timing, non-isolated non-lookup,
  helper privacy and failure truth, table authority, internal-only dispatch,
  permissions, satisfied Human Acceptance 1, standalone status, and unrelated
  behavior.
- **Invalidated proof:** the prior terminal configuration-gap assertion and
  affected Automated Evidence 4 cases. Tasks 10.1–10.4 are execution-pending.
- **Spec classification:** `skip_specs` remains absent because the correction
  changes governed-review behavior through an existing coherent delta.
- **Return route:** automatic bounded Plan Review, then Change Execute and the
  originating Change Review if stable.

## Owner-selected Producer bounded Plan Review

- **Entry and baseline:** automatic Change Update return at `e1b27b3`;
  predecessor accepted-review checkpoint `e37bdfa`; standalone change with no
  roadmap-layer effect.
- **Preflight:** coverage is `bounded` and rigor is Verification. The change
  affects one failure branch, is reversible and directly provable, adds no
  permission or external effect, and leaves no credible design alternative.
  Stage 1 is context-integrated with no Producer lookup or reviewer dispatch.
- **Stage 1:** the plan preserves helper failure truth, privacy, and the no-
  inference rule while replacing only the terminal configuration-gap outcome
  with one explicit owner decision. Requiring both model and reasoning is
  necessary to identify one authoritative table row. Invalid or ambiguous
  answers remain stopped; human and context-integrated paths never prompt.
- **Archive applicability:** the governed-review MODIFIED requirement retains
  all accepted scenarios and adds a coherent owner-choice result to the
  existing unavailable-configuration scenario.
- **Spec classification and validation:** `skip_specs` remains absent. Exact
  OpenSpec 1.8.0 preflight, complete planning status, strict validation 1/1,
  archive applicability, and `git diff --check` pass.
- **Acceptance:** Human Acceptance 1 remains explicitly satisfied; the new
  correction requires lifecycle review but does not invalidate the accepted
  selection table or representative routing observations.
- **Result:** stable Apply-ready corrected plan. The owner's direct correction
  authority covers Change Execute Tasks 10.1–10.4 and return to the originating
  Change Review.

## Owner-selected Producer execution return

- **Implemented finding:** Feedback Item 4; Tasks 10.1–10.4.
- **Stable plan base:** `bce6819`.
- **Changed delivery surfaces:** review-and-response and isolated-agent-profile
  standards; focused governed-review and Codex-helper tests; tasks, findings,
  and evidence. The three review workflow consumers continue to reference the
  shared procedure and do not duplicate it.
- **Direct effect:** an unavailable, unsupported, or ambiguous automatic
  isolated Producer lookup now stops before mapping and asks one owner question
  for an exact supported model/reasoning row. A valid answer is recorded as
  owner-provided, selected-only, and non-actual before mapping resumes; invalid
  answers stay stopped. Human and context-integrated paths never prompt.
- **Preserved claims:** helper diagnostics and privacy, no inference or static
  fallback, table authority, internal-only dispatch, non-isolated routing,
  permissions, satisfied Human Acceptance 1, standalone status, and unrelated
  behavior.
- **Proof:** focused tests pass 10/10; full suite passes 66/66; strict change
  validation, archive applicability, distribution/managed parity, UTF-8,
  scoped diff, and whitespace checks pass. The Terra/low fresh reader found no
  material ambiguity or harmful duplication.
- **Status:** execution correction complete and returning automatically to the
  originating Change Review without completion, archive, push, or publication.

## Owner-selected Producer bounded Change Review

- **Preflight:** automatic Change Execute return at `6b5586b`; stable corrected
  plan `bce6819`; exact paths, effects, invalidated proof, and preserved claims
  established. Coverage is `bounded`, so Stage 1 is context-integrated with no
  Producer lookup or isolated reviewer dispatch.
- **Upstream Verify:** completeness 35/35 tasks. Correctness covers failed
  lookup, exact owner question, supported and invalid answers, truthful
  selected-only records, preserved diagnostics, mapping resume, and
  non-isolated non-prompt. Coherence retains single owners for timing and
  profile validation without workflow duplication.
- **Stage 2:** no correction is required. Focused 10/10, full 66/66, strict
  validation, archive applicability, distribution/managed parity, UTF-8,
  fresh-reader, scoped diff, and whitespace evidence are sufficient.
- **Acceptance:** Human Acceptance 1 remains explicitly satisfied and was not
  inferred or invalidated by this correction.
- **Result:** stable reviewed delivery with automated evidence and Human
  Acceptance complete. The change is acceptance-ready for Change Complete;
  completion, archive, push, and publication have not occurred.
