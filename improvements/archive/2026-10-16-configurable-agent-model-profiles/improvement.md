# Configurable agent model profiles for session handoffs

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Configurable agent model profiles for session handoffs
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

Every fresh-session handoff makes the owner choose a model and reasoning level.
The [launch rule](../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch)
requires the agent to ask before every launch, and the handoff helper refuses
to start without `--model` and `--thinking` (`model-choice-required`). In
practice the right choice follows from the receiving workflow and from how hard
the work has become, so the repeated question adds owner effort without adding
judgment.

The desired outcome:

- the agent selects a model automatically from configured role profiles,
  based on the receiving workflow and the escalation state;
- the owner can change models and add roles by editing settings, because
  available models change often; and
- the owner keeps control of every choice above the normal default.

## Current understanding and evidence

- The current rule forbids default selection: the agent must ask, and the
  helper never falls back to a provider default.
- The helper already accepts `osgk-change-complete` as a launch entry, but
  Change Review never offers a fresh-session launch into Change Complete. The
  completion handoff is therefore missing as a workflow offer, not as helper
  support.
- Roadmap Develop and Improvement Capture launches remain manual, so profiles
  for those workflows have nothing to drive yet.
- The archived Luna evaluation supports Sol low as the normal executor. It
  deliberately avoided routing automation; this proposal adds a small amount at
  the owner's request.
- The Kit has no project-owned settings location. Everything under
  `.openspec-kit/` is managed and replaced on upgrade.

Sources and owner decisions are recorded in [evidence.md](evidence.md).

## Exploration, ideas, and options

1. **One default model per workflow, with no tiers.** This is the smallest
   complete option, but it leaves out the escalation the owner asked for.
2. **Role profiles with escalation tiers (recommended).** Each role adds two
   fields to the smallest option.
3. **Kit-shipped defaults, or settings inside `openspec/config.yaml`.**
   Rejected. Upgrades would overwrite the owner's choices, or Kit keys would sit
   inside OpenSpec's own file.
4. **Automatic difficulty detection.** Rejected. Written triggers are enough
   and easier to check.

## Recommendation and likely value

1. **Role profiles in a settings file.**
   - Each role names the workflows it covers and three tiers: default,
     first-line escalation, and extraordinary.
   - A tier names one model/reasoning pair, several alternatives, or another
     role.
   - The Kit owns the format, the code that reads it, and a commented template.
   - The actual choices live in a new project-owned file outside the managed
     paths, for example `.osgk/agent-profiles.yaml`. This would be the Kit's
     first project-owned settings location. The later change settles its exact
     path and name.
2. **Automatic selection with announcement.**
   - **Default tier:** the agent launches straight away and states the role,
     tier, model, reasoning level, workflow, and reason.
   - **Any tier above default:** the agent flags the escalation, gives the
     trigger and the options, and waits for owner approval before launching.
     This includes a worker escalating to the planner role.
   - **Owner-named model:** this always overrides the profile and counts as
     approval.
   - **No profile file:** today's ask-every-time behaviour remains.
3. **Written escalation triggers.** A starting set:
   - the owner asks for escalation;
   - a review returns the same change once (first-line escalation) or twice
     (extraordinary); or
   - the plan is marked high-risk or cross-cutting.
4. **Completion handoff.** Change Review offers a fresh-session launch into
   Change Complete through the existing helper entry, using the worker profile.
5. **Recommended starting profiles,** supplied by the owner and editable:

| Role | Workflows | Default | First-line escalation | Extraordinary (needs approval) |
|---|---|---|---|---|
| planner | Change Initiate, Plan Review, Change Review, Roadmap Develop/Review* | Opus 5.5 low | Opus 5.5 medium | Fable 5.1 low or Astra low; the owner chooses based on usage limits |
| worker | Change Execute, Change Complete, Discovery/Exploration* | Sol 5.6 low | Opus 5.5 low | Escalates to the planner role |

\* Recorded for later. These entries have no launch path yet.

**Likely value.** Normal handoffs no longer need an owner decision. Escalation
stays visible and approved. Model changes become a settings edit, not a rule
or code change.

## Related proposals and roadmap fit

- This builds on the archived
  [`offer-paseo-session-handoffs`](../../../openspec/changes/archive/2026-10-15-offer-paseo-session-handoffs/proposal.md)
  change.
- It is a sibling of
  [`windows-paseo-workspaces-and-session-handoffs`](../windows-paseo-workspaces-and-session-handoffs/improvement.md),
  which owns Windows launch support.
- No active packet duplicates it. Neither active roadmap
  (`cli-agent-actions`, `openspec-and-governed-workflows`) credibly fits, so
  this stands alone.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research: none

## Boundaries and limitations

- This proposal changes protected workflow meaning: it replaces the
  ask-every-time launch rule. Delivery needs a governed change.
- Isolated Stage 1 review sessions keep their own reviewer routing.
- Escalation never launches without owner approval.
- A per-machine local override file that is not committed is a possible later
  step and is out of scope.
- Windows launches and launches for Roadmap Develop or Discovery remain with
  other work.
- The model identifiers are owner-supplied names. The change must verify them
  against installed providers at launch rather than assume them.
- This packet grants no roadmap, change, implementation, or publication
  authority.
