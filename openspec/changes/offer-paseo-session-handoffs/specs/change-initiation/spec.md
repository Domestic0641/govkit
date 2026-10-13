## MODIFIED Requirements

### Requirement: New-change initiation qualifies runtime then provisions the canonical branch

Change Initiate SHALL run bootstrap-safe exact-version preflight, establish the unsuffixed `change/<change-name>` ref at the exact qualified governed base without switching the primary checkout, and, when initiation is operating through Paseo, SHALL perform branch preparation and workspace provisioning through the accepted bounded Paseo workspace operation rather than separately creating a Git worktree.

For a Paseo-hosted new change, the existing Paseo workspace helper SHALL be the supported executable preparation boundary. During the explicitly mutating source invocation, `--apply` SHALL be the sole mutation gate and Paseo MAY create the absent canonical branch and workspace together through branch-off at the exact already-qualified `--checkpoint`. Without `--apply`, including during destination verification, the helper SHALL NOT create or move a Git ref. It SHALL NOT switch the primary checkout or create a plain Git worktree directly. For an absent branch it SHALL delegate branch/worktree creation together to public branch-off; for an existing unoccupied branch it MAY use checkout-branch with an explicit Paseo comparison limitation, and it SHALL reuse an exact existing workspace. An occupied foreign checkout without such a workspace SHALL remain native or stop Paseo-bound initiation with the exact limitation; it SHALL NOT be automatically attached. New-branch creation SHALL meet the shared comparison requirement, while existing-branch routes SHALL retain the approved comparison exception. If implementation requires a distinct base input in addition to `--checkpoint`, the helper SHALL require those identities to be equal during source preparation and fail closed on disagreement.

The producing Change Initiate session SHALL terminate after a verified workspace handoff, an eligible exact manual provisioning handoff, an unresolved provisioning result, or a concrete blocker. It SHALL NOT invoke the OpenSpec scaffold or begin protected planning from the producing session.

After a verified workspace handoff, the producing session MAY offer the owner-approved session-handoff launch defined by `governed-work`; on approval it launches the destination session in the exact workspace with the complete continuation and then terminates, and otherwise it returns the copyable continuation unchanged. After the owner opens the exact returned workspace and starts Codex or Pi there, or after the approved launch starts the destination session there, the destination continuation SHALL invoke one daemon-independent mode on the existing helper before scaffold. That mode SHALL verify exact ordinary generic Git placement and require canonical `PASEO_AGENT_CWD` to equal the current governed worktree. It SHALL make no Paseo CLI, daemon, provider, model, or version call. Generic Git placement by itself SHALL NOT prove that the Paseo-hosted initiation transition completed, and later Paseo-bound planning or lifecycle mutation SHALL retain the shared actual-session placement check, including `PASEO_AGENT_CWD`.

When those destination checks pass, the destination Change Initiate continuation MAY invoke the supported OpenSpec scaffold exactly once and SHALL immediately run ordinary existing-change preflight before any proposal, specification, design, task, or other protected planning write.

When applicable external advisory work materially informs the first plan and the mandatory Paseo handoff occurs before that advisory work has been durably incorporated, the producing Change Initiate session's entire final response SHALL be one self-contained continuation packet. It SHALL contain the exact repository, change, branch, base, checkpoint, verified workspace identity, lifecycle position, destination instructions, and complete applicable External Governed Work Packet, unless one exact receiving-agent-accessible retained packet locator has already been validated.

The whole-response continuation SHALL use the qualified canonical Governance presentation exception for a terminal Paseo-hosted `Governed Change Initiate Continuation`. Its final response SHALL contain no introductory or trailing user-facing material, including the ordinary Governance footer, outside its transfer envelope. The exception SHALL change presentation only: it SHALL NOT omit source qualification, transfer authority, or authorize destination mutation before destination checks, and all nonqualifying Change Initiate responses SHALL retain the ordinary Governance footer. The destination SHALL treat the attached packet as inbound prior advisory work, SHALL NOT redispatch or reconstruct it, and SHALL perform only current-host validation needed to adapt mechanics before faithfully materializing applicable advisory substance into the schema-reported proposal, design, specifications, tasks, Evidence and Acceptance Plan, Documentation Plan, and justified support material.

When Change Initiate knows that material external advisory work governs the first plan but the destination does not possess the complete applicable packet or a validated accessible retained locator, it SHALL stop before first-plan artifact authoring rather than recreate, summarize from memory, redispatch, or silently redesign the missing work.

Immediate whole-response transport SHALL NOT itself decide durable packet retention. After canonical plan material exists, Change Initiate SHALL apply the existing external-advisory source-preservation rule and either record that normal owning artifacts preserve the useful reasoning or retain the complete packet through the existing linked noncanonical support mechanism when required.

A qualified dependency SHALL continue to supply its exact trusted prerequisite ref and checkpoint without implicit publication. The first complete plan and presiding Plan Review SHALL remain on the same canonical branch and worktree.

The transition SHALL reuse the shared provisioning implementation and its one-shot, exact-manual-fallback, and ambiguous-result safeguards. It SHALL NOT impose Paseo daemon-health admission or provider/model qualification, provider launch without the owner's explicit approval, persistent transition state, transient worktree handoff files, a workspace or packet registry, automatic conversation transfer, a new lifecycle phase, another Change Initiate CLI system, or a generic workflow controller.

A supported native Codex or Pi initiation that is not using the Paseo-hosted transition SHALL retain its existing adapter and SHALL NOT acquire a Paseo requirement merely because this correction exists.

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
- **WHEN** the exact Paseo workspace has been automatically verified and the owner declines or is not offered a launch
- **THEN** initiation returns the complete continuation handoff and terminates the producing session before provider selection, scaffold creation, or planning-artifact mutation

#### Scenario: Owner-approved launch starts the destination session
- **WHEN** the exact Paseo workspace has been verified and the owner approves the launch offer
- **THEN** the producing session launches one destination session in that workspace with the complete continuation through the single supported session-handoff helper named in `harness-workspaces.md`, performs no scaffold or planning write itself, and terminates; on any launch failure it returns the copyable continuation instead

#### Scenario: Launched destination verifies placement
- **WHEN** a destination session started by an approved launch receives the continuation
- **THEN** it runs the same daemon-independent `--verify-session` check and proceeds to scaffold only on `ready-for-scaffold`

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
- **WHEN** the owner opens the verified canonical Paseo workspace and starts Codex or Pi there, generic Git placement passes, and canonical `PASEO_AGENT_CWD` equals the current governed worktree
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
