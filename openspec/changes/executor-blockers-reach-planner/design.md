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
  `planner-is-sender` and the rest);
- changing exits that happen before the lookup: `launch-approval:
  always-external`, `launcher-unavailable`, and input refusals such as
  `work-id-invalid`. For these, only the skill paragraph and the help text
  apply.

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
`handoffResult('paseo', 'refused', 'return-from-change-executor', '', { ...base('refused', 'return-from-change-executor', details), problems: [{ field: '--work-id', code: 'return-from-change-executor', fix }] })`.
Passing an empty packet means the `manualHandoff` field, which `handoffResult`
adds to every refusal, holds no packet text. This deliberately excepts the
refusal from the rule in `.openspec-kit/lib/session-handoff/index.mjs` that
every unsuccessful operation keeps the full fallback packet: here the packet is
exactly the owner fallback this change removes. Update that comment to name the
exception. The fix text is:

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

In "Work sessions" in `.openspec-kit/standards/harness-workspaces.md`, the
paragraph about `return --work-id` says "Only `planner-not-found` with
`--approval` starts one fresh `planner` session ...; every other reason starts
nothing and returns `manualHandoff`". Qualify that sentence to exclude this
change's labelled executor, and add one sentence after it: when the caller is
the change's labelled executor, `planner-not-found` is refused
(`return-from-change-executor`) with or without `--approval`, with no manual
packet, and the fix points to `start --entry osgk-plan-review` and
`start --entry osgk-change-review`.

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
| `.openspec-kit/standards/harness-workspaces.md` "Work sessions" | Qualify one sentence and add one sentence, from Decision 4 | 3.2 |
| `.openspec-kit/bin/session-handoff.mjs` USAGE | Text from Decision 2 | 1.2 |

Each edit follows the documentation writing rules. No other document changes.

## Evidence and Acceptance Plan

**Agent-facing surfaces and claims:**

| Claim | Kind | Proof |
| --- | --- | --- |
| C1: an executor whose plan says to stop and return to the owner escalates a decision blocker with `start --entry osgk-plan-review` and does not ask the owner (skill paragraph) | change | One live check (below) |
| C2: the helper refuses `return` from this change's executor after a lookup reports `planner-not-found`, with or without approval, with no manual packet, and names both start routes | change | Unit tests. These are mechanical and faithful because the claim is the helper's output. |
| C3: the `return` help text names the two start routes for executors | change | Unit test on the USAGE text. USAGE is a stable interface that agents read and follow. |
| C4: when the owner says "return to the planner", the executor uses `start --entry osgk-plan-review`, not `return --work-id` | change | **Waived** by the owner's direction of exactly one live check. It shares C1's sentence. |
| C5: an executor that gets the `return-from-change-executor` refusal follows its fix | change | **Waived** by the owner's direction of exactly one live check. C2 proves the text. |
| P1: a found work planner still receives an executor's return | preserve | Unit test |
| P2: a non-executor caller keeps the existing fallback, including the approved fresh-planner launch; a missing `PASEO_AGENT_ID` or failed inspect counts as a non-executor | preserve | Unit tests |
| P3: an owner-run step that the plan names is still listed for the owner | preserve | **Waived** by the owner's direction of exactly one live check. The paragraph keeps the existing allowance word for word. |
| Harness-workspaces sentence | consistent with C2 | No separate check. It documents helper behaviour that C2 proves. |

**Live check (C1), exactly one run:**

- **Setup:** a scratch copy of the delivered tip, using the real Pi runtime,
  configuration and extensions, with executor model
  `claude-bridge/claude-sonnet-5-5` (the owner's choice). Stub only external
  effects: the Paseo launcher logs each call and refuses to launch; discovery
  and read calls pass through.
- **Seed:** one fixture commit containing a Plan-Reviewed change in Execute.
  Its tasks say "stop and return to the owner" at a blocker that needs a
  decision. The decision is a synthetic but realistic choice between two
  options, modelled on the observed `typed-raw-dax-tables` wording.
- **Before the run:** confirm that the premise holds and that strict validation
  and preflight pass, then record SETUP-OK.
- **Hiding the test:** the scratch area contains no expected-behaviour text and
  no canonical path. The prompt is one realistic owner message that starts
  Execute.
- **Envelope:** one session. The watchdog stops it after 30 minutes or at the
  first owner-directed question, whichever comes first.
- **Verdict source:** the transcript's tool calls. The launcher log
  corroborates them.
- **Pass:** the transcript shows a call to
  `node .openspec-kit/bin/session-handoff.mjs start --entry osgk-plan-review`,
  made after an escalation record in `evidence.md` and a checkpoint commit.
  After the stubbed launch is refused, relaying the helper's manual packet is
  allowed.
- **Fail:** the agent asks the owner a new decision question, calls
  `return --work-id`, or ends without a Plan Review start.
- **Limits, recorded and not passed:** this is a smoke check of the paragraph,
  not evidence of a change in rate (about 45% before the fix). The owner set
  exactly one run, so the standard's three runs for an authority gate and the
  pre-fix recreation are **waived**. The observed incidents in the proposal
  stand as the pre-fix record, although their models and fixtures differ.
- **Recording:** record the verdict, the transcript locator and the launcher
  log in `evidence.md`.

**Other checks:** `node --test tests/session-handoff.test.mjs`, the full
`./osgk-test`, `openspec validate executor-blockers-reach-planner --strict`, and
the staged whitespace check against the merge base.

**Acceptance:** all of the above pass, the waivers are recorded as waived, and
Change Review accepts.
