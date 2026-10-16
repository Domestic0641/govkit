## ADDED Requirements

### Requirement: Planning dispositions every packet whose substance it uses
When Roadmap Develop or Change Initiate takes any part of an active
improvement packet's substance into its plan, that same workflow SHALL
disposition the packet in its own planning checkpoint: archive it when fully
used, or rewrite it as a reconciled remainder when partly used. The confirmed
protected plan SHALL name each used packet and its intended result; that
confirmation covers the disposition. Using a packet's substance while leaving
it unchanged and active SHALL NOT be permitted.

#### Scenario: Plan fully uses a packet
- **WHEN** a confirmed roadmap or change plan takes in all of an active packet's remaining substance
- **THEN** the same workflow archives the intact packet with `disposition.md` and links the archive from the plan in its own planning checkpoint

#### Scenario: Plan partly uses a packet
- **WHEN** a confirmed roadmap or change plan takes in only part of an active packet's substance
- **THEN** the packet stays active and the same workflow rewrites it to record what was taken on, with a link, and what remains, revalidated against the current repository, in its own planning checkpoint

#### Scenario: Partly used packet rewrite is previewed
- **WHEN** planning proposes to rewrite a partly used packet
- **THEN** the confirmation preview summarizes what is taken on, removed and corrected, and the rewrite passes the existing privacy, fidelity and meaning-change checks

#### Scenario: Packet changed on the default branch after planning began
- **WHEN** a used packet on the default branch differs from the planning base before the planning work integrates
- **THEN** the workflow stops before integration and reconciles the packet again

#### Scenario: Packet is related but not used
- **WHEN** planning judges an active packet related or unrelated but takes none of its substance
- **THEN** the packet remains unchanged and the plan records that judgment

#### Scenario: Plan confirmation omits a used packet
- **WHEN** planning would use a packet's substance that the confirmed protected meaning did not name with its intended result
- **THEN** the workflow returns to confirmation before writing the plan or changing the packet

### Requirement: Enhancement fully reconciles the existing packet
When Improvement Capture enhances an existing packet, it SHALL rewrite that
packet so it is current as a whole: the new observation SHALL be integrated
into the existing proposal, and the existing claims, evidence and
recommendations SHALL be rechecked against the current repository and
corrected or removed. Appending the new observation without reconciling the
existing content SHALL NOT count as an enhancement.

#### Scenario: Overlapping observation enhances a stale packet
- **WHEN** a new observation overlaps an active packet whose existing claims no longer match the repository
- **THEN** Capture's approved enhancement integrates the observation and corrects or removes the stale claims rather than appending a new section

## MODIFIED Requirements

### Requirement: Disposition archives the complete packet without losing support value
An active proposal SHALL remain under `improvements/` until it receives a
durable disposition. The workflow that adopts, transfers, rejects, resolves,
duplicates, or supersedes the proposal SHALL move the intact folder to
`improvements/archive/` and add `disposition.md` with the disposition, date,
authority, and any destination link. A deferred proposal SHALL remain active
unless the owner dispositions it. A partly used packet SHALL remain active as
a reconciled remainder.

#### Scenario: Related observation enhances an existing proposal
- **WHEN** a new observation duplicates or overlaps an active improvement proposal
- **THEN** the workflow enhances that packet by fully reconciling it with the observation and the current repository, and never creates a competing proposal

#### Scenario: Project proposal fits an active roadmap objective
- **WHEN** a project-owned proposal credibly supports an active roadmap objective
- **THEN** the workflow reports the fit and recommends or follows an already-authorized Roadmap Develop handoff without adopting the proposal automatically

#### Scenario: More than one roadmap objective is a credible fit
- **WHEN** a project-owned proposal materially fits more than one active roadmap objective and no exact relationship is selected
- **THEN** the workflow reports the candidate relationships and stops for owner or Roadmap Develop selection without choosing or promoting one

#### Scenario: Owner requests a proposal portfolio review
- **WHEN** the owner asks Roadmap Develop to identify the best proposals for one selected objective or bounded selection criterion
- **THEN** Roadmap Develop compares the in-scope set proportionally, identifies duplicates and reinforcing ideas, and proposes dispositions before any protected roadmap write

#### Scenario: Roadmap adopts a proposal
- **WHEN** Roadmap Develop takes all of an improvement's substance into its roadmap
- **THEN** the same roadmap workflow archives the intact packet with its roadmap link while preserving evidence and optional support material for later planning

#### Scenario: Change directly adopts a proposal
- **WHEN** Change Initiate takes all of an improvement's substance into its change plan
- **THEN** the same planning workflow archives the intact packet with its change link and does not treat the packet itself as an approved plan

#### Scenario: Adopted proposal supplies planning context
- **WHEN** Change Initiate receives a roadmap-linked archived proposal with evidence, research, or architectural recommendations
- **THEN** initiation reuses the applicable support, revalidates current claims, and avoids duplicate exploration without treating advisory content as approved plan meaning

#### Scenario: Proposal is deferred
- **WHEN** an owner decides an improvement may be useful later but gives it no terminal or transfer disposition
- **THEN** it remains an active deferred packet and creates no roadmap item or change

### Requirement: Capture inspects related packets and recommends enhancement and roadmap fit
Before creating a packet, Improvement Capture SHALL compare the observation's
meaning with every active packet's title and summary and with active roadmap
items and changes. On overlap it SHALL propose a fully reconciling
enhancement, never a new packet; unclear overlap SHALL stop for the owner.
When an observation clearly overlaps more than one owner and their routes
conflict, Capture SHALL recommend one route (split, consolidate or one owner)
with reasons and stop for the owner or Roadmap Develop without writing.
Capture SHALL record the compared candidates and its reasons, using agent
judgment rather than a classifier, and SHALL assess roadmap fit.

#### Scenario: Related observation enhances an existing proposal
- **WHEN** a new observation duplicates or overlaps an active improvement proposal
- **THEN** the workflow enhances that packet by fully reconciling it with the observation and the current repository, and never creates a competing proposal

#### Scenario: Overlap is unclear
- **WHEN** Capture cannot tell whether an observation belongs in an existing active packet
- **THEN** it stops for the owner's decision with the compared candidates and its reasoning, and writes nothing

#### Scenario: Observation overlaps more than one owner
- **WHEN** an observation clearly overlaps an active packet and an active roadmap item or change, and their routes conflict
- **THEN** Capture names each part and its owner, recommends splitting, consolidating or routing to one owner with reasons and the main alternative, treats the choice as strategic, and stops for the owner or Roadmap Develop without writing

#### Scenario: No overlap is found
- **WHEN** Capture finds no overlapping active packet, roadmap item or change
- **THEN** the capture records which candidates it compared and why it concluded there is no overlap

#### Scenario: Project proposal fits an active roadmap objective
- **WHEN** a project-owned proposal credibly supports an active roadmap objective
- **THEN** the workflow reports the fit and recommends or follows an already-authorized Roadmap Develop handoff without adopting the proposal automatically

### Requirement: Roadmap Develop inspects and shortlists relevant packets
Roadmap Develop SHALL scan the titles and summaries of all active packets
during discovery, read relevant ones in full, and record which it used and
which it judged unrelated. It SHALL support explicit owner requests to compare
a named or criterion-bounded proposal set. It SHALL shortlist by objective
fit, user value, evidence, dependencies, risk, overlap, and minimum
sufficiency before loading detailed support for credible candidates.

#### Scenario: Owner requests a proposal portfolio review
- **WHEN** the owner asks Roadmap Develop to identify the best proposals for one selected objective or bounded selection criterion
- **THEN** Roadmap Develop compares the in-scope set proportionally, identifies duplicates and reinforcing ideas, and proposes dispositions before any protected roadmap write

### Requirement: Change Initiate reuses adopted packets and adoption links without copying detail
Change Initiate SHALL scan the titles and summaries of all active packets,
read relevant ones in full, inspect linked adopted archived packets, reuse
their evidence and support, revalidate current applicability, and record which
packets it used and which it judged unrelated. Adoption SHALL NOT copy packet
detail into the roadmap or change; those artifacts SHALL link the packet as
supporting evidence while owning their strategy or plan meaning.

#### Scenario: Adopted proposal supplies planning context
- **WHEN** Change Initiate receives a roadmap-linked archived proposal with evidence, research, or architectural recommendations
- **THEN** initiation reuses the applicable support, revalidates current claims, and avoids duplicate exploration without treating advisory content as approved plan meaning

#### Scenario: Roadmap adopts a proposal
- **WHEN** Roadmap Develop takes all of an improvement's substance into its roadmap
- **THEN** the same roadmap workflow archives the intact packet with its roadmap link while preserving evidence and optional support material for later planning

#### Scenario: Change directly adopts a proposal
- **WHEN** Change Initiate takes all of an improvement's substance into its change plan
- **THEN** the same planning workflow archives the intact packet with its change link and does not treat the packet itself as an approved plan
