# Close Plan Review obligation and terminal-evidence gaps

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Close Plan Review obligation and terminal-evidence gaps
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

A complete experiment plan reached stable Plan Review even though it omitted
two mandatory plan objects, left a recovery path materially underdefined, and
summarized a prerequisite from an intermediate favorable state rather than its
authoritative failed-and-waived terminal disposition.

This affects owners and maintainers who rely on Plan Review to establish that
a complete plan contains every required obligation and represents reused
evidence truthfully. The desired outcome is for Change Initiate and Plan Review
to reject these defects without relying on a later owner to name the missing
object, recognize recovery under a different noun, or reconstruct a
prerequisite's terminal history.

## Current understanding and evidence

The direct project observation is the human-entered review of
`experiment-static-governance-action-packet` at canonical plan checkpoint
`66f3d621d8c377a53600b5c5b6043b9be95f1378`, preserved in that change's
`plan-review.md`.

The reviewed plan had reached a recorded stable result while:

- `proposal.md` contained no stable `Evidence and Acceptance Plan` or full
  numbered Automated Evidence and Human Acceptance obligations;
- the spec-driven `design.md` contained no Documentation Plan;
- a pre-score dry route allowed one “bounded apparatus correction” without
  eligible failure/repair pairs, cumulative limits, invariant preservation,
  identity, authority end, or complete stops;
- the active plan described the archived Paseo qualification as admitting
  Paseo, while the qualification's terminal completion record said external
  adjudication failed pre-score admission, Human Acceptance 2 was waived for
  archival, and the waiver did not create a pass; and
- the earlier acceptance preview described future evidence categories despite
  the absence of stable evidence and acceptance labels.

The canonical rules are not absent:

- Change Initiate requires a complete plan with a Documentation Plan and
  stable evidence/acceptance obligations.
- The documentation standard requires one Documentation Plan for every
  governed change.
- The testing standard and accepted Plan Review requirements apply finite
  recovery controls to repairs, corrections, reruns, and successor
  generations.
- Accepted evidence policy requires full stable evidence and acceptance labels
  and preserves waivers as limitations rather than passes.

The strongest supported diagnosis is a lifecycle-consumer and enforcement
gap:

- Plan Review says to assess and preview every evidence label but does not
  explicitly fail when the required plan or labels are absent, permitting a
  vacuous pass.
- Its local readiness question uses the narrow phrase “If retry is allowed,”
  which can miss semantically equivalent correction, repair, rerun, or
  successor paths.
- Neither Change Initiate nor Plan Review locally requires reused prerequisite
  evidence to be reconciled with its authoritative terminal disposition,
  waiver, later supplement, and current authority.
- `tests/experiment-readiness.test.mjs` checks the canonical response,
  recovery, runtime, and timing mechanisms, but does not exercise an actual
  lifecycle plan that omits a required object or renames a recovery path.

This evidence shows one concrete plan episode and direct instruction/test
structure. It does not establish a frequency, prove intent or private
reasoning, or show that every agent would make the same mistake.

## Exploration, ideas, and options

The smallest credible correction is to strengthen the existing lifecycle
consumers and focused tests rather than add a new artifact, phase, checklist
system, or general plan parser.

Possible changes include:

- make Change Initiate and Plan Review explicitly verify that the one required
  Documentation Plan and the Evidence and Acceptance Plan exist before
  assessing their contents;
- require at least one full stable Automated Evidence label and one Human
  Acceptance label when the accepted plan requires later proof and owner
  acceptance, while preserving truthful `not applicable` cases where policy
  allows them;
- phrase experiment recovery checks by semantic effect—repair, correction,
  rerun, replacement, continuation, or successor—rather than one favored term;
- require every allowed recovery path to satisfy the canonical finite envelope
  or explicitly authorize no recovery;
- require reused prerequisite evidence to identify its authoritative terminal
  record and reconcile later review, acceptance, waiver, completion, archive,
  and bounded supplements before Plan Review accepts a summary; and
- add focused lifecycle-plan fixtures that demonstrate failures for absent
  mandatory objects, generic recovery aliases, and favorable intermediate
  prerequisite summaries.

Keeping the correction in existing consumers is preferable to a universal
schema extension or prose linter. OpenSpec schemas do not own Governance Kit
plan completeness, and mechanical keyword checks would be easy to satisfy
without operational meaning.

## Recommendation and likely value

Plan one bounded Governance Kit bug fix that makes required-object checks
non-vacuous, applies recovery rules by effect, and makes terminal prerequisite
reconciliation an explicit Plan Review duty. Update only the minimum canonical
standard, lifecycle-skill consumers, accepted requirements, and focused tests
needed to keep those responsibilities coherent.

This should prevent a plan from being declared stable while required proof or
documentation objects are absent, reduce ambiguity around technical recovery,
and keep waivers or intermediate evidence from being promoted into a pass. It
also gives focused tests a real lifecycle-plan boundary rather than proving
only the lower-level experiment method.

## Related proposals and roadmap fit

- `bounded-adaptive-experiment-authority` is related but not a duplicate. It
  proposes broader adaptive successor authority; this packet concerns faithful
  enforcement of current accepted recovery and plan-completeness rules.
- `proportional-test-evidence-architecture` owns proof-system cost and fixture
  proportionality, not mandatory lifecycle-plan objects or terminal evidence
  fidelity.
- `operational-documentation-architecture` owns canonical placement,
  duplication, and consumer relationships, not absence checks for the required
  Documentation Plan and Evidence and Acceptance Plan.
- `strengthen-writing-evaluation-for-human-usability` owns comprehension
  effectiveness, not missing plan objects or waiver/terminal-state accuracy.

No active roadmap currently owns this exact outcome. A later owner may route
it through Roadmap Develop or a standalone Change Initiate after ordinary
relationship and scope qualification. Capture does not select that route.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references:
  - `openspec/changes/archive/2026-08-30-experiment-static-governance-action-packet/plan-review.md`
  - `.agents/skills/osgk-change-initiate/SKILL.md`
  - `.agents/skills/osgk-plan-review/SKILL.md`
  - `.openspec-kit/standards/testing-and-evidence.md`
  - `.openspec-kit/standards/documentation.md`
  - `openspec/specs/plan-review/spec.md`
  - `openspec/specs/governed-work/spec.md`
  - `tests/experiment-readiness.test.mjs`

## Boundaries and limitations

This packet does not authorize a Governance Kit edit, new test, OpenSpec
change, roadmap adoption, experiment, documentation implementation, lifecycle
action, acceptance, archive, push, publication, installation, or deployment.
It does not adopt the active adaptive-recovery proposal or require a scored
successor generation. It does not propose a universal plan database, fixed
document template, keyword-only validator, extra review phase, or automatic
semantic evidence judge.

The evidence is one project-local recurrence with direct current-rule and test
inspection. A future plan should revalidate the minimum affected consumers,
compare a small fixture-based correction with simpler instruction-only
alternatives, and preserve current proportionality, owner authority, privacy,
recovery, and review-selection boundaries.
