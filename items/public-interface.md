# A project can rely on the kit's public parts across releases

## Why
A project's own tool can soon call the kit, but nothing says which of the kit's commands, files and layouts a project may build on, its documentation does not ship with a release, and a release does not say what changed. A project cannot tell whether an update will break its tool.

## Contributes to
- distribution: a project kept current with the kit keeps working, because what it builds on is named and its changes are announced.
- Objective: Owner's time: an update of the kit does not break a project's own tool in ways the owner has to chase.

## What changes
- The kit lists its public parts (the commands, files and folder layouts a project's own code may use), each marked stable or trial; everything else is internal.
- Every release holds the documentation of its public parts, and the commands a project's code calls can give their answer in a form a program reads.
- Every release says what changed in its public parts and what a project must do; a stable part is changed only with that notice.
- A test that ships with the kit checks the public parts, so a project and the kit can both see that they still hold.

## Why this is the least
The general hand-over already promises a documented interface kept across releases; this is what makes that promise hold for every part a project may use, not only the first. A smaller version, the list without the notice or the shipped test, would let a change slip through unannounced.

## You will see
- The list of public parts and their documentation inside an installed release, in a project's folder.
- A release whose notes name a change to a public part and what a project must do.
- The shipped test run in a project, passing.

## Not included
- A project's own governed process: the item project-defined-processes, which comes after this.
- Hosts beyond Paseo and pi, several workers out at once, an inbox for the owner, a shipped trial tool: kept as follow-ups until a project asks for them.
- Making the kit's internal code a library: the public parts are commands, files and layouts.

## Depends on
- `general-hand-over`: the hand-over is the first public part, and its form settles how the others are stated.

## Capability: distribution

### Added requirements

#### Requirement: A project can rely on the kit's public parts across releases
The kit names the parts a project's own code may use, ships their documentation and a test for them in every release, and changes a stable part only with a notice in the release.

##### Scenario: The public parts are named
- WHEN a project's agent looks in an installed release for what it may build on
- THEN it finds the list of public parts, each marked stable or trial, with its documentation

##### Scenario: A stable part is kept
- WHEN a project is updated to a later release and its code uses a stable part as documented
- THEN the code still works, or the release notes name the change and what the project must do

##### Scenario: A change without a notice
- WHEN a release is cut whose stable parts fail the previous release's test for them, and its notes do not name the change
- THEN the release is refused, and the command says which part changed

##### Scenario: A program reads the answer
- WHEN a project's code runs a public command and asks for the answer a program reads
- THEN the command prints it in that form, with the same content as its plain answer

##### Scenario: The shipped test
- WHEN the test for the public parts is run in a project with the kit installed
- THEN it checks each stable part and says which, if any, no longer holds

## Follow-ups taken up
- an-sdk-projects-use-to-build-their-own-a-20261209

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-09
- session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
- authority: Yes [to: approve and stop; and record the settings-typo follow-up]
- base: aab88376a9737be3841d973c5a82c35a0f8d859f
- summary: A project's code can rely on the kit's public parts from one release to the next: they are listed, documented in the release, checked by a shipped test, and every change to them is announced
- status: wanted
- note:
