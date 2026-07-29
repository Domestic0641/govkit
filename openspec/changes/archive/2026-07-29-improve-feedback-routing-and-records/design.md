## Context

The current kit already distinguishes execution, independent review, planning
correction, remediation, and completion. It also preserves review findings and
evidence. The problem is at the point where an owner gives material feedback
after execution has completed:

- review currently chooses the smallest correction route automatically;
- the owner may instead want evidence-led discussion and recommendations
  before authorizing any change;
- `findings.md` is defined narrowly for actionable review findings but has
  historically also preserved owner feedback, execution discoveries,
  correction approvals, and resolution results;
- evidence and acceptance obligations use stable but coded labels such as
  `AE-1` and `HA-1`; and
- lifecycle checkpoint commits repeat the `change-` wrapper prefix even though
  their phase is already clear from `initiate`, `update`, `execute`, `review`,
  or `complete`; and
- durable documents frequently use Markdown tables for prose that is easier to
  read and revise as headings and lists.

This is a standalone change with no roadmap relationship. It is planned while
`add-documentation-management` awaits review, but it must not execute until
that change passes review, acceptance, completion, and archive. The two changes
overlap lifecycle skills, shared standards, templates, accepted
specifications, and evidence expectations.

## Goals / Non-Goals

**Goals:**

- Let the owner decide whether post-execution feedback is assessed first
  through `change-review` or implemented immediately.
- Preserve uninterrupted execution and avoid inventing partial review.
- Use one readable `findings.md` for material owner feedback and agent-produced
  findings while keeping tasks and evidence in their existing roles.
- Replace coded evidence, acceptance, feedback, and finding identifiers in
  current canonical guidance with full stable numbered labels.
- Use concise phase-based prefixes for new change-lifecycle checkpoint commits.
- Prefer headings and lists over Markdown tables except for concise
  comparisons that materially benefit from a grid.
- Preserve current scope, correction, review-independence, evidence,
  acceptance, checkpoint, and completion protections.

**Non-Goals:**

- No roadmap item or strategy change.
- No partial-execution review mode.
- No transcript archive, feedback database, controller, hidden state, or
  parallel task system.
- No automatic implementation of material feedback before the owner chooses
  assess-first or implement-now.
- No rewrite of archived changes, historical evidence labels, or the active
  `add-documentation-management` record.
- No rename of wrapper skills, commands, formal phases, or existing Git
  commits. `roadmap-develop` retains its `roadmap:` checkpoint convention.
- No repository-wide prose or table conversion unrelated to current canonical
  guidance and affected owner entry points.
- No change to upstream OpenSpec artifact mechanics, Apply, Verify,
  synchronization, or archive.

## Decisions

### The owner chooses assessment or implementation

When execution has completed and checkpointed one change, material owner
feedback triggers one concise question:

1. **Assess first with `change-review`:** independently test every feedback
   item against the approved plan, implementation, standards, tests, and
   evidence; discuss the assessment and recommend dispositions; do not edit
   planning or implementation.
2. **Implement now:** treat the feedback and this choice as correction
   authority; classify each item into direct remediation, embedded
   `change-update` plus remediation, a needed owner decision, roadmap work, or
   a separate change.

The choice is about whether to investigate before mutation. It does not ask
the owner to choose internal correction mechanics. Implement-now therefore
does not introduce a second workflow-choice prompt. A new material consequence
or unresolved intended result still requires an owner decision.

**Alternative considered:** Continue letting review choose the smallest route
automatically. Rejected because it decides investigation versus mutation for
the owner.

### Assess-first uses complete independent review

Assess-first invokes `change-review` after completed execution. The supplied
feedback becomes explicit review focus, but it does not narrow the mandatory
review baseline. Review records evidence and a disposition for every supplied
item, records any additional findings it discovers, and remains read-only.

Review stops with recommendations and one correction proposal when needed. It
does not transition into Update or remediation without a later implement-now
instruction or exact correction approval.

**Alternative considered:** Add a focused partial-review mode during
execution. Rejected because execution normally continues to completion unless
blocked, and incomplete work cannot receive an honest independent delivery
review.

### Remediation after a full review gets a focused re-check

When a completed full change review produces feedback and the owner authorizes
direct remediation, the correction invalidates only the review findings,
requirements, paths, and evidence it materially affects. A fresh independent
review checks those remediation items and any evidence made unreliable by the
correction. It records the completed full review as the baseline and preserves
its passing result for the unchanged change surface.

This focused re-check is not a partial review of unfinished execution. It
occurs only after a complete review has already assessed the full change and
direct remediation has changed a bounded part of that reviewed result. The
reviewer expands the re-check only when the remediation has a wider effect or
makes the earlier review evidence unreliable.

**Alternative considered:** Repeat the complete review baseline after every
direct correction. Rejected because it repeats evidence for unchanged
surfaces without improving confidence in the remediation.

### A blocker retains the execution phase

When execution is blocked, affected implementation remains unchanged until the
blocker is resolved. The resolution may use a named owner decision, embedded
`change-update`, access restoration, external-state change, or another
appropriate action. Execution then resumes and continues to its normal
checkpoint.

Feedback received during blocked execution may clarify or resolve the blocker.
It does not create a completed-execution feedback choice or start review.

### Findings records preserve both input and judgment

`findings.md` remains optional and proportionate. Create or continue it when
material owner feedback or an agent-produced finding needs a durable record.
Do not create it for ordinary questions, minor wording comments, or a passing
review with no material feedback or actionable finding.

Use readable sections, not a table. A material item records:

- its full stable numbered label;
- a concise title;
- source and checkpoint;
- the original feedback or finding, quoted briefly or faithfully paraphrased;
- evidence and assessment;
- disposition and correction route;
- status; and
- resolution evidence or remaining condition.

Use `Feedback Item 1`, `Feedback Item 2`, and so on for owner-supplied feedback
and other material feedback inputs. Use `Review Finding 1`, `Review Finding 2`,
and so on for additional defects independently produced by review. The source
field distinguishes owner, execution, review, or another accepted source.
Never renumber an existing label.

`findings.md` explains why work is or is not needed. `tasks.md` contains only
authorized delivery work. `evidence.md` records what was actually exercised,
observed, reviewed, and accepted. Later phases link these records instead of
copying them.

**Alternative considered:** Add `feedback.md`. Rejected because it would split
input and disposition from the findings and corrections they produce.

### Full stable labels replace codes

The full phrase and number are the stable label:

- `Automated Evidence 1`
- `Human Acceptance 1`
- `Feedback Item 1`
- `Review Finding 1`

Do not introduce shortened companions such as `AE-1`, `HA-1`, `FB1`, or `RF1`.
Use the full label in headings, tasks, evidence, findings, review,
acceptance, and completion.

Keep **Human Acceptance** rather than **Human Evidence** because the obligation
is an owner-visible observation or satisfaction decision after independent
review, not simply evidence produced by a person.

Do not rewrite archived changes or historical labels. Current canonical
templates, standards, specifications, skills, and active non-historical
guidance adopt the new labels. This change's own plan is the primary real-use
example.

### Headings and lists are the default documentation structure

Add this general rule to the documentation standard:

> Prefer headings and lists to Markdown tables. Use a table only when readers
> need to compare the same small set of short values across several items. Do
> not use tables for instructions, findings, evidence, decisions, long
> explanations, or content whose parts will be revised independently.

Implementation inspects current canonical kit documentation and affected
project entry points. It converts prose-heavy tables in the approved edit set
and records why any retained table materially improves comparison. It does not
rewrite archived records or start an unrelated repository-wide formatting
sweep.

### Lifecycle checkpoint commits use phase prefixes

The wrapper skill name remains the invocation surface, while its checkpoint
commit uses the shorter canonical phase prefix:

- `change-initiate` uses `initiate:`;
- `change-update` uses `update:`;
- `change-execute` uses `execute:`;
- `change-review` uses `review:`; and
- `change-complete` uses `complete:`.

Text after the prefix still names the target or result clearly. The shared
operations standard owns this mapping, and each lifecycle skill applies it at
its explicit-path checkpoint. `roadmap-develop` retains its established
`roadmap:` prefix. Existing commits remain immutable historical evidence; this
convention applies to new checkpoints only.

**Alternative considered:** Use the complete wrapper skill name as the commit
prefix. Rejected because `change-` adds repetition without making the
lifecycle action clearer.

### Shared rules retain one owner

- `GOVERNANCE.md` owns the universal owner-choice and approval boundary.
- `operations-and-handoffs.md` owns the `findings.md`, evidence, task, and
  checkpoint record relationship and the concise lifecycle checkpoint-prefix
  mapping.
- `documentation.md` owns list-first presentation.
- `testing-and-evidence.md` and the distributed proposal fragment own full
  evidence and acceptance labels.
- `change-review` owns assess-first inspection, feedback trace, findings, and
  the read-only stop, plus focused independent re-checks after direct
  remediation of a completed full review.
- `change-execute` owns implement-now remediation and blocked-execution
  continuation, including recording the completed review baseline and the
  surfaces invalidated by direct remediation.
- `change-update` owns required plan reconciliation.
- `change-complete` checks that full labels and findings reach honest terminal
  results.
- Accepted capability specifications define observable behavior without
  copying the complete operating procedure.

### Upstream OpenSpec remains unchanged

Upstream OpenSpec continues to own artifact discovery and instructions,
proposal/design/spec/task generation, Apply progress, Verify, validation,
specification synchronization, and archive. This change adds only the
governance-specific owner choice, durable record meanings, label convention,
and documentation presentation rule.

No upstream gap requires duplicated lifecycle machinery.

## Documentation Plan

### Feedback choice and lifecycle behavior

- **Audience and lasting need:** Owners need to know they choose investigation
  versus implementation; agents need the exact trigger and phase boundaries.
- **Document containing the complete explanation:** `.openspec-kit/GOVERNANCE.md`.
- **Action:** Update.
- **References to update:** Affected lifecycle skills and installed-kit
  orientation.
- **Proof:** Exercise assess-first, implement-now, blocked execution, and
  material-new-decision scenarios.

### Findings, tasks, and evidence relationship

- **Audience and lasting need:** Agents and maintainers need one durable,
  non-duplicative record model.
- **Document containing the complete explanation:**
  `.openspec-kit/standards/operations-and-handoffs.md`.
- **Action:** Update.
- **References to update:** Review, execution, Update, completion, accepted
  specifications, and any affected guide.
- **Proof:** Trace representative human and AI items through disposition,
  implementation, evidence, and fresh review.

### Readable evidence and acceptance labels

- **Audience and lasting need:** Owners and agents need labels that are clear
  without decoding abbreviations and stable across phases.
- **Document containing the complete explanation:**
  `.openspec-kit/standards/testing-and-evidence.md`.
- **Action:** Update.
- **References to update:** Distributed evidence-plan template, lifecycle
  skills, accepted specifications, and active non-historical guidance.
- **Proof:** Search current canonical surfaces for coded label conventions and
  verify full labels remain stable from proposal through completion.

### List-first documentation

- **Audience and lasting need:** All people and agents reading or maintaining
  project documentation.
- **Document containing the complete explanation:**
  `.openspec-kit/standards/documentation.md`.
- **Action:** Update.
- **References to update:** Default and local maps, source documentation index,
  and changed planning/evidence examples only where needed for consistency.
- **Proof:** Inspect changed documents and justify every retained table against
  the concise-comparison rule.

### Lifecycle checkpoint prefixes

- **Audience and lasting need:** Maintainers reading Git history need concise,
  recognizable lifecycle actions without redundant wrapper wording.
- **Document containing the complete explanation:**
  `.openspec-kit/standards/operations-and-handoffs.md`.
- **Action:** Update.
- **References to update:** Initiation, Update, execution, review, completion,
  and roadmap-development skills.
- **Proof:** Inspect new checkpoint messages for all five lifecycle phases and
  roadmap development; verify their summaries still identify the target or
  result.

### Historical records

- **Audience and lasting need:** Maintainers tracing prior decisions and
  evidence.
- **Document containing the complete explanation:** Existing archived change
  records.
- **Action:** None.
- **Reason:** Rewriting archived labels or tables would damage historical
  traceability without improving current behavior.

## Risks / Trade-offs

- **Risk: Owner feedback causes an extra question even when intent appears
  obvious.** The choice is limited to material feedback after completed
  execution and asks one consequential question only.
- **Risk: Implement-now is mistaken for unlimited correction authority.**
  Preserve existing change-boundary rules and require another decision for an
  unclear result or important new consequence.
- **Risk: `findings.md` becomes a transcript or parallel task ledger.** Keep it
  optional, material, disposition-focused, and linked to tasks and evidence
  rather than copying them.
- **Risk: Full labels become repetitive.** Prefer clarity over compact codes;
  headings and links make repetition easy to scan.
- **Risk: A short commit prefix loses the exact skill name.** Use the canonical
  phase term and require the remaining summary to identify the target or
  result; keep full skill names in commands and durable workflow records.
- **Risk: Table removal reduces useful comparison.** Retain tables only when
  short, repeated attributes genuinely benefit from a grid and record that
  judgment in evidence.
- **Risk: Concurrent documentation work invalidates the plan.** Sequence
  execution after `add-documentation-management` completes and re-read the
  accepted result before implementation.

## Migration Plan

1. Complete and archive `add-documentation-management`.
2. Re-read its accepted specifications, final skills, standards, findings, and
   evidence; update this plan only through `change-update` if the accepted
   baseline materially changes the required result.
3. Update accepted capability contracts and their canonical implementation
   owners in one execution, including the shared checkpoint-prefix mapping.
4. Apply `initiate:`, `update:`, `execute:`, `review:`, `complete:`, and the
   established `roadmap:` prefix to new checkpoints without rewriting existing
   commits.
5. Migrate current canonical and active non-historical labels to the full
   numbered form without touching archived changes.
6. Convert prose-heavy tables in the approved active edit set and justify any
   retained table.
7. Exercise the feedback-choice, record-trace, and checkpoint-prefix scenarios,
   validate OpenSpec
   and links, and checkpoint before independent review.

Rollback is ordinary Git reversion of the exact execution checkpoint. No data,
external system, published API, or irreversible migration is involved.

## Open Questions

None. The owner has resolved the material choices: assess-first explicitly
uses `change-review`, partial review is not a normal route, `findings.md` owns
human and AI feedback, Markdown tables should be avoided where possible, and
full terms are clearer than coded labels. New change-lifecycle commits use
canonical phase prefixes without `change-`; skill names and existing commits
remain unchanged.
