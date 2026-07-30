# Planning and exploration

Use this standard when work explores an outcome, creates or corrects a plan,
or independently reviews a completed planning result. Exploration and
independent review are separate methods: exploration helps form a plan;
independent review challenges a completed result before its approval boundary.

## Explore before planning

This section is intentionally reserved. The project currently composes
upstream OpenSpec Explore where its governed workflows require exploration.
Do not treat this heading as a local replacement for upstream Explore or as
authority to write planning artifacts.

## Independently review a completed plan

The workflow that owns the planning result owns ordinary review
classification, the packet, every finding disposition, every artifact edit,
validation, and its approval handoff. Independent review is advisory and
read-only. It does not create a phase, approve a plan, authorize delivery,
replace human judgment, or replace post-execution review.

An owner may invoke the
[plan-review supporting skill](../../.agents/skills/plan-review/SKILL.md) to
review one named complete OpenSpec change plan without selecting a planning
workflow. That skill freezes the checkpoint and applies this method directly.
It returns a `Ready` result or non-actionable optional advice without invoking
another workflow. It sends `Blocking`, `Should fix`, and `Human judgment`
findings to assessment-only Update; optional advice follows only when the
owner asks to pursue it.

A direct `plan-review` request is review-only. The skill may preserve the
advisory `plan-review.md` record, but neither review nor the resulting Update
assessment may change the plan, roadmap state, approval, readiness,
implementation, or delivery evidence without later exact owner authority.
Ordinary internal initiation and roadmap review apply this standard directly
and are unaffected.

### Classify review proportionally

Classify the complete planning result and record the reasons. Counts, document
length, and task quantity are warning signals only; none determines the
classification.

**Required** applies when any material condition is present:

- security, trust, authentication, authorization, secrets, permissions,
  privacy, compliance, or safety boundaries change;
- destructive or difficult-to-reverse data behavior, migration,
  compatibility, public interface, external effect, deployment, publication,
  installation, upgrade, distribution, or recovery changes;
- important architecture, system boundaries, ownership, state, data flow, or
  cross-component failure behavior is selected;
- significant complexity or scope spans several components, outcomes,
  dependencies, stakeholders, environments, or operational stages;
- a wrong objective, change boundary, dependency, sequence, parallelization,
  rollback, acceptance, or proof choice would be costly to reverse;
- credible strategies or architectures have materially different
  consequences that direct evidence does not settle;
- important assumptions rely on an unfamiliar domain, volatile external
  behavior, weak evidence, or unresolved feasibility; or
- failure can cause material data loss, security exposure, availability,
  operational, financial, legal, reputational, or owner-authority effects.

**Recommended** applies when no required condition exists, but independent
review is likely to materially improve the plan or reduce meaningful
uncertainty or defect risk, its expected benefit exceeds its cost, and the
remaining consequences are bounded and reversible enough that proceeding
without review is still reasonable. Examples include bounded credible
alternatives, a new abstraction or dependency, an unfamiliar or unusually
broad area, several subtle evidence or sequencing decisions, removable
complexity, or a long-lived but reversible precedent. State the expected
benefit, expected review cost or burden, and bounded risk of proceeding
without review. If the evidence falls between categories, choose
`recommended` and explain why.

**Not needed** applies only when all of these are true:

- the work is locally bounded and follows an established pattern;
- it is straightforward to reverse;
- it introduces no important architecture, permission, data, public
  interface, external, deployment, operational, compatibility, strategic, or
  sequencing consequence;
- direct focused evidence can establish the result; and
- no consequential assumption, boundary, design, objective, dependency,
  sequence, or proof choice needs independent challenge.

An explicit owner request runs review even when autonomous classification
would be `not needed`. Keep the risk classification and procedural trigger
separate: record `not needed — owner-requested review`, not `required`, unless
a required condition independently exists.

### Construct a bounded outcome and evidence packet

Give one context-isolated reviewer the complete planning result and the
minimum repository evidence needed to test it. The packet must identify:

- the intended outcome and audience, owner decisions, constraints, explicit
  non-goals, and reviewed checkpoint;
- every completed planning artifact or the complete proposed strategic
  recommendation;
- applicable accepted requirements and standards;
- a manifest of relevant implementation, tests, dependencies,
  configuration, documentation, history, and active-work conflict evidence;
- proposed boundaries, dependencies, sequence, write set, state and data
  flow, failure and recovery behavior, rollback or reconsideration triggers,
  proof, and acceptance; and
- the read-only authority, permitted investigation, required output, and
  prohibited writes or scope expansion.

The reviewer may follow directly relevant code, configuration, dependency,
test, history, and documentation references needed to verify a claim. It may
perform targeted current primary-source research when a framework, package,
library, service, protocol, or external behavior materially affects the plan.
It may not inspect the planner conversation or private reasoning, pursue an
unrelated objective, edit the repository, or implement a result.

### Require an outside challenge

Ask the reviewer to assess, in proportion to risk:

- whether the premise and scope solve the right problem and whether doing
  nothing or a smaller outcome is credible;
- coverage of requirements, owner decisions, non-goals, dependencies, and
  acceptance;
- existing solutions, framework built-ins, packages, libraries, services,
  protocols, and build-versus-reuse choices;
- credible alternative architectures, including a minimal route and a more
  durable route when they materially differ;
- architecture, ownership, boundaries, coupling, dependencies, compatibility,
  data and state flow, and sequence or parallelization;
- security, privacy, permissions, distribution, deployment, operations,
  performance, failure, recovery, migration, and rollback;
- implementation feasibility, unnecessary complexity, testing, evidence, and
  whether the proposed proof can establish the claimed result; and
- assumptions, evidence gaps, conflicts, and decisions that still require
  human judgment.

For consequential choices, compare two or three materially distinct routes
when credible alternatives exist. Do not manufacture alternatives when
evidence leaves only one credible route.

### Choose how to run the review

Use one context-isolated, read-only reviewer. Prefer a reviewer more capable
than the planner. In Codex, use `gpt-5.6-sol` with medium reasoning as the
recommended minimum and high reasoning for highly complex, cross-boundary,
high-risk, weak-evidence, security, migration, or costly-to-reverse work. Use
an equivalent advanced reviewer elsewhere.

When model or reasoning selection is unavailable, use the strongest available
isolated reviewer and disclose the limitation. When the planner already uses
the strongest available model, isolation still supplies an outside context;
do not claim model superiority. Same-context self-review may be useful but is
not independent review.

Automatic subagent review and owner-mediated fresh-task review are two ways
to carry the same packet between the governing workflow and an isolated
reviewer. They use the same reviewer authority, analysis, output, and
governing-workflow handling. Only the transport differs.

After classification and packet construction:

1. If the current host can launch a context-isolated reviewer, send it the
   review input packet and receive its read-only output directly.
2. If the host cannot and review is required, prevent readiness, preserve the
   owning workflow's resumable state, and return the manual fresh-review input
   packet and copyable prompt described below. Only an exact governance
   override may waive required review.
3. If the host cannot and review is recommended, offer manual fresh review or
   proceeding without it. Record proceeding as `declined`, not `waived`, and
   state the limitation.
4. Never treat same-context self-review as independent.

`Declined` means the owner chose to proceed without a recommended review;
`waived` means an exact governance override skipped a required review.

For manual fresh review, use two conversation handoff packets rather than a
repository artifact or hidden state:

- The governing workflow produces a self-contained **review input packet**
  containing the complete bounded packet, reviewed checkpoint or complete
  unwritten recommendation, packet manifest, preferred reviewer
  configuration, required analysis and output, and an instruction to inherit
  no planning conversation and make no write.
- The owner starts a fresh task with that packet. The reviewer operates
  read-only in prompt-driven mode with `Phase: None`, verifies the named
  packet and directly relevant evidence, and returns a **review output
  packet** containing its actual model or limitation, reviewed target and
  manifest, findings and evidence, verdict, unresolved human decisions, and
  no dispositions or edits.
- The owner returns the output packet to the paused governing workflow. If
  that context cannot continue, the owner invokes the owning workflow with
  both packets. The governing workflow verifies packet and checkpoint
  identity before continuing.

The consumer skill defines what resumable state it preserves; whether, when,
and at what approval boundary it writes a durable record; and where control
returns.

### Use actionable findings and a clear verdict

For each finding, require:

- one category: `Blocking`, `Should fix`, `Optional`, or `Human judgment`;
- the affected claim, artifact or recommendation, and consequence;
- repository paths, primary sources, or a stated confidence and evidence gap;
  and
- the smallest credible correction or decision needed.

Require one verdict:

- `Ready` — no unresolved material finding;
- `Ready after corrections` — exact bounded corrections are required;
- `Decision required` — owner judgment is needed before readiness; or
- `Reframe required` — the premise, outcome, boundary, or architecture needs
  material replanning.

The workflow responding to feedback evaluates every finding, records
`accept`, `reject`, `defer`, or `pending owner decision`, and explains the
reason. A reviewer label and suggested remedy are advice, not a transfer of
responsibility. The responding workflow resolves evidence and corrections
within its authority and seeks owner input only when the answer requires owner
preference, authority, or acceptance of a consequential trade-off.

Non-actionable Optional advice returned directly by `plan-review` is the one
exception: record response status `not pursued` rather than inventing a
governing disposition. If the owner later asks to pursue it, Update performs
feedback assessment and replaces that response status with its disposition.

### Assess feedback without repeating the review

Use one feedback-assessment procedure after internal review, direct
owner-requested review, or direct owner feedback:

1. Receive the supplied findings, evidence, suggested remedies, verdict, and
   reviewed checkpoint when review ran.
2. Verify only the material claims needed to decide the response. Do not
   repeat the open-ended premise, alternative, architecture, dependency, and
   proof challenge merely to produce a second review.
3. Record `accept`, `reject`, `defer`, or `pending owner decision` separately
   from the reviewer advice.
4. Form the governing recommendation: no change or the smallest exact
   correction set, affected artifacts, implementation consequence,
   validation, acceptance, risk, and re-review effect.
5. Apply a correction only within the responding workflow's existing or
   separately approved authority.

`change-initiate` and `roadmap-develop` apply this procedure internally at
their ordinary review boundaries. Assessment-only `change-update` applies it
to actionable findings from direct `plan-review` and to direct owner feedback
about a complete plan. A direct review result with no actionable feedback
does not invoke Update. This division keeps discovery with the independent
reviewer and correction recommendations with the governing workflow.

### Ask the owner when human judgment is required

Ask for owner input when a review finding exposes a consequential choice that
evidence and existing authority cannot settle. This includes a choice that
can change the objective, scope, architecture, sequence, boundary, risk
treatment, proof, acceptance, external effect, or another material
consequence. Do not ask the owner to decide a factual question the workflow
can resolve through authorized investigation, or to approve an exact
correction already covered by existing authority.

For each owner decision, the governing workflow must present:

- the review finding and the governing workflow's assessment of it;
- the exact question and why its answer changes the planning result;
- the credible options, material trade-offs, and relevant evidence or
  uncertainty;
- the governing workflow's recommendation and reason; and
- what each answer permits, what remains blocked, and what happens if no
  decision is made.

Ask only consequential questions. Closely coupled choices may be presented
together when separating them would be misleading; otherwise ask a focused
question rather than transferring the whole review packet to the owner for
disposition. Record the answer as an owner decision separately from the
reviewer's recommendation, replace `pending owner decision` with the final
disposition, and reconcile only authorized planning artifacts.

After automatic or manual review conducted inside a planning workflow, that
workflow applies this same finding and owner-decision procedure, repeats its
complete quality gate, and follows its normal approval boundary. When direct
`plan-review` routes actionable feedback to Update, Update applies the
feedback-assessment and owner-decision procedures instead; direct-return
results do not reopen a governing workflow. Every unresolved `Blocking` or
`Should fix` finding, and every consequential `Human judgment`, prevents
readiness or approval. `Optional` findings never block readiness by
themselves.

### Preserve or repeat review based on changed surfaces

Compare later feedback or corrections with the reviewed checkpoint and packet:

- feedback incorporated before first review is part of the initial packet;
- editorial or exact correction-only changes with no new consequential choice
  preserve the baseline, and the prior reviewer may check only that exact
  correction;
- a material change to objective, scope, requirements, architecture,
  ownership, interface, state or data flow, dependency or package choice,
  security, migration, compatibility, sequence, distribution, rollback,
  proof, acceptance, or risk makes those surfaces stale and requires a newly
  isolated focused review; and
- a fundamental reframe or several interacting invalidations require a full
  fresh review.

The owning workflow records the comparison, stale surfaces, new reviewer
isolation, dispositions, changed artifacts, re-review scope, result, and
limitations. Do not use a fixed review-loop count.

### Record change-plan review separately

For an OpenSpec change, use
`openspec/changes/<change>/plan-review.md` when review runs, is explicitly
requested, remains pending, is declined, or is waived. Record:

- reviewed checkpoint and packet manifest;
- classification and reasons;
- reviewer isolation, model and reasoning when known, and limitations;
- findings, supporting evidence or confidence, verdict, and dispositions when
  feedback assessment ran, or `not pursued` for direct Optional advice;
- changed artifacts and validation;
- preserved, stale, focused, or full re-review history; and
- final status.

Keep this record advisory. It is not an Apply-required schema artifact,
implementation ledger, parallel requirement source, acceptance record, or
post-execution finding store. Keep `findings.md` for post-execution
`change-review`. For `not needed`, record the classification and reason
concisely in `design.md` or another existing planning artifact and do not
create an empty review file.

For a roadmap, record the concise classification, result, dispositions, and
limitations in the approved roadmap. Use a linked support brief only when the
roadmap standard's support-material test is independently satisfied.
