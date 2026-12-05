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
The repository is always covered; how far research goes beyond it follows what the task needs.

#### Scenario: A small task
- WHEN a task is small and the repository answers the question
- THEN a short note of what was looked at and found is enough

#### Scenario: A task with real choices
- WHEN a task is new to the project, or has several workable approaches, or will be reviewed at the level challenge
- THEN research goes to outside sources for established practice and the alternatives, and reports the options it found

#### Scenario: What the recommendation touches
- WHEN research is short
- THEN it still covers every part of the repository the recommendation touches

(plan `direct-20261205`)
