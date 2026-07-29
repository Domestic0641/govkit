# Planning and exploration

Use this standard when work explores an outcome, creates or corrects a plan,
or independently reviews a completed planning result. Exploration and
independent review are separate methods: exploration helps form a plan;
independent review challenges a completed result before its approval boundary.

## Independently review a completed plan

The workflow that owns the planning result also owns review classification,
the packet, every finding disposition, every artifact edit, validation, and
the final handoff. Independent review is advisory and read-only. It does not
create a phase, approve a plan, authorize delivery, replace human judgment, or
replace post-execution review.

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

**Recommended** applies when no required condition exists but a fresh
challenge has material expected value. Examples include bounded credible
alternatives, a new abstraction or dependency, an unfamiliar or unusually
broad area, several subtle evidence or sequencing decisions, removable
complexity, meaningful uncertainty, or a long-lived but reversible precedent.
If the evidence falls between categories, choose `recommended` and explain
why.

**Not needed** applies only when all of these are true:

- the work is locally bounded and follows an established pattern;
- it is straightforward to reverse;
- it introduces no important architecture, permission, data, public
  interface, external, deployment, operational, compatibility, strategic, or
  sequencing consequence;
- direct focused evidence can establish the result; and
- no consequential assumption, boundary, design, objective, dependency,
  sequence, or proof choice needs independent challenge.

An explicit owner request requires review even when autonomous classification
would be `not needed`.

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

### Select and identify the reviewer truthfully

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

The owning workflow evaluates every finding, records `accept`, `reject`,
`defer`, or `owner decision`, explains the reason, changes only authorized
planning artifacts, and repeats its complete quality gate. Every unresolved
`Blocking` or `Should fix` finding, and every consequential `Human judgment`,
prevents readiness or approval. `Optional` findings never block readiness by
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
- findings, supporting evidence or confidence, verdict, and dispositions;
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

### Continue honestly when isolation is unavailable

When required change-plan review cannot obtain an isolated reviewer, the
owning workflow checkpoints the complete plan with a pending
`plan-review.md`, then returns an exact copyable fresh-task prompt. The prompt
names the owning skill, target and checkpoint, packet manifest, read boundary,
preferred reviewer configuration, review dimensions, required output,
prohibition on inherited conversation and writes, and the later owning
workflow that must dispose findings. Only an exact owner override under the
governance contract may waive required review.

When recommended change-plan review is unavailable, present the fresh-task
route or proceeding without review. Record proceeding as `declined`, not
`waived`, and state the limitation. Never label self-review as independent.
`Declined` means the owner chose to proceed without a recommended review;
`waived` means an exact governance override skipped a required review.

For a required roadmap review, return a self-contained copyable prompt that
embeds the unwritten recommendation, facts, assumptions, options, evidence,
limitations, and packet manifest. Do not create a project-owned artifact
before owner approval. A fresh owner invocation re-establishes
roadmap-development authority, forms findings before revising the
recommendation, and preserves the later owner-approval boundary.

For unavailable recommended roadmap review, return the useful recommendation,
state the limitation, and ask the owner to choose fresh-task review or
proceeding without it. Record the latter truthfully as declining a
recommendation.

## Explore before planning

This section is intentionally reserved. The project currently composes
upstream OpenSpec Explore where its governed workflows require exploration.
Do not treat this heading as a local replacement for upstream Explore or as
authority to write planning artifacts.
