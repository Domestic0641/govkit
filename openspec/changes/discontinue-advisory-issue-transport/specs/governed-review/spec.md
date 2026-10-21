## ADDED Requirements

### Requirement: Summary and packet share one finding set and the return grants no authority
Summary and packet SHALL derive from one finding set. Returning them SHALL
NOT grant Stage 2 disposition or correction authority.

#### Scenario: Summary and packet agree
- **WHEN** a material finding appears in the complete external Plan or Change Review packet
- **THEN** its practical meaning appears in the preceding Executive Summary without changing disposition or evidence

#### Scenario: Stage 2 authority remains local
- **WHEN** the external result contains findings and owner discussion
- **THEN** the presiding workflow retains current impact assessment, disposition, authority, routing, record, and acceptance responsibilities

## MODIFIED Requirements

### Requirement: External Plan and Change Review responses lead with a faithful Executive Summary
For external Plan Review and Change Review Stage 1, the returned response
SHALL present `# Executive Summary` immediately before the complete `#
External Governed Work Packet`. The summary SHALL faithfully convey the same
material findings and practical implications and SHALL NOT be a packet field,
second finding set, review stage, Stage 2 disposition, durable canonical
record, or authority grant. The packet SHALL NOT duplicate the owner
briefing.

#### Scenario: Owner summary reflects the full result
- **WHEN** external Plan Review or Change Review Stage 1 returns a substantial result
- **THEN** `# Executive Summary` appears immediately before the complete packet and faithfully summarizes every material finding, likely fix, preserved work, and important uncertainty

#### Scenario: Summary and packet agree
- **WHEN** a material finding appears in the complete external Plan or Change Review packet
- **THEN** its practical meaning appears in the preceding Executive Summary without changing disposition or evidence

## REMOVED Requirements

### Requirement: Published external review shows the full packet without owner negotiation
**Reason**: Remote publication of advisory returns is discontinued. The summary-then-packet order is already required by "External Plan and Change Review responses lead with a faithful Executive Summary", which now also forbids duplicating the owner briefing in the packet.
**Migration**: Return the Executive Summary and complete packet manually.

### Requirement: Summary and packet share one finding set and publication grants no authority
**Reason**: Replaced by "Summary and packet share one finding set and the return grants no authority", which drops the publication wording and keeps both scenarios.
**Migration**: None needed; the rule is unchanged apart from the publication reference.
