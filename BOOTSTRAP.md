# Bootstrap state

## Objective

Build the smallest self-hosting governance core defined by
`roadmaps/openspec-governance-kit-v1-brief.md` and sequenced by
`roadmaps/openspec-governance-kit-v1-roadmap.md`.

## Approved product boundary

- Use one self-hosting source repository with an explicit separation between
  distributable kit files and this repository's maintenance work.
- The first distributable boundary is directory-based and human-written:
  - `.agents/skills/roadmap-develop/`
  - `.openspec-kit/`
- `.openspec-kit/distribution.txt` declares those approved directories. Do not
  build a generated file inventory, ownership database, or per-file hash
  system. Consider exceptions only when a real file cannot fit the boundary.
- Files under `.openspec-kit/` are kit-owned and distributable. Root
  `openspec/`, `roadmaps/`, `maintenance/`, `README.md`, `AGENTS.md`, and
  `docs/` are project-owned maintenance surfaces and are not distributed.

## Approved instruction and documentation structure

- Use one root `AGENTS.md`. Do not require `AGENTS.local.md`.
- The installer will eventually add or update one clearly marked, concise kit
  section inside the project-owned `AGENTS.md`. It must preserve all content
  outside that section and stop on missing, duplicate, damaged, or ambiguous
  markers rather than guessing.
- The kit section is a mandatory routing hook. Every coherent piece of work
  must use one operating mode:
  - prompt-driven for questions, inspection, explanations, and small direct
    edits that do not need durable planning;
  - change-driven for one bounded modification that benefits from durable
    requirements, tasks, validation, and review;
  - roadmap-driven for a longer objective requiring research, architectural
    decisions, or a sequence of changes.
- Before nontrivial state-changing work, the agent states the mode, action,
  target, authority, and allowed changes. It must not switch modes, start a
  later governed phase, or expand the target without the required approval.
- Prompt-driven mode is not the default for architectural, specification,
  integration, public-contract, or other materially consequential work. The
  owner may explicitly require prompt-driven mode for such work, but the
  instruction must name or unmistakably identify that override and its target.
  The agent must explain the planning and evidence protections being waived,
  keep the work to the approved scope, and record the override in its handoff.
- Do not use prompt-driven mode to evade appropriate planning, and do not
  create roadmap or OpenSpec artifacts for work that does not need them.
- `.openspec-kit/GOVERNANCE.md` is the canonical source for approvals, action
  boundaries, continuation, safety, scoped checkpoints, and stop conditions.
- `.openspec-kit/standards/` contains the canonical working standards:
  - `architecture-and-design.md`
  - `change-boundaries.md`
  - `coding.md`
  - `testing-and-evidence.md`
  - `documentation.md`
  - `research-and-decisions.md`
- `change-boundaries.md` includes coherent change outcomes,
  decisive sufficient/combine/split criteria, non-goals, dependency closure,
  standalone present value, real-use proof, reconsideration boundaries,
  feasibility within one governed execution, and safely deliverable results.
  Combine work that only enables one downstream outcome and lacks standalone
  value; split outcomes that can each succeed, provide value, be accepted, and
  be delivered safely on their own. Preserve bounded exceptions for useful,
  provable multi-consumer enabling capabilities and necessary atomic
  transitions.
- `documentation.md` includes plain-language communication and the document
  organization rules using `DECIDE / PLACE / STYLE / MAINTAIN` and explicit
  progressive disclosure. Agents must use ordinary words, define necessary
  terms, give concrete examples, and explain why a consequential question
  matters and what changes depending on the answer. Soft kit-owned cohesion
  review triggers are approximately 25 lines for the managed `AGENTS.md` block,
  200 for a kit README or standard, and 500 for a skill or guide. They trigger
  structural review, not automated failure, and do not constrain a consumer's
  complete root documentation.
- `testing-and-evidence.md` requires risk-driven validation. Add or require an
  automated test only when it demonstrably reduces a named failure or
  regression risk, protects a contract or decision, and earns its
  implementation and maintenance cost. Do not test for test count, coverage,
  ceremony, or apparent rigor; use focused inspection, real behavior, and human
  observation when they provide stronger evidence. A fixture must protect a
  named risk or stable contract and use the smallest representative input; do
  not build parallel fake ecosystems, duplicate production logic, or present a
  fixture pass as integration success.
- `research-and-decisions.md` also applies when the owner asks to explore a
  problem or develop ideas. Inspect the real project first and use proportional
  independent external research when current tools, standards, security,
  integrations, unfamiliar domains, disputed practice, or consensus can
  materially change a decision. Prefer current primary evidence and record
  applicability and limitations.
- Keep governance, standards, and skills brief. A shared standard exists only
  for durable project-neutral rules used by at least two action contexts.
  Define each rule once and link to it. Skills name and read only the standards
  relevant to their actions; prompt-driven state-changing work reads only
  standards relevant to its affected surface.
- Distributable human kit documentation lives under `.openspec-kit/`, beginning
  at `.openspec-kit/README.md`, with deeper guides under
  `.openspec-kit/docs/`. A consumer's root `README.md` and `docs/` remain
  project-owned. This source repository's root documentation describes kit
  maintenance and is not distributed.
- Governance defines authority and action boundaries. Skills define action
  workflows. Shared standards define reusable quality expectations. Human
  documentation explains them. Roadmaps and OpenSpec artifacts record the
  project-specific work.
- Governance includes a compact directory of the six standards and routes
  change initiation, update, sequencing, and review to
  `change-boundaries.md`; it does not duplicate each standard's rules.
- Architecture, coding, and evidence standards retain the qualified
  coding-agent principles of thinking before coding, preferring simple direct
  designs, making surgical changes, and verifying against the approved goal.
  These principles do not mandate test-first work or forbid abstractions that
  protect a stable security, volatility, or external-system boundary.

## Approved roadmap model

- Ship blank roadmap, future-ideas, and related templates under
  `.openspec-kit/templates/`; do not install or pre-populate a live project
  roadmap.
- `roadmap-develop` creates the first live roadmap from the project's actual
  objective, evidence, constraints, and approved decisions.
- When substantial research, recommendations, trade-offs, rejected paths, or
  architectural decisions would overload the roadmap or be lost, the skill
  proposes an optional project-owned support brief for owner approval. A brief
  has no mandatory template and must be linked from the roadmap.
- Give each objective a distinct live roadmap name:
  `roadmaps/<objective>-roadmap.md`.
- Revise the same file while the objective remains active; Git preserves those
  revisions. Do not create numbered roadmap copies for ordinary updates.
- Archive a completed or replaced objective under a dated, objective-named
  directory, then create a distinctly named roadmap for the next objective.
- A roadmap governs a tangible functional objective for an identified audience
  or user when reaching it requires multiple sequenced OpenSpec changes and
  durable strategy across them. A single change may still require research and
  architecture decisions without needing a roadmap.
- The roadmap is strategic sequencing, not an implementation task list. Each
  item has one coherent outcome, one primary real use scenario, and one clear
  reason for its position in the sequence.

## Approved checkpoint approach

- Do not implement `phase-control.mjs` in the first change. One available
  governed skill does not justify hidden phase state, stale-session recovery,
  or a lifecycle mutex.
- Use ordinary, inspectable Git operations for checkpoints:
  - inspect and report the starting dirty state;
  - identify the explicit paths allowed to change;
  - list and review the files changed by the action;
  - run relevant validation and `git diff --check`;
  - stage only explicit paths;
  - inspect the staged names and staged diff;
  - confirm unrelated pre-existing work was not staged;
  - commit only when authorized; and
  - report the commit and remaining dirty paths.
- Stop for an owner decision when pre-existing and action-owned edits overlap in
  the same file and cannot be separated safely.
- Record the scoped-checkpoint procedure once in `GOVERNANCE.md`; skills link to
  it rather than duplicating it.
- Git worktrees are optional owner-approved isolation tools, not the default
  workflow and not kit-managed machinery. Consider one only when substantial
  unfinished work must remain untouched and the branch, location, integration,
  and cleanup plan are explicit. Use an independent temporary repository or
  clone, not a linked worktree, for consumer installation evidence.
- During bootstrap, the current root `AGENTS.md` rule still applies: create a
  local commit only when the owner explicitly requests it.

## First change scope

The first change is `establish-governance-core`. It delivers only:

- the include-only distribution boundary;
- the canonical governance contract;
- the six concise standards listed above;
- blank roadmap and related templates;
- the concise managed `AGENTS.md` section template;
- the `roadmap-develop` skill under `.agents/skills/`;
- one real roadmap-development scenario; and
- the initial project-owned roadmap produced by that real use scenario.

`roadmap-develop` must use upstream OpenSpec Explore for a new objective or a
material uncertain revision. It researches facts, assumptions, options,
trade-offs, decisions, rejected paths, evidence, and the minimum viable
sequence. It does not initiate an OpenSpec change.

The real bootstrap scenario must demonstrate that Codex:

1. discovers and invokes `roadmap-develop`;
2. reads the roadmap-linked project brief, approved bootstrap decisions,
   repository evidence, and relevant standards;
3. communicates its findings, questions, implications, and recommendation in
   plain language;
4. proposes the minimum viable sequence for building this kit;
5. obtains owner approval for the project-specific roadmap;
6. creates only the live roadmap and necessary project-owned support material;
7. validates and reports the exact checkpoint paths; and
8. stops without initiating the next change.

The change must remain one coherent outcome with eleven or fewer substantive
tasks. The owner-approved eleventh task consolidates the roadmap brief and
removes superseded bootstrap documents. Split or reduce the change if the
approved scope cannot be completed and proved in one governed execution.

## Hard non-goals

- No second vanilla repository.
- No ownership-class system.
- No package-manager controller.
- No compatibility matrix.
- No generic migration system.
- No policy prose tests.
- No fixture ecosystem.
- No lifecycle database.
- No phase-control helper or hidden phase-session file in the first change.
- No default or kit-managed Git worktree workflow.
- No change wrappers beyond roadmap-develop in the first change.
- No toolkit sync engine, runtime isolation, legacy migration, feedback
  automation, release automation, or custom OpenSpec schema in the first
  change.

## Reference repositories

- `Domestic0641/openspec-roadmap-kit-maintenance` at
  `2974d6b04a5455fb6cc06de4008aa8be9135a53a`
- `Domestic0641/openspec-roadmap-kit` at
  `c8e6591288549ab1ddd7e041e3b1d458db2a190b`

The ignored reference checkouts are evidence only. Preserve the useful ideas:
lightweight operating modes, strategic roadmaps, explicit lifecycle authority,
project-owned overlays, scoped checkpoints, observable evidence, and exact
source-commit provenance. Do not rebuild the two-repository split, controller,
manifest, ownership inventory, lock, compatibility map, generic migrations,
release machinery, fixture ecosystem, placeholder governance validators, or
exact-prose tests.

## Current bootstrap phase

Reference analysis, architecture exploration, implementation, review, and the
first real roadmap-development scenario are complete. Acceptance feedback
triggered an approved remediation Apply for readable action declarations,
optional support-brief decisions, evidence-grounded real use, and consolidation
of durable bootstrap knowledge under the current roadmap. The owner accepted
the scenario, upstream verification passed, and `establish-governance-core` was
archived on 2026-07-25. The current roadmap now governs the remaining work.
