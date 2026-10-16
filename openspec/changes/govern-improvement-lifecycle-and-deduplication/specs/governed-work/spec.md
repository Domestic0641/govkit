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

### Requirement: Roadmap-only placement is a narrow default-based exception
Roadmap Develop SHALL permit a separate short-lived roadmap/<identity> lineage
and unique isolated workspace derived from the freshly verified default
checkpoint for the exact approved roadmap-owned files and necessary links,
plus only the packet effects enumerated by the confirmed roadmap plan under
the accepted improvement-reporting contract.

#### Scenario: Placement guidance agrees with qualified destination
- **WHEN** a roadmap-only destination independently qualifies under the exception
- **THEN** the confirmation display and Roadmap Develop admission together identify the permitted route without contradictory default-return instructions; an unqualified or wrong-branch destination still fails its real admission checks

#### Scenario: Scoped roadmap lane qualifies
- **WHEN** a separate unique default-based lineage contains only approved roadmap-owned files, required links and the confirmed plan's enumerated packet effects
- **THEN** Roadmap Develop may author/review there under its existing authority and host safety checks

#### Scenario: Destination cannot be safely entered
- **WHEN** the active host cannot legally create or transfer to the isolated roadmap lane
- **THEN** the source is preserved and one exact owner-started handoff identifies destination, authority, checkpoint and return context

#### Scenario: Lane contains unfinished change work
- **WHEN** the proposed roadmap diff contains unrelated active change files or ambiguous ownership
- **THEN** the roadmap effect stops without publishing mixed history

#### Scenario: Unauthorized packet effects are outside the lane
- **WHEN** the proposed roadmap history contains a packet move or rewrite the confirmed plan did not enumerate, an unrelated improvement modification or missing packet authority
- **THEN** the workflow stops before effect without treating branch identity or a roadmap-publication grant as packet permission
