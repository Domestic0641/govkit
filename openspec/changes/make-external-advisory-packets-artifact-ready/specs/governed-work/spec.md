## ADDED Requirements

### Requirement: External advisory packets are directly preservable Markdown artifacts

For every eligible owner-operated external-advisory workflow, the external
agent's final response SHALL consist of one self-contained External Governed
Work Packet in plain Markdown, beginning with the canonical packet heading and
ending with the canonical packet end marker. The packet SHALL include a concise
descriptive result title in addition to its stable packet heading and SHALL
retain the required provenance, procedure basis, responsibility, evidence and
decisions, substantive workflow result, authority boundaries, and material
limitations. The final response SHALL contain no introduction, trailing
commentary, Governance footer, code fence, or instruction to extract only part
of the response. Transient progress updates required by a higher-priority
runtime MAY precede the final response but SHALL NOT become part of the packet.

This artifact-ready return contract SHALL NOT make the packet canonical,
authorize retention or any lifecycle effect, require a filename or packet
store, replace the presiding workflow's admissibility and preservation
decisions, or convert the free-form workflow result into a typed schema.

#### Scenario: External work returns as one savable document
- **WHEN** an external agent completes eligible owner-operated advisory work
- **THEN** its final response is one unfenced Markdown packet with the canonical heading and end marker, a descriptive result title, the required packet content, and no surrounding response text

#### Scenario: Runtime requires progress communication
- **WHEN** higher-priority runtime instructions require transient progress updates before external advisory work is complete
- **THEN** those updates may precede the final response but the final response itself remains only the complete artifact-ready packet

#### Scenario: Presiding workflow receives an artifact-ready packet
- **WHEN** the owner supplies a directly preservable packet and directs the eligible presiding workflow to continue
- **THEN** the presiding agent still performs normal admissibility, current-gap, source-preservation, and authority checks and does not treat the packet's artifact form as approval or canonical state

#### Scenario: Artifact readiness does not create storage policy
- **WHEN** the packet can be saved verbatim as Markdown
- **THEN** no filename convention, universal store, registry, automatic import, typed field model, or mandatory permanent-retention rule is created
