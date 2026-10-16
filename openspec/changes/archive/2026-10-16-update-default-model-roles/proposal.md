## Why

The Kit's shipped model-role defaults no longer match how the owner wants
governed sessions to run. Three problems sit behind that:

- Isolated plan review and isolated change review share one model lookup,
  `stage-1-review`, so they cannot use different models.
- The `governed-work` spec and the install guide state the current default
  values. Each time a default changes, they go stale.
- A test pins specific shipped model names, so it fails whenever a default
  changes.

## What Changes

- **Separate isolated review profiles.** The session-handoff helper looks up
  `stage-1-plan-review` for an isolated plan review and `stage-1-change-review`
  for an isolated change review. The shared `stage-1-review` key is removed.
- **New Kit defaults** in `.openspec-kit/config/model-roles.yaml`:

  | Workflow | Role | Default pair |
  | --- | --- | --- |
  | Change initiate, plan review, change review, isolated change review | `planner` | `claude-bridge/claude-opus-5-5`, low |
  | Isolated plan review | `plan-reviewer` (new) | `claude-bridge/claude-opus-5-5`, medium |
  | Execute, complete | `worker` | `openai-codex/gpt-6.1-sol`, low |

  `launch-approval` becomes `ask-on-escalation`. Existing escalation tiers for
  `planner` and `worker` stay as they are.
- **Location, not values.** The spec and the install guide say that the Kit
  default lives in the managed `.openspec-kit/config/model-roles.yaml`. They no
  longer name its values. The rule that a missing or unknown setting means
  `always-ask` stays.
- **Role wording.** Specs and guidance that say "the planner role" for isolated
  review now refer to the role that covers the review kind's Stage 1 workflow.
- **Tests check shape, not values.** The shipped-file test checks that the file
  loads, every role has a default pair, a valid setting exists, and every
  lifecycle workflow and both isolated review keys map to exactly one role. A
  new test checks that each review kind looks up its own key.
- **BREAKING (overlays only):** a project overlay that maps `stage-1-review`
  no longer matches any lookup. That fails closed: the owner is asked for a
  pair. The install guide tells owners to delete the old key, and to clear the
  shipped role before remapping a per-kind key, so they don't create a duplicate.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: two model-roles requirements are replaced by renamed
  versions. They name where the Kit default lives and define the two isolated
  review keys.
- `governed-review`: isolated Stage 1 resolves the role that covers its review
  kind's key, not "the planner role".

## Impact

- Code: `.openspec-kit/lib/session-handoff/review.mjs`,
  `.openspec-kit/lib/session-handoff/profiles.mjs`.
- Config: `.openspec-kit/config/model-roles.yaml` (managed; ships to installs).
- Docs: `.openspec-kit/standards/harness-workspaces.md`,
  `.openspec-kit/standards/isolated-agent-profiles.md`,
  `.openspec-kit/docs/install-or-upgrade.md`,
  `.agents/skills/osgk-plan-review/SKILL.md`.
- Tests: `tests/session-handoff.test.mjs`.
- Installed projects: on upgrade, default-tier sessions start after the launch
  statement without a yes, and execute/complete default to `gpt-6.1-sol`.

## Origin and approval

- **Origin:** standalone owner objective, raised on 2026-10-16 while fixing the
  owner's local `.osgk/model-roles.yaml` overlay. The owner asked to make those
  settings the Kit base, then said: "ok make this a change … i also want
  isolated plan review to be its own profile".
- **Confirmed meaning:** the owner confirmed with "yes — change initiate, same
  context plan review, change review (isolated and same context) => opus 5.5
  low; isolated plan review => opus 5.5 medium; execute, complete => sol 6.1
  low". Earlier direction set approval to "ask on escalation". It also said the
  spec and install guide "should state where the kit default is set not what it
  is", and that a test for a setting that may change should not pin it.
- **Launch:** approved with "yes use opus 5.5 low for planning and opus 5.5 med
  for isolated plan review. GO".
- **Roadmap relationship:** standalone, approved by the owner. Roadmap
  `owner-configured-models-toward-automated-lifecycle-handoffs` item 1,
  "Configurable model selection", is already delivered. This change only
  adjusts its defaults and lookup keys. No roadmap writes.
- **Improvement packet scan:** I scanned `improvements/bugs/*` and
  `improvements/features/*`. None covers model-role defaults or review-kind
  lookup. `documentation-family-authoring-in-planning` only mentions model
  roles in passing and is unrelated. No packet is used or changed.
- **Out of scope:** the owner's local `.osgk/model-roles.yaml` overlay, launch
  approval mechanics, escalation behaviour and the overlay file format.
