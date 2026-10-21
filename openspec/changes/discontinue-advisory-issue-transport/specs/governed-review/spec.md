## ADDED Requirements

### Requirement: External review returns show the summary and full packet
When an external review result is returned, the advisor SHALL show a faithful
Executive Summary followed by the entire agent-facing packet in its manual
return. The packet SHALL contain its minimal assignment and provenance framing
without duplicating the owner briefing.

#### Scenario: External review result is returned
- **WHEN** an external Plan Review or Change Review result is returned manually
- **THEN** the return shows a faithful Executive Summary and then the entire packet, and the packet contains no owner briefing duplicate

## REMOVED Requirements

### Requirement: Published external review shows the full packet without owner negotiation
**Reason**: Remote publication of advisory returns is discontinued; the presentation rule moves to "External review returns show the summary and full packet".
**Migration**: Return the Executive Summary and complete packet manually.
