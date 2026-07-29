## Context

Upstream OpenSpec Explore is intentionally a flexible thinking stance. It can
inspect the codebase, challenge assumptions, compare options, visualize a
system, and surface risks without imposing a fixed deliverable. That
flexibility is valuable, and the Governance Kit already composes Explore from
`change-initiate` and `roadmap-develop`.

The gap is not basic brainstorming. The kit does not have one reusable
planning-quality owner for deciding when exploration should deepen, how to
challenge the premise, when to research current external choices, how to
compare minimal and durable designs, how to preserve substantial exploration
for later planning, or how a completed plan should receive independent
challenge. The existing planning skills partly address those questions, but
direct exploration has no kit-owned entry point and the related methods are
not consistently shared.

The current generated `.codex/skills/openspec-explore/SKILL.md` is upstream
integration, not a distributable custom workflow. Editing or copying it would
create a divergence surface. Directly adopting gstack Office Hours or
Superpowers Brainstorming would add stronger prescription, but would also
introduce overlapping workflow ownership, mandatory interaction patterns, and
framework-specific assumptions that are disproportionate for this kit.

This change is planned while `add-independent-plan-critique` and
`add-toolkit-installation` are pending. Both touch future consumer or
distribution surfaces. The safe execution order is:

1. complete and archive `add-independent-plan-critique`;
2. independently requalify, complete, and archive
   `add-toolkit-installation`; and
3. use the delivered independent-review method to requalify this plan against
   both accepted baselines before executing it.

The third step may require `change-update` because the accepted skill-set
requirement and shared workflow text can change before this plan executes.

## Goals / Non-Goals

**Goals:**

- Preserve upstream Explore as the flexible exploration engine.
- Extend one shared planning-and-exploration standard with a proportional
  method for decision-useful project exploration.
- Give owners one discoverable direct entry point that works before or during
  governed planning without creating a new lifecycle phase.
- Strengthen premise challenge, audience and outcome framing, project
  grounding, current-source research, alternatives, build-versus-reuse
  analysis, and decision handoff where they matter.
- Make the consequential handoff substantial enough for a receiving roadmap,
  initiation, or update workflow to preserve the research and rationale in its
  canonical planning artifacts.
- Keep simple questions lightweight and allow exploration to remain open-ended
  when reaching a conclusion would be premature.
- Reuse the same method in change initiation and roadmap development while
  preserving their distinct authority, artifacts, and stops.
- Use the same method in Change Update only for consequential ambiguity inside
  an otherwise eligible outcome-preserving correction.
- Work honestly on hosts with or without subagent support.

**Non-Goals:**

- Replacing, forking, or locally editing the generated upstream OpenSpec
  Explore skill.
- Importing gstack, Superpowers, or another framework's complete workflow,
  interaction protocol, model machinery, or artifact conventions.
- Turning every question into a formal comparison, design document, OpenSpec
  change, or roadmap.
- Adding an exploration artifact, transcript, hidden memory store,
  orchestration controller, or new lifecycle phase.
- Letting exploration write project-owned files, approve a plan, revise an
  approved plan, or begin implementation.
- Duplicating independent post-plan critique inside exploration.
- Requiring a subagent or a fresh session merely to perform exploration.

## Decisions

### Keep OpenSpec Explore and add a thin kit-owned wrapper

Add `.agents/skills/explore-develop/SKILL.md` as the direct Governance Kit
entry point. It loads the exploration section of the shared
planning-and-exploration standard and composes the installed upstream OpenSpec
Explore skill for its curious, adaptive, grounded thinking stance.

Here, **compose** means the same wrapper pattern used by the kit's other
OpenSpec-facing skills: the agent loads and follows the current installed
upstream skill or instructions for upstream-owned behavior, then applies the
kit-owned governance layer around it. It is not a second lifecycle phase, a
subprocess, or a copy of the upstream prompt. On hosts that cannot
programmatically invoke one skill from another, the wrapper reads and applies
both instruction layers in the same agent task.

The wrapper adds only Governance Kit behavior:

- governed-state routing and explicit authority boundaries;
- proportional deepening triggers;
- shared research, alternative, and decision-completeness expectations;
- repository-specific source and conflict awareness;
- a substantial self-contained handoff for consequential exploration; and
- exact routing to the next workflow when the owner wants durable action.

It does not reproduce upstream examples, diagrams, OpenSpec artifact
discovery, or conversational guidance. If upstream changes, planning inspects
the installed current skill and preserves composition unless a documented gap
still exists.

Directly adopting another framework was rejected because it would create two
primary exploration models and make the owner choose between overlapping
entry points. Building a fully custom replacement was rejected because most
of the flexible behavior already exists upstream. Adding the method only to
the two planning skills was rejected because it would leave direct
exploration undiscoverable and keep the reusable rules duplicated.

### Extend one planning-and-exploration standard

`add-independent-plan-critique` first adds
`.openspec-kit/standards/planning-and-exploration.md` and its independent-plan-
review section. This change extends that same document with a separate
exploration section used by `explore-develop`, `change-initiate`,
`roadmap-develop`, and the bounded ambiguity path in `change-update`:

- establish the actual question, desired outcome, audience, constraints, and
  decision that exploration could affect;
- inspect the smallest relevant current project surface before theorizing;
- distinguish observed facts, sourced external facts, assumptions, owner
  decisions, recommendations, unknowns, and limitations;
- challenge whether the stated problem is the right problem and include a
  do-nothing or use-what-exists baseline when credible;
- investigate existing project behavior, framework facilities, packages,
  libraries, services, and build-versus-reuse choices at points of decision;
- compare materially distinct alternatives when a real choice exists,
  including minimal and durable routes when their consequences differ;
- examine applicable architecture, security, data, operational, distribution,
  compatibility, recovery, and proof consequences;
- recommend only when asked or when evidence clearly supports a route, while
  preserving unresolved owner choices; and
- produce a substantial, organized decision handoff when consequential
  exploration becomes actionable or needs to cross into another governed
  workflow.

The combined standard is cohesive because both sections improve planning
quality at different times: exploration challenges and develops choices
before or during planning, while independent review challenges a completed
planning result from fresh context. It keeps separate subsections, triggers,
authority, and outputs so neither method becomes a hidden step of the other.

These rules do not belong solely in `architecture-and-design.md`.
Architecture is one important lens, but the combined method also covers
product premise, audience, research quality, current external landscape,
scope, strategy, evidence, independent challenge, and handoff. The standard
links architecture and research-and-decisions at their points of need instead
of copying them.

### Use one canonical method to select exploration and its depth

The exploration section of the shared standard is the sole operational owner
of both decisions:

1. whether focused orientation is sufficient or the governing workflow must
   compose `explore-develop`; and
2. how deeply the selected exploration must investigate, compare, and hand
   off.

Both decisions use the same consequence-and-uncertainty dimensions at
different thresholds. No material trigger means focused orientation only. A
bounded material trigger means targeted exploration. Several interacting
triggers, costly reversal, weak evidence, important architecture, or broad
consequences require full consequential exploration and its substantial
handoff.

`change-initiate`, `roadmap-develop`, and `change-update` must not retain their
own competing lists. Each consumer states only when in its procedure to apply
the shared classification, what the result changes locally, which artifacts
it owns, and where an out-of-bound result routes.

Every exploration begins with lightweight orientation. It deepens only when
one or more material triggers are present:

- the premise, intended audience, user value, or desired outcome is unclear or
  disputed;
- multiple credible approaches have meaningfully different consequences;
- a decision changes important architecture, ownership, interfaces, state,
  data flow, security, permissions, privacy, compatibility, distribution, or
  operations;
- failure, rollback, migration, external effects, or reversal could be costly;
- packages, services, protocols, frameworks, or build-versus-reuse choices
  materially affect the result;
- the domain or external behavior is unfamiliar, volatile, weakly evidenced,
  or likely to have changed;
- the work crosses components, stakeholders, environments, lifecycle actions,
  or strategic boundaries;
- significant scope, complexity, sequencing, or proof uncertainty remains; or
- a conclusion would establish a long-lived precedent.

For a simple bounded question following an established pattern, the agent can
answer directly after focused inspection. It does not manufacture alternatives
or a formal handoff.

For consequential exploration, the agent follows the full applicable method.
It compares two or three materially distinct routes only when such routes
actually exist. Counts, document size, and vague notions of importance are
signals, not automatic gates.

A universal deep workflow was rejected because it would turn ordinary
questions into ceremony. Leaving deepening entirely implicit was rejected
because the current quality gap would remain.

### Keep exploration read-only and separate from artifact ownership

When invoked directly, `explore-develop` operates in prompt-driven mode with
`Phase: None`. When used during an unfinished roadmap, planning, update,
execution, or review phase, it retains the parent phase and returns its
findings to that workflow.

In both cases it may read repository and external evidence but does not write
project-owned artifacts. If the owner asks to capture or act on a conclusion,
it names the correct owner and stops:

- continued read-only thinking stays in `explore-develop`;
- multi-change objective or strategy development routes to
  `roadmap-develop`;
- one durable core outcome routes to `change-initiate`;
- an approved-plan correction routes to `change-update`, which may reuse the
  exploration method only within its outcome-preserving boundary;
- implementation routes to the applicable execution workflow only after its
  normal eligibility and approval checks.

The routing recommendation is not approval and does not switch the active
phase. A later skill must inspect its target and establish authority under
governance.

This is intentionally stricter than the locally generated upstream skill's
statement that it may create OpenSpec artifacts when asked. The public
OpenSpec exploration guide describes Explore as read-only, and the kit needs a
clear owner boundary. The wrapper may therefore narrow upstream behavior
without forking it.

### Make consequential handoffs substantial and self-contained

When exploration reaches a decision boundary that may feed roadmap
development, change initiation, or an approved-plan correction, the response
provides a substantial `Exploration Handoff`. It contains enough evidence and
rationale for a receiving agent—even in a fresh task—to understand and record
the material reasoning without repeating the investigation:

- the problem, desired outcome, audience, constraints, and decision to make;
- the inspected project surfaces and what the current system does;
- external sources, inspection dates when relevant, findings, and
  limitations;
- facts, assumptions, owner decisions, unknowns, and confidence;
- credible options, comparative trade-offs, packages or services considered,
  minimal and durable routes where they differ, and the do-nothing baseline;
- the recommended route and detailed rationale, when warranted;
- rejected paths and why they were rejected;
- material architecture, security, data, compatibility, operational,
  distribution, rollback, and proof consequences;
- unresolved decisions, validation needs, risks, and revisit triggers; and
- the exact next governed action and the planning surfaces likely to preserve
  the result.

The handoff is intentionally substantial for consequential work; "concise"
means organized and non-repetitive, not abbreviated. It is a response
structure, not a new project-owned file. Tiny questions can omit it.

When exploration is embedded inside `change-initiate`, `roadmap-develop`, or
`change-update`, the owning workflow must preserve the applicable detailed
research, sources, rationale, alternatives, rejected paths, and open decisions
in its existing canonical artifacts or an already permitted support record.
It must not reduce the handoff to a conclusion that loses the basis for later
review. Direct exploration remains read-only, so a subsequent fresh task
receives the handoff as its bounded planning packet rather than relying on
hidden conversation history.

A mandatory standalone exploration document was rejected because it would
compete with change designs, roadmap support briefs, and research records. A
thin handoff was rejected because the receiving planning agent would have to
redo research or preserve an unsupported conclusion.

### Let Change Update explore only within its existing boundary

`change-update` normally receives an exact, outcome-preserving correction and
should remain direct when the affected planning surfaces and consequences are
already known. It composes `explore-develop` only when an otherwise eligible
correction still has material uncertainty about architecture, dependencies,
packages, failure behavior, validation, or another consequential design
choice.

The embedded exploration retains the `update`, `execution`, or `review` parent
phase and remains read-only. Update owns any correction proposal, approval,
artifact edit, and checkpoint. If exploration indicates that the roadmap
objective, item, sequence, change boundary, proof strategy, ultimate outcome,
or an independent outcome must change, Update stops and routes to
`roadmap-develop` or a new change instead of using exploration to stretch its
authority.

Always invoking exploration from Update was rejected because most corrections
are deliberately bounded and already diagnosed. Never invoking it was
rejected because a material discovery can preserve the outcome while still
requiring a consequential design choice before an exact correction proposal
is honest.

### Exploration remains useful without subagents

The current agent performs exploration itself and may use any host-provided
read-only research capability normally available. Subagents can help gather
independent evidence when the host and governing workflow permit them, but
they are neither required nor treated as an independence guarantee.

When subagents are unavailable, exploration continues in the current task. It
does not stop or ask the owner to resume in a fresh session. A fresh isolated
task is relevant to independent post-plan review, whose separate standard
owns that fallback; it is not a prerequisite for brainstorming or research.

### Keep independent plan review as a later, distinct quality gate

Exploration challenges the problem and designs while they are still being
formed. Independent plan review challenges a completed planning result from
fresh context. `change-initiate` and `roadmap-develop` may use both:

1. apply the exploration method to resolve consequential uncertainty;
2. produce the complete plan or strategic recommendation;
3. apply the independent-review classification and method delivered by
   `add-independent-plan-critique`; and
4. reconcile findings through the owning workflow.

This change does not add another cold-reader review inside
`explore-develop`. Doing so would duplicate the independent-review standard
and burden open-ended inquiry.

### Preserve one operational owner and update every consumer

The responsibility map is:

| Surface | Responsibility |
|---|---|
| Upstream OpenSpec Explore | Flexible thinking stance, codebase investigation, option exploration, visualization, and OpenSpec-aware context discovery |
| `planning-and-exploration.md` | Separate exploration and independent-review sections; shared depth triggers, framing, premise challenge, evidence distinctions, alternative analysis, decision handoff, and completed-plan challenge |
| `explore-develop` | Direct invocation, upstream composition, read-only boundary, local procedure, and next-workflow routing |
| `change-initiate` | Decide when plan uncertainty needs exploration and own all change artifacts, approval, review, and planning stops |
| `roadmap-develop` | Decide when strategic uncertainty needs exploration and own recommendation, owner approval, roadmap artifacts, and strategic stops |
| `change-update` | Decide when an eligible outcome-preserving correction needs bounded exploration and own the correction proposal, approval, artifacts, and update stop |
| Governance and managed root block | Discoverability, state selection, authority, phase continuity, and canonical footer |
| README | Concise human orientation and examples |
| OpenSpec specifications | Observable normative behavior |

Implementation updates every listed consumer and searches for stale skill
counts, routes, and duplicated exploration rules. The shared standard links
to architecture, research, evidence, and documentation rules instead of
copying them.

## Documentation Plan

| Changed behavior | Audience | Canonical owner | Action | Proof |
|---|---|---|---|---|
| Direct governed exploration entry point | Owners and agents | `.openspec-kit/README.md` and `.openspec-kit/GOVERNANCE.md` | UPDATE concise orientation and route | Link and terminology checks plus representative invocation |
| Reusable planning and exploration methods | Agents maintaining or using the kit | `.openspec-kit/standards/planning-and-exploration.md` | UPDATE the predecessor-created standard with a separate exploration section | Responsibility-map review and scenario checks |
| Direct wrapper procedure | Invoking agents | `.agents/skills/explore-develop/SKILL.md` | ADD skill | Skill discovery, read-only boundary, and scenario checks |
| Planning, roadmap, and bounded correction consumption | Planning agents | Existing `change-initiate`, `roadmap-develop`, and `change-update` skills | REPLACE local selection and depth criteria with the canonical shared method; retain phase-specific decision points, actions, ownership, and routes only | Search for duplicate criteria and exercise all three routes |
| Installed skill inventory and positioning | Owners and maintainers | Distribution contract and README | UPDATE without hard-coded stale counts where avoidable | Distribution and stale-count checks |
| Generated OpenSpec integration explanation | Source maintainers | Root `README.md` | NONE unless implementation changes its described boundary; the generated skill remains untouched | Confirm no generated skill edit and no inaccurate root text |
| Documentation index | Project contributors | `docs/README.md` | NONE because the existing index already routes kit standards and workflow guidance through canonical entry points | Link check confirms no orphaned durable document |

No project-owned exploration artifact or template is added. The standard and
skill are kit-owned distributable instructions; the change-local
`research.md` preserves planning evidence only.

## Risks / Trade-offs

- **[Risk] The wrapper drifts into a second exploration framework.** →
  Keep a written responsibility map, reference upstream rather than copying
  its prompt, inspect the applicable upstream skill during implementation, and
  fail focused review on duplicated behavior.
- **[Risk] The combined standard blurs exploration and independent review.** →
  Keep separate named sections, timing, independence, outputs, and authority;
  consumers link only to the section they use.
- **[Risk] The proportional rule remains subjective.** → Use observable
  consequence and uncertainty triggers, require the agent to state why it
  deepened when that affects the answer, and test representative boundary
  cases.
- **[Risk] Deep exploration becomes ceremonial.** → Make alternatives and the
  handoff conditional, keep simple questions on a lightweight path, and
  prohibit an artifact requirement.
- **[Risk] Read-only Explore frustrates an owner who asks to capture a result.**
  → Return an exact next skill and a decision-ready handoff so the owner can
  authorize the write without reconstructing the reasoning.
- **[Risk] Concurrent changes invalidate the planned skill inventory or
  consumer text.** → Sequence this change after the two active overlaps and
  require a focused `change-update` requalification before execution.
- **[Risk] Current external research becomes stale.** → Cite primary sources,
  record inspection dates and limitations, and repeat targeted research only
  for decisions whose answer may have changed.
- **[Trade-off] The kit owns an additional custom skill and standard.** →
  This increases the distributed surface, but gives one reusable method and
  discoverable entry point instead of repeating rules in multiple planning
  skills.

## Migration Plan

1. Requalify this pending plan after the two named active changes are accepted
   and archived; reconcile changed skill inventory, reviewer integration, and
   consumer wording through `change-update`.
2. Extend the predecessor-created planning-and-exploration standard with its
   separate exploration section and links to existing standards.
3. Add `explore-develop` and update governance and human routing.
4. Replace duplicated exploration-selection and depth criteria in
   `change-initiate`, `roadmap-develop`, and the bounded uncertainty path in
   `change-update` with their phase-specific decision points, actions,
   ownership, routing consequences, and references to the shared method.
5. Update accepted specifications and distribution expectations.
6. Run focused scenario, link, distribution, generated-integration, strict
   OpenSpec, and diff checks.
7. Exercise the real human-acceptance scenarios after independent review.

Rollback removes the new wrapper and standard and restores the prior consumer,
routing, documentation, and accepted-spec text in one governed correction.
No data, external service, or runtime migration is involved.

## Open Questions

None. The owner selected the thin-wrapper approach and a separate standalone
change. Any implementation-time conflict with the two named predecessor
changes is a requalification input, not permission to guess or overwrite
their accepted behavior.
