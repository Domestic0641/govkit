## MODIFIED Requirements

### Requirement: Roadmap-only scope enumerates authorized packet effects
The complete qualified scope SHALL enumerate each packet effect of the
confirmed roadmap plan: for a full use, the active source, intact archive
destination, disposition and roadmap reference; for a partial use, the
rewritten remainder path. It SHALL preserve source/slug/collision/
destination-absence checks, exact source removal and link closure. Other
improvement files and unauthorized packet effects SHALL remain excluded; a
roadmap branch identity SHALL grant no packet permission.

#### Scenario: Unauthorized packet effects are outside the lane
- **WHEN** the proposed roadmap history contains a packet move or rewrite the confirmed plan did not enumerate, an unrelated improvement modification or missing packet authority
- **THEN** the workflow stops before effect without treating branch identity or a roadmap-publication grant as packet permission
