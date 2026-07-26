## Context

The governance kit currently has strong default protections, but several are
expressed as unconditional phase guards. In the transition-recovery change,
those guards turned a small behavioral correction into repeated plan,
remediation, review, acceptance, and completion decisions. The final
completion workflow also refused an explicit owner direction to skip review
and complete because it had no truthful waiver state: its contract understood
only a passing review or failure.

The problem is shared rather than phase-local. Authority is defined in
governance, overlap and checkpoints in the operations standard, material
correction in the change-boundary standard, proof and acceptance in the
testing/evidence standard, and phase procedure in five lifecycle skills.
Fixing only `change-complete` would leave contradictory consumers.

The active `add-documentation-management` plan also changes all five lifecycle
skills and their accepted capabilities. Its execution has not begun. This
change can be planned independently, but execution must reconcile that plan's
documentation duties and must not overwrite them.

## Goals / Non-Goals

**Goals:**

- Make the repository owner's explicit authority globally effective across
  repository-governance barriers.
- Preserve truthful state by distinguishing a passed protection from a waived,
  delegated, or inapplicable one.
- Let one exact approval cover all outcome-preserving corrections within the
  approved boundary.
- Keep implementation progress separate from lifecycle progress.
- Detect overlap that invalidates proof even when two actions do not write the
  same file.
- Scale acceptance effort to the claims and risks that actually need human
  judgment.
- Keep default independent review and normal lifecycle protections intact when
  the owner has not explicitly overridden them.

**Non-Goals:**

- Override platform, system, sandbox, safety, truthfulness, or external-system
  authority.
- Treat silence, impatience, a broad implementation request, or repository
  status as an override.
- Record waived evidence as passing evidence.
- Remove exact target, scope, effect, or checkpoint reporting.
- Implement `change-fast`, a policy engine, hidden state, or a lifecycle
  controller.

## Decisions

### 1. Give exact owner overrides global repository precedence

`.openspec-kit/GOVERNANCE.md` will own one global rule. An override is valid
when the owner identifies:

- the exact target;
- the requested lifecycle or repository effect; and
- either the named protection to waive or an explicit instruction to waive all
  remaining repository-governance protections for that target and effect.

For example, “complete `x` now and waive any remaining repository-governance
barriers” is sufficient. The agent must inspect and report which protections
were bypassed, but must not demand another confirmation after the exact
instruction.

The override may change repository-governance disposition, sequencing, or
evidence requirements. It cannot make a false fact true, authorize an external
party, bypass platform or system controls, or turn a failed filesystem or
OpenSpec operation into success. A missing review therefore becomes
`review: waived`, not `review: passed`.

Alternatives rejected:

- A completion-only escape hatch would leave the same problem in planning,
  execution, review, and roadmap gates.
- Requiring the owner to enumerate every guard would preserve the ceremony
  that the override is intended to remove.
- Treating “finish this” as a blanket override would make ordinary requests
  unexpectedly unsafe.

### 2. Define approval by outcome and boundary, not by every correction step

An approved action records:

- the exact outcome;
- the declared implementation and documentation surfaces;
- mechanically necessary consumers of those surfaces;
- expected proof and owner-visible consequences; and
- material stop conditions.

That authority includes all corrections necessary to achieve the same outcome
within those surfaces, including coherence fixes exposed by Apply or review.
No new approval is required merely because the correction touches a planned
consumer, reconciles wording, fixes an implementation defect, or repairs
evidence invalidated by that correction.

A new decision is required only when the correction introduces a new outcome,
expands beyond the declared or mechanically necessary surface, changes
architecture or public behavior materially, adds destructive or external
effects, changes permissions, or creates materially different risk.

`change-update` remains the mechanism for a material plan revision, but an
embedded Update does not manufacture another owner gate when the original
outcome-scoped authority already covers the correction.

### 3. Separate implementation tasks from lifecycle state

`tasks.md` will contain only executable delivery work:

- implementation and configuration;
- required documentation and cleanup;
- validation and evidence collection; and
- concise links or status needed to prove those tasks.

Independent review, findings disposition, owner acceptance, completion,
archive, and roadmap successor effects are not implementation tasks. Their
owning phase and proportionate support records track them. Apply readiness and
execution completion therefore use delivery tasks only; a fully implemented
change cannot appear incomplete because archive has not run.

The operations standard remains the canonical owner of support-record
placement. Skills retain only their phase-local consequence.

### 4. Model overlap as write set plus proof-dependency set

Every governed action resolves two sets:

- **Write set:** paths or state the action may change.
- **Proof-dependency set:** paths or state that must remain sufficiently stable
  for the action's validation, review, acceptance, or completion claims to stay
  true.

Two actions materially overlap when either action changes the other's write
set or proof-dependency set. The check occurs before planning generation,
before Apply, before independent review, and before completion/archive.

Overlap is not automatically blocking. If the changed dependency has no effect
on the claim, the action records that fact and continues. If it invalidates
evidence, the action re-runs only the affected proof. If it makes ownership or
truth ambiguous, the action sequences the work or returns for a decision.

This replaces file-write equality as the implicit test without creating a
global lock or inventory.

### 5. Use proportional acceptance with explicit terminal dispositions

The testing/evidence standard will own acceptance sizing. The minimum human
work is selected from the owner-visible claims and risks that automation or
independent review cannot establish:

- internal or documentation changes may need only an evidence summary and one
  satisfaction decision;
- user-interface, installation, workflow, or integration changes require the
  smallest observable real-use actions that cover distinct claims and risks;
  and
- no universal task count is imposed.

Each obligation ends with one truthful disposition:

- `passed` — the named evidence or observation succeeded;
- `delegated` — the owner named an alternate decision-maker or accepted source
  and its result is recorded;
- `not applicable` — the claim does not require that obligation, with reason;
  or
- `waived` — the owner explicitly accepted proceeding without it.

After passing review, the owner receives one consolidated satisfaction and
completion question covering the remaining proportionate observations. Review
does not force a separate confirmation for every lifecycle boundary.

### 6. Keep one canonical rule and thin phase consumers

Responsibility remains:

| Concern | Canonical owner | Consumers |
| --- | --- | --- |
| Owner override and outcome-scoped authority | `.openspec-kit/GOVERNANCE.md` | All governed skills and managed root trigger |
| Write/proof overlap and checkpoint reporting | Operations standard | Initiation, execution, review, completion |
| Material correction boundary | Change-boundary standard | Execution, Update, review |
| Acceptance sizing and dispositions | Testing/evidence standard | Initiation, review, completion |
| Task/support-record separation | Operations standard | Propose planning, Apply execution, review records |
| Observable behavior | Accepted OpenSpec specifications | Phase skills |

Skills will link to these owners and state only when to apply them. The change
will remove or revise contradictory unconditional prose rather than copy a new
global contract into every wrapper.

### 7. Reconcile active documentation work before implementation

Execution will inspect `add-documentation-management` at its current approved
checkpoint. Where both plans affect one requirement or lifecycle paragraph,
the implementation will combine the documentation duty with the new shared
control semantics. If the documentation plan changes first, this change
requalifies against that committed result. If this change executes first, the
documentation change must later compose with it.

No task in this change implements the documentation-management outcome.

## Risks / Trade-offs

- **A blanket override could be inferred too casually** → require an exact
  target and effect plus explicit waiver wording; never infer it from “finish.”
- **Agents could hide defects behind `waived`** → record the known missing or
  failed protection and its consequence before applying the authorized effect.
- **Outcome-scoped authority could expand silently** → resolve declared and
  mechanically necessary surfaces up front and retain material stop tests.
- **Proof dependencies could become an exhaustive inventory** → include only
  state whose change could invalidate a named claim.
- **Removing lifecycle checkboxes could lose status** → preserve lifecycle
  status in phase-owned records and handoffs, not a second task system.
- **Proportional acceptance could under-test user experience** → anchor it in
  distinct owner-visible claims and risks, not a fixed maximum.
- **Concurrent documentation work could be overwritten** → requalify at
  execution and compose committed behavior in shared paths.

## Migration Plan

1. Requalify the active documentation plan and current lifecycle baseline.
2. Update accepted-behavior deltas and shared canonical standards first.
3. Update lifecycle skills as thin consumers and remove contradictory
   unconditional guards.
4. Update concise orientation and managed triggers only where necessary.
5. Exercise focused matrices for exact override, vague instruction,
   outcome-preserving correction, material expansion, proof overlap, task
   separation, and all four obligation dispositions.
6. Run strict OpenSpec, link, distribution, stale-rule, and Git validation.

No data migration or destructive rollback is required. On failure, retain the
last coherent checkpoint and revert only through a separately authorized
ordinary Git correction.

## Open Questions

None. The owner explicitly selected global repository-governance precedence,
the prior repair history supplies the failure case, and the accepted framework
already supplies the canonical owners needed for a bounded change.
