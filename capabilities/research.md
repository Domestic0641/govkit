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
The project has one record of research, which holds each question and the reports that answer it.

#### Scenario: A question is asked
- WHEN a research question is recorded
- THEN it says which decision it serves and which capabilities, items or plan it concerns

#### Scenario: A question already answered
- WHEN a question the record already answers comes up again
- THEN the earlier entry is cited, and the question is not researched again

(plan `direct-20261205`)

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
A session that takes in a request or plans a change hands fact-finding to a research worker and works from the report, and reads by itself only a small, set amount.

#### Scenario: Facts are needed
- WHEN a session that plans needs facts from the repository beyond the limit
- THEN it hands the questions to a research worker and works from the report

#### Scenario: The limit
- WHEN a session that plans reads the repository itself before it hands research on
- THEN it reads only what the request and the records name, up to three files unless the project sets another number

#### Scenario: The first look
- WHEN a session gives the first-look ratings
- THEN it gives them from the request, the records and the follow-ups, without reading code

#### Scenario: Research that needs judgment
- WHEN a question can only be answered with the judgment of the session that plans
- THEN that session answers it itself and says why in its note

#### Scenario: Too small to hand on
- WHEN the reading is within the limit and a hand-over would cost more than the reading
- THEN the session reads it itself and no worker is started

(plan `one-place-and-owner`)
