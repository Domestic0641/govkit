## Context

`loadProfiles` (`.openspec-kit/lib/session-handoff/profiles.mjs`) merges the
managed Kit default `.openspec-kit/config/model-roles.yaml` with the optional
project overlay `.osgk/model-roles.yaml`. `selectPair` finds the one role whose
`workflows` list contains the requested key. Lifecycle launches use the entry
name as the key. Isolated Stage 1 always uses `stage-1-review`, in
`review.mjs:119` and `profiles.mjs:92`, even though `reviewKind` (`plan` or
`change`) is already known at both points.

## Goals / Non-Goals

**Goals**
- Let isolated plan review and isolated change review resolve different roles.
- Ship the owner's confirmed defaults.
- Stop specs, docs and tests from restating default values.

**Non-Goals**
- Changing launch-approval semantics, escalation rules, the overlay merge,
  overlay format or the `always-ask` fallback for missing or unknown values.
- Changing the owner's local overlay.
- Any Windows step. Nothing here touches process, path or line-ending
  behaviour.

## Decisions

### D1. Derive the key from the review kind

Both lookup sites use `` `stage-1-${reviewKind}-review` ``, which gives
`stage-1-plan-review` or `stage-1-change-review`. `review.mjs` already refuses
any other `reviewKind`. `profile --kind <other>` finds no role, so the preview
reports `owner-pair-required`. That is safe, so no extra guard is added. A small exported helper in `profiles.mjs`,
`reviewWorkflow(kind)`, keeps the two sites identical.

*Alternative rejected:* keeping `stage-1-review` as a fallback when no
per-kind key is mapped. That adds hidden precedence logic for a key nothing
ships. Removing it keeps one lookup rule.

### D2. Shipped defaults

```yaml
version: 1
launch-approval: ask-on-escalation
roles:
  planner:
    workflows: [osgk-change-initiate, osgk-plan-review, osgk-change-review, stage-1-change-review]
    default: { model: claude-bridge/claude-opus-5-5, thinking: low }
    first-line: { model: claude-bridge/claude-opus-5-5, thinking: medium }   # unchanged
  plan-reviewer:
    workflows: [stage-1-plan-review]
    default: { model: claude-bridge/claude-opus-5-5, thinking: medium }
  worker:
    workflows: [osgk-change-execute, osgk-change-complete]
    default: { model: openai-codex/gpt-6.1-sol, thinking: low }
    first-line: { model: claude-bridge/claude-opus-5-5, thinking: low }      # unchanged
    extraordinary: { role: planner }                                         # unchanged
```

The shipped file keeps its block YAML style and existing header comments.
Both model IDs were checked against `paseo provider models pi` on 2026-10-16.

`plan-reviewer` has only a default tier. The owner confirmed only its default
pair. An absent higher tier already means "the owner names the pair at
escalation", which is the existing rule. The planner's `first-line` would be
Opus 5.5 medium, the same as this default, so a role reference would add
nothing.

### D3. State where the default lives, not what it is

The `governed-work` launch-approval requirement says the Kit default is set in
the managed `.openspec-kit/config/model-roles.yaml`, and the scenario checks
that the file's value applies. The install guide says the same. The
harness-workspaces mapping sentence names the per-kind keys and points to the
file instead of naming a role. Behavioural scenarios that use `always-ask` as
an example setting stay, because they describe what that setting does, not
which setting ships.

### D4. Role wording for isolated review

Specs and guidance that say "the planner role" for isolated review become "the
role that covers the review kind's Stage 1 key" (short form: "the review
role"). The precedence order does not change. Those places are
`governed-review` (four requirements) and the `governed-work` tier scenario,
plus `isolated-agent-profiles.md`, `harness-workspaces.md` and
`osgk-plan-review/SKILL.md`.

### D5. Tests check shape and the lookup rule

- Fixtures in `tests/session-handoff.test.mjs` switch from `stage-1-review` to
  the per-kind keys.
- The shipped-file test asserts only shape: `usable`; the setting is one of the
  three valid values; every role has a default pair; each of the five
  lifecycle entries accepted by `paseo.mjs` (`osgk-change-initiate`,
  `osgk-plan-review`, `osgk-change-execute`, `osgk-change-review`,
  `osgk-change-complete`) and both review keys maps to exactly one role; each tier
  resolves or returns `owner-pair-required` for each of them. It asserts no
  model names, role names or setting value.
- One new test runs `inspectProfiles` with injected `profiles` and `run` for
  `reviewKind: 'plan'` and `'change'`. It shows that each kind resolves a
  different configured role. This covers the lookup rule without launching
  anything.

No testing-guide update is needed: the tests stay in the existing file with the
same purpose and setup.

## Risks / Trade-offs

- **Two `governed-work` requirements are replaced, not modified.** OpenSpec's
  strict validator rejects a MODIFIED block that renames an existing scenario.
  The old titles "Kit default asks first" and "Isolated review uses the planner
  role" would be false after this change, so the delta removes both
  requirements and adds renamed replacements with accurate scenario titles
  (Plan Review finding 4).
- **Existing overlays that map `stage-1-review`** stop matching. That fails
  closed: no role covers the key, so the owner is asked for a pair
  (`model-choice-required`). It is not a silent wrong model. Mitigation: the
  install guide's upgrade note tells owners to *delete* the old key and rely on
  the Kit's per-kind mappings. Adding a per-kind key to an overlay role
  without clearing the shipped role that covers it (for example
  `plan-reviewer: { workflows: [] }`) duplicates the mapping. That makes the
  whole merged profile invalid (`duplicate-workflow`), and every launch then
  asks for a pair (Plan Review finding 1).
- **`ask-on-escalation` relaxes the shipped approval default.** Installed
  projects start default-tier sessions after the launch statement without a
  yes. The owner chose this, and a project can restore `always-ask` in its
  overlay.

## Evidence and Acceptance Plan

- `node --test tests/session-handoff.test.mjs` passes, including the new
  per-kind test and the shape-only shipped-file test.
- `node .openspec-kit/bin/session-handoff.mjs profile` for every lifecycle
  entry and for `--kind plan` and `--kind change` reports the D2 pair and
  setting, with inventory validation `available`. Record the output in the
  delivery evidence.
- `grep -rnw "stage-1-review" .openspec-kit tests .agents/skills/osgk-*`
  returns only the migration note in `.openspec-kit/docs/install-or-upgrade.md`.
  The word match excludes the separate `stage-1-reviewer` profile name.
  Canonical `openspec/specs` lines change at archive through the deltas.
- `openspec validate update-default-model-roles --strict` and
  `git diff --check` pass.

## Documentation Plan

| Target | Change |
| --- | --- |
| `.openspec-kit/docs/install-or-upgrade.md` (Step 6) | Defaults live in the managed file; delete an overlay `stage-1-review` key, and clear the shipped role before remapping a per-kind key |
| `.openspec-kit/standards/harness-workspaces.md` (Model roles) | Mapping sentence names the per-kind keys; "planner role" → review role |
| `.openspec-kit/standards/isolated-agent-profiles.md` | "planner role" → review role (3 places) |
| `.agents/skills/osgk-plan-review/SKILL.md:333` | "planner role" → review role |

There are no new documents. Edits are wording changes inside existing sections.
