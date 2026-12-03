# Shared planning artifacts (draft, 2026-10-19)

Records the owner's direction of 2026-10-19. Decided items say so; the rest
is a recommendation.

## One start, three destinations (decided)

Change Initiate, Improvement Capture and Roadmap Develop begin the same way:
frame the objective, then research. They differ in what follows:

| Destination | What follows the objective and research | Where the files live |
|---|---|---|
| Change | an approved solution and an OpenSpec plan | `openspec/changes/<name>/` in the change's worktree |
| Improvement | an advisory recommendation; no authority | `improvements/<class>/<slug>/` in the owning repository |
| Roadmap | a sequence of outcomes | the roadmap and its support brief |

The owner picks the destination at a stop after the objective (or after
research). Until then the files sit in the worktree created at the start, so
nothing is lost. A change does not pass through an improvement packet first:
capture is its own governed sequence (branch, commit, integration,
publication, cleanup), and a packet can carry a proposal to another
repository, which a change can't.

## The artifacts

| File | Part | Written by | When |
|---|---|---|---|
| `objective.md` | | planner | at Approval 1 |
| `research.md` | Plan | planner | when the plan is settled (owner approval only if it has a cost or effects) |
| `research.md` | Report | the research agent (decided) | as each question is answered |

**`objective.md`** holds the objective and who it affects; the definition of
done; measures of success; essentials and non-goals; origin, duplicates and
roadmap fit.

**`research.md` is one file in two parts (decided), used like the task
ledger.** The planner writes the Plan: what must be learned and why, as
numbered questions, each with its sources (repository, external,
experiment), depth and stop condition, plus whether it runs here or in a
fresh research session. The research agent writes the Report: an answer under
each question's number (findings, evidence, limits), then credible
alternatives, a recommendation, and anything not done and why. A question is
open until its answer is in the Report, the way a task is open until it is
ticked. A further round adds questions to the Plan and answers to the Report.
A small change may need one line in each part.

**Improvement packets use the same two files (agreed)**, plus the advisory
recommendation, in place of today's single `improvement.md` sections.

## How the files fit OpenSpec (decided: no schema fork)

`objective.md` and `research.md` become kit-owned files in the change folder,
alongside the schema's artifacts. The kit already does this with
`evidence.md`, `findings.md` and `plan-review.md`: OpenSpec ignores them, they
move with the change on archive, and the kit's own checks read them. The
proposal keeps OpenSpec's sections, and its Why points to `objective.md`.

Forking the schema (`openspec schema fork spec-driven`) was considered:

- **What it involves:** copy `spec-driven` into `openspec/schemas/<name>/`,
  add the two artifacts and their templates, set `schema:` in
  `openspec/config.yaml`, and validate with `openspec schema validate`.
  Existing changes keep their schema.
- **Benefit:** OpenSpec would list the two files in its status and
  instructions and enforce their order (no proposal before an objective).
- **Costs:**
  - The schema commands still print "Schema commands are experimental and may
    change" in 1.14.3, the latest release (2026-10-17). The documentation
    presents schemas as a supported customization.
  - A fork stops receiving upstream improvements; every OpenSpec upgrade means
    re-forking and porting the differences. The kit has just completed a
    major upgrade (1.8 to 1.14.1).
  - The kit distributes to other projects, so the fork would have to be
    installed in each one and selected in `openspec/config.yaml`, which the
    project owns.
  - It reverses an accepted kit decision. The change-initiation spec says
    initiation "SHALL NOT require a fork of the upstream `spec-driven` schema
    solely to add this governance section" (owner, 2026-07-26), and the kit's
    OpenSpec integration doc says the project selects `spec-driven`. Kit
    tooling also names `spec-driven` and `proposal.md` directly.
  - It helps only changes; improvement packets and roadmaps live outside
    OpenSpec, so the shared templates must be kit-owned anyway.
  - OpenSpec has no optional artifacts (only specs can be skipped).

The benefit is enforcement OpenSpec would add; the kit's readiness check reads
the content of these files anyway. Kit-owned files give the same shared shape
without the costs.

## Decided

- No schema fork (owner, 2026-10-19).
