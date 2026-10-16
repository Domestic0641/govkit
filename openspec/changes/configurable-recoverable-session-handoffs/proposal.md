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
their model from owner settings, check what they are about to launch, recover
from errors that can be safely corrected, never create a duplicate session, and
never change what the owner approved.

1. **Role profiles in two layers.**
   - A Kit default profiles file, `.openspec-kit/config/agent-profiles.yaml`,
     is managed payload and replaced on upgrade. It holds the owner's
     cross-project table.
   - An optional project overlay, `.osgk/agent-profiles.yaml`, is project-owned
     and outside the managed paths. The overlay wins per role and per tier;
     there is no other merge logic.
   - Each role names the workflows it covers and three tiers: `default`,
     `first-line` and `extraordinary`. A tier names one model/reasoning pair,
     several alternatives, or another role.
   - Starting roles:
     - **planner** — Change Initiate, Plan Review and Change Review: Opus 5.5
       low, then Opus 5.5 medium, then Fable 5.1 low or Astra low as the owner
       chooses.
     - **worker** — Change Execute: Sol 5.6 low, then Opus 5.5 low, then the
       planner role.
     - Change Update, Change Complete and work-transition launches are not
       mapped in the starting table, so they keep asking until the owner adds
       them in settings.
     - **reviewer** — isolated Stage 1 review: uses the planner role. The
       agent judges whether a review warrants escalation; escalation still
       needs owner approval. The `pi-reviewer` provider stays fixed.
   - Model names are owner-supplied examples, checked at launch, never
     assumed valid.
2. **Choosing a model.**
   - **Default tier:** launch straight away and state the role, tier, model,
     reasoning level, workflow and reason.
   - **Any tier above default:** flag the escalation, give the trigger and the
     options, and wait for owner approval. The helper refuses a non-default
     tier without recorded approval words.
   - **Owner-named model:** always overrides the profile and counts as
     approval.
   - **No usable profile:** ask every time, as today. This applies when the
     merged settings have no role for the workflow or the configured pair
     fails validation.
   - **Written triggers:** the owner asks; a review returns the same change
     once (first-line) or twice (extraordinary); or the plan is marked
     high-risk or cross-cutting. For the reviewer role the agent may also
     recommend escalation, for example for Deep or Adversarial rigor.
3. **Pre-launch checks.** Provider, model and reasoning level must appear in
   the provider's live model inventory and be compatible. Required arguments
   and the workspace must be valid. Titles are short, identifying and capped at
   200 characters; the full approval details stay in the packet.
4. **Recovery.**
   - **Confirmed rejection (no session created):** correct only how the launch
     is expressed and retry, within three attempts in total. Stop if the same
     failure repeats.
   - **Allowed corrections:** shortening the title, an alias that
     unambiguously names the approved model, and the one equivalent argument
     format.
   - **Never:** a different model, reasoning level, workspace, task or approval
     scope.
   - **Unavailable or ambiguous model:** follows the profile's approval rules;
     never a recovery fallback.
   - **Uncertain outcome:** reconcile against the session records before any
     retry. An existing session is adopted, not duplicated.
   - **Attempt record:** the result reports the original request, each error,
     each correction and the resulting session.
5. **Checking the launched session.** After launch, both helpers confirm the
   observed provider, model, reasoning level and workspace match what was
   approved. The review helper already checks the pair; the lifecycle helper
   gains the check.
6. **Rules, documentation and tests.** Replace the ask-every-time
   launch rule, update the reviewer-selection rule,
   ship the commented Kit default, and add focused helper tests.

**BREAKING (protected meaning):** the accepted requirement "OSGK never chooses
the model or reasoning level" is replaced by owner-configured profile
selection. Without a usable profile the old behaviour is unchanged.

**Out of scope:** the Change Review → Change Complete completion handoff and
every other new lifecycle launch path (to be developed later with other
lifecycle routing); Windows support; automatic difficulty detection; a
per-user or per-machine config outside the repository; settings inside
`openspec/config.yaml`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: lifecycle launches select from role profiles with
  approval-gated escalation; pre-launch validation and title cap; bounded
  correction and retry after confirmed rejection; reconciliation before retry
  and duplicate prevention; post-launch identity check.
- `governed-review`: the local reviewer pair may come from the reviewer
  profile in the selection precedence, and the same validation, recovery and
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
- **Reviewer role added**, overriding the proposal's "Stage 1 sessions keep
  their own routing"; the review helper has the same repeated question.
- **Completion handoff removed**, to be developed with other lifecycle routing.
- **Recovery, validation, title cap and post-launch check added** after the
  title-length launch rejection.

## Planning provenance

- Owner approved combined governed change planning in Paseo session a72d4d5.
- In source session cc0d9b9 the owner confirmed the scope: "Take completion
  out. Can be developed with other lifecycle routing. Include reviewer.
  Reviewer is the planner profile and the agent can assess if it should be
  escalated. Approve standalone and archiving proposal."
- The change name was left to the agent and accepted with the plan.
- Planning was continued in this workspace through an owner-approved Opus 5.5
  low handoff ("Handoff to opus 5.5 low").
- Planning grants no implementation authority.

## Plan baselines

- **Smallest complete version:** a 200-character title cap plus retry after a
  confirmed rejection.
- **Retained beyond it, each at explicit owner request:** profiles with
  approval-gated escalation (removes the repeated question); the reviewer
  role; the Kit default with project overlay (one config for every project);
  uncertain-outcome reconciliation (without it any retry risks a duplicate).
- **Rejected:** settings inside `openspec/config.yaml` (Kit keys in OpenSpec's
  file); automatic difficulty detection (written triggers are enough); a
  persistent attempt registry (the attempt record lives in the helper result).

## Evidence and Acceptance Plan

- Automated Evidence 1: Profile loading merges the Kit default and the project overlay per role and per tier, resolves role references without cycles, and reports a missing or malformed file as "no usable profile".
- Automated Evidence 2: Selection launches the default tier without a question, refuses a non-default tier without escalation approval words, and treats an owner-named pair as approved.
- Automated Evidence 3: Pre-launch validation refuses an unknown provider, model or reasoning level against a stubbed inventory before any `paseo run`, and resolves an alias only when exactly one inventory model matches.
- Automated Evidence 4: Session titles are built from entry and change, never from `--handoff`, and never exceed 200 characters.
- Automated Evidence 5: A confirmed rejection is corrected and retried within three attempts, a repeated identical failure stops, and no correction changes model, reasoning, workspace, task or approval.
- Automated Evidence 6: An uncertain start is reconciled against the session list; one match is adopted, none permits one unchanged retry, and several matches stop without a launch.
- Automated Evidence 7: Both helpers refuse after launch when the observed provider, model, reasoning or workspace differs from the approved request, and report the attempt record.
- Automated Evidence 8: The existing session-handoff, governed-workspace and full repository test suites pass, and strict OpenSpec validation passes.
- Automated Evidence 9: One real Linux lifecycle launch through the profile default tier on this host reports `launched` with a matching observed identity, and the launched session is then archived.
- Human Acceptance 1: The owner reads the Kit default profiles file and the rewritten launch rule and confirms they express the intended roles, tiers and approval behaviour.

## Impact

- Code: `.openspec-kit/lib/session-handoff/` (new `profiles.mjs` and
  `launch.mjs`; `paseo.mjs`, `review.mjs`, `index.mjs`),
  `.openspec-kit/bin/session-handoff.mjs`.
- Configuration: new managed `.openspec-kit/config/agent-profiles.yaml`; the
  first project-owned settings location `.osgk/agent-profiles.yaml` (optional,
  not created by this change).
- Standards and docs: `harness-workspaces.md`, `review-and-response.md`,
  `isolated-agent-profiles.md`, `.openspec-kit/docs/install-or-upgrade.md`.
  No lifecycle skill changes.
- Tests: `tests/session-handoff.test.mjs`.
- No new dependency; the existing readable-YAML reader is reused.
