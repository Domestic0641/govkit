## MODIFIED Requirements

### Requirement: New-change initiation qualifies runtime then provisions the canonical branch
Change Initiate SHALL run bootstrap-safe exact-version preflight, establish the unsuffixed `change/<change-name>` ref at the exact qualified governed base without switching the primary checkout, and, when initiation is operating through Paseo, SHALL perform branch preparation and workspace provisioning through the accepted bounded Paseo workspace operation rather than separately creating a Git worktree.

#### Scenario: Primary checkout stays on default
- **WHEN** initiation establishes the canonical branch ref from the qualified default or prerequisite base
- **THEN** the primary checkout remains on its configured default branch and no suffix alias or direct change worktree is created by the source transition

#### Scenario: Paseo-hosted source uses the existing executable boundary
- **WHEN** a new Change Initiate run begins through Paseo in the primary `default` workspace
- **THEN** the supported route performs bootstrap qualification, exact canonical branch/checkpoint qualification, and shared Paseo branch/workspace creation or reuse through the existing Paseo workspace helper rather than composing a plain Git worktree manually

#### Scenario: Read-only helper invocation cannot prepare the branch
- **WHEN** the helper is invoked without `--apply`, including for destination verification, and the canonical ref is absent or disagrees
- **THEN** it reports the state without creating or moving the ref

#### Scenario: Provisioning stops for manual provider start
- **WHEN** the exact Paseo workspace has been automatically verified and no session-handoff launch is approved
- **THEN** initiation returns the complete continuation handoff and terminates the producing session before provider selection, scaffold creation, or planning-artifact mutation

#### Scenario: Initiation returns the exact manual provisioning fallback
- **WHEN** automatic provisioning is unavailable before a create attempt and the shared provisioning contract returns an eligible exact manual command
- **THEN** initiation returns that command, its eligibility, expected postconditions, owner action, and continuation requirement and terminates without scaffolding or asking the owner to manipulate Git

#### Scenario: Plain Git worktree does not complete Paseo initiation
- **WHEN** the source/default hosted session targets a correct canonical change worktree and generic Git placement passes but canonical `PASEO_AGENT_CWD` still identifies the source worktree
- **THEN** destination Change Initiate refuses scaffold creation without invoking Paseo inventory or another Paseo CLI/daemon operation

#### Scenario: Unresolved provisioning cannot fall through to scaffold
- **WHEN** automatic or owner-run provisioning remains ambiguous under the shared provisioning contract
- **THEN** Change Initiate stops with the exact unresolved state and does not scaffold, create another worktree, issue a suffix identity, or treat generic placement as proof that provisioning completed

#### Scenario: Fresh destination session scaffolds
- **WHEN** the owner opens the verified canonical Paseo workspace and starts Codex or Pi there, or an owner-approved session-handoff launch starts the destination session there, generic Git placement passes, and canonical `PASEO_AGENT_CWD` equals the current governed worktree
- **THEN** destination Change Initiate invokes the supported scaffold exactly once without a Paseo CLI/daemon check, runs ordinary existing-change preflight immediately afterward, and only then permits planning-artifact work

#### Scenario: External advisory survives the fresh-session handoff
- **WHEN** a Paseo-hosted Change Initiate has applicable External Governed Work Packet input and provisioning requires a fresh destination agent before the first OpenSpec plan exists
- **THEN** the source session's entire final response is one transferable continuation containing the complete applicable packet and exact workflow, repository, change, branch, checkpoint, and workspace state needed for the destination to continue without reconstructing or redispatching the advisory work

#### Scenario: Whole response is the transferable continuation
- **WHEN** the source session has reached its terminal verified workspace handoff and the owner is expected to continue through Paseo iOS or another client where partial multi-paragraph copying is impractical
- **THEN** the final response contains only the complete Change Initiate continuation envelope, including any required attached advisory packet, with no introductory or trailing response material that the owner must exclude

#### Scenario: Continuation presentation exception grants no authority
- **WHEN** the terminal Paseo-hosted Change Initiate response qualifies for the canonical whole-response presentation exception
- **THEN** the ordinary trailing Governance footer is omitted only from that envelope, all exact lifecycle facts remain present, and the destination gains no mutation authority before its own qualification

#### Scenario: Destination consumes prior advisory work
- **WHEN** the fresh destination session receives the whole-response continuation and attached External Governed Work Packet
- **THEN** it validates current-host-dependent mechanics, preserves unaffected advisory substance, and materializes the applicable proposal, design, specifications, tasks, evidence, and documentation content without redispatching External Advisory

#### Scenario: Missing external advisory input blocks plan authoring
- **WHEN** Change Initiate knows that substantive external advisory work governs the first plan but the destination session does not have the complete packet or an exact accessible retained source
- **THEN** it stops before planning-artifact authoring rather than reconstructing the packet from memory, requesting a new advisory run, or creating a materially under-informed plan

#### Scenario: Immediate transfer does not force permanent packet retention
- **WHEN** the complete advisory packet was carried inline solely to preserve fresh-session continuity and the resulting canonical plan artifacts faithfully preserve its useful reasoning
- **THEN** Change Initiate records the existing source-preservation result and requires no separate permanent packet copy merely because inline transport occurred

#### Scenario: Substantial source reasoning still receives durable preservation
- **WHEN** the attached advisory packet contains substantial reusable reasoning that canonical plan artifacts cannot preserve without material loss
- **THEN** Change Initiate applies the existing source-preservation rule and retains the complete packet through an approved linked, attributed, checkpoint-bound noncanonical support boundary

#### Scenario: Scaffold rejection preserves identity
- **WHEN** the upstream scaffold rejects the proposed name after destination transition verification passes
- **THEN** initiation preserves the upstream diagnostic and the existing canonical branch/workspace without retrying under another name or writing planning artifacts

#### Scenario: Qualified dependency supplies the base
- **WHEN** initiation has a qualified dependency on a trusted prerequisite checkpoint not present at the default tip
- **THEN** it establishes the canonical branch at that exact checkpoint without substituting the default tip or publishing without separate authority

#### Scenario: Plan Review retains the lineage
- **WHEN** Initiate freezes and checkpoints the complete first plan
- **THEN** its automatic Plan Review handoff names the same branch, trusted base, current tip, and worktree without creating a review branch or workspace

#### Scenario: Provisioned identity disagrees
- **WHEN** the returned workspace does not hold the exact canonical branch, checkpoint, path, title, or required worktree identity
- **THEN** initiation stops before scaffold or protected planning mutation and reports the mismatch without renaming, recreating, or retrying

#### Scenario: Paseo attempts generated identity
- **WHEN** the installed create path would generate or suffix a branch instead of producing the exact canonical branch under the selected shared creation route
- **THEN** initiation stops and preserves the observation without changing provider configuration or Paseo internals

#### Scenario: Native route remains independent of Paseo provisioning
- **WHEN** a supported native Codex or Pi Change Initiate route is qualified without Paseo as the hosting transition
- **THEN** it retains its existing adapter and is not forced through Paseo merely because the Paseo-specific Change Initiate transition exists

### Requirement: The producing initiation session terminates before scaffold
Before provisioning or a launch offer, Paseo Change Initiate SHALL run the existing read-only `--verify-session` check on the current session; on `ready-for-scaffold` that session is the destination and SHALL continue. Otherwise the producing session SHALL terminate after a verified workspace handoff, an eligible exact manual provisioning handoff, an unresolved provisioning result, or a concrete blocker, and SHALL NOT invoke the scaffold or begin protected planning.

#### Scenario: Already-qualified session continues
- **WHEN** the current session's exact canonical repository, worktree, branch and checkpoint qualify and its actual startup cwd and canonical `PASEO_AGENT_CWD` equal the governed worktree, so `--verify-session` returns `ready-for-scaffold`
- **THEN** Change Initiate continues in that session to scaffold and existing-change preflight under normal authority and scaffold-once admission, without provisioning, a launch offer, a continuation handoff or a restart

#### Scenario: Wrong or ambiguous placement does not continue
- **WHEN** the self-check reports a different worktree, a cwd or `PASEO_AGENT_CWD` mismatch, or an ambiguous result
- **THEN** the session does not scaffold and the existing provisioning, handoff or launch, and stop route applies

#### Scenario: Command cwd is not session placement
- **WHEN** only a command-specific working directory points at the governed worktree while the session started elsewhere
- **THEN** the self-check does not return `ready-for-scaffold` and the session does not scaffold

#### Scenario: Provisioning stops for manual provider start
- **WHEN** the exact Paseo workspace has been automatically verified and no session-handoff launch is approved
- **THEN** initiation returns the complete continuation handoff and terminates the producing session before provider selection, scaffold creation, or planning-artifact mutation

#### Scenario: Initiation returns the exact manual provisioning fallback
- **WHEN** automatic provisioning is unavailable before a create attempt and the shared provisioning contract returns an eligible exact manual command
- **THEN** initiation returns that command, its eligibility, expected postconditions, owner action, and continuation requirement and terminates without scaffolding or asking the owner to manipulate Git

#### Scenario: Unresolved provisioning cannot fall through to scaffold
- **WHEN** automatic or owner-run provisioning remains ambiguous under the shared provisioning contract
- **THEN** Change Initiate stops with the exact unresolved state and does not scaffold, create another worktree, issue a suffix identity, or treat generic placement as proof that provisioning completed

#### Scenario: Approved launch starts the destination session
- **WHEN** the exact Paseo workspace has been verified and the owner approved the launch, including by approving the confirmed planning meaning
- **THEN** the producing session launches one destination session in that workspace with the complete continuation through the single supported session-handoff helper named in `harness-workspaces.md`, performs no scaffold or planning write itself, and terminates; on any launch failure it returns the copyable continuation instead

### Requirement: The destination verifies placement without Paseo calls before scaffold
After the owner opens the exact returned workspace and starts Codex or Pi there, or an owner-approved session-handoff launch starts the destination session there, the destination continuation SHALL invoke one daemon-independent mode on the existing helper before scaffold. That mode SHALL verify exact ordinary generic Git placement and require canonical `PASEO_AGENT_CWD` to equal the current governed worktree. It SHALL make no Paseo CLI, daemon, provider, model, or version call.

#### Scenario: Plain Git worktree does not complete Paseo initiation
- **WHEN** the source/default hosted session targets a correct canonical change worktree and generic Git placement passes but canonical `PASEO_AGENT_CWD` still identifies the source worktree
- **THEN** destination Change Initiate refuses scaffold creation without invoking Paseo inventory or another Paseo CLI/daemon operation

#### Scenario: Fresh destination session scaffolds
- **WHEN** the owner opens the verified canonical Paseo workspace and starts Codex or Pi there, or an owner-approved session-handoff launch starts the destination session there, generic Git placement passes, and canonical `PASEO_AGENT_CWD` equals the current governed worktree
- **THEN** destination Change Initiate invokes the supported scaffold exactly once without a Paseo CLI/daemon check, runs ordinary existing-change preflight immediately afterward, and only then permits planning-artifact work

#### Scenario: Launched destination verifies placement
- **WHEN** a destination session started by an approved launch receives the continuation
- **THEN** it runs the same daemon-independent `--verify-session` check and proceeds to scaffold only on `ready-for-scaffold`

### Requirement: The destination scaffolds once and immediately runs existing-change preflight
When generic Git placement and canonical `PASEO_AGENT_CWD` checks pass, the destination Change Initiate continuation MAY invoke the supported OpenSpec scaffold exactly once and SHALL immediately run ordinary existing-change preflight before any proposal, specification, design, task, or other protected planning write.

#### Scenario: Fresh destination session scaffolds
- **WHEN** the owner opens the verified canonical Paseo workspace and starts Codex or Pi there, or an owner-approved session-handoff launch starts the destination session there, generic Git placement passes, and canonical `PASEO_AGENT_CWD` equals the current governed worktree
- **THEN** destination Change Initiate invokes the supported scaffold exactly once without a Paseo CLI/daemon check, runs ordinary existing-change preflight immediately afterward, and only then permits planning-artifact work

#### Scenario: Scaffold rejection preserves identity
- **WHEN** the upstream scaffold rejects the proposed name after destination transition verification passes
- **THEN** initiation preserves the upstream diagnostic and the existing canonical branch/workspace without retrying under another name or writing planning artifacts

### Requirement: Advisory-informed handoffs return one self-contained continuation
When applicable external advisory work materially informs the first plan and the mandatory Paseo handoff occurs before that advisory work has been durably incorporated, the producing Change Initiate session's entire final response SHALL be one self-contained continuation packet, unless an owner-approved session-handoff launch delivered that complete packet to the destination session, in which case the final response reports the launch outcome.

#### Scenario: External advisory survives the fresh-session handoff
- **WHEN** a Paseo-hosted Change Initiate has applicable External Governed Work Packet input and provisioning requires a fresh destination agent before the first OpenSpec plan exists
- **THEN** the source session's entire final response is one transferable continuation containing the complete applicable packet and exact workflow, repository, change, branch, checkpoint, and workspace state needed for the destination to continue without reconstructing or redispatching the advisory work

### Requirement: The Paseo transition reuses shared provisioning without new machinery
The transition SHALL reuse the shared provisioning implementation and its one-shot, exact-manual-fallback, and ambiguous-result safeguards. It SHALL NOT impose Paseo daemon-health admission or provider/model qualification, provider launch without owner approval, persistent transition state, transient worktree handoff files, a workspace or packet registry, automatic conversation transfer, a new lifecycle phase, another Change Initiate CLI system, or a generic workflow controller.

#### Scenario: Initiation returns the exact manual provisioning fallback
- **WHEN** automatic provisioning is unavailable before a create attempt and the shared provisioning contract returns an eligible exact manual command
- **THEN** initiation returns that command, its eligibility, expected postconditions, owner action, and continuation requirement and terminates without scaffolding or asking the owner to manipulate Git

#### Scenario: Unresolved provisioning cannot fall through to scaffold
- **WHEN** automatic or owner-run provisioning remains ambiguous under the shared provisioning contract
- **THEN** Change Initiate stops with the exact unresolved state and does not scaffold, create another worktree, issue a suffix identity, or treat generic placement as proof that provisioning completed
