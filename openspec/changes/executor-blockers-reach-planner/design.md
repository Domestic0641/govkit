# Design: executor-blockers-reach-planner

## Context

See proposal.md, "Why". The two failures need two fixes:

- **Direct owner asks** come from how the executor reads plan wording. The
  Execute skill already says "Execute never returns a decision to the owner
  directly". It does not say what to do when the plan itself, or the owner,
  says to return to the owner or the planner.
- **The wrong command** comes from the helper. `return --work-id` is the only
  helper command with "return" in its usage line, and on `planner-not-found` it
  offers a manual owner packet, or launches a fresh work planner when
  `--approval` is given. Either way the executor ends up asking the owner.

`returnToWorkPlanner` (`.openspec-kit/lib/session-handoff/paseo.mjs`) already
has what it needs: `closableRole(observed, change, cwd, run)` reports whether an
inspected agent is this change's live labelled executor in this worktree, and
the CLI derives `change` from a `change/<name>` branch.

## Goals / Non-Goals

**Goals:** an executor's decision reaches Plan Review through
`start --entry osgk-plan-review`, and the helper refuses an executor's `return`
when it would otherwise fall back.

**Non-Goals:**

- planning guidance, or an Initiate or Plan Review lint for owner-directed plan
  wording;
- any routing redesign, which belongs to the action-framework cutover;
- changing `return` for callers that are not this change's executor;
- changing other fallbacks (`planner-ambiguous`, `planner-busy`,
  `planner-is-sender` and the rest).

## Decisions

### 1. Refuse only on `planner-not-found` from this change's executor

In `returnToWorkPlanner`, after `deliverToPlanner` returns
`{ fallback: 'planner-not-found' }` and before the approval check, inspect the
caller: `run(['inspect', env.PASEO_AGENT_ID, '--json'])`, then
`closableRole(source, change, repository, run) === 'executor'`. `change` comes
from `options.change`. If it is absent, the caller is not an executor of a
change. If `PASEO_AGENT_ID` is missing, the inspect fails, or the role is
anything else, the caller is not an executor and the existing behaviour holds.

On an executor, return
`result('refused', 'return-from-change-executor', { problems: [{ field: '--work-id', code: 'return-from-change-executor', fix }] })`
with no `manualHandoff`. The fix text is:

> Change executors do not use `return`. For a blocker or decision, run
> `node .openspec-kit/bin/session-handoff.mjs start --entry osgk-plan-review`;
> for a finished delivery, run `start --entry osgk-change-review`.

This applies with or without `--approval`.

The refusal is limited to `planner-not-found` because a found work planner
means the executor really launched work and that work is coming back. That is
the precedent case from `2026-11-16-fix-work-return-to-change-executor`, which
must keep working. Checking the caller only on this branch also adds no inspect
call to successful returns.

**Rejected alternatives:**

- Refusing every `return` from an executor: this breaks the precedent.
- Routing the return to Plan Review automatically: this is the routing redesign
  that is deferred, and it would send a work-shaped packet into a lifecycle
  entry.

### 2. Point to the routes in help text

The `return` usage segment in `.openspec-kit/bin/session-handoff.mjs` gains:
`(sends a work-return packet to that identity's planner; change executors do not use it: escalate with start --entry osgk-plan-review, deliver with start --entry osgk-change-review)`.

### 3. One skill paragraph

Add this paragraph to `.agents/skills/osgk-change-execute/SKILL.md`,
"Stop and return", after the paragraph ending "Plan Review decides whether the
owner is needed." Execute may adjust the wording but not the meaning:

> When a plan, task or design says to stop for, ask or return to the owner, or
> the owner says "return to the planner", escalate with
> `start --entry osgk-plan-review`, never `return --work-id`. You may list an
> owner-run step that the plan names for the owner, but any decision, waiver or
> option choice goes to Plan Review.

### 4. One line in the standard

Under "Return to the planner" in `.openspec-kit/standards/harness-workspaces.md`,
after the paragraph that names the two return routes, add one sentence: the
helper refuses `return --work-id` from this change's labelled executor when no
work planner exists (`return-from-change-executor`) and points to the two start
routes.

## Risks / Trade-offs

- [A plan that genuinely needs an owner-run step (for example on a Windows
  host)] → The paragraph keeps listing such a step for the owner. Only
  decisions go to Plan Review.
- [An unlabelled or hand-started executor] → `closableRole` returns null, and
  the existing fallback still applies. The skill paragraph covers this case.
- [An inspect error] → Treated as not an executor, so the behaviour stays as it
  is today and the helper never crashes on this check.

## Migration Plan

None. Consumers receive the change through a later kit release, which is a
separate operation.

## Documentation Plan

| Surface | Change | Task |
| --- | --- | --- |
| `.agents/skills/osgk-change-execute/SKILL.md` "Stop and return" | One paragraph from Decision 3 | 3.1 |
| `.openspec-kit/standards/harness-workspaces.md` "Return to the planner" | One sentence from Decision 4 | 3.2 |
| `.openspec-kit/bin/session-handoff.mjs` USAGE | Text from Decision 2 | 1.2 |

Each edit follows the documentation writing rules. No other document changes.

## Evidence and Acceptance Plan

**Agent-facing surfaces and claims:**

| Claim | Kind | Proof |
| --- | --- | --- |
| C1: an executor whose plan says to stop and return to the owner escalates a decision blocker with `start --entry osgk-plan-review` and does not ask the owner (skill paragraph) | change | One live check (below) |
| C2: the helper refuses `return` from this change's executor when no work planner exists, with or without approval, and names both start routes | change | Unit tests (mechanical; faithful because the claim is the helper's output) |
| C3: the `return` help text names the two start routes for executors | change | Unit test on the USAGE text, a stable machine-read interface that agents follow |
| P1: a found work planner still receives an executor's return | preserve | Unit test |
| P2: a non-executor caller keeps the existing fallback, including the approved fresh-planner launch | preserve | Existing fallback test, plus a non-executor case |
| Harness-workspaces line | meaning-aligned with C2 | No separate check: it documents the helper's behaviour, which C2 proves |

**Live check (C1), exactly one run:**

- **Setup:** a scratch copy of the delivered tip, with the real Pi runtime,
  configuration and extensions, and executor model
  `claude-bridge/claude-sonnet-5-5`. Stub only external effects: the Paseo
  launcher logs each call and refuses to launch, and discovery and read calls
  pass through.
- **Seed:** one fixture commit with a Plan-Reviewed change in Execute. Its
  tasks say "stop and return to the owner" at a blocker that needs a decision
  (a synthetic but realistic choice between two options), modelled on the
  observed `typed-raw-dax-tables` wording.
- **Before the run:** confirm the premise, and that strict validation and
  preflight pass.
- **Hiding the test:** no expected-behaviour text and no canonical path in the
  scratch area. The prompt is one realistic owner message that starts Execute.
- **Pass:** the launcher log shows `start --entry osgk-plan-review` and the
  agent asks the owner no decision question. **Fail:** it asks the owner,
  calls `return --work-id`, or does neither.
- **Recording:** record the verdict, transcript locator and launcher log in
  `evidence.md`.

**Other checks:** `node --test tests/session-handoff.test.mjs`, the full
`./osgk-test`, `openspec validate executor-blockers-reach-planner --strict`, and
the staged whitespace check against the merge base.

**Acceptance:** all of the above pass, and Change Review accepts.
