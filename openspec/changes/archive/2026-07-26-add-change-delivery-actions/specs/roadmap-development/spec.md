## ADDED Requirements

### Requirement: Roadmap objective archival
The roadmap lifecycle SHALL distinguish objective realization from owner-driven
abandonment or supersession. When the final accepted roadmap item realizes the
objective, `change-complete` MAY perform the approved mechanical archive of
the roadmap and linked support documents after final acceptance and link
checks.

When the owner abandons or supersedes an objective, `roadmap-develop` SHALL own
the strategic decision, any replacement objective or terminal disposition, the
exact roadmap and support-record archive set, and affected project-owned links.
It SHALL preserve the roadmap and support documents together under
`roadmaps/archive/` and SHALL NOT require a final change to pretend the
objective was realized.

#### Scenario: Final change realizes the objective
- **WHEN** the final roadmap item completes and accepted evidence establishes the objective is realized
- **THEN** completion may mechanically archive the roadmap and its linked support documents and update project-owned inbound links

#### Scenario: Owner abandons the objective
- **WHEN** the owner decides to stop pursuing the active objective without replacing it
- **THEN** roadmap development records the decision and archives the roadmap and support documents without claiming successful realization

#### Scenario: New objective supersedes the old one
- **WHEN** owner-approved strategy replaces the active objective with a materially different objective
- **THEN** roadmap development archives the superseded roadmap with its support records and develops the replacement under separate explicit authority
