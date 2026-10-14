## MODIFIED Requirements

### Requirement: Plans name anticipated effects and cross-host steps
Change Initiate SHALL list foreseeable external effects, such as downloads,
paid model calls, private data access or publication, and any step that must
run on another host or environment, with purpose, targets, limits, safeguards
and stop conditions. For live, effectful or long-running runs it SHALL add recovery terms
under the shared proportionate recovery rule, naming what each run holds fixed,
its retry budget and its time limit, and freezing nothing else. It SHALL distinguish effects suitable for bounded approval
at Execute entry from consequential decisions requiring later approval.
Planning SHALL NOT grant permission for them.

#### Scenario: Delivery needs another host
- **WHEN** a required test or operation must run on a different host or environment
- **THEN** the plan names that step, its host, purpose, and limits in its tasks and evidence plan, and execution asks the owner before using any available remote access for it

#### Scenario: A live run needs recovery terms
- **WHEN** the plan proposes a live, paid, external, shared-system or long-running run
- **THEN** its recovery terms name what the run holds fixed and its retry budget, and leave setup the run does not test correctable during execution
