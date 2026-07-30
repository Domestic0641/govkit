## Context

The delivered change added proportional independent review for change plans
and roadmap recommendations, a direct `plan-review` entry point, manual review
transport, and shared feedback handling. Later owner feedback exposed three
structural problems:

- direct owner-requested review was being treated like an autonomous risk
  classification even though the request itself is sufficient authority to
  run review;
- complete-plan edits were split between Initiation and Update, with Update
  repeating artifact-reconciliation mechanics already owned by upstream
  `openspec-update-change`; and
- corrections after review could trigger focused or full independent review,
  allowing reviewer findings to create recursive review.

The correction must work consistently before execution, during execution, and
after completed delivery. It must also retain one writer for planning
artifacts, keep the reviewer advisory, preserve owner authority over changed
intent, and make every Governance Kit wrapper explicit about the upstream
OpenSpec workflow it composes.

## Goals / Non-Goals

**Goals:**

- Keep one proportional independent-review method for autonomous change and
  roadmap planning.
- Make a direct eligible `plan-review` run because the owner requested it,
  without applying autonomous risk classification.
- Put reviewer selection before packet construction and carry the challenge
  and required output in that packet.
- Define feedback, direction, correction within existing intent, substantive
  change of intent, and the governing agent's human-judgment test once.
- Use `plan-review.md` as the complete pre-execution feedback record and
  `findings.md` plus `evidence.md` once execution begins.
- Make Governance Kit `change-update` the only editor of an existing complete
  plan and make it explicitly compose upstream `openspec-update-change`.
- Limit Initiation and each human-feedback-initiated Update to one independent
  review round, with no reviewer-triggered review recursion.
- Clarify upstream and wrapper responsibilities without duplicating mechanics.

**Non-Goals:**

- Adding a plan-review lifecycle phase, a second reviewer workflow, an
  orchestration controller, or hidden session state.
- Letting a reviewer edit planning or implementation, authorize correction,
  approve delivery, or decide owner choices.
- Editing implementation during this plan correction.
- Moving detailed feedback or review mechanics into the governance contract.
- Replacing strict validation, post-execution review, or owner acceptance.
- Treating all material approach changes as substantive changes of intended
  result; consequence and authority are evaluated separately from intent.

## Decisions

### Use direct and autonomous review triggers

`plan-review <change>` is a direct owner request. If the named change is
complete, Apply-ready, and pre-execution, the skill runs one independent
review and records trigger `owner-requested`. It does not assign `required`,
`recommended`, or `not needed`.

Only a governing planning workflow autonomously classifies review:

- `change-initiate` classifies a completed initial plan before its approval
  boundary; and
- `roadmap-develop` classifies a completed strategic recommendation before its
  owner-approval boundary.

Autonomous classification remains consequence-based:

- **Required** when an unresolved planning defect could materially change the
  outcome or create a difficult-to-recover architecture, permission, data,
  public-contract, external-system, migration, operational, strategic,
  sequencing, dependency, risk, proof, or acceptance consequence.
- **Recommended** when independent challenge has a credible material benefit,
  but residual risk is bounded and proceeding without it remains reasonable.
- **Not needed** when the work is simple, reversible, follows an established
  pattern, has direct proof, and has no consequential boundary or unresolved
  alternative.

Counts and document length are prompts for attention, never thresholds.

### Run one shared review method in execution order

The shared planning-and-exploration standard owns this sequence:

1. Determine the route and, only for autonomous review, its classification.
2. Select an isolated reviewer and proportionate model or reasoning level.
3. Build one bounded packet containing the complete plan or recommendation,
   focused repository and research evidence, explicit challenge instructions,
   and the required output contract.
4. Run automatic isolated review or manual independent review in a fresh
   task using that same packet.
5. Receive prioritized findings, evidence or confidence, suggested remedies,
   and a verdict.
6. Return the result to the governing workflow for disposition.

The reviewer is read-only and advisory. Findings use `Blocking`, `Should fix`,
`Optional`, or `Human judgment`; verdicts use `Ready`, `Ready after
corrections`, `Decision required`, or `Reframe required`. A suggested remedy
is never correction authority.

Self-review may be useful but cannot satisfy independent review. If a required
review cannot run automatically, the governing workflow checkpoints or
preserves its authorized planning result and supplies an exact manual review
packet. A recommended review may be declined and recorded honestly.

### Separate review from governing response

The governing agent, not the reviewer:

- verifies material claims only as far as needed;
- dispositions each finding as accepted, rejected, deferred, or pending owner
  decision;
- determines whether the requested result preserves or changes intent;
- states the smallest warranted correction and its consequences;
- determines whether current authority permits mutation; and
- asks for human judgment only when the defined test is met.

The response does not repeat the reviewer's open-ended critique. Reviewer
findings are input to governing judgment, not a new review trigger.

### Define feedback, direction, and intent independently of lifecycle

Owner input is interpreted from its meaning:

- **Feedback** asks the governing agent to assess an observation, concern, or
  suggestion. It does not by itself authorize mutation.
- **Direction** states the result or correction the owner wants. It authorizes
  the smallest clear bounded action within ordinary scope and safety limits.
- **Ambiguous material input** could reasonably be feedback or direction and
  could produce materially different action. It must be clarified before
  mutation.

A requested correction is then classified against the intended result:

- **Correction within existing intent** preserves the intended result or
  product. On planning surfaces it makes the approved meaning clearer, more
  accurate, or better expressed without changing what is planned. On
  execution surfaces it brings delivery into alignment with the approved
  plan.
- **Substantive change of intent** changes the intended result or product.
  Planning artifacts must first express the revised intent, and delivery must
  then align with that new plan.

Intent classification does not erase consequence or authority checks. A
material architecture or approach change can preserve the intended result yet
still require an exact recommendation and owner judgment because the selected
means has consequential effects not covered by existing authority.

### Define how the governing agent requests human judgment

The governing agent requests human judgment only when focused investigation
shows all of the following:

- evidence, applicable requirements and standards, and existing owner
  decisions do not determine one authorized response;
- more than one credible response remains; and
- the choice can materially change outcome, scope, architecture, behavior,
  permissions, risk treatment, external effects, proof, acceptance, or
  another consequential boundary.

Resolvable factual questions, corrections determined by accepted rules, and
actions already covered by clear authority do not meet the test.

When the test is met, the agent conveys one recommendation containing:

- the exact decision;
- credible options;
- material consequences and trade-offs;
- relevant evidence and uncertainty;
- the recommended option and reason; and
- what remains blocked without the decision.

Governance retains this authority and stop rule. The shared
feedback-and-corrections standard owns the operating definitions, assessment
method, record locations, and correction routing.

### Use lifecycle-specific records without lifecycle-specific classification

Before execution starts, `openspec/changes/<change>/plan-review.md` is the
record for:

- human feedback about a complete plan;
- direct or internal independent-review inputs and outputs;
- reviewer configuration and limitations;
- governing dispositions and recommendations;
- owner decisions;
- resulting planning revisions and validation; and
- the current review or correction status.

The governing workflow writes the record. The reviewer never writes repository
files. A pending manual review may be recorded before reviewer output arrives.
A concise autonomous `not needed` classification may remain in an existing
planning artifact without creating an empty record.

Once execution begins, material feedback and findings are recorded in
`findings.md`; implementation, validation, and review results are recorded in
`evidence.md`. This boundary is based on lifecycle, not session continuity.

### Use one complete-plan editor

`change-initiate` owns creation of the first complete Apply-ready plan. The
upstream New, Continue, Fast Forward, or Propose workflow creates the
schema-defined artifacts.

After a complete plan exists, every planning-artifact edit uses Governance Kit
`change-update`, whether:

- feedback arrives in the same or a later session;
- execution has not begun;
- execution is active and remains the parent phase; or
- post-execution assessment shows that the plan must change.

An incomplete plan or missing required artifact remains with Initiation and
its selected upstream creation workflow. An implementation-only correction
that aligns delivery to an unchanged plan goes directly to execution and does
not invoke Update.

### Compose upstream Update instead of duplicating it

Governance Kit `change-update` explicitly invokes or follows
`openspec-update-change`.

Upstream Update owns:

- OpenSpec schema inspection and change status;
- discovery of existing planning artifact paths;
- artifact-specific instructions and dependencies;
- coherent revision of the existing proposal, design, specifications, and
  tasks; and
- the upstream implementation-state warning and Apply handoff.

The Governance Kit wrapper owns:

- target and lifecycle qualification;
- phase identity and embedded-parent behavior;
- interpretation of feedback and direction;
- intent, consequence, and authority assessment;
- exact recommendation and owner-decision gates;
- `plan-review.md`, `findings.md`, and `evidence.md` routing;
- applicable standards and governance boundaries;
- strict validation, exact-path checkpoint, and handoff; and
- whether execution may resume under retained authority.

This division keeps one artifact editor and one governance wrapper.

### Route corrections by lifecycle

For a complete pre-execution plan, Change Update records in
`plan-review.md`, revises the plan if authorized, validates, checkpoints, and
returns to the planning approval or execution-readiness boundary. It does not
silently begin execution.

During active execution, execution remains the parent phase:

- an implementation correction within the approved plan returns directly to
  execution;
- a required planning-artifact correction embeds Change Update; and
- execution resumes only when the retained or newly supplied authority covers
  the corrected plan and implementation work.

After execution, `change-review` assesses owner feedback and review findings:

- a correction within existing intent that changes only delivery routes to
  `change-execute`;
- a planning correction or substantive change of intent routes through
  `change-update` and then `change-execute`; and
- all items and dispositions remain traceable in `findings.md`, with proof in
  `evidence.md`.

### Allow one independent-review round and prohibit recursion

`change-initiate` may run at most one internal independent-review round while
forming the first complete plan.

`change-update` may run at most one independent-review round for that Update,
and only when:

- human feedback initiated the Update; and
- the supplied feedback does not already contain an independent-review result.

A direct `plan-review` or post-execution `change-review` result never causes
Update to launch another reviewer. Corrections after review receive governing
assessment, coherent artifact revision, strict validation, and truthful
recording. They do not receive focused, full, or correction-verification
independent review inside the same planning response.

A later post-remediation `change-review` is the ordinary delivery lifecycle
and is not recursive plan review. A separately invoked eligible owner
`plan-review` still runs because it is a new direct owner request, but its
findings cannot cause an internal second review.

### Make every wrapper explicit about upstream composition

The implementation must preserve this responsibility map:

- `change-initiate` explicitly selects and follows `openspec-explore`,
  `openspec-propose`, `openspec-new-change`, `openspec-continue-change`, or
  `openspec-ff-change`, then delegates later complete-plan edits to Change
  Update.
- `change-update` explicitly follows `openspec-update-change`.
- `change-execute` continues to follow `openspec-apply-change`; if planning
  artifacts must change, it embeds Change Update while execution remains the
  parent.
- `change-review` continues to follow `openspec-verify-change`.
- `change-complete` continues to follow `openspec-sync-specs` and
  `openspec-archive-change`.
- `roadmap-develop` explicitly follows `openspec-explore`.
- `plan-review` and `manage-documentation` have no upstream lifecycle
  counterpart and must not invent one.

## Documentation Plan

### Shared independent planning review

- **Document:** Update
  `.openspec-kit/standards/planning-and-exploration.md`.
- **Content:** Direct versus autonomous triggers; reviewer selection before
  packet creation; challenge and output contract inside the packet; automatic
  and manual transports; advisory output; governing response; and the
  one-round, nonrecursive rule.
- **Structure:** Make records a top-level section, remove review-preservation
  and repeat-review procedures, and refer feedback response to the shared
  feedback-and-corrections standard.

### Shared feedback and corrections

- **Document:** Add
  `.openspec-kit/standards/feedback-and-corrections.md`.
- **Content:** Feedback versus direction, ambiguous material input, the two
  intent classes, consequence and authority assessment, human-judgment
  definition and recommendation format, lifecycle records, and correction
  routing.
- **References:** Link from `.openspec-kit/GOVERNANCE.md`,
  `.openspec-kit/standards/operations-and-handoffs.md`, affected skills, and
  concise owner orientation.

### Governance and owner orientation

- **Documents:** Update `.openspec-kit/GOVERNANCE.md` and
  `.openspec-kit/README.md`.
- **Content:** Keep only compact authority, mutation, human-decision, and stop
  rules in governance. Explain direct review, record boundaries, and lifecycle
  routing concisely in owner orientation; link standards rather than
  duplicating them.

### Workflow skills

- **Documents:** Update `.agents/skills/change-initiate/SKILL.md`,
  `change-update/SKILL.md`, `change-execute/SKILL.md`,
  `change-review/SKILL.md`, `roadmap-develop/SKILL.md`, and
  `plan-review/SKILL.md`.
- **Content:** Use one short bullet workflow per skill; identify upstream
  composition and wrapper responsibility; route complete-plan edits through
  Update; apply lifecycle records; remove recursive review and redundant
  assessment sections; and use “manual independent review in a fresh task.”

## Implementation and Evidence Boundaries

Implementation may change only:

- `.openspec-kit/standards/planning-and-exploration.md`;
- new `.openspec-kit/standards/feedback-and-corrections.md`;
- the related route in
  `.openspec-kit/standards/operations-and-handoffs.md`;
- `.openspec-kit/GOVERNANCE.md` and `.openspec-kit/README.md`;
- `.agents/skills/change-initiate/SKILL.md`;
- `.agents/skills/change-update/SKILL.md`;
- `.agents/skills/change-execute/SKILL.md`;
- `.agents/skills/change-review/SKILL.md`;
- `.agents/skills/change-complete/SKILL.md` only if its existing explicit
  upstream references need wording alignment;
- `.agents/skills/roadmap-develop/SKILL.md`;
- `.agents/skills/plan-review/SKILL.md`;
- accepted specifications for `change-initiation`, `change-update`,
  `change-review`, `governed-work`, `plan-review`, and
  `roadmap-development`;
- focused validation fixtures only if prose and scenario inspection cannot
  protect the behavior; and
- this change's artifacts and evidence.

Execution must not edit unrelated roadmaps, implementation, generated
`.codex/skills`, or upstream `.codex/skills/openspec-*` sources.

Minimum proof includes:

- strict OpenSpec validation;
- direct versus autonomous trigger scenarios;
- feedback, direction, intent, consequence, and human-judgment scenarios;
- pre-execution, active-execution, and post-execution route scenarios;
- one-round and no-recursion checks;
- upstream/wrapper responsibility and terminology scans;
- link and distribution checks;
- skill discovery and exact-path diff inspection; and
- a fresh-reader assessment of the shared standards and wrapper workflows.

## Risks / Trade-offs

- **Intent classification hides consequential means** -> Keep a separate
  consequence and authority check after intent classification.
- **Update becomes a second artifact-reconciliation engine** -> Delegate
  schema mechanics to upstream `openspec-update-change`.
- **Lifecycle routing depends on session continuity** -> Determine routing
  from artifact completeness and whether execution has begun.
- **Plan and execution findings are confused** -> Use `plan-review.md` before
  execution and `findings.md` plus `evidence.md` afterward.
- **Direct requests are mislabeled low risk** -> Record `owner-requested`
  instead of autonomous classification.
- **Review loops recursively** -> Allow only the defined single round and
  treat reviewer findings as governing input, never a review trigger.
- **The reviewer becomes a hidden decision maker** -> Keep all dispositions,
  recommendations, authority checks, and writes with the governing workflow.
- **Governance becomes procedural documentation** -> Keep only authority and
  stop rules there and link the shared standards.
- **Manual review differs from automatic review** -> Use the identical packet
  and output contract and vary only the transport.
- **Wrapper/upstream responsibilities drift** -> Name every composed upstream
  skill and test the responsibility map.

## Migration Plan

1. Reconcile this change's proposal, design, research, delta specifications,
   tasks, findings, and evidence to the approved decisions.
2. Add the shared feedback-and-corrections standard and simplify the planning
   standard.
3. Slim governance to authority and stop rules and update owner orientation.
4. Rewrite Initiation, Update, direct Plan Review, Execution, Change Review,
   and Roadmap Development as explicit lifecycle wrappers with named upstream
   composition.
5. Route every existing complete-plan edit through Change Update and upstream
   Update.
6. Remove focused, full, correction-verification, and reviewer-triggered
   independent-review loops.
7. Exercise the route, classification, record, authority, and no-recursion
   matrices; run strict, link, distribution, and diff validation.
8. Checkpoint the exact implementation and evidence paths and stop for
   post-execution `change-review`.

Rollback is an ordinary revert of the implementation checkpoint. Existing
plans remain valid because `plan-review.md` is a support record rather than an
Apply-required OpenSpec artifact.

## Open Questions

None. The approved correction establishes one complete-plan editor, one
feedback and intent model across the lifecycle, and one independent-review
round without recursion.
