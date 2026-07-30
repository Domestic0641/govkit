# Planning and exploration

Use this standard to independently challenge a complete plan or strategic
recommendation before its approval boundary. Exploration is different: it
helps form the result before independent review begins.

## Use upstream OpenSpec Explore

The project currently composes upstream OpenSpec Explore where a governed
workflow needs exploration. This standard does not replace Explore or grant
authority to write planning artifacts.

## Independently review a completed plan

Independent review is a read-only challenge by a reviewer that did not inherit
the planning conversation. The reviewer finds problems and may suggest
remedies. The workflow responsible for the plan assesses that feedback,
decides the response, makes authorized edits, validates the result, and
handles its approval boundary.

Independent review never creates a phase, approves a plan, authorizes
delivery, replaces owner judgment, or replaces post-execution
`change-review`.

### Decide when review runs

A complete change plan reaches this method in two ways:

- **Direct owner request:** `plan-review` qualifies one named plan. The plan
  must contain every Apply-required artifact, be coherent and Apply-ready, and
  not have entered execution. A missing or incomplete plan returns to its
  planning workflow. Once execution begins, the current lifecycle workflow
  owns plan questions; completed execution uses `change-review`.
- **Inside a governing workflow:** the workflow that creates or materially
  updates a complete plan or strategic recommendation applies this method at
  its own review boundary. Its skill owns the timing, authority, records,
  validation, and return behavior.

An explicit direct request runs review even when the risk classification below
is `not needed`. Record `not needed — owner-requested review`; do not relabel
the plan `required`.

Classify the complete result and record the reasons. Counts, document length,
and task quantity are warning signals only.

**Required** applies when any material condition is present:

- a mistake can cause significant security, privacy, permission, safety,
  compliance, data, availability, financial, legal, reputational, or
  owner-authority harm;
- the result changes a public interface, migration, compatibility,
  distribution, deployment, installation, upgrade, recovery, destructive
  behavior, or another difficult-to-reverse effect;
- it selects consequential architecture, ownership, boundaries, state or data
  flow, dependencies, sequence, parallelization, or cross-component failure
  behavior;
- scope or coordination spans several important components, outcomes,
  environments, stakeholders, dependencies, or operational stages; or
- important choices rely on unfamiliar or volatile behavior, weak evidence,
  unresolved feasibility, costly assumptions, or credible alternatives with
  materially different consequences.

**Recommended** applies only when:

- no required condition exists;
- an independent challenge is likely to materially improve the result or
  reduce meaningful uncertainty or defect risk;
- that expected benefit exceeds the review cost; and
- proceeding without review remains reasonable because the residual
  consequences are bounded and reversible.

Record the expected benefit, review burden, and bounded risk of proceeding
without review. If the evidence falls between categories, choose
`recommended` and explain why.

**Not needed** applies only when all of these are true:

- the work is locally bounded and follows an established pattern;
- it is straightforward to reverse;
- it introduces no consequential architecture, permission, data, public
  interface, external, operational, compatibility, strategic, sequencing, or
  proof choice; and
- focused evidence can establish the result without independent challenge.

### Prepare the review packet

The workflow requesting review prepares one bounded packet containing:

- the intended outcome and audience, owner decisions, constraints, non-goals,
  and exact reviewed checkpoint;
- the complete plan or strategic recommendation;
- applicable accepted requirements and standards;
- the relevant implementation, tests, dependencies, configuration,
  documentation, history, and active-work evidence;
- proposed boundaries, dependencies, sequence, state and data flow, failure
  and recovery behavior, rollback or reconsideration triggers, proof, and
  acceptance; and
- the reviewer's read-only authority, permitted investigation, required
  output, and prohibited writes or scope expansion.

The reviewer may follow directly relevant repository references and perform
targeted current primary-source research when an external dependency or
behavior materially affects the plan. It may not inspect the planner
conversation or private reasoning, pursue an unrelated objective, edit the
repository, or implement a result.

### Ask the reviewer to challenge the result

Ask the reviewer to assess, in proportion to risk:

- whether the premise and scope solve the right problem and whether doing
  nothing or a smaller outcome is credible;
- requirements, owner decisions, non-goals, dependencies, and acceptance;
- existing solutions, framework facilities, dependencies, services,
  protocols, and build-versus-reuse choices;
- credible alternative architectures, including minimal and more durable
  routes when they materially differ;
- architecture, ownership, boundaries, coupling, compatibility, data and
  state flow, sequence, and parallelization;
- security, privacy, permissions, distribution, deployment, operations,
  performance, failure, recovery, migration, and rollback; and
- feasibility, unnecessary complexity, testing, evidence, assumptions,
  conflicts, and unresolved decisions.

Compare two or three materially distinct routes for consequential choices when
credible alternatives exist. Do not manufacture alternatives when evidence
leaves only one credible route.

### Choose the reviewer and model

Use one context-isolated, read-only reviewer. Prefer a reviewer more capable
than the planner. In Codex, use `gpt-5.6-sol` with medium reasoning as the
recommended minimum and high reasoning for highly complex, cross-boundary,
high-risk, weak-evidence, security, migration, or costly-to-reverse work. Use
an equivalent advanced reviewer elsewhere.

When model or reasoning selection is unavailable, use the strongest available
isolated reviewer and disclose the limitation. When the planner already uses
the strongest model, isolation still supplies a fresh context; do not claim
model superiority. Same-context self-review is not independent review.

### Run the review automatically when possible

When the host can launch a context-isolated reviewer, the workflow:

1. selects the reviewer configuration;
2. sends the complete review packet;
3. receives the read-only review output; and
4. verifies the reviewed target, checkpoint, and supplied material before
   responding to the findings.

The workflow and reviewer communicate directly. No owner-mediated packet
transfer is needed.

### Guide the owner through manual review when needed

When the host cannot launch an isolated reviewer, the workflow gives the owner
a copyable **review input packet** containing the complete review material,
the list of included or referenced sources, the recommended reviewer
configuration, and the required analysis and output.

The workflow then tells the owner to:

1. start a fresh task that did not inherit the planning conversation;
2. select the recommended model and reasoning level when possible;
3. supply the input packet and require read-only review; and
4. return the resulting **review output packet** to the paused workflow.

The output packet identifies the actual reviewer configuration or limitation,
reviewed target and sources, findings and evidence, verdict, and possible
human decisions. It contains no dispositions or edits. The workflow verifies
the target, checkpoint, and supplied material before continuing.

If required review cannot run automatically, the workflow prevents readiness
and preserves the resumable state defined by its skill. Only an exact
governance override may waive required review.

If recommended review cannot run automatically, the workflow offers manual
review or proceeding without it. Record proceeding as `declined`, not
`waived`, and state the limitation.

### Require findings and a review verdict

The independent reviewer returns findings, not governing decisions. For each
finding require:

- one category: `Blocking`, `Should fix`, `Optional`, or possible
  `Human judgment`;
- the affected claim, artifact, or recommendation and the consequence;
- repository paths, primary sources, or a stated confidence and evidence gap;
  and
- the smallest credible suggested remedy or decision.

The reviewer returns one verdict:

- `Ready` — no unresolved material finding;
- `Ready after corrections` — exact bounded corrections are required;
- `Decision required` — a consequential choice may require owner judgment; or
- `Reframe required` — the premise, outcome, boundary, or architecture needs
  material replanning.

The finding category, suggested remedy, and verdict are advisory. The
reviewer does not accept, reject, defer, edit, approve, or authorize anything.

## Respond to feedback about a plan

Use this section for findings from independent review and for human feedback
about a complete plan. The workflow responsible for the plan owns the
assessment and governing recommendation.

### Distinguish feedback from direction

Apply the governance contract's shared
[owner-input rule](../GOVERNANCE.md#distinguish-feedback-from-direction):

- feedback asks the agent to assess an observation, concern, or suggestion;
- direction clearly identifies a correction or result to apply; and
- ambiguous material input could reasonably mean either and requires
  clarification before mutation.

Independent-review output is always feedback. A review request never grants
correction authority. Inside an already authorized planning workflow, the
workflow may still correct ordinary in-scope quality defects under its
existing authority. A new consequential choice requires the applicable owner
decision.

### Assess feedback without repeating the review

The workflow responding to feedback:

1. receives the findings or comments, supporting evidence, suggested remedies,
   verdict when review ran, and reviewed checkpoint;
2. verifies only the material claims needed to decide the response instead of
   repeating the open-ended review;
3. records `accept`, `reject`, `defer`, or `pending owner decision` separately
   from reviewer advice;
4. recommends no change or the smallest exact correction, including affected
   artifacts, implementation consequences, validation, acceptance, risk, and
   re-review effect; and
5. applies a correction only under existing or separately supplied authority.

For direct `plan-review`, `Ready` and non-pursued Optional advice return
without a second assessment. Actionable findings go to assessment-only
`change-update`, which leaves planning and implementation unchanged until it
has correction authority.

### Determine whether human judgment is required

A reviewer may flag possible `Human judgment`, but the governing agent makes
the final determination after focused investigation.

Human judgment is required only when:

- evidence, applicable requirements and standards, and existing owner
  decisions do not determine one authorized response; and
- the remaining choice can materially affect the outcome, scope,
  architecture, behavior, permissions, risk treatment, external effects,
  proof, acceptance, or another consequential boundary.

Do not ask the owner to decide a factual question the agent can investigate,
a correction determined by an accepted requirement or standard, or an action
already covered by clear authority.

When owner judgment is required, the governing recommendation states:

- the exact decision and why it matters;
- the credible options and their material consequences;
- the evidence, uncertainty, and relevant trade-offs;
- the agent's recommended option and reason; and
- what each answer permits and what remains blocked without a decision.

Record the owner decision separately from the reviewer's advice and the
governing recommendation.

### Preserve or repeat review after a correction

Compare an authorized correction with the reviewed checkpoint:

- editorial or exact corrections with no new consequential choice preserve
  the review baseline;
- a material change to a reviewed decision surface requires newly isolated
  focused review of the stale surface; and
- a fundamental reframe or several interacting invalidations require full
  fresh review.

The workflow's skill owns when it performs this comparison, what it records,
and how it resumes.

### Record plan review and response

For an OpenSpec change, use
`openspec/changes/<change>/plan-review.md` when review runs, is explicitly
requested, remains pending, is declined, or is waived. Record:

- reviewed checkpoint and supplied sources;
- classification and reasons;
- reviewer isolation, actual model and reasoning when known, and limitations;
- findings, evidence or confidence, suggested remedies, and verdict;
- the governing assessment, dispositions, recommendation, and owner decisions;
- changed artifacts, validation, and focused or full re-review history; and
- final status.

Keep this record advisory. It is not an Apply-required artifact,
implementation ledger, parallel requirement source, acceptance record, or
post-execution finding store. For `not needed`, record the classification and
reason in an existing planning artifact and do not create an empty review
file.

For a roadmap, record the concise classification, result, dispositions, and
limitations in the approved roadmap. Use linked support material only when the
roadmap standard independently requires it.
