## Context

See [proposal.md](proposal.md) for the three recurring first-plan defects and
Roadmap Item 5C. OpenSpec 1.8.0 reports artifact paths, planning completion,
delta inventories, and nested task progress, but those structural facts do not
prove that OSGK's required planning objects are correctly placed, that delta
operations preserve accepted semantics, or that a checkbox is one truthful
delivery unit.

The repository already has the necessary rule owners: Planning and Exploration
owns complete-plan composition, Operations owns archive applicability,
Documentation and Testing and Evidence own the two required planning objects,
and Change Initiate and Plan Review own the producer and independent-review
boundaries. The correction must make those responsibilities observable without
creating a parallel planner or classifier.

Item 5C is being planned under the owner's exact early-planning exception.
Item 5B remains Active with two Human Acceptance decisions pending. Item 5C
therefore remains Proposed and cannot enter execution until Item 5B is Done.

## Goals / Non-Goals

**Goals:**

- Make one bounded reconciliation over the actual first-plan artifacts visible
  before Change Initiate freezes them.
- Make Plan Review independently repeat that reconciliation before substantive
  assessment or isolated Stage 1 dispatch.
- Select every delta operation by accepted ownership, complete scenarios, and
  intended archive effect rather than title overlap or validator success.
- Make each tracked task a coherent delivery unit while preserving selective
  OpenSpec subtasks where they improve progress truth.
- Protect the rules with focused positive and negative evidence plus a genuine
  first-plan observation.

**Non-Goals:**

- No new skill, schema, checklist artifact, parser, semantic evaluator,
  automatic delta classifier, task graph, fixed hierarchy, score, service,
  hook, registry, persistent state, or review stage.
- No requirement that every task has children, fixed task sizing, or task-count
  proxy for quality.
- No transfer of semantic review from Plan Review to Change Initiate and no
  claim that deterministic fixtures prove universal agent behavior.
- No Item 5B acceptance or completion, Item 5C activation or implementation,
  Items 6–8 work, publication, release, or deployment.

## Decisions

### 1. Extend the existing complete-plan rule with one producer reconciliation

Planning and Exploration will retain the canonical complete-plan rule and add
the delivery-unit criterion. Change Initiate will invoke that rule over the
schema-reported proposal, design, delta inventory, and task ledger immediately
before freeze. The result must identify each required object and delta class;
artifact existence or a bare assertion that the plan is complete is not
enough.

The required planning-object check is deterministic at its boundary: exactly
one Documentation Plan in the schema-reported design artifact, exactly one
Evidence and Acceptance Plan in the proposal, and sequential full stable
labels. Semantic adequacy remains ordinary plan judgment.

**Alternative — retain the existing short instruction:** rejected because the
Item 5B plan satisfied structural OpenSpec completion while misplacing and
renaming required objects.

**Alternative — introduce a parser or checklist artifact:** rejected because
the artifact set and direct inspection already provide the facts, while new
machinery would become another planning contract to maintain.

### 2. Invoke Operations' archive-applicability method before first-plan freeze

Change Initiate will use OpenSpec Show's parsed delta inventory and directly
compare each planned requirement with its accepted owner and complete scenario
set. The intended archive result selects among genuine addition, complete
modification, supported rename or retirement, and no specification change.
Strict validation follows the comparison and cannot replace it.

The canonical procedure remains in Operations. Change Initiate adds timing and
consequence only; Plan Review retains its independent repetition. No automatic
semantic classifier is introduced.

**Alternative — convert every matching title to `MODIFIED`:** rejected because
title overlap does not establish semantic ownership, and accepted behavior may
already fully require the result or may need explicit retirement.

### 3. Define task units by executable and provable boundaries

A tracked checkbox will represent work that can be completed and proved
without leaving a materially independent part unfinished. Independently
executable or provable work becomes separate tasks or selective OpenSpec
subtasks. A parent checkbox is retained only for real integration or closure;
an ordinary heading labels a group without becoming false work-in-progress.

Review, finding disposition, Human Acceptance, completion, archive, and roadmap
transitions remain outside `tasks.md`. The rule does not impose hierarchy,
fixed depth, uniform size, or one task per file.

**Alternative — require subtasks for every work package:** rejected because it
would add ceremony where one coherent task already reports progress truthfully.

### 4. Reconcile before independent review mode selection

Plan Review Preflight will repeat the required-object, delta-operation, and
delivery-ledger checks before it assesses plan substance, calibrates review
rigor, or freezes an isolated packet. A deficient first plan returns to Change
Initiate; a later complete-plan defect routes through Change Update. Only a
reconciled plan proceeds to context-integrated or isolated Stage 1.

This ordering prevents an external reviewer from spending its one-shot packet
on producer defects and preserves Plan Review's independent semantic role.

### 5. Keep the specification delta to existing owners

The `change-initiation` delta modifies the existing apply-readiness and
delivery-only-task requirements. The `plan-review` delta modifies the existing
complete-plan mutation gate. Direct comparison found accepted owners for every
new behavior, so no new capability or duplicate `ADDED` requirement is needed.

Each `MODIFIED` block preserves the complete still-valid accepted scenarios.
The conflicting legacy Plan Review scenario that unconditionally selected
isolated review remains present but now follows the accepted proportional
rule: Preflight selects review mode only after reconciliation and rigor
calibration.

## Documentation Plan

| Scope | Audience and need | Canonical owner / treatment | Consumer treatment | Proof |
| --- | --- | --- | --- | --- |
| Complete-plan and delivery-unit rule | Agents composing governed plans | `.openspec-kit/standards/planning-and-exploration.md` — revise the existing canonical rule | Change Initiate and Plan Review keep thin timing, action, and stop links | Ownership and focused positive/negative cases |
| Delta archive applicability | Agents selecting or reviewing delta operations | `.openspec-kit/standards/operations-and-handoffs.md` — retain the complete existing method | Change Initiate gains a thin pre-freeze invocation; Plan Review retains independent use | Direct accepted-owner comparison, Show inventory, strict validation, archive rehearsal |
| Producer workflow | Agents initiating first plans | `.agents/skills/osgk-change-initiate/SKILL.md` — state reconciliation timing and consequences | Distributed projection remains generated from the canonical skill | Focused initiation cases and genuine Item 5C observation |
| Independent plan review | Presiding plan reviewers and isolated Stage 1 consumers | `.agents/skills/osgk-plan-review/SKILL.md` — require reconciliation before substantive review or packet dispatch | Review standard changes only if its shared ordering would otherwise be incomplete | Review-order and non-dispatch cases |
| Accepted behavior | Maintainers and installed consumers | `openspec/specs/change-initiation/spec.md` and `openspec/specs/plan-review/spec.md` — receive complete modifications at archive | No duplicate capability or parallel contract | Archive applicability and strict OpenSpec validation |
| Regression evidence | Maintainers protecting the instruction contract | Existing focused test owners — extend only the smallest applicable fixtures | Do not create a semantic judge or claim universal compliance | Conforming/nonconforming cases plus complete suite |
| Owner guidance and navigation | Owners and maintainers following the workflow | Assess the related documentation set; update only text or links made inaccurate | Preserve canonical links and avoid copied procedures | Documentation journey, links, distribution checks |
| Historical, deferred, and unrelated material | Existing readers and later roadmap items | No change | Leave Items 5B and 6–8, archived packets, and unrelated docs intact | Scoped diff and link checks |

Every non-`NONE` documentation action becomes delivery work in `tasks.md`.
Materially revised prose receives same-context rewrite before stabilization.

## Evidence rationale

The two archived evidence records establish observable recurrence and direct
repository examples but do not prove private reasoning, population rates, or
universal model failure. Focused fixtures will protect the published contracts
and deterministic ordering. This Item 5C initiation predates delivery, so it is
baseline evidence for Item 5C and may provide the later-plan observation
required by Item 5B. It cannot prove Item 5C's corrected producer behavior.
That acceptance obligation remains pending until the first qualifying
substantive initiation after Item 5C delivery.

The least elaborate faithful proof is source and artifact inspection, parsed
OpenSpec delta inventory, direct accepted-scenario comparison, strict
validation, focused conforming/nonconforming cases, and one natural governed
run. A controlled scored experiment, new parser, or persistent measurement
system cannot change a decision enough to justify its design and upkeep.

## Dependencies, overlap, and execution gate

- Planning depends on the reviewed roadmap exception at `8549d2e` and the
  intact archived Item 5C support packets.
- Execution depends on Item 5B becoming Done. Before execution, recheck the
  roadmap, Item 5B terminal evidence, accepted specifications, active changes,
  canonical standards and skills, relevant test baselines, and distribution
  state.
- The implementation is expected to touch shared planning and review rules.
  Any concurrent change affecting those rules, their accepted specs, focused
  fixtures, generated projections, or distribution evidence must be sequenced
  or its affected evidence rerun.
- Item 6 and Item 7 remain unstarted and must not absorb or pre-empt Item 5C.

## Risks / Trade-offs

- **The reconciliation becomes another ceremonial claim** → Require inspection
  of actual schema-reported artifacts, parsed deltas, accepted scenarios, and
  tracked checkboxes, with visible failures and focused negative cases.
- **Producer checking weakens independent review** → Keep Plan Review's
  separate repetition and semantic challenge; producer checks do not decide
  review stability.
- **Task decomposition becomes administration** → Split only at materially
  independent delivery or proof boundaries and retain flat coherent tasks.
- **Delta correction loses accepted scenarios** → Copy complete modified
  requirements, compare every accepted scenario, rehearse archive effect, and
  fail closed on disagreement.
- **Item 5C starts before its dependency** → Preserve Proposed status and the
  Item 5B-complete execution gate in the proposal, design, handoff, and later
  admission.

## Migration Plan

1. After Item 5B completes and execution is separately authorized, freeze the
   accepted requirements, canonical rule owners, lifecycle skills, test
   baselines, generated projections, and distribution state.
2. Strengthen the canonical complete-plan and delivery-unit rule, then add the
   thin Change Initiate and Plan Review invocations in dependency order.
3. Add focused conforming and nonconforming cases beside their existing test
   owners; update only directly affected documentation and projections.
4. Validate direct delta/archive applicability, strict OpenSpec state, focused
   and complete tests, documentation, links, synchronization, distribution,
   and diff hygiene; record limitations honestly.
5. Stabilize delivery for independent Change Review and later Human
   Acceptance. Before acceptance, rollback uses ordinary Git restoration to
   the reviewed plan base; after acceptance, a new governed change is required.
