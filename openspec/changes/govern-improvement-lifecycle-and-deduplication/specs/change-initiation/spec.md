## MODIFIED Requirements

### Requirement: Initiation reuses linked or clearly relevant improvement support
After settling its governing objective and before composing the plan, Change
Initiate SHALL scan the titles and summaries of all active improvement
packets, read relevant ones in full, and record which it used and which it
judged unrelated. It SHALL also inspect a linked archived packet adopted by
the selected roadmap item.

#### Scenario: Linked project proposal supports a standalone change
- **WHEN** the owner authorizes a standalone change from a linked active project improvement packet
- **THEN** initiation archives the intact packet with its disposition and links it from the new change plan

#### Scenario: Packet is neither linked nor clearly relevant
- **WHEN** an active improvement packet's title and summary show no relationship to the settled change outcome
- **THEN** initiation records it as unrelated and does not load its detail or mutate it

#### Scenario: Linked adopted packet prevents duplicate exploration
- **WHEN** a roadmap-linked archived proposal contains relevant evidence, research, brainstorming, or architectural recommendations
- **THEN** initiation reuses and revalidates that support while keeping the change artifacts authoritative for the resulting plan

### Requirement: Direct packet adoption archives the packet while roadmap adoption routes to Roadmap Develop
When initiation takes any part of an active packet's substance into the
change plan, it SHALL disposition that packet in the same planning checkpoint
under the improvement-reporting rule for used packets: archive it intact with
a disposition and change locator when fully used, or rewrite it as a
reconciled remainder when partly used. It SHALL link the archived or
reconciled packet from the change. Substance that would change roadmap
strategy SHALL route through Roadmap Develop rather than silently altering
strategy, and initiation SHALL leave that part of the packet unused.

#### Scenario: Linked project proposal supports a standalone change
- **WHEN** the owner authorizes a standalone change from a linked active project improvement packet
- **THEN** initiation archives the intact packet with its disposition and links it from the new change plan

#### Scenario: Change partly uses a packet
- **WHEN** the confirmed change plan takes in only part of an active packet
- **THEN** initiation rewrites the packet in its planning checkpoint to show what the change took on, with a link, and what remains, revalidated against the current repository
