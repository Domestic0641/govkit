# Independent plan review and feedback-workflow research

## Decision context

The owner originally authorized proportional independent review of
consequential change plans and roadmap recommendations. Subsequent delivery
added a direct owner route, durable review records, a manual transport, and
feedback assessment. The latest approved correction asks whether those pieces
are divided along the right boundaries.

The questions are:

- Should direct owner-requested review use the autonomous risk classifier?
- What is feedback versus direction, and when is correction within existing
  intent versus a substantive change of intent?
- Which record owns feedback before and after execution?
- Should Initiation and Update both edit complete plans?
- What does upstream `openspec-update-change` own relative to Governance Kit
  `change-update`?
- When may independent review run after human feedback, and can it recurse?
- Which other Governance Kit wrappers omit their upstream workflow?

## External review references retained

The original research remains useful for the content of independent review:

- Garry Tan's
  [`plan-eng-review`](https://github.com/garrytan/gstack/blob/main/plan-eng-review/SKILL.md)
  and
  [`review-sections`](https://github.com/garrytan/gstack/blob/main/plan-eng-review/sections/review-sections.md)
  challenge scope, existing solutions, framework built-ins, architecture,
  dependencies, failures, tests, performance, operations, and simpler
  approaches.
- Garry Tan's
  [`plan-ceo-review`](https://github.com/garrytan/gstack/blob/main/plan-ceo-review/SKILL.md)
  challenges premise and scope and compares materially distinct minimal and
  durable approaches.
- obra's
  [`brainstorming`](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md)
  and
  [`writing-plans`](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md)
  reinforce alternative generation, owner-controlled decisions, coverage, and
  executable detail.

These are content references, not lifecycle dependencies. Importing their
state, telemetry, plan editing, or host-specific interaction models would
duplicate Governance Kit ownership.

## Bounded review packet

The packet must not mean “only the plan text.” It should:

- bind the authorized outcome, target checkpoint, non-goals, and read-only
  authority;
- include the complete planning result, applicable requirements and
  standards, decisions, evidence, implementation and proof boundaries, and a
  manifest of relevant repository sources;
- permit the reviewer to follow directly relevant code, dependency, test,
  configuration, documentation, and history references;
- permit targeted current primary-source research when an external choice
  materially affects the plan;
- request credible alternatives for consequential choices;
- require evidence or confidence for findings; and
- prohibit repository edits, unrelated outcomes, planner conversation, and
  private reasoning.

The order matters. Select the independent reviewer and model before
constructing the packet, then put both challenge instructions and the output
contract inside the packet. Automatic isolated review and manual independent
review in a fresh task differ only in packet transport.

## Direct request versus autonomous classification

An explicit owner request is already a decision to obtain review. Assigning
that request `not needed` and then overriding the label is confusing and
implies that the request is subject to the workflow's risk judgment.

Decision:

- direct eligible `plan-review` always runs and records trigger
  `owner-requested`; and
- only `change-initiate` and `roadmap-develop` autonomously classify review as
  `required`, `recommended`, or `not needed`.

This preserves proportionality where the agent initiates review and preserves
owner control where the owner initiates it.

## Feedback, direction, and intent

Feedback and direction answer different authority questions:

- feedback asks the governing agent to assess and recommend;
- direction identifies a result or correction and authorizes the smallest
  clear bounded route to it; and
- material input that could reasonably mean either must be clarified.

After that interpretation, the correction is classified against the intended
result:

- a correction within existing intent preserves the intended result; it
  improves how planning meaning is expressed or aligns execution to the
  approved plan;
- a substantive change of intent changes the intended result; planning must
  express the new result before execution aligns to it.

This classification applies both before and after execution. It should not be
defined separately in Plan Review, Change Update, and Change Review.

Approach and consequence remain separate. Replacing an architecture can
preserve the intended product yet introduce a consequential choice that
requires owner judgment. Therefore “within intent” is not equivalent to
“always mutate directly.”

## Human judgment

The reviewer may flag `Human judgment`, but that is an advisory signal. The
governing agent determines whether to ask the owner.

Human judgment is required only when evidence, applicable requirements and
standards, and existing owner decisions do not determine one authorized
response; more than one credible response remains; and the choice materially
affects an outcome or consequential boundary.

The governing recommendation must state the exact decision, credible options,
material consequences, evidence and uncertainty, the recommended option and
reason, and what remains blocked. Factual questions, standards-determined
corrections, and clearly authorized actions are resolved without transferring
the decision to the owner.

This authority and stop rule belongs in governance. The operational definition
and response method belong in a shared feedback-and-corrections standard.

## Lifecycle record boundary

Session continuity is not a reliable routing signal. Artifact completeness and
execution state are.

Before execution, `plan-review.md` should record both:

- human feedback about a complete plan; and
- independent-review triggers, packets, outputs, governing dispositions,
  owner decisions, revisions, validation, and limitations.

Once execution begins, `findings.md` records material human feedback and
review findings, while `evidence.md` records implementation, validation, and
review results. The reviewer remains read-only; the governing workflow writes
the records.

This makes `plan-review.md` a pre-execution feedback record, not merely an
independent-review log, and removes the current ambiguity in `findings.md`.

## One complete-plan editor

The meaningful boundary is not same session versus later session. It is
incomplete plan versus existing complete plan.

- `change-initiate` creates the first complete Apply-ready plan.
- If required artifacts are missing or incomplete, Initiation continues the
  selected upstream artifact-creation workflow.
- Once a complete plan exists, every later planning-artifact edit uses
  Governance Kit `change-update`, even before execution and even in the same
  session.
- During execution, Update is embedded and execution remains the parent.
- After execution, review routes plan-changing correction through Update
  before execution resumes.
- An implementation-only correction to align delivery with an unchanged plan
  routes directly to execution.

This removes a conversation-history-dependent distinction and gives one
workflow responsibility for complete-plan coherence.

## Upstream `openspec-update-change` comparison

The installed upstream skill is lifecycle-neutral. It:

- inspects OpenSpec change status and schema;
- discovers the existing planning artifact paths;
- loads artifact-specific instructions and dependencies;
- revises existing planning artifacts coherently;
- validates the result; and
- warns that implemented work may need Apply again.

It never edits implementation. That makes it suitable for pre-execution,
active-execution, and post-execution plan changes.

Governance Kit `change-update` should therefore be a wrapper, not a second
artifact editor. It adds:

- target and lifecycle qualification;
- phase and embedded-parent behavior;
- feedback/direction and intent interpretation;
- consequence, authority, and human-decision gates;
- lifecycle-specific records;
- project standards and scope boundaries;
- checkpoint and handoff; and
- execution-resumption rules.

The wrapper explicitly invokes or follows upstream Update for artifact
mechanics. This gives one workflow for all complete-plan edits without
maintaining reconciliation logic twice.

## Other upstream-wrapper references

The wrapper audit found:

- `change-update` has the definite missing reference and must explicitly
  compose `openspec-update-change`.
- `change-initiate` refers generically to Explore, Propose, New, Continue, and
  Fast Forward. It should name `openspec-explore`, `openspec-propose`,
  `openspec-new-change`, `openspec-continue-change`, and
  `openspec-ff-change`, and distinguish their artifact mechanics from the
  wrapper's governance.
- `roadmap-develop` should explicitly name `openspec-explore`.
- `change-execute` already names `openspec-apply-change`; it should route
  complete-plan edits through Governance Kit Update while retaining execution
  as parent.
- `change-review` already names `openspec-verify-change`.
- `change-complete` already names `openspec-sync-specs` and
  `openspec-archive-change`.
- `plan-review` and `manage-documentation` have no matching upstream lifecycle
  workflow.

## Single-round review decision

Recursive review does not create a reliable convergence rule. Reviewer
findings can lead to corrections, those corrections can be described as
material, and a new reviewer can produce more findings indefinitely.

Decision:

- Initiation may run at most one internal independent-review round.
- Update may run at most one independent-review round per Update, only when
  human feedback initiated it and no independent review was already supplied.
- A direct Plan Review or post-execution Change Review result never causes
  Update to launch another reviewer.
- Corrections receive governing assessment, coherent upstream revision,
  validation, and truthful recording, not focused or full repeat review.
- A later post-remediation Change Review remains ordinary delivery review,
  not recursive plan review.
- A separately invoked eligible owner Plan Review still runs because it is a
  new owner request, but its findings cannot trigger an internal second round.

## OpenSpec Explore

Upstream Explore remains the preferred thinking stance. It is strong at
grounded repository investigation, option comparison, diagrams, risks,
unknowns, spikes, and pre- or mid-change exploration. It does not itself
guarantee premise challenge, current landscape research, forced alternatives,
build-versus-reuse checks, a cold second opinion, or decision-completeness.

The independent-review packet supplies those approval-boundary challenges.
The separate `strengthen-project-exploration` change owns any earlier
exploration enrichment. This change should not fork generated
`openspec-explore`.

## Rejected paths

- **Route same-session feedback back through Initiation:** makes ownership
  depend on conversation continuity instead of plan completeness.
- **Keep duplicate artifact-edit logic in Update:** risks drift from upstream
  schema instructions and dependencies.
- **Treat every within-intent change as directly authorized:** ignores
  consequential approach and authority choices.
- **Use `findings.md` before execution:** confuses planning feedback with
  delivery review.
- **Keep `plan-review.md` only for independent review:** leaves human
  pre-execution feedback without a clear durable record.
- **Allow correction verification, focused review, or full repeat review:**
  permits reviewer-triggered recursion.
- **Let the reviewer disposition findings or write records:** merges advisory
  review with governing authority.
- **Put all mechanics in governance:** makes the contract procedural and
  duplicates standards.
- **Fork generated upstream skills:** creates an avoidable maintenance burden.

## Reconsideration triggers

Reconsider the local review method if upstream OpenSpec adds equivalent
proportional independent review, if supported hosts expose a stable reviewer
API, or if real use shows that the one-round rule systematically leaves
undetected consequential defects. Reconsider wrapper boundaries if upstream
Update begins to own lifecycle authority or repository records rather than
artifact mechanics.
