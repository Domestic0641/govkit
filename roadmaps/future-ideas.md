# Future ideas

Ideas here are not approved roadmap commitments. They remain outside the active
sequence until the owner explicitly develops and approves a roadmap objective.
Detailed research and rationale live in the
[`future-ideas support brief`](future-ideas-brief.md).

## Evaluated writing quality for Codex-authored governance documentation

- **Possible value:** Turn recurring owner feedback into a small, testable
  editorial system that improves whether people can understand and act on
  Codex-authored standards, skills, guides, plans, reviews, and handoffs.
- **Why not now:** `add-documentation-management` owns the immediate writing
  corrections and still needs fresh independent review and owner acceptance.
  A benchmark, editorial workflow, linter, or reusable writing skill would be
  a separate multi-change outcome.
- **Reconsider when:** Accepted documentation evidence and several real writing
  tasks show that the bounded rules do not consistently produce clear,
  technically faithful writing.
- **Supporting rationale:** See
  [Evaluated writing quality](future-ideas-brief.md#evaluated-writing-quality-for-codex-authored-governance-documentation).

## Evidence-led CLI assistance for governed workflows

- **Possible value:** Reduce repeated discovery, phase-entry ceremony, and
  wasted context while mechanically detecting target or phase drift without
  replacing owner authority, agent judgment, or the visible governance block.
- **Why not now:** The kit must first be installed, used, and upgraded in a
  real project. Building a controller before inspecting actual sessions would
  automate predicted costs and conflict with the current decision to avoid
  controller and phase-session machinery in V1.
- **Evidence gate:** Before roadmap activation, inspect owner-selected recent
  session records locally and read-only. Measure repeated file reads, commands,
  tokens, elapsed time, target mistakes, and owner interventions; distinguish
  necessary judgment and valuable safety checks from deterministic discovery
  and accidental repetition. Do not commit raw transcripts or add telemetry.
- **Candidate sequence:** First provide one read-only command that qualifies an
  explicit phase target and compiles its verified context. Then, only if the
  evidence still supports it, add a disposable consistency guard that keeps
  the entered phase and target fixed and detects drift.
- **Reconsider when:** Real source-repository and installed-project sessions
  show recurring, measurable overhead that a CLI can remove without choosing a
  target, granting approval, weakening safeguards, or making policy decisions.
- **Supporting rationale:** See
  [Evidence-led CLI assistance](future-ideas-brief.md#evidence-led-cli-assistance-for-governed-workflows).

## Explicit fast workflow for small changes

- **Possible value:** Reduce ceremony for a small, resolved,
  specification-bearing change while preserving a durable plan, independent
  review, bounded correction, and final owner control.
- **Why not now:** It is not required to deliver a working kit that can be
  installed, upgraded, and improved in production repositories. Building it
  before production proof would delay installation and add another skill,
  schema, phase, guide, and distribution exception.
- **Disposition:** `add-change-fast-workflow` was cancelled before
  implementation on 2026-07-27. Its specifications were not synchronized, and
  no completion is claimed. Git preserves the full abandoned plan.
- **Reconsider when:** Several real production-repository changes demonstrate
  repeated material cost in the normal lifecycle without corresponding
  decision, safety, documentation, review, or owner-control value.
- **Supporting rationale:** See
  [Explicit fast workflow](future-ideas-brief.md#explicit-fast-workflow-for-small-changes).
