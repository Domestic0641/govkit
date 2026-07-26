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
publication is authorized during initiation.

The normal next action remains
`change-execute add-change-delivery-actions`, whose invocation approves the
complete unchanged checkpointed plan and begins Apply.
