# research

## Requirements

### Requirement: Every recommendation rests on research (R1)
A purpose, a wanted item and a plan's meaning are each recommended only after research that includes a look at the repository.

#### Scenario: A recommendation is made
- WHEN the planner recommends a purpose, a wanted item or a meaning
- THEN it names the research entries the recommendation rests on

#### Scenario: A report is written
- WHEN research is reported
- THEN the report lists every part of the repository it found that relates to the question

#### Scenario: Nothing to research
- WHEN the records already settle the question
- THEN the recommendation says that no research was needed, and why

(plan `direct-20261205`)

### Requirement: Research is kept in one growing record (R2)
The project has one record of research, which holds each question and the reports that answer it, and one-command dispatch (`govkit research`) works both inside an open planning session and standalone at any time without a hand-drafted `research.question` entry.

#### Scenario: A question is asked inside a planning session
- WHEN a research question is recorded inside an open planning session (either via draft or via `govkit research <name> "<question>" --where "<paths>"`)
- THEN it records the question, target paths, and concerns in the planning session's research draft and, for the one-command form, dispatches the research worker directly

#### Scenario: A question is asked standalone with no open planning session
- WHEN a session runs `govkit research "<question>"` with no plan name and no open planning session
- THEN it dispatches a research worker in the primary checkout without creating a planning draft, item, or worktree, and prints the worker's name and expected time

#### Scenario: A standalone research worker returns
- WHEN a standalone research worker finishes and the handing session runs `govkit next` (or waits with `--wait`)
- THEN the command validates the returned report, commits both the question and the report directly to the shared research record with the report's `answers` mapped to the committed question entry number (including across concurrent-append retries), prints the committed entry numbers, and closes the worker

#### Scenario: A standalone research worker times out or fails
- WHEN a standalone research worker has not finished by twice its expected time or stops without a valid report
- THEN the timed check (`govkit next --timed`) or return check reports its status or failure without committing a partial entry and without disturbing any active planning action

#### Scenario: A question already answered
- WHEN a question the record already answers comes up again, including one answered by earlier standalone research
- THEN the earlier entry is cited, and the question is not researched again

(plan `research-anytime`)

### Requirement: Research is in proportion to the task (R3)
The repository and the evidence the project already holds are always covered in full; research goes beyond them only as far as the work's ratings call for.

#### Scenario: The parts affected
- WHEN work is planned, on any path
- THEN every part of the repository the work affects is found and listed before the tasks are written, and the list is kept with the plan

#### Scenario: Evidence the project holds
- WHEN the project already holds evidence that bears on the work, such as session logs, measurements, results of its checks and its own records
- THEN that evidence is read as part of covering the repository

#### Scenario: Simple work
- WHEN work is on the simple path
- THEN the list of affected parts, with what was read, is all the research it records

#### Scenario: Beyond the repository
- WHEN the work's ratings call for outside sources or for new evidence
- THEN research reports the established practice or the options it found, with its sources, and what each new piece of evidence showed

(plan `levels`)

### Requirement: A session that plans reads little of the repository itself (R4)
Any session doing intake, read-only discovery, or planning decides inline vs. worker using a bounded read-volume budget (`rg`, `git log`, `wc -l`, targeted line-range reads) rather than an arbitrary file-count cap, and hands broad cross-module sweeps, unknown-surface discovery, large reads, or external sources (`min(risk, openness) >= middle`) to a research worker via `govkit research`.

#### Scenario: Quick read-only checks inline
- WHEN a session's question or research plan calls for targeted repository facts within the read-volume budget
- THEN it checks them inline without hitting an arbitrary 3-file cap or spawning a worker

#### Scenario: Broad audit or external sources
- WHEN a session's question or research plan requires a broad cross-module sweep, unknown-surface discovery, large reads beyond the inline budget, or external sources—whether or not a planning session is open
- THEN it hands the question to a research worker via `govkit research` and works from the report

#### Scenario: Research that needs judgment
- WHEN a question can only be answered with the judgment of the session that plans
- THEN that session answers it itself and says why in its note

(plan `research-anytime`)
