## MODIFIED Requirements

### Requirement: Governance Kit proposals enter the maintenance repository through an authorized draft pull request

When sanitized evidence supports Governance Kit ownership, the workflow SHALL resolve and validate the canonical Governance Kit source checkout before naming capture paths, requesting durable-write approval, or writing a new or enhanced packet. This destination rule SHALL apply equally when the observation originates in a consuming project or in the canonical Kit repository.

The workflow SHALL use one dedicated intake branch and draft pull request for the packet's active identity. A later approved enhancement SHALL resolve the same canonical packet and its existing intake branch and draft-pull-request relationship before writing, SHALL create a new local enhancement checkpoint rather than amend an earlier packet checkpoint, and SHALL update the same intake route rather than create a competing active packet or use local default-branch history as an unpublished intake queue.

For each new packet or enhancement, the workflow SHALL prepare an exact preview of repository, classified date-free packet paths, branch, commit, push target, and draft-pull-request title, body, and create-or-update effect. Local packet write and checkpoint authority SHALL remain distinct from remote authorization. Only separate exact owner authorization for the previewed push and draft-pull-request effects may perform those effects. The route SHALL NOT use GitHub Issues, push directly to the default branch, merge the pull request, activate roadmap or change scope, or assume credentials, integration availability, source identity, or write access. When direct repository write access is unavailable, an authorized fork branch and draft pull request MAY provide the same intake route.

When the canonical checkout, packet identity, branch relationship, or authorized remote route is unavailable, ambiguous, or conflicting, the workflow SHALL return a sanitized manual handoff and stop without creating or enhancing a competing active packet in the originating project. When a Kit-owned packet is already active in the wrong repository, correction SHALL first establish the canonical copy and then, under separate exact non-destructive authority, remove only the wrong active copy while preserving Git history.

#### Scenario: New Kit-owned proposal is routed before capture
- **WHEN** ownership classification identifies a new sanitized proposal as Governance Kit-owned
- **THEN** the workflow qualifies the canonical Kit checkout and dedicated intake route before naming or writing the active packet and creates no project-local active fallback

#### Scenario: Existing Kit-owned proposal is enhanced through its canonical intake
- **WHEN** an approved observation materially strengthens an existing Governance Kit-owned proposal
- **THEN** the workflow resolves the canonical packet, existing branch, and draft pull request before the enhancement write and prepares a new checkpoint and update preview for that same intake route

#### Scenario: Kit-local discovery still uses dedicated intake
- **WHEN** a Governance Kit-owned proposal is discovered while working in the canonical Kit repository
- **THEN** the workflow uses a dedicated intake branch and draft pull request rather than committing the active packet to the local default branch

#### Scenario: Kit proposal is previewed without submission authority
- **WHEN** the owner authorizes the canonical local packet write and checkpoint but does not authorize the previewed push or draft-pull-request create or update
- **THEN** the workflow performs only the local effects, returns the destination, files, branch, commit, and draft-pull-request preview, and stops without a GitHub write

#### Scenario: Exact draft-PR submission is authorized
- **WHEN** the owner separately authorizes the previewed branch push and draft-pull-request create or update effects
- **THEN** the workflow performs only those effects, returns the draft-pull-request link, and does not merge or activate lifecycle scope

#### Scenario: Direct write access is unavailable
- **WHEN** the canonical repository is known but direct branch write permission is unavailable
- **THEN** the workflow uses an authorized fork branch and draft pull request only when that fallback and its exact remote effects are separately approved

#### Scenario: Canonical route cannot be qualified
- **WHEN** the canonical checkout, active packet identity, branch relationship, or authorized remote route is unavailable, ambiguous, or conflicting
- **THEN** the workflow returns a sanitized manual handoff and stops without creating or enhancing a competing active proposal

#### Scenario: Existing packet is misrouted
- **WHEN** a Governance Kit-owned packet already exists as an active proposal in the wrong repository
- **THEN** correction establishes the canonical copy first and removes only the wrong active copy under separate exact authority while preserving Git history
