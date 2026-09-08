# Change Review findings

## Review provenance

- **Entry:** Automatic Execute-to-Change-Review handoff, supplemented by an
  owner-operated external Stage 1 packet supplied through human entry.
- **Delivery checkpoint:** Published
  `2384ba8f4e64dac27ea78225d0ca07de56f00588` on `origin/main`.
- **External coverage:** Substantive read-only Stage 1 inspection of the
  delivery, plan, deltas, roadmap Item 5, evidence, fixtures, and affected
  documentation journey. The external agent ran no local commands and claimed
  no lifecycle authority.
- **Local verification:** Exact OpenSpec 1.8.0 preflight is healthy; Apply
  reports 22/22 tasks complete; strict validation passes; the published branch
  contains the inspected checkpoint; unrelated `dist/osgk-release.tar.gz`
  dirt remains excluded.

## Review Finding 1: Core behavioral evidence duplicates the desired policy

- **Source:** Owner-operated external Stage 1 at `2384ba8`.
- **Evidence:** `tests/objective-preserving-boundaries.test.mjs` implements a
  test-local `decide` function that returns the fixture's expected policy
  labels. It invokes no actual OSGK instruction path. Structural source checks
  remain useful but do not independently prove the behavior asserted by
  Automated Evidence 3–5 or task 8.2.
- **Assessment:** `blocking now`. The stable plan separately requires focused
  behavioral proof independent of documentation layout. The current fixture
  conflicts with Testing and Evidence's prohibition on substituting duplicated
  fixture logic for the represented behavior.
- **Disposition:** `accept`.
- **Response:** `plan correction`. Replace the infeasible or self-proving
  automated claim with the cheapest faithful observation that can establish
  the decision journey, preserving structural automated checks as contract
  evidence and avoiding a generic evaluator, scorer, or agent experiment.
- **Affected surfaces:** Proposal Evidence and Acceptance Plan, design proof
  method, tasks, evidence claims, fixture/test scope, and later acceptance
  presentation.
- **Status:** Resolved in corrected execution. The test-local decision function
  is removed; focused tests inspect actual instruction contracts, and the
  evidence now states that bounded meaning without claiming applied behavior.

## Review Finding 2: Subordinate separation conflicts with sufficiency rules

- **Source:** Owner-operated external Stage 1 at `2384ba8`; locally confirmed
  against Change Boundaries, Roadmaps, and the roadmap-development delta.
- **Evidence:** The new supporting-work rule permits a separate subordinate
  execution unit without independent value, but `A sufficient change`,
  `Combine work that is too small`, and Roadmaps still require standalone or
  independent value without an explicit precedence rule. The
  roadmap-development delta likewise combines an independently-valuable-item
  requirement with retention of required supporting items.
- **Assessment:** `blocking now`. The contradiction makes the central new
  behavior and future archive interpretation indeterminate.
- **Disposition:** `accept`.
- **Response:** `plan correction`. Preserve the plan's intended model:
  governance-justified execution separation may create a subordinate change or
  roadmap item without independent value, while the parent objective,
  discovery reason, usable subordinate result, constraints, and stopping
  conditions remain controlling. Independent promotion still requires present
  independent value and explicit owner authority. Reconcile canonical rules,
  deltas, tasks, and proof around that precedence.
- **Roadmap impact:** `no roadmap change`; Item 5's objective, outcome,
  sequence, dependencies, status, and boundaries remain unchanged.
- **Status:** Resolved in corrected execution. Canonical sufficiency, combine,
  roadmap-item, and delta rules now share the explicit subordinate-boundary
  precedence while retaining coherent proof and owner-authorized promotion.

## Review Finding 3: Planned standards reorganization is incomplete

- **Source:** Owner-operated external Stage 1 at `2384ba8`; locally confirmed
  by delivery-to-plan comparison.
- **Evidence:** Planning and Research largely retain their earlier organization;
  general lifecycle-boundary material remains under proof-specific Change
  Boundaries text; and general roadmap-alignment/finding procedure remains
  nested under Documentation-specific Review text. Tasks 2.1, 3.1, 3.2, 4.2,
  8.1, and 9.1 therefore overstate delivery.
- **Assessment:** `blocking now`. The owner-confirmed Human Acceptance 1 result
  requires a coherent five-standard mental model, not only correct added
  clauses.
- **Disposition:** `accept`.
- **Response:** `implementation correction` after the corrected plan is stable.
  Complete only the already-approved bounded reorganization: keep Research as
  evidence owner, Planning as composition/confirmation owner, move general
  boundary material out of proof-specific nesting, move general review
  procedure outside Documentation-specific nesting, preserve useful anchors,
  and update only affected crosswalk, tests, producer evaluation, and Fresh
  Reader evidence.
- **Status:** Resolved in corrected execution. General lifecycle and review
  procedure moved out of specialist nesting; Planning and Research now expose
  their distinct owning paths; useful anchors and unique meaning remain.

## Stage 2 result

All three findings are accepted and blocking. Findings 1 and 2 change
protected proof and delta meaning and require one consolidated owner-confirmed
Change Update followed by Plan Review. Finding 3 stays within the existing
approved delivery boundary but must wait for that corrected stable plan before
Execute resumes. No Human Acceptance label is open while these findings remain
unresolved.

## Bounded Plan Review return

- **Checkpoint reviewed:** `4db5930` before safe review-record amendment.
- **Coverage and rigor:** `bounded`, Verification. The correction affects only
  accepted Review Findings 1–3 and leaves roadmap strategy, authority,
  lifecycle gates, Human Acceptance, and unrelated delivery meaning unchanged.
- **Proof-plan result:** Automated checks now prove actual instruction-contract
  presence and routing without claiming universal agent behavior. Independent
  Change Review and Human Acceptance retain applied-journey responsibility.
- **Boundary result:** Governed subordinate separation has explicit precedence
  over standalone-value and combine defaults only when a qualifying execution
  boundary exists; coherent subordinate delivery and parent constraints remain
  required, and independent promotion still requires present value plus owner
  authority.
- **Delivery result:** Four incomplete remediation tasks restore the bounded
  organization, implementation, crosswalk, reader, and proof work exposed by
  the originating Change Review.
- **Delta applicability:** The corrected governed-work and roadmap-development
  requirements remain additive and preserve all accepted scenarios. Direct
  comparison identifies no replacement or omission requiring another delta
  operation. `skip_specs` remains false.
- **Validation:** Exact OpenSpec 1.8.0 preflight, strict validation, affected
  planning tests, and `git diff --check` pass.
- **Disposition:** No new blocking plan item. The corrected plan is stable and
  returns to Change Execute under the already-approved sequence.

## Corrected execution return

- **Checkpoint reviewed:** `bcb95e3ecc2cdccb64616f89d73db4f55b7ec99c`
  before safe review-record amendment; fresh fetch confirmed it is not published
  and `origin/main` remains at `2384ba8`.
- **Scope:** Only accepted Findings 1–3 and the four restored remediation tasks.
- **Verification:** Focused affected tests pass 42/42; strict OpenSpec
  validation and `git diff --check` pass; the complete source suite remains
  192/193 with only the identical baseline temporary-fixture `jiti` resolution
  failure.
- **Documentation:** Producer evaluation and the semantic crosswalk were
  repeated against the revised organization. A post-remediation Fresh Reader
  returned `PASS` and found one coherent canonical-boundary-to-consumer-to-route
  model with no contradiction or navigation blocker.
- **Delta applicability:** Seven additive requirements remain directly
  applicable, with no accepted requirement replaced or omitted.
- **Stage 2 disposition:** Findings 1–3 are resolved. No blocking review item
  remains; Human Acceptance 1 and 2 may be presented independently.

## Review Finding 4: The delivered rules use undefined and compressed language

- **Source:** Owner Human Acceptance feedback on 2026-09-08, supplied directly
  to Change Review Stage 2 after corrected delivery `bee0922`.
- **Assessment:** `blocking now`. The owner could not confidently interpret the
  core decision model or several lifecycle instructions. This directly fails
  Human Acceptance 1's coherent-mental-model test and Human Acceptance 2's
  applied-decision-journey test. Passing structural checks and the Fresh Reader
  do not override the intended owner's observed comprehension failure.
- **Disposition:** `accept`.
- **Response:** `plan correction`. The stable plan and deltas prescribe or rely
  on the unclear vocabulary, so an implementation-only rewrite cannot reliably
  preserve protected meaning. Change Update must define the few concepts that
  remain necessary, replace compressed labels with ordinary language, remove
  duplicated lifecycle wording where a link and local consequence suffice,
  and update affected proof and documentation evaluation. The intended behavior
  remains: compare a proposal with a simpler complete option before approval;
  keep separately scheduled supporting work tied to the outcome that needs it;
  and reconsider a series of fixes when, taken together, they would materially
  change the approved plan.
- **Roadmap impact:** `no roadmap change`. The feedback rejects how Item 5 was
  expressed, not its objective, desired outcome, sequence, or boundaries.

### Complete feedback catalog

The following catalog preserves each supplied point and maps it to the current
source. Terms are quoted only to identify what must be clarified, not to endorse
them.

1. **Change Execute:** `.agents/skills/osgk-change-execute/SKILL.md` adds
   “Assess corrections cumulatively” and then relies on “non-proof
   corrections” and the stable plan's “parent-relative boundary.” The owner
   understands the likely intent as: when defect fixes do not clearly serve the
   approved outcome, or a series of fixes together changes the plan, return to
   Plan Review. The current wording obscures that decision and partially
   duplicates Change Boundaries instead of stating Execute's local trigger and
   route.
2. **Change Initiate / planning comparison:** the objective-to-change-outcome
   and change-outcome-to-plan formulation, “protected confirmation,” “required
   closure,” “execution separation,” “subordinate-versus-independent status,”
   and “do not treat separation as promotion” are not understandable without a
   prior definition. The two intended comparisons—objective against proposed
   outcome, then outcome against proposed plan—need a direct explanation.
3. **Change Review:** `.agents/skills/osgk-change-review/SKILL.md` uses
   “unsupported product-like scope,” “objective promotion,” “advisory machinery
   made mandatory,” and “material cumulative complexity.” These labels do not
   tell a reviewer plainly what evidence to look for or when to route a defect.
4. **Plan Review:** `.agents/skills/osgk-plan-review/SKILL.md` and the
   `plan-review` delta use “lost objective provenance,” “unsupported independent
   promotion,” “advisory mechanisms acquiring mandatory authority,” and
   “cumulative non-proof growth.” The phrases compress the intended checks into
   unexplained jargon.
5. **Roadmap Develop:** `.agents/skills/osgk-roadmap-develop/SKILL.md`,
   `.openspec-kit/standards/roadmaps.md`, and the `roadmap-development` delta use
   “objective-to-sequence boundary,” “materially smaller complete sequence,”
   “protected roadmap confirmation,” “next usable state,” “required closure,”
   and “subordinate items whose accepted execution boundary requires
   separation.” The resulting item-selection rule is not followable as written.
6. **Change Boundaries — opening and lifecycle application:**
   `.openspec-kit/standards/change-boundaries.md` uses “parent objective,”
   “settled/required next usable state,” and compressed objective-to-sequence,
   objective-to-change-outcome, and change-outcome-to-plan relationships. The
   paragraph beginning “For every governed change” and ending in the Planning
   link does not plainly explain why it is part of this decision path.
7. **Change Boundaries — supporting work:** “parent-relative next usable
   state,” “separated for execution,” “subordinate result/status,” “execution
   boundary,” and “independent promotion” are undefined. The distinction the
   change depends on—scheduling support work separately versus deciding it is
   valuable as its own objective—needs to be introduced once in ordinary
   language before consumers refer to it.
8. **Change Boundaries — sufficient change:** the paragraph beginning “One
   independent OpenSpec change” and the bullets “Present value or required
   subordinate boundary” and “Honest proof” are especially unclear because
   they ask the reader to assess an undefined “subordinate result.”
9. **Change Boundaries — corrections:** the paragraph beginning “Assess the
   correction trajectory” and ending “one small step at a time” needs a plain
   rewrite. “Non-proof corrections,” “parent-relative boundary,” and
   “cumulative scope acquiring approval” obscure the useful underlying idea.
10. **Planning and Exploration:** the added recommendation paragraph uses
    “materially smaller complete route,” “dependency closure,”
    “subordinate-versus-independent status,” and “inherited parent constraints.”
    These depend on concepts not yet clearly introduced. The nearby statement
    distinguishing the explanation/authorization summary from Governance's
    declaration/footer was moved, not newly authored, by remediation commit
    `bee0922`; its move was intended to put the common durable-write sequence in
    the common durable-write section. The owner nevertheless found the sentence
    confusing and questioned its relevance, so the correction must reassess
    whether the distinction belongs here and state its purpose plainly if kept.
11. **Research and Decisions:** “It does not decide what solution surface is
    normatively justified” and the sentence about subordinating, independently
    promoting, or responding to cumulative growth are difficult to parse. The
    intended division—Research provides evidence; Change Boundaries decides how
    much work is justified—can be said directly.
12. **Review and Response:** the added checklist uses “originating objective,”
    “separated prerequisites,” “present independent value,” “explicit owner
    authority,” “parent-relative reconsideration,” “objective subordination,”
    “independent promotion,” and “cumulative reconsideration.” It does not
    define what “separated” means, and repeats the same compressed terminology
    across a general checklist rather than giving reviewers observable checks.
13. **Cross-cutting concern:** the concepts are repeated across standards,
    lifecycle skills, deltas, plan artifacts, tests, and evidence before being
    defined once. The delivery therefore remains broadly confusing and feels
    unsupported despite its internal structural consistency.

### Stage 2 result and correction boundary

No clarification is required to identify the defect or intended direction.
The owner supplied a consistent plain-language interpretation and multiple
concrete examples. Exact replacement wording remains planning work because it
must keep the seven deltas, canonical owners, and thin consumers coherent.
Human Acceptance 1 and 2 are rejected for the current delivery and closed
until correction returns through Change Update -> Plan Review -> Change Execute
-> this Change Review. No source or plan correction is authorized by feedback
alone.

### Owner-authorized Change Update

The owner directed “Please proceed with change update” on 2026-09-08 and moved
the separate Improvement Capture work to another session. Change Update applies
only Finding 4 to the existing plan and records `no roadmap change`.

The corrected plan states three rules in ordinary language: compare a proposal
with a simpler complete approach before approval; keep separately scheduled
support tied to the objective that needs it unless the owner approves a separate
outcome based on value it provides now; and stop for Plan Review when a series
of fixes together would materially change the approved plan. It requires the
canonical standard to introduce these distinctions once and lifecycle skills
to keep only their local observable check, consequence, route, and stop.

The proposal, design, all seven deltas, task ledger, evidence, and this review
record are affected. Roadmap strategy, implementation, accepted specifications,
Human Acceptance, completion, archive, publication, and the separately handled
improvement packet are not authorized effects. The corrected complete plan
returns to Plan Review before execution may resume.

### Finding 4 Plan Review result

- **Checkpoint reviewed:** `6254a922d189ef331ca090004a02dd6d70f1ff53`
  before safe review-record amendment; a fresh fetch confirmed it is unpublished
  and `origin/main` remains `2384ba8`.
- **Entry and coverage:** automatic Change Update return; `bounded` coverage and
  Verification rigor. The correction changes expression and proof of Finding 4
  while preserving Item 5's behavior, roadmap relationship, and other reviewed
  decisions.
- **Stage 1:** The proposal, design, seven deltas, and seven restored tasks state
  the same three practical rules without the rejected labels. One first-pass
  coherence defect—remaining shorthand in design and completed task history—was
  corrected within the approved Update scope and rechecked.
- **Delta applicability:** Seven `ADDED` requirements remain. Direct comparison
  with their accepted capability owners found no omitted or replaced accepted
  requirement and no need for `MODIFIED`, `REMOVED`, or `RENAMED` operations.
  `skip_specs` remains false.
- **Evidence and acceptance:** Structural and unaffected regression evidence is
  reusable. The implementation wording, affected focused checks, Automated
  Evidence 3–5 and 9, producer/Fresh Reader results, and owner walkthrough must
  be repeated. Human Acceptance 1 and 2 remain rejected until the corrected
  delivery is explicitly accepted.
- **Validation:** Exact OpenSpec 1.8.0 preflight is healthy; schema status is
  planning-complete; Apply reports 26/33 tasks complete with only tasks 12.1–12.7
  remaining; strict validation, 20/20 focused planning tests, delta inspection,
  and `git diff --check` pass.
- **Disposition:** No blocking plan defect remains. The corrected plan is stable
  and may return to Change Execute when execution authority is qualified.

### Finding 4 execution-time plan correction

- **Source:** Change Execute application of task 12.7 at published plan base
  `0028cc0`.
- **Finding:** Task 12.7 required Execute to present an owner walkthrough while
  also requiring Human Acceptance to remain closed until Change Review. Execute
  cannot complete before Change Review if it must perform a post-review action.
- **Disposition:** `accept`; `plan correction`; `no roadmap change`.
- **Correction:** Execute prepares the walkthrough and preserves rejected
  acceptance status. Change Review presents it only after review is stable.
  This restores the established lifecycle owner and changes no Item 5 behavior,
  evidence claim, implementation surface, or acceptance criterion.
- **Return:** Bounded Plan Review must verify the task timing, after which the
  paused execution may resume under the owner's existing execution direction.

Bounded Plan Review passed. The plan remains complete and applicable; task
12.7 now gives Execute a finishable preparation duty and leaves presentation
and acceptance with Change Review. Exact OpenSpec 1.8.0 preflight, strict
validation, schema completeness, task reporting, and `git diff --check` pass.
No other plan, delta, roadmap, proof, or acceptance meaning changed. Execution
resumes under the owner's existing “Push and execute” direction.

### Finding 4 corrected execution return

- **Status:** Resolved in delivery, pending originating Change Review.
- **Implementation:** The complete rule now introduces supporting work,
  separate delivery, and a separate outcome once in ordinary language. The
  correction rule directly names its combined-effect trigger and Plan Review to
  Change Update route. Roadmap, Planning, Research, and Review consumers use
  observable actions; five lifecycle skills retain only local duties.
- **Proof:** Focused affected tests pass 42/42; the complete suite remains
  192/193 with only the baseline `jiti` limitation; strict OpenSpec validation,
  seven-delta inspection, and `git diff --check` pass. Producer evaluation found
  none of the 13 cataloged Item 5 phrases in the changed implementation
  passages. The owner-derived Fresh Reader returned `PASS`; its one terminology
  consistency note was applied.
- **Acceptance:** Human Acceptance 1 and 2 remain unaccepted. Change Review must
  independently assess this corrected delivery, then present the prepared
  ordinary-language walkthrough if no blocker remains.

### Finding 4 final Change Review

- **Checkpoint reviewed:** `d76af7db7ca448be6cf196815bdfdabe8bd3f2e2`
  before safe review-record amendment; fresh fetch confirmed it is unpublished
  and `origin/main` remains at published integration checkpoint `0028cc0`.
- **Entry, coverage, and rigor:** automatic bounded correction return;
  context-integrated Verification. Review covered all changed standards,
  lifecycle consumers, tests, evidence, task completion, and the owner-derived
  comprehension risks while reusing unaffected earlier evidence.
- **Plan and delta conformity:** The delivery implements the three corrected
  rules without changing the Item 5 outcome. All seven additive requirements
  remain applicable. No accepted requirement, safety rule, authority boundary,
  lifecycle route, or roadmap decision was omitted or redefined.
- **Clarity result:** The 13-part owner catalog was checked against the actual
  changed passages. None of the challenged Item 5 phrases remains. The complete
  rule is stated once in Change Boundaries; standards and lifecycle skills give
  their observable local action and route. The Fresh Reader passed every
  owner-derived question, and its sole terminology note was resolved.
- **Verification:** Apply reports 33/33 complete; focused affected tests pass
  42/42; the complete suite remains 192/193 with only the baseline `jiti`
  fixture-resolution limitation; exact OpenSpec 1.8.0 preflight, strict
  validation, seven-delta inspection, challenged-term scan, and
  `git diff --check` pass.
- **Disposition:** Finding 4 is resolved. No blocking Change Review item
  remains. Human Acceptance 1 and 2 are open for explicit owner decision; they
  are not inferred from review or reader evidence.

## Human Acceptance decisions

- **Human Acceptance 1 — accepted:** On 2026-09-08 the owner explicitly stated
  “I accept ha 1.” The owner accepts the revised standards and lifecycle
  responsibilities as an understandable documentation architecture.
- **Human Acceptance 2 — pending:** The owner requested a plain-language
  explanation before deciding whether the delivered three-rule behavior is the
  intended Item 5 outcome.

### Final Human Acceptance result

- **Human Acceptance 1 — accepted:** The owner explicitly stated “I accept ha
  1” on 2026-09-08.
- **Human Acceptance 2 — accepted:** After the review explained the behavior in
  plain language with examples, the owner replied “Pass” on 2026-09-08. This
  accepts the simpler-complete comparison, preservation of the original
  objective across separately delivered supporting work, explicit owner
  approval before that work becomes its own outcome, combined assessment of a
  series of fixes, and preservation of genuinely necessary complexity.
- **Review result:** All four findings are resolved, both Human Acceptance
  labels are accepted, and the delivery is ready for Change Complete. This
  record grants no completion, archive, roadmap transition, or publication
  effect by itself.
