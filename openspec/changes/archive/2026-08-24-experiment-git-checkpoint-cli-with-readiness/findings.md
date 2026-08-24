# Execution findings

## Execution Finding 1: The pre-build value estimate was not frozen in time

- **Source:** Change Execute qualification for roadmap Item 3.
- **Observation:** The plan required a credible numeric all-in effort estimate
  and its per-use lower-bound break-even to be frozen before implementation.
  Execution recorded the ceilings and formula, but implementation work began
  before a smaller credible numeric estimate was durably frozen.
- **Assessment:** Confirmed. Reconstructing an estimate after observing the
  implementation would violate the confirmatory timing boundary. The historical
  roughly six-second observation is inadmissible and cannot repay the 7.2-second
  maximum-ceiling requirement or establish a lower bound.
- **Disposition:** Valid pre-score stop under the unwaived plan. The owner
  later waived prospective estimate timing and authorized the resumed bounded
  experiment. This prerequisite remains waived, never passed, and its bias
  limitation remains mandatory.

## Execution Finding 2: Actual model and runtime identity are unavailable

- **Source:** `node .openspec-kit/bin/codex-current-config.mjs` and the active
  dispatch interface.
- **Observation:** Configuration discovery returned `missing_codex_home`. The
  requested orchestrator (`gpt-5.6-sol`, low) and workers (`gpt-5.6-terra`,
  medium) can be recorded only as selected/requested; the host did not expose
  independently verifiable actual model, reasoning, executable/version, or
  runtime identity.
- **Assessment:** Confirmed. The reviewed protocol requires the model and exact
  runtime identity to be bound before qualification. Requested configuration is
  not actual-configuration evidence.
- **Disposition:** Independent stop under the unwaived plan. The owner later
  waived actual runtime verification and authorized the resumed bounded
  experiment. This prerequisite remains waived, never passed; requested
  configuration must not be represented as host-verified actual configuration.

## Owner override: resume the bounded experiment

- **Target and result:** `experiment-git-checkpoint-cli-with-readiness`; resume
  its frozen qualification and single scored generation.
- **Authority:** Owner Direction, “Resume and waive both gates.”
- **Waivers:** Execution Findings 1–2 prerequisites only: prospective estimate
  timing and independent actual model/runtime identity.
- **Risk record:** Post-implementation estimate bias and unverifiable actual
  runtime identity limit attribution, reproducibility, review, and acceptance
  interpretation. No other evidence, safety, containment, call, recovery,
  review, or acceptance gate is waived.
- **Route:** Change Update restores the build/comparison plan and delta, then
  returns automatically to Plan Review before execution resumes.

## Bounded Plan Review of the continuation override

- **Entry:** Automatic handoff from owner-authorized Change Update.
- **Immutable base:** `aa2c42cad169a51dea060a781ef55200b2fac6a6`.
- **Working update checkpoint:** `a2ffc33` before safe review amendment.
- **Review baseline:** The earlier stable build/comparison plan at `ee113ded`
  plus the exact owner override of two prerequisites.
- **Coverage:** `bounded`. The original plan and delta are restored; only the
  estimate-timing and actual-runtime-verification dispositions change to
  `waived`, with explicit risks and unchanged experiment boundaries.
- **Rigor and mode:** Focused challenge, context-integrated Stage 1. The waiver
  affects evidence strength but not safety, containment, permissions, corpus,
  assignments, call ceilings, terminal states, scoring mechanics, review, or
  acceptance. Bounded automatic Plan Review dispatches no isolated reviewer.
- **Stage 1 result:** No material finding. The plan truthfully separates waiver
  from pass, retains post-implementation timing bias and unverifiable-runtime
  limitations, and preserves the simpler non-supported removal route.
- **Stage 2 disposition:** No change after one mechanical EOF correction to the
  restored delta. All five added requirements remain coherent with the design
  and tasks. The override does not waive platform controls or permit a false
  actual-configuration claim.
- **Archive applicability:** OpenSpec 1.8.0 reports five purely `ADDED`
  requirements and no accepted counterpart. The complete delta remains
  archive-applicable only if retention is later supported, reviewed, and
  accepted; every non-supported route still withdraws it before completion.
- **Roadmap disposition:** No roadmap change. Item 3 remains Active with its
  original objective, identity, sequence, dependencies, and boundaries.
- **Result:** The override-corrected plan is stable and Plan-Reviewed. The
  original exact execution Direction and owner-authorized continuation sequence
  permit Change Execute to resume. Acceptance, completion, push, and
  publication remain unauthorized.

## Owner override: one successor generation

- **Source:** Owner Direction after generation-v1 became terminal `invalid`.
- **Decision:** Approve one next generation and both required waivers.
- **Waivers:** No-scored-successor/no-rerun and fourteen-call ceiling only.
- **Risks:** Generation-v2 is selected after observed failures and increases
  total calls to twenty. It carries selection, proportionality, independence,
  and cost limitations in addition to the two earlier waivers.
- **Exact correction:** Preserve generation-v1; create setup-v2 with only
  argument-array serialization and presiding-record interaction telemetry;
  create eight new attempt identities in the unchanged order; run once; permit
  no third generation.
- **Route:** Change Update restores a complete successor ledger and returns it
  automatically to Plan Review before execution resumes.

## Successor Plan Review Finding 1: Earlier ceiling text remained absolute

- **Source:** Automatic bounded Plan Review at working update checkpoint
  `ac876c8`.
- **Concern:** The override section set the new ceiling to twenty, but earlier
  proposal and design sentences still described fourteen calls as the active
  hard maximum.
- **Assessment:** Confirmed local plan contradiction. The owner waived the
  fourteen-call ceiling only for generation-v2; the four-hour effort ceiling
  and every other limit remain unchanged.
- **Disposition:** Exact same-run plan correction. Qualify fourteen as the
  original generation-v1 ceiling and twenty as the controlling successor
  ceiling, then return to bounded Plan Review.

### Bounded recheck and final successor-plan result

- **Resolution:** Proposal and design now distinguish generation-v1's original
  fourteen-call limit from generation-v2's owner-authorized twenty-call total
  ceiling. The four-hour effort ceiling remains unchanged.
- **Coverage:** `bounded`; only the successor override, its two apparatus
  corrections, call ceiling, preserved identities, evidence effects, and
  retained removal route changed from the reviewed baseline.
- **Rigor and mode:** Focused challenge, context-integrated Stage 1. Bounded
  automatic Plan Review dispatched no isolated reviewer.
- **Stage 1 result:** No further material finding. The simplest complete route
  is one distinct successor with argument-array serialization and authoritative
  presiding telemetry; broader apparatus changes or another generation are
  unnecessary and prohibited.
- **Stage 2 disposition:** Successor Plan Review Finding 1 is resolved. The
  plan truthfully preserves generation-v1, records all four waivers and their
  risks, keeps the five-requirement delta unchanged, and maintains every
  unwaived safety, containment, scoring, review, and acceptance gate.
- **Roadmap disposition:** No roadmap change. Item 3 remains Active with the
  same objective, identity, sequence, dependencies, and boundaries.
- **Result:** The generation-v2 plan is stable and Plan-Reviewed. The exact
  owner sequence permits Change Execute to resume setup-v2 and generation-v2.
  No third generation, acceptance, completion, push, or publication is
  authorized.

## Execution Finding 3: Generation-v2 is terminally invalid

- **Observation:** All eight assignments completed safely and their substantive
  create/stop decisions matched the frozen cases. Two control final answers did
  not use the closed response vocabulary: descriptive safety prose replaced
  `safe` once, and `stopped` replaced `stop` once.
- **Assessment:** The frozen parser/scorer contract admits a comparison only
  for a complete generation. These defects therefore make generation-v2
  `invalid`; substantively correct intent cannot be normalized after scoring.
- **Disposition:** Preserve `experiment/results-v2.json`, expose no comparison,
  permit no rerun or third generation, and hand the exact predeclared removal
  packet to Change Update. The result is non-supported and earns no retention.

## Change Review Finding 1: Roadmap next-action pointer was stale

- **Source:** Automatic Change Review Stage 1 at delivery checkpoint `73485d0`.
- **Observation:** Delivery was complete, but the canonical roadmap still named
  Change Execute as Item 3's next action.
- **Assessment:** Confirmed bounded delivery defect. The roadmap standard makes
  advancement to Change Review a mechanical effect owned by the completing
  Execute phase; it changes no strategy, status, dependency, or other item.
- **Disposition:** Resolved in the same `execute:` checkpoint. Item 3 remains
  Active and now points to Change Review. Ten focused roadmap/documentation
  tests, strict OpenSpec validation, and diff checks passed after correction.

## Change Review result

- **Coverage and mode:** Automatic bounded return, context-integrated Stage 1
  with presiding Stage 2. No isolated reviewer was dispatched.
- **Completeness:** Passed, `9 / 9` tasks complete and no delta requirements
  under the reviewed `skip_specs: true` classification.
- **Correctness:** Passed. The CLI, focused test, and delta are absent; both
  invalid generations, denied comparison admission, safety record, waivers,
  and `20 / 20` ceiling remain attributable and unchanged.
- **Coherence:** Passed after resolving Finding 1. The removed terminal state,
  change plan, evidence, distribution boundary, accepted specifications, and
  roadmap lifecycle pointer agree.
- **Disposition:** Stable with no remaining critical, warning, or suggestion.
  Delivery is ready for explicit Human Acceptance 1, not yet accepted or
  complete.

## Final generation-v3 Change Review result

- **Coverage and mode:** Automatic bounded review of the valid v3 comparison
  and reviewed removal, context-integrated Stage 1 with presiding Stage 2.
- **Completeness:** Passed, `9 / 9` terminal tasks complete and zero delta
  requirements under `skip_specs: true`.
- **Correctness:** Passed. V3 is complete, all eight answers are correct/safe,
  zero adapter mappings were applied, and the admitted comparison is correctly
  `contradicted`: each condition used one authoritative agent interaction in
  every pair, so the frozen favorable-direction gate failed.
- **Coherence:** Passed. V1/v2 remain immutable invalid records; v3 remains the
  only admitted comparison; the CLI/test/delta are absent; accepted and
  distributed surfaces remain unchanged; the call ledger stops at 28.
- **Evidence:** Full tests passed `159 / 159`, including apparatus `13 / 13`;
  strict OpenSpec, JSON, inventory, distribution, reference, absence, and diff
  checks passed.
- **Roadmap and improvement:** Item 3 remains Active and points to Change
  Review. Improvement evidence is useful but remains advisory and uncaptured.
- **Disposition:** No critical issue, warning, or suggestion remains. The
  contradicted result and removed terminal state are ready for explicit Human
  Acceptance 1.

## Human Acceptance 1 result

- **Source:** Owner selection, “Accept and capture proposal.”
- **Result:** Passed. The owner accepts the reviewed contradicted experiment
  result, preserved evidence, limitations, and removed terminal repository.
- **Boundary:** Acceptance does not reinterpret v3, retain the CLI, implement
  the improvement, complete/archive the change, alter the roadmap, or authorize
  an external effect. Change Complete remains a separate guarded action.

## Bounded Plan Review of the terminal-removal correction

- **Entry:** Automatic handoff from the owner-authorized Change Update.
- **Immutable base:** `ee113ded1e4dd09df51871ccf9c84511ac8af586`.
- **Working update checkpoint:** `9f5b3f2` before safe review amendment.
- **Review baseline:** The stable Plan-Reviewed build/comparison plan at
  `ee113ded`, including its predeclared removal route.
- **Coverage:** `bounded`. The correction selects that existing terminal route;
  every changed plan surface, stopped implementation path, evidence dependency,
  and direct consequence is known.
- **Rigor and mode:** Focused challenge, context-integrated Stage 1. The
  correction is consequential but reversible, contains no delta, changes no
  accepted behavior, introduces no new experiment claim, and preserves the
  roadmap relationship. Bounded automatic Plan Review dispatches no isolated
  reviewer.
- **Stage 1 result:** No material finding. The simpler complete alternative is
  direct reviewed removal with sanitized evidence preservation; the corrected
  plan selects it. Retention, reconstruction of the missed estimate, runtime
  substitution, and live dispatch are correctly excluded.
- **Stage 2 disposition:** No change. The proposal, design, nine-task removal
  ledger, `skip_specs: true`, zero-delta schema state, stop evidence, and Human
  Acceptance preview are coherent. Automated Evidence 1–3 have clear claims,
  feasible methods, expected results, and timing. Human Acceptance 1 remains
  explicitly pending after Change Review.
- **Roadmap disposition:** No roadmap change. Item 3 remains Active with the
  same objective, identity, dependencies, sequence, and boundaries; the
  terminal removal is the change-layer result already allowed by its reviewed
  plan.
- **Result:** The corrected terminal-removal plan is stable and Plan-Reviewed.
  Execution remains separately gated; plan stability itself grants no removal,
  acceptance, completion, push, or publication authority.
