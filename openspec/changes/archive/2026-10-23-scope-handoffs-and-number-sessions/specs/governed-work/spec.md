## ADDED Requirements

### Requirement: Handoffs carry only what the receiving workflow needs
A sending agent SHALL supply in a launch or manual handoff only what the receiving workflow needs: the owner's actual words, the handoff point and, where the receiver accepts them, specific questions, issues or initial ideas for it. It SHALL NOT carry forward the sending workflow's own limits, gates or disclaimers. The receiver SHALL take its authority and restrictions from its own skill, recorded approvals and repository policy.

#### Scenario: Review hands off to Completion
- **WHEN** Change Review hands an accepted change to Change Complete and its own skill says review has no publication authority
- **THEN** the handoff carries the owner's words and the handoff point, and does not restate the review's publication limit

#### Scenario: Execute hands off to Review with a question
- **WHEN** Change Execute hands off to Change Review with an uncertain task it wants examined
- **THEN** the handoff may name that question, and it grants and restricts nothing

### Requirement: Session numbers come from the workspace session listing
The title number `<n>` SHALL be the number of sessions, including archived ones, listed for the target workspace's cwd before the launch, plus 1. When the session listing fails or cannot be read, the helper SHALL launch with `<workflow> [<marker>]`. No counter file or registry SHALL be kept.

#### Scenario: Earlier sessions exist in the workspace
- **WHEN** the listing shows two sessions for the workspace cwd, one of them archived, and one session for another cwd
- **THEN** the new session's title is `#3 <workflow> [<marker>]` and does not contain the change name

#### Scenario: Session listing fails
- **WHEN** the pre-launch session listing fails or returns unreadable output
- **THEN** the helper launches with the unnumbered title `<workflow> [<marker>]` and records that no number was assigned
## MODIFIED Requirements

### Requirement: Session titles are helper-built and capped
The session title SHALL be built by the helper as `#<n> <workflow> [<marker>]`, where `<workflow>` is the entry or review kind without a leading `osgk-` and `<marker>` is the launch marker. The title SHALL NOT contain the change name or caller handoff text, and SHALL NOT exceed 200 characters or the observed Paseo title limit, whichever is lower. The full approval details SHALL stay in the packet.

#### Scenario: Long handoff text does not reach the title
- **WHEN** the caller's handoff text exceeds 200 characters
- **THEN** the session title is built from the workflow, number and marker, is at most 200 characters, and the handoff text appears only in the packet
