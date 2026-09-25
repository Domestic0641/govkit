# Change Review Findings

## Preflight

- **Entry provenance:** Automatic handoff from Change Execute, followed by the
  owner's Direction to use owner-operated external Stage 1.
- **Delivery checkpoint:** `950bad9cd84f949e0904af6674623a726e491120`.
- **Reviewed-plan checkpoint:** `502573b6252acc066626c78fbf12157b746b8712`.
- **Coverage:** `new`; this is the first independently reviewed delivery.
- **Stage 1 route:** Owner-operated external, read-only advisory review of the
  published delivery checkpoint.
- **Roadmap relationship:** Standalone; no roadmap effect.
- **Scope:** Five delivered paths: Operations, the packet template, Getting
  Started, the task ledger, and delivery evidence.
- **Risk and complexity:** Bounded documentation-contract change with material
  authority and retention boundaries, no runtime service or migration, and
  high reversibility.
- **Evidence dependencies:** OpenSpec 1.8.0 status, Apply instructions, strict
  validation, direct delta comparison, the three triggered test groups,
  `git diff --check`, and Human Acceptance 1.

## External Stage 1 applicability and preservation

The owner-supplied packet is applicable to the named repository, change,
branch, delivery checkpoint, workflow, and reviewed-plan checkpoint. It claims
only read-only Stage 1 work and leaves all local review and lifecycle duties to
the presiding agent.

This record and `evidence.md` preserve the packet's material conclusions,
reasons, finding, proof limitations, and recommended disposition. A separate
durable copy would duplicate the useful source reasoning, so none is retained.
The supplied packet remains advisory and grants no authority.

## CR-S1-001 — Human Acceptance must use the actual returned packet

- **Source:** External Change Review Stage 1.
- **Classification:** Nonblocking acceptance condition; no implementation,
  plan, or roadmap defect.
- **Evidence:** The prepared specimen in `evidence.md` satisfies Task 4.3 but
  is fenced, contains a checkpoint placeholder, and was prepared before the
  real owner-operated interaction. The returned Stage 1 packet is the actual
  eligible external response bound to checkpoint `950bad9c`.
- **Disposition:** Accept with no delivery change. Use the returned packet for
  Human Acceptance 1 after local evidence verification; never infer the
  owner's judgment.
- **Roadmap effect:** None.

## CR-OWNER-001 — The governing plan substituted the wrong outcome

- **Source:** Owner Feedback Item 1 supplied directly to Change Review Stage 2.
  This is owner input, not a manufactured Stage 1 finding.
- **Concern:** The intended change was to make strong external advisory
  reasoning ready for faithful realization in each receiving workflow's native
  artifacts. The stable plan instead made the external agent's final response
  a self-contained Markdown document that could be saved verbatim.
- **Material claim:** Verified. The proposal, design, delta, tasks, delivery,
  evidence, and prior review records consistently implement and assess the
  narrower Markdown-presentation outcome. Delivery checkpoint
  `950bad9cd84f949e0904af6674623a726e491120` faithfully implements that plan,
  but plan conformance cannot establish the owner's intended outcome because
  the plan itself is defective.
- **Root cause:** The failure occurred while the original external Change
  Initiate advisory work was incorporated. The receiving agent materially
  reinterpreted “artifact-ready” to mean that the packet itself should be a
  Markdown artifact. The intended meaning was that external reasoning should
  be ready for faithful realization into the native artifacts owned by the
  receiving workflow. Existing non-repetition and source-preservation rules
  did not prevent that substitution during translation into OpenSpec planning
  artifacts.
- **Source consequence:** The current `external-advisory.md` retains the
  narrowed interpretation and is not a sufficiently faithful substantive
  source for rebuilding the plan. Its packet-presentation conclusion must not
  be treated as the source of truth for the replacement plan. Change Update
  must restore the original substantive advisory objective under its separately
  qualified authority.
- **Protected meaning affected:** The governing problem, intended behavior,
  architecture, capability surface, workflow-specific realization, task
  decomposition, evidence strategy, and Human Acceptance meaning all require
  replacement-level correction. The existing change identity, standalone
  treatment, no-roadmap relationship, historical lineage, and separation of
  planning from later implementation remain preserved.
- **Disposition:** `accept`; `blocking now`; response class `plan correction`.
- **Roadmap effect:** No roadmap change. The same existing OpenSpec change is
  the correct correction boundary.
- **Affected plan surfaces:** `proposal.md`, `design.md`, `tasks.md`, the
  current delta specification set, `external-advisory.md`, the Evidence and
  Acceptance Plan, the Documentation Plan, necessary planning/support records,
  and the existing Plan Review record.
- **Delivery and evidence consequence:** The current delivery is rejected for
  acceptance. Its Automated Evidence remains truthful historical proof that
  `950bad9c` implemented and validated the rejected plan under the recorded
  conditions; it does not establish the corrected outcome. Human Acceptance 1
  for the Markdown-presentation outcome is invalidated and is not eligible to
  be presented or reused.
- **Required route:** replacement-level Change Update -> effectively-new Plan
  Review. Later implementation removal and corrected delivery require a stable
  replacement plan and separate Change Execute authority before returning to
  Change Review.
- **History and mutation boundary:** Preserve published delivery checkpoint
  `950bad9cd84f949e0904af6674623a726e491120`, its predecessors, and all review
  successors. Do not amend, reset, revert, force-push, delete, or rewrite those
  checkpoints. This Stage 2 disposition authorizes no plan edit, source rollback,
  implementation, acceptance, publication, completion, or archive action.

## Stage 2 result

**Rejected for acceptance; blocking plan correction required.**
CR-OWNER-001 supersedes the earlier acceptance-readiness conclusion without
manufacturing a new Stage 1 finding or invalidating the narrower Stage 1
conformance assessment. No Human Acceptance remains eligible under the current
plan. The same change remains the correct container, no roadmap effect is
created, published history remains immutable, and no implementation rollback
has occurred. The next lifecycle action is one replacement-level Change Update
that restores the original substantive external-advisory objective before
replanning; this review does not start or authorize that action.

## Replacement delivery review

### Preflight and external source preservation

- **Entry provenance:** Owner-supplied external Change Review Stage 1 packet.
- **Delivery checkpoint:** `1e3bde77ee671c10156c9aecb8c5c9b88453208a`.
- **Reviewed-plan checkpoint:** `8e11ee173b5af47964761df3513ffc30c60fd2bc`.
- **Coverage:** `effectively new`; the packet reviews the complete replacement
  delivery after rejection of `950bad9c`.
- **Applicability:** The current Paseo worktree, governed branch, clean state,
  repository identity, and delivery checkpoint match the packet. OpenSpec
  1.8.0 reports complete planning artifacts and 22/22 tasks complete.
- **Roadmap relationship:** Standalone; no roadmap effect.
- **Source preservation:** This section and the corresponding replacement
  evidence preserve the packet's two material findings, reasons, affected and
  preserved surfaces, proof limitations, and recommendations. The packet
  remains advisory and grants no mutation, acceptance, completion, archive,
  or publication authority.

### CR-RP-S1-001 — Workflow skills make required realization optional

- **Source:** Owner-supplied external Change Review Stage 1.
- **Verified concern:** The `change-initiation`, `plan-review`, and
  `change-review` deltas require artifact-, correction-, or remediation-ready
  external work when their stated conditions are met. Their delivered skill
  consumers instead say the work `may` provide that realization, which makes
  the required behavior discretionary.
- **Assessment:** `blocking now`; implementation defect against an adequate
  stable plan.
- **Disposition and response:** `accept`; `local correction`. Preserve
  Operations, Review & Response, the packet template, Improvement Capture,
  Roadmap Develop, all seven deltas, and the current architecture and
  non-goals. Correct only the three thin workflow consequences so each retains
  the reviewed conditional obligation without requiring elaborate treatment
  for every finding or strengthening Review & Response's common `MAY`.
- **Affected paths:** `.agents/skills/osgk-change-initiate/SKILL.md`,
  `.agents/skills/osgk-plan-review/SKILL.md`, and
  `.agents/skills/osgk-change-review/SKILL.md`.
- **Evidence consequence:** Repeat same-context rewrite and direct delta
  comparison for the corrected passages, `git diff --check`, and only the
  distribution/release checks triggered by the distributable skill changes.
  Preserve unaffected OpenSpec, archive-applicability, and documentation proof.
- **Authority and route:** No roadmap or protected-plan change. This review has
  no execution authority, so the owner must invoke Change Execute for the exact
  implementation-only correction, which then returns to this Change Review.

### CR-RP-S1-002 — Pre-delivery recovery does not prove Human Acceptance 1

- **Source:** Owner-supplied external Change Review Stage 1.
- **Verified concern:** The replacement evidence calls the corrected planning
  journey the Human Acceptance venue. That journey predates the corrected
  external-advisory contract and followed bespoke owner recovery instructions.
  It proves that the retained advisory and replacement plan align, but not that
  a receiving agent following the delivered contract will preserve that work.
- **Assessment:** `blocking now`; acceptance-readiness evidence defect, with no
  additional source-code or plan defect established.
- **Disposition and response:** `accept`; `local correction`. Preserve the
  journey as supporting fidelity evidence, but record Human Acceptance 1 as
  pending. After corrected delivery and verification of prerequisite automated
  evidence, use the next genuine owner-authorized external Change Initiate
  journey or a cheaper faithful post-delivery venue approved by Change Review
  Stage 2. Do not manufacture permanent test machinery or infer this acceptance
  from the external Change Review packet.
- **Affected path:**
  `openspec/changes/make-external-advisory-packets-artifact-ready/evidence.md`.
  Task 8.4 remains truthful as preparation only; its completion does not record
  the observation or owner acceptance.
- **Authority and route:** No roadmap or protected-plan change. The evidence
  correction belongs in the same exact Change Execute correction batch as
  CR-RP-S1-001; Human Acceptance remains unavailable until the correction
  returns and its prerequisite proof passes.

### Replacement Stage 2 result

**Not acceptance-ready; one implementation-only correction batch is
required.** Both external findings are accepted. The stable plan and standalone
roadmap classification remain unchanged. Human Acceptance is not yet eligible.
The owner must next invoke Change Execute for the three thin skill corrections
and the evidence correction above; that correction then returns to this Change
Review for bounded verification.

### Bounded correction review

- **Correction checkpoint:** `06208c0baa79b19b7709603dd972fafce803187b`,
  with review predecessor `1f1ea1a4dd49a5216c9f9a91e32fa43813a04fdb`.
- **Coverage:** `bounded`; the three workflow-local skill passages, corrected
  Human Acceptance evidence, and their dependent distribution/release proof.
- **CR-RP-S1-001 resolution:** Resolved. Each skill now preserves the stable
  delta's conditional obligation. The common Review & Response `MAY`, Stage 2
  authority, proportionality, and all preserved surfaces remain unchanged.
- **CR-RP-S1-002 resolution:** Resolved as an evidence defect. The recovery
  journey is retained only as alignment evidence, and Human Acceptance 1 is
  explicitly pending a faithful post-delivery observation and owner judgment.
- **Verification:** Direct delta comparison, strict OpenSpec validation,
  `git diff --check`, and all 15 triggered distribution/release checks passed.
  The initial dirty-source release stop was resolved by the clean working
  checkpoint rerun and is recorded in `evidence.md`.
- **Disposition:** The correction is stable. It introduces no new defect and
  changes neither the plan nor the roadmap relationship. Automated evidence is
  verified; Human Acceptance 1 is the only unresolved acceptance condition.

## Owner Feedback after bounded correction

### Preflight, applicability, and source preservation

- **Source:** Owner Feedback supplied as an External Governed Work Packet
  directly to Change Review Stage 2. This is human input, not a manufactured
  Stage 1 finding.
- **Packet checkpoint:** `1e3bde77ee671c10156c9aecb8c5c9b88453208a`.
- **Reviewed-plan checkpoint:** `8e11ee173b5af47964761df3513ffc30c60fd2bc`.
- **Current checkpoint:** `113b1f1e7daf19500b7081ba819f1a3dbce74ff3`.
- **Applicability:** The packet addresses the same repository, change,
  standalone roadmap relationship, replacement plan, and external-advisory
  architecture. Its two earlier defects are reconciled with their bounded
  correction: `CR-RP-S1-001` remains resolved by the required conditional
  language, and `CR-RP-S1-002` remains resolved as an evidence defect with
  Human Acceptance 1 pending. The packet's broader architecture concern is
  not superseded by that correction.
- **Admission override:** The owner explicitly waived Paseo admission for
  consuming this packet and proceeding. The working tree was clean and the
  OpenSpec 1.8.0 compatibility preflight was healthy before this record write.
  Actual Git overlap or drift remains a stop.
- **Source-preservation result:** This finding and the corresponding evidence
  preserve the packet's lifecycle architecture, transport distinction,
  fidelity boundaries, affected surfaces, non-goals, and recommended
  correction shape. The owner supplied the complete packet in the governing
  conversation; the durable records retain every decision-bearing element
  needed for correction and review, so a second packet copy is not required.

### CR-OWNER-002 — Complete the shared lifecycle contract and thin its consumers

- **Concern:** The delivered architecture centralizes important behavior in
  Operations, but the five eligible workflow skills still restate role,
  realization, fidelity, and authority concepts; Review & Response and Change
  Update describe overlapping transfer behavior. The duplication weakens one
  canonical contract and leaves detail-preservation gaps between external
  reasoning, host validation, protected-meaning confirmation or Stage 2, and
  canonical materialization.
- **Material claim:** Verified. Operations owns direction, the external
  reasoning boundary, prior-work treatment, affected-only reopening, and
  source retention, while workflow skills repeat variants of the same actor,
  host-validation, realization, and authority rules. Current shared text
  treats host validation mainly as current facts rather than also naming
  decision-bearing behavior and compatibility observations. Planning &
  Exploration does not explicitly prevent a concise protected-meaning
  confirmation from replacing detailed advisory realization. Review &
  Response permits actionable realization but does not explicitly carry
  accepted realization through Stage 2 into correction. These are coherent
  gaps in the stable plan, not failures of the bounded implementation fix.
- **Assessment:** `blocking now`; `pending owner decision`; response class
  `plan correction`. Deferral would leave the change's central fidelity
  outcome dependent on duplicated wrappers and unspecified compression
  boundaries, while Human Acceptance 1 is still pending and the change has
  not been accepted.
- **Recommended protected meaning:** Use `external advisory agent` as the one
  actor name. Make Operations the complete reusable contract organized by
  lifecycle moment: purpose and route selection; outbound assignment;
  advisory performance; returned work; applicability and host validation;
  adoption of validated substance; and source preservation. Host validation
  includes the least elaborate faithful fact, command, smoke, integration,
  generated-artifact, runtime, or visual observation that can materially
  change the result. Validated advisory realization is prior work and the
  default proposed meaning, subject to minimum-sufficiency, safety, authority,
  evidence, protected-meaning, and Stage 2 gates; those gates may reject
  unsupported complexity but do not authorize silent redesign.
- **Transport meaning:** Preserve the whole-response, start/end-delimited
  External Governed Advisory Handoff because it crosses Passio Mobile. Do not
  impose that envelope on a normally returned External Governed Work Packet.
  One requested return packet remains ordinary Markdown; when an assignment
  explicitly requests several independent packets, each may be returned in a
  separate copy-pastable Markdown code block with minimal surrounding text.
  This is transport behavior, not a new packet schema.
- **Planning fidelity:** Owner-facing protected-meaning confirmation explains
  decision-bearing outcome, boundaries, consequences, and material choices;
  it does not replace detailed validated advisory realization. Actual writers
  materialize from confirmed protected meaning, validated realization, host
  results, and explicit divergences together rather than reconstructing the
  detailed result from the shorter confirmation alone.
- **Review fidelity:** Review & Response owns external Stage 1 composition,
  proportionate actionable realization, and the Stage 1-to-Stage 2 fidelity
  bridge. Stage 2 evaluates realization with its finding; accepted realization
  remains part of the accepted result unless explicitly rejected, narrowed, or
  superseded, and material divergence and evidence consequences are recorded.
  Change Update consumes accepted realization as prior work and adapts only
  current OpenSpec mechanics, confirmed meaning, host results, and explicit
  Stage 2 divergences.
- **Thin consumers:** Change Initiate, Improvement Capture, Roadmap Develop,
  Plan Review, and Change Review retain only their local admission, write,
  validation, review, checkpoint, and lifecycle consequences. Their shared
  external-advisory explanations move to Operations or Review & Response.
  Change Update receives only the local rule needed to consume accepted review
  realization. A successful correction should make these wrappers visibly
  shorter.
- **Preserved meaning and non-goals:** External advisory work remains
  read-only and advisory. The receiving governed agent retains current-host
  validation, writes, owner confirmation, Stage 2, acceptance, and lifecycle
  authority. Mechanical host adaptation remains allowed; substantive
  contradictions reopen only dependent material. Preserve proportional source
  reasoning. Add no registry, parser, universal schema, orchestration layer,
  packet store, model policy, fidelity scorer, transcript system, database,
  or lifecycle phase.
- **Minimum-sufficiency result:** One shared lifecycle contract with thin
  adapters is simpler and more complete than adding separate transport,
  confirmation, review-transfer, or fidelity mechanisms. A wording-only local
  correction would not cover the accepted requirements, protected-meaning
  bridge, and Stage 2 transfer behavior. No new capability or roadmap item is
  warranted unless direct accepted-spec comparison during Change Update proves
  an ownership gap.
- **Affected planning surfaces:** `proposal.md`, `design.md`, `tasks.md`,
  `specs/governed-work/spec.md`, `specs/governed-review/spec.md`, only the
  workflow-local delta requirements needed for thin-consumer consequences,
  the Documentation Plan, `plan-review.md`, and related review/evidence
  records. Change Update must directly compare every modified delta with its
  accepted owner and use current OpenSpec diagnostics.
- **Likely later delivery surfaces:** Operations, Review & Response, Planning
  & Exploration, the work-packet template, Change Initiate, Change Update,
  Plan Review, Change Review, Improvement Capture, and Roadmap Develop; owner
  guidance only if the corrected contract otherwise remains unclear. This is
  an implementation forecast, not current delivery authority.
- **Evidence and acceptance consequence:** Require strict OpenSpec validation,
  direct accepted-spec and archive-applicability comparison, `git diff
  --check`, existing triggered documentation/distribution/release checks, and
  direct inspection of canonical ownership and wrapper reduction. Add no prose
  presence framework. Human Acceptance 1 remains a genuine post-delivery
  Change Initiate journey, or another Stage-2-approved faithful temporary
  venue, and must show detailed realization surviving validation,
  confirmation, and writing with explicit divergences and no unnecessary
  machinery.
- **Roadmap effect:** No roadmap change. The correction preserves the same
  standalone outcome and fits the existing change and execution boundary.
- **Required route if confirmed:** bounded Change Update -> bounded Plan Review
  -> Change Execute remediation -> originating Change Review. Execution,
  acceptance, completion, and publication remain separately gated.

### Stage 2 status for CR-OWNER-002

The feedback is materially valid and the recommended response is one
consolidated protected-plan correction, not a set of independent wording
fixes. Stage 2 cannot accept or route that changed protected meaning from
general continuation direction alone. Owner confirmation of the concrete
before-and-after meaning and correction sequence remains required. Until then,
the current delivery is not acceptance-ready and Human Acceptance 1 is not
eligible.

### CR-OWNER-002 owner confirmation

The owner confirmed the exact correction with “agree” after asking whether the
finding came from the recently shared external advisory packet. This authorizes
only Change Update -> bounded Plan Review -> Change Execute remediation ->
originating Change Review. It does not authorize implementation before stable
Plan Review, acceptance, publication, or roadmap mutation.

## CR-OWNER-002 bounded remediation review

- **Preflight:** Automatic bounded return from Execute checkpoint
  `bb065e321124de9091f8921b32eecad393666ff0`; context-integrated Verification.
- **Conformity:** The delivery implements every corrected requirement and all
  ten remediation tasks. Operations and Review & Response own shared behavior;
  Planning & Exploration owns the write-time bridge; Change Update and the
  five workflow consumers are thin local adapters.
- **Minimum sufficiency:** The correction removes 70 lines of repeated consumer
  guidance while adding the lifecycle, transport, host-validation, and fidelity
  rules once in their canonical owners. No unplanned mechanism or authority
  transfer appears.
- **Disposition:** No implementation, plan, complexity, evidence, or roadmap
  defect remains. Automated Evidence 1 and 2 are supported within their tested
  conditions. Human Acceptance 1 remains the only unresolved condition.

## CR-OWNER-003 — Execute direction was treated as a redundant approval gate

- **Source:** Owner feedback during Human Acceptance 1.
- **Observed failure:** With one exact pending `CR-OWNER-002` route in the
  visible governed frame, the owner's Direction “execute” was not consumed as
  approval to complete the required correction-and-execution sequence. The
  presiding agent asked the owner to approve `CR-OWNER-002` again.
- **Presentation failure:** `CR-OWNER-002` was an internal review identifier,
  but the approval request relied on that identifier without making its plain-
  language meaning clear: centralize the external-advisory lifecycle rules,
  preserve detailed validated advisory work through approval and writing, and
  remove duplicated shared rules from individual workflow skills.
- **Assessment:** Human Acceptance 1 is not satisfied. The behavior contradicts
  the intended no-repeat outcome for an unchanged owner decision and made the
  external-advisory journey awkward.
- **Disposition:** Blocking acceptance; response class `plan correction` unless
  current shared authority rules already unambiguously permit the intended
  contextual interpretation. The corrected behavior is: when the reliable
  visible frame contains one exact pending correction-and-execution route and
  the owner directs “execute,” consume that Direction as approval for that
  route rather than requesting the same approval again. Ambiguous, multiple,
  stale, or changed pending decisions still require clarification.
- **Authority boundary:** This feedback records the failed acceptance result
  and desired behavior. It does not authorize acceptance, publication, archive,
  or an unrelated expansion of implicit approval.

## CR-OWNER-004 — External-review detail must not leak into the owner journey

- **Source:** Owner feedback during failed Human Acceptance 1.
- **Finding:** External reviewer provenance, packet mechanics, internal finding
  identifiers, and review-record detail are inputs to the presiding governed
  workflow. They must not become extra owner decisions or require the owner to
  translate internal labels.
- **Required owner journey:** Stage 2 presents its recommended disposition in
  plain language, including the practical change, preserved boundaries,
  consequences, and requested decision. When the owner approves that
  disposition, the workflow records the decision and routes it to the next
  governed phase without asking the owner to separately approve the external
  finding, its identifier, or the same unchanged correction.
- **Preserved boundaries:** Stage 2 still owns applicability, disposition,
  authority, records, and routing. External review remains advisory. Ambiguous,
  multiple, stale, materially changed, or unauthorized choices still stop for
  clarification. Approval does not imply acceptance, publication, archive, or
  authority outside the presented sequence.
- **Assessment status:** Owner-supplied Change Review feedback, pending external
  Stage 1 assessment and presiding Stage 2 disposition. No plan or delivery
  mutation is authorized by this record.

### Stage 2 disposition for CR-OWNER-003 and CR-OWNER-004

- **External Stage 1 source:** Owner-returned External Governed Work Packet
  inspected exact published checkpoint
  `219888fc1a597a8bc18e634691e950662d0ed2d3`. Its provenance, limitations,
  accepted-contract comparison, implementation recommendation, preserved
  boundaries, evidence consequences, and remaining host checks were validated
  against the current admitted workspace and review records.
- **Material claim:** Verified. Accepted behavior already requires Stage 2 to
  explain the practical decision in plain language, obtain one exact
  confirmation, reuse unchanged authority, and avoid redundant confirmation.
  Planning & Exploration already requires the recommendation, before-and-after
  meaning, consequences, preserved surfaces, decision, and route. Another plan
  requirement would duplicate this protected meaning.
- **Disposition:** `accept`; `blocking now`; response class `local correction`.
  The delivery remains unready for acceptance because the observed journey
  exposed an internal finding label as the apparent approval object and then
  requested the same unchanged approval again. This is an implementation and
  workflow-presentation defect against an adequate stable plan, not a plan or
  roadmap defect.
- **CR-OWNER-003 applicability:** The durable record identifies one exact
  pending `CR-OWNER-002` correction-and-execution route in the visible frame
  when the owner directed `execute`, followed by a request to approve
  `CR-OWNER-002` again. No recorded checkpoint, scope, consequence, protected
  meaning, or authority change explains the repeated request. Hidden runtime
  reasoning is unavailable, so this conclusion is bounded to the visible frame
  and recorded interaction. Ambiguous, multiple, stale, changed, or
  unauthorized routes still stop for clarification.
- **Exact local correction:** At the Review & Response Stage 2 briefing
  boundary, keep provenance, packet mechanics, finding labels, and record
  identifiers as review-record detail. Ask the owner to decide the practical
  change and sequence after explaining preserved behavior and material
  consequences. Show an identifier only when it helps traceability or
  disambiguation; never require the owner to interpret or approve it
  separately. After unambiguous approval, map the decision to the internal
  findings and correction packet. Ask again only for a new material choice,
  changed scope, stale state, ambiguity, or missing authority.
- **Minimum sufficiency:** The canonical correction surface is
  `.openspec-kit/standards/review-and-response.md`. Change Review already links
  to the shared Stage 2 and same-context rules; leave
  `.agents/skills/osgk-change-review/SKILL.md` unchanged unless implementation
  inspection proves that a single thin pointer is necessary. Add no external-
  advisory-specific approval path, template, identifier protocol, or plan
  artifact change.
- **Preserved behavior:** Stage 2 retains applicability, disposition,
  authority, records, routing, acceptance, and completion decisions. External
  advice remains advisory and durably attributed. Decision-relevant provenance
  remains explainable in owner-friendly terms. Approval remains exact and does
  not authorize acceptance, completion, archive, publication, roadmap mutation,
  or unrelated work.
- **Roadmap effect:** No roadmap change.
- **Authority and route:** The packet and this disposition authorize review
  records only. Implementation requires owner-invoked Change Execute for the
  exact local correction, followed by bounded return to this originating Change
  Review. Acceptance and completion remain separately gated.

### Bounded review of the owner-facing correction

- **Preflight:** Automatic bounded return from clean Execute checkpoint
  `68479bd002764a76e7ef154a5adea727c8b4f9ce`; context-integrated review in the
  same admitted Paseo workspace. OpenSpec 1.8.0 is healthy and reports complete
  planning artifacts and 32/32 completed tasks.
- **Conformity:** Review & Response now asks the owner to decide the practical
  recommendation rather than its internal record identity. It maps unambiguous
  approval to the relevant findings and correction packet, and asks again only
  for a new material choice, changed scope, stale state, ambiguity, or missing
  authority. This implements the accepted Stage 2 disposition without changing
  protected plan meaning.
- **Minimum sufficiency:** The correction is confined to the canonical shared
  owner. No Change Review skill pointer, packet template, plan artifact, delta,
  identifier protocol, approval type, or external-advisory-specific route was
  added.
- **Preserved behavior:** Stage 2 authority, durable provenance, useful
  traceability, exact approval scope, ambiguity stops, acceptance, completion,
  archive, publication, and roadmap boundaries remain unchanged.
- **Disposition:** The redundant-approval and internal-identifier defects are
  resolved at the delivery level. No implementation, plan, complexity,
  evidence, or roadmap defect was introduced. Automated Evidence 1 and 2
  remain supported within their tested conditions. Human Acceptance 1 remains
  unresolved and is not inferred.

## CR-OWNER-002 canonical-ownership correction

- **Source:** Owner Feedback supplied directly to Change Review Stage 2 after
  the bounded owner-facing correction. This extends the architectural concern
  already represented by `CR-OWNER-002`; it does not create a duplicate
  finding or replace `CR-OWNER-003` or `CR-OWNER-004`.
- **Verified concern:** Operations currently combines external-advisory
  purpose, routing, outbound transport, Git publication, advisory performance,
  return transport, host validation, adoption, and source preservation in one
  long section. The five eligible workflow skills still carry repeated
  explanatory wrappers. That ownership is harder to follow than the existing
  canonical-owner rule permits.
- **Disposition:** `accept`; `blocking now`; response class `plan correction`.
  Create one dedicated External Advisory standard for advisory semantics;
  retain generic exact-state transfer, checkpoint publication, and recovery in
  Operations; retain harness placement and supported transfer in Harness
  Workspaces; and retain review-specific Stage 1 and Stage 2 composition in
  Review & Response.
- **Accepted-spec consequence:** Keep `governed-work` as the capability owner,
  but change its semantic ownership from Operations owning the shared advisory
  procedure to External Advisory owning that procedure while Operations owns
  the generic transfer and publication mechanics it reuses. Preserve
  review-specific behavior in `governed-review` and thin only directly affected
  workflow-local deltas after direct accepted-spec comparison.
- **Minimum-sufficiency result:** Consolidate existing meaning without a new
  registry, route state, packet schema, database, controller, orchestration
  system, lifecycle phase, session abstraction, model policy, or duplicate Git
  algorithm. The new standard plus thinned consumers must be materially shorter
  and easier to scan than the current Operations section plus wrappers; no
  fixed line quota is required.
- **Protected meaning preserved:** Eligible workflows, read-only advisory role,
  Passio Mobile outbound envelope, ordinary single-packet return, explicit
  multi-packet transport, host validation, owner and Stage 2 gates, faithful
  adoption, source preservation, acceptance boundaries, standalone change
  identity, and no-roadmap classification remain unchanged.
- **Relationship to other findings:** The split supports the no-repeat rule in
  `CR-OWNER-003` and the owner-facing Stage 2 rule in `CR-OWNER-004` without
  replacing either finding or exposing their identifiers as owner decisions.
- **Validation and evidence:** Refresh direct accepted-spec and
  archive-applicability comparison for every changed delta; run strict OpenSpec
  validation, link and distribution checks triggered by the changed surfaces,
  `git diff --check`, and direct inspection of canonical ownership, lifecycle
  flow, wrapper reduction, and absence of prohibited machinery. Human
  Acceptance 1 remains pending for a genuine post-delivery advisory journey.
- **Roadmap effect:** None. The correction preserves the standalone outcome and
  remains inside this change.
- **Confirmed route:** The owner approved the consolidated correction and
  sequence with “appove.” The authorized sequence is Change Update -> bounded
  Plan Review -> Change Execute remediation -> originating Change Review. This
  approval grants no acceptance, completion, archive, integration,
  publication, or roadmap authority.

### Canonical-ownership remediation review

- **Preflight:** Automatic bounded return from clean Execute checkpoint
  `3348c74029293f49cd1cc5be724c9d0556b1b9a7` in the admitted Paseo
  workspace. OpenSpec 1.8.0 is healthy, planning is complete, and all 41 tasks
  are done.
- **Conformity:** External Advisory now owns advisory semantics. Operations owns
  generic checkpoint, publication, exact-state transfer, and recovery
  mechanics. Harness Workspaces retains harness-specific placement and Review
  & Response retains external Stage 1 and Stage 2 composition. Planning &
  Exploration, Change Update, and the five eligible workflows are thin
  consumers with their exact local consequences.
- **Documentation:** Purpose precedes procedure, lifecycle order is explicit,
  the canonical actor name is consistent, and owner guidance distinguishes
  governed-agent-first, external-advisory-agent-first, and inbound continuation
  without duplicating Git mechanics. The managed block, packet template, kit
  overview, and references point to the new owner.
- **Minimum sufficiency:** Delivery adds one standard and removes the long
  semantic section and repeated wrappers. It adds no registry, route state,
  schema, database, controller, orchestration system, phase, session
  abstraction, model logic, or duplicate publication algorithm.
- **Accepted behavior and proof:** All seven `MODIFIED` deltas preserve their
  accepted scenarios; strict validation passes. The 16 triggered documentation,
  distribution, and release checks pass from the clean delivery checkpoint,
  and `git diff --check` passes.
- **Disposition:** No new correction is required. Automated Evidence 1 and 2
  are supported within their tested conditions. Human Acceptance 1 remains
  pending and is not inferred from documentation or structural checks.
- **Roadmap effect:** None.

### Current Change Review result

The corrected delivery is technically review-stable but not acceptance-ready.
The remaining gate is the existing Human Acceptance 1: one genuine
owner-authorized external Change Initiate journey, or another cheaper faithful
venue approved by Change Review Stage 2, must show that detailed advisory
realization survives host validation, confirmation, and canonical writing
without repeated unchanged decisions. No acceptance, completion, archive,
integration, or publication action is authorized.

## External-first and workflow-output clarification

- **Source and disposition:** The owner identified two remaining delivery
  ambiguities and directed their smallest correction. Direct comparison with
  the stable plan and current deltas classifies both as implementation and
  documentation defects, not protected-plan changes: external-first entry
  already requires discovery through root `AGENTS.md`, and the named skills
  already own workflow-native realization. The bounded correction is accepted
  for Change Execute remediation and automatic return to this Change Review.
- **Correction:** External Advisory now tells an external advisory agent to
  enter through root `AGENTS.md`, select one of the five eligible workflows,
  read its named `osgk-*` skill, and bind external-first work to the appropriate
  exact checkpoint. Each eligible skill states only its workflow-local output
  consequence; Change Initiate requires applicable artifact-by-artifact first-
  plan realization, while the review skills point to Review & Response's
  correction-ready or remediation-ready rules.
- **Preserved architecture:** External Advisory remains the semantic owner;
  Operations retains generic exact-state transfer and publication mechanics;
  Review & Response retains review composition; Planning & Exploration retains
  the protected-meaning bridge; the packet template remains generic. Host
  validation, source preservation, thin consumers, authority boundaries, and
  packet transport are unchanged.
- **Minimum sufficiency and roadmap:** No route registry, artifact schema,
  manifest, parser, importer, orchestrator, lifecycle state, model behavior,
  accepted-spec change, owner decision, or roadmap effect was introduced.
  Human Acceptance 1 remains pending and is not inferred from this correction.

### Bounded remediation review

- **Preflight:** Automatic return from clean Execute checkpoint `eeefe946` in
  the admitted Paseo workspace. Coverage is bounded to the six source edits and
  their dependent documentation, distribution, and release proof.
- **Conformity:** The shared standard now makes external-first discovery and
  checkpoint prerequisites explicit. All five skills state only their local
  realization consequence. Change Initiate covers every applicable first-plan
  artifact without making design or support material unconditional, and the
  review skills defer their method to Review & Response.
- **Architecture and scope:** No protected architecture changed. External
  Advisory, Operations, Review & Response, and Planning & Exploration retain
  their approved ownership. The root entry and generic packet template remain
  sufficient and unchanged. No shared method leaked into the thin consumers,
  and no new owner decision or roadmap effect was introduced.
- **Disposition:** The two ambiguities are resolved with no new finding or
  correction required. Automated Evidence 1 and 2 remain supported within the
  newly tested conditions. Human Acceptance 1 remains pending; the delivery is
  technically review-stable but not acceptance-ready.
