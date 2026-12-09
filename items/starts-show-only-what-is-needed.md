# The start of an action shows only what its stage needs

## Why
A first start of planning prints about 109 KB, of which the card is 24 KB; the rest is every open follow-up (45 KB) and every research summary (28 KB), whatever the request is about.

## Contributes to
- kit-text: what an action shows at each stage is held to what that stage needs.
- Objective: Cost: each start costs a fraction of what it does today.

## What changes
- The start shows the follow-ups and research of the capabilities the request touches, and counts the rest, which can be fetched by one command.
- The start shows only the inputs its stage reads; the rest is named in one line each.
- The limit on what each stage shows falls to the new size.

## Why this is the least
Trimming the cards, rules and templates, which comes first, leaves more than three quarters of what a start prints; the follow-ups and research summaries are most of it.

## You will see
- The first start of planning at a fraction of 109 KB for a request about one capability.
- A follow-up or research entry that the start did not print, fetched by one command.

## Not included
- What the commands print outside the start of an action.

## Depends on
- kit-text-principles-bind: the per-stage limits it records are lowered here.
- cards-trimmed: the owner chose to trim the instructions first; the cards are part of what a start prints, so its sizes and limits are set once, after them.
- rules-trimmed: the same, for the rules a start names and prints.
- templates-trimmed: the same, for the record templates a start prints as drafts.

## Capability: kit-text

### Added requirements

#### Requirement: An action is shown only what its stage needs
The start of an action shows the inputs its stage reads and the follow-ups and research of the capabilities the work touches; anything else is counted and can be fetched by one command.

##### Scenario: Follow-ups of other capabilities
- WHEN planning starts for a request that touches one capability
- THEN the start shows the open follow-ups of that capability, and the number of the others with the command that lists them

##### Scenario: Research of other work
- WHEN planning starts
- THEN the start shows the research entries that concern the capabilities the work touches, and the number of the others with the command that shows them

##### Scenario: An input the stage does not read
- WHEN an action starts at a stage that does not read an input
- THEN that input is named in one line and not printed

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-09
- session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
- authority: Yes
- base: af549e8a75aa7d220dbbb6a02d18becc1e04b433
- summary: The start of an action shows only the inputs its stage needs, and the rest is fetched on request
- status: wanted
- note:
