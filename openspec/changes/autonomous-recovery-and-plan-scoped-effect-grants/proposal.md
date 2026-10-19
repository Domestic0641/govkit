# Proposal

## Why

The owner is pulled back into governed work far more often than the Kit
intends. On 2026-10-19, control returned to the owner 173 times across the
DAGSTR ETL and Governance Kit projects. About 75 of those returns came from
Change Execute or Plan Review, not from planning conversations, acceptance or
cleanup. Most fall into five patterns, and current Kit rules cause each one:

| # | Pattern | Count | Cause in the Kit |
| --- | --- | --- | --- |
| 1 | Execute asks again for RDP, laptop, live-test or external effects the plan already described | ~8 | `osgk-change-execute`: "Plan text … is not a grant", so each new Execute session asks again |
| 2 | Execute stops on a missing prerequisite it could have fixed (release files, Python dependencies, test folder, trust file, login) | ~14 | Plans have no environment-readiness tasks for remote hosts; Execute treats every missing prerequisite as an immediate stop |
| 3 | Execute stops without retrying | several | Execute's stop rules fire before the recovery standard's retry allowance |
| 4 | Execute asks the owner before handing a problem to Plan Review | ~8 | The skill returns the problem to the owner instead of launching Plan Review |
| 5 | Plan Review asks about every correction, then again before Execute | ~35 | Every protected-plan change goes to the owner, including setup steps and rerun limits; a stable plan "needs separately qualified Change Execute authority" |

Also, the Kit's default model roles run `osgk-plan-review` on the planner
role (Opus 5.5 low). Projects without an overlay, such as DAGSTR ETL, ran
Plan Review on that weaker setting.

The discovery data is preserved in
[`support/discovery-control-returns.json`](support/discovery-control-returns.json)
(owner replies removed) with the script that produced it,
[`support/discovery-extract.py`](support/discovery-extract.py).

## What Changes

Once the owner confirms a plan, only Plan Review brings work back to the
owner, and only when the plan's protected meaning has to change or a true
blocker remains after two bounded correction attempts against the same
blocker. Execute never returns to
the owner directly; it escalates only to Plan Review.

1. **Effects are approved with the plan.** Every plan records an **effect
   envelope**: the hosts it uses, the kinds of effect allowed, their targets
   and limits, and recovery allowances. Tests and remote-host work are granted
   broadly by kind. Production, destructive, private-data and
   permission-changing effects are named individually, so the owner
   preapproves each one explicitly when confirming the plan. Confirming the
   plan approves its envelope. Execute treats the envelope as its grant and never asks again for
   anything inside it.
2. **Plans prepare remote environments.** Planning names what each remote
   host needs before a task can run (interpreter, dependencies, release files,
   staging folders, login) as delivery tasks inside the envelope. Plan Review
   checks this.
3. **Execute retries, then escalates on its own.** On a failure of a live,
   paid, external, shared or long run, or of an envelope effect, Execute may
   make up to 2 corrections against the same blocker; a genuinely new blocker
   starts a new count. Cheap local fix loops keep the recovery standard's
   progress rules and have no numeric cap. Each must follow the
   recovery standard: a stated cause, a new approach with a credible reason to
   expect a different result, and bounds that keep it inside the envelope and
   plan. Execute stops early when a correction stops working or no credible
   approach exists. It then launches Plan Review Stage 2 itself with the
   evidence, without asking the owner. Privacy, safety, containment and
   permission failures stop at once with no retry and also go to Plan Review,
   which may fix or reclassify them; only Plan Review returns anything to the
   owner. *(Changed at Plan Review round 4 by owner decision.)*
4. **Plan Review fixes problems itself.** Plan Review gets up to 2 correction
   cycles per blocker under the same rules. Stage 2 reads the review and
   escalation history and decides whether a blocker is genuinely new or a
   recurrence; a recurrence keeps its count, so the same blocker cannot loop
   between Execute and Plan Review, while a genuinely new blocker starts a new
   count. A fix that
   keeps protected meaning goes through Change Update without asking the
   owner, then Execute restarts automatically. Plan Review asks the owner only
   when the fix would change protected meaning (including the envelope) or a
   true blocker remains after the cycles, and shows the evidence from every
   attempt.
5. **Confirming the plan authorizes Execute.** The owner's confirmation of
   protected meaning also authorizes Execute of the stable reviewed plan, so a
   stable Plan Review launches Execute without another question. The owner
   can withhold this at confirmation (plan-only).
6. **Default models stay as they are.** The Kit's current `model-roles.yaml`
   already matches the owner's choice: isolated Stage 1 Plan Review runs on the
   plan-reviewer role (Opus 5.5 medium); Initiate, Plan Review's bounded
   Stage 1 and Stage 2 in the planning session, and Change Review stay on the
   planner role (Opus 5.5 low); Execute and Complete stay on the worker role
   (GPT 6.1 sol low). No configuration change is needed.

Unchanged: Human Acceptance and Change Complete stay owner decisions. The
recovery standard and review convergence limit are linked, not copied.

## Non-goals

- Runtime escalation to a stronger model (roadmap item 3d) or a profile
  redesign (item 3c).
- The review-routing rules being changed by
  `proportional-fresh-context-review-routing` (item 3b).
- The host instruction file `~/.pi/agent/AGENTS.md`. Seven of today's stops
  (`SERVER_ALREADY_RUNNING`, busy RDP slot) come from its "stop and tell the
  user" rule, which Kit rules cannot override. A separate one-line edit there
  is recommended and is outside this change.
- Raising the reasoning level for a second retry. The owner deferred this
  escalation rule.
- Projects whose `launch-approval` setting is `always-ask` keep their launch
  question; that setting is the project owner's choice. Automatic launches in
  this change apply under `ask-on-escalation` and `never-ask`.
- Any change to the session-handoff helper's code. The existing free-text
  `--approval-source` and `--owner-words` fields already carry plan
  confirmation as the launch approval.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-execution`: the plan's effect envelope is Execute's grant; Execute
  recovers within it under the recovery standard and escalates only to Plan
  Review Stage 2; a stable plan under confirmed execution authority starts
  Execute without another owner question.
- `plan-review`: Plan Review corrects within protected meaning without owner
  approval for up to two justified cycles, launches Execute when stable under
  confirmed authority, checks the envelope and environment readiness, and
  returns to the owner only for protected-meaning changes or true blockers.
- `change-initiation`: plans record an effect envelope and environment-
  readiness tasks; protected-meaning confirmation approves the envelope and
  Execute of the stable reviewed plan unless the owner withholds it.
- `governed-work`: Plan Review after a plan change starts automatically under
  the plan's confirmed execution authority instead of being offered, and so
  does the resumed Change Execute.

## Impact

- Standards: `.openspec-kit/standards/recovery.md`,
  `.openspec-kit/standards/workflow-rules.md`,
  `.openspec-kit/standards/planning-and-exploration.md`,
  `.openspec-kit/standards/harness-workspaces.md`.
- Skills: `.agents/skills/osgk-change-execute/SKILL.md`,
  `.agents/skills/osgk-plan-review/SKILL.md`,
  `.agents/skills/osgk-change-initiate/SKILL.md`.
- Configuration and tests: unchanged.
- Every change planned after delivery records an effect envelope.

## Origin and planning authority

- **Owner objective (standalone):** reduce owner intervention while the Kit
  works on changes. Recovery applies to both Execute and Plan Review; the
  executor only ever escalates to Plan Review; only Plan Review comes back to
  the owner, and only for a protected-meaning change or a true blocker after
  two failed retries; plans grant tests, Windows host and production effects
  broadly; Plan Review on Opus 5.5 medium, planner on Opus 5.5 low, executor
  on GPT 6.1 low (source Pi session `01a154a7-5434-746d-b633-0a69521bc8ab`,
  2026-10-19).
- **Owner direction during planning:** "important that the 2 retries folow
  the recovery rules. retry has to be bounded + justified. (credible chance of
  success via a new approach)."
- **Confirmation:** the owner answered "approve." to the protected planning
  meaning and decisions 1–4 below. The proposal text above preserves that
  meaning.
  1. Run as a standalone change, planned now, implemented after
     `proportional-fresh-context-review-routing` is complete. *(Superseded:
     3b is indefinitely deferred; the owner approved dropping the
     dependency.)*
  2. Confirming a plan also authorizes Execute after stable Plan Review.
  3. Change Review also runs on Opus 5.5 medium. *(Superseded at Plan Review
     round 1: the owner chose isolated Stage 1 Plan Review on medium and kept
     Change Review on Opus low.)*
  4. The name `autonomous-recovery-and-plan-scoped-effect-grants`.
- **Plan Review round 1 owner decisions** (recorded in `plan-review.md`):
  the retry limit is two retries against the same blocker, judged by Stage 2
  from the review history, and resets for a genuinely new blocker; isolated
  Stage 1 Plan Review on Opus medium, other planning and Change Review on Opus
  low; higher reasoning for the second retry deferred; `always-ask` keeps its
  question; privacy, safety, containment and permission failures go directly to
  the owner *(superseded at Plan Review round 4: they go to the owner only
  through Plan Review)*; sensitive effects are named individually and preapproved
  explicitly by the owner in the plan.
- **Roadmap relationship: standalone, informed.** The work overlaps roadmap
  `owner-configured-models-toward-automated-lifecycle-handoffs` item 3d
  (runtime escalation) and 3c (profiles), and edits files that 3b's open
  change also edits. The owner chose to go ahead without the roadmap and
  revise it later, accepting the risks of merge conflicts with 3b and the
  roadmap being out of date until revised. No roadmap writes.
- **Execution timing:** no dependency. The owner approved dropping the 3b
  dependency ("Ok approve") after 3b was indefinitely deferred; if 3b
  resumes, it reconciles with this change.
- **Base:** `main` at `1f19e8915365af5de44aaa5270e8b1d4aee59fed`; branch
  `change/autonomous-recovery-and-plan-scoped-effect-grants`; Paseo workspace
  `wks_ce381359cedcd37c`.
- **Publication policy:** `balanced` (recorded in root `AGENTS.md`).

### Improvement packet scan

- `windows-paseo-workspaces-and-session-handoffs`: related host area, different
  problem (Windows-hosted Paseo). Unused, unchanged.
- `require-minimal-live-behaviour-checks`: related; this plan's proof was
  confirmed without live checks (see Evidence and Acceptance Plan). Unused,
  unchanged.
- `add-bounded-cheap-classifier`, `cross-platform-line-endings`,
  `documentation-family-authoring-in-planning`,
  `optimize-harness-context-compaction`: unrelated, unchanged.

## Smallest complete outcome

- **Outcome baseline:** after plan confirmation, the owner hears only from
  Plan Review, only for protected meaning or a true blocker.
- **Smallest plan considered:** delete "Plan text … is not a grant", have
  Execute launch Plan Review, and fix the model mapping. It would bring back
  patterns 1 and 2 whenever a plan left out environment setup or named
  effects loosely, because Execute would have nothing exact to check.
- **Retained:** the effect envelope (gives Execute a checkable grant) and the
  environment-readiness planning rule (removes pattern 2 at its source).
- **Removed or routed:** stronger-model escalation and profile redesign
  (3c/3d); helper code changes; a second recovery rulebook; live checks.

## Evidence and Acceptance Plan

Details are in `design.md` § Evidence design.

### Automated Evidence 1: Structure and no regressions

`openspec validate autonomous-recovery-and-plan-scoped-effect-grants
--strict`; `./osgk-test` and `./osgk-test --integration` (including the new
model-role assertion and documentation link checks); `git diff --check`; and
`git diff --stat` against the rebased base lists only the Impact paths and this
change's directory.

### Automated Evidence 2: Replay of the 2026-10-19 control returns

Each of the 173 recorded returns is classified against the delivered rules as
*removed* (the new rules would continue without the owner) or *remains*, with
the rule that decides it. Owner replies are not read; the classification uses
the recorded workflow and reason only, with that limitation stated. Every simulated retry names its cause and new
approach, and is checked against the recovery standard's stop rules. The
result table is saved under `evidence/` with the counts per pattern.

### Human Acceptance 1: Owner accepts the rules and the replay

The owner reviews the instruction changes and the replay after Change Review.
Real use in the first governed change after delivery (Execute recovers or
hands off to Plan Review without asking the owner) is the owner's later
observation and is not a gate for this change.

## Plan Review round 4 decisions

- **Safety route (replaces D-D):** "safety failures should go to me … but only
  after they've been reviewed by … plan review. Nothing goes to me except by a
  plan review. The plan review may have a fix to work around it or may decide
  that it isn't a safety issue."
- **D-F:** the envelope covers model calls that delivery itself makes; kit
  lifecycle launches and reviews are governed by the confirmed launch authority
  and reviewer selection (owner: "I agree with your recommendation. Please
  proceed."). Execution authority is unchanged.

## Launch-policy correction (Review Finding 4)

- Owner: "ok update plan + execute." Launches apply the configured
  `launch-approval` policy first. Owner approval of a lifecycle transition,
  including completion, also counts as launch approval. Under
  `ask-on-escalation` no second question is asked. See design Decision 7.
  Execution authority: this direction.
