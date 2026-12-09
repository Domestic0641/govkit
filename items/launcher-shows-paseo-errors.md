# Workers start on Paseo 0.20, and a failed start says why

## Why
On this host the kit's worker start can fail with only Paseo's deprecation warning as the reason, so the real cause is hidden and workers are started by hand. The kit also still uses the option Paseo has deprecated.

## Contributes to
- sessions: every hand-over reaches Paseo through its current option, and a start Paseo refuses is reported with Paseo's own reason.
- Objective: Owner's time: a failed start says what to fix, instead of the owner or an agent starting the worker by hand.

## What changes
- The kit starts workers through Paseo's current option, so Paseo prints no deprecation warning.
- When Paseo refuses to start a worker, the kit reports Paseo's own reason (such as a model not found), not its warning or workspace note.
- Everything else about starting a worker stays as it is.

## Why this is the least
These are the two faults the moves of adr-delivery and adr-production met; the wider hand-over for projects' own tools is planned separately. Fixing only the option would still hide the reason behind Paseo's workspace note.

## You will see
- A hand-over on this host starts its worker and prints no Paseo warning.
- A hand-over asked to use a model the host does not offer fails with Paseo's own message naming the model.

## Not included
- The general hand-over for a project's own tool (item general-hand-over): it stays wanted, for the planning of the wider toolkit, with etl-change as its first user.
- The background mark of a workspace (open follow-up the-kit-omits-the-background-mark-so-a-w-20261208).

## Depends on
none

## Capability: sessions

### Added requirements

#### Requirement: A start the host refuses is reported with the host's reason
When the host refuses to start a session, the kit reports the host's own reason for it, not a warning or note the host printed first.

##### Scenario: Paseo refuses a start
- WHEN Paseo prints a warning and a workspace note and then refuses to start a worker with an error
- THEN the hand-over fails with Paseo's error message, and the warning and the note are not given as the reason

##### Scenario: A start on Paseo 0.20
- WHEN the kit starts a worker on a host with Paseo 0.20
- THEN it uses Paseo's current option, Paseo prints no deprecation warning, and the worker starts in the folder it was given

## Follow-ups taken up
- worker-launch-fails-with-paseo-0-20-it-p-20261209

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-09
- session: 01a25892-7c2a-769f-982f-7a4750b69cc9
- authority: Yes
- base: 8e9f17b27a24711891346d7a09dd435150a391ee
- summary: Workers start on Paseo 0.20, and a failed start says why
- status: wanted
- note:
