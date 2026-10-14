## MODIFIED Requirements

### Requirement: Plan review destination placement is verified and native operation needs no Paseo
The destination session, started by the owner or by an owner-approved session-handoff launch defined by `governed-work`, then verifies generic Git placement, process cwd, same-branch ambiguity, active operations, actual startup cwd and canonical `PASEO_AGENT_CWD` before review-record mutation. For native non-Paseo operation it SHALL preserve ordinary generic placement without requiring Paseo installation, daemon, provider, model, version, inventory, workspace, agent identifier, or startup-cwd evidence.

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction

### Requirement: Plan Review creates no reviewer branch or replacement agent
Plan Review SHALL NOT create a reviewer branch or durable reviewer workspace, duplicate the canonical workspace, automatically attach an occupied foreign checkout, launch a provider or replacement agent except through an owner-approved session-handoff launch or the local `pi-reviewer` route defined by `governed-review`, or accept command-specific cwd as session placement.

#### Scenario: Automatic isolated Stage 1 is selected
- **WHEN** Preflight selects internal isolated Stage 1 and the sanctioned harness mechanism can consume the exact frozen contained packet
- **THEN** the reviewer writes nothing and creates no durable local branch, worktree, or Paseo workspace

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction

#### Scenario: Owner approves launching the Plan Review destination
- **WHEN** a Paseo-bound Plan Review transfer or the stable-plan handoff to Change Execute is a covered handoff and the owner has approved the launch
- **THEN** the session-handoff helper starts one new session in the exact canonical workspace with the complete packet, Plan Review performs no write on the launched session's behalf, and the launched session performs the same placement checks before any mutation
