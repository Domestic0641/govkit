## Why

The Governance Kit composes upstream OpenSpec Explore, but its two planning
workflows currently carry most of the kit-specific exploration method
themselves and there is no direct governed exploration entry point. This makes
the quality of premise challenge, alternative design, current-source research,
and decision handoff depend too heavily on the invoking agent, while adopting
a second complete brainstorming framework would duplicate OpenSpec and add
unnecessary ceremony.

This standalone, change-driven improvement keeps upstream OpenSpec Explore as
the flexible thinking engine and adds only the reusable governance needed to
make project exploration more consistently decision-useful.

**Roadmap:** None — change-driven.

## What Changes

- Extend the shared planning-and-exploration standard established by
  `add-independent-plan-critique` with a separate exploration section. That
  section defines a proportional method for grounding a question, challenging
  its premise, separating facts from assumptions, investigating current
  project and primary-source evidence, comparing credible alternatives, and
  handing off decisions and unknowns.
- Add a thin distributed `explore-develop` skill as the Governance Kit's
  primary direct exploration entry point. It composes the installed upstream
  OpenSpec Explore skill instead of copying or locally modifying it.
- Keep simple inquiries conversational and lightweight. Deepen exploration
  only when architecture, security, permissions, data, public interfaces,
  external effects, costly reversal, unfamiliar or volatile dependencies,
  strategic consequences, meaningful uncertainty, or materially different
  alternatives justify the work.
- Require consequential technical exploration to examine the current system,
  existing project patterns, framework facilities, packages, libraries,
  services, and build-versus-reuse choices, including minimal and more durable
  designs when both are credible.
- Keep `explore-develop` read-only and outside a lifecycle phase. It may
  investigate before or during governed work, but it does not write project
  artifacts, initiate a change, revise a plan, or silently switch phases.
- Give consequential exploration a substantial, self-contained conversation
  handoff that preserves the problem and audience, detailed research and
  sources, facts and limitations, assumptions, viable options and trade-offs,
  rationale, rejected paths, recommendation when warranted, open decisions,
  and the exact next governed action. The handoff must be sufficient for
  `roadmap-develop`, `change-initiate`, or `change-update` to record the
  relevant reasoning in its canonical planning artifacts without reconstructing
  the exploration.
- Make `change-initiate` and `roadmap-develop` consume the shared method when
  material uncertainty can change a plan or strategy. Make `change-update`
  consume it only when an outcome-preserving correction has unresolved
  consequential design uncertainty. Each workflow retains its existing
  artifact, approval, and stop boundaries.
- Replace the detailed exploration-selection and depth criteria currently
  embedded in consumer skills with the shared standard's canonical criteria.
  Consumers keep only their local decision point, phase-specific action,
  artifact responsibility, and routing consequence.
- Update governance routing, human orientation, and the distributable skill
  contract so `explore-develop` is discoverable as a read-only-first governed
  support skill rather than a seventh lifecycle phase.

## Capabilities

### New Capabilities

- `project-exploration`: Define proportional, grounded, read-only exploration,
  its upstream OpenSpec composition boundary, decision-quality method, and
  governed handoff behavior.

### Modified Capabilities

- `change-initiation`: Use the shared exploration method, through the
  kit-owned wrapper, when consequential uncertainty can change an OpenSpec
  plan.
- `roadmap-development`: Use the shared exploration method, through the
  kit-owned wrapper, for new objectives and consequential strategic
  ambiguity.
- `change-update`: Use the shared exploration method only to resolve material
  ambiguity inside an otherwise eligible outcome-preserving correction, and
  stop when exploration exposes a strategy, boundary, or independent-outcome
  change.
- `governed-work`: Route direct exploration through a read-only-first governed
  skill while preserving `Phase: None`, parent-phase continuity, and explicit
  authority for any later write.
- `distribution-boundary`: Add `explore-develop` to the canonical distributed
  skill set and distinguish it from phase-entering lifecycle skills.

## Impact

- Shared method:
  extend `.openspec-kit/standards/planning-and-exploration.md`, initially
  established by `add-independent-plan-critique`, rather than adding a second
  planning-quality standard.
- New wrapper:
  `.agents/skills/explore-develop/SKILL.md`.
- Consumer workflows:
  `.agents/skills/change-initiate/SKILL.md` and
  `.agents/skills/roadmap-develop/SKILL.md`, plus the bounded correction path
  in `.agents/skills/change-update/SKILL.md`.
- Routing and orientation:
  `.openspec-kit/GOVERNANCE.md`, the managed agent entry point, and
  `.openspec-kit/README.md`.
- Accepted contracts:
  `openspec/specs/project-exploration/spec.md`,
  `openspec/specs/change-initiation/spec.md`,
  `openspec/specs/roadmap-development/spec.md`,
  `openspec/specs/change-update/spec.md`,
  `openspec/specs/governed-work/spec.md`, and
  `openspec/specs/distribution-boundary/spec.md`.
- No local edit to generated `.codex/skills/openspec-explore/SKILL.md`, no
  imported gstack or Superpowers workflow, no orchestration controller, and no
  new project-owned exploration artifact are introduced.
- Implementation overlaps active changes that also revise shared workflows and
  distribution contracts. Execute `add-independent-plan-critique` first so
  this plan can be independently requalified, then complete
  `add-toolkit-installation`, and requalify this change against both accepted
  baselines before execution.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: The change remains a valid, apply-ready OpenSpec plan

- **Check:** Run
  `openspec validate strengthen-project-exploration --strict`.
- **Expected result:** Strict validation passes with coherent proposal,
  requirements, design, tasks, and evidence obligations.

#### Automated Evidence 2: The wrapper composes rather than forks upstream exploration

- **Check:** Inspect the implementation diff and run focused link,
  distribution-boundary, responsibility-map, and generated-skill checks plus
  `git diff --check`.
- **Expected result:** The shared standard owns the reusable method;
  `explore-develop` delegates flexible exploration to the installed upstream
  skill; planning workflows retain their existing authority; and no generated
  OpenSpec skill or unrelated workflow is duplicated or modified.

#### Automated Evidence 3: Exploration depth and handoff are proportional

- **Check:** Exercise representative read-only scenarios covering a simple
  established-pattern question, a vague product idea, a consequential
  architecture or package decision, an unfamiliar current external
  dependency, and exploration during an unfinished planning phase.
- **Expected result:** Simple work stays lightweight; consequential work
  challenges the premise, investigates relevant evidence, compares materially
  distinct options, states limitations, and produces a self-contained handoff
  with enough research and rationale for downstream planning; embedded
  exploration preserves the parent phase; and every route stops before an
  unauthorized write or lifecycle transition.

#### Automated Evidence 4: Capture requests route to the correct owner

- **Check:** Exercise requests to keep exploring, develop a multi-change
  strategy, create one durable change, revise an approved plan with and
  without consequential ambiguity, and implement.
- **Expected result:** `explore-develop` remains read-only and recommends the
  exact applicable governed skill without writing an artifact or treating the
  recommendation as approval; Update explores only within an eligible
  outcome-preserving correction and stops for changed strategy or outcome.

### Human Acceptance

#### Human Acceptance 1: The primary exploration entry point improves a real decision

- **Observation or decision:** Use `explore-develop` on one real repository
  question with meaningful technical or strategic uncertainty and judge the
  resulting premise challenge, project grounding, alternatives, trade-offs,
  recommendation, unresolved decisions, and self-contained handoff into the
  applicable planning workflow.
- **Expected result:** The owner finds the exploration more decision-useful
  than an unstructured discussion; the receiving planning workflow can
  preserve the material research and rationale without repeating the
  investigation; and simple exploration still avoids heavyweight ceremony.
- **Timing:** After independent review

#### Human Acceptance 2: The lightweight path and authority boundary remain clear

- **Observation or decision:** Use `explore-develop` on one simple question
  and request that one consequential conclusion be captured.
- **Expected result:** The simple inquiry remains concise, while the capture
  request names the right next skill and waits for explicit authority rather
  than editing project-owned artifacts.
- **Timing:** After independent review
