## MODIFIED Requirements

### Requirement: Roadmap development considers and preserves relevant improvement packets
Roadmap Develop SHALL scan the titles and summaries of all active improvement
packets during discovery, read those relevant to the objective in full, and
record which it used and which it judged unrelated. An explicit owner request
to compare a named packet set or proposals matching one bounded outcome
criterion SHALL make that set relevant. When the roadmap takes any part of a
packet's substance, Roadmap Develop SHALL disposition that packet in the same
roadmap checkpoint under the improvement-reporting rule for used packets.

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
