# Prevent unapproved worker upgrades and verify cancellation

## Why
Seven of eight tasks were assigned Astra without disclosure, and stopping the loop left a worker running. A ten-step task passed an advisory check, then compacted 20 times across two failed attempts.

## Contributes to
- planning: reject oversized work before launch and keep each task independently verifiable.
- model-selection: keeps worker choices independent of the planner and enforces the cheapest capable assignment.
- owner-approvals: shows the worker mix and exceptions before approval.
- sessions: confirms whether cancellation actually stopped the workers.
- Objective: Cost falls without relying on the owner to watch launches or check for lingering workers.

## What changes
- Give each task one independently provable outcome. Split oversized jobs, but keep related changes together when splitting would duplicate setup without a cheaper proof.
- Use the cheap executor for small mechanical work with command proof. The planner must explain internally why further splitting cannot make regular executor work cheaper. No extra owner approval for either.
- Estimate reading before dispatch. Do not monitor compaction or change retry rules based on it.
- The approval request shows the worker mix. A stronger worker needs a specific decision the cheaper worker cannot make and your approval for that work alone.
- The kit blocks unauthorized launches, including overrides, retries and fallbacks. Agents must not bypass it by starting workers directly.
- Cancel prevents new starts and checks that active workers stopped. If it cannot confirm that, it tells you what may still be running.

## Why this is the least
A cheaper default alone would still let a plan override it, and blocking upgrades alone would not stop spending after cancellation.

## You will see
- The ten-step task is rejected before dispatch; splitting it preserves completed work.
- Replaying the seven Astra assignments blocks the blanket exceptions before any worker starts.
- An Astra planner gets ordinary research on an executor. Approving one stronger worker does not upgrade the next.
- A worker still running after cancellation is reported as unresolved, not stopped.

## Not included
- Changing planner or reviewer ratings, switching providers, adding spending caps or resuming the suspended change.
- Changing host software or claiming control over sessions started outside the kit or hidden provider substitutions.

## Depends on
none

## Capability: model-selection
### Changed requirements
#### Requirement: The owner chooses which model each role uses (R1)
Each role's provider, model and effort are the owner's choice, made for the host, a project, one change or one hand-over, the narrowest choice winning subject to the worker launch safeguards.

##### Scenario: Nothing chosen
- WHEN no host, project or change choice names a role
- THEN its work runs on the profile the ratings pick for that role, and on the kit's default profile for that role when the work has no ratings

##### Scenario: Provider chosen or defaulted
- WHEN a role or profile choice at any level names a provider
- THEN that provider is used for the role, the narrowest level winning independently of model and effort; when no level names a provider, `pi` is used so existing Pi settings keep working unchanged

##### Scenario: Chosen for the host
- WHEN the host's settings name a provider, model or effort for a role
- THEN every project on that host uses it for that role, unless the project or the change names another

##### Scenario: Chosen for a project
- WHEN a project's settings name a provider, model or effort for a role
- THEN that project uses it for that role, unless the change names another
- THEN an update of the kit keeps that choice

##### Scenario: Chosen for one change
- WHEN the owner names a provider, model or effort for a role for one change
- THEN every later hand-over of that role in that change runs on it
- THEN the change's records keep the choice with the owner's words

##### Scenario: Chosen for one hand-over
- WHEN the owner names a provider, model or effort for a single hand-over
- THEN that hand-over runs on it, and no other choice changes

##### Scenario: Which model applies
- WHEN the owner asks which models a project or a change uses
- THEN the kit names each role's provider, model and effort and where each was chosen

##### Scenario: A model the host does not offer
- WHEN the chosen model is not offered by the chosen provider on the host
- THEN the hand-over is refused, naming the provider, the model and where it was chosen, and no other model is used in its place

##### Scenario: A choice that cannot be read
- WHEN a choice at any level is malformed or names a role the kit does not have
- THEN the hand-over is refused, naming the place and what is wrong


#### Requirement: The ratings pick each role's profile (R2)
Each role in a piece of work runs on one of six named profiles, picked by the work's ratings, and the owner sets the provider, model and effort each profile names.

##### Scenario: The profiles
- WHEN the kit is used in a project
- THEN it offers six profiles, from weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect and strong architect, each naming a provider (defaulting to `pi`), a model and an effort that the owner can set for the host or for the project

##### Scenario: Named profile sets
- WHEN the host or project settings define `profile_sets` and name an `active_set`
- THEN the active set's profiles apply at that level (with any top-level `profiles` entries at that level layered on top), `govkit models` names the active set, and an `active_set` that names no defined set is refused

##### Scenario: Switching the active profile set
- WHEN the owner runs `govkit models use <set>` (or `govkit models use default` to clear it)
- THEN the host's `model-roles.yaml` is updated to that `active_set` (or cleared on `default`) and the new active set is reported; an unknown set name is refused and the file is left unchanged

##### Scenario: Intake
- WHEN a session takes in a new request
- THEN the kit tells it which profile the project names for intake, the strong planner unless the project names another, and the session rates what is starting now at the end of Phase 1

##### Scenario: The planner
- WHEN the Phase 1 ratings are given for what is starting now
- THEN the planner is picked from the ratings for openness and reach: the normal planner when both are low or when one is middle and the other low, the strong architect when both are high, and the strong planner otherwise; an executor profile never plans

##### Scenario: One planner
- WHEN a piece of work is planned
- THEN the session that took in the request writes what is wanted, and one planner, started on the profile the ratings call for, writes the plan and owns the change from then on; the session that took in the request is not compared with the planner's profile; simple work small enough to do in place has no planner and is done by the session that took it in

##### Scenario: The planner at the item ask
- WHEN the owner is asked to approve what is wanted for work that will go to a planner, on a host that can start one
- THEN the ask names the profile the planner will be started on, the provider, model and effort it names, and the ratings that picked it, beside the choice whether to begin planning

##### Scenario: A session on a weaker profile
- WHEN the session at work is on a weaker profile than the ratings call for
- THEN the kit says so and the agent stops and asks the owner: change the session's model, hand the work to a new session on the profile called for, or carry on; the owner's choice is recorded
- THEN that choice holds for the profile the ratings called for when it was made; when a rating is raised and a stronger profile is called for, the owner is asked again

##### Scenario: Where a session stands
- WHEN the kit compares the session at work with a profile
- THEN it reads the session's provider, model and effort (from Paseo when running under Paseo, else from Pi's environment with provider `pi`); a session counts as at least a profile only when both its provider and its model match that profile's provider and model at that profile's effort or a higher one; a session whose provider and model no profile names counts as weaker; a session whose model cannot be read is told which profile is called for and is not stopped

##### Scenario: Changing the session's model
- WHEN the owner chooses to change the session's model
- THEN the agent changes it itself where the host lets it, the session carries on with what it has learned, and the kit says which profile the session is on afterwards

##### Scenario: A session on a stronger profile
- WHEN the session at work is on a stronger profile than the ratings call for
- THEN the kit says which profile the work can go to, the work does not stop for it, and the next ask put to the owner also offers to change the session's model or to hand the work to a new session on that profile

##### Scenario: The plan's reviewer
- WHEN a plan is reviewed
- THEN the reviewer is a fresh session on the strong planner for a plan the ratings give to the normal planner, and on the strong architect for every other plan

##### Scenario: The check of the delivery
- WHEN a delivery is checked
- THEN the check runs on the planner's profile, whether in the planner's own context or in a fresh session; a fresh session for it is never on a weaker profile than the strong planner; work done in place is checked by the session that did it, on the profile it is on

##### Scenario: Assign task and research workers separately from the planner
- WHEN a task or research question needs a worker
- THEN the kit assigns the cheap executor to small mechanical work with a command that proves the result, and the executor to remaining work unless an exception is authorized
- THEN before assigning a task to the executor, the planner records why the remaining work cannot be split into cheaper independently verifiable tasks; neither ordinary tier needs a separate owner decision
- THEN separable evidence gathering and settled implementation stay with executors even when planning, judgment, review or final wording needs a stronger model; neither file type nor the planner's model raises the worker tier

##### Scenario: The owner's own choice
- WHEN the owner has named a provider, model or effort for a role, for the change or for one hand-over
- THEN that choice is used subject to the worker launch safeguards, and no pick silently replaces it

##### Scenario: Which profile applies
- WHEN the owner asks which models a change uses
- THEN the kit names each role's profile, the provider, model and effort it names, and the rating or the choice that picked it

### Added requirements
#### Requirement: Worker launches enforce the approved assignment
Every kit route checks the actual requested worker against the permitted assignment before spending any model usage.

##### Scenario: A planner proposes a stronger worker
- WHEN a task or research assignment asks for more than the ordinary worker tier
- THEN the kit requires a named unresolved decision, why the cheaper worker cannot handle it and why the remaining work cannot be separated; a general reason about scope, modules, records or wording is insufficient
- THEN the cheapest capable judgment profile is proposed, never granted by the planner's reason alone

##### Scenario: Check every launch
- WHEN a worker could start through the loop, a separate hand-over, a retry, a fallback or another kit route
- THEN the kit checks the resolved profile, provider, model and effort including overrides against the assignment and existing bounded retry rules; a higher or unclassified choice without scoped owner authorization is refused before launch with the assigned and requested choices shown
- THEN a usage limit, a command option, an earlier plan with a reason or approval for another unit cannot authorize that launch; governed workers must not be started outside the kit

##### Scenario: An authorized exception
- WHEN the owner explicitly allows a different worker for specified work
- THEN the record binds the owner's words to the work, profile, provider, model and effort and the exception cannot cover changed terms or further work

## Capability: owner-approvals
### Added requirements
#### Requirement: Worker choices are visible before approval
The owner sees the planned worker mix and each exception before approving it.

##### Scenario: Asking for approval
- WHEN a plan is put to the owner
- THEN the ask groups worker counts by profile and names the actual models and efforts, identifying each exception, its scope and why a cheaper worker cannot do it
- THEN the ask groups exceptions with the existing decision and says exactly what a yes covers; an undisclosed exception is never approved

##### Scenario: Work without a plan ask
- WHEN research or other work would need an exception before or outside a plan approval
- THEN the ordinary worker remains available without an extra ask and only the owner can authorize the specific exception before launch

## Capability: sessions
### Added requirements
#### Requirement: Cancellation accounts for active workers
Cancellation prevents further starts for the cancelled work and reports success only after confirming that its workers have stopped.

##### Scenario: Cancel during execution
- WHEN a run or a hand-over is cancelled
- THEN the kit blocks new starts and retries for it, interrupts its active workers and verifies their state without disturbing unrelated sessions

##### Scenario: A worker may still be running
- WHEN a launch races cancellation, a worker cannot be identified, interruption is unsupported or the host has not confirmed inactivity
- THEN cancellation remains unresolved, names what may still be running and how to check it, and cannot claim success merely because the loop ended

## Capability: planning
### Changed requirements
#### Requirement: Tasks are sliced as independently verifiable units with clear edit boundaries (R16)
Every worker task is an economical independently verifiable unit whose `Write` list keeps the repository self-consistent and green at its boundary, with explicit profile, scope, and verification mode.

##### Scenario: Self-consistent task boundary
- WHEN a plan slices work into tasks
- THEN each task's `Write` list names every file needed to keep the repository self-consistent and green at that task boundary, including production code, direct tests, affected callers, and ratcheted limit files
- THEN high-fan-out refactors use expand-and-contract slicing rather than broken intermediate states, and red-before-green test verification happens within the same task rather than a separate pre-fix test commit

##### Scenario: Orthogonal task parameters
- WHEN a worker task is written in a plan
- THEN it states its starting `Profile`, exact `Write` and `Read` boundaries, and explicit verification mode (`command`, `structural`, or `observation`), without a binary `Mechanical: eligible | ineligible` gate

##### Scenario: A worker weakens a check
- WHEN a worker returns edits for any dispatched task assignment
- THEN the pinned assignment identity, `Write` boundary, and proof terms are checked against the committed task so a worker cannot silently widen scope or alter its proof

##### Scenario: Check an economical unit before dispatch
- WHEN a worker task is written, corrected or about to start
- THEN the kit checks one outcome and focused proof, step and write counts and estimated reading against the worker budget, and refuses an oversized unit without a concrete reason why separating it would break the result or cost more in repeated reading and verification
- THEN plan review challenges bundled outcomes, unnecessary splits and each exception even below the mechanical thresholds; a changed boundary invalidates the earlier justification

##### Scenario: Split after partial execution
- WHEN an oversized task is split after earlier tasks passed
- THEN the unchanged completed work keeps its proof and only new or changed work is dispatched, with separate checks for each unit

## Follow-ups taken up
- require-owner-approval-before-handing-wo-20261212
- revisit-task-model-assignment-and-use-of-20261214
- revisit-when-task-work-actually-needs-th-20261214

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-16
- session: 01a27ed3-eceb-7098-8dce-3f649111d577
- authority: Yes
- base: 667875bca147a139740995dc13b77d2d3d1a8933
- summary: Prevent unapproved worker upgrades and verify cancellation
- status: wanted
- note:
