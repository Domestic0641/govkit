## Context

The delivery-actions plan defined ordinary completion as marking the completed
item Done and its declared dependency-ready successor Ready or Active.
Execution implemented that procedure in `change-complete`, but the accepted
specification retained `MAY` and the real completion changed only the
delivery item. The documentation-management successor remained Proposed and
the roadmap continued to point at the already completed delivery action.
Later roadmap development repaired that mechanical state before this change's
execution, so the failure is now preserved historical evidence rather than a
live transition this change can honestly repeat.

Roadmaps are deliberately human-maintained Markdown, not a database. The
repair therefore needs a precise evidence rule an agent can apply without
introducing a parser, controller, hidden state, or strategic inference.

## Goals / Non-Goals

**Goals:**

- Make the ordinary one-successor completion effect deterministic.
- Keep item status and the human-visible next-action pointer coherent in one
  roadmap mutation.
- Recover the same missed effect during initiation when the requested target
  and durable evidence make the correction unambiguous.
- Permit an owner-approved early-planning exception when a predecessor is not
  complete, while preserving the unresolved dependency and later delivery
  gate.
- Preserve `roadmap-develop` as the sole owner of strategic interpretation.
- Prove the positive transition on the actual roadmap and cover dangerous
  boundary cases proportionately.

**Non-Goals:**

- Infer a preferred item among multiple credible successors.
- Repair roadmap content beyond one status and its next-action pointer;
- automatically invoke or plan the successor;
- encode the roadmap in a machine-managed registry or add a transition engine;
- implement documentation management or revise its approved architecture.

## Decisions

### 1. Use one shared eligibility concept with phase-owned procedures

A Proposed successor is mechanically eligible for promotion only when all of
these facts are explicit and mutually consistent:

1. the current roadmap declares the candidate as the next sequenced item or
   the sole direct successor of the completed item;
2. every declared dependency is Done, including the just-completed item;
3. the candidate is Proposed, with no unmet owner gate, revision trigger, or
   material conflict that prevents readiness;
4. exactly one candidate satisfies those conditions; and
5. the requested effect changes no objective, outcome, sequence, dependency,
   boundary, proof strategy, or acceptance condition.

When the same declared successor already became Ready or Active through
separate authorized governed work, completion does not promote it again. That
preservation branch is mechanical only when the same sequence, dependency,
gate, conflict, and strategy facts remain satisfied, the later transition has
durable provenance, and the current pointer is coherent with the successor's
state.

The accepted specifications own this behavioral contract. `change-complete`
owns the ordered post-archive mutation; `change-initiate` owns target
qualification and the recovery procedure. The roadmap standard retains only
its existing ownership routing, avoiding a third copy of phase procedure.

Alternatives rejected:

- status-only recovery leaves the next-action pointer misleading;
- accepting any Proposed target turns initiation into a readiness bypass; and
- central transition code or a formal roadmap schema adds machinery that the
  Markdown governance model does not otherwise need.

### 2. Completion performs one atomic roadmap edit after archive verification

For a non-final roadmap-linked change, completion resolves the exact roadmap
effect during its zero-mutation guards. After successful specification sync
and change archive, it updates in one reviewed roadmap edit:

- the completed item to Done;
- the one mechanically eligible successor from Proposed to Ready and the
  `Next governed action` pointer to
  `change-initiate <successor-change-name>`; or
- when that same successor already became Ready or Active through independent
  authorized work, no successor or pointer field, after verifying its current
  pointer is coherent with its state.

Completion then validates the roadmap and links, checkpoints the exact paths,
and stops. If the successor is not uniquely and mechanically eligible,
completion must not guess. It preserves the recoverable partial state and
routes strategic resolution to `roadmap-develop`.

This ordering preserves the existing upstream Sync and Archive composition.
OpenSpec owns specification synchronization and change archival; the kit adds
only the project roadmap effect and checkpoint.

The already-progressed branch is not a second transition authority. It handles
the approved parallel-work case by proving that another governed checkpoint
already performed the successor mutation and by preserving that state. A
Ready successor must retain its initiation pointer; an Active successor must
retain its execution pointer. Any mismatch remains a roadmap-development
route.

### 3. Initiation may repair only the missed form of the same transition

Normal initiation still accepts Ready or Active items and, once the plan is
apply-ready, updates the next-action pointer to
`change-execute <target>`. A Proposed target is
recoverable only when:

- the owner explicitly invokes initiation for that exact target;
- its declared predecessor changes are accepted and archived;
- the roadmap evidence satisfies the shared mechanical eligibility test;
- the stale status or pointer is the only inconsistency; and
- no active change or repository evidence creates a material conflict.

After declaring planning scope, initiation first changes the target to Ready
and corrects the next-action pointer if needed, then performs its normal
Ready-to-Active activation and changes the pointer to
`change-execute <target>` when the plan is apply-ready. These edits occur in
the same planning checkpoint. Any missing fact, contradiction, multiple
candidate, strategic change, or broader repair routes to `roadmap-develop`
before formal planning entry.

This is recovery, not a second readiness authority: it reproduces only the
deterministic mutation completion demonstrably missed.

### 4. Early planning has an explicit manual override

The existing one-time bootstrap exception demonstrated that planning can have
value before a predecessor completes. Initiation therefore accepts a Proposed
target with an incomplete predecessor when durable approval evidence names:

- the exact target and incomplete dependency;
- why early planning is useful now;
- that the authorized effect is planning without Ready/Active promotion;
- the condition that must be met before normal activation or execution; and
- any known overlap or assumption the pending plan must preserve.

The proposal records that exception and its unresolved gate. The roadmap item
remains Proposed, and the roadmap's normal next-action pointer is not rewritten
as though delivery were eligible. The resulting apply-ready plan may be
reviewed and checkpointed, but `change-execute` must requalify the dependency
and obtain separate exact authority for any broader dependency override.

This differs from mechanical recovery: recovery proves the dependency is
already complete and repairs missed state; manual override acknowledges that
the dependency is incomplete and authorizes only early planning. A vague
request to “proceed anyway” or repository status alone is not approval
evidence.

Alternatives rejected:

- automatically treating any owner invocation as a readiness override would
  erase the distinction between normal and exceptional planning;
- marking the item Active would misrepresent dependency state; and
- carrying planning approval into execution would broaden authority across a
  governed phase boundary.

### 5. Evidence combines real use with a small boundary matrix

The primary proof is implementation and completion of this actual change:

- this item becomes Done;
- the independently governed documentation-management item's then-current
  status and next-action pointer remain unchanged by this completion;
- no documentation-management action is begun by this completion; and
- the historical missed transition remains sufficient to exercise the focused
  recovery boundary without fabricating a second live miss.

A focused evidence table applies the eligibility rule to the smallest cases
needed to protect the boundary: exact stale state, unmet dependency without
override, unmet dependency with exact planning-only approval, insufficient
override evidence, explicit non-dependency gate, material conflict, multiple
eligible candidates, and strategic mismatch. The table records inputs,
expected route, observation, and limitation. It is not a generated fixture
ecosystem or an exact-prose snapshot test.

Before completion, human acceptance remains necessary to judge that the
deterministic contract, recovery boundary, expected non-disturbance mutation,
and handoff are understandable. After that acceptance, completion records the
actual Done edit and preservation of the independently governed successor as
lifecycle evidence. Static validation cannot prove that a future agent will
exercise sound judgment over every Markdown formulation.

### 6. Documentation follows canonical ownership without restatement

Each changed scope element has an explicit documentation action:

| Scope element | Canonical documentation action |
| --- | --- |
| Completion transition contract | Modify `change-completion` spec; update only completion procedure in its skill |
| Initiation activation, recovery, and manual planning override | Modify `change-initiation` spec; update only activation, qualification, recovery, and exception procedure in its skill |
| Strategic boundary | Link to existing roadmap-development ownership; do not copy its full rules |
| Real failure and proof | Preserve concise evidence in this change and its archive |
| Human orientation | No change: the kit README already routes completion, initiation, and roadmap ownership without promising optional status semantics |

This avoids new guides, repeated rules in governance or the roadmap standard,
and documentation-management scope owned by its independent change.

## Risks / Trade-offs

- **Markdown can express ambiguous sequencing** → require exact, mutually
  consistent evidence and route ambiguity to `roadmap-develop`.
- **A mandatory transition could mutate the roadmap after archive but before a
  later failure** → pre-resolve every guard, make one roadmap edit, preserve
  partial state, and use the existing recovery contract.
- **Initiation recovery could become a Proposed-item bypass** → require the
  exact accepted predecessor and sole-eligible-successor evidence and cover
  negative cases in review.
- **Manual planning approval could be mistaken for delivery authority** →
  preserve Proposed status, record the unresolved dependency and later
  activation condition, and require execution to qualify its own authority.
- **The same eligibility concept appears in two phase contracts** → keep the
  normative test concise in specs and make each skill describe only its own
  ordered action; do not add a third router or helper abstraction.

## Migration Plan

1. Update the two accepted behavioral contracts through delta specs.
2. Revise the two skills in place; no data or compatibility migration exists.
3. Validate the active change and distributed links.
4. Complete this change through the normal lifecycle to exercise the real
   successor transition.
5. If a post-archive roadmap mutation fails, preserve the partial state and use
   bounded recovery rather than rolling back synchronized specs or the archive.

## Open Questions

None. The roadmap decision and owner instruction resolve the outcome,
boundaries, and proof strategy.
