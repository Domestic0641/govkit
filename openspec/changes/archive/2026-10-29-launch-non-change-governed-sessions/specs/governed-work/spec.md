## MODIFIED Requirements

### Requirement: Covered lifecycle handoffs launch a Paseo session only with owner approval
At a covered handoff the operating agent SHALL launch a new Paseo session when the owner has approved that launch, and otherwise SHALL return the existing manual copyable handoff. Covered handoffs SHALL be fresh-receiver change-lifecycle handoffs into the change workspace (the Change Initiate continuation and handoffs between Plan Review, Change Execute, Change Review, Change Update and Change Complete) and Roadmap Develop and Improvement Capture sessions in the default workspace.

#### Scenario: Owner asks for a fresh session of the same review
- **WHEN** the owner asks the agent to start a fresh session for the same Plan Review or Change Review
- **THEN** that launch is a covered handoff

#### Scenario: Owner asks for a roadmap session
- **WHEN** the owner asks the agent to start a session for roadmap or improvement work on a named target
- **THEN** the agent launches it through the helper into the project's default workspace, or returns the manual handoff when the helper refuses

#### Scenario: Owner declines the launch
- **WHEN** the agent offers a Paseo session at a covered handoff and the owner answers no
- **THEN** the owner receives the unchanged manual copyable handoff and no Paseo command runs

### Requirement: Agents use the helper first and offer approved direct launches
An agent SHALL use the helper whenever a lifecycle, non-change or work launch fits and SHALL NOT use direct Paseo commands to get around it. When a needed session cannot be started by the helper, the agent SHALL proactively offer an owner-approved direct `paseo run`, run only approved launches, and otherwise return the prompt. `paseo send` to an existing session remains prohibited.

#### Scenario: Helper launch fits
- **WHEN** a lifecycle, non-change or work launch covers the needed session
- **THEN** the agent uses the helper and offers no direct launch

#### Scenario: No helper launch fits
- **WHEN** a new session is requested or would help the owner's request, and no helper launch covers it
- **THEN** the agent offers the session without waiting to be asked, stating exactly what it will do, its workspace, the full prompt it will receive, and its provider, model and thinking level, and asks for approval
- **AND** the raw command need not be shown, and one offer may list several sessions
- **AND** it runs `paseo run` only after approval, exactly as described

#### Scenario: Offer declined or unanswered
- **WHEN** the owner declines the offer or does not approve it
- **THEN** the agent runs no direct Paseo command and returns the prompt for the owner to start

#### Scenario: Existing session
- **WHEN** work would require messaging an existing session
- **THEN** the agent does not use `paseo send`

### Requirement: A launched handoff ends with a short launch report
After a successful launch the source session SHALL end with a short launch report (session, workspace, status) and SHALL NOT also return the copyable continuation, including Change Initiate's whole-response continuation, or restate the meaning. The copyable continuation SHALL be returned only when no session was launched. After a non-change launch the source SHALL report it briefly and continue its own workflow.

#### Scenario: Initiate launch succeeds
- **WHEN** an approved Change Initiate launch reports `launched`
- **THEN** the source session ends with the launch report only

#### Scenario: No launch
- **WHEN** the launch is declined, unavailable or falls back
- **THEN** the complete copyable continuation is returned as before

#### Scenario: Side launch from a working session
- **WHEN** a planner mid-change launches an Improvement Capture session
- **THEN** it reports session, workspace and status and continues its own workflow without ending or closing itself

## ADDED Requirements

### Requirement: Non-change governed entries launch into the default workspace
With owner approval, the helper SHALL launch an `osgk-improvement-capture` or `osgk-roadmap-develop` session for one kebab-case target into the project's default workspace: its one `local` Paseo workspace at the primary checkout, which must be on the default branch. Otherwise it SHALL refuse before any launch. A caller in a change worktree SHALL still get the default workspace.

#### Scenario: Agent in a change worktree launches an improvement session
- **WHEN** an agent-scoped caller in a change worktree runs `start --entry osgk-improvement-capture --target <name>` with recorded approval
- **THEN** the helper runs `paseo run` with `--workspace` set to the default workspace's identity, the observed cwd is the primary checkout, and the packet is delivered

#### Scenario: Launch from another governed project
- **WHEN** an agent working in another OSGK-governed project needs a Roadmap Develop or Improvement Capture session for this project
- **THEN** it runs this project's own helper from this project's primary checkout, the session lands in this project's default workspace, and the agent does not fall back to a direct `paseo run`

#### Scenario: Missing or invalid target
- **WHEN** a non-change entry is started without `--target` or with an invalid name
- **THEN** no Paseo command runs and the helper refuses with `manualHandoff`

#### Scenario: Primary checkout not on the default branch
- **WHEN** the primary checkout is detached, `origin/HEAD` does not resolve, or the primary checkout is not on the `origin/HEAD` branch
- **THEN** no session starts and the helper refuses with `manualHandoff`

### Requirement: Non-change launches reuse the lifecycle launch safeguards
A non-change launch packet SHALL carry the approval header, target, entry, primary checkout branch and commit, workspace identity, the entry-skill instruction and the readable source-session reference. The launch SHALL reuse memory admission, pair selection and validation, bounded recovery, the post-launch identity and cwd check, and `manualHandoff` on failure. It SHALL set no role labels, close no session and never return to a planner.

#### Scenario: Packet content
- **WHEN** a non-change launch delivers its packet
- **THEN** the packet names the approval source, owner words, handoff point, target, entry, branch and commit, workspace identity, `Invoke the <entry> skill … for target <name>`, and the source session when readable

#### Scenario: Observed cwd differs
- **WHEN** the launched session's observed cwd is not the default workspace's cwd
- **THEN** the helper refuses, sends no packet and returns `manualHandoff`

#### Scenario: Model selection
- **WHEN** no owner pair is named
- **THEN** the helper selects the `planner` role's pair, because both entries are mapped to that role

### Requirement: Direct launches name the workspace and verify the cwd
Every direct `paseo run` SHALL pass `--workspace <id>` for the intended workspace, taken from `paseo workspace ls --json`. After launch and before sending anything, the agent SHALL check the new session's cwd with `paseo inspect <id> --json`; when it differs from the intended workspace's cwd, the agent SHALL stop that session, send it nothing and report the mismatch.

#### Scenario: Direct launch names the workspace
- **WHEN** an agent runs an approved direct `paseo run`, including from inside an agent-scoped session in a change worktree
- **THEN** the command passes `--workspace <id>` for the intended workspace and does not rely on `--cwd` or the caller's workspace

#### Scenario: Direct launch lands in the wrong place
- **WHEN** `paseo inspect` shows the new session's cwd differs from the intended workspace's cwd
- **THEN** the agent stops the session, sends it nothing, and reports the mismatch to the owner

### Requirement: Non-change launches need an explicit owner request or offer yes
A Roadmap Develop or Improvement Capture launch SHALL be approved only by an explicit owner request for that target's session or a yes to one launch offer, recorded with the owner's words. Plan confirmation and lifecycle-transition approval SHALL NOT approve it. `always-ask` SHALL apply unchanged.

#### Scenario: Owner asks for an improvement session from a change session
- **WHEN** the owner, in a change session, asks for a new Improvement Capture session for a named target
- **THEN** that request is the approval source, recorded with the owner's words, and no plan confirmation or lifecycle approval substitutes for it
