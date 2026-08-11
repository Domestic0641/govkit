# Planning research

## Scope and sources

This record preserves decision-relevant context for
`add-change-delivery-actions`. It is linked from the proposal and is not a
parallel task ledger.

Repository evidence inspected on 2026-07-26:

- the canonical
  [roadmap](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-roadmap.md) and
  [support brief](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-brief.md);
- the archived `add-change-planning-actions` proposal, design, specifications,
  tasks, findings, research, review, acceptance, and completion evidence;
- accepted `change-planning-actions`, `governed-work`,
  `distribution-boundary`, and `roadmap-development` specifications;
- current governance, standards, installed-kit orientation, planning skills,
  distribution boundary, root instructions, and Git history;
- installed OpenSpec 1.6.0 Apply, Verify, Sync, and Archive skills and current
  CLI-generated Apply and specification instructions; and
- later roadmap items and the future `manage-documentation` consumer set.

Current official OpenSpec documentation was checked where upstream workflow
scope could have changed. Implementation must re-check version-sensitive
mechanics at Apply and completion time.

## Established upstream boundaries

- Upstream Apply reads every schema-reported context artifact, treats task
  checkboxes as its progress ledger, and resumes pending tasks. It does not
  independently prove that earlier checked work matches implementation, Git,
  or evidence.
- Upstream Verify assesses completeness, correctness, and coherence; reports
  prioritized issues and actionable recommendations; and does not edit
  planning, remediate implementation, record owner approval, or perform
  archive.
- Upstream Sync applies ADDED, MODIFIED, REMOVED, and RENAMED requirement
  deltas to accepted capabilities. The planning-capability migration therefore
  needs explicit removals from `change-planning-actions`, complete additions
  to `change-initiation` and `change-update`, and deletion of the empty
  superseded capability only after migration verification.
- A wrapper should not repeat upstream Apply or Verify. Execution adds only
  durable approval, resume qualification, standards, evidence, correction,
  checkpoint, and stop behavior. Review uses Verify as its implementation
  assessment baseline and adds independence, applicable standards, durable
  findings, acceptance readiness, correction routing, and owner handoff.
- This distinction generalizes across the toolkit: current upstream
  responsibilities are mapped during planning, delegated during
  implementation, and checked again during review. Custom behavior is limited
  to the governance delta or an explicitly approved, evidence-backed upstream
  gap with a maintenance-risk and reconsideration record.

## Archived predecessor learning

The predecessor is now synchronized and archived, and delivery is Active. Its
feedback established these reusable principles:

1. each shared instruction has one canonical owner and every consumer is
   enumerated when that interface changes;
2. governance owns universal authority and stops, standards own reusable
   quality rules, skills own procedure, specifications own normative behavior,
   and READMEs orient without copying;
3. target qualification is shared only at the abstract level—governance
   permits read-only qualification, the capability specifies observable
   eligibility, and the skill owns the exact checklist;
4. combined planning and execution approval removes routine intermediate
   stops, but exact consequences and newly material risks still require owner
   authority; and
5. real workflow proof belongs in change tasks and evidence rather than an
   enduring capability requirement.

The accepted predecessor specification nevertheless groups initiation and
Update. Because these actions are independently invoked, have different
eligibility and authority, and are direct dependencies of delivery, migrating
them now closes the lifecycle's canonical ownership boundary without changing
the roadmap objective or planning behavior.

## Agreed delivery decisions

1. **Resume without duplication.** `change-execute` uses Apply's progress and
   performs a lightweight evidence reconciliation on fresh continuation. It
   invokes focused Verify only when claimed progress and durable evidence
   conflict, are materially ambiguous, or create a risk that warrants it.
2. **Acceptance follows review.** Evidence and observations may be collected
   during execution, but the owner makes the formal acceptance decision only
   after independent review and remediation. Unaffected earlier observations
   may be reused.
3. **Correction proposal is seamless.** Execution or review classifies
   findings. Implementation-only defects receive one bounded remediation
   proposal. Findings that require planning changes are automatically passed
   through `change-update` qualification to produce one consolidated exact
   revision proposal. No planning or implementation changes occur before the
   resulting approval.
4. **Update remains the single planning-correction owner.** Its read-only
   proposal generation may be invoked internally without a separate user
   command. Its state-changing reconciliation remains owner-approved.
5. **Review applies all relevant standards.** It uses the shared architecture,
   coding, testing/evidence, documentation, and communication standards plus
   applicable project-owned rules. Optional preference alone is not blocking.
6. **Acceptance is proportionate.** Planning chooses the minimum set of
   real-world tasks needed to cover distinct user-visible claims and material
   risks. One primary scenario is an anchor, not a maximum.
7. **Roadmap archive has two owners.** `change-complete` may mechanically
   archive a roadmap and its support records when the final accepted change
   realizes the objective. `roadmap-develop` owns abandonment or supersession
   decisions and the resulting archive.
8. **Stops use plain categories.** Missing owner authority or a decision is
   `Approval required`. A concrete condition that cannot be overcome within
   current safe authority is `Blocked`.
9. **Non-duplication is behavioral as well as documentary.** The predecessor's
   canonical-owner rule prevents repeated instruction contracts. A parallel
   upstream-composition rule must prevent wrappers from copying OpenSpec task
   loops, artifact generation, verification, synchronization, or archive
   mechanics already supplied by upstream.

## Evidence limits and future boundary

- This change can exercise initial and resumed execution, independent review,
  correction routing, acceptance, change archive, and an ordinary roadmap item
  transition on the actual repository.
- It cannot honestly exercise final-objective roadmap archive unless this is
  the final change or the owner genuinely supersedes an objective. Focused
  structural or representative checks may support the contract, but evidence
  must record that real-use limitation for later completion.
- The future `manage-documentation` change must update all six governed
  roadmap/change skills. Recording this consumer set does not authorize a
  placeholder skill, documentation-tree consolidation, or documentation
  automation now.
- Installation, upgrade, and improvement capture remain later independent
  outcomes.

## Current starting state

- `add-change-planning-actions` is archived at
  `openspec/changes/archive/2026-07-26-add-change-planning-actions/`.
- Its accepted requirements exist under
  `openspec/specs/change-planning-actions/spec.md`.
- The delivery roadmap item is Active and this change remains a complete,
  pending, unimplemented plan.
- Planning reconciliation began from `main` at
  `4aacb8118d22459ee28fea42ac9952b3e160aee8` with an empty index and clean
  worktree.
