## MODIFIED Requirements

### Requirement: Roadmap development considers and preserves relevant improvement packets
Roadmap Develop SHALL scan the titles and summaries of all active improvement
packets, read those relevant to the objective in full, and record which it
used and which it judged unrelated. An owner request to compare a named or
criterion-bounded packet set SHALL make that set relevant. Roadmap Develop
SHALL disposition every packet whose substance the roadmap takes in, in the
same roadmap checkpoint, under the improvement-reporting rule for used packets.

#### Scenario: Relevant proposal is adopted into a roadmap item
- **WHEN** the confirmed roadmap takes all of a relevant active improvement packet's substance into one or more items
- **THEN** Roadmap Develop archives the intact packet with its disposition and links that archived support from the adopted roadmap context

#### Scenario: Roadmap partly uses a packet
- **WHEN** the confirmed roadmap takes in only part of an active packet's substance
- **THEN** Roadmap Develop rewrites the packet in its roadmap checkpoint to show what the roadmap took on, with a link, and what remains, revalidated against the current repository

#### Scenario: Active packet is irrelevant to the objective
- **WHEN** an active improvement packet's title and summary show it does not materially inform the objective or candidate sequence
- **THEN** Roadmap Develop records it as unrelated and neither loads its detail nor mutates it

#### Scenario: Owner requests bounded portfolio selection
- **WHEN** the owner asks Roadmap Develop to identify the strongest proposals for one selected objective or bounded outcome criterion
- **THEN** Roadmap Develop compares the in-scope proposals proportionally and presents recommended dispositions before requesting confirmation of any protected roadmap write

### Requirement: Irrelevant packets stay unchanged and packet review stays bounded
Irrelevant or deferred packets SHALL remain unchanged. Packet review SHALL
record which packets were judged unrelated from their titles and summaries,
but SHALL NOT load or analyze unrelated packets in detail or become a
substitute for minimum-sufficient strategy.

#### Scenario: Active packet is irrelevant to the objective
- **WHEN** an active improvement packet's title and summary show it does not materially inform the objective or candidate sequence
- **THEN** Roadmap Develop records it as unrelated and neither loads its detail nor mutates it

### Requirement: Roadmap Develop may perform authorized packet adoption with exact enumeration
Roadmap Develop MAY perform same-workflow packet dispositions authorized by
the confirmed roadmap plan under the improvement-reporting contract. It SHALL
enumerate each used packet in approved scope and the review packet: for a
full use, the active source, intact archive destination, disposition and
roadmap reference; for a partial use, the rewritten remainder path. It SHALL
preserve unique source, destination absence, intact bytes, exact source
removal and link closure.

#### Scenario: Authorized improvement adoption traverses the roadmap lane
- **WHEN** the confirmed roadmap plan names a fully used packet and the owner authorizes stable reviewed roadmap publication
- **THEN** the lane verifies the intact archive move, disposition, source absence and roadmap reference under improvement-reporting; P preserves unrelated T content with exact parents T then R and no unrelated improvement or change files

#### Scenario: Partly used packet traverses the roadmap lane
- **WHEN** the confirmed roadmap plan names a partly used packet
- **THEN** the lane admits only that packet's enumerated rewritten remainder and stops on any other improvement modification

### Requirement: Only stable reviewed strategy and authorized packet effects are eligible for integration
Only stable reviewed strategy, scoped files, necessary links and the exact enumerated packet effects of the confirmed roadmap plan SHALL be eligible for explicitly authorized policy-qualified non-force default integration. Other improvement files, unauthorized packet history and unfinished change files SHALL remain excluded.

#### Scenario: Packet scope or default no longer qualifies
- **WHEN** packet authority is missing, unenumerated packet effects appear, affected packet paths conflict with T or the verified T advances before publication
- **THEN** publication stops before effect for missing authority/scope/conflict, or requalifies changed T and affected review before proceeding; it never silently expands permission or overwrites default packet content

### Requirement: Direct roadmap publication verifies merge parents and scope
A permitted direct route SHALL produce a verifiable merge P with parents T
then R, preserving unrelated T content and introducing only approved
roadmap-owned changes, necessary links and the confirmed plan's enumerated
packet effects. Complete B..R history and P tree verification SHALL cover
these exact packet paths and repeat changed-default/overlap checks before
publication.

#### Scenario: Roadmap publication preserves exact scope and lineage
- **WHEN** reviewed R from B and fresh T qualify under explicit publication authority and compatible policy
- **THEN** publication verifies P with parents T then R, only approved roadmap changes/links and the enumerated reviewed packet effects, unchanged unrelated T content and exact published default identity; harmless default drift does not alone trigger re-review

#### Scenario: Authorized improvement adoption traverses the roadmap lane
- **WHEN** the confirmed roadmap plan names a used packet and the owner authorizes stable reviewed roadmap publication
- **THEN** the lane verifies the enumerated archive move and disposition or rewritten remainder, source absence when archived, and the roadmap reference under improvement-reporting; P preserves unrelated T content with exact parents T then R and no unrelated improvement or change files
