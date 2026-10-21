## ADDED Requirements

### Requirement: External advisory returns use manual handoff only
An external advisor SHALL return its complete packet only by manual handoff,
and that return SHALL complete its work. OSGK SHALL define no GitHub Issue
publication, receipt, or closure procedure for advisory work. A receiver SHALL
consume only a complete manually supplied packet.

#### Scenario: External review returns as a pasted packet
- **WHEN** an external advisor finishes a Plan Review or Change Review Stage 1 assignment
- **THEN** it returns the Executive Summary and the complete packet in its response, asks no publication question, creates or changes no Issue, and its return is complete

#### Scenario: Pasted packet is received without an Issue
- **WHEN** the owner pastes a complete External Governed Work Packet into a qualified governed session
- **THEN** the receiver qualifies its workflow and the packet's applicability and consumes the packet as prior work without any Issue retrieval, comment check, or closure step

#### Scenario: Receiver is given only an Issue locator
- **WHEN** a receiver is given a legacy advisory Issue link instead of the packet
- **THEN** it asks the owner for the complete packet as a manual handoff and performs no Issue read, comment traversal, or closure

#### Scenario: Legacy return Issues are left unchanged
- **WHEN** open advisory return Issues created under the former transport exist
- **THEN** OSGK creates no obligation to read, consume, or close them and makes no change to them

### Requirement: External advisory work is reusable prior work
OSGK SHALL support equal governed-agent-first and
external-advisory-agent-first entry for eligible read-only cognitive work
named by Improvement Capture, Roadmap Develop, Change Initiate, Plan Review
Stage 1, or Change Review Stage 1. No other workflow SHALL be eligible under
this requirement.

#### Scenario: Presiding governed agent prepares a transferable handoff
- **WHEN** the owner gives a clear, qualified Direction to the presiding governed agent to use an external owner-operated advisory agent for an eligible workflow and the qualified checkpoint can be safely published
- **THEN** the presiding governed agent non-force pushes and verifies the exact checkpoint at the qualified remote ref before returning a final response intended only for the external advisory agent and containing the brief canonical handoff; only higher-priority-required transient progress updates may precede it

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; external Improvement Capture returns its candidate manually and grants no repository-write exception

#### Scenario: External advisor has remote access only
- **WHEN** ChatGPT or another chatbot or agent serves as external advisor through either entry source
- **THEN** it inspects an exact remotely accessible repository checkpoint and receives no direct local-checkout path as its source

#### Scenario: Manual return does not grant local inspection
- **WHEN** the external advisor returns the complete packet manually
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

#### Scenario: Packet does not create workflow entry
- **WHEN** an external packet names an OSGK workflow
- **THEN** the receiving agent applies that workflow's ordinary qualification and admission before consuming the packet as prior work

#### Scenario: Packet names an ineligible review target
- **WHEN** a packet contains Plan Review advice but the current target is not a complete review-eligible plan
- **THEN** the agent does not enter Plan Review because of the packet and returns reusable advice to the qualified lifecycle owner

#### Scenario: Qualified wrapper admits the packet
- **WHEN** normal qualification admits the named workflow and packet applicability succeeds
- **THEN** the wrapper consumes the external result as prior advisory work without repeating it

### Requirement: External Capture returns candidates without repository writes
External Capture SHALL return complete candidate substance by manual handoff without packet, Git-object, branch, commit or PR effects. The local receiver SHALL qualify its own admission and approval.

#### Scenario: External capture approval arrives
- **WHEN** a GitHub-only advisor receives approval of candidate substance
- **THEN** it returns the complete manual packet without creating canonical repository state

## MODIFIED Requirements

### Requirement: Incorporation records whether local records preserve the source reasoning
Every current governing constraint SHALL remain in its canonical owning
artifact. Separately, before completing durable incorporation, the presiding
governed agent SHALL decide and record whether repository-local lifecycle
records carry enough useful source reasoning for a later governed agent to
continue without the external return or its source conversation. The
external return or conversation SHALL NOT be the sole operational memory for
material downstream work.

#### Scenario: Preservation decision is absent
- **WHEN** an eligible consumer reaches its durable incorporation boundary without a recorded preservation result
- **THEN** the workflow remains incomplete until it records either that repository-local owning records are sufficient or the local support locator that supplies the missing useful reasoning

#### Scenario: Normal records fully preserve a simple result
- **WHEN** the useful content of a routine external result is fully represented in its owning records
- **THEN** the presiding governed agent records that normal owning records are sufficient and only then completes incorporation without creating a redundant permanent packet

### Requirement: Native operation stays complete and manual return is transport only
Native Codex operation SHALL remain complete without an external packet, and
Operations' generic local workspace transfer SHALL remain available
independently of external advice. Manual packet return SHALL be the only
advisory return route and SHALL NOT act as a local-inspection profile. A certified governed frame
SHALL be consumed as assignment input unless a concrete contradiction requires
requalification.

#### Scenario: Manual return does not grant local inspection
- **WHEN** the external advisor returns the complete packet manually
- **THEN** the packet may be consumed under normal qualification without treating manual transport as authority to inspect a local checkout

### Requirement: External advisors inspect remote checkpoints with transport-only credentials
An external advisor SHALL inspect an exact remotely accessible repository
checkpoint and SHALL NOT use direct access to the local checkout as an
external advisory pathway. The role MAY be performed by ChatGPT or another
chatbot or agent; no particular provider SHALL be required. Remote transport
credentials SHALL NOT grant governed repository mutation authority.

#### Scenario: External advisor has remote access only
- **WHEN** ChatGPT or another chatbot or agent serves as external advisor through either entry source
- **THEN** it inspects an exact remotely accessible repository checkpoint and receives no direct local-checkout path as its source

#### Scenario: Remote credential is transport-only
- **WHEN** an advisor holds GitHub or other remote repository credentials
- **THEN** that credential grants no authority to edit governed files, branches, lifecycle records, or release state

### Requirement: Operations owns transport and realization is preserved in local records
Operations alone SHALL own Git exact-state transfer mechanics. The packet SHALL
state explicit receiving-agent requirements. Applicable realization SHALL be
preserved in repository-local lifecycle records, including detailed decisions
and substantial drafts needed for later execution; an external return,
conversation, or finding label alone SHALL NOT be an execution source.

#### Scenario: Concise incorporation would lose substantial source reasoning
- **WHEN** a durable canonical result cannot retain substantial useful packet reasoning without becoming difficult to use
- **THEN** the presiding governed agent puts current constraints in their canonical owner, retains the missing useful reasoning in an existing local support or reference boundary with attribution and checkpoint, records the preservation result and locator, and only then completes durable incorporation

#### Scenario: Preservation decision is absent
- **WHEN** an eligible consumer reaches its durable incorporation boundary without a recorded preservation result
- **THEN** the workflow remains incomplete until it records either that repository-local owning records are sufficient or the local support locator that supplies the missing useful reasoning

## REMOVED Requirements

### Requirement: Owner-operated external advisory work is reusable prior work
**Reason**: Replaced by "External advisory work is reusable prior work", which keeps every non-Issue scenario word for word and drops the Issue publication, receipt and closure scenarios.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: External Capture has no repository-write exception
**Reason**: Replaced by "External Capture returns candidates without repository writes", which drops the Issue transport sentence and scenario.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: The remote Issue is not the sole operational memory
**Reason**: Advisory returns no longer arrive through Issues; the no-sole-memory rule now covers the external return and conversation in "Incorporation records whether local records preserve the source reasoning".
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: External Advisory needs no Issue for outbound assignments
**Reason**: Superseded by "External advisory returns use manual handoff only", which excludes Issues for every advisory direction.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Remote advisory returns are previewed completely before publication
**Reason**: Issue publication is discontinued. The Executive Summary and complete-packet presentation for external reviews moves to "External advisory returns use manual handoff only" and governed-review.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Advisors ask directly for exact publication Direction
**Reason**: No remote publication remains to authorize.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Publication requires Direction for the exact displayed payload
**Reason**: No remote publication remains to authorize.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Transport authority covers only the dedicated Issue workflow
**Reason**: Issue transport is discontinued; the no-authority rule for advisory credentials remains in the External Advisory authority boundary.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Advisors keep manual return when publication cannot be established
**Reason**: Manual return is now the only route, so no fallback condition is needed.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Dedicated Issue authority covers only its title and body and partial effects stay visible
**Reason**: Advisors create no Issues.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Verified publication returns a compact receiving-agent handoff
**Reason**: No publication exists to verify; the complete packet itself is the manual return.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: The receiving handoff leaves detail in the Issue and grants no entry
**Reason**: No Issue holds the packet. The rule that a packet grants no workflow entry stays in "External advisory work is reusable prior work" and the accepted "Packet receipt establishes no lifecycle entry or authority".
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Return Issues stay open until separately authorized closure
**Reason**: OSGK no longer defines Issue closure; existing legacy Issues are left unchanged.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Issue closure is verified and never establishes acceptance
**Reason**: OSGK no longer defines Issue closure.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Transport consumption requires qualified disposition and preservation
**Reason**: Transport consumption existed only to gate Issue closure. Disposition and preservation remain required by the receiving and incorporation requirements.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Issue-backed receipt retrieves the body and every comment
**Reason**: Receivers no longer read Issues; complete receipt is the complete manual packet.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Incomplete retrieval blocks disposition and new comments are rechecked
**Reason**: Receivers no longer read Issue comments.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Body replacement stops when concurrent editing is credible
**Reason**: It governed whole-body replacement of an Issue response section; advisors no longer write to Issues.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".

### Requirement: Receiving points link the shared Issue retrieval rule
**Reason**: The shared Issue retrieval rule is removed.
**Migration**: Return and receive advisory packets by manual handoff under "External advisory returns use manual handoff only".
