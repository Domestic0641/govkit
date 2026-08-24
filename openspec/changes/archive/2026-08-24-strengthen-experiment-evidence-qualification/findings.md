# Change Review findings

## Review setup

- **Entry:** Automatic handoff from Change Execute.
- **Coverage:** New first delivery, followed by one bounded remediation batch.
- **Reviewer selection:** Owner-selected Producer `Sol low`; requested isolated
  Stage 1 reviewer `Sol medium`. The harness exposed neither actual producer nor
  reviewer configuration, so the record makes no actual-configuration claim.
- **Delivery checkpoints:** initial `f82c831`; proof-remediated `f769c99`;
  owner-requested documentation rewrite pending safe checkpoint amendment.

## Review Finding 1: Required representative proof was incomplete

- **Stage 1 result:** Material and blocking. The normative requirements were
  implemented, but tasks 5.2, 5.4, and 5.5 claimed executable proof that the
  fixture and tests did not yet provide.
- **Disposition:** Accepted as an implementation-only, within-plan correction
  under existing execution authority. It changes no protected plan, roadmap,
  production apparatus, or experiment authority.
- **Resolution:** The existing maintenance fixture and test now execute measure-
  selection rejection, apparatus-as-prerequisite selection, partial-adapter
  containment, raw-to-derived admission blocking, sufficient and insufficient
  provenance, permitted runtime observation, waiver rejection, pre-build and
  pre-score stops, and exact formatting recovery with changed-measurement and
  unresolved-failure rejection.
- **Recheck:** Passed in 26 focused tests, 124 fast tests, and 37 integration
  tests. Strict OpenSpec validation and `git diff --check` also passed.

## Review Finding 2: Archive-applicability counts were inaccurate

- **Stage 1 result:** Material record correction, not an applicability failure.
  The evidence correctly classified 11 deltas as nine `MODIFIED` and two
  `ADDED`, but understated its scenario counts.
- **Disposition:** Accepted as a review-record correction with no plan, delivery,
  capability, or roadmap effect.
- **Resolution:** The evidence now records 28 accepted scenarios preserved
  across the modified requirements, 54 scenarios total in those modified
  blocks, and seven scenarios in the two added requirements.
- **Recheck:** Direct comparison still finds no contradiction; strict OpenSpec
  validation passes.

## Owner Feedback 1: The walkthrough was not plain enough

- **Source:** Owner feedback while Human Acceptance 1 was pending.
- **Assessment:** Material writing and organization problem. The guide preserved
  the approved rules but relied on terms such as “generation,” “admitted,” and
  “apparatus” before giving the owner a simple model of the task.
- **Disposition:** Accepted as a documentation-only, within-plan correction. It
  changes no evidence rule, permission, stop, recovery boundary, plan, or
  roadmap meaning.
- **Resolution:** The guide now begins with the practical question “Can we trust
  the result enough to use it?” It walks through one triage example in working
  order: define a useful result, check prerequisites, prove the scoring path,
  preserve enough evidence, distinguish runtime facts, freeze one run, and use
  only an exact approved repair.
- **Fresh Reader:** A context-isolated Terra-low reader reconstructed every
  required boundary. It identified four remaining phrases that required
  specialist context. The guide now explains the control/treatment pair,
  response-path checks, safety boundary, and successor retry in ordinary words.
  No repeat reader was needed because those edits directly simplified the four
  cited phrases without changing their rules.
- **Recheck:** Fifteen focused experiment-readiness tests, 124 fast tests,
  strict OpenSpec validation, and `git diff --check` passed. The earlier
  37-test integration result remains applicable because this correction changed
  documentation and review records only.

## Owner Feedback 2: All affected additions were still hard to follow

- **Source:** Owner feedback while Human Acceptance 1 remained pending.
- **Assessment:** Material writing problem across the two changed standards and
  four lifecycle instructions, not only the walkthrough. The first delivery used
  compressed phrases such as “response-to-admission coverage,” “privacy-safe
  provenance,” and “claim-dependent fact” without first stating the action and
  outcome.
- **Disposition:** Accepted as a within-plan wording and organization correction.
  It changes no approved requirement, evidence boundary, permission, stop,
  recovery rule, lifecycle route, or roadmap meaning.
- **Resolution:** The research standard now asks what each result means, where its
  source information comes from, how it is calculated, and which result would
  change a decision. The testing standard defines each part of the response-to-
  result path, separates before-build from before-scoring checks, explains source
  evidence and runtime truth, and states retry stops directly. Change Initiate,
  Plan Review, Change Execute, and Change Review now use short questions or
  ordered actions instead of compressed policy phrases. The focused tests were
  updated to check the same rules in their plain wording.
- **Fresh Reader:** A context-isolated Terra-low reader correctly explained the
  owner outcome, all four lifecycle duties, and every permission and recovery
  boundary. It found four remaining terms that assumed specialist knowledge:
  “end-state rule,” “control or treatment result,” “independent signal,” and
  “adaptive repair authority.” Each was replaced with a concrete explanation.
  No repeat reader was needed because the four edits directly implement the
  reader's wording corrections without adding a concept or route.
- **Recheck:** The 26 focused tests and all 37 integration tests passed. Strict
  OpenSpec validation and `git diff --check` passed. The first fast-suite run
  passed 123 of 124 tests because published merge `8d60a1a` introduced an
  unrelated baseline defect. The packet
  `improvements/bugs/preserve-user-outcomes-through-delivery/improvement.md`
  records `` `bug` `` while the accepted inventory test requires plain `bug`.
  The failure reproduces when that test runs alone. This correction did not edit
  either path. The owner separately authorized that exact packet-formatting fix;
  it was checkpointed at `74df4c8`. The packet's four focused tests and the
  complete 124-test fast suite then passed.

No other material findings remain. The owner explicitly passed Human Acceptance
1 after the complete readability correction and final validation. That decision
does not grant completion, archive, publication, or next-change authority.
