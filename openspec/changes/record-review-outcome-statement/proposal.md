# Proposal

## Why

Change Complete stops unless Change Review *recorded* whether the confirmed
outcome was achieved for the delivery checkpoint (`change-completion`
requirement "Completion requires Change Review's recorded outcome for the
current checkpoint"). Change Review is only told not to open acceptance when
the evidence fails to show the outcome (`change-review` requirement
"Acceptance readiness requires evidence of the confirmed outcome";
`osgk-change-review/SKILL.md`, "Evidence and acceptance"). Nothing requires
Review to write the result down.

So a correct review that leaves the result implicit always blocks Completion.
This happened to `harden-release-command`: its `findings.md` recorded a
stable Stage 2 and Human Acceptance but no outcome statement, and Change
Complete correctly declined to supply that judgement itself.

## What Changes

- When Change Review declares acceptance readiness, it records a short
  outcome statement in the change's review record (`findings.md`). The
  statement says whether the confirmed outcome was achieved, points to the
  supporting evidence, and names the delivery checkpoint it applies to.
- One added `change-review` requirement with scenarios, and one matching
  bullet in the "Evidence and acceptance" section of
  `.agents/skills/osgk-change-review/SKILL.md`.
- A short reconciling edit to `.openspec-kit/standards/review-and-response.md`
  only if delivery finds it implies otherwise. Planning found no such text.

Change Complete's specification and skill stay unchanged; they already
require a recorded result and forbid inferring it from acceptance.

## Confirmed outcome

A Change Review that opens acceptance always leaves an explicit,
checkpoint-bound outcome statement, so Change Complete's existing guard finds
it without either workflow making the other's judgement.

## Non-goals

- Repairing `harden-release-command` (already archived by its own session).
- Relaxing Change Complete to treat "stable plus accepted" as the record.
- A findings template, required field set, validator, or exact-text test.
- Any other Review or Complete behavior.

## Origin

- Standalone owner objective. The owner asked for a permanent fix after the
  `harden-release-command` completion stop and explicitly approved the
  standalone route after disclosure. The nearest roadmap ("owner-configured
  models toward automated lifecycle handoffs", item 4 on transitions that stop
  on blockers) is not changed: no status, link, order, or dependency effect.
- Improvement packet scan: `improvements/bugs/resume-completion-after-unrehearsed-archive`
  concerns archive-result recovery and is unrelated. The feature packets
  (`add-bounded-cheap-classifier`, `cross-platform-line-endings`,
  `documentation-family-authoring-in-planning`,
  `optimize-harness-context-compaction`,
  `windows-paseo-workspaces-and-session-handoffs`) are unrelated. No packet is
  used or dispositioned.
- Confirmation: owner "approved." on the planning-meaning preview in the source
  session `01a1473b-a1c1-70b7-9707-6cf9bb4861e8`, then "update it and go ahead"
  for provisioning and launch.

## Capabilities

### Modified Capabilities

- `change-review`: acceptance readiness records an explicit outcome statement.

## Impact

- `.agents/skills/osgk-change-review/SKILL.md` (kit payload).
- `openspec/specs/change-review/spec.md` at archive.
- Possibly `.openspec-kit/standards/review-and-response.md` (conditional).
