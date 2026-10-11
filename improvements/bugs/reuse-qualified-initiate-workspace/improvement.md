# Avoid redundant Change Initiate session restarts

This packet is advisory. Capture grants no implementation or lifecycle authority.

- **Title:** Continue initiation in an already-qualified workspace
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Change Initiate requires a session handoff after workspace reuse even when the
agent already started in the exact canonical workspace. In the owner-reported
runtime-selection planning run, this stopped authorized planning and required
copying a substantial continuation into another session without a demonstrated
placement benefit. Continue in the existing session when its actual placement
passes the same checks required of a destination session.

## Current understanding and evidence

Source inspection at `9ee7b5d3bd60e72301ae80d044ad526b13539b16` found:

- `.agents/skills/osgk-change-initiate/SKILL.md`, **Create the OpenSpec plan**,
  terminates the source session for every reused result.
- `.openspec-kit/standards/harness-workspaces.md`, **Paseo workspace
  provisioning**, makes the initiation provisioning result terminal.
- `openspec/specs/change-initiation/spec.md`, the Paseo initiation transition,
  prohibits scaffolding in the producing session after a verified handoff.
- `.openspec-kit/bin/paseo-workspace.mjs` already provides read-only
  `--verify-session` and the `ready-for-scaffold` result.

The reported interruption illustrates the usability cost; source inspection
establishes the unconditional rule. This packet does not claim a new execution
test or prove that every existing session satisfies destination admission.
The owner identifies the restart as contrary to intended behaviour, but the
current accepted specification explicitly requires the stop: the correction must
update the accepted requirement rather than treat this as a prose typo.

## Options and recommendation

Retaining the current rule preserves transfer safeguards but also preserves
redundant handoffs. Editing only one sentence leaves contradictory instructions.

Recommend checking whether the current session already qualifies before
provisioning or returning a transfer handoff. Reuse the existing read-only
session-verification gate: exact canonical repository, worktree, branch and
checkpoint must qualify, with actual startup cwd and canonical
`PASEO_AGENT_CWD` matching the governed worktree. Passing permits same-session
continuation through normal scaffold admission; failing or ambiguous placement
must not fall through to scaffold. When the session is outside the destination,
retain the existing qualified provisioning, handoff and stop route.

Reconcile the Initiate skill, shared workspace standard, accepted specification
and affected scenarios. No new controller, session-transfer mechanism or
verification framework is needed. This removes needless interruption without
weakening the safeguard against planning from the wrong session location.

## Verification to retain

Use the cheapest faithful checks to demonstrate:

- An already-qualified startup session continues without provisioning or a
  redundant restart, while retaining normal authority and runtime admission.
- Wrong-workspace, mismatched host cwd and ambiguous placement cannot scaffold;
  a command-specific cwd does not substitute for actual session placement.
- A genuinely required transfer still returns the continuation and stops.

These are proposed proof obligations, not completed tests or test authority.

## Related proposals and roadmap fit

No matching active packet or open draft PR was found during intake inspection.
The archived `continue-in-existing-qualified-worktree` packet is related
historical context; this proposal addresses the specific unconditional Paseo
Initiate restart. It is separate from `select-project-openspec-runtime` and
creates no scope for that change or its roadmap. No roadmap adoption is requested.

## Boundaries and limitations

Preserve bootstrap and existing-change preflight, exact branch/checkpoint
qualification, authority checks, generated ownership and scaffold-once rules.
Do not move a running session, launch providers, change models, automatically
transfer conversations or waive unknown placement. Do not modify the runtime
selection plan. Capture does not authorize correction, adoption, publication,
merge, acceptance or release. Evidence is inline; no supporting files are needed.
