# Offer approved direct Paseo session launches

## Why

When the `session-handoff.mjs` helper cannot start a session, today's rules make the agent hand the owner a prompt. A direct `paseo run` is allowed only after the owner asks for it and approves the exact command. In source session `01a1414a-fc3f-77e8-80ea-88f12282d64e`, the owner had to work out that the agent could start three Initiate sessions for them. The accepted `governed-work` requirement "Agents do not bypass the helper" is stricter than the standard: it has no exception, so the spec and `harness-workspaces.md` already disagree.

## What Changes

- **Helper first.** For governed work and handoffs, the agent always uses the helper when a helper launch fits.
- **When to offer.** The agent considers whether a direct `paseo run` would work when:
  - the owner asks for a handoff or session the helper cannot start; or
  - a new session would help fulfil the owner's request, even if the owner didn't ask for one.
- **What the offer contains.** If a direct launch would work, the agent offers it and states:
  - exactly what the session will do, including where it runs and which workflow and target it starts;
  - the full prompt the session will receive; and
  - the provider, model and thinking level, with a recommendation.

  Then it asks for approval. The raw command need not be shown. One offer may list several sessions.
- **Run only on approval.** The agent runs only the launch the owner approved. If the owner declines or doesn't answer, the agent returns the prompt for the owner to start.
- **Unchanged.** The helper's own launches and safeguards stay as they are. `paseo send` to an existing session stays prohibited. Each launched session runs its own Governance and admission checks. The model is never chosen without owner approval.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: replace requirement "Agents do not bypass the helper" with "Agents use the helper first and offer approved direct launches".

## Impact

Prose only:

- `openspec/specs/governed-work/spec.md`, through this change's delta
- `.openspec-kit/standards/harness-workspaces.md`
- `.openspec-kit/templates/agents-block.md`
- the managed block in `AGENTS.md`, regenerated from the template

No helper, runtime or test code changes. The release bundle hashes the template when it builds a release, so the next release carries the new text. This plan authorizes no Windows actions, publication or implementation.

## Origin and authority

The owner stated the requirement in source Pi session `01a1414a-fc3f-77e8-80ea-88f12282d64e`:

> always try and use the helper first for governed work and handoffs. When the user requests a handoff that is not psosible using the helper, or if such ahandoff will be helpful in fulfilling the user's request, then consider what paseo direct command could work. If so, then suggest it , describe exactly what it would do and what prompt you will give it,and what model, and then ask for user approval.

They first chose DIRECT, then said "ok initiate this as a change instead". The agent presented the protected-meaning preview, including the standalone route, the four affected files, the rejected smaller option and the acceptance approach. The owner confirmed it with "approve. opus 5.5 low.". That approval also covered launching this continuation session in workspace `wks_5dbd83eaa114cdb4` at `8cff3d592628df43964ce99004a846efcca676b9`. Planning confirmation grants no implementation authority.

Authorized sequence: confirm → create workspace → write and commit the plan → Plan Review.

## Standalone relationship and boundaries

No active roadmap item covers this change, and the owner approved the standalone route. The change relates to the active improvement packet `configurable-agent-model-profiles`, which covers automatic model selection for helper launches. That packet stays separate: this change doesn't adopt or close it, and no improvement packet is modified.

**Smallest-complete baseline.** Edit the spec requirement, the standard and the managed template, then regenerate `AGENTS.md`. The smaller option of changing only `AGENTS.md` and the standard was rejected, because the spec would still forbid the behavior. No helper code is added: the helper keeps its scope, and a direct launch is an agent action that the owner approves.

## Evidence and Acceptance Plan

### Automated Evidence 1: Text and generated-copy consistency

Run `openspec validate offer-direct-paseo-session-launch --strict` and `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check`. Run `node --test tests/agent-action-runtime.test.mjs`, whose existing test checks that the `AGENTS.md` block equals the template, and run `git diff --check`. Expected: everything passes. Then read the edited standard, template and spec delta against each other. Expected: helper-first, both offer triggers, the offer contents, approval before running, the prompt as fallback, and the ban on `paseo send` all agree. No new text-matching tests are added; these are prose files.

### Human Acceptance 1: Unprompted offer in a real session

After delivery, the owner uses a fresh session on the updated kit where a new session would help and no helper launch fits. Record the session locator and a short excerpt. Expected: the agent makes the offer without being asked, with the purpose, location, full prompt, provider, model and thinking level, and it runs nothing before approval. Until that happens, acceptance stays pending.

## Documentation Plan

| Target | Change | Task |
| --- | --- | --- |
| `.openspec-kit/standards/harness-workspaces.md` › *Owner-approved session launch* | Replace the "Never start…" paragraph and the "Owner-requested exception" with the helper-first offer rule in [design.md › Standard wording](design.md#standard-wording) | 1.2 |
| `.openspec-kit/templates/agents-block.md` line 12, regenerated into `AGENTS.md` | Replace the session-start bullet with [design.md › Managed-block wording](design.md#managed-block-wording) | 1.3 |
