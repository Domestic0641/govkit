# Design

## Context

See proposal.md for the motivation. The context hook in
`.openspec-kit/pi/package/extensions/index.ts` appends `withinTurnReminder(...)`
at two returns: the no-current-delivery path (around line 364) and the
projected-delivery path (around line 396). The reminder wording lives in the
passive source `.openspec-kit/config/agent-actions/governance/procedures/within-turn-reminder.md`,
which `reminderSnapshot` renders and source-binds.

## Goals / Non-Goals

**Goals:** follow-up requests in a turn carry no injected user-role Governance
message when qualification passes. All qualification checks and failure
notices stay as they are.

**Non-Goals:** fixing the bridge or Claude Code; changing the per-owner-message
preparation and projection; removing the passive reminder source or its
renderer.

## Decisions

- **D1 Remove only the delivery.** Both context-hook returns stop appending
  the reminder. The checks before them still run and still throw into the
  existing failure path. *Rejected alternative:* moving the reminder into the
  system prompt. It would still run on every request, which the owner said it
  shouldn't.
- **D2 Checks and failure notices stay.** A real qualification failure is
  rare, and it must still reach the agent. A failure notice is a user-role
  message, so it can still trigger the bridge bug. That is accepted, because
  it reports a real problem.
- **D3 The candidate-source notice goes.** Authorized self-edits to kit source
  get no mid-turn notice. Source qualification at the next owner message still
  reports the change. This only matters while someone edits the kit.
- **D4 AGENTS block rule.** The tool follow-up sentence becomes: tool
  follow-ups for the same message continue under the frame confirmed for that
  message without restarting confirmation, and `confirm-frame` runs only when
  no applicable Governance instructions were supplied for the current owner
  message.
- **D5 Keep the passive source, drop its runtime use.** Keep
  `within-turn-reminder.md`, its inventory entry, `renderWithinTurnReminder`
  and its renderer tests, so `action.mjs` and generated inventories are
  unchanged. In `index.ts`, keep the source-identity checks but remove the
  reminder render and size check from `reminderSnapshot`, remove
  `withinTurnReminder`, and remove the `candidateSourceChanged` observation.
  An undelivered render must not be able to fail a real delivery. Deleting
  the source is left to the runtime-roadmap rebuild.
- **D6 Generated copy.** `AGENTS.md` and `docs/generated/governance-actions.html`
  are generated from the template by
  `node .openspec-kit/bin/generate-agent-action-catalog.mjs`; edit only the
  template, then regenerate.

## Risks / Trade-offs

- [The agent loses its mid-turn frame cue] → The frame is already in context
  from the owner-message projection and from the agent's own state
  declaration.
- [Steers typed by the owner mid-tool still trigger the bridge bug] → Report it
  upstream (needs a separate approval).
- [Agents read the old AGENTS rule and run `confirm-frame` after each tool] →
  D4 updates the template and the managed block together, and the live check
  observes this.

## Migration Plan

The change reaches downstream projects through a kit upgrade. To roll it back,
revert the commit.
