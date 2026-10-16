## Why

Every lifecycle handoff and every local isolated Stage 1 review makes the owner
choose a model and reasoning level. The [launch rule](../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch)
requires the question, and the helpers refuse without a pair
(`model-choice-required`, `local-choice-and-pair-required`). In practice the
right choice follows from the receiving workflow and from how hard the work has
become, so the question adds owner effort without adding judgment.

Launch failures are also handled crudely. The lifecycle helper uses the whole
`--handoff` text as the session title (`paseo.mjs`, `--title` argument), which
caused a recent rejection. Both helpers treat every start exception as
`start-unproved-no-retry`, so a launch that was clearly rejected before any
session existed is never corrected, and an uncertain outcome is never checked
against the session records.

## What Changes

**Outcome.** Lifecycle handoffs and isolated Stage 1 review launches choose
their model from owner settings, say what they will launch before launching,
check it, recover from errors that can be safely corrected, never create a
duplicate session, and never change what the owner approved.

1. **Model roles in two layers.**
   - A Kit default, `.openspec-kit/config/model-roles.yaml`, is managed
     payload and replaced on upgrade. It holds the owner's cross-project table.
   - An optional project overlay, `.osgk/model-roles.yaml`, is project-owned
     and outside the managed paths. The overlay wins per role, per tier and for
     the `launch-approval` setting; there is no other merge logic.
   - Each role names the workflows it covers and three tiers: `default`,
     `first-line` and `extraordinary`. A tier names one model/reasoning pair or
     another role; an absent higher tier means the owner names the pair when
     escalating.
   - Starting roles:
     - **planner** — Change Initiate, Plan Review, Change Review and isolated
       Stage 1 review (`stage-1-review`): Opus 5.5
       low, then Opus 5.5 medium, then (extraordinary) the owner names Fable 5.1
       low or Astra low at escalation.
     - **worker** — Change Execute and Change Complete: Sol 5.6 low, then Opus 5.5 low, then the
       planner role (the owner names that pair at escalation).
     - No separate reviewer role: isolated review uses the planner role and
       the agent judges whether a review warrants escalation. An escalated
       review posture of the planner is deferred to the future escalation
       change. The `pi-reviewer` provider stays fixed.
     - Change Update is never launched (item 8). In-stage work launches are
       not mapped, so they keep asking.
   - Model names are owner-supplied examples, checked at launch.
2. **One `launch-approval` setting** for lifecycle and review launches:
   - `always-ask` (the Kit default): the agent states the route, role, tier,
     pair and reason and launches only after the owner's yes. For review,
     local is the stated default and external is offered as the alternative.
   - `ask-on-escalation`: the default tier launches after the statement;
     any tier above default waits for approval.
   - `always-external`: no local session; lifecycle handoffs return the manual
     packet and reviews use the External Advisory handoff.
   - An explicit choice by the owner, the controlling plan or Direction
     (a named pair or external) wins over the setting and counts as approval.
     `never-ask` is deferred to roadmap item 2 and unknown now.
   - Under `always-ask` a request without a pair,
     and the Initiate continuation, still get the statement and wait for yes.
   - The project overlay can set `launch-approval`; the Kit default is
     `always-ask`.
   - No usable role for the workflow keeps today's question.
3. **Escalation is situational and owner-approved.** The agent may recommend a
   higher tier with its reasons; every escalation needs the owner's approval
   under every setting. Automatic escalation criteria — escalating only when
   the same issue recurs unresolved, aligned with the recovery and
   proportional review rules — are a later roadmap item.

4. **Pre-launch checks.** Provider, model and reasoning level must appear in
   the live inventory. Titles are helper-built, never from handoff text, and
   capped at 200 characters or the observed Paseo limit if lower.
5. **Recovery.**
   - **Proven rejection before creation:** retry at most once, shortening only
     the title, after the source-proven validation signature in design D4
     matches the submitted title and reconciliation finds no session. A word
     such as `title` or an empty list is not proof. Unknown signatures and
     title-bearing timeouts/transport errors stop without retry. Any other
     correction class needs a Change Update first.
   - **Never:** a different model, reasoning level, workspace, task or approval.
   - **Unavailable or ambiguous model:** stop; never a recovery fallback.
   - **Uncertain outcome:** reconcile against the session list first. One
     match is inspected before adoption; archived, unverifiable, mismatched
     or several candidates stop without retry. No match after an uncertain
     result stops as `ambiguous`.
   - **Attempt record:** the result reports request, errors, corrections and
     resulting session.
6. **Post-launch check.** Both helpers confirm the observed provider, model,
   reasoning and workspace before sending the packet.
7. **Rules, documentation and tests.** One canonical *Model roles* section in
   `harness-workspaces.md`, linked from the reviewer standard; the rewritten
   launch and reviewer-selection rules; the commented Kit default; focused
   helper tests. `harness-workspaces.md` is also streamlined for reading
   without removing any rule (Change Review owner feedback).
8. **Fresh sessions only at workflow entries that benefit** (Change Review
   owner feedback, Feedback Items 3 and 4). Sessions follow consequences, not
   phases. A fresh session is offered on entry into Change Initiate, Plan
   Review from Execute (plan-changing feedback), Change Execute and Change
   Complete (from Change Review, worker role). Plan Review after Initiate or
   Update continues in the producing session; only Stage 1 leaves, when
   Preflight selects isolation. Change Review after Execute starts in the
   Execute session: Preflight runs there, and an in-context review keeps
   Stage 1, Stage 2 and delivery-only fixes there. A fresh planner session
   continues the review only when Preflight selects isolated Stage 1 or Stage
   2 finds a planning consequence. Change Update never gets a fresh session:
   it runs in the session whose Stage 2 confirmed the correction, and the
   helper refuses it as a launch entry. Moving to a fresh session is a
   governed transition, not a control return; a launch yes that the setting
   requires is part of the transition.

**BREAKING (protected meaning):** the accepted requirement "OSGK never chooses
the model or reasoning level" is replaced by owner-configured model roles.
Consumer effect: every project that upgrades receives this Kit owner's role
table with `always-ask`; the Initiate continuation also asks for a yes on its
pair unless the owner named one, so launches change from "name a model" to "here is the
planned model, yes?". A project changes models or the setting in its own
`.osgk/model-roles.yaml`; it cannot edit the managed file. Changing the shared
default needs a governed Kit change and a release.

**Out of scope:** any lifecycle launch path beyond item 8; Windows support; automatic difficulty detection; a
per-user or per-machine config outside the repository; settings inside
`openspec/config.yaml`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: lifecycle launches select from role profiles with
  approval-gated escalation; pre-launch validation and title cap; bounded
  correction and retry after confirmed rejection; reconciliation before retry
  and duplicate prevention; post-launch identity check; fresh sessions
  routed by consequence (Plan Review after Initiate and Change Review after
  Execute start in the producing session); a session move is a governed
  transition, not a control return.
- `governed-review`: the local reviewer pair may come from the planner
  role in the selection precedence, and the same validation, recovery and
  duplicate prevention apply to the review launch.
- `plan-review`: rigor informs the agent's reviewer-escalation recommendation
  rather than the pair it recommends in a question.

## Roadmap relationship

Standalone, by the owner's informed decision in source session cc0d9b9
("Approve standalone and archiving proposal"). None of the active roadmaps
covers this work: `cli-agent-actions` and `openspec-and-governed-workflows`
touch neither handoffs nor model choice, and `direct-integration-and-clean-branches`
only lists this proposal's old merged branch as cleanup. Disclosed effects:
no roadmap item is created, activated or reordered; this change edits the same
session-handoff helper the archived
[`offer-paseo-session-handoffs`](../archive/2026-10-15-offer-paseo-session-handoffs/proposal.md)
change built; the sibling `windows-paseo-workspaces-and-session-handoffs`
proposal stays unchanged for later. No roadmap writes belong to this change.

Planned relationship (Plan Review round 3, owner-approved): this change is
intended to become item 1 of a new roadmap toward automated lifecycle
handoffs, developed separately through `osgk-roadmap-develop`. Item 2 there
covers automatic escalation criteria aligned with recovery and proportional
review rules; a later item covers automated handoffs, woven into
`cli-agent-actions` as effects. This change does not depend on that roadmap
existing and makes no roadmap writes. Its recorded origin stays standalone;
any roadmap mapping is the roadmap's own record, reconciled at Change
Complete as a roadmap-layer effect.

## Sequencing and overlap

At planning time no active change branch touches
`.openspec-kit/lib/session-handoff/`, `.openspec-kit/bin/session-handoff.mjs`
or `harness-workspaces.md`. The creation duplication check found no name
collisions. Execute re-checks `origin/main` for these paths before editing.

## Origin and adopted proposal

This change adopts the improvement proposal
[configurable agent model profiles](../../../improvements/archive/2026-10-16-configurable-agent-model-profiles/improvement.md)
(evidence in its `evidence.md`). The proposal stays advisory. Owner decisions
since capture narrowed or changed it:

- **Kit default plus project overlay** replaces the proposal's project-only
  settings file, because the owner uses one config across projects.
- **Review covered by model roles**, overriding the proposal's "Stage 1
  sessions keep their own routing"; the review helper has the same repeated
  question. A separate reviewer role was first planned and delivered, then
  removed at Change Review: `stage-1-review` maps to the planner role.
- **Completion handoff removed**, to be developed with other lifecycle routing.
- **Recovery, validation, title cap and post-launch check added** after the
  title-length launch rejection.
- **`launch-approval` setting added** in Plan Review round 1 Stage 2, with
  `always-ask` as the Kit default for lifecycle and review launches.

## Planning provenance

- Owner approved combined governed change planning in Paseo session a72d4d5.
- In source session cc0d9b9 the owner confirmed the scope: "Take completion
  out. Can be developed with other lifecycle routing. Include reviewer.
  Reviewer is the planner profile and the agent can assess if it should be
  escalated. Approve standalone and archiving proposal."
- The change name was left to the agent and accepted with the plan.
- Planning was continued in this workspace through an owner-approved Opus 5.5
  low handoff ("Handoff to opus 5.5 low").
- Plan Review round 1 Stage 2, owner: "Local will be the new default but the
  agent should say what they are going to do first and seek a yes. Any
  escalation beyond the default model for a given profile is needed." and
  "Can we have a setting (always ask, never ask, ask on escalation, always
  external)? For osgk the setting can start with always ask. And this applies
  to reviews as well as other lifecycles. Agree w the other recommendations."
- Plan Review round 2, owner: "There should a project overlay for this setting
  as well but default can be always ask."; "Decision 1 - if I ask for a session
  and give the model then that counts as approval. 2 yes".
- Plan Review round 3, owner: "Escalation should only occur when the same issue
  comes up and is not resolved multiple times... The assessment should be
  situational." and "approve scaling this change down to as item one and then
  approve developing the roadmap." Automatic escalation criteria moved to the
  roadmap's item 2.
- Plan Review round 4, owner: "Number one, I agree, number two let's defer
  never ask. All right, please launch roadmap and also make these
  corrections." Read as accepting decisions 1–3 and the listed fixes.
- Round 6, owner: “Approve and proceed with a final bounded in context review.”
  This confirms exact IDs only, no tier alternatives, no `--choice-index` or
  separate `--confirm`, at most one source-proven safe title retry, and the
  consolidated correction → bounded in-context Plan Review sequence recorded
  in `plan-review.md`. It does not authorize implementation.
- Change Review, Human Acceptance 1, owner: "I think we can just remove the
  reviewer because ... in the future ... it'll be an escalation posture from
  the planner ... So that should just be removed for now. And just let's look
  at shortening the ... harness workspaces a little bit. Don't remove content
  or cause a regression". The owner then confirmed both corrections as
  recorded in `findings.md` Feedback Item 2.
- Planning grants no implementation authority.

## Plan baselines

- **Title-failure baseline:** a 200-character title cap and a safe stop on
  start failure. This alone is not the complete confirmed outcome: owner
  settings, reviewer selection and recovery adoption are also retained.
- **Smallest complete delivery of that outcome:** the existing two profile
  files and fixed merge, one approval table, and one shared launch path.
  Recovery lists candidates, inspects only a unique match, and permits at
  most one title retry after source-proven rejection before creation. A
  blanket stop would omit the approved recovery outcomes; broad error-text
  matching could duplicate sessions and is rejected.
- **Why these parts remain, each at explicit owner request:** profiles with
  approval-gated escalation (removes the repeated question); model-role
  selection for isolated review; the Kit default with project overlay (one config for every project);
  uncertain-outcome reconciliation (adopts a session a failed-looking start
  created); the `launch-approval` setting.
- **Rejected:** settings inside `openspec/config.yaml` (Kit keys in OpenSpec's
  file); automatic difficulty detection and automatic escalation criteria (roadmap item 2); a
  persistent attempt registry (the attempt record lives in the helper result).

## Evidence and Acceptance Plan

- Automated Evidence 1: Model-role loading merges the Kit default and the overlay per role, per tier and for `launch-approval`, resolves role references without cycles, and reports a missing or malformed file as no usable role.
- Automated Evidence 2: Each `launch-approval` value behaves as specified for lifecycle and review launches: `always-ask` refuses a default-tier role launch without `launch-statement-yes` even when request words exist, accepts recorded escalation approval alone for a higher tier, and refuses escalation without that approval, `ask-on-escalation` launches the default tier and refuses escalation without approval, `always-external` starts nothing unless an explicit local choice exists, unknown values (including `never-ask`) mean `always-ask`; an owner-named pair counts as approval.
- Automated Evidence 3: Pre-launch validation refuses an unknown provider, model or reasoning level against a stubbed inventory before any `paseo run`, accepts exact inventory IDs only, and lists the valid IDs; the read-only `profile` operation starts nothing.
- Automated Evidence 4: Session titles are built from entry and change, never from `--handoff`, and never exceed the lower of 200 characters and the observed limit.
- Automated Evidence 5: The source-proven pre-creation title-validation signature and submitted-title check in design D4 permit at most one shortened-title retry after reconciliation finds no session; title-bearing timeout/transport, unknown or malformed errors, delayed creation and repeated failure never cause another start. Focused fixtures exercise the classifier and conditional retry; no correction changes model, reasoning, provider, workspace, task, packet or approval.
- Automated Evidence 6: An uncertain start is reconciled by marker and canonical workspace, then a unique candidate is inspected before adoption. A list without a model field remains usable; only verified non-archived matching provider/model/thinking/cwd permits adoption. Missing fields, inspect failure, archived state, mismatch, several candidates or no match stop without another start or packet send.
- Automated Evidence 7: Both helpers refuse after launch when the observed provider, model, reasoning or workspace differs from the approved request, and report the attempt record.
- Automated Evidence 8: The existing session-handoff, governed-workspace and full repository test suites pass, and strict OpenSpec validation passes.
- Automated Evidence 9: One real Linux `osgk-plan-review` launch on this host, selected from the planner default tier with `launch-statement-yes`, no `--model` and the evidence script's test-only packet-withholding option, reports `launched` with a matching observed identity and sends no packet; the session is stopped and archived, and then repository and session-list checks show no other change.
- Automated Evidence 10: `stage-1-review` resolves to the planner's pair at every tier; the shipped file has no `reviewer` role; an overlay that maps `stage-1-review` to another role without replacing the planner's `workflows` is malformed.
- Automated Evidence 11: The streamlined `harness-workspaces.md` keeps every rule: a rule-by-rule old-to-new map in `evidence.md` accounts for each normative sentence, every heading anchor linked from the repository still resolves, and the repository suite passes.
- Automated Evidence 12: The helper refuses `osgk-change-update` as a lifecycle launch entry, returns the manual handoff and runs no Paseo command; `osgk-change-complete` resolves to the worker pair at every tier; the shipped file maps Change Complete to the worker.
- Automated Evidence 13: A read-through of `harness-workspaces.md`, `workflow-rules.md`, the agents-block template and its generated copies, `osgk-change-review`, `osgk-change-execute`, `osgk-plan-review` and `osgk-change-initiate` finds no text that offers a fresh session for Plan Review from Initiate or for Change Review from Execute without isolation or a planning consequence, and none that treats a governed session transition as a control return; same-context delivery remediation and Change Update remain.
- Human Acceptance 1: The owner reads the Kit default model-roles file, the *Model roles* section and the rewritten launch rule, and confirms they express the intended roles, tiers, `launch-approval` values and approval behaviour.

## Impact

- Code: `.openspec-kit/lib/session-handoff/` (new `profiles.mjs` and
  `launch.mjs`; `paseo.mjs`, `review.mjs`, `index.mjs`),
  `.openspec-kit/bin/session-handoff.mjs`.
- Configuration: new managed `.openspec-kit/config/model-roles.yaml`; the
  project-owned settings file `.osgk/model-roles.yaml` (optional,
  not created by this change).
- Standards and docs: `harness-workspaces.md`, `review-and-response.md`,
  `isolated-agent-profiles.md`, `.openspec-kit/docs/install-or-upgrade.md`.
  Lifecycle skill text: `osgk-plan-review` steps 4 and 8, `osgk-change-review` step 4, `osgk-change-initiate` continuation (links only). Fresh-session correction (item 8): `osgk-change-review` acceptance handoff offers the Change Complete launch; `osgk-change-update` workspace transfer returns the manual handoff. Consequence routing (item 8, Feedback Item 4): `osgk-change-review` Preflight and Stage 2 routing; the automatic-handoff paragraph of `workflow-rules.md`, `.openspec-kit/templates/agents-block.md` and the generated `AGENTS.md` managed block (installed projects receive the wording on upgrade).
- Tests: `tests/session-handoff.test.mjs`.
- No new dependency; the existing readable-YAML reader is reused.
