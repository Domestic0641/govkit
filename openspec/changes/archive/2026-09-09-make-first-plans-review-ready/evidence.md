# Delivery evidence

## Execution admission and dependency waiver

- **Reviewed-plan base:** `0c61836c14ab5517609d27a6a6c6e0dfecae34ee`.
- **Runtime:** `.openspec-kit/bin/openspec-preflight.mjs --change
  make-first-plans-review-ready` resolved `@fission-ai/openspec@1.8.0`, reported
  healthy Doctor state, the `spec-driven` schema, and compatible Status, Apply,
  and Archive contracts.
- **Owner authority:** The owner directed execution now and explicitly said not
  to wait for Item 5B completion so this run could supply Item 5B Human
  Acceptance evidence.
- **Waived prerequisite:** Item 5B is not Done. Its Human Acceptance 1 was
  explicitly accepted at intervening checkpoint `ea56753`; Human Acceptance 2
  remains pending. Item 5C's normal activation dependency is `waived`, not
  passed. This does not infer Item 5B completion or the remaining acceptance.
- **Overlap:** Admission began from a clean worktree. The active Item 5B change
  shares lifecycle surfaces but had no uncommitted overlap. Items 6 and 7 were
  not started. Recheck evidence if another change modifies Planning and
  Exploration, Change Initiate, Plan Review, their accepted specifications, or
  the focused contract tests before acceptance.

## Baseline and source inventory

The three archived support packets remain intact at
`improvements/archive/2026-09-09-reconcile-required-plan-sections-before-freeze/`,
`improvements/archive/2026-09-09-reconcile-spec-deltas-with-accepted-owners-before-freeze/`,
and `improvements/archive/2026-09-09-decompose-composite-delivery-tasks/`.
Their observations establish recurrence, not universal agent behavior.

The implementation inspected the accepted `change-initiation` and
`plan-review` requirements and scenarios, the schema-reported Item 5C deltas,
Planning and Exploration's complete-plan rule, Operations' archive-
applicability protocol, both lifecycle skills, focused tests, generated
OpenSpec integration, and `.openspec-kit/distribution.txt`. Before delivery,
the shared rule checked only the two required section classes; the lifecycle
skills did not state the full required-object, delta, task-unit, and ordering
consequences now required by the reviewed plan.

## Delivered behavior

- Planning and Exploration now reconciles each required governance object once
  in its canonical schema-reported artifact, requires sequential full stable
  evidence and acceptance labels, invokes the existing archive-applicability
  owner, and defines coherent delivery-only tracked work without fixed task
  hierarchy or size rules.
- Change Initiate performs that check against the actual schema-reported
  proposal, design, deltas, and nested task ledger immediately before freeze.
  It blocks checkpoint and review handoff for missing, duplicate, misplaced,
  unreadable, shorthand-labeled, delta-conflicting, or incoherent work.
- Plan Review repeats the reconciliation before substantive assessment, rigor
  selection, or isolated dispatch. An incomplete first plan returns to Change
  Initiate; an already-complete plan defect routes through Change Update.
- Documentation, Testing and Evidence, and Operations retain their existing
  ownership. No parser, classifier, task graph, checklist artifact, schema,
  lifecycle stage, service, hook, registry, or persistent state was added.
- Same-context rewrite reconciliation materially simplified the shared rule's
  ordering and the two lifecycle invocations while retaining OpenSpec field
  names, stable labels, failure routes, and authority boundaries because those
  tokens carry required contract meaning. No unresolved meaning remained.

## Automated Evidence 1: Canonical ownership and thin lifecycle routing are preserved

`node --test tests/plan-obligation-contracts.test.mjs
tests/documentation-target-review.test.mjs` passed 13 of 13 initial cases. The focused
checks locate the complete rule in Planning and Exploration, the delta method
in Operations, and thin timing and consequence language in Change Initiate and
Plan Review. Source inspection found no owner-facing navigation made
inaccurate, so no additional documentation surface required revision.

## Automated Evidence 2: Required planning objects are reconciled before review

`node --test tests/first-plan-readiness.test.mjs
tests/plan-obligation-contracts.test.mjs
tests/openspec-feature-policy.test.mjs` passed 10 of 10 cases. The dedicated
fixtures cover a conforming plan plus missing, duplicate, misplaced,
unreadable, and shorthand-labeled objects; producer blocking; both correction
routes; and ordering before review rigor and isolated dispatch. These checks
prove the published instruction contract and deterministic fixtures, not
hidden agent reasoning or universal compliance.

## Automated Evidence 3: Delta operations match accepted requirement ownership

`openspec show make-first-plans-review-ready --json --deltas-only` reported
exactly three `MODIFIED` requirements: two owned by `change-initiation` and one
owned by `plan-review`. Direct comparison with the accepted requirements found
that every still-valid accepted scenario remains in each complete modified
block. The same exact focused command exercises OpenSpec canaries for genuine
addition, complete modification, supported rename and retirement, no-
specification-change, nested progress, scenario loss, and validator
disagreement.

An isolated local clone rehearsed `openspec archive
make-first-plans-review-ready --json --yes`. OpenSpec reported zero additions,
three modifications, zero removals, zero renames, then `openspec validate
--all --strict --json` passed all 22 resulting items. The disposable rehearsal
remains outside the source checkout at `/tmp/tmp.HB8DwmskX4/repo`; it is not
delivery state or acceptance evidence.

## Automated Evidence 4: The task ledger reports truthful delivery work

The `tests/first-plan-readiness.test.mjs` fixture matrix covers a coherent flat
unit, independent work that must split, useful selective subtasks, real
integration parents, ceremonial parents, and the exclusion of review, finding
disposition, Human Acceptance, completion, archive, and roadmap transitions.
OpenSpec Apply reports every nested checkbox, so task completion was based on
its tracked ledger rather than a top-level Markdown count.

## Automated Evidence 5: The repository and distributed kit remain coherent

- `openspec validate make-first-plans-review-ready --strict --json` passed the
  selected change with no issue.
- `node --test tests/*.test.mjs` ran the complete repository test set: 220
  tests, 219 passed, and the known unrelated `managed kernel remains
  synchronized, bounded, and linked` word-count baseline failed. The failure
  is already recorded as unrelated roadmap evidence.
- Distribution and generated-projection tests passed. The changed canonical
  `.agents/skills/osgk-*` and `.openspec-kit/` paths are themselves inside the
  declared payload; generated upstream `openspec-*` files were unchanged.
- Strict validation of the isolated post-archive state passed all 22 items.
- Final `git diff --check` and exact-scope inspection passed after this
  evidence record and roadmap pointer were finalized.

## Item 5B Human Acceptance candidate observation

This genuine Item 5C execution started from the substantive first plan created
at `5df75e6` and stabilized at `0c61836`. That plan contained the required
sections in their canonical artifacts with full labels, three deltas whose
operations and complete scenarios survived direct archive rehearsal, and 29
delivery-only tracked tasks. It reached independent Plan Review and required
one correction cycle, but the recorded plan findings did not identify the
three Item 5C defect classes: required-section placement, delta-operation
ownership, or incoherent/later-lifecycle task units. This is candidate evidence
for Item 5B Human Acceptance 1 only; Item 5B Change Review must assess it and
the owner must decide acceptance explicitly.

Item 5C Human Acceptance 1 remains pending because it requires the first
qualifying substantive Change Initiate run after this delivery and independent
Change Review. This pre-delivery Item 5C initiation cannot prove corrected
producer behavior.

## Outcome reconciliation and review packet

The delivery implements the confirmed Item 5C outcome: producer-side checks
now occur before first-plan freeze, Plan Review repeats them before review mode
selection or dispatch, and the canonical owners remain intact. The known broad-
suite baseline failure does not concern these changed surfaces. Item 5B's
waived dependency and both Human Acceptance decisions remain limitations, not
proof gaps in the delivered Item 5C instruction contract.

- **Immutable base:** `0c61836c14ab5517609d27a6a6c6e0dfecae34ee`.
- **Changed delivery paths:** `.openspec-kit/standards/planning-and-exploration.md`,
  `.agents/skills/osgk-change-initiate/SKILL.md`,
  `.agents/skills/osgk-plan-review/SKILL.md`,
  `tests/plan-obligation-contracts.test.mjs`, this evidence record, `tasks.md`,
  and the Item 5C status, concurrency explanation, and next-action pointer in
  the deterministic-governance roadmap.
- **Preserved proof:** OpenSpec 1.8.0 compatibility, accepted behavior outside
  the three deltas, existing generated integration, distribution boundary,
  Items 6–8, Item 5B Human Acceptance 1's accepted state, and Human Acceptance
  2's pending state.
- **Invalidated proof:** none outside the three modified instruction-contract
  requirements and their directly affected focused tests.
- **Review entry:** automatic Change Review Preflight after the `execute:`
  checkpoint; review must independently verify the full delivery and evidence.

## Automatic Change Review: initial Stage 1 and Stage 2

- **Preflight:** Automatic first-delivery entry at `c7e5fe0`, `new` coverage.
  The owner selected `gpt-5.6-sol` with medium reasoning in current Direction;
  the isolated harness requested and reported that configuration.
- **Stage 1:** The one-shot read-only reviewer returned `CR5C-S1-01` and
  `CR5C-S1-02`. It independently confirmed 29/29 tasks, all three `MODIFIED`
  requirements and their accepted scenarios, strict validation, focused
  contract checks, minimal implementation structure, and the unrelated
  managed-kernel word-count failure.
- **Stage 2:** Both findings are accepted as within-plan implementation and
  evidence defects. One consolidated Change Execute correction will reconcile
  Item 5B's intervening acceptance state, add focused enumerated cases, and
  record reproducible focused and repository-wide suite commands. No plan or
  roadmap outcome change is required.

## Change Execute correction and bounded review

The correction added one focused fixture file, extended the existing OpenSpec
feature-policy canary, registered the focused file in the source inventory,
and corrected Item 5B provenance in this record and the roadmap. It introduced
no production parser, classifier, task graph, schema, service, or lifecycle
mechanism.

Bounded context-integrated review repeated strict OpenSpec validation, the
exact 10-case focused command, repository-wide `node --test
tests/*.test.mjs`, direct changed-path inspection, and `git diff --check`.
`CR5C-S1-01` and `CR5C-S1-02` are resolved. The delivered requirements,
archive applicability, ownership, documentation, minimum sufficiency, and
roadmap alignment remain stable. The sole broad-suite failure remains the
unrelated managed-kernel 450-word baseline.

The delivery is acceptance-ready. Item 5C Human Acceptance 1 and Human
Acceptance 2 remain pending and must be decided explicitly; review does not
infer either result.

## Thin-wrapper correction evidence

Owner Direction exposed a bounded defect in Automated Evidence 1: the shared
rule was canonical, but both lifecycle consumers repeated too much of its
policy. The correction leaves Planning and Exploration unchanged and reduces
Change Initiate and Plan Review to the information each consumer owns: the
shared-rule invocation, actual schema-reported artifact and full tracked-ledger
scope, lifecycle timing, local stop, and correction route.

`tests/plan-obligation-contracts.test.mjs` now rejects duplicated accepted-
owner factor lists, selective-subtask policy, and stable-label syntax in both
consumers while retaining positive assertions for the shared link, timing,
input scope, blocking consequence, and routes. The directly affected focused
command passed 10 of 10 tests:

`node --test tests/plan-obligation-contracts.test.mjs tests/first-plan-readiness.test.mjs tests/openspec-feature-policy.test.mjs`

Strict validation of `make-first-plans-review-ready` passed with no issue, and
`git diff --check` passed. The repository-wide command `node --test
tests/*.test.mjs` retains only the previously recorded unrelated failure in
`managed kernel remains synchronized, bounded, and linked`: the reusable
template remains above its historical 450-word bound. The changed ownership,
readiness, and feature-policy cases passed.

Same-context rewrite reconciliation removed copied method detail without
changing the consumers' inputs, ordering, stops, or routes. Automated Evidence
1 was invalidated and re-proved by this correction; Automated Evidence 2-5,
the archive rehearsal, and both pending Human Acceptance claims remain
unchanged.

Bounded Change Review inspected the complete `2ee2627..fc56ac9` correction,
confirmed that no shared-standard or plan artifact changed, and reran the
10-case focused command, strict selected-change validation, and `git diff
--check`. The correction resolves `CR5C-H-01`; the known unrelated managed-
kernel word-count failure remains unchanged. The reviewed correction is stable
and Item 5C is acceptance-ready at `fc56ac9`.

## Human Acceptance disposition from the first post-delivery plan

The owner directed truthful waivers for both remaining Human Acceptance
decisions after reviewing the first qualifying post-delivery substantive plan,
`preserve-reviewed-checkpoints-and-trial-isolated-change-work`, its Git history,
and its local Codex session records. A waiver records the observed result and
limitation; it is not a pass.

### Human Acceptance 1: A post-delivery first plan reaches meaningful independent review

**Result: waived; the complete expected result was contradicted.** The Item 7
initiation session reported all four required planning artifacts complete,
seven capability deltas, and a delivery-only task ledger before the plan was
sent to independent review. The plan contained its Documentation Plan and
Evidence and Acceptance Plan in their canonical artifacts, used full labels,
and produced no review finding for missing or misplaced required sections,
shorthand labels, composite delivery tasks, or later-lifecycle work in the
delivery ledger. Those behaviors are supported within this one observed run.

The delta-reconciliation behavior did not succeed. Independent Plan Review at
published checkpoint `7a06d600bf7ba6b5d8f7ddb4b5e0f944eb65e8e8` found that
the plan changed the accepted checkpoint contract without a corresponding
`governed-review` delta. The omission left contradictory accepted and proposed
requirements in force. The correction later added
`specs/governed-review/spec.md` at `b87a34541b18e3499b4827e97dd6d202e86149ba`.
Change Review also found that the carried Plan Review modification contained
overlapping scenarios with incompatible Stage 1 behavior. These are direct
counterexamples to the expected result that intended delta operations are
reconciled with accepted owners and scenarios before independent review.

The observed first plan therefore supports two of the three planned defect
boundaries—required-object placement and a coherent delivery-only ledger—but
contradicts the accepted-owner and scenario-reconciliation boundary. No other
post-delivery first-plan run was inspected, and this one run does not establish
a general incidence rate or universal producer behavior.

### Human Acceptance 2: The producer checks improve review focus without adding ceremony

**Result: waived; partially supported and inconclusive.** The delivered control
added no artifact, lifecycle stage, service, schema, semantic classifier, task
manager, or persistent state. Independent Plan Review concentrated much of its
assessment on consequential checkpoint, integration, and resumption decisions,
and it did not spend review effort correcting section placement or the task
ledger. Those observations support the intended lightweight architecture and
some improvement in review focus.

The same review still had to discover and correct an omitted accepted
requirement owner, and later review found an incompatible carried scenario.
No controlled before-and-after comparison or separate owner decision
establishes that reviewer or owner intervention was materially reduced. The
observed value claim is therefore inconclusive rather than passed.

### Related but separate completed-glob limitation

After Plan Review found the missing `governed-review` delta and the owner
approved its correction, the installed OpenSpec 1.8.0 Update workflow refused
to create the new file beneath the already-completed `specs/**/*.md` artifact.
The owner had to waive that one-file workflow restriction before the correction
could proceed. This was a downstream correction-route limitation, not the cause
of the first plan's omission. It is preserved separately by the active
`allow-new-files-in-completed-glob-artifacts` improvement packet.

The upstream producer false pass—declaring delta reconciliation complete while
an affected accepted owner was absent—requires a separate improvement proposal.
The proposal may reuse the Item 7 Git and session evidence but must not merge
the two defects or imply that a creation-capable Update route would prevent the
original planning failure.

## Completion

The owner directed completion after explicitly waiving Human Acceptance 1 and
Human Acceptance 2 with the limitations above. Completion preserves those
results as waivers: it does not claim that the contradicted delta-reconciliation
behavior passed or that reduced review burden was established.

OpenSpec 1.8.0 archived the active change as
`2026-09-09-make-first-plans-review-ready` and reported three modified
requirements, no additions, removals, or renames, and accepted-spec updates for
`change-initiation` and `plan-review`. The active change path is absent and the
archived change contains the complete prior artifact set. Strict validation,
archive-link checks, roadmap checks, and the exact completion diff are repeated
before checkpointing.

The roadmap marks Item 5C Done, preserves the accepted limitations, leaves
Item 6 Proposed, and preserves separately reviewed Item 7 as Active for its
owner-directed completion. The active
`prevent-first-plan-delta-reconciliation-false-passes` improvement remains
advisory and supplies no roadmap or implementation scope.

Accepted checkpoint **A** is
`b8cb3c3e860053402017fdf1a7dba3d8239ed603`. Completion checkpoint **C** will
contain only the OpenSpec archive transaction, accepted-spec synchronization,
roadmap transition, link reconciliation, and this completion evidence. The
qualified local integration target **T** is
`4db9632ef445f1e77ba1bfa8ab3da1a6d2331385`. Integration and cleanup remain
pending until **C** is created and the guards are repeated; no push,
publication, remote deletion, or release is authorized.

### Interrupted completion recovery record

The archive transaction succeeded, but the completion did not reach checkpoint
creation or integration. Repository-wide strict OpenSpec validation passed for
all 21 specifications. The focused 13-case Node command then stopped because
`tests/first-plan-readiness.test.mjs` still reads the former active delta path,
`openspec/changes/make-first-plans-review-ready/specs/change-initiation/spec.md`,
at module initialization. The successful archive correctly removed that path,
so the test failed with `ENOENT`; the other 12 focused cases passed. This is a
post-archive validation failure, not evidence that the archived transaction or
the waived Human Acceptance behaviors passed.

Before a completion checkpoint was created, `origin/main` also advanced from
the recorded **T** to
`1f8cf3e7768dd9ec8b0d0044e30db89692e57737`. The six intervening commits merge
only the three improvement packets `restore-roadmap-pointer-state`,
`allow-new-files-in-completed-glob-artifacts`, and
`prevent-first-plan-delta-reconciliation-false-passes`; their changed paths do
not overlap the Item 5C archive, accepted specifications, roadmap, or this
evidence. That observation does not silently replace **T** or authorize
integration.

Recoverable state is intentionally preserved uncommitted on
`change/make-first-plans-review-ready`: the active change is absent, the archive
is present, accepted specs are synchronized, and the roadmap and evidence edits
remain in the worktree. No completion checkpoint **C** exists; no integration,
cleanup, push, publication, remote deletion, or Item 7 completion began. Resume
requires a governed recovery that corrects or explicitly resolves the retained
archive-sensitive test, repeats validation, and requalifies the integration
target. The archive must not be manually reversed or reported as a completed
change meanwhile.

### Recovery resolution

The owner subsequently authorized the narrow archive-sensitive test correction,
validation rerun, target requalification, Item 5C completion, and then Item 7
completion. The retained test now reads the synchronized accepted
`openspec/specs/change-initiation/spec.md` instead of the lifecycle-temporary
active delta path. This preserves the test's intended contract assertions after
archive without changing their expected behavior.

After that correction, strict OpenSpec validation passed all 21 specifications,
all 15 focused Node cases passed, and `git diff --check` passed. The qualified
integration target **T** is now
`1f8cf3e7768dd9ec8b0d0044e30db89692e57737`. The intervening improvement-only
commits remain non-overlapping with the completion write and evidence sets.
Checkpoint creation, integration, parent verification, and cleanup results are
recorded below when known.

Completion checkpoint **C** is
`1124febe5a167c66257b50c346fe9f8e6c59ad67`. The no-fast-forward integration
merge **M** is `1ce3e95fcf55fee844a80a5f19201fabc859d2a0`, with first parent **T**
`1f8cf3e7768dd9ec8b0d0044e30db89692e57737` and second parent **C**. Parent
identity and **C** containment were verified. Strict validation again passed
all 21 specifications on the integrated tree, and all 15 focused Node cases
passed.

One preliminary fast-forward command was issued from the Item 7 worktree after
the dedicated `main` worktree had been created. It stopped because that branch
diverged and changed no files or refs. The integration then ran only in the
dedicated clean `main` worktree. Item 7 remained unchanged during Item 5C
integration. Local Item 5C worktree and branch cleanup follows this durable
record; no remote deletion, push, publication, or release is part of the
completion.
