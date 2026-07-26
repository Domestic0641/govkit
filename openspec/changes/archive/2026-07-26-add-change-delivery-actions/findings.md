# Delivery-plan findings

## 2026-07-26 — owner review and capability ownership

### Trigger

The owner reviewed the pending delivery plan and approved one consolidated
planning correction covering resumable execution, acceptance timing,
standards-aligned review, seamless correction routing, roadmap archive
ownership, stop terminology, documentation consumers, and focused capability
specifications.

After the predecessor archived, the owner confirmed that its accepted planning
specification still combines `change-initiate` and `change-update` and asked
that the structural repair be included in this change.

### Findings

- Upstream Apply resumes from its task ledger but does not independently verify
  earlier checked work. Delivery should reconcile only enough durable evidence
  to establish a trustworthy resume point and use Verify when uncertainty
  warrants it.
- Upstream Verify identifies and prioritizes issues with recommendations but
  does not update planning or remediate implementation.
- Review and execution should automatically obtain a read-only
  `change-update` correction proposal when a finding requires planning
  changes. The owner should receive one consolidated approval request rather
  than manually invoking Update or approving each internal step.
- Human acceptance should occur after passing independent review and
  remediation. Earlier observations remain reusable unless later changes
  invalidate them.
- Target qualification has three owners: governance owns the abstract entry
  rule, capability specifications own observable eligibility, and skills own
  the concrete checklist.
- Independently invoked planning and delivery actions warrant independently
  owned capability specifications. Change-specific self-hosted proof belongs
  in tasks and evidence, not the enduring specs.
- Objective realization and objective abandonment are different roadmap
  archive triggers and require different authority owners.
- The general anti-redundancy principle must cover behavior as well as
  instruction prose. Every wrapper should map and delegate upstream OpenSpec
  responsibilities during planning, implementation, and review. Custom
  duplication requires an evidenced gap and one approved bounded exception.

### Approved planning disposition

The owner's “agree with everything” and request to add the accepted planning
specification repair to `add-change-delivery-actions` authorize reconciliation
of this pending plan only. The approved paths are this change's proposal,
design, delta specifications, tasks, research, and findings. No implementation,
accepted-spec edit, review, completion, archive, roadmap edit, push, or
publication is authorized during planning.

The normal next action remains
`change-execute add-change-delivery-actions`, whose invocation approves the
complete unchanged checkpointed plan and begins Apply.

## 2026-07-26 — execution terminology and owner-guided acceptance

### Trigger

During partial execution, the owner found the governed phase name `apply`
confusing, questioned whether execution “findings” were an output of upstream
Apply, asked that execution continue until a genuine stopping condition, and
asked for more practical help obtaining human-acceptance evidence. The owner
then approved the exact plan-and-execute correction and clarified that phase
names omit `change-`: `initiation`, `update`, `execution`, `review`, and
`completion`. When Update runs inside another wrapper, the parent wrapper
remains the actual phase.

### Findings

- `Apply` is the upstream OpenSpec implementation mechanism composed by
  `change-execute`; using it as a governed phase or scope name obscures the
  wrapper boundary.
- Upstream Apply does not emit a governed finding set. Ordinary progress,
  observations, and proof belong in execution evidence. Correction routing is
  needed only for exceptional discoveries such as a defect, false assumption,
  unforeseen barrier, new consequence, or genuine blocker.
- The existing continuation rule was directionally correct but should state
  that execution goes as far as safely possible, exhausts other safe in-scope
  work, and does not stop at task groups, routine checkpoints, or uncertainty
  resolvable by inspection.
- Asking for acceptance without procedural guidance can leave the owner to
  invent the real-world test. Review should guide each remaining task one at a
  time with the claim, exact action, expected result, evidence to return,
  agent-verifiable portion, and safe alternative.

### Approved correction disposition

The owner approved a plan-and-execute correction limited to this change's
planning and support records, the five lifecycle wrapper skills, shared
governance, installed orientation, validation, evidence, and checkpoint.
Embedded `change-update` remains subordinate to the governing `execution`
phase. No review, acceptance decision, completion, archive, roadmap mutation,
push, publication, or unrelated work is authorized by this correction.

## 2026-07-26 — planning phase label

The owner subsequently preferred `planning` as the phase name instead of
`initiation`. This exact outcome-preserving correction is approved for the
canonical phase list, `change-initiate` state declaration, installed
orientation, validation evidence, and checkpoint. It does not rename the
`change-initiate` wrapper or `change-initiation` capability. Embedded Update
remains subordinate to the governing `execution` phase.

## 2026-07-26 — independent delivery review

Fresh review at execution checkpoint
`0a1ebd1fbc45e287ce6e4034b43a093e1ffebd29` found no actionable
implementation, planning, roadmap, or separate-change finding.

Upstream Verify's checkbox heuristic reports 52/62 tasks complete. The ten
unchecked tasks are not missing execution work: tasks 10.1–10.5 own this
review, correction, and acceptance exercise, while tasks 11.1–11.5 are
completion-owned. All execution prerequisites in sections 1–9 were complete
at review entry.

No blocking finding exists, so review passes without correction. The
conditional implementation-only, plan-only, plan-and-remediate, and fresh
post-remediation review routes were not exercised; manufacturing a defect
would contradict the approved plan. Human acceptance and completion remain
deliberately outstanding.

### Post-review finding F-REV-1 — footer separation

- **Severity:** Warning; acceptance-affecting and required before completion.
- **Affected requirement and standard:** `change-review` — Post-review human
  acceptance and completion invitation; `governed-work` — Governed actions run
  to a canonical stop; governance clear-communication and footer contracts.
- **Evidence:** While explicitly accepting observation 2, the owner reported
  that the review-and-route observation blended visually into the canonical
  governance footer and suggested a divider between the action content and
  footer.
- **Consequence:** The footer remains structurally complete, but its boundary
  from the requested owner action is not visually clear. That weakens the
  intended progressive disclosure and can make the action request harder to
  distinguish from governance metadata.
- **Classification:** Material planning and implementation correction. The
  existing plan specifies the footer fields and order but not their visual
  separation, so silently changing shared governance would stretch review
  authority.
- **Disposition:** Plan and remediate.

#### Exact correction proposal

The owner approved this exact plan-and-remediate disposition. Embedded
`change-update` remained subordinate to the `review` phase and revised only:

- `proposal.md`;
- `design.md`;
- `specs/governed-work/spec.md`;
- `tasks.md`;
- `findings.md`; and
- `evidence.md`.

The correction will require one Markdown thematic break (`---`) immediately
before the canonical state block in every final response. It will keep the
state fields and control-return line unchanged.

Execution remediation edited only `.openspec-kit/GOVERNANCE.md`, the canonical
footer owner. Skills, installed orientation, the managed root block, its
template, accepted specifications, roadmap artifacts, and unrelated paths
remain unchanged because they already reference the canonical footer and do
not own its formatting.

Validation will run strict change and all-target OpenSpec checks, footer-owner
and consumer searches, managed-block identity, repository-local link checks,
`git diff --check`, and a fresh independent review of the exact correction.
Acceptance observations 1 and the core review behavior in observation 2 remain
valid; the changed owner-visible footer boundary requires one focused
post-remediation confirmation before observation 2 is fully reusable for
completion.

The correction now requires fresh independent review. F-REV-1 remains open
until that review verifies the implementation and the owner confirms the
changed footer boundary.

#### Fresh review disposition

Fresh independent review at remediation checkpoint
`a3b052ae6c543a4299f5094ad01105567e1c332d` verified the exact seven-path
correction. The governance rule, reconciled plan, and `governed-work` scenario
agree; the state fields and control-return semantics are unchanged; skills and
orientation continue to reference the canonical owner without copying its
formatting; and every excluded accepted-spec, roadmap, managed-block, template,
and unrelated surface remained unchanged.

F-REV-1 is resolved with no new actionable finding. The correction flow used
one consolidated approval and no redundant intermediate approval. The
owner-visible footer boundary still requires the focused post-remediation
confirmation recorded in the acceptance evidence.
