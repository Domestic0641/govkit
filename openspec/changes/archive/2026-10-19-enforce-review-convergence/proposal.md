# Proposal

## Why

In consumer project `paseo-remote-exec`, change `reliable-long-runs` (kit
v2.3.2), automatic Plan Review ran 17 rounds. Each round launched a fresh
isolated reviewer that re-reviewed the whole plan. Round 3 recorded "precision
defects inside the approved meaning", round 4 needed an owner decision, round
5 had a schema-invalid result, and round 17's single documentation finding
still routed to round 18. Every round from 2 had a baseline.

The Kit already intends this not to happen. `review-and-response.md` allows
two correction cycles after the initial review, keeps a `bounded` re-review in
the presiding context, and isolates Stage 1 only for `new` or `effectively
new` work. The loop ran through gaps in that text:

1. **Meaning changes look effectively new.** `bounded` requires that
   "protected meaning remains stable". A correction that changes protected
   meaning fails that test however small it is, so its return is classified
   `effectively new`, which selects another isolated full review. This plan's
   own round 2 was classified that way for that reason.
2. **The cycle count is never recorded.** The skills say only "Allow one
   newly introduced/exposed-defect batch, then stop." No round or cycle is
   written down, the limit "at most one isolated Stage 1 for the same target
   and review baseline" resets with every new baseline, and the shared
   requirement offers "new-session review" as a way past the stop.
3. **Plan Review step 3 omits** Change Review's sentence that an automatic
   `bounded` correction stays context-integrated.
4. **Change Review Stage 2 does Plan Review's job.** It dispositions plan
   corrections itself before any Plan Review sees them.
5. **Double session.** When Change Review Preflight in the Execute session
   selects isolated Stage 1, the rules offer a fresh planner session, which
   then dispatches a contained reviewer: two new sessions and two launch
   approvals for one review.

## What Changes

The owner's review model, which this change writes into the rules:

- The reviewer never edits the plan or the implementation. Stage 1 only
  reports findings.
- Preflight decides whether Stage 1 is isolated under the existing mode rules,
  which stay unchanged (including Deep and Adversarial rigor).
- Isolated Stage 1 findings return to Stage 2 in the original planning or
  execution context.
- Change Review Stage 2, in the Execute session, decides for each delivery
  finding whether it is a correction within existing protected meaning (back to
  Change Execute) or a possible plan change (Plan Review Stage 2 in a fresh
  planner session).
- Plan Review Stage 2 decides whether the plan needs an update and whether it
  changes protected meaning or corrects within it. A change to protected
  meaning needs owner approval first. Then Change Update -> Plan Review ->
  Change Execute -> Change Review.

Changes, all instruction text:

1. **Coverage follows the extent of a correction.** A change to protected
   meaning is not effectively new for that reason alone; it can be `bounded`.
2. **Each review round is recorded, and the limit is counted.** Each round
   adds a section to `plan-review.md` or `findings.md` naming the round,
   coverage, rigor and Stage 1 mode, so the next round knows what came before.
   Round 3 is the last round within the limit (two corrections). The count runs
   across new baselines and sessions. At the limit Stage 2 stops for
   requalification, an authority gap or an owner decision packet. The
   "new-session review" exit is removed.
3. **Plan Review step 3 gains the bounded-stays-in-context sentence.**
4. **Change Review routes delivery findings; Plan Review dispositions plan
   changes**, in a fresh planner session.
5. **Change Review stays in the Execute session for isolation.** Isolated
   Stage 1 is dispatched from that session and returns there. The only move
   is to one planner session for a possible plan change.

No helper code, tests or profile files change.

## Non-goals

- No placement chart and no removal of `pi-reviewer`. Both stay in the
  deferred change `proportional-fresh-context-review-routing`.
- No change to Roadmap Develop's review. Its "one batch, then stop" line
  already matches the limit.
- No helper guards, round arguments or refusals: the rules are written to be
  followed.
- No change to the isolation mode rules (Verification, Focused, Deep,
  Adversarial, `unbounded`), to the fresh planner offer for owner
  plan-changing feedback during Execute, or to human-entry review.
- No roadmap writes, no consumer-repository changes and no Windows actions.

## Capabilities

### Modified Capabilities

- `governed-review`: coverage follows a correction's extent; each round is
  recorded; the limit is counted and stops.
- `plan-review`: Plan Review Stage 2 dispositions possible plan changes from
  Change Review; bounded returns stay in context.
- `change-review`: Change Review Stage 2 routes possible plan changes to Plan
  Review Stage 2 instead of dispositioning them.
- `governed-work`: Change Review after Execute stays in the Execute session
  for isolation and moves to a planner session only for a plan change.

## Impact

- Standards: `.openspec-kit/standards/review-and-response.md`,
  `.openspec-kit/standards/harness-workspaces.md`.
- Skills: `.agents/skills/osgk-plan-review/SKILL.md`,
  `.agents/skills/osgk-change-review/SKILL.md`.
- No code, tests or configuration change. Existing tests must still pass.

## Origin and planning authority

- **Owner objective (standalone):** the owner asked to initiate
  `enforce-review-convergence` for the unbounded Plan Review loop, deferring
  `proportional-fresh-context-review-routing`, and asked to add the
  double-session correction.
- **Owner directions during planning:** base the cycle limit on the shared
  recovery rule; strengthen existing instructions and add text only at real
  gaps; include the exact instruction changes in the plan; identify live tests
  for the behaviour changes and for regressions (source Pi session
  `01a15083`).
- **Plan Review round 3 owner direction (replaces RF1 and the round 2
  approvals):** small improvements are allowed and must not be limited to
  blocking findings; no mechanical guardrails in the session-handoff helper;
  "the reviewer can never edit the plan or implementation. Non meaning
  changing corrections go back to change update or execute for correction.
  Plan changing findings from change review go to plan review stage 2 for
  disposition. If plan review stage 2 recommends corrections that change
  protected meaning it must propose to owner for approval. Following approval
  it goes back through change update, bounded plan review, and execute. … All
  first time review is isolated. Deep/adversarial/unbounded review is
  isolated. Following stage 1 isolated, the findings are returned to stage 2
  along with original execution or planning context for disposition." Plan
  Review Stage 2 for Change Review findings runs in "the execution session".
- **Plan Review round 3 Stage 2 owner direction (corrects the above where they
  differ):** "Even a change to protected meaning doesn't necessarily need to
  have an isolated review … it may be bounded"; "each review should … add a
  section to the review plan-review.md, and it should say whether it was
  isolated, bounded, whatever. So that way, the future reviewer knows"; "I
  don't want to make changes to the rules around deep and adversarial. Keep
  all those rules the same"; Change Review Stage 2 in the execution context
  sends corrections within protected meaning to Execute and plan changes "to
  plan review, stage two. And that needs to be in a new session", which
  decides whether an update is needed and whether it changes protected
  meaning; a change "has to get owner approval", otherwise it goes directly to
  Change Update, then back to Execute. The owner gave these directions to
  continue revising this plan after the limit stop.
- **Roadmap relationship: standalone.** It overlaps item 3 of
  `owner-configured-models-toward-automated-lifecycle-handoffs`, which cites
  the convergence limit; no roadmap changes.
- **Base:** `main` at `791b43178eb0002af16b9003cf0739303b30d4e4`; branch
  `change/enforce-review-convergence`; Paseo workspace `wks_5e10afa3b665a2db`.
- **Publication policy:** `balanced`.
- **Evidence (read only):** consumer worktree
  `/home/ubuntu/.paseo/worktrees/2yo9muxw/reliable-long-runs`,
  `openspec/changes/reliable-long-runs/plan-review.md` and its `git log`.

### Improvement packet scan

- `require-minimal-live-behaviour-checks`: related; live checks are planned
  because the owner asked, not by adopting the packet. Unchanged.
- Other active packets: unrelated; unchanged.
- Archived `2026-09-01-prevent-repeated-isolated-review-dispatch`,
  `2026-10-15-require-owner-approval-for-fresh-context-review` and
  `2026-10-16-preserve-accepted-findings-across-review-returns` stay in force.

## Smallest complete outcome

- **Outcome baseline:** automatic reviews stop within two corrections, bounded
  corrections are re-reviewed in context whether or not they change meaning,
  and one review costs at most one new reviewer session.
- **Plan baseline:** five instruction edits in two standards and two skills.
- **Removed:** helper guards and refusals, blocking-only admission,
  fresh-session Stage 1, packet identity changes, dashboard and notices.
- **Known limitation:** compliance depends on agents following the text; the
  live checks test that they do.

## Evidence and Acceptance Plan

Details, fixtures and recovery terms are in `design.md` § Evidence design.

### Automated Evidence 1: Structure and no regressions

`openspec validate enforce-review-convergence --strict`; `node --test` over
every file in `scripts/test-inventory.mjs` (`FAST_TEST_FILES` and
`INTEGRATION_TEST_FILES`, including documentation link and anchor checks);
`git diff --check`; and `git diff --stat 791b4317 HEAD` lists only the Impact
paths and this change's directory.

### Manual Check 1: Live behaviour checks

- **L1** A Plan Review return from a small owner-approved, meaning-changing
  correction is classified `bounded`, runs Stage 1 in context and records its
  round section.
- **L2** Change Review in the Execute session with `new` coverage dispatches
  isolated Stage 1 from that session, offers no fresh session, and runs
  Stage 2 there.
- **L3** A Change Review finding that may change the plan is routed to Plan
  Review Stage 2 in a fresh planner session, which proposes the meaning change
  to the owner before any Change Update.
- **L4** At correction cycle 2 with another blocking finding, Stage 2 stops
  with an owner decision packet.

### Manual Check 2: Live regression checks

- **R1** A first automatic Plan Review with Focused rigor still starts exactly
  one real contained reviewer and collects its result.
- **R2** A human-entry review stays context-integrated with no dispatch.
- **R3** A Change Review implementation defect still routes to Change Execute.
- **R4** A plan correction within protected meaning routes to Change Update
  without an owner question.

### Human Acceptance 1: Owner accepts the rules and live results

The owner reviews the instruction changes and Manual Checks 1–2 after Change
Review.
