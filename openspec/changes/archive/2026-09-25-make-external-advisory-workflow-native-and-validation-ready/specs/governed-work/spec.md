## MODIFIED Requirements

### Requirement: Owner-operated external advisory work is reusable prior work

OSGK SHALL support equal governed-agent-first and external-advisory-agent-first entry for eligible read-only cognitive work named by Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1. No other workflow SHALL be eligible under this requirement. The External Advisory standard SHALL own one shared advisory procedure and use `external advisory agent` as the common actor name. Operations SHALL own the generic checkpoint, publication, exact-state transfer, and recovery mechanics used by that procedure. The named `osgk-*` skill SHALL remain the semantic workflow owner. Consumer skills and the managed root `AGENTS.md` block SHALL contain only the local action and references to the applicable canonical owners.

Before preparing an external handoff or consuming returned external work, the presiding governed agent SHALL determine whether the owner intends an outbound assignment from a governed agent to an external advisory agent or inbound continuation from an external advisory agent to a governed agent. When the request and supplied materials make the direction clear, the agent SHALL continue without another confirmation. When direction remains uncertain, the agent SHALL ask the owner to confirm outbound or inbound and SHALL NOT produce either packet type until confirmed.

For governed-agent-first outbound entry, the presiding governed agent SHALL perform only the current or local qualification needed to prepare an accurate assignment. When the receiving agent or environment cannot already inspect required repository state, it SHALL use Operations' generic exact-state handoff procedure. A clear, qualified owner Direction to produce the outbound handoff SHALL authorize exactly one safe non-force publication attempt when remote publication is required; the workflow and handoff SHALL consume rather than create that authority. Operations' generic procedure SHALL resolve and verify the publication destination, newly reachable history, safe ancestry, exact checkpoint publication, and resulting remote object ID. An unsafe, failed, ambiguous, or unverifiable transfer SHALL stop before the handoff is returned. The Direction SHALL NOT authorize a force push, tag, merge, pull request, release, prompt publication, unrelated branch update, retry after a failed or ambiguous publication attempt, or any later external effect.

After successful checkpoint publication, the presiding governed agent's final response SHALL be the external-agent handoff, with no introduction, trailing commentary, Governance status, or instruction to extract part of the response. Transient progress updates MAY precede that final response only when higher-priority runtime instructions require them; they SHALL NOT replace, alter, or be included in the transferable final handoff. The brief handoff SHALL identify the workflow, repository, applicable inspectable ref, exact repository checkpoint, target, root `AGENTS.md`, the read-only cognitive assignment and lack of write authority from the handoff itself, and the required External Governed Work Packet. For Improvement Capture only, it SHALL point to the separate exact owner-authorization gates before any later packet or draft-PR effect.

For every outbound assignment to an external advisor—Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1—the brief handoff SHALL identify the exact lifecycle work or stage, its owning `osgk-*` skill, the applicable shared lifecycle procedure, and the External Advisory standard. It SHALL direct the advisor to complete the eligible read-only work of the named lifecycle phase, including methods and references materially triggered by its owning skill, and then apply the External Advisory cognitive extension to that work. It SHALL say that the packet is not complete until both jobs are complete. It SHALL point to canonical procedures without copying their rules or the workflow skill.

For external-advisory-agent-first entry, the owner MAY start directly with an external advisory agent. The external advisory agent SHALL identify the repository, resolve and record the exact Git checkpoint it actually inspects, read root `AGENTS.md`, follow the External Advisory standard, read the requested `osgk-*` skill and its applicable sources, perform eligible read-only cognitive work, obtain relevant owner clarification or confirmation when the workflow requires it, and perform the shared return self-check. It SHALL return the packet through the ordinary advisory route unless the owner separately authorizes the bounded Improvement Capture intake and its advisory-only receipt under `improvement-reporting`. A prior governed-agent-created session, handoff, or automatic push SHALL NOT be required.

For external-first Improvement Capture, Roadmap Develop, or Change Initiate, the proposed target MAY be absent from the repository. The packet SHALL record the context checkpoint, proposed workflow, proposed target or objective, and developed result. On receipt, the presiding governed agent SHALL perform normal current workflow and routing qualification. When local facts require a different eligible route, the presiding governed agent SHALL preserve reusable analysis and correct only affected routing or content. An external recommendation SHALL NOT establish the authoritative lifecycle route.

The Markdown packet SHALL record the workflow; repository and exact inspected checkpoint; target or proposed target; work completed externally; work remaining locally; a free-form substantive workflow result; important evidence and assumptions; owner decisions or confirmations; unresolved matters; local verification required; and limitations. Its small procedure basis SHALL name the repository checkpoint, External Advisory standard, governed skill, and eligible work performed. It SHALL NOT become a typed schema, transcript, chain-of-thought record, large source manifest, or generic field model for workflow judgments.

Before return, the external advisory agent SHALL re-read the shared requirements and the named skill's applicable work and correct observable defects: omitted assigned work; work outside the eligible read-only cognitive role or the exact owner-authorized Improvement Capture intake exception; a claim to Stage 2, lifecycle, mutation, acceptance, publication, or other authority not separately granted for that exact effect; unclear completed versus remaining work; omitted material evidence, assumptions, limitations, unresolved matters, or local checks; or missing checkpoint and skill identity. This SHALL be a producer self-check, not another reviewer or evaluation system.

When the owner supplies either packet and directs continuation, the presiding governed agent SHALL check proportionately the repository, target or proposed target, exact checkpoint, eligible workflow, procedure and skill basis, required workflow-specific output, completed and remaining work, evidence, limitations, local verification, and authority claims. These observable facts SHALL be the admissibility surface. The presiding governed agent SHALL NOT attempt to prove hidden reasoning or rerun the workflow merely to test whether the external advisory agent followed it.

The presiding governed agent SHALL treat applicable substantive work as completed prior work and SHALL NOT repeat unchanged investigation, alternatives, architecture, planning, or semantic review solely because another agent performed it. It SHALL reopen only the affected element for a concrete mismatch, including the wrong repository, workflow, target, or checkpoint; relevant drift; unavailable required evidence; conflicting current evidence; material local or environmental evidence; a missing required output; improper authority claim; or a materially incomplete or contradictory packet. A determination required to be independent or local remains local.

When incorporating external work into a durable governed result, the presiding governed agent SHALL preserve material conclusions, supporting reasons, credible alternatives and trade-offs, boundaries, deferrals, limitations, applicable owner decisions, and revisit conditions to the extent needed for the current decision and reasonably foreseeable reuse. It MAY simplify or summarize when meaning is preserved. When current evidence, Governance, or an owner decision changes an external conclusion, it SHALL preserve useful unaffected reasoning and make the material divergence visible.

Every current governing constraint SHALL remain in its canonical owning artifact. Separately, before completing durable incorporation, the presiding governed agent SHALL decide and record whether repository-local lifecycle records carry enough useful source reasoning for a later governed agent to continue without the return Issue. The local state SHALL preserve, when material, the disposition, rationale, detailed work or correction, preserved boundaries, proof, assumptions, consequential host checks, and revisit conditions. When normal owning records suffice, no separate packet retention is required. Otherwise the missing useful substance SHALL be placed in an existing workflow-appropriate local support or reference boundary with attribution and inspected checkpoint. The remote Issue MAY remain historical source evidence but SHALL NOT be the sole operational memory for material downstream work after closure. The applicable consumer workflow SHALL NOT report durable incorporation or closure-ready preservation complete until one valid local result is recorded. This decision SHALL NOT require verbatim packet archival or create a universal packet store, registry, completeness matrix, semantic-diff process, fidelity score, transcript archive, or raw chain-of-thought record.

The presiding governed agent SHALL proportionately inspect relevant local HEAD, branch or worktree, dirty or untracked state, unpublished commits, installed versions, harness or provider configuration, platform or runtime constraints, dependencies, private or generated artifacts, actual test capability, and project configuration when those facts can change the result. This SHALL remain a gap check rather than a second cognitive review, and SHALL NOT expose private state merely to erase the boundary.

Owner decisions recorded in an applicable packet MAY satisfy the same decision when the owner supplies the packet, directs continuation, and Governance accepts the decision source and scope. The presiding governed agent SHALL NOT ask the owner to repeat an unchanged decision solely because it occurred externally. The packet SHALL NOT manufacture authority.

The exact repository checkpoint the external advisory agent inspected SHALL remain distinct from the outbound prompt. Formal Plan Review or Change Review reliance SHALL identify an inspectable checkpoint containing the reviewed plan or delivery. New external-first work SHALL identify the checkpoint used for project context. The outbound prompt SHALL require no Git identity, repository write, commit, lock, cleanup, or durable history of its own; only its referenced committed checkpoint and remote ref SHALL be published. This requirement SHALL NOT create a general publication system.

The external advisory agent SHALL complete eligible reasoning to the host-validation boundary. When a material conclusion can be established from owner direction, the inspected checkpoint, accepted specifications, OSGK standards, repository-visible evidence, and proportionate available external evidence, the agent SHALL complete that reasoning rather than defer it merely because the presiding agent owns writes. A conclusion MAY remain local only when it genuinely depends on unavailable or current host facts.

For every consequential host-only check, the packet SHALL identify proportionately the unknown fact, why it could not be established externally, the dependent advisory conclusion, the expected result when supportable, what remains settled if confirmed, and exactly what dependent material reopens if contradicted. The presiding agent's local check SHALL remain a gap check rather than a second cognitive review.

After applicability and current/local gap qualification succeeds, applicable artifact-level or correction-level realization SHALL be completed prior substantive work. The presiding agent MAY adapt host-established mechanics such as current schema paths, supported syntax, direct accepted-spec operation classification, code locations, command names, test invocation, and required formatting. It SHALL NOT merely during translation simplify away, broaden, replace, re-decompose, or reinterpret settled substantive design, requirement, task, evidence, or rationale. A substantive host contradiction SHALL reopen only dependent material and preserve unaffected advisory substance; a new consequential choice SHALL return through the owning workflow.

The whole-response start/end-delimited External Governed Advisory Handoff
SHALL remain an outbound Passio Mobile transport contract and SHALL NOT become
the normal return envelope for an External Governed Work Packet. One requested
packet SHALL return as ordinary Markdown. When an assignment explicitly
requests several independent packets, each MAY be returned in a separate
copy-pastable Markdown code block with minimal surrounding text.

Validated realization SHALL remain a write-time source alongside confirmed
protected meaning, host-validation results, and explicit governed divergences.
A concise owner-facing confirmation or later workflow summary SHALL NOT replace
the detailed realization. Change Update SHALL consume accepted review
realization as prior work and adapt only current OpenSpec mechanics, confirmed
meaning, host results, and explicit Stage 2 divergences.

External Advisory SHALL use the owning workflow's materially triggered cognitive methods as its baseline and, when inspectable evidence permits, continue read-only into conditional prospective realization beyond the local workflow's next authority gate. The result SHALL identify useful artifact, requirement, scenario, task, roadmap, implementation, documentation, evidence, correction, or remediation prescriptions that would apply if the candidate meaning or finding is accepted. It SHALL identify material assumptions and exact host checks. This work SHALL NOT establish protected meaning, approve capture, disposition findings, authorize mutation, or grant acceptance. The receiving governed agent SHALL use confirmed or accepted meaning, applicable realization, host results, and explicit divergences together; rejection discards dependent realization, and narrowing preserves only applicable parts.

The route SHALL have governed-agent-initiated and advisor-initiated entry that converges on one repository-defined procedure. Discovery SHALL proceed from root `AGENTS.md` through External Advisory and the owning skill to materially triggered canonical methods. An external advisor SHALL inspect an exact remotely accessible repository checkpoint and SHALL NOT use direct access to the local checkout as an external advisory pathway. The role MAY be performed by ChatGPT or another chatbot or agent; no particular provider SHALL be required. Remote transport credentials SHALL NOT grant governed repository mutation authority. Native Codex operation SHALL remain complete without an external packet, and Operations' generic local workspace transfer SHALL remain available independently of external advice. Manual packet return SHALL remain a transport fallback, not a local-inspection profile. A certified governed frame SHALL be consumed as assignment input unless a concrete contradiction requires requalification.

Selecting External Advisory SHALL NOT itself require a GitHub Issue. The ordinary outbound assignment SHALL remain a transient qualified handoff, with exact-checkpoint transfer only where separately required and authorized. Before any remote advisory-return effect, the advisor SHALL display the entire exact agent-facing payload proposed for publication and disclose the destination repository and either an existing designated Issue or proposed creation of one dedicated return Issue. For external Plan Review and Change Review, the owner SHALL also see a faithful Executive Summary immediately before that complete packet preview; the summary and owner-only negotiation SHALL stay outside the agent payload. After the complete final preview and destination, the advisor SHALL ask a short direct question requesting Direction for that exact publication. A request to explore, prepare, or review advice, or the question itself, SHALL NOT authorize remote publication. Publication SHALL require qualified owner Direction covering that displayed payload and the exact disclosed Issue effect. Any material or editorial change to the displayed payload SHALL require a new preview and Direction.

Separately qualified transport authority MAY cover creation of one dedicated Issue in the named repository, reading it, publishing the authorized return into a designated response section, and verifying the result. The advisory role and credentials alone SHALL grant no governed-file, branch, lifecycle, Stage 2, acceptance, merge, or release authority. Only an exact owner-authorized Improvement Capture intake MAY use the existing improvement packet and draft-PR route under `improvement-reporting`; for a GitHub-only advisor, packet capture confirmation makes no repository effect and only separate remote Direction permits the disclosed branch, packet, commit, and draft-PR effects. The other four external workflows remain read-only. The published substantive return SHALL match the displayed authorized return in full. The advisor SHALL retain manual return when content, destination, capability, authority, single-writer ownership, or verification cannot be established. A body-replacement path SHALL state that pre-write reading, coordinated single-writer ownership, and post-write read-back do not provide atomic concurrent-edit protection; when concurrent body editing is credible, the advisor SHALL stop before replacement.

Authority to create one dedicated return Issue SHALL cover only the disclosed title and initial body. Labels, assignees, milestones, a pull request, and other metadata or GitHub effects SHALL require separate disclosure and authority. An ambiguous or partially successful creation or update SHALL leave its actual object and state visible for inspection and reporting; the advisor SHALL NOT automatically close, delete, replace, or duplicate it as cleanup without authority for that exact effect.

After verified publication, the advisor SHALL automatically return a compact receiving-agent handoff naming the target, workflow, exact Issue locator and inspected checkpoint, root `AGENTS.md`, and owning procedure. It SHALL direct the receiver to qualify the canonical branch and worktree and, when Paseo-bound, actual startup-session placement before mutation, with canonical transfer or provisioning when placement fails. It SHALL leave the detailed packet in the Issue and SHALL NOT claim a successful handoff after failed or unverified publication. Publication or receipt of an Issue SHALL NOT establish lifecycle entry or adoption. The receiver SHALL apply normal workflow qualification, packet applicability, host validation, and governing decision gates before consuming advice as prior work. A production return Issue SHALL remain open after publication. Exact publication Direction MAY also cover later state-only closure of that same Issue, disclosed as conditional on recorded consumption, sufficient repository-local source preservation, and the applicable stable terminal gate of authorized resulting governed work. Otherwise later closure SHALL require separate qualified transport authority. The receiver SHALL verify exact Issue identity and retained content before closure and independently read back the closed state and retained content; ambiguous or failed closure SHALL be reported without blind retry. Closure SHALL NOT establish plan stability, Human Acceptance, or lifecycle completion.

For transport purposes, consumption SHALL require qualified retrieval, applicability and material host checks, the governing assessment or confirmation, the recorded applicable accepted, narrowed, rejected, superseded, or other disposition, and the required source-preservation decision. Download alone SHALL NOT count as consumption. Acceptance or implementation of every recommendation SHALL NOT be required for separately authorized Issue closure.

For Issue-backed receipt, Operations SHALL bind the exact Issue and retrieve the current body and every paginated comment with comment identity, author, timestamp, order, and a completeness result. External Advisory SHALL require the receiver to distinguish the original published packet from conversation and to qualify each material addendum by source, authority, applicability, and consequence. A comment SHALL NOT amend the approved packet or supersede a finding solely by recency. Incomplete or uncertain retrieval SHALL block dependent disposition and closure-ready claims. Immediately before the first disposition write, the receiver SHALL recheck the comment set and qualify newly arrived material. The local record SHALL identify the body and comment set actually consumed. The receiver handoff, packet template, and all five eligible skill receiving points SHALL direct the reader to this shared rule without copying Operations' read mechanics.

Receipt, discovery, or accessibility of an External Governed Work Packet SHALL NOT establish lifecycle position, workflow entry, target eligibility, or mutation authority. Before consuming it as applicable prior work, the receiving governed agent SHALL apply the current governed frame, lifecycle position, target, route, authority, and selected wrapper's ordinary entry or admission predicates. If that qualification selects another lifecycle owner, the agent SHALL preserve reusable advisory substance and route it through the qualified workflow. Packet receipt SHALL NOT create a separate admission workflow, a new gate, or duplicate frame reconstruction.

The External Advisory standard SHALL own common advisory composition, both entry routes, assignment, execution, host-only dependencies, significant drafting, packet return, generic receipt, downstream fidelity, and authority boundaries. Each eligible lifecycle skill SHALL own the exact advisor task, outbound lifecycle facts, receiving point, and translation risks in a first-class `## External Advisory` section. Operations alone SHALL own Git and Issue transport mechanics. The packet SHALL state explicit receiving-agent requirements. Applicable realization SHALL be preserved in repository-local lifecycle records, including detailed decisions and substantial drafts needed for later execution; a remote Issue, conversation, or finding label alone SHALL NOT be an execution source. Every advisory-derived task SHALL contain decision-bearing detail or an exact local locator, boundaries, and proof. A fresh agent with repository-only access SHALL be able to continue without reconstructing settled choices.

#### Scenario: Presiding governed agent prepares a transferable handoff
- **WHEN** the owner gives a clear, qualified Direction to the presiding governed agent to use an external owner-operated advisory agent for an eligible workflow and the qualified checkpoint can be safely published
- **THEN** the presiding governed agent non-force pushes and verifies the exact checkpoint at the qualified remote ref before returning a final response intended only for the external advisory agent and containing the brief canonical handoff; only higher-priority-required transient progress updates may precede it

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; an Improvement Capture packet or draft-PR effect still requires its separate exact owner gates

#### Scenario: External advisor has remote access only
- **WHEN** ChatGPT or another chatbot or agent serves as external advisor through either entry source
- **THEN** it inspects an exact remotely accessible repository checkpoint and receives no direct local-checkout path as its source

#### Scenario: Manual return does not grant local inspection
- **WHEN** Issue transport is unavailable or unsafe and the external advisor returns the complete packet manually
- **THEN** the packet may be consumed under normal qualification without treating manual transport as authority to inspect a local checkout

#### Scenario: Outbound checkpoint cannot be published safely
- **WHEN** the publishing destination is absent or ambiguous, the remote update is unsafe, unintended committed history would be exposed, authentication or push fails, or the exact remote result cannot be verified
- **THEN** the presiding governed agent returns no external-agent handoff and reports the exact blocking publication condition to the owner

#### Scenario: Advisory direction is unclear
- **WHEN** the owner requests an external advisory handoff or packet without making clear whether work is outbound to an external advisory agent or inbound to a governed agent
- **THEN** the presiding governed agent asks the owner to confirm the direction before producing or consuming a packet

#### Scenario: Advisory direction is explicit
- **WHEN** the request or supplied External Governed Work Packet unambiguously establishes outbound or inbound direction
- **THEN** the presiding governed agent follows that route without asking the owner to repeat the direction

#### Scenario: Owner starts with the external agent
- **WHEN** the owner directly asks an external advisory agent to perform one eligible OSGK external-advisory workflow
- **THEN** the agent discovers the shared route through root `AGENTS.md`, follows the actual skill, self-checks, and returns the packet without a prior governed-agent session or automatic push

#### Scenario: External-first idea has no target artifact
- **WHEN** external-first Improvement Capture, Roadmap Develop, or Change Initiate begins from a new idea absent from the repository
- **THEN** the packet binds the developed result to its context checkpoint and proposed target without requiring a pre-existing artifact

#### Scenario: Local qualification selects another eligible route
- **WHEN** current repository facts show that the packet's proposed route should be another of the five eligible workflows
- **THEN** the presiding governed agent corrects affected routing or content and preserves unaffected external analysis

#### Scenario: Applicable packet returns from either route
- **WHEN** the owner supplies a complete packet for the repository, target or proposed target, and still-applicable checkpoint and directs continuation
- **THEN** the presiding governed agent checks observable admissibility and material current or local gaps, preserves applicable decisions, and continues without reconstructing completed cognitive work

#### Scenario: One packet element is defective
- **WHEN** one required element is missing or contradicts current evidence in an otherwise applicable packet
- **THEN** the presiding governed agent reopens only that element and preserves unaffected work

#### Scenario: Concise incorporation would lose substantial source reasoning
- **WHEN** a durable canonical result cannot retain substantial useful packet reasoning without becoming difficult to use
- **THEN** the presiding governed agent puts current constraints in their canonical owner, retains the missing useful reasoning in an existing local support or reference boundary with attribution and checkpoint, records the preservation result and locator, and only then completes durable incorporation

#### Scenario: Normal records fully preserve a simple result
- **WHEN** the useful content of a routine external result is fully represented in its owning records
- **THEN** the presiding governed agent records that normal owning records are sufficient and only then completes incorporation without creating a redundant permanent packet

#### Scenario: Preservation decision is absent
- **WHEN** an eligible consumer reaches its durable incorporation boundary without a recorded preservation result
- **THEN** the workflow remains incomplete until it records either that repository-local owning records are sufficient or the local support locator that supplies the missing useful reasoning

#### Scenario: Remote Issue is the only source of needed reasoning
- **WHEN** a receiving workflow plans to close the return Issue but a later agent would need it to recover material rationale, detailed work, or proof
- **THEN** the workflow preserves that substance locally and withholds closure-ready preservation status until the local record is sufficient

#### Scenario: Current evidence changes one external conclusion
- **WHEN** current evidence, Governance, or an owner decision changes one conclusion in an otherwise useful packet
- **THEN** the presiding governed agent makes that divergence visible and preserves unaffected reasoning

#### Scenario: Packet claims unavailable authority
- **WHEN** the packet claims Stage 2, lifecycle, mutation, acceptance, publication, or another authority the external role does not have
- **THEN** the presiding governed agent rejects that claim while preserving separable advisory work and obtains any required authority through its normal owner

#### Scenario: Review target is not externally inspectable
- **WHEN** formal review requires repository state that the external advisory agent cannot inspect and the qualified checkpoint cannot be published safely to the selected remote ref
- **THEN** the presiding governed agent stops before returning the handoff and reports the publication blocker without versioning or publishing the outbound prompt

#### Scenario: Unlisted workflow is proposed
- **WHEN** external advisory execution is requested for a workflow outside the five named workflows
- **THEN** this requirement grants no eligibility

#### Scenario: External work reaches the host-validation boundary
- **WHEN** repository-visible and proportionate external evidence supports a material conclusion without a current host fact
- **THEN** the external advisory agent completes that reasoning and its applicable realization rather than delegating it to the receiving agent

#### Scenario: Artifact realization is locally applicable
- **WHEN** an external packet supplies applicable native-artifact or correction realization and current qualification finds no substantive contradiction
- **THEN** the receiving agent treats that realization as completed prior work and faithfully materializes it without independently redesigning it

#### Scenario: Mechanical host fact differs
- **WHEN** a current schema path, supported syntax, accepted-spec operation, file location, command, test invocation, or required formatting differs from the packet's assumption
- **THEN** the receiving agent adapts that mechanic and preserves unaffected substantive advisory meaning

#### Scenario: Substantive host fact contradicts one advisory assumption
- **WHEN** a current host fact contradicts one substantive assumption in an otherwise applicable external result
- **THEN** the receiving agent reopens only the dependent conclusion, preserves unaffected realization, and routes any new consequential choice through the owning workflow

#### Scenario: Consequential host check identifies dependent conclusion
- **WHEN** an external conclusion depends on a host-only fact whose result could change the realization
- **THEN** the packet identifies the fact, local check, dependent conclusion, expected result when supportable, preserved meaning, and contradiction consequence in ordinary workflow-native language

#### Scenario: Behavioral compatibility requires host observation
- **WHEN** a current behavioral or compatibility fact can materially change otherwise applicable realization
- **THEN** the receiving governed agent performs the least elaborate faithful fact, command, smoke, integration, generated-artifact, runtime, or visual observation and reopens only material affected by its result

#### Scenario: Concise confirmation precedes canonical writing
- **WHEN** the owner confirms protected meaning through a concise presentation after detailed advisory realization was validated
- **THEN** the writer materializes from the confirmed meaning, validated realization, host results, and explicit divergences together rather than reconstructing detail from the confirmation alone

#### Scenario: Prospective work precedes a local authority gate
- **WHEN** the external advisor has enough evidence for detailed realization but the local workflow awaits protected-meaning confirmation, capture approval, or Stage 2
- **THEN** the advisor may develop conditional prescriptions read-only and the local gate retains all authority

#### Scenario: Accepted realization survives
- **WHEN** the owner or Stage 2 accepts the underlying result and host checks preserve its assumptions
- **THEN** the downstream writer consumes applicable realization as prior work rather than redesigning it

#### Scenario: Rejected or narrowed result
- **WHEN** the authority decision rejects or narrows the candidate result
- **THEN** dependent realization is not materialized or is limited to the accepted portion

#### Scenario: Remote credential is transport-only
- **WHEN** an advisor can technically update a GitHub advisory return surface
- **THEN** that credential grants no authority to edit governed files, branches, lifecycle records, or release state

#### Scenario: Issue-backed receiver has later owner comments
- **WHEN** a governed receiver is given an advisory return Issue locator whose body contains the published packet and whose comment pages contain later owner addenda
- **THEN** it retrieves the complete body and all comments with identities, authors, timestamps, and order, qualifies addenda separately, and records the exact source set consumed before dependent disposition

#### Scenario: Issue comment retrieval is incomplete
- **WHEN** one comment page, identity, or retrieval-completeness result is missing or uncertain
- **THEN** the receiver reports the gap and withholds any dependent disposition or closure-ready claim

#### Scenario: Owner comment arrives before disposition write
- **WHEN** the pre-write comment-set recheck finds a new material comment
- **THEN** the receiver qualifies that comment before the first disposition write and records the updated consumed set

#### Scenario: Outbound advisory routing without an Issue
- **WHEN** the governed agent prepares a qualified outbound assignment and the remote return is not yet ready
- **THEN** the handoff may proceed through its ordinary exact-state transfer without creating an Issue

#### Scenario: Displayed return awaits publication Direction
- **WHEN** the advisor shows a complete return but the owner has not authorized the disclosed repository and Issue effect
- **THEN** the advisor asks directly whether to publish the exact displayed payload to that destination, and no GitHub Issue is created or changed without subsequent qualified Direction

#### Scenario: Complete review packet still awaits publication decision
- **WHEN** an external Plan or Change Review has completed its summary and packet for an eligible remote return but has not surfaced the exact destination and direct publication question
- **THEN** the owner interaction remains incomplete until the advisor shows that destination and asks the question without publishing before Direction

#### Scenario: Owner briefing stays out of published packet
- **WHEN** an external Plan or Change Review return is previewed for publication
- **THEN** the owner sees a faithful Executive Summary and the entire exact packet payload, while the Issue response contains the complete packet and minimal provenance without owner-only negotiation or stale preview-state text

#### Scenario: Dedicated return Issue is created after preview
- **WHEN** the owner authorizes the displayed return and creation of one dedicated Issue in a named repository
- **THEN** the advisor may create that Issue, verify its identity and response boundary, publish the authorized return, and verify its full content

#### Scenario: Dedicated Issue creation excludes incidental effects
- **WHEN** the owner authorizes one dedicated return Issue with a disclosed title and initial body
- **THEN** the advisor creates that object without optional labels, assignees, milestone, PR, or other effects unless separately authorized

#### Scenario: Designated return Issue is reused
- **WHEN** the owner authorizes the displayed return to one existing identified Issue
- **THEN** the advisor verifies that exact Issue and its safe response boundary before publication

#### Scenario: Changed preview requires renewed direction
- **WHEN** the substantive return changes after the owner authorized an earlier displayed version
- **THEN** the changed version is displayed and qualified publication Direction is renewed before any write of that version

#### Scenario: Published response differs from preview
- **WHEN** post-write read-back is truncated, altered, or fails whole-response comparison with the authorized preview
- **THEN** the advisor reports the exact observed state, does not claim successful delivery, and retains the complete manual return

#### Scenario: Creation or update result is ambiguous
- **WHEN** a transport action returns without a reliable result
- **THEN** the advisor inspects the exact intended object before considering a separately authorized retry and does not blindly create another Issue or overwrite unexpected text

#### Scenario: Partial transport effect remains visible
- **WHEN** Issue creation or update partly succeeds or leaves an uncertain residual state
- **THEN** the advisor reports and preserves that object and state without unauthorized closing, deletion, replacement, or duplicate creation

#### Scenario: Concurrent body editing is credible
- **WHEN** coordinated single-writer ownership cannot be established for whole-body replacement
- **THEN** the advisor stops before replacement and uses manual return or another separately supported non-overwriting method

#### Scenario: Production return remains open
- **WHEN** the advisor has published and verified the complete authorized response
- **THEN** the advisor automatically supplies a compact receiver handoff with the exact locator, inspected checkpoint, owning workflow, and canonical placement direction, while leaving the complete packet in the open production Issue

#### Scenario: Qualified receiver closes consumed transport
- **WHEN** the receiver has qualified the workflow, recorded consumption and necessary source preservation, and has separate authority to close that Issue
- **THEN** it may perform a state-only closure, read back retained content, and report the closure without treating it as acceptance

#### Scenario: Disclosed conditional close follows stable governed work
- **WHEN** the exact publication approval disclosed later state-only closure of that Issue and the receiver has recorded consumption, sufficient local preservation, and the applicable stable terminal gate for authorized resulting work
- **THEN** the receiver verifies the exact Issue and retained content, closes only its state, reads back closed state and content, and records the result without treating closure as acceptance or completion

#### Scenario: No resulting mutation has no automatic close event
- **WHEN** advice is rejected, superseded, or partly adopted without authorized resulting mutation
- **THEN** the Issue remains subject to separate qualified closure authority after disposition and sufficient local preservation

#### Scenario: Closure result is ambiguous or fails
- **WHEN** a state-only close or its read-back cannot verify the exact Issue and retained content
- **THEN** the receiver reports the actual observed state without a blind retry or a claim of verified closure

#### Scenario: Rejected advice completes transport consumption
- **WHEN** the qualified receiver assesses an applicable packet, records a rejected or superseded result, and completes required source preservation
- **THEN** the packet can be consumed for transport purposes and the Issue can be separately closed without implying that its advice was accepted

#### Scenario: Missing GitHub capability uses manual return
- **WHEN** the required Issue operation, permission, safe ownership, or complete read-back is unavailable
- **THEN** the advisor returns the complete packet manually and states that no verified remote publication occurred

#### Scenario: Packet does not create workflow entry
- **WHEN** an external packet names an OSGK workflow
- **THEN** the receiving agent applies that workflow's ordinary qualification and admission before consuming the packet as prior work

#### Scenario: Packet names an ineligible review target
- **WHEN** a packet contains Plan Review advice but the current target is not a complete review-eligible plan
- **THEN** the agent does not enter Plan Review because of the packet and returns reusable advice to the qualified lifecycle owner

#### Scenario: Qualified wrapper admits the packet
- **WHEN** normal qualification admits the named workflow and packet applicability succeeds
- **THEN** the wrapper consumes the external result as prior advisory work without repeating it
