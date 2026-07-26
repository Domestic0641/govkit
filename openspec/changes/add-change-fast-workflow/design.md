## Context

The kit's five change-lifecycle wrappers deliberately return control between
planning, execution, independent review, acceptance, and completion. That is
appropriate for consequential or evolving work, but it is costly when
exploration has already resolved the outcome, implementation boundary, and
proof. The requested fast lane is not “less specific”; it exchanges repeated
phase approvals for a stronger recommendation contract and one continuous
composite phase.

Current OpenSpec 1.6.0 already owns the required mechanics:

- Explore supports read-only investigation and recommendation development.
- New supports explicit `--schema` selection.
- Continue follows the selected schema's artifact graph.
- Apply reads schema-reported context and executes tracked tasks.
- Update reconciles existing artifacts.
- Verify checks completeness, correctness, and coherence.
- Sync applies delta specs to accepted specs.
- Archive checks artifacts and tasks and moves the change.

Propose is the modern one-step artifact workflow, but its current skill creates
a change without a schema argument. Because `change-fast` needs the
`fast-change` schema while leaving the project default `spec-driven`, the
current composable route is New with `--schema fast-change`, followed by
Continue until Apply-ready. This delegates artifact instructions and graph
behavior to OpenSpec. The skill must switch to Propose if a later upstream
version supports custom schema selection without losing the recommendation
equivalence check.

`simplify-governance-controls` is an execution dependency. It supplies owner
override, outcome-scoped remediation, proof-aware overlap, delivery-only task
semantics, and proportional acceptance. `change-fast` consumes those rules and
does not copy them.

## Goals / Non-Goals

**Goals:**

- Provide one explicitly entered `fast change` phase from exact recommendation
  through plan, implementation, fresh review, and owner-controlled archive.
- Make the recommendation specific enough that artifact generation and task
  creation are transcription and validation, not renewed design.
- Delegate lifecycle mechanics to upstream OpenSpec functions.
- Use a fresh read-only Codex subagent for independent review of an immutable
  implementation checkpoint.
- Allow bounded remediation without redundant owner approval and require fresh
  re-review.
- Let an existing active change enter at its trustworthy current stage without
  changing schema.
- Keep ordinary roadmap changes and unresolved designs out of the fast lane by
  default.

**Non-Goals:**

- Replace, weaken, or internally invoke the normal governed wrappers.
- Infer fast-lane permission from “implement,” “finish,” an active change, or
  repository status.
- Generate artifacts or parse tasks with a custom engine.
- Archive automatically before owner satisfaction.
- Fast-change ordinary roadmap items by default.
- Add a second maintenance schema before real non-spec fast-change evidence
  justifies it.

## Decisions

### 1. Use an explicit pre-entry recommendation contract

`change-fast` has two valid entry routes:

1. the owner explicitly invokes `change-fast` with a recommendation that
   already satisfies the contract; or
2. the agent presents an exact `change-fast` recommendation and the owner
   directly approves it, for example “execute this now with change-fast.”

A vague invocation such as `change-fast improve onboarding` authorizes
qualification and upstream Explore only. It does not authorize plan writes or
implementation until the resulting exact recommendation is directly approved.
Brainstorming that never names `change-fast` remains prompt-driven exploration.

The recommendation records:

- one exact outcome and change name;
- for every Specific Change:
  - exact target or canonical owner;
  - current behavior;
  - required behavior or result;
  - implementation boundary and mechanically necessary consumers;
  - exclusions; and
  - proof;
- write and proof-dependency sets;
- dependencies and overlap ordering;
- material risks and rollback or recovery;
- delta-spec capabilities; and
- minimum owner-visible satisfaction claims.

These entries are intentionally nearly the task ledger. If artifact creation
adds material work or a decision not implied by them, `change-fast` stops for
owner approval rather than hiding new planning in the fast lane.

### 2. Enter one composite phase with visible stages

After qualification and approval, governance reports:

- `Phase: fast change`;
- `Mode: change-driven` by default;
- the exact change and approved recommendation; and
- an additional `Stage` field when useful.

The stages are:

1. `planning`;
2. `execution`;
3. `review`;
4. `owner satisfaction`; and
5. `completion`.

These are progress labels inside one phase, not independently invocable
governed phases. The phase continues automatically through safe in-scope work
and returns only for a material new decision, a genuine blocker, the final
satisfaction/archive decision, or the completed requested disposition.

### 3. Qualify fast-lane eligibility narrowly

A new target qualifies only when:

- it has one coherent, safely deliverable, spec-bearing outcome;
- design, security, migration, data, public-API, and other consequential
  decisions are already resolved;
- the recommendation contract is complete and mutually consistent;
- dependencies are closed or explicitly ordered;
- write and proof overlap can be safely sequenced;
- the work can be implemented and verified in one continuous action; and
- the current repository state supports honest proof.

A target routes to the normal lifecycle when material exploration remains,
multiple architectures are credible, acceptance cannot be specified, or the
work needs independent phase decisions.

Pure maintenance with no normative capability delta remains prompt-driven
under the existing bounded-write rules. Evidence from real use may later
justify a separate `fast-maintenance` schema; this change does not add one.

Roadmap-linked changes are ineligible by default because their activation,
dependency, proof, successor, and completion effects belong to the roadmap
lifecycle. The global owner override can waive this eligibility protection for
one exact target. In that case the mode is `roadmap-driven`, the skill records
the waived normal lifecycle and exact roadmap consequence, and it changes no
roadmap state unless the override separately names that mutation. Leaving
roadmap state unchanged is reported honestly, not silently repaired.

### 4. Add a compact `fast-change` schema, not a modified upstream template

The project-local schema is:

```text
proposal -> specs -> tasks
```

`design` is omitted because a material unresolved design is an eligibility
failure. `proposal` remains because archive needs a durable why, outcome,
specific change contract, non-goals, and proof. `specs` remains because this
fast lane targets normative changes; it must not create fake specifications
for non-spec maintenance.

The proposal template is:

```markdown
## Why
## Outcome
## Specific Changes
## Capabilities
### New Capabilities
### Modified Capabilities
## Non-Goals
## Verification and Owner Satisfaction
```

Each Specific Change uses `Target`, `Current behavior`, `Required result`,
`Excludes`, and `Proof`. There is no separate Approach section because the
required result and implementation boundary already specify the approach.

`tasks.md` transcribes those entries into executable delivery checkboxes and
adds only mechanically required documentation, cleanup, validation, and
evidence work. It contains no review, acceptance, sync, or archive tasks.

The schema lives at `openspec/schemas/fast-change/` and is selected explicitly;
`openspec/config.yaml` remains `spec-driven`. The distribution list adds only
that schema root, not all project OpenSpec content.

### 5. Compose upstream functions with a narrow local responsibility map

| Stage | Upstream owner | `change-fast` addition |
| --- | --- | --- |
| Recommendation | Explore | Exact recommendation contract, eligibility, explicit authorization |
| New plan | New with `--schema fast-change`, then Continue | Recommendation equivalence, plan checkpoint |
| Existing partial plan | Continue | Trustworthy stage reconstruction and unchanged-schema rule |
| Implementation | Apply | Governed scope, proof overlap, execution checkpoint |
| Plan reconciliation | Update | Outcome-scoped authorization and return to parent stage |
| Verification | Verify | Fresh pinned subagent, standards extension, findings disposition |
| Accepted specs | Sync | Final owner authorization and reconciliation evidence |
| Archive | Archive | Final owner gate, Git checkpoint, truthful partial-failure handling |

The skill references these installed upstream functions and their current
instructions. It does not call `change-initiate`, `change-execute`,
`change-update`, `change-review`, or `change-complete`; those wrappers have
different entry and stop contracts.

The one evidenced upstream gap is Propose's missing custom-schema
pass-through. New plus Continue is the smallest upstream-only composition. The
reconsideration trigger is any OpenSpec update that lets Propose select
`fast-change`.

### 6. Use stable integrity checkpoints, not one final commit

The parent creates:

1. a **plan checkpoint** after schema artifacts match the approved
   recommendation and strict validation passes;
2. an **execution checkpoint** after Apply and focused evidence complete;
3. a **review checkpoint** recording the independent result before the owner
   gate; and
4. a **completion checkpoint** after authorized Sync and Archive.

One additional remediation checkpoint is created only when findings require a
correction before fresh re-review. Artifact wording edits do not each receive a
commit.

The execution commit is essential because the reviewer must assess an
immutable target. The review commit is essential because a passing result must
remain durable if the owner leaves the change active.

### 7. Dispatch review to a fresh read-only subagent

After the execution checkpoint, the parent dispatches a fresh Codex subagent
with:

- the exact change name and schema;
- the exact implementation commit;
- read-only authority;
- upstream Verify plus applicable project standards;
- a prohibition on planning or implementation edits; and
- a required result of findings, evidence, limitations, and pass readiness.

The reviewer assesses the pinned commit, not a moving worktree. The parent
records the result in a proportionate visible review or evidence record. A
finding returns to the parent for Update and/or Apply. After remediation, a
new checkpoint is reviewed by a fresh subagent; the parent never certifies its
own correction.

If independent subagent dispatch is unavailable, the phase stops at review
with a concrete blocker. An exact owner override may waive review under the
shared global rule, but the result is `waived`, never passed.

### 8. Use one final satisfaction and archive gate

After passing independent review, the parent returns control once:

> Execution and independent review passed. Are you satisfied with the change,
> and should I sync the specifications and archive it?

The owner may:

- say yes, which records satisfaction and authorizes Sync, Archive, and the
  completion checkpoint;
- give feedback, which triggers bounded remediation and fresh review;
- say they are satisfied but want the change left active; or
- explicitly waive a finding or observation under the shared override rule.

No automatic archive occurs before that answer. One answer supplies acceptance
and completion authority; the wrapper does not ask separate review,
acceptance, sync, and archive confirmations.

### 9. Admit an existing change at its trustworthy stage

`change-fast <existing-change>` preserves the change's schema and reconstructs
state from OpenSpec status, artifacts, delivery tasks, visible support records,
Git checkpoints, and current overlap:

- incomplete artifacts → Continue;
- Apply-ready → Apply;
- partial execution → resume Apply;
- executed but unreviewed → fresh subagent Verify;
- blocking findings → bounded remediation and fresh Verify;
- passing review → final satisfaction/archive gate; and
- accepted but active → Sync and Archive when explicitly authorized.

The skill does not rewrite `.openspec.yaml` or regenerate completed artifacts
merely to resemble a new compact change. Ambiguous approval, moving
implementation, contradictory records, or unverifiable progress stops for an
exact decision instead of guessing.

## Risks / Trade-offs

- **Fast lane becomes the default** → require explicit invocation or direct
  approval containing `change-fast`.
- **Recommendation remains vague** → require exact per-change target/current/
  required/exclusion/proof entries before phase entry.
- **Compact schema hides design** → unresolved material design makes the
  target ineligible; normal lifecycle remains available.
- **New+Continue appears older than Propose** → record the current schema
  pass-through gap and switch when upstream closes it.
- **Subagent reads moving state** → pin the execution commit and prohibit
  writes.
- **Parent self-certifies remediation** → dispatch a fresh reviewer for every
  remediation checkpoint.
- **Multiple commits feel noisy** → commit only plan, execution, review, final
  completion, and exceptional remediation integrity points.
- **Roadmap override leaves stale strategy** → require exact waiver and report
  unchanged roadmap state; never infer roadmap mutations.
- **Distribution leaks maintenance OpenSpec state** → add only the exact
  `openspec/schemas/fast-change/` root.
- **Active documentation work conflicts** → reconcile skill count,
  documentation duties, and shared docs at execution entry.

## Migration Plan

1. Require the accepted result of `simplify-governance-controls`.
2. Reconcile the active documentation-management plan and current distribution
   baseline.
3. Add and validate the project-local `fast-change` schema while preserving
   the default `spec-driven` config.
4. Add `change-fast` with the upstream responsibility map, explicit entry,
   stage machine, checkpoints, reviewer dispatch, and final gate.
5. Update governance, distribution, documentation map, managed routing, and
   concise human orientation.
6. Exercise new-change, existing-change, remediation, leave-active, override,
   unavailable-reviewer, non-spec, and roadmap-ineligible paths.
7. Run strict OpenSpec, schema, link, distribution, skill discovery, and Git
   validation.

No runtime or data rollback is required. A failed composite action retains its
last coherent checkpoint and reports the exact stage and recovery authority.

## Open Questions

None. The owner selected the name, entry contract, independent reviewer,
custom compact schema, final archive gate, existing-change fast lane, and
upstream-only composition boundary.
