# Prevent bounded Plan Review correction false stability

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Prevent bounded Plan Review correction false stability
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

Plan Review can correctly disposition a material finding, route a bounded
Change Update, and then declare the returned plan stable because the named
finding and the edited surfaces are coherent. The consequences of the changed
protected meaning can still remain unreconciled elsewhere.

Two forms have been observed:

1. **Normative propagation failure:** changed protected meaning conflicts with
   an accepted requirement, scenario, roadmap constraint, or other
   authoritative owner that the correction did not edit.
2. **Closure-coherence failure:** proposal, design, specifications, tasks,
   findings, evidence, documentation obligations, or review conclusions retain
   mutually incompatible statements about what is required, invalidated,
   deferred, or still to be proved.

A bounded correction should stay bounded. But "bounded" should describe the
size of the affected contract, not the set of files that were edited.

The desired outcome is that, before Plan Review restores plan stability after a
material correction, it reconciles the changed protected meaning outward
through its materially affected authoritative owners and dependent claims, and
confirms that the corrected plan says one coherent thing about obligations,
evidence, and minimum sufficiency. This should improve the reliability of
capable presiding agents without requiring a stronger model for every bounded
review.

## Current understanding and evidence

The primary reproducing case is the reviewed plan for
`stabilize-cross-platform-managed-runtime-contract`, a consuming-project change
whose plan checkpoint `e7a5509197063098bfae61095632112b94fbd31d` was corrected
at successor checkpoint `4441d12ec32d0ed2aa88b09b3f8bbd06c52c4ae8`. The owner
selected a simple cross-platform rule: preserved `.py` source is the portable
executable representation; producer `.pyc` is optional; producer Python minor
version and architecture are diagnostic provenance; consumer-side
compatibility checks remain mandatory; and no platform build matrix,
source-removal system, new manifest scheme, or second package architecture
should be introduced.

The correction itself was strong. It changed the proposal, design,
source-admission delta, tasks, findings, evidence, and review record
coherently; required one compatibility decision across explicit artifacts,
release-index resolution, pre-resolved releases, and installed preparation;
reopened affected implementation and evidence work; rejected platform-specific
builds; and declared the corrected plan stable and Apply-ready.

Two residual defects still survived that stability conclusion:

- **Accepted normative meaning was misclassified as documentation debt.** The
  review called remaining language about bytecode reducing casual source
  readability a nonblocking documentation issue, while accepted
  `pbi-refresh-bootstrap` requirements still normatively require minimizing
  source exposure through bytecode packaging. That accepted behavior conflicts
  with the owner's decision to ship readable source, and the bounded recheck
  did not propagate the new meaning outward beyond the edited
  `managed-runtime-source-admission` delta.
- **Evidence contained a direct closure contradiction.** The corrected
  `evidence.md` required fresh tests proving refusal of a producer-bytecode-
  bound artifact, then stated that no such format is supported and no test is
  required. The task ledger chose the latter, minimum-sufficient position, and
  the review still declared the records coherent.

Later Governance Kit work shows the same shape. `make-first-plans-review-ready`
changed behavior owned by accepted governed-review requirements without
including that capability in its delta set, and a later correction left
overlapping scenarios prescribing incompatible Stage 1 behavior.
`confirm-governed-frame` records six completed major post-delivery correction
episodes and a seventh open return whose later findings were repeatedly
adjacent manifestations of already-required contracts.
`correct-governed-branch-publication-and-cleanup` shows successive locally
valid corrections accumulating into a plan that a later review had to simplify
back to one lineage, one destination rule, and one bounded resolver.
`experiment-static-governance-action-packet` was declared stable after one
correction batch with "no new or exposed defect remains," yet a later
owner-entered review found a failed prerequisite, an incomplete recovery
contract, and missing mandatory planning sections.

[Detailed evidence](evidence.md) preserves the case checkpoints, the recurrent
comparison cases, the existing controls that were verified, and the
limitations.

## Exploration, ideas, and options

Leaving the current rules unchanged and relying on independent Plan Review is
the smallest alternative. Review did catch these cases, but only after the plan
had already been declared stable, so the cost fell on review and on later
correction returns.

Adding a semantic classifier, a specification dependency graph, or a persisted
reconciliation matrix would promise more certainty than plan meaning supports
and would add a system that each related proposal already rejects.

Requiring a fresh or external reviewer for every correction is unsupported:
reviewer freshness did not prevent these failures, because the closure criteria
themselves were weak. Fresh review stays useful when existing rigor selection
warrants it.

The smallest complete correction is to name the outward closure obligation in
the canonical complete-plan and review rules, keep lifecycle skills thin, and
protect the result with a few focused regression cases.

## Recommendation and likely value

Adopt one bounded Governance Kit process correction. Keep the full rule with
the existing canonical Planning and Review owners, and give lifecycle skills
only thin invocations.

1. **Reconcile from changed protected meaning, not only changed files.** When
   the correction is accepted, preserve a short statement of the changed
   protected meaning. On the Update return, identify the smallest authoritative
   set the change materially affects: accepted requirements and scenarios,
   roadmap constraints, canonical documentation owners where the plan makes a
   documentation claim, and findings or earlier review conclusions whose
   status changes. Do not require a repository-wide inventory.
2. **Reconcile each materially affected accepted owner.** Establish one of:
   *changed* (the correct delta carries the corrected meaning),
   *unchanged-compatible*, *historical or superseded record only*, or *blocking
   unresolved conflict*, in which case stability is unavailable. An accepted
   live requirement must not be reclassified as documentation debt merely
   because the correction did not edit its capability. An affected accepted
   owner missing from the delta set routes through the existing Change Update
   path.
3. **Challenge closure coherence before stability.** Compare the
   decision-bearing claims in the proposal, design, changed and materially
   affected specifications, tasks, findings, evidence, and current Plan Review
   conclusion. Look for direct contradictions such as "must be tested" against
   "no test is required," "required" against "deferred optional debt,"
   "invalidated" against "reused as current proof," "no supported mode exists"
   against tasks that build or test that mode, and "no roadmap effect" against
   behavior requiring a roadmap exception. This is a semantic review
   obligation, not a parser or a persisted matrix.
4. **Ask the post-correction minimum-sufficiency question.** Before stability,
   ask whether any mechanism now exists only to preserve an assumption the
   correction superseded or to solve a hypothetical future mode, and remove or
   defer it unless another current protected requirement needs it. Keep
   safeguards whose independent safety or recovery requirement still exists.
   This narrows, and does not replace, the minimum-sufficiency rule owned by
   Change Boundaries and delivered by roadmap Item 5B.
5. **Let semantic blast radius choose coverage.** Do not select boundedness or
   rigor from diff size alone. Stay in bounded Plan Review when the affected
   authoritative-owner set can be bounded confidently; use the existing
   effectively-new or requalification route when the correction changes enough
   interacting protected meaning that the affected set cannot be established
   reliably.
6. **Preserve proportional escalation.** Require no frontier model, mandatory
   external reviewer, or fresh context for every correction.

Likely value: a corrected plan cannot be stable while a materially affected
accepted requirement remains unreconciled; direct requirement/evidence
contradictions are found before execution; cumulative corrections do not keep
mechanisms that no longer protect the owner outcome; and a simple one-file
correction stays cheap and bounded.

## Related proposals and roadmap fit

Three active Governance Kit bug proposals -
`prevent-first-plan-delta-reconciliation-false-passes`, this packet, and
`prevent-repeated-contract-closure-false-passes` - are lifecycle-specific
invocations of one invariant: closure must follow the authoritative
relationship, not a local proxy. They apply it at first-plan freeze, at
plan-correction stability, and at post-delivery proof restoration.
`prevent-thin-consumer-false-passes` shares that diagnosis but owns a different
subject—documentation owner/consumer enforcement—and stays separate.

If a roadmap or change adopts more than one of these, it should implement one
affected-owner reconciliation rule with thin lifecycle-specific invocations,
rather than separate first-plan, correction-time, or delivery engines. This
packet merges, defers, and disposes of no sibling; that needs an authorized
workflow.

The archived `reconcile-spec-deltas-with-accepted-owners-before-freeze` and
`reconcile-required-plan-sections-before-freeze` packets supplied the original
advisory basis later adopted by roadmap Item 5C. The archived
`enforce-preapproval-simplicity-challenge` packet, adopted as roadmap Item 5B,
already owns most cumulative minimum-sufficiency checking; this packet adds the
specific post-correction question in recommendation 4 to that owner. The
archived `prevent-writing-evaluation-false-passes` packet and the archived
change `simplify-proposed-solutions-and-preserve-parent-objective` contribute
supporting comparison evidence, not overlapping scope.

No active roadmap unambiguously owns this process correction. The active
`deterministic-governance-action-packets` roadmap sequences the CLI experiment,
and its own portfolio boundaries keep these packets outside that sequence. A
later adoption should therefore use Roadmap Develop to select one bounded
objective that also decides the shared implementation boundary described
above, unless Change Initiate first receives a standalone adoption.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

- Do not repair the `stabilize-cross-platform-managed-runtime-contract`
  change, authorize Change Update or Change Execute, or merge or dispose of any
  existing active improvement packet.
- Do not create a universal specification dependency graph, a classification
  matrix or checklist artifact, a semantic classifier or policy engine, another
  lifecycle stage, a separate correction state machine, or a mandatory
  repository-wide review after every correction.
- Do not require a mandatory fresh or external reviewer, prescribe one model or
  reasoning level, or infer that one model caused the observed failures.
- Reconsider mechanization only if later cases show a recurring mechanical
  omission that the semantic rule and focused regression cases cannot prevent.
- One observed primary case plus a selected related set does not establish a
  general failure rate, a model-performance ranking, or a project-wide defect
  rate. The primary case checkpoints and consuming-project requirements were
  not independently verifiable in this repository.
- This packet grants no roadmap, OpenSpec change, implementation, acceptance,
  completion, publication, release, or deployment authority.
