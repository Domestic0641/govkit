# records

## Requirements

### Requirement: Single change artifact from backlog Intent through Delivery (R1)
Every change uses one `change.md` artifact—starting as a queued backlog item with `# Intent` and `Depends on` filled in, then growing `# Plan` and `# Delivery` when work begins—alongside one append-only `ledger.md`, committed before handing over or stopping.

#### Scenario: Backlog item grows into active change
- WHEN Intent approves a single item or an ordered sequence of items
- THEN each queued item is a `change.md` with `# Intent` filled in, and starting work adds `# Plan` and `# Delivery` to that same artifact with no duplicate `items/` or `governance-ledger` split

#### Scenario: Committed state is the source of truth
- WHEN an action starts, hands over, or recovers
- THEN it works from committed `change.md` and `ledger.md` rather than conversation memory

#### Scenario: Records are safe to keep
- WHEN records are written or committed
- THEN credentials, personal data, and raw transcripts are kept out of them

(plan `phase-b-reset`)

### Requirement: Clean default-branch history and optional private records (R2)
Completed plans can be archived onto the `records` branch (and pushed to an optional private remote) so public repositories keep only clean squash-merged commits on the default branch.

#### Scenario: Archiving completed plans off the default branch
- WHEN a project configures completed plans to archive to `records`
- THEN acceptance moves the finished plan folder to the `records` branch while keeping living `capabilities/` on the default branch

#### Scenario: Separate records remote
- WHEN a project configures a private remote (or local-only mode) for `records`
- THEN pushing the default branch never exposes internal plans, items, or ledgers publicly

(plan `phase-b-reset`)

### Requirement: Wanted items and follow-ups live on `records` (R3)
Future work, out-of-scope opportunities, and research evidence are recorded on `records` as one-file-per-entry records without derailing the active change.

#### Scenario: Out-of-scope work becomes a follow-up
- WHEN work belonging elsewhere is noticed during a change
- THEN it is offered as a follow-up and never mixed into the active change

#### Scenario: Research and strategy evidence live as one file per entry on `records`
- WHEN a research worker returns or a full/focused strategy or Intent review establishes supporting evidence
- THEN each entry is committed as its own `research/<n>-<slug>.md` file on `records` tagged by topic/capability, and items cite it one-way by `#n` so downstream workspace planners can read it without parsing a monolithic ledger

#### Scenario: The evidence behind a decision reaches its planner
- WHEN an Intent rests on a focused or full strategy check
- THEN it names at least one research entry that exists, and planning starts with each cited entry's number and summary

(plan `evidence-behind-decisions`)

### Requirement: Wanted work is listed by what it needs and what it is worth (R4)
The kit groups wanted items by the owner's named priorities and orders them only by their dependencies and their recorded assessment.

#### Scenario: Work is listed
- WHEN a priority is named or a wanted item is assessed, and the kit lists wanted items
- THEN no item waiting to start appears in its group ahead of what it depends on there, better value for the effort otherwise comes first, items with no assessment come after those that have one unless one of those depends on them, and `next` names the first ready item by the same order across all groups

#### Scenario: Written order means nothing
- WHEN priorities are written down in a different order
- THEN every list stays the same

(plan `priority-groups`)
