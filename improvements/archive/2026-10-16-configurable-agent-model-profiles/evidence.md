# Evidence: configurable agent model profiles

Recording this evidence grants no lifecycle, model-selection, or
implementation authority.

## Repository observations

All observations were made at `main` `83837b03`. The branch was created from
the later default tip `81aa7a44`, which adds only an unrelated improvement
packet.

- `.openspec-kit/standards/harness-workspaces.md`, Owner-approved session
  launch, step 3: the agent must ask for the model and reasoning level before
  every launch, and the helper refuses a launch without both
  (`model-choice-required`) and never falls back to the provider default.
- `.openspec-kit/lib/session-handoff/paseo.mjs`: the accepted lifecycle entries
  include `osgk-change-complete`.
- `.agents/skills/osgk-change-review/SKILL.md`, Stop and return: human
  acceptance must be explicit before Change Complete. The skill offers no
  fresh-session launch into Change Complete.
- `.openspec-kit/distribution.txt` lists `.openspec-kit/` as managed payload.
  `.openspec-kit/docs/install-or-upgrade.md` says managed drift stops the
  updater. Project-owned customization currently exists only in the project
  section of `AGENTS.md`, in `openspec/config.yaml`, and in local harness files.
- `improvements/archive/2026-10-15-evaluate-luna-change-execution/`: Sol low is
  the normal executor; the evaluation chose no routing automation or
  configuration.
- `./osgk target-creation-check` for `improvement` /
  `configurable-agent-model-profiles` found no collisions on the default
  branch, live branches, or open pull-request heads.

## Owner decisions in the capture conversation

- Default-tier launches proceed straight away, and the agent announces what it
  is doing.
- Any escalation beyond the normal model is flagged and needs owner approval.
- Model names: Opus 5.5 and Fable 5.1. At the planner's extraordinary tier,
  Fable 5.1 low and Astra low are alternatives; the owner chooses based on usage
  limits and similar factors.
- Settings: the Kit ships the format and a template; the actual choices live in
  a project-owned file outside managed paths.
- "Completion handoff" means handoffs into Change Complete, which will be
  required later.
- The owner can always name a specific model.
