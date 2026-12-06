# model-selection

## Requirements

### Requirement: The owner chooses which model each role uses (R1)
Each role's model and effort are the owner's choice, made for the host, a project, one change or one hand-over, the narrowest choice winning over the kit's default.

#### Scenario: Nothing chosen
- WHEN no host, project or change choice names a role
- THEN its work runs on the kit's default model and effort for that role

#### Scenario: Chosen for the host
- WHEN the host's settings name a model for a role
- THEN every project on that host uses it for that role, unless the project or the change names another

#### Scenario: Chosen for a project
- WHEN a project's settings name a model for a role
- THEN that project uses it for that role, unless the change names another
- THEN an update of the kit keeps that choice

#### Scenario: Chosen for one change
- WHEN the owner names a model for a role for one change
- THEN every later hand-over of that role in that change runs on it
- THEN the change's records keep the choice with the owner's words

#### Scenario: Chosen for one hand-over
- WHEN the owner names a model for a single hand-over
- THEN that hand-over runs on it, and no other choice changes

#### Scenario: Which model applies
- WHEN the owner asks which models a project or a change uses
- THEN the kit names each role's model and effort and where each was chosen

#### Scenario: A model the host does not offer
- WHEN the chosen model is not offered on the host
- THEN the hand-over is refused, naming the model and where it was chosen, and no other model is used in its place

#### Scenario: A choice that cannot be read
- WHEN a choice at any level is malformed or names a role the kit does not have
- THEN the hand-over is refused, naming the place and what is wrong

(plan `model-selection`)
