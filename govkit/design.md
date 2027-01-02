# How govkit is built

This document explains govkit: the words it uses, its four milestones, and
where each kind of text goes. What govkit guarantees is stated as the
requirements of its seven capabilities in `capabilities/`, each with
scenarios that show it holds.

It explains and never binds.

## Definitions

- **Owner:** the person who directs the project and whose decisions are its
  only authority.
- **Capability:** one area of what the project does, kept as a short living
  spec in `capabilities/<name>.md`.
- **Requirement:** one plain sentence of what must be true, with concrete
  scenarios that show it holds. It says *what*, never *how*.
- **Change (`change.md`):** the single artifact for a piece of work—starting
  as a queued backlog `# Intent` (with `Depends on` for ordered sequences)
  and growing `# Plan` and `# Delivery` when work begins—paired with one
  append-only `ledger.md`.
- **Finding:** a concrete defect or blocker raised by a review, worker, or
  the owner.
- **Follow-up:** an out-of-scope improvement noticed during work, recorded
  separately and reviewed in batches against the codebase to prefer
  simplifications over one-off additions.
- **Profile:** a `(provider, model, effort)` resolved from the host's
  `~/.config/govkit/model-roles.yaml`. Three difficulty tiers (`low`,
  `medium`, `high`) map planners to `<tier>.planner` and both plan and
  delivery reviewers to `<tier>.reviewer`; a delegated task runs on
  `strong-executor` unless it names another slot.

## The seven capabilities

| Capability | What it governs |
|---|---|
| `authority` | Owner-only authority, hash-bound approvals, always-ask list, direct-change override, and honest waivers. |
| `workflow` | Four milestones, risk/openness/reach ratings, narrow protected surfaces, safe adjacent edits, squash-merge, strategic review before additions, and anti-bloat caps. |
| `review` | Fresh diff+test delivery review, plan review of all but all-low unprotected work, local finding settlement, and pre-release subtraction. |
| `sessions` | Worktree ownership, single-mechanism unattended worker dispatch, watcher wakeups (the watcher tells the planner once; the timed check is the net), concise policy-driven cards, and proportional research. |
| `models` | Host-file model resolution, tier-to-slot mapping, and worker ceiling with stable owner exceptions. |
| `records` | Single `change.md` + `ledger.md`, clean squash history, and optional private `records` remote. |
| `distribution` | Single-command release, install, update, and `update --all` while keeping kit and project files apart. |

## Guiding principles

1. **Deterministic outer shell, autonomous capable inner agent.** Govkit
   owns the hard boundaries—owner approvals, worktree isolation, fast
   mechanical checks and architectural linters, fresh independent diff
   review, and squash-merge. Inside the change worktree, capable agents
   read freely, choose clean implementations, and iterate to green
   without procedural micromanagement.
2. **Two execution paths, one delegation channel, one exit gate.** Work
   runs either **in-context** inside the change worktree (default for
   cohesive 1–3 slice changes and tangled refactors) or **delegated via
   `govkit` / Paseo** (well-specified slices, cross-provider execution,
   unattended multi-slice runs, and all fresh reviews). A planner that
   starts in-context may switch remaining slices to Paseo delegation at
   or below `strong-executor` without asking the owner, as long as the
   approved meaning is unchanged. Native subagents are for quick
   read-only exploration only—never invisible code writers—so 100% of
   delegated code stays Paseo-visible and cost-tracked. Every change
   exits through the same mechanical check and fresh independent
   (ideally cross-provider) delivery review.
3. **Classify slice kinds, not raw models (cheapest-to-converge).**
   Planners tag each slice as `mechanical` (`executor`), `standard`
   (default for delegated slices: `strong-executor`), or `complex`
   (in-context / planner with a one-line reason), rather than
   micro-slicing for weak models. A failed task returns to the planner;
   no stronger model is tried by itself.
4. **Proportional research recorded as distilled design basis.** Read
   the repository directly first and verify existing boundary owners
   before proposing any new surface. Scale external research to `risk`
   and `openness`, and record the distilled design basis inside
   `change.md` (`# Plan`) right next to the decisions it settled.
5. **Mechanical enforcement and continuous subtraction over prose.**
   Prose standards decay under agent velocity. Encode design and test
   invariants as fast, self-remediating structural checks and time
   budgets that are shown (everyday, feature and live test sets),
   and subtract dead abstractions before refactoring or adding features.

## Four milestones

Every governed change progresses through four milestones via `govkit advance <name>`:

1. **Intent (`intent.md`, main session):** Agree what is wanted—as one item
   or an ordered sequence—after strategic triage (bug fixes and
   simplifications fast-track; *additions* earn their complexity). Rate
   `risk`, `openness`, and `reach`. A real design choice is agreed here
   too, as a short `## Design`; if it changes, it is agreed again first.
2. **Plan (`planning.md`, change planner):** Write a concise, testable plan
   from the approved Intent—including an Existing-Surface Check for any
   new surface, a compact Design Basis, and cohesive slices tagged by
   kind (`mechanical`, `standard`, `complex`). If planning reveals a
   needed Intent revision, propose it inline so one owner yes covers
   both. Separate `plan-review.md` runs unless all three ratings are low
   and no protected surface is touched, also for a plan approved before it
   was due. The protected paths are the kit's fixed boundary, and
   `govkit framework gates` shows them. A plan gets one full review and
   one check of the fixes at most before the owner decides; a changed
   Intent starts it again.
3. **Delivered (`execute.md`, `worker.md`, `delivery-review.md`):** Build
   cohesive slices in-context in the change worktree (green checkpoint
   per slice) or delegate `standard`/`mechanical` slices via `govkit` /
   Paseo. Safe adjacent edits auto-continue. A task that changes more
   than Markdown files also has to pass the project's quick check
   (`check.quick`), which is stopped at 10 seconds. Every change is verified
   by a fresh independent (ideally cross-provider) delivery reviewer
   inspecting the real `git diff`, test output, and engineering
   standards (`govkit standard code-design`, `testing`). An unfinished
   task goes back to the same worker when its approach was sound, and the
   reviewer who raised findings checks the fixes once, in code or
   records; the owner decides on what still stops delivery. A finding of
   either review stops work only when it says what goes wrong in ordinary
   use (`govkit rule findings`). When the check of the fixes finds the
   same kind of fault again, the owner is first offered another design or
   the part taken out. After fixes, the delivery check first shows that
   the test named for each one passes with the correction and fails with
   only that correction taken out; the reviewer reads the patch and any
   reason given for having no test. A finding the owner accepts as a
   known limit stops nothing and is shown at acceptance. A changed Intent
   gets a full review by a fresh reviewer.
4. **Accepted (`completion.md`):** Present a plain summary; on the owner's
   one-word yes (or narrow all-low unprotected auto-merge exception),
   apply requirement deltas, squash-merge cleanly onto the default branch,
   and clean up the worktree.

The shape of restructured code is agreed, held and answered for. A
cleanup's Intent names the modules the work ends with and which are
pure, the project's own check keeps I/O out of the pure ones, and the
delivery review answers for each module; a rule not met is fixed or left
with the owner's yes. That compels an answer, not a good one. What
nothing would catch: a false "met" on one owner, deep modules or
sharing, or on a decision left in a module that is allowed to do I/O. No
tool sees these, and nobody checks the reviewer.

## Anti-bloat guardrails

- **Owner-only caps** in protected `govkit/config/gates.yaml`: ≤ 120
  scenarios, ≤ 200 policy lines, ≤ 25 lines per card, and caps on total
  `govkit/bin/` and `tests/` lines fail
  `tests/govkit/complexity-budget.test.mjs`. Each change to `govkit/bin/`
  also has a per-change allowance the owner approves with its Intent or Plan.
- **Three kinds of problem:** before adding a check, command, setting or
  record, state frequency, harm and reversibility; mechanical checks need
  two separate real incidents of a serious, program-detectable problem
  (defaulting to surfacing facts to delivery review), serious judgment
  problems get guidance or review, and nothing is built for rare, cheap,
  reversible problems.
- **Friction is weighed, not alarmed:** a strategic review compares the
  recorded cost, time and rework of recent changes with their scope, and
  removing repeated friction competes with new features.
- **No dual modes or compatibility bridges:** replace and delete together.
- **Shown, not capped:** growth and loosened tests and rules are shown at review and acceptance; any test set still over its budget on a second run is addressed by the agent automatically, or explicitly justified and identified for the owner at acceptance. Exact structure rules belong to each project's own check; the kit has no analyser.

## What the kit does not guarantee

- That a design is optimal—it guarantees the owner approved it and a fresh
  reviewer checked it when risk warrants.
- Coding, testing, and documentation quality—these live in on-demand
  standards (`govkit/standards/`) checked at review, not brittle mechanical
  aborts.
