# Independent plan review and exploration research

## Decision context

The owner authorized a standalone Governance Kit change for proportional
independent review of consequential change plans and roadmap recommendations.
Later feedback added:

- a dedicated planning-review surface distinct from post-execution
  `findings.md`;
- an advanced reviewer, with Codex Sol medium as the recommended minimum and
  high reasoning for highly complex work;
- active challenge of alternative architectures, packages, libraries,
  built-ins, and reuse choices;
- owner-feedback and later `change-update` invalidation rules;
- a direct owner route for reviewing an existing change;
- a copyable fresh-task prompt when no subagent is available; and
- a comparison of upstream OpenSpec Explore with stronger brainstorming
  methods.

The owner also selected the pending `add-toolkit-installation` plan as the
first real-use target, so that change is no longer an execution prerequisite.

## Current project behavior

`change-initiate` creates every Apply-required artifact, performs an internal
complete-plan review, reconciles initial owner feedback directly, validates
strictly, checkpoints the plan, and stops before implementation.

`change-update` owns material corrections after initial planning is terminal.
It can run standalone or be composed inside execution or review, but its
current standalone contract assumes an exact correction is already approved;
it does not provide an assessment-only independent plan-review route.

`roadmap-develop` explores the objective, facts, assumptions, options,
recommendation, minimum sequence, dependencies, conflicts, proof, and proposed
artifact paths, then asks the owner to approve before writing project-owned
roadmap artifacts.

`change-review` is intentionally post-execution. It records implementation
defects in `findings.md`. Reusing that surface for planning defects would make
the lifecycle and evidence ambiguous.

The documentation standard's cold-reader method supplies the useful
independence precedent: a context-isolated read-only specialist, truthful
fallback when isolation is unavailable, advisory output, and responsibility
retained by the governing workflow.

## External plan-review references

### gstack `plan-eng-review`

- **Source:** Garry Tan's
  [`plan-eng-review`](https://github.com/garrytan/gstack/blob/main/plan-eng-review/SKILL.md)
  and its
  [`review-sections`](https://github.com/garrytan/gstack/blob/main/plan-eng-review/sections/review-sections.md),
  inspected 2026-07-29.
- **Scope challenge:** It first asks what existing code already solves the
  problem, what minimum change achieves the goal, whether complexity is
  justified, whether the framework has a built-in, and whether current
  ecosystem practice reveals a better approach.
- **Engineering review:** It covers architecture and component boundaries,
  dependency graph and coupling, data flow and bottlenecks, scaling and single
  points of failure, security, realistic production failures, distribution,
  code organization, error paths, tests, user flows, performance, and
  operational concerns.
- **Outside voice:** Its second-opinion prompt specifically looks for logical
  gaps, unstated assumptions, fundamentally simpler approaches, feasibility
  risks, missing dependencies or sequence, and whether the plan is the right
  thing to build.
- **Model signal:** Its Codex outside voice uses high reasoning. This supports
  using an advanced reasoning model for consequential review rather than a
  low-cost default.
- **Limitation:** The full skill is large, interactive, host-specific, and
  coupled to gstack persistence, telemetry, plan editing, review logs,
  dashboards, and opinionated universal sections. It is a reference, not a
  drop-in dependency.

### gstack `plan-ceo-review`

- **Source:** Garry Tan's
  [`plan-ceo-review`](https://github.com/garrytan/gstack/blob/main/plan-ceo-review/SKILL.md),
  inspected 2026-07-29.
- **Relevant behavior:** It audits current system and product context,
  challenges the premise and scope, considers the longer-term desired state,
  searches the current landscape, and requires two or three materially
  distinct implementation approaches. Its alternatives include a minimal
  route and an ideal architecture with equal consideration.
- **Applicability:** This prevents a technically coherent review from merely
  optimizing the planner's original frame.
- **Limitation:** Its product posture and interaction model are broader than
  the Governance Kit's shared plan-review method.

### Superpowers brainstorming and writing plans

- **Sources:** obra's
  [`brainstorming`](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md)
  and
  [`writing-plans`](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md),
  inspected 2026-07-29.
- **Relevant behavior:** Brainstorming explores project context, asks focused
  questions, proposes two or three approaches with trade-offs, applies YAGNI,
  presents the design incrementally, and obtains user approval. Writing Plans
  checks specification coverage, placeholders, consistency, and executable
  detail.
- **Applicability:** These reinforce alternative generation, user-controlled
  decisions, and coverage checks.
- **Limitation:** Writing Plans' final plan review is self-review rather than
  independent review, and the full Superpowers pipeline has its own artifact
  and execution ownership.

## Alignment decision for the bounded packet

The earlier phrase "give one isolated reviewer a bounded planning packet" was
too easy to interpret as "paste only the completed plan." That would not align
with the useful parts of gstack.

The corrected meaning is:

- bound the authorized outcome, target checkpoint, non-goals, and read-only
  authority;
- include the complete planning result, accepted requirements and standards,
  decisions, evidence, implementation and proof boundaries, and a manifest of
  relevant repository sources;
- let the reviewer follow directly relevant code, dependency, test,
  configuration, documentation, and history references needed to verify plan
  claims;
- permit targeted current primary-source research when a package, framework,
  service, protocol, or external behavior materially affects the design;
- require at least one credible challenger design when a real alternative
  exists, and two or three approaches for consequential choices;
- require evidence or confidence for findings; and
- forbid repository edits, unrelated objectives, and inherited planner
  conversation or private reasoning.

This captures gstack's scope challenge, built-in and landscape search,
architecture, failure, distribution, test, performance, and outside-voice
coverage while preserving the kit's proportionality and singular planning
ownership.

## Durable surface decision

Use `openspec/changes/<change>/plan-review.md` when an independent change-plan
review runs, is owner-requested, remains pending, is declined, or is waived.
It records the reviewed checkpoint, packet manifest, reviewer isolation and
model, findings and evidence, verdict, dispositions, changed artifacts,
re-review history, final status, and limitations.

Do not use `findings.md`; that remains the post-execution review record.
Do not create an empty `plan-review.md` for `not needed`; record that
classification and reason concisely in an existing planning artifact.

For roadmap recommendations, preserve the no-write-before-owner-approval rule.
Keep the pending result in the session or copyable fresh-task prompt, then
record a concise result in the approved roadmap. Use a support brief only when
the combined strategic reasoning independently satisfies the roadmap
standard's support-brief test.

## Model-selection decision

Prefer a reviewer more capable than the planner. For Codex:

- recommend `gpt-5.6-sol` with medium reasoning as the minimum useful
  configuration;
- use high reasoning for highly complex work, several interacting required
  triggers, consequential architecture, security or data migration, several
  credible designs, weak or conflicting evidence, or high reversal cost.

Use an equivalent advanced model elsewhere. If the host cannot control model
or reasoning, use the strongest available reviewer and disclose the
limitation. If the planner already uses the strongest available model,
context isolation still supplies independence; do not falsely claim model
superiority.

## Owner feedback and later correction

Before the first review, initial owner feedback is incorporated directly by
`change-initiate`; review runs on the resulting current plan.

After review:

- editorial or exact correction-only changes that introduce no new
  consequential choice preserve the baseline; a focused correction check may
  be performed by the prior reviewer;
- changes to objective, scope, requirements, architecture, ownership,
  interface, state or data flow, package or dependency choice, security,
  migration, compatibility, sequence, distribution, rollback, proof,
  acceptance, or risk invalidate the affected surfaces and require a fresh
  isolated review;
- a fundamental reframe or several interacting invalidations require a full
  fresh review.

During ordinary initial planning, initiation uses the shared
feedback-assessment procedure and owns reconciliation. For a separately
requested direct plan review, actionable findings flow to assessment-only
`change-update` regardless of whether the complete plan is pending or already
approved. Update forms the governing recommendation but changes nothing until
the owner authorizes an exact correction. Later material plan revisions mark
the old review surface stale and complete required focused or full plan review
before delivery resumes. Post-execution `change-review` remains necessary and
does not substitute for pre-remediation plan review.

## Direct owner-requested review

An explicit owner request runs review even when autonomous classification was
previously `not needed`. The public route is always
`plan-review <change>` for one complete plan and checkpoint. The skill does
not need to infer whether initiation, Update, execution, or review owns the
plan merely to conduct the same advisory assessment.

The reviewer discovers issues openly. Its output contains findings, evidence,
consequences, suggested remedies, and a verdict; the suggested remedy is not a
disposition or exact plan-change decision. `Ready` and non-actionable optional
advice return directly. Blocking, `Should fix`, and human-judgment findings
flow immediately to assessment-only Update; optional advice follows only when
the owner asks to have it assessed.

Update treats that output as feedback. It reuses the review packet, verifies
only material claims that need confirmation, and does not repeat the
open-ended critique. It records `accept`, `reject`, `defer`, or `pending owner
decision`, then produces the governing recommendation, exact affected
artifacts, correction set, proof, and re-review effect. Review and assessment
remain unable to edit planning, readiness, approval, roadmap, implementation,
or delivery state until the owner authorizes an exact option.

This separation also preserves ordinary internal planning review.
`change-initiate` and `roadmap-develop` apply the same reviewer and
feedback-assessment rules at their own approval boundaries and reconcile
within their existing authority. They do not invoke the owner-facing
`plan-review` entry point.

## Manual fresh-review fallback

The governing workflow returns a self-contained review input packet and prompt
for the owner to paste into a fresh task. For a change in the same workspace,
the packet can reference durable artifacts by exact change and checkpoint but
also states the manifest, review boundary, preferred model, analysis, and
output contract. For an unwritten roadmap recommendation, it embeds the
complete recommendation, facts, assumptions, options, evidence, and
limitations.

The fresh task inherits no planning conversation, operates read-only in
prompt-driven mode with `Phase: None`, and returns a structured review output
packet. It makes no disposition or edit. The owner returns that output to the
governing workflow, which verifies packet identity before it records,
dispositions, reconciles, validates, or resumes.

## OpenSpec Explore comparison

### Strengths

The locally generated OpenSpec 1.6.0 Explore skill is intentionally a stance,
not a fixed workflow. It is strong at:

- natural exploratory dialogue without ceremony;
- reading the actual codebase and existing change artifacts;
- mapping architecture, integration points, and hidden complexity;
- comparing options and trade-offs;
- diagrams, risks, unknowns, and spikes;
- use before a change or mid-change; and
- optional handoff into OpenSpec artifacts without implementation.

That flexibility fits OpenSpec's fluid planning philosophy and avoids forcing
startup-product questions onto technical investigations.

### Gaps relative to gstack and Superpowers

Explore does not require:

- an explicit premise challenge or "do nothing" baseline;
- current ecosystem or package research;
- two or three alternatives, including minimal and durable routes;
- systematic build-versus-reuse or framework built-in checks;
- demand, audience, or real-world value questions;
- one-question-at-a-time decision cadence or incremental approval;
- a cold independent second opinion;
- a durable design brief or structured handoff completeness gate; or
- a final coverage check that unresolved assumptions and decisions are
  explicit.

These are deliberate omissions from a conversational stance, but model
quality and the user's prompting determine whether they happen reliably.

The current upstream Explore template also reads project `config.yaml`
context and artifact-specific rules, while this repository's generated 1.6.0
copy predates that addition. Refreshing generated integration belongs to the
normal OpenSpec update path, not a local fork.

There is also an upstream wording inconsistency worth tracking: the current
skill template permits creating OpenSpec artifacts when the user asks, while
the official Explore guide says Explore writes no artifacts. The Governance
Kit should continue enforcing its own active-phase and artifact authority
instead of treating Explore as a planning-write bypass. This is a candidate
upstream clarification, not a reason to fork the generated skill here.

### Recommendation

Do not replace OpenSpec Explore or install a second overlapping exploration
workflow now. Continue composing upstream Explore inside `roadmap-develop` and
`change-initiate`.

The independent-review section established by this change should absorb the
planning gaps most relevant at the approval boundary: premise and scope
challenge, alternative designs, existing/built-in/package reuse, current
primary-source research, feasibility, failure behavior, and proof.

The separate `strengthen-project-exploration` change will extend the same
planning-and-exploration standard with an earlier exploration section and add
the thin Governance Kit wrapper, proportional premise challenge, alternatives,
landscape research, and substantial decision-completeness handoff. Keeping the
sections together gives planning quality one owner while preserving their
different timing, independence, and outputs. Do not edit the generated
`openspec-explore` skill locally.

## Rejected paths

- **Always review every plan:** disproportionate for small maintenance.
- **Use planner self-review as independence:** false evidence.
- **Put planning findings in `findings.md`:** confuses planning with
  post-execution verification.
- **Put every review in `design.md`:** bloats the design and makes review
  history and staleness difficult to inspect.
- **Create an empty review file for every simple plan:** ceremonial.
- **Create a standalone plan-review phase or make every consumer invoke the
  entry-point skill:** rejected because initiation and roadmap development
  already own ordinary internal review and the shared standard owns the
  common method.
- **Add a second public reviewer skill:** rejected because automatic subagent
  and owner-mediated fresh-task review are transports for the same reviewer
  contract, not distinct workflows.
- **Send non-actionable results through Update:** rejected because there is no
  feedback disposition or correction proposal for Update to add.
- **Let assessment apply obvious review corrections:** rejected
  because a direct review request may be informational and does not itself
  authorize remediation.
- **Ask whether the owner is merely curious before running review:** rejected
  because review itself is unambiguous; the useful decision is clearer after
  the findings and exact correction consequences are known.
- **Give the reviewer only the plan text:** misses compatibility, reuse,
  packages, feasibility, and repository reality.
- **Require one exact model everywhere:** not portable across supported hosts.
- **Install gstack or Superpowers wholesale:** imports overlapping lifecycle,
  artifacts, state, and host assumptions.
- **Fork generated OpenSpec Explore:** creates an upstream maintenance burden.
- **Use a fixed re-review count:** invalidation depends on material changes.

## Reconsideration triggers

Reconsider the local method if upstream OpenSpec adds equivalent proportional
independent plan review, if supported hosts expose a stable reviewer API, if
the dedicated plan-review surface proves too heavy in real use, or if repeated
Explore sessions miss premise, alternatives, reuse, or evidence questions
before planning often enough to justify a separate enrichment change.

## Feedback, direction, and human judgment

Owner input has two different effects. Feedback asks the governing agent to
assess an observation, concern, or suggestion and recommend a response.
Direction identifies the correction or result the owner wants and supplies
authority to pursue that bounded result. An agent should not ask the owner to
choose assessment or implementation when the instruction already makes that
choice clear. When material input is ambiguous, the agent should explain the
two interpretations and ask before changing planning or implementation.

This distinction applies both to a complete plan and to a completed
implementation. It preserves the existing review-only boundary: an
independent reviewer always supplies feedback, never direction. It also
preserves governance limits: direction does not authorize an unclear result,
expanded scope, a new important consequence, destructive or external effects,
or risk the owner has not accepted.

A reviewer may identify that a finding appears to require human judgment, but
the governing agent decides whether to request it after focused investigation.
Human judgment is required only when evidence, applicable requirements,
standards, and existing owner decisions do not determine one authorized
response and the remaining choice can materially affect the outcome, scope,
architecture, behavior, permissions, risk treatment, external effects, proof,
acceptance, or another consequential boundary. A factual question the agent
can investigate, a correction determined by an accepted rule, or an in-scope
action already covered by authority is not human judgment.

When the test is met, the governing agent should identify the exact decision,
credible options, material consequences, evidence and uncertainty, its own
recommendation, and what remains blocked without an answer. This makes human
review a property of the governing recommendation rather than a reviewer
label that silently transfers decision responsibility.
