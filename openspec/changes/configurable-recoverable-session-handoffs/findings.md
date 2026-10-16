# Change Review findings

## Feedback Item 1 — Paseo settings and profiles

Source: owner’s “Yes. And can you ask them about whether we should be using the attached paseo features”, with two settings screenshots transcribed into the reviewer feedback. The yes approved one reviewer launch, not feature activation or architecture changes.

Disposition: answered as advisory input; no delivery correction. Saved profiles overlap with selection but do not replace the reviewed repository-owned workflow/tier/approval contract. Installed 0.11.2 protocol source actually includes `thinkingOptionId` in `AgentProfileSchema`, correcting the reviewer’s screenshot-based uncertainty about reasoning support. Profiles also contain provider/model/mode, feature values and notes. They are persisted under daemon `agentProfiles`; run command source exposes no `--profile` option. A future bounded adapter assessment could be worthwhile, but no conclusion about all upstream APIs or future versions is claimed.

Paseo tools and orchestration skills should not be enabled for these governed/reviewer sessions merely because they are available: the present helper and read-only containment deliberately limit session/worktree/schedule control. That is a scope-specific recommendation, not a claim that the upstream features are inherently unsafe. Browser access to logged-in state is unnecessary for this work and should stay off. No settings, skills or profiles were installed or changed.

System prompt: installed agent-manager source propagates daemon appendSystemPrompt, and Pi composes it into the generated integration extension. The persisted host config has no nonempty daemon appendSystemPrompt. This does not prove all effective runtime/environment inputs; it does establish that the global prompt is a containment consideration, not isolated by `--no-context-files`. Recommend leaving it empty for isolated review rather than adding governance rules there. No claim that the screenshot alone proved contamination is retained.

Sources inspected: installed CLI 0.11.2 `dist/commands/agent/run.js`; nested protocol `dist/agent-profile.js`; server `dist/server/server/persisted-config.js`, `agent/agent-manager.js`, `agent/providers/pi/agent.js`; selected config fields only (no private values copied). No live profile-selection or prompt-scope experiment was performed. These limits preserve the owner’s question without expanding this delivery.

## Review Finding 1 — evidence-only launch surfaces (low)

Source: isolated Stage 1 at `27800dbc`. The programmatic withholdPacket option and conditional over-limit title fixture are planned and disclosed by D3/D4 and Tasks 2.2/4.4. Disposition: no required correction. They satisfy the approved host-proof and conditional-branch obligations; the normal title builder remains capped and no shipped withhold CLI flag was added. Do not turn either into a supported orchestration mode. The optional maintainer comment is not required for acceptance and is not implemented during review.

No blocking finding or newly introduced-defect correction batch is required. This is review stability, not Human Acceptance or completion.

## Feedback Item 2 — reviewer role and harness-workspaces length

Source: owner feedback at Human Acceptance 1, baseline `d04f4ab4`. The owner said the reviewer role “should just be removed for now”, because escalated review will later be an escalation posture of the planner. The owner also asked to streamline `harness-workspaces.md` (“Don't remove content or cause a regression”). The owner confirmed both corrections.

Disposition: protected-plan correction, routed Change Update → Plan Review → Change Execute → this Change Review. Human Acceptance 1 is on hold. Delivery is not otherwise defective.

Correction 1 — remove the reviewer role:
- `model-roles.yaml`: delete `reviewer`; add `stage-1-review` to the planner's `workflows`.
- `lib/session-handoff/profiles.mjs`, `review.mjs` and their tests: isolated Stage 1 resolves through the planner role.
- `harness-workspaces.md`, `isolated-agent-profiles.md`, `osgk-plan-review/SKILL.md`: say “the planner role” instead of “the reviewer role”.
- Change `design.md`, `tasks.md`, `specs/governed-work`, `specs/governed-review`: remove reviewer-role requirements and scenarios. Add a design note that escalated review is a future planner escalation posture, deferred to the escalation change.
- Behaviour is unchanged, because the reviewer referenced the planner at every tier. Earlier evidence files stay as they are. Main `openspec/specs` change only through archive sync.

Correction 2 — streamline `harness-workspaces.md` without removing content:
- Add a short owner-facing summary first.
- Split “One project, one change workspace” under subheadings, and make the branch-state cases one table.
- In the launch steps, link to Model roles and Bounded launch recovery instead of restating them.
- Make the Model roles merge and validation rules a short list.
- Tighten wording. Keep every heading that other documents link to.
- Proof: a rule-by-rule equivalence check (old → new) recorded in `evidence.md`, link and anchor checks, and the existing helper test suite.

Also committed with the other evidence files at the owner's direction: `evidence/plan-review-r6-stage1.md` (SHA-256 `33f7b1ea…`, unchanged).

## Feedback Item 3 — which workflow entries get a fresh session

Source: owner feedback after Change Update `7f311c91` and Plan Review round 7 (`320b63e5`). Going from Change Review to Change Update, the agent offered a fresh session. The owner said this is not wanted: "Moving into change update really isn't ever needed fresh context because that's just implementing the review findings." The owner then set the rule and directed "update the current plan to reflect that", reconciled with the round 7 update.

Cause: `harness-workspaces.md` › *Owner-approved session launch* lists Change Update as a helper handoff, the helper accepts `osgk-change-update` as a lifecycle entry, and no rule keeps the correction loop in one session.

Disposition: protected-plan correction, routed Change Update → Plan Review → Change Execute → this Change Review. Human Acceptance 1 stays on hold.

Correction 3 — the fresh-session rule:
- Encourage (offer) a fresh session on entry into Change Initiate, Plan Review (from Initiate or Execute), Change Execute, Change Review (from Execute) and Change Complete (from Change Review).
- Change Complete maps to the worker role.
- Change Update never gets a fresh session. It runs in the Plan Review or Change Review session whose Stage 2 confirmed the correction. The helper refuses `osgk-change-update` as a launch entry and returns the manual handoff.
- Plan Review after Change Update runs in the same session. The one exception is when the agent judges that isolated-context review is warranted; that review uses the existing isolated Stage 1 route.
- For plan-changing feedback during Change Execute, a fresh planner session enters Plan Review; its Stage 2 runs Update and the follow-up Plan Review in that session; a fresh Execute session then resumes.
- This brings the Change Review → Change Complete handoff, previously out of scope, into this change.

## Feedback Items 2–3 — correction review resolution

Reviewed correction delivery `84fdb72a` against Plan Review rounds 7–8. Reviewer indirection is removed; planner owns `stage-1-review`; the harness rule map preserves existing safeguards and linked headings. Update is refused as a helper launch, Complete maps to worker, and the rules/skills preserve the approved same-session correction loop. Focused tests 35/35, repository suite 87/87, strict validation and diff checks pass. Stage 2: corrections resolved, no new blocking finding; Human Acceptance 1 remains pending. No acceptance, completion or publication inferred.

## Feedback Item 4 — route sessions by consequence, not by phase

Source: owner feedback at Human Acceptance 1, baseline `3221b7d7`. The owner set out the long-term context model: the planning context owns Initiate, Plan Review, Stage 2 dispositions and Change Update; execution gets a fresh context; isolated reviewers only when Preflight requires them. Asked why the same-turn mutation-to-review rule exists, the owner then directed: "don't stop" and "must stay in context" need to be differentiated; "moving into a new session is not stopping"; a launch that needs approval "is a governed transition", not a control return. Same-context review that is not deep or adversarial need not move to a new session; corrections that only need execution stay with the executor; route to a planning agent "only where there are planning consequences". The owner confirmed (a)+(b)+(c) below with this file inventory: "approve both decisions. go ahead."

Why the same-turn rule existed: agents stopped after checkpoints and the owner had to type "continue" (archived improvement *Preserve control and progress continuity through Happy*), and the mutation owner must not choose its own review depth. It predates session launches, so "same turn" stood in for "don't stop".

Disposition: protected-plan correction, routed Change Update → Plan Review in this session → Change Execute → Change Review. Human Acceptance 1 stays on hold.

Correction 4:
- **(a) Plan Review after Initiate stays in the planning session.** Remove it from the fresh-session entries. Plan Review after Initiate or Update continues in the producing session; only Stage 1 leaves, when Plan Review Preflight selects isolation.
- **(b) Change Review after Execute starts in the Execute session.** Replaces the fresh-session offer for Change Review from Execute. Preflight stays review-owned and runs in the Execute session. When it keeps Stage 1 in context, Stage 1, Stage 2 and delivery-only fixes stay there. A fresh planner session continues the review only when Preflight selects isolated Stage 1 (the planner presides over Stage 2 and dispatches the reviewer) or when Stage 2 finds a planning consequence (the planner presides over Stage 2, then Update → Plan Review, then a fresh Execute session). The review records transfer through a durable checkpoint.
- **(c) A governed session transition is not a control return.** The automatic-handoff rule means "continue without stopping"; continuing may move to a fresh session through the helper. Asking for a launch yes that `launch-approval` requires is part of that transition. A declined or unavailable launch returns the manual handoff.

Unchanged: same-context delivery remediation and same-context Change Update; accepted `change-execution`, `change-review` and `governed-review` specs; isolation thresholds; roles, `launch-approval`, recovery, helper code and tests.

Deferred by owner decision: "every change should have an isolated plan review and an isolated change review for the first time", with same-context review only for later rounds. This changes review-independence rules, not session routing; it goes to roadmap `owner-configured-models-toward-automated-lifecycle-handoffs` item 2 through Roadmap Develop.
