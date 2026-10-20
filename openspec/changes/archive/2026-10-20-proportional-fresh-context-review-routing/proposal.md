# Proposal

## Why

One review can take two new sessions today. After Execute, Change Review moves
to a fresh planner session, and that session then starts a separate read-only
Stage 1 reviewer (`pi-reviewer`). Plan Review starts the same kind of reviewer
from the planner's session, and Stage 2 returns to the author's context. The
routing is restated across specifications, standards, skills and helper code,
so agents get it wrong. In the incident behind this change, a Change Review
session launched to review a delivery stopped to ask for approval to start a
second session for the same Stage 1.

[Roadmap item 3b](../../../../roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md#3-agent-profiles-review-independence-and-escalation)
asks for proportional review routing, delivered ahead of the rest of item 3.

## What Changes

**Outcome.** Plan Review and Change Review follow item 3b. Each review takes at
most one session launch, so one approval covers the whole review, and the
launches the placement chart requires stop only when `launch-approval` says so.

- **Rules.** The seven published 3b rules, with rule 4 clarified by the owner:
  1. **No returning to old sessions.** Each session works from the repository
     and its handoff. A reference to an earlier session log is the exception.
  2. **Reviews are proportional, by the placement chart.** A new or large
     review runs in one fresh session that does both Stage 1 and Stage 2. No
     session starts a separate reviewer and waits for its result.
  3. **Plan Review fixes are written where the review ran.** In a same-context
     review the planner writes them. In a fresh review the review session runs
     Change Update. The fix is re-reviewed by the chart.
  4. **Implementation fixes go back to execution, never to the review
     session.** An implementation fix is anything delivered that does not
     match the plan: code, configuration, documentation, tests, evidence or
     any other output. Code is one example. After a same-context review the
     fix stays in the same Execute context; after a fresh review it goes to a
     new Execute context. A stronger model does not make the review session
     the implementer.
  5. **Planning problems found in Change Review.** A fresh review session
     writes the Change Update itself. A same-context review inside Execute
     records the problem and sends it, by reference, to a fresh planning
     session, which alone decides and fixes it. The implementer never edits
     the plan its delivery is judged against. If Execute meets the plan's
     intent by a different method, it records the difference in `evidence.md`
     and Change Review decides; the plan changes only when the meaningful
     outcome changes (owner decision in Plan Review Round 2).
  6. **Owner-requested reviews follow coverage.** A general review of the
     whole plan or the whole implementation starts a fresh session. A question
     about one area is assessed in the current context by the chart.
  7. **Owner feedback goes straight to Stage 2 in the current session.** A
     planning issue raised during execution follows rule 5's same-context
     route.
- **Placement chart.** Coverage and rigor together decide where a review runs:

  | Coverage ↓ / Rigor → | Verification | Focused | Deep | Adversarial |
  | --- | --- | --- | --- | --- |
  | New or effectively new | Fresh | Fresh | Fresh | Fresh |
  | Bounded | Same context | Same context | Fresh | Fresh |
  | Unbounded | Stop and rescope | Stop | Stop | Stop |

- **All 16 roadmap scenarios** become specification scenarios
  ([design § Scenario map](design.md#scenario-map)).
- **Approvals.** A launch the owner asks for is approved by that request. A
  launch the chart or a fix route requires, without an owner request, is
  approved only by `launch-approval`. Under `ask-on-escalation` (the Kit default) it launches
  with no stop and only an escalation asks; under `always-ask` it asks once
  for a yes; under `always-external` the agent returns the packet. Authority
  stops (protected meaning, acceptance, publication) do not change. A fix
  launch also needs authority for the fix that is already approved.
- **One fresh review session per review.** The fresh review session is an
  ordinary lifecycle session that runs both stages. **BREAKING:** the contained
  read-only reviewer path is removed: `session-handoff.mjs start --kind
  plan|change`, the `pi-reviewer` profile and its result contract, and the
  `Isolated Stage 1 reviewer` choice in `design.md`.
- **New policy standard** `.openspec-kit/standards/context-and-handoffs.md` is
  the only owner of when a fresh context is needed: the chart, the rules, the
  scenarios, who writes fixes and what each handoff carries.
  `harness-workspaces.md` and `operations-and-handoffs.md` keep only launch
  mechanics; other standards and skills link to the policy.
- **Interim model mapping (owner-approved deviation from the roadmap).** In
  `.openspec-kit/config/model-roles.yaml`, `osgk-plan-review` moves to the
  existing `plan-reviewer` role (`claude-bridge/claude-opus-5-5`, medium), and
  the `stage-1-plan-review` and `stage-1-change-review` keys are removed. The
  roadmap says 3b leaves `model-roles.yaml` alone; the owner approved this
  two-line deviation so fresh Plan Review runs on Opus 5.5 medium now. The
  profile restructure stays in 3c.
- **Helper chart lookup.** `session-handoff.mjs start --entry
  osgk-plan-review|osgk-change-review` takes `--coverage` and `--rigor`,
  records the placement in the packet and result, and refuses a launch the
  chart does not call for. Judging coverage and rigor stays with the agent.
  No CLI transition action is built.

## Non-goals

- Roadmap Develop and Improvement Capture reviews, External Advisory, the
  definitions of coverage and rigor, the convergence limit, `launch-approval`
  values, and every authority boundary.
- Items 3a, 3c (profiles, plan-named agents, overlays) and 3d (`never-ask`,
  runtime escalation); item 4 transition actions.
- Session creation mechanics (`launch.mjs`, `paseo.mjs` launch path), which
  item 2 replaces.
- Roadmap, improvement-packet and roadmap `review.md` edits.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-review`: placement chart, one fresh review session running both
  stages, fix ownership, owner requests and feedback; contained reviewer
  requirements removed.
- `governed-work`: no return to old sessions, placement launches and
  `launch-approval`, chart enforcement by the helper, the policy owner, model
  roles without Stage 1 keys; planner-session routing removed.
- `plan-review`: fresh Plan Review by the chart; isolated-dispatch
  requirements removed.
- `change-review`: fresh Change Review by the chart; isolated-dispatch
  requirements removed.
- `change-execution`: Execute runs Change Review Preflight placement and
  launches the fresh review; it never edits the plan and records other
  methods in evidence.
- `change-initiation`: Initiate runs Plan Review Preflight placement and
  launches the fresh review.
- `change-update`: Update runs only in the review session that confirmed the
  correction, never in Execute; post-execution corrections continue through
  a new Execute context.
- `openspec-runtime-integration`: `pi-reviewer` scenarios retired.

`roadmap-development` is unchanged; see
[design § Specification impact](design.md#specification-impact).

## Impact

- **Standards:** new `context-and-handoffs.md`; `harness-workspaces.md`,
  `review-and-response.md`, `isolated-agent-profiles.md`,
  `operations-and-handoffs.md`, `planning-and-exploration.md`; the standards
  index in `workflow-rules.md`.
- **Skills:** `osgk-plan-review`, `osgk-change-review`, `osgk-change-execute`,
  `osgk-change-initiate`, `osgk-change-update`, `osgk-manage-documentation`;
  `osgk-roadmap-develop` link check only.
- **Code and tests:** `.openspec-kit/bin/session-handoff.mjs`,
  `.openspec-kit/lib/session-handoff/{index,profiles,paseo}.mjs`, removal of
  `review.mjs` (and `snapshot.mjs` if nothing else imports it),
  `.openspec-kit/config/model-roles.yaml`, `tests/session-handoff.test.mjs`.
- **Docs:** `.openspec-kit/README.md`, `.openspec-kit/pi/package/README.md`,
  `.openspec-kit/docs/install-or-upgrade.md`,
  `.openspec-kit/docs/governance-confirmation.md`,
  `.openspec-kit/docs/pi-integration-agent.md`,
  `.openspec-kit/docs/openspec-integration.md`,
  `.openspec-kit/docs/documentation-management.md`, `docs/README.md`,
  `docs/testing.md`.
- **Projects:** a project overlay that maps `stage-1-*` keys keeps loading but
  the keys select nothing; the upgrade note says so. Per-host `pi-reviewer`
  Paseo profiles become unused and are left to the owner.

## Origin and planning authority

Origin: [roadmap item 3b](../../../../roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md#3-agent-profiles-review-independence-and-escalation),
stable after its fresh review at `117ff109`, published to `main` in `d6265c5f`,
read at default `main` `03251620`. Item status is informational. 3b depends
only on item 1, which is archived
(`2026-10-16-configurable-recoverable-session-handoffs`).

Packet scan at `03251620` (active packets under `improvements/`):

- Used as support only, unchanged: `require-minimal-live-behaviour-checks`
  (minimal live behaviour checks, applied in the Evidence and Acceptance Plan)
  and `documentation-family-authoring-in-planning` (one owner per rule set,
  applied to the new policy standard). Neither is adopted or archived by this
  change.
- Unrelated, unchanged: `add-bounded-cheap-classifier`,
  `cross-platform-line-endings`, `optimize-harness-context-compaction` (it
  mentions the contained reviewer only as background),
  `windows-paseo-workspaces-and-session-handoffs` (Windows support for the
  same helper; it should account for the removed `--kind` path when used).

Overlap: of the unmerged branches, only
`resume-completion-after-unrehearsed-archive` touches Kit files, and none of
them are in this change's scope.

Source session: owner planning in Pi session
`01a147ba-7e14-7241-bc03-aff8b30f5164` (Paseo agent `af53d726`). The owner
confirmed the protected meaning above with "Yes", after clarifying rule 4
("any implementation detail which was done incorrectly … could be code, but
it could be any number of things"), asking that context shifts stop only as
the approval setting prescribes, choosing Opus 5.5 medium for fresh Plan
Review, asking for more live checks, and choosing to keep 3b and 3c separate
("Okay, I guess keep them separate"). The owner then approved the workspace
and this continuation: "Yes; Please fast forward main and initiate the
change." Authoring runs in Paseo workspace `wks_f0b367bb019e2f19`.

- **Scope:** first complete plan for the outcome above.
- **Authority:** the owner's confirmation of the planning meaning.
- **Intended mutation surfaces:** this change's `proposal.md`, `design.md`,
  `tasks.md` and `specs/**/spec.md`.
- **Excluded authority:** execution, acceptance, completion, publication,
  roadmap writes, packet changes.
- **Authorized sequence:** workspace and branch from `main@03251620` →
  first-plan authoring in this continuation session → validation →
  `initiate:` checkpoint → automatic Plan Review Preflight.
- **Publication policy:** `balanced`, already recorded in root `AGENTS.md`.
- **This change's own reviews** run under today's routing, because the new
  routing is not delivered yet.

## Smallest complete outcome

- **Outcome baseline:** fix only the double launch in Change Review. Rejected:
  the owner set all of 3b as the outcome.
- **Plan baseline:** edit only the skills. Rejected: the specifications are
  protected meaning, and the `--kind` path lives in helper code.
- **Complexity kept:** the policy standard (owner direction; gives the rules
  one owner), the helper and test changes (the code implements the path being
  removed), the chart lookup (makes placement testable and reusable by 4b),
  and the live checks (owner request).
- **Routed out:** profiles and plan-named agents to 3c; `never-ask` to 3d;
  moving the roadmap `review.md` into history to a later Roadmap Develop.

## Evidence and Acceptance Plan

Kept short here; the full method, setup, recovery terms and per-check pass
conditions are in [design § Evidence design](design.md#evidence-design).

### Automated Evidence 1: Structure and specifications validate

`openspec validate proportional-fresh-context-review-routing --strict`, the
action-catalog generator `--check`, the archive-applicability rehearsal
(`openspec-archive-rehearsal.mjs --target-ref main`, status `passed`), link
checks on every touched Markdown file and every file linking a renamed or
removed anchor, and `git diff --check` all pass.

### Automated Evidence 2: Helper tests cover the new launch rules

`node --test tests/session-handoff.test.mjs` passes, with tests for the chart
lookup (every cell), the removed `--kind` path, the placement approval source
under each `launch-approval` value, the interim model mapping and a packet
that promises no return to a source session.

### Automated Evidence 3: No old routing remains

A text check over the Kit, skill and doc files this change edits finds no
`--kind plan|change`, `pi-reviewer` routing, `stage-1-*-review` key, "fresh
planner session" continuation of a review, or contained Stage 1 dispatch,
except in the upgrade note. Excluded by name: accepted specs under
`openspec/specs/` (they change at archive, proved by the rehearsal in
Automated Evidence 1), roadmaps, improvement packets, and archived history.

### Manual Check 1: Agents route reviews by the chart (live checks L1–L12)

Thirteen runs in disposable clones with a stub `paseo` that records launches.
They cover scenarios 1–14, 16 and 17 directly or through follow-ups, and the
approval behaviour under all three `launch-approval` values. Each scenario
runs once, so the results show the cases work, not how reliably.

### Later Observation 1: Real-world routing

The first governed change after this one is integrated should take one launch
per review and follow the chart. That is recorded as a later observation and
is not claimed at acceptance.

### Human Acceptance 1: Owner accepts the routing

After Change Review, the owner reviews the policy standard, the helper
behaviour and the live check results.

## Documentation Plan

See [design § Documentation design](design.md#documentation-design) for the
target-by-target plan. In short: the new standard is written in full during
Execute from the design's outline; the other standards, skills and docs are
reduced to mechanics plus a link.
