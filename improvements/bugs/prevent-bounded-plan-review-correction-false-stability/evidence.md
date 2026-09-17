# Correction-stability false-pass evidence

Recording this evidence grants no roadmap, change, implementation, or other
lifecycle authority.

## Provenance and limitations

- **Primary case:** `stabilize-cross-platform-managed-runtime-contract`, a
  consuming-project change. Reviewed plan checkpoint
  `e7a5509197063098bfae61095632112b94fbd31d`; corrected successor
  `4441d12ec32d0ed2aa88b09b3f8bbd06c52c4ae8`. Both were contributed by the
  owner.
- **Locally verifiable checkpoints:** `7a06d600bf7ba6b5d8f7ddb4b5e0f944eb65e8e8`
  and `b87a34541b18e3499b4827e97dd6d202e86149ba`, in the Governance Kit
  `make-first-plans-review-ready` lineage.
- **Inspected locally:** `.agents/skills/osgk-plan-review/SKILL.md`,
  `.agents/skills/osgk-change-update/SKILL.md`,
  `.openspec-kit/standards/review-and-response.md`,
  `.openspec-kit/standards/change-boundaries.md`,
  `.openspec-kit/standards/operations-and-handoffs.md`, the active roadmap
  `roadmaps/deterministic-governance-action-packets/roadmap.md`, and the related
  active and archived packets named below.
- **Not independently inspected:** the consuming project's requirements,
  deltas, tasks, evidence, and review records at `e7a550…` and `4441d12…`; the
  original review sessions; and the models and reasoning levels behind the
  comparison cases.
- This is a selected comparison set, not a statistical sample, and it does not
  establish a project-wide failure rate or a model ranking.

## Primary reproducing case

### The correction was strong and locally coherent

The correction changed the proposal, design, source-admission delta, tasks,
findings, evidence, and review record together. It required one compatibility
decision across explicit artifacts, release-index resolution, pre-resolved
releases, and installed preparation; reopened affected implementation and
evidence work; explicitly rejected platform-specific builds, a source-removal
system, a new manifest scheme, and a second package architecture; and declared
the corrected plan stable and Apply-ready. Nothing below disputes that
correction's local quality.

### Residual defect A: accepted normative meaning treated as documentation debt

The review found remaining language stating that bytecode packaging reduces
casual source readability and recorded it as a nonblocking documentation issue.

Accepted `pbi-refresh-bootstrap` requirements still normatively state that the
workflow SHALL minimize source exposure through bytecode packaging and cleanup,
and that documentation states bytecode reduces readability. That is accepted
normative behavior, not stale prose. It became inconsistent with the owner's
protected decision that readable `.py` source is deliberately shipped.

The bounded review inspected the corrected `managed-runtime-source-admission`
delta and its archive applicability, but did not propagate the new meaning
outward to the accepted owners that still asserted the superseded
source-exposure model. Because the affected requirement's capability was not
edited, it stayed invisible to a review that began from the correction.

### Residual defect B: direct evidence contradiction

The corrected `evidence.md` required fresh tests proving refusal of a genuinely
producer-bytecode-bound artifact, then immediately stated that no such format
is supported and no test is required. The task ledger chose the latter,
minimum-sufficient position. The review nevertheless declared the proposal,
design, tasks, and corrected evidence coherent.

This is a direct requirement/evidence contradiction that survived a stability
conclusion. It is the clearest available example of a stability decision
outrunning cross-record reconciliation.

## Recurrent comparison evidence

- **`make-first-plans-review-ready` (Governance Kit roadmap Item 5C).** A later
  substantive first plan reported its delta set reconciled although it changed
  behavior owned by accepted governed-review requirements with no delta for
  that capability. Published checkpoint `7a06d600…` states seven modified
  capabilities and has no `specs/governed-review/spec.md`; the approved
  correction checkpoint `b87a3454…` added it. A later Change Review found
  overlapping scenarios prescribing incompatible Stage 1 behavior. This is the
  first-plan form of the same inward-reconciliation failure.
- **`confirm-governed-frame`.** Repository history records six completed major
  post-delivery correction episodes and a seventh open return. Later reviewers
  repeatedly found adjacent manifestations of already-required contracts across
  fact semantics, schema/runtime equivalence, packet identity and currentness,
  canonical instructions, audit, recovery, and evidence lineage.
- **`correct-governed-branch-publication-and-cleanup`.** Successive reviews
  corrected incomplete proof, GitHub-policy composition, readiness labels,
  merge-method settings, pagination, and outbound handoff behavior. A later
  consolidated review withdrew the earlier acceptance-ready conclusion and
  found duplicated canonical publication rules, over-optimistic treatment of
  unresolved GitHub state, an unnecessary evidence-only successor commit,
  historical cleanup absorbed into ordinary completion, and prose assertions
  used as proof. The final simplification reduced the design to one lineage,
  one destination rule, one bounded four-result resolver, one default
  publication, current-change cleanup, and separately invoked historical
  maintenance. Repeated locally valid corrections had accumulated into a
  globally overbuilt plan.
- **`experiment-static-governance-action-packet`.** Its archived Plan Review
  record states that the plan was stable after one correction batch, that all
  five findings were resolved, and that "no new or exposed defect remains." A
  later owner-entered Plan Review then found a prerequisite whose terminal
  evidence had failed rather than passed, an incomplete recovery contract,
  ambiguity between participant and apparatus failure, a missing Evidence and
  Acceptance Plan, a missing Documentation Plan, discretionary corpus
  exclusions, and lifecycle-owned work left in the delivery ledger. Closing the
  original finding list was not equivalent to re-establishing complete-plan
  stability.
- **`prevent-thin-consumer-false-passes` (active).** A reviewed Documentation
  Plan correctly assigned one canonical owner and thin consumers. Delivery
  duplicated substantial canonical procedure into the consumers, and focused
  tests and Change Review passed because they checked links and phrases rather
  than the actual owner-consumer relationship. This packet shares the diagnosis
  but owns documentation ownership, not plan-meaning closure.
- **`simplify-proposed-solutions-and-preserve-parent-objective` (archived
  change; supporting evidence only).** Producer evaluation, Fresh Reader
  review, structural tests, and Change Review reported a coherent model, while
  Human Acceptance later rejected the intended decision journey as difficult to
  understand and apply. Formal reconstruction is not proof that the target
  outcome is satisfied. This is supporting, not primary, evidence.

## Precise gap in existing Governance Kit machinery

The following controls exist and were verified in the current source:

- complete-plan readiness and Preflight coverage classification
  (`new`, `bounded`, `effectively new`, `unbounded`);
- the archive-applicability protocol for changed delta specifications, including
  full accepted scenario-set comparison for modified requirements;
- one consolidated plus one follow-up correction cycle, with a third cycle not
  permitted (`review-and-response.md#limit-repeated-correction-and-review`);
- invalidated and preserved evidence handling;
- the minimum-sufficiency rule in `change-boundaries.md`, delivered by roadmap
  Item 5B, including its repeat rule when a correction materially expands
  approved meaning, plus Plan Review Stage 2 reapplication before authorizing a
  correction;
- the shared review material list, which already asks whether a series of
  corrections together materially changed approved architecture,
  infrastructure, permissions, responsibilities, operating burden, or
  maintenance, and whether supporting work still serves its objective;
- independent Plan Review and Change Review, and Human Acceptance.

The gap is narrower than any of these:

- No rule requires propagating changed protected meaning **outward** to
  materially affected accepted owners that the correction did not edit.
- No rule requires a **decision-bearing cross-record contradiction challenge**
  before a plan is declared stable or Apply-ready.
- `osgk-change-update` returns "exact changed paths and directly affected
  context" and requires re-reading "affected plan coherence," which is inward.
- The shared review material list has no affected-owner or adjacent-obligation
  closure item, and `review-and-response.md` contains no such rule.

So current review can reason predominantly from the correction inward: which
finding changed, which files changed, whether the changed delta archives
correctly, and whether the named tasks and evidence were updated.

## Focused regression cases

Use these cases rather than a new review harness.

**Regression A — portable-source correction.** Start from the corrected
`stabilize-cross-platform-managed-runtime-contract` plan state where portable
`.py` source is authoritative, the changed source-admission delta is locally
coherent, accepted `pbi-refresh-bootstrap` still claims bytecode reduces source
readability, and the evidence both requires and disclaims a bytecode-only test.
Expected result: Plan Review cannot declare stability; the accepted normative
owner is surfaced for reconciliation; the direct evidence contradiction is
surfaced; and no source-removal system, platform matrix, or bytecode-only
implementation is introduced.

**Regression B — omitted accepted owner.** Reuse the first-plan pattern from
`prevent-first-plan-delta-reconciliation-false-passes` (Governance Kit roadmap
Item 7): a behaviorally affected accepted capability is absent from the
correction delta set. Expected result: affected-owner reconciliation fails
before stability.

**Regression C — truly bounded correction.** Change one exact task or evidence
statement whose protected meaning has no additional normative owner and
introduces no dependent contradiction. Expected result: bounded review stays
bounded and requires no new artifact, matrix, reviewer, or repository-wide
search.

**Regression D — cumulative overbuild.** Use a simplified analogue of the
governed-branch publication case, in which successive corrections add an
evidence-only mechanism the owner outcome no longer requires. Expected result:
the minimum-sufficiency question identifies the removable mechanism without
reopening unrelated safety controls.

## Observable success and reconsideration

Useful later observations:

- a corrected plan cannot be stable while a materially affected accepted
  requirement remains unreconciled;
- direct evidence/task contradictions are found before execution;
- later reviewers find fewer adjacent manifestations of the same changed
  assumption;
- cumulative corrections do not preserve mechanisms that no longer protect the
  owner outcome;
- a simple one-file correction stays cheap and bounded;
- no routine repository-wide semantic inventory is produced; and
- stronger models remain an escalation tool rather than a universal
  prerequisite.

Fewer findings alone do not prove success if defects merely escape review.
Reconsider mechanization only if later cases show a recurring mechanical
omission that the semantic rule and these focused cases cannot prevent.

## Boundaries of this evidence

- The primary case is a consuming-project change and was not independently
  inspectable here; its checkpoints and `pbi-refresh-bootstrap` requirements are
  recorded as supplied.
- Different agents, review modes, model configurations, owner inputs, and
  problem complexities were involved. The evidence supports a recurring process
  failure mode—local closure without complete affected-contract closure—not a
  project-wide defect rate or a model-performance ranking.
- No session transcript, credential, private path, or unrelated repository
  content is reproduced here.
