# A project files follow-ups for the kit straight into the kit

## Why
An agent working in a project meets defects and awkward spots in the kit, but its follow-ups go to that project's own records, where nobody working on the kit reads them, so the improvement is lost.

## Contributes to
- planning: every opportunity to improve the kit that is noticed in a project is offered to the owner in the kit's own follow-ups, where planning for the kit reads them.
- Objective: Owner's time: improvements to the kit found in projects reach the kit's list without the owner carrying them across.

## What changes
- An agent in a project can mark a follow-up as being for the kit, and it is written straight into the kit's own follow-ups on this host, offered to the owner like any other.
- Each such follow-up names the project it came from.
- When the kit's checkout cannot be found on this host, the command refuses and says why; nothing is kept in the project instead.

## You will see
- A follow-up filed for the kit in a scratch project appears at once in the kit's follow-up list, as offered, naming that project.
- With the kit's checkout absent, the same command refuses and says where it looked.

## Not included
- Filing from another machine, or as a GitHub issue (a follow-up for later, when a project lives elsewhere).
- Updating projects: that is the item projects-stay-current.

## Depends on
none

## Capability: planning

### Added requirements

#### Requirement: A project files follow-ups for the kit in the kit
A follow-up about the kit, noticed in a project that uses it, is offered in the kit's own follow-ups.

##### Scenario: Filed for the kit
- WHEN an agent in a project files a follow-up for the kit
- THEN it is added to the kit's own follow-ups on this host as offered, naming the project it came from, and nothing is written in the project

##### Scenario: The kit is not here
- WHEN the kit's checkout cannot be found on this host
- THEN the follow-up is refused, the refusal says where it looked, and nothing is written

## Follow-ups taken up
- a-hosted-project-can-file-a-follow-up-fo-20261206

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-06
- session: 01a24b90-4433-75f5-a543-2b5968bbb48c
- authority: Yes
- base: d052768de7b424f787790726e6b1240ea0e23488
- summary: A project files follow-ups for the kit straight into the kit
- status: wanted
- note:
