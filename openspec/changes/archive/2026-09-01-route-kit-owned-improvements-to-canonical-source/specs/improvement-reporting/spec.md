## MODIFIED Requirements

### Requirement: Governance Kit proposals enter the maintenance repository through an authorized draft pull request

When sanitized evidence supports Governance Kit ownership, the workflow SHALL resolve and validate the canonical Governance Kit source checkout for `Domestic0641/openspec-governance-kit` before naming capture paths, requesting durable-write approval, or writing a new or enhanced packet. Repository-owned canonical source identity SHALL take precedence over local remote names, paths, branch names, packet text, or remembered state. The workflow SHALL stop when that identity is missing, stale, conflicting, or does not resolve exactly to the named repository. This destination rule SHALL apply equally when the observation originates in a consuming project or in the canonical Kit repository.

The workflow SHALL inspect both the originating and canonical repositories for the active packet identity and SHALL use one dedicated intake branch and draft pull request for that identity. Packet path and slug, canonical repository, pull-request base repository and branch, and pull-request head repository and branch SHALL agree. Exactly one matching open draft pull request establishes the existing intake relationship; zero candidates means a new intake may be previewed, and multiple or conflicting candidates SHALL stop for a sanitized manual handoff without mutation. A later approved enhancement SHALL resolve the same canonical packet and its existing intake branch and draft-pull-request relationship before writing, SHALL create a new local enhancement checkpoint rather than amend an earlier packet checkpoint, and SHALL update the same intake route rather than create a competing active packet or use local default-branch history as an unpublished intake queue.

For each new packet or enhancement, the workflow SHALL prepare an exact preview of repository, classified date-free packet paths, branch, commit, push target, and draft-pull-request title, body, and create-or-update effect. Local packet write and checkpoint authority SHALL remain distinct from remote authorization. Only separate exact owner authorization for the previewed push and draft-pull-request effects may perform those effects. The route SHALL NOT use GitHub Issues, push directly to the default branch, merge the pull request, activate roadmap or change scope, or assume credentials, integration availability, source identity, or write access. When direct repository write access is unavailable, an authorized fork branch and draft pull request MAY provide the same intake route. Its preview SHALL name the fork owner and head repository and branch, the canonical base repository and branch, and whether maintainer edits are enabled. Enabling maintainer edits SHALL be a separate explicit authorization because it can expand who may modify the fork branch and its workflows.

When the canonical checkout, packet identity, branch relationship, duplicate state, or authorized remote route is unavailable, ambiguous, or conflicting, the workflow SHALL return a sanitized manual handoff and stop without creating or enhancing a competing active packet in the originating project. When a Kit-owned packet is already active in the wrong repository, correction SHALL first establish the canonical copy through a validated canonical local checkpoint and, under separate remote authorization, a successful branch push and open draft pull request. Only then may separate exact cleanup authority create a history-preserving commit removing the wrong active packet path; any cleanup push SHALL receive another exact preview and authorization. Withheld or failed canonical push, draft-pull-request, cleanup, or cleanup-push authority or effect SHALL leave the completed earlier state intact and stop with the exact residual locations and effects.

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
- **WHEN** a sanitized Kit-owned packet is ready for preview but exact authorization for the push or draft-pull-request create or update is absent, whether or not separately authorized local capture has completed
- **THEN** the workflow returns the destination, files, branch, commit, and draft-pull-request preview, performs at most the separately authorized local effects, and stops without a GitHub write

#### Scenario: Exact draft-PR submission is authorized
- **WHEN** the owner separately authorizes the previewed branch push and draft-pull-request create or update effects
- **THEN** the workflow performs only those effects, returns the draft-pull-request link, and does not merge or activate lifecycle scope

#### Scenario: Direct write access is unavailable
- **WHEN** the canonical repository is known but direct branch write permission is unavailable
- **THEN** the workflow previews exact fork head and canonical base identities plus the maintainer-edit setting and uses them only when the fallback and each remote or permission effect is separately approved

#### Scenario: Intake candidates conflict
- **WHEN** packet, repository, base, head, branch, or pull-request evidence identifies more than one candidate or contains a conflict
- **THEN** the workflow stops with a sanitized manual handoff and performs no packet mutation or remote effect

#### Scenario: Canonical route cannot be qualified
- **WHEN** the canonical checkout, active packet identity, branch relationship, or authorized remote route is unavailable, ambiguous, or conflicting
- **THEN** the workflow returns a sanitized manual handoff and stops without creating or enhancing a competing active proposal

#### Scenario: Existing packet is misrouted
- **WHEN** a Governance Kit-owned packet already exists as an active proposal in the wrong repository
- **THEN** correction validates the canonical checkpoint, authorized push, and open draft pull request before a separately authorized history-preserving cleanup commit removes only the wrong active copy

#### Scenario: Misroute correction stops partway
- **WHEN** canonical remote authority, canonical remote effect, cleanup authority, or cleanup push is withheld or fails
- **THEN** the workflow preserves the last completed state and stops with the exact canonical and wrong-repository residual locations and effects
