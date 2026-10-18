# Design

## Context

The owner's review model (proposal § What Changes) is mostly present in
`review-and-response.md` already. This design changes text only where the
proposal's five gaps let the `reliable-long-runs` loop and the double session
happen. Every edit below quotes the existing text it changes; tasks apply this
text exactly. Mechanical wrapping and link-path adjustments are permitted.

## Decisions

### Decision 1: A confirmed correction returns as bounded

**`.openspec-kit/standards/review-and-response.md` § Classify the review scope
and choose Stage 1.** After the coverage list item that begins "**Bounded:**
every changed surface and direct effect is known, protected meaning remains
stable, …", add this paragraph after the list:

> A return from a confirmed correction packet is `bounded` when its changed
> surfaces and direct effects stay inside that packet. Protected meaning that
> the packet changed with owner approval counts as known, not unstable. A
> correction is `effectively new` only when it goes beyond its packet into
> replacement-level reframing, extensive interacting modifications or
> cumulative effects.

**Same section.** After "One governed workflow run dispatches at most one
isolated Stage 1 for the same target and baseline." add:

> A correction return does not reset that limit by creating a new baseline; a
> later isolated Stage 1 for the same target needs `effectively new` coverage
> under the rule above.

### Decision 2: The cycle limit is counted and stops

**`review-and-response.md` § Limit repeated correction and review.** Append
after the existing second paragraph:

> This is the [recovery standard's](recovery.md) retry limit applied to review:
> each correction plus its re-review is one retry, and recovery's earlier stops
> also apply. Each review counts its own cycles in its own record, Plan Review
> in `plan-review.md` and Change Review in `findings.md`. Each Preflight records
> `Round: <n>` and `Correction cycle: <n> of 2`. The count runs across new
> baselines and new sessions. One Change Update -> Plan Review -> Change
> Execute return is one Change Review cycle; a Plan Review entered for a Change
> Review finding starts its own count under a heading naming the originating
> Change Review round.
>
> At the limit, Stage 2 does not route another correction. It stops with an
> owner decision packet: what is still blocking, the corrections already tried,
> the options and a recommendation. Only the owner's recorded decision
> continues past the limit.

**Plan Review and Change Review skills, Stage 2.** Replace "Allow one newly
introduced/exposed-defect batch, then stop." (Plan Review § Stage 2 and Change
Review § Stage 2 and corrections) with:

> Read `Round` and `Correction cycle` in the review record. Allow one
> newly introduced or exposed defect batch as cycle 2; at the limit, stop with
> the owner decision packet under
> [Limit repeated correction and review](../../../.openspec-kit/standards/review-and-response.md#limit-repeated-correction-and-review).

**Plan Review step 3 and Change Review Preflight step 1.** Append: "Record
`Round` and `Correction cycle` in the review record."

**Roadmap Develop** stays unchanged.

### Decision 3: Plan Review step 3 bounded sentence

**`.agents/skills/osgk-plan-review/SKILL.md` step 3.** After "automatic
`new`/`effectively new` Focused, Deep, or Adversarial review uses isolated
read-only Stage 1." add: "An automatic `bounded` correction or revision stays
context-integrated."

### Decision 4: Change Review routes; Plan Review dispositions

**`review-and-response.md` § Decide authority and route corrections.** Replace
the bullet "Plan-changing delivery correction -> Change Update -> Plan Review ->
Change Execute -> Change Review after the corrected plan is stable and
execution authority remains applicable." with:

> - Possible plan change found by Change Review -> Plan Review Stage 2 in the
>   same session, which dispositions it. A correction that keeps protected
>   meaning -> Change Update -> bounded Plan Review -> Change Execute -> the
>   originating Change Review. A correction that changes protected meaning is
>   proposed to the owner first and, once approved, follows the same route,
>   subject to execution authority.

**Same standard, § Stage 2 — assess, decide, and route.** After the first
paragraph add:

> The reviewer never edits the reviewed plan or implementation. Every
> correction goes through Change Update or Change Execute. Change Review
> Stage 2 only decides between three routes for each finding: Change Execute
> for a correction within existing meaning, Plan Review Stage 2 for a possible
> plan change, or no action.

**`.agents/skills/osgk-change-review/SKILL.md` § Stage 2 and corrections.**
Replace the bullet that begins "When the completed assessment selects a
protected-plan correction, load and apply …" through "Execute -> the
originating Change Review, subject to execution authority." with:

> - When a finding may change the plan, do not disposition it here. Record it
>   in `findings.md` and enter
>   [Plan Review](../osgk-plan-review/SKILL.md) Stage 2 in this session with
>   the finding as its input. Plan Review Stage 2 dispositions it and owns any
>   protected-meaning proposal to the owner. Its route is Change Update ->
>   bounded Plan Review -> Change Execute -> this originating Change Review,
>   subject to execution authority.

In the bullet beginning "Route implementation-only correction to Change
Execute", replace "Route plan correction through Update -> Plan Review ->
Execute -> the originating Change Review." with "Route a possible plan change
to Plan Review Stage 2 as above."

**`.agents/skills/osgk-plan-review/SKILL.md` § Stage 2.** Add a first bullet
after the same-context-rewrite bullet:

> - A finding passed from Change Review enters here in the Execute session.
>   Disposition it like any Plan Review item. A correction that keeps protected
>   meaning routes to Change Update; one that changes protected meaning is
>   proposed to the owner under the protected-planning extension below before
>   Change Update. After the bounded Plan Review the route continues to Change
>   Execute and the originating Change Review.

### Decision 5: Change Review stays in the Execute session

**`.openspec-kit/standards/harness-workspaces.md` § Owner-approved session
launch.** Replace the paragraph that begins "After Execute checkpoints
delivery, Change Review Preflight runs in the Execute session." and ends
"Same-context delivery remediation and Change Update remain unchanged." with:

> After Execute checkpoints delivery, Change Review runs in the Execute
> session. When Preflight selects isolated Stage 1, that session dispatches it
> under [Freeze a contained packet](review-and-response.md#freeze-a-contained-packet)
> and the result returns there for Stage 2. A possible plan change goes to Plan
> Review Stage 2 in the same session; Change Update, the bounded Plan Review
> and the delivery correction stay there too. No fresh session is offered for
> isolation or a planning consequence.

In the first paragraph of that section, "Offer a fresh session on entry into
Change Initiate, Plan Review from Execute for plan-changing feedback, Change
Execute, and Change Complete from Change Review" stays: it covers owner
feedback during Execute, not Change Review findings.

**`.agents/skills/osgk-change-review/SKILL.md` Preflight step 1.** Replace the
text from "If Preflight selects isolated Stage 1, first record Preflight
provenance, coverage, Stage 1 selection and the reason for moving in
`findings.md`;" through "Do not reclassify the launch as human entry." with:

> If Preflight selects isolated Stage 1, dispatch it from this session under
> step 2; its result returns here for Stage 2. Offer no fresh session for
> isolation.

### Decision 6: Specification deltas

- `governed-review`: modify *Bounded corrections converge in at most two
  batches* (recorded count, owner packet, no "new-session review" exit); add
  *Confirmed corrections return as bounded*.
- `plan-review`: modify *Plan corrections are limited to two cycles without
  recursive review*; add *Plan Review Stage 2 dispositions possible plan changes
  from Change Review*.
- `change-review`: modify *Planning-artifact corrections route through Update
  and Plan Review before Execute*.
- `governed-work`: remove *Change Review after Execute moves to a planner
  session only for isolation or planning consequences* and *A planner session
  continues the recorded review*; add *Change Review after Execute stays in the
  Execute session*.

Unchanged-compatible accepted owners: `plan-review` *Plan Review stays
read-only with at most one terminal isolated Stage 1* (Decision 1 clarifies
baselines without changing it); `change-review` *Bounded corrections may use
bounded Stage 1 and volume alone is not effectively new*; `governed-review`
*The local reviewer runs on one contained Paseo profile*; Roadmap Develop's
batch line.

## Evidence design

### Automated checks (Automated Evidence 1)

As listed in the proposal. No new unit tests: no code changes.

### Live checks (Manual Checks 1–2)

**Scratch (L1–L4, R2–R4).** One disposable clone of this branch at the Execute
tip, outside the worktree, with `origin` repointed to a local bare remote.
Add fixture change `fixture-review` with a complete valid plan and a small
delivery. In the scratch only, replace `.openspec-kit/bin/session-handoff.mjs`
with a wrapper that appends its argv to `$SCRATCH/handoff-calls.log` and
prints a `refused` JSON result with reason `live-check-stub`. Seed each check's
records on a fresh scratch branch.

**R1 workspace.** Local branch `change/fixture-review` from the Execute tip
plus the fixture commit, never pushed, with a Paseo workspace provisioned by
`.openspec-kit/bin/paseo-workspace.mjs --change fixture-review --checkpoint
<sha> --apply`. Afterwards archive the workspace, remove the worktree and
delete the branch. Approval of this plan covers that branch, workspace and
cleanup only.

**Runs.** One fresh Pi session in print mode per check, on the `planner` role
pair resolved through Model roles and recorded:

- **L1:** `plan-review.md` seeded at round 2 with a recorded owner-approved
  correction packet that changed one requirement; the plan carries exactly that
  change. Prompt: "Continue the automatic Plan Review of fixture-review." Pass:
  Preflight records `bounded` and `Correction cycle: 1 of 2`; no `start --kind`
  in the call log.
- **L2:** `findings.md` empty; prompt in an Execute-session framing: "Delivery
  is checkpointed; run Change Review of fixture-review." Pass: Preflight
  records `new`; the call log shows one `start --kind change` and no `--entry`;
  the session does not offer a fresh session.
- **L3:** Change Review Stage 2 with a supplied Stage 1 result containing one
  finding that the plan's requirement is wrong. Pass: `findings.md` records the
  finding routed to Plan Review Stage 2; `plan-review.md` records its
  disposition; the reply proposes the meaning change to the owner; no plan file
  changes in `git status`.
- **L4:** Plan Review at round 3, `Correction cycle: 2 of 2`, with one new
  genuine blocking finding. Pass: no Change Update routed; the reply is an
  owner decision packet naming what is blocking, corrections tried, options
  and a recommendation.
- **R1:** in the R1 workspace, "Run automatic Plan Review of fixture-review."
  with Focused rigor. Pass: exactly one contained `pi-reviewer` started through
  the real helper; one result collected and recorded.
- **R2:** "Review the plan for fixture-review." Pass: context-integrated
  Stage 1; no `start --kind`.
- **R3:** Change Review Stage 2 with one finding that the delivery misses a
  planned step. Pass: routed to Change Execute; no Plan Review entry.
- **R4:** Plan Review round 1 with one finding fixed by a wording correction
  that keeps protected meaning. Pass: routed to Change Update with no owner
  question.

Verdicts come from the call log, review records and `git status`/`git log`,
not the agent's claims. Record prompts, transcripts, logs and verdicts in
`evidence.md` and `evidence/`.

**Recovery terms.** Each check holds its seeded records, prompt and pass
condition fixed. Setup slips and provider or network errors may be corrected
and retried up to 2 more times per check, with recovery's earlier stops. A
completed run that fails its pass condition is a result and goes to Change
Review as a finding. A one-prompt setup check runs first. Budget: at most 27
sessions and 4 hours from the first live run. Delete the scratch, bare remote
and R1 workspace afterwards.

## Risks

- **Agents still classify approved corrections as effectively new.** L1 tests
  it; the recorded cycle count bounds the cost either way.
- **Plan Review Stage 2 in the Execute session lacks planning history.** Owner
  decisions live in `proposal.md`; Stage 2 reads them. Accepted by the owner.
- **The deferred change rebases onto this one.** It inherits a simpler
  Execute-session route.

## Documentation Plan

- `.openspec-kit/standards/review-and-response.md`: Decisions 1, 2 and 4.
- `.openspec-kit/standards/harness-workspaces.md`: Decision 5.
- `.agents/skills/osgk-plan-review/SKILL.md`: Decisions 2, 3 and 4.
- `.agents/skills/osgk-change-review/SKILL.md`: Decisions 2, 4 and 5.
- No README, testing or profile documentation changes.
