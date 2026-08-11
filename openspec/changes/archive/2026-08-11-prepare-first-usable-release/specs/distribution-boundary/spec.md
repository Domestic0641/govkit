## ADDED Requirements

### Requirement: Release-candidate distribution surfaces are internally consistent

The canonical include-only distribution inventory SHALL enumerate every
kit-owned source surface required by the supported package and installed
product and SHALL exclude maintenance-only content. The packed payload,
package metadata, installed custom skill set, managed agent block, product
documentation, compatibility declaration, release evidence, and source tree
at the candidate commit SHALL agree with that inventory and with one package
identity and version.

Validation SHALL fail when a required distributed surface is absent,
unexpected content enters the payload, a delivered skill or document claims a
capability not present in the payload, or package-facing identity differs
across supported release surfaces.

The distributed product SHALL include the canonical dated improvement-packet
guidance and templates and SHALL NOT include the retired Future Ideas template
or advertise Future Ideas as a supported intake. Maintenance-only migrated
project packets and archives SHALL remain outside the distributable payload.

#### Scenario: Candidate payload agrees with its inventory
- **WHEN** the supported package is built from the release-candidate commit
- **THEN** its verified inventory, package metadata, installed surfaces, documentation, compatibility inputs, and release evidence agree exactly with the canonical distribution boundary

#### Scenario: Distribution surface drifts
- **WHEN** a required file is missing, maintenance content is included, or package identity differs across a supported surface
- **THEN** release-candidate validation fails with the mismatched surface identified

#### Scenario: Retired Future Ideas intake remains in the payload
- **WHEN** the package contains the Future Ideas template or current installed guidance links to Future Ideas as an intake
- **THEN** release-candidate validation fails until the retired surface is removed and the canonical improvement-packet route is present
