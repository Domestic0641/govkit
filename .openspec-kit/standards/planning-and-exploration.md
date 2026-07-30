# Planning and exploration

Use this standard to independently challenge a complete plan or strategic
recommendation before its approval boundary. Exploration helps form a result;
independent review challenges the completed result without inheriting the
planning conversation.

## Use upstream OpenSpec Explore

When a governed workflow needs exploration, explicitly follow the installed
`openspec-explore` skill. This standard does not replace Explore or authorize
planning-artifact writes.

## Independently review a completed result

Independent review is read-only and advisory. The reviewer finds problems and
may suggest remedies. The governing workflow assesses the output, decides the
response, makes authorized edits, validates the result, and owns its approval
boundary.

Independent review never creates a phase, approves a plan, authorizes
delivery, replaces owner judgment, or replaces post-execution
`change-review`.

Follow these steps in order.

### 1. Determine the route and classification

A complete result reaches review in one of two ways:

- **Direct owner request:** `plan-review` qualifies one named, complete,
  Apply-ready pre-execution plan. If eligible, review runs and the trigger is
  `owner-requested`. Do not assign `required`, `recommended`, or
  `not needed`.
- **Autonomous workflow decision:** `change-initiate` or `roadmap-develop`
  classifies its own complete result before the applicable approval boundary.

For autonomous decisions, use consequences, uncertainty, reversibility, and
decision cost. Counts, document length, and task quantity are warning signals,
not thresholds.

Classify autonomous review as **required** when an unresolved defect could
materially affect:

- security, privacy, permissions, safety, compliance, data, availability,
  financial, legal, reputational, or owner-authority boundaries;
- public interfaces, migration, compatibility, distribution, deployment,
  installation, upgrade, recovery, destructive behavior, or another
  difficult-to-reverse effect;
- architecture, ownership, state or data flow, dependencies, sequence,
  parallelization, or cross-component failure behavior; or
- scope, coordination, feasibility, evidence, proof, acceptance, or credible
  alternatives with materially different consequences.

Classify review as **recommended** only when no required condition exists,
independent challenge is likely to materially improve the result, that benefit
exceeds review cost, and the residual risk of proceeding remains bounded and
reversible. Record the expected benefit, review burden, and residual risk.

Classify review as **not needed** only when the work is locally bounded,
established-pattern, straightforward to reverse, directly provable, and has no
consequential architecture, permission, data, public, external, operational,
compatibility, strategic, sequencing, or proof choice.

### 2. Select the reviewer

Use one context-isolated, read-only reviewer. Prefer a reviewer more capable
than the planner. In Codex, use `gpt-5.6-sol` with medium reasoning as the
recommended minimum and high reasoning for highly complex, cross-boundary,
high-risk, weak-evidence, security, migration, or costly-to-reverse work. Use
an equivalent advanced reviewer elsewhere.

When model or reasoning selection is unavailable, use the strongest available
isolated reviewer and disclose the limitation. Isolation still adds value
when the planner already uses the strongest model. Same-context self-review is
not independent review.

### 3. Build one review packet

After selecting the reviewer, build one bounded packet containing:

- the intended outcome and audience, owner decisions, constraints, non-goals,
  and exact reviewed checkpoint;
- the complete plan or strategic recommendation;
- applicable accepted requirements and standards;
- relevant implementation, tests, dependencies, configuration,
  documentation, history, and active-work evidence;
- proposed boundaries, dependencies, sequence, state and data flow, failure
  and recovery behavior, rollback or reconsideration triggers, proof, and
  acceptance;
- the challenge described below; and
- the required output, read-only authority, permitted investigation, and
  prohibited writes or scope expansion.

Require the reviewer to challenge, in proportion to risk:

- whether the premise and scope solve the right problem and whether doing
  nothing or a smaller outcome is credible;
- requirements, owner decisions, non-goals, dependencies, and acceptance;
- existing solutions, framework facilities, packages, services, protocols,
  and build-versus-reuse choices;
- credible minimal and durable alternatives when they materially differ;
- architecture, ownership, coupling, compatibility, state and data flow,
  sequence, and parallelization;
- security, privacy, permissions, distribution, deployment, operations,
  performance, failure, recovery, migration, and rollback; and
- feasibility, unnecessary complexity, testing, evidence, assumptions,
  conflicts, and unresolved decisions.

The reviewer may follow directly relevant repository references and perform
targeted current primary-source research when an external dependency or
behavior materially affects the result. It may not inspect the planning
conversation or private reasoning, pursue an unrelated outcome, edit the
repository, or implement anything.

### 4. Run automatic or manual independent review

When the host can launch the selected isolated reviewer, send the packet
directly and verify the returned target, checkpoint, and supplied material.

Otherwise, provide the same packet for **manual independent review in a fresh
task**. Tell the owner to start a task that did not inherit the planning
conversation, select the recommended reviewer when possible, require read-only
review, and return the structured output. Verify the output against the packet
before continuing.

If required review cannot run automatically, preserve the resumable state
defined by the governing skill. Only an exact governance override may waive
it. If recommended review cannot run automatically, offer manual review or
proceeding without it; record the latter as `declined`, not `waived`.

### 5. Receive findings and a verdict

For each finding, require:

- one category: `Blocking`, `Should fix`, `Optional`, or possible
  `Human judgment`;
- the affected claim, artifact, or recommendation and its consequence;
- repository paths, primary sources, or stated confidence and evidence gap;
  and
- the smallest credible suggested remedy or decision.

Require one verdict:

- `Ready` — no unresolved material finding;
- `Ready after corrections` — exact bounded corrections are required;
- `Decision required` — a consequential choice may require owner judgment; or
- `Reframe required` — the premise, outcome, boundary, or architecture needs
  material replanning.

The reviewer does not accept, reject, defer, edit, approve, authorize, or write
repository records.

### 6. Return the output to the governing workflow

The governing workflow verifies material claims only as far as needed,
records its dispositions separately from reviewer advice, and recommends no
change or the smallest warranted correction. It does not repeat the
open-ended review.

Use the shared
[feedback and correction rules](feedback-and-corrections.md) for feedback,
direction, intent classification, consequence and authority assessment, human
judgment, records, and lifecycle routing.

For direct `plan-review`, `Ready` and non-pursued Optional advice return
directly. Actionable findings go to `change-update` as feedback. Because an
independent review was already supplied, Update does not launch another
reviewer.

## Record planning review and feedback

Before execution, use `openspec/changes/<change>/plan-review.md` for both human
feedback about a complete plan and independent-review activity. The governing
workflow records:

- the trigger or autonomous classification and reasons;
- reviewed checkpoint, supplied sources, and packet status;
- reviewer isolation, actual model and reasoning when known, and limitations;
- findings, evidence or confidence, suggested remedies, and verdict;
- governing dispositions and recommendation, separately recorded owner
  decisions, and resulting revisions;
- validation and current status.

A pending manual packet may be recorded before reviewer output arrives. For
autonomous `not needed`, record the classification and reason in an existing
planning artifact and do not create an empty record.

For a roadmap, record the concise classification, result, dispositions, and
limitations in the approved roadmap. Use support material only when the
roadmap standard independently requires it.

Once execution begins, use `findings.md` and `evidence.md` as defined by the
[operations and handoffs standard](operations-and-handoffs.md).

## Prevent recursive independent review

- `change-initiate` may run at most one internal independent-review round for
  the first complete plan.
- `roadmap-develop` may run at most one internal independent-review round for
  one recommendation.
- `change-update` may run at most one independent-review round for one Update,
  only when human feedback initiated it and no independent-review output was
  supplied.
- A direct `plan-review` runs once for each eligible owner invocation.
- Findings from `plan-review` or `change-review` never trigger another
  independent reviewer.

After review, apply governing assessment, authorized reconciliation, strict
validation, and truthful records. Do not run focused, full,
correction-verification, or reviewer-triggered repeat review. A later
post-remediation `change-review` is the ordinary delivery lifecycle, not
recursive plan review.
