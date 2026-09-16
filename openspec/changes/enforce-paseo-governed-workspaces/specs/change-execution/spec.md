## ADDED Requirements

### Requirement: Change Execute starts the provider in the admitted workspace

When Paseo is the active outer harness, before any implementation, setup, dependency installation, generated-file effect, or validation command, Change Execute SHALL pass the shared workspace-admission rule, including the complete supported Paseo CLI/daemon/active-client tuple and required capability checks, and start or resume the selected Codex or Pi provider with the canonical Paseo workspace as its actual process working directory. The first candidate tuple SHALL use CLI `0.8.0`, daemon `0.8.0`, and iOS `0.8.0`; Desktop SHALL require separate qualification. When Paseo is not the active outer harness, Change Execute SHALL retain the supported native Codex or Pi adapter. A shell `cd`, `git -C`, process-directory change, command-only redirection, independent minimum version, another client's result, or reachable command SHALL NOT establish Paseo session placement or compatibility or permit work from a stale visible workspace.

#### Scenario: Codex execution starts elsewhere
- **WHEN** exact execution authority exists and the current Codex agent is not owned by the canonical workspace
- **THEN** Paseo starts a replacement Codex agent in the exact workspace, opens the supported owner-facing destination transition established by installed-version evidence, transfers the bounded execution handoff, and the old agent performs no delivery work

#### Scenario: Pi execution starts elsewhere
- **WHEN** exact execution authority exists and the current Pi agent is not owned by the canonical workspace
- **THEN** Paseo starts or resumes Pi with the workspace as its startup directory and verifies Pi-visible repository, branch, checkpoint, OpenSpec status, and context before delivery

#### Scenario: Provider placement cannot be verified
- **WHEN** the installed Paseo, Codex, or Pi version cannot establish and report the required workspace ownership and startup directory
- **THEN** Change Execute stops before setup or implementation rather than approximating transfer with later commands
