## Context

Upstream OpenSpec Explore is intentionally a flexible thinking stance. It can
inspect the codebase, challenge assumptions, compare options, visualize a
system, and surface risks without imposing a fixed deliverable. That
flexibility is valuable, and the Governance Kit already composes Explore from
`change-initiate` and `roadmap-develop`.

The gap is not basic brainstorming. The kit does not have one reusable owner
for deciding when exploration should deepen, how to challenge the premise,
when to research current external choices, how to compare minimal and durable
designs, or how to make conclusions useful to a later governed action. The
existing planning skills partly address those questions, but direct
exploration has no kit-owned entry point and the method is not consistently
shared.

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
- Add one shared, proportional method for decision-useful project
  exploration.
- Give owners one discoverable direct entry point that works before or during
  governed planning without creating a new lifecycle phase.
- Strengthen premise challenge, audience and outcome framing, project
  grounding, current-source research, alternatives, build-versus-reuse
  analysis, and decision handoff where they matter.
- Keep simple questions lightweight and allow exploration to remain open-ended
  when reaching a conclusion would be premature.
- Reuse the same method in change initiation and roadmap development while
  preserving their distinct authority, artifacts, and stops.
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
entry point. It loads the shared exploration standard and composes the
installed upstream OpenSpec Explore skill for its curious, adaptive, grounded
thinking stance.

The wrapper adds only Governance Kit behavior:

- governed-state routing and explicit authority boundaries;
- proportional deepening triggers;
- shared research, alternative, and decision-completeness expectations;
- repository-specific source and conflict awareness;
- a concise optional handoff; and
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

### Put the cross-cutting method in an exploration-and-framing standard

Add `.openspec-kit/standards/exploration-and-framing.md`. It owns the method
used by `explore-develop`, `change-initiate`, and `roadmap-develop`:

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
- produce a concise decision handoff when the discussion has become actionable
  or needs to cross into another governed workflow.

This does not belong solely in `architecture-and-design.md`. Architecture is
one important lens, but the method also covers product premise, audience,
research quality, current external landscape, scope, strategy, evidence, and
handoff. The exploration standard links the architecture and
research-and-decisions standards at their points of need instead of copying
them.

### Choose exploration depth from consequence and uncertainty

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
- an approved-plan correction routes to `change-update`;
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

### Make the handoff conversational, concise, and optional

When exploration reaches a useful decision boundary, the response includes
only the applicable parts of an `Exploration Handoff`:

- problem, desired outcome, and audience;
- material facts and source limitations;
- assumptions and owner decisions;
- viable options and trade-offs;
- recommendation and rationale, when warranted;
- unresolved questions and revisit triggers; and
- exact next action, if any.

This is a response structure, not a new file or required template. Tiny
questions can omit it. Planning workflows may incorporate the relevant
conclusions into their existing canonical artifacts under their own authority.

A mandatory exploration document was rejected because it would compete with
change designs, roadmap support briefs, and research records. An entirely
unstructured ending was rejected because important decisions and unknowns
would be easy to lose at workflow boundaries.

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
| `exploration-and-framing.md` | Shared depth triggers, framing, premise challenge, evidence distinctions, alternative analysis, decision completeness, and handoff method |
| `explore-develop` | Direct invocation, upstream composition, read-only boundary, local procedure, and next-workflow routing |
| `change-initiate` | Decide when plan uncertainty needs exploration and own all change artifacts, approval, review, and planning stops |
| `roadmap-develop` | Decide when strategic uncertainty needs exploration and own recommendation, owner approval, roadmap artifacts, and strategic stops |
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
| Reusable exploration method | Agents maintaining or using the kit | `.openspec-kit/standards/exploration-and-framing.md` | ADD focused standard | Responsibility-map review and scenario checks |
| Direct wrapper procedure | Invoking agents | `.agents/skills/explore-develop/SKILL.md` | ADD skill | Skill discovery, read-only boundary, and scenario checks |
| Planning and roadmap consumption | Planning agents | Existing `change-initiate` and `roadmap-develop` skills | UPDATE local triggers and references only | Search for duplicate method text and exercise both routes |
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
2. Add the shared standard and its links to existing standards.
3. Add `explore-develop` and update governance and human routing.
4. Replace duplicated exploration procedure in `change-initiate` and
   `roadmap-develop` with local triggers and references to the shared method.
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
