## Context

The repository's planning actions can qualify a roadmap-linked target, create
an apply-ready plan, reconcile an owner-approved correction, and preserve
shared authority, documentation, evidence, checkpoint, and handoff contracts.
The lifecycle still stops before implementation because no distributable
workflow owns execution, independent review, human acceptance, specification
synchronization, archive, or roadmap completion.

This change must add those delivery actions without turning the kit into a
controller. The roadmap requires the actions to prove themselves on this same
real change. Planning therefore has to support a deliberate bootstrap:
implementation first creates the skills, execution then uses the new execution
contract for the remaining evidence, review runs in a fresh context, human
acceptance first demonstrates a genuine block and later a pass, and completion
archives this change without initiating documentation management.

The owner approved a narrow sequencing exception that permits this successor
plan to be created before `add-change-planning-actions` archives. The exception
does not authorize delivery implementation. Apply must begin from accepted,
archived planning-action contracts. Detailed qualification evidence and
constraints are in [research.md](research.md).

Stakeholders are the project owner, coding agents using the installed kit, and
future consumer projects that need visible authority and recoverable local
delivery rather than a hidden lifecycle engine.

## Goals / Non-Goals

**Goals:**

- Provide discoverable `change-execute`, `change-review`, and
  `change-complete` skills with one narrow authority boundary each.
- Reconstruct every action from durable repository artifacts and the current
  owner instruction rather than chat history or repository-state inference.
- Let execution finish the approved implementation, documentation, validation,
  and evidence without arbitrary pauses.
- Keep review independent and non-mutating while producing durable,
  severity-aware findings and an exact remediation route.
- Make explicit owner acceptance a hard completion prerequisite for
  user-facing and workflow claims.
- Synchronize accepted specifications, archive the change, and perform the
  authorized mechanical roadmap transition in a guarded, observable order.
- Prove the workflow through this actual roadmap change and preserve honest
  limitations.
- Reuse canonical governance and operational contracts instead of duplicating
  them in every skill.

**Non-Goals:**

- Implement `manage-documentation`, installation, upgrade, improvement
  capture, release automation, or external publication.
- Add a lifecycle controller, database, mutex, lock, session file, generated
  inventory, ownership registry, managed worktree, or automatic phase
  transition.
- Combine independent review with implementation or let completion silently
  remediate defects.
- Treat tests, fixtures, generated prose checks, or repository status as
  substitutes for owner authority or human acceptance.
- Create a synthetic repository as primary acceptance evidence.
- Change OpenSpec schemas, fork OpenSpec archive behavior, or add an
  application dependency.

## Decisions

### 1. Use three primary skills with mutually exclusive mutation authority

`change-execute`, `change-review`, and `change-complete` are separate
repository-scoped skills:

| Action | May change implementation? | May change plan? | May archive or update roadmap? |
| --- | --- | --- | --- |
| Execute | Yes, within the approved Apply scope | Only through an exact approved embedded `change-update` | No |
| Review | No | May propose one exact correction set; reconciliation/remediation needs owner approval | No |
| Complete | No | No | Yes, only after all guards pass |

Each wrapper first qualifies the exact target, durable approval, roadmap
relationship, current artifacts, Git state, and allowed paths. It emits the
canonical state block before writes and ends at its own boundary.

Alternatives rejected:

- one `change-deliver` router would make independent review and completion
  authority harder to see and would encourage automatic transitions;
- adding procedures directly to governance would mix shared authority with
  phase-specific workflow; and
- relying only on generic upstream Apply and Archive would omit owner-control,
  evidence, review, acceptance, and roadmap contracts.

### 2. Durable visible artifacts are the lifecycle record

Actions reconstruct state from the roadmap trace, proposal, design, delta
specs, tasks, linked research/findings/evidence, accepted specs, implementation
diff, Git history, and explicit owner approvals. `tasks.md` remains the
executable ledger. Substantial review findings use `findings.md`; delivery
proof uses `evidence.md`; both are linked from authoritative artifacts or
handoffs.

No hidden marker decides which phase is active. Repository artifacts are
evidence; the current request still supplies entry authority under governance.

Alternatives rejected:

- a phase-state file or lifecycle database duplicates OpenSpec and creates
  unsafe stale-state recovery;
- transcript storage is not durable project knowledge; and
- encoding all findings in task prose would make the executable ledger
  unreadable.

### 3. Execution owns complete Apply delivery

`change-execute` accepts a complete, unchanged, checkpointed pending plan whose
planning artifacts validate and whose dependencies are closed. Its explicit
invocation supplies plan-and-execute approval. Execution identifies the exact
plan, records that decision durably, performs the authorized mechanical
planning and roadmap transition, creates the planning checkpoint, and then
follows the installed OpenSpec apply instructions. It reads every applicable
artifact and support record, resolves the exact
implementation/documentation/evidence write set, and completes all tasks that
belong to the approved outcome without another routine approval.

Execution runs the narrowest useful validation first, broadens only for shared
or integrated risk, records observable results and limitations, performs the
automatic explicit-path checkpoint, and stops before independent review. It
does not pause merely because a task group completed. The terminal handoff
commits only reviewed action-owned paths and never implies push authority.

If implementation learning materially invalidates the plan, execution records
the finding and exact correction set. It either:

- stops for plan-only or plan-and-execute approval; or
- when the exact combined authority already exists, invokes the subordinate
  `change-update`, validates planning, resumes only the approved Apply scope,
  and requires new authority for any newly material consequence.

Alternatives rejected:

- silently stretching tasks would bypass owner approval; and
- returning after every task would violate uninterrupted delivery and create
  ceremonial approvals.

### 4. Review is fresh, independent, severity-aware, and non-mutating

`change-review` must not inherit a current execution phase merely because the
repository contains completed tasks. A fresh invocation qualifies the target
and reconstructs the review from durable records.

Review assesses:

- roadmap and proposal outcome fidelity;
- every requirement and scenario;
- implementation correctness and failure behavior;
- architecture simplicity and unnecessary complexity;
- documentation accuracy and ownership;
- validation strength, real-use evidence, and limitations;
- unresolved findings and Git scope; and
- readiness for explicit human acceptance and completion.

Findings record severity, affected requirement or path, evidence, consequence,
and exact disposition. Blocking findings prevent a passing review. Review never
edits implementation. A safe review handoff automatically commits only the
review-owned findings, evidence, and status paths; implementation remains
unchanged and push remains unauthorized.

For a coherent correctable set, review may offer one exact
plan-and-remediate-and-re-review disposition. Owner approval can authorize
planning reconciliation, bounded remediation, and validation without a
redundant intermediate stop, but the result must return for a fresh independent
re-review. The remediating context is not its own review evidence.

Alternatives rejected:

- letting the implementer self-certify would weaken independence;
- making review edit small defects would blur authority and evidence; and
- reopening review automatically after remediation would infer a later phase.

### 5. Human acceptance is explicit evidence, not a checkbox inferred by tools

The proposal and tasks identify one primary real-use scenario and one to three
facts the owner must personally confirm. `change-review` assesses whether the
facts are observable and records readiness, but only the owner can approve
human acceptance.

For this change, evidence must include:

1. execution continuing through its authorized work and stopping before
   review;
2. fresh independent review and any real correction loop;
3. completion refusing to proceed while acceptance is absent, followed by an
   explicit owner acceptance decision; and
4. completion synchronizing, archiving, updating roadmap status, and stopping
   without initiating the next item.

Automation may validate structure and commands but cannot infer discoverability,
communication quality, authority clarity, usability, or human confidence.

### 6. Completion uses guarded ordered mutations and stops on partial failure

`change-complete` qualifies an active change and requires:

- every planned implementation task complete;
- strict OpenSpec validation;
- a fresh passing review with all blocking findings resolved;
- explicit recorded human acceptance;
- closed dependencies and a safe final Git checkpoint; and
- exact owner authority for specification synchronization, archive, and any
  linked roadmap transition.

Completion then:

1. rechecks the target and allowed paths;
2. inspects the installed OpenSpec archive instructions and dry-run or
   validation surface available at execution time;
3. synchronizes delta specifications and archives through upstream OpenSpec;
4. verifies accepted specs and archived artifacts;
5. mechanically marks the selected roadmap item Done and only the declared
   dependency-ready next item Ready, unless the approved roadmap says
   otherwise;
6. updates linked completion evidence when an ordinary durable record is still
   required and writable;
7. runs focused validation and the automatic explicit-path checkpoint,
   committing only completion-owned paths at the safe terminal handoff; and
8. stops without invoking the next action.

If a guard fails, completion makes no lifecycle mutation. If a later ordered
step fails after a prior mutation, it stops, reports the exact partial state,
preserves recoverable artifacts, and requires owner-approved remediation. It
does not fake rollback with destructive Git operations or manually recreate
OpenSpec state.

Alternatives rejected:

- roadmap updates before archive could claim completion prematurely;
- automatic initiation of the next item would exceed authority; and
- destructive rollback would risk accepted specs and history.

### 7. Shared contracts stay at their canonical owners

Governance continues to own state, authority, continuation, canonical stops,
plan-and-execute composition, bounded review remediation, safety, and footer
semantics. The operations standard continues to own support records,
checkpoints, and detailed handoffs. Testing and evidence owns proof selection;
documentation and its map own durable knowledge placement; change boundaries
own plan coherence; architecture and coding standards constrain implementation
and review.

The new skills contain only qualification, ordered phase procedure, and their
phase-specific stop. The managed `AGENTS.md` block and governance entrypoint
list gain concise discovery links. Installed human guidance explains the flow
without duplicating the contracts.

### 8. Distribution remains a two-root include-only boundary

The three new skill directories live under `.agents/skills/`, which is already
one of the two human-written distribution entries. The distribution file
should remain unchanged unless implementation finds stale wording. The
distribution specification changes only to enumerate the six delivered custom
skills and continue excluding placeholders.

### 9. Bootstrap sequencing exception does not weaken Apply readiness

This planning action may complete before the planning-actions change archives
because the owner explicitly approved that narrow exception as the deferred
real-use evidence. The resulting plan records the exception and remains
unimplemented.

Before `change-execute` may enter Apply for this change, qualification must
confirm that `add-change-planning-actions` has been reviewed as required,
accepted specifications have been synchronized, its archive exists, and its
roadmap completion evidence is coherent. Any correction needed to make the
exception durable belongs to the predecessor's governing workflow, not hidden
inside delivery Apply.

## Risks / Trade-offs

- **The three skills repeat some qualification structure** → Keep shared
  semantics linked to governance and standards, but retain phase-specific
  qualification where visible authority is worth modest prose repetition.
- **Review independence can be weakened by same-context continuation** →
  Require a fresh invocation and reconstruct evidence from durable artifacts;
  remediation must return for another independent review.
- **Human acceptance can become ceremonial** → Name concrete observable facts,
  demonstrate a real blocked completion before approval, and record the
  owner's actual decision.
- **Archive plus roadmap mutation is not transactionally atomic** → Guard
  before mutation, use ordered upstream operations, verify every step, preserve
  partial state, and stop for remediation rather than hiding failure.
- **Active predecessor work overlaps future delivery write paths** → Permit
  planning only under the exception; require predecessor archive before Apply.
- **Skills or governance can grow beyond cohesive instruction ownership** →
  keep shared contracts canonical, use focused installed guidance, and run
  consumer/stale-reference sweeps.
- **Structural validation may be mistaken for usability proof** → Record the
  claim and limitation of every check and require the actual self-hosted
  scenario plus owner confirmation.

## Migration Plan

1. Confirm `add-change-planning-actions` is completed, reviewed as required,
   synchronized, and archived before delivery Apply begins.
2. Implement the three skill directories and only the shared governance,
   standard, routing, orientation, and specification consumers required by the
   approved tasks.
3. Validate discovery, canonical ownership, managed-block identity, local
   links, distribution contents, and strict OpenSpec conformance.
4. Use `change-execute` on this change for the remaining implementation,
   documentation, validation, and evidence.
5. Invoke `change-review` in a fresh session, resolve any approved coherent
   finding set through the declared correction route, and repeat independent
   review.
6. Invoke `change-complete` before human acceptance to prove the guard, record
   explicit owner acceptance later, then invoke completion again to
   synchronize, archive, and mechanically transition the roadmap.
7. Stop with documentation management still uninitiated.

Rollback is ordinary Git/file recovery before archive. After any partial
completion mutation, preserve the state and use a separately approved,
evidence-backed correction; do not use destructive reset or ad hoc spec
reconstruction.

## Open Questions

No architecture question blocks Apply. At implementation time, inspect the
installed OpenSpec archive command and primary instructions again; adapt only
version-sensitive mechanics without changing the approved authority,
acceptance, or stop contracts.
