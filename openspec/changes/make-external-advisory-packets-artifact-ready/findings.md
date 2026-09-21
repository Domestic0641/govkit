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
