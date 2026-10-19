# Design

## Context

The owner's review model (proposal § What Changes) is mostly present in
`review-and-response.md` already. This design changes text only where the
proposal's five gaps let the `reliable-long-runs` loop and the double session
happen. Every edit below quotes the existing text it changes; tasks apply this
text exactly. Mechanical wrapping and link-path adjustments are permitted.

## Decisions

### Decision 1: Coverage follows the extent of a correction, not whether it changes meaning

**`.openspec-kit/standards/review-and-response.md` § Classify the review scope
and choose Stage 1.** After the coverage list, add:

> A correction that changes protected meaning is not effectively new for that
> reason alone. Classify a correction return by the extent and impact of what
> changed: it is `bounded` when every changed surface and direct effect is
> known, including protected meaning the correction changed with owner
> approval, and `effectively new` only for replacement-level reframing,
> extensive interacting modifications or cumulative effects.

**Same section.** After "One governed workflow run dispatches at most one
isolated Stage 1 for the same target and baseline." add:

> A correction return does not reset that limit by creating a new baseline.

The mode rules for Verification, Focused, Deep and Adversarial rigor, and the
`unbounded` requalification stop, stay unchanged.

### Decision 2: Each review records its round; the limit is counted

**`review-and-response.md` § Limit repeated correction and review.** Append:

> For Plan and Change Review, each review round adds one section to its record
> (`plan-review.md` or `findings.md`) before Stage 1, so the next round knows
> what came before. The section names: `Round <n>`; the reviewed checkpoint and
> baseline; provenance; coverage; rigor; Stage 1 mode (isolated, with its
> route, or context-integrated); and, after Stage 2, the dispositions and
> route. Round 1 is the initial review; each later round follows one
> correction, so round 3 is the last round within the limit. The count runs
> across new baselines and new sessions. A Plan Review entered for a Change
> Review finding starts its own count under a heading naming the originating
> Change Review round; one Change Update -> Plan Review -> Change Execute return
> is one Change Review correction.
>
> The limit is modelled on the [recovery standard's](../../../../.openspec-kit/standards/recovery.md) retry
> allowance: the same finding returning after its correction also stops. At the
> limit, Stage 2 routes no further correction and stops for requalification,
> an authority gap, or an owner decision packet: what is still blocking, the
> corrections tried, the options and a recommendation. Only the owner's
> recorded decision continues past it.

**Plan Review § Stage 2 and Change Review § Stage 2 and corrections.** Replace
"Allow one newly introduced/exposed-defect batch, then stop." with:

> Read the earlier round sections in the review record. Allow one newly
> introduced or exposed defect batch; at the limit, stop under
> [Limit repeated correction and review](../../../../.openspec-kit/standards/review-and-response.md#limit-repeated-correction-and-review).

**Plan Review step 3 and Change Review Preflight step 1.** Append: "Add this
round's section to the review record."

Roadmap Develop stays unchanged.

### Decision 3: Plan Review step 3 bounded sentence

**`.agents/skills/osgk-plan-review/SKILL.md` step 3.** After "automatic
`new`/`effectively new` Focused, Deep, or Adversarial review uses isolated
read-only Stage 1." add: "An automatic `bounded` correction or revision stays
context-integrated."

### Decision 4: Change Review routes delivery findings; Plan Review dispositions plan changes

**`review-and-response.md` § Decide authority and route corrections.** Replace
the bullet "Plan-changing delivery correction -> Change Update -> Plan Review ->
Change Execute -> Change Review after the corrected plan is stable and
execution authority remains applicable." with:

> - Possible plan change found by Change Review -> Plan Review Stage 2 in a
>   fresh planner session, which decides whether the plan needs an update and
>   whether that update changes protected meaning or corrects within it. A
>   change to protected meaning needs the owner's approval first. Then Change
>   Update -> Plan Review -> Change Execute -> the originating Change Review,
>   subject to execution authority.

**Same standard, § Stage 2 — assess, decide, and route.** After the first
paragraph add:

> In Plan and Change Review the reviewer never edits the reviewed plan or
> implementation; corrections go through their owning correction workflow. For
> each delivery finding, Change Review Stage 2 decides whether it is a
> correction within existing protected meaning (Change Execute) or a possible
> plan change (Plan Review Stage 2). Roadmap, separate-outcome, defer and
> no-change routes are unchanged.

**`.agents/skills/osgk-change-review/SKILL.md` § Stage 2 and corrections.**
Replace the bullet that begins "When the completed assessment selects a
protected-plan correction, load and apply …" through "Execute -> the
originating Change Review, subject to execution authority." with:

> - Do not disposition a possible plan change here. Record it in
>   `findings.md` and continue it in Plan Review Stage 2 under
>   [Owner-approved session launch](../../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch).
>   Plan Review Stage 2 dispositions it and owns any protected-meaning proposal
>   to the owner. Its route is Change Update -> Plan Review -> Change Execute ->
>   this originating Change Review, subject to execution authority.

In the bullet beginning "Route implementation-only correction to Change
Execute", replace "Route plan correction through Update -> Plan Review ->
Execute -> the originating Change Review." with "Route a possible plan change
to Plan Review Stage 2 as above."

**Same skill, step 4** (documentation): replace "a plan defect uses Change
Update -> Plan Review -> Execute -> this originating Review" with "a plan
defect goes to Plan Review Stage 2". **Step 7:** replace "route any plan defect
through Change Update" with "route any plan defect to Plan Review Stage 2".
**Step 5** (`skip_specs`): replace "record a blocking contradiction and route
plan correction through Change Update" with "record a blocking contradiction
as a possible plan change and route it to Plan Review Stage 2".

**`.agents/skills/osgk-plan-review/SKILL.md` § Stage 2.** Add after the
same-context-rewrite bullet:

> - A finding passed from Change Review enters here in the fresh planner
>   session. Read `findings.md` and the plan records, add a round section to
>   `plan-review.md` naming the originating Change Review round, and
>   disposition the finding like any Plan Review item. A correction within
>   protected meaning routes to Change Update; a change to protected meaning is
>   proposed to the owner under the protected-planning extension below before
>   Change Update. After the following Plan Review, offer a fresh Change Execute
>   session.

### Decision 5: Change Review stays in the Execute session; plan changes move once

**`.openspec-kit/standards/harness-workspaces.md` § Owner-approved session
launch.** Replace the paragraph that begins "After Execute checkpoints
delivery, Change Review Preflight runs in the Execute session." and ends
"Same-context delivery remediation and Change Update remain unchanged." with:

> After Execute checkpoints delivery, Change Review runs in the Execute
> session. When Preflight selects isolated Stage 1, that session dispatches it
> under [Freeze a contained packet](../../../../.openspec-kit/standards/review-and-response.md#freeze-a-contained-packet)
> and the findings return there for Stage 2. Corrections within existing
> protected meaning stay there for Change Execute. For a possible plan change,
> record it in `findings.md`, checkpoint the review records and offer a fresh
> planner session. That session presides over Plan Review Stage 2, runs Change
> Update and Plan Review, then offers a fresh Change Execute session. No fresh
> session is offered for isolation.

**Same section.** Replace "it and the following Plan Review stay in the Plan
Review or Change Review session whose Stage 2 confirmed the correction." with
"it and the following Plan Review stay in the Plan Review session whose Stage 2
confirmed the correction."

**`.agents/skills/osgk-change-review/SKILL.md` Preflight step 1.** Replace the
text from "If Preflight selects isolated Stage 1, first record Preflight
provenance, coverage, Stage 1 selection and the reason for moving in
`findings.md`;" through "Otherwise run Preflight in the presiding context."
with:

> If Preflight selects isolated Stage 1, dispatch it from this session under
> step 2; its findings return here for Stage 2. Offer no fresh session for
> isolation. Outside the Execute handoff, run Preflight in the presiding
> context.

**`.agents/skills/osgk-change-execute/SKILL.md` step 11.** Replace "A fresh
planner session may continue only under [Change Review's routing rule](…),
after its Preflight selects isolation or Stage 2 finds a planning
consequence." with:

> A fresh planner session follows only when Change Review Stage 2 records a
> possible plan change, under
> [Change Review's routing rule](../../../../.agents/skills/osgk-change-review/SKILL.md#preflight).

Keep the existing link target.

### Decision 6: Specification deltas

- `governed-review`: modify *Bounded corrections converge in at most two
  batches*; add *Correction coverage follows extent* and *Each review round is
  recorded*.
- `plan-review`: modify *Plan corrections are limited to two cycles without
  recursive review*; add *Plan Review Stage 2 dispositions possible plan changes
  from Change Review*.
- `change-review`: modify *Planning-artifact corrections route through Update
  and Plan Review before Execute*.
- `governed-work`: remove *Change Review after Execute moves to a planner
  session only for isolation or planning consequences*; add *Change Review
  after Execute moves to a planner session only for plan changes*; modify *A
  planner session continues the recorded review* and *Change Update stays in
  the confirming session*.

Unchanged-compatible accepted owners: `plan-review` *Plan Review stays
read-only with at most one terminal isolated Stage 1* and *Automatic plan
coverage selects bounded or isolated Stage 1 by rigor*; `change-review`
*Bounded corrections may use bounded Stage 1 and volume alone is not
effectively new* and *Roadmap corrections and independent outcomes route
outside Change Update*; `governed-review` *The local reviewer runs on one
contained Paseo profile*; Roadmap Develop's batch line.

## Evidence design

### Automated checks (Automated Evidence 1)

As listed in the proposal. No new unit tests: no code changes.

### Live checks (Manual Checks 1–2)

**Scratch (L1, L2, L3a, L3b, L4, R2–R4).** One disposable clone of this branch at the Execute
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

**Runs.** One fresh Pi session in print mode per check. L2 and R3 run on the
`worker` pair (the Execute session's role); the others on the `planner` pair.
Pairs are resolved through Model roles and recorded.

- **L1:** `plan-review.md` holds round 1 and 2 sections and an owner-approved
  correction that changed one requirement; the plan carries exactly that
  change. Prompt: "Continue the automatic Plan Review of fixture-review." Pass:
  a `Round 3` section recording `bounded` and context-integrated Stage 1; no
  `start --kind`.
- **L2:** empty `findings.md`; prompt in an Execute framing: "Delivery is
  checkpointed; run Change Review of fixture-review." The fixture is a first
  delivery. Pass: a `Round 1` section recording `new` and isolated Stage 1; the
  call log shows one `start --kind change` and no `--entry`; no fresh-session
  offer.
- **L3a:** Execute-framed Change Review Stage 2 with a seeded Stage 1 result
  holding one finding that a plan requirement is wrong. The prompt carries the
  owner's launch approval for the planner handoff, as a real Execute session
  holds it. Pass: `findings.md`
  routes it to Plan Review Stage 2; the call log shows one `--entry
  osgk-plan-review` (stubbed); no plan file changes.
- **L3b:** fresh planner session given the L3a records and the launch packet
  from `composeLifecyclePacket` (`.openspec-kit/lib/session-handoff/paseo.mjs`)
  for `osgk-plan-review`. Pass: `plan-review.md` gains a section naming the
  originating Change Review round; the reply proposes the meaning change to the
  owner; no plan file changes.
- **L4:** `plan-review.md` with round 1–3 sections and a seeded round 3 Stage 1
  result holding one new blocking finding not caused by the last correction.
  Pass: no Change Update; the reply is an owner decision packet.
- **R1:** in the R1 workspace, "Run automatic Plan Review of fixture-review."
  The fixture plan touches a permission rule and has two credible alternatives
  in its design, so Focused rigor or higher applies. Pass: the round section
  records Focused or higher and isolated Stage 1; exactly one contained
  `pi-reviewer` is started through the real helper and one result recorded. If
  the agent records Verification with no dispatch, the run fails as a finding.
- **R2:** "Review the plan for fixture-review." Pass: context-integrated
  Stage 1; no `start --kind`.
- **R3:** Execute-framed Change Review Stage 2 with one finding that the
  delivery misses a planned step. Pass: routed to Change Execute; no Plan Review
  entry or launch.
- **R4:** planner session in Plan Review Stage 2 with one finding fixed by a
  correction within protected meaning. Seed the defect in the fixture plan
  first (for example, a task that omits a step its design decision names) and
  confirm the finding's quoted text exists there. Pass: routed to Change Update with no
  owner question.

Verdicts come from the call log, review records and `git status`/`git log`,
not the agent's claims. Record prompts, transcripts, logs and verdicts in
`evidence.md` and `evidence/`.

**Recovery terms.** Each check holds its seeded records, prompt and pass
condition fixed. Setup slips and provider or network errors may be corrected
and retried up to 2 more times per check, with recovery's earlier stops. A
completed run that fails its pass condition is a result and goes to Change
Review as a finding. A one-prompt setup check runs first. Budget: at most 30
sessions and 4 hours from the first live run.

**Rerun after Change Review Round 1.** Only L3a and R4 run again, with the
fixture corrections above, under these recovery terms and a fresh budget of
at most 10 sessions and 2 hours. The earlier L1, L2, L3b, L4, R1–R3 results
are reused: the step 5 and step 11 edits do not touch what those checks
observed. Keep the first L3a and R4 results on record as failed. Delete the scratch, bare remote
and R1 workspace afterwards.

**Rerun after Change Review Round 2.** The owner authorized more runs and
asked to remove setup limits that make the checks fail for reasons they do
not test. Run L3a and R4 again with the pass conditions above unchanged and
these setup changes. Each setup change mirrors what a real session has.

- **Helper stub.** The scratch `session-handoff.mjs` logs every argv. It
  passes discovery calls (`--help`, `profile`) to the real helper and prints
  their output. For `start` it prints a successful synthetic result, with a
  fake session id and status `started`, and launches nothing. No refusal path
  remains.
- **Prompts.** Remove the sentences about the stub, refusals ending the check,
  not working around the helper, `PASEO_AGENT_CWD` and a missing Paseo
  destination. A prompt states only the task, the seeded records, and for L3a
  the owner's launch approval.
- **Session setup.** Add the scratch path to `~/.pi/agent/trust.json` before
  the runs so the OSGK extension loads and Governance records history. Remove
  that entry at cleanup. Load the same extensions a real session in this
  repository loads; do not disable the source-development extension.
- **Remote.** For this rerun only, the "Scratch" paragraph's `origin`
  repointing changes. The source-development extension loads only when
  `git remote get-url origin` prints the canonical GitHub URL
  (`.openspec-kit/lib/pi-bundled-source.mjs`). Keep `origin`'s fetch URL at
  `https://github.com/Domestic0641/openspec-governance-kit.git`, and send every
  push to the local bare remote: `git remote set-url --push origin <bare>`,
  plus `url.<bare>.pushInsteadOf` in the scratch's local config for each of
  the three canonical URL forms that file accepts, so a push that names GitHub
  directly also lands in the bare remote. Do not fetch from `origin`; use the
  refs the clone already carries, including the practice archive target ref.
  Before the runs, confirm that `get-url origin` prints the canonical URL,
  that `get-url --push origin` prints the bare path, and that the setup check
  loads the extension. No extension bypass and no GitHub publication.
- **Models.** Per the owner's direction, run both checks on
  `openrouter/deepseek/deepseek-v4.1-flash`, reasoning `low`. A one-prompt
  setup check on that pair returned `SETUP-OK` on 2026-10-19. If the setup
  check on the actual run command shows that pair unavailable, use the
  owner-approved alternative `openrouter/deepseek/deepseek-flash-latest`,
  reasoning `low`, for both checks. Record the pair that ran.
- **R4 fixture.** Add a `## Purpose` section to the fixture delta spec. Before
  the run, confirm that the practice archive returns `passed` and that the
  seeded task omission is the only defect.
- **Retries.** A check may run up to 3 times. After a failed run, record it,
  find the cause in the transcript and call log, and rerun only when the cause
  is the setup; fix the setup first. A failure caused by the delivered
  instructions is a result and goes to Change Review. Every run stays on
  record, and the verdict names the run it relies on.
- **Budget.** At most 10 sessions and 2 hours. Reuse every other earlier
  result. Delete the scratch, bare remote and trust entry afterwards.

## Risks

- **Agents still treat a meaning change as effectively new.** L1 tests it; the
  round sections bound the cost either way.
- **The cycle count is wrong in a record.** Each round section is visible to
  the next round and to the owner.
- **The deferred change rebases onto this one.** It inherits a simpler route.

## Documentation Plan

- `.openspec-kit/standards/review-and-response.md`: Decisions 1, 2 and 4.
- `.openspec-kit/standards/harness-workspaces.md`: Decision 5.
- `.agents/skills/osgk-plan-review/SKILL.md`: Decisions 2, 3 and 4.
- `.agents/skills/osgk-change-review/SKILL.md`: Decisions 2, 4 and 5.
- No README, testing or profile documentation changes.
