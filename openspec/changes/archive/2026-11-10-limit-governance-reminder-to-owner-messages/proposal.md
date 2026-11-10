# Proposal

## Why

The Pi extension injects a user-role "Governance context for this response"
reminder on every model request after a tool result. Under `pi-claude-bridge`
0.11.0 (Claude Code 2.1.308) the bridge sends that user-role message into the
running query as a mid-turn steer. Claude Code then writes a synthetic "No
response requested." reply and the turn ends early. In the logs, 868 of 1,016
tool results with a queued message ended this way on 2.1.308 (0.9% on 2.1.296).
Agents in OSGK and DAGSTRE TL stop after almost every tool call.

The owner also clarified the reminder's purpose: it should make the agent
confirm the frame once for each owner message, not after every tool call.

## What Changes

- The Pi extension stops injecting the within-turn reminder on follow-up model
  requests in the same owner turn. The complete Governance projection for each
  new eligible owner message is unchanged.
- The per-request qualification checks (source, session, worktree, system
  prompt, state result, compaction record) still run on every follow-up
  request, and their failure notices are still delivered.
- The mid-turn candidate-source notice is no longer delivered. A source change
  is reported at the next owner message through the existing preparation path.
- The managed AGENTS block rule for tool follow-ups changes. Follow-ups now
  continue under the frame confirmed for the current owner message, and
  `confirm-frame` runs only when no Governance instructions were supplied for
  that message. Without this, agents would run `confirm-frame` after every
  tool call.
- The spec, tests and Governance confirmation guide are aligned.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `agent-action-runtime`: follow-up requests in a turn get no injected
  reminder. This affects the within-turn reminder requirements and the
  scenarios in other requirements that mention the reminder.

## Impact

- `.openspec-kit/pi/package/extensions/index.ts` (context hook)
- `tests/agent-action-runtime.test.mjs`, `tests/pi-extension.test.mjs`
- `.openspec-kit/docs/governance-confirmation.md`, `.openspec-kit/pi/package/README.md`
- `.openspec-kit/docs/generated/governance-actions.html` (regenerated)
- `.openspec-kit/templates/agents-block.md` and the managed block in `AGENTS.md`
- Downstream projects (for example DAGSTRE TL) get the fix only through a later
  `./osgk` upgrade.

## Origin and authority

- **Origin:** a read-only investigation in source session
  `01a1c5ae-77fd-7488-a059-c146b8672c53` found that the bridge upgrade plus the
  per-tool reminder causes the early stops.
- **Owner direction:** "Okay, let's make the change right now. Initiate it." The
  owner then answered "Approve" to the protected-meaning preview. That covered
  the outcome, decisions 1 to 3 (design D2 to D4), the standalone route, the
  new workspace and the session launch.
- **Roadmap relationship:** standalone owner objective, chosen after
  disclosure. No roadmap item covers it, and it has no sequencing conflict or
  overlap. The runtime roadmap and Conversion A1d inventory will pick up the
  behaviour as it stands after this change. No roadmap status records this
  change.
- **Packet scan:** none of the 8 active improvement packets apply, so none is
  dispositioned.
- **Out of scope:** the bridge itself, filing an upstream issue, a bridge
  downgrade, DAGSTRE TL, and roadmaps. The bridge issue and the downgrade still
  need separate owner approval.

## Repository publication policy

`balanced`, recorded in root `AGENTS.md`.
