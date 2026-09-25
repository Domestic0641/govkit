## MODIFIED Requirements

### Requirement: Governance Kit proposals enter the maintenance repository through an authorized draft pull request

When sanitized evidence supports Governance Kit ownership, the workflow SHALL resolve and validate the canonical Governance Kit source checkout for `Domestic0641/openspec-governance-kit` before naming capture paths, requesting durable-write approval, or writing a new or enhanced packet. Repository-owned canonical source identity SHALL take precedence over local remote names, paths, branch names, packet text, or remembered state. The workflow SHALL stop when that identity is missing, stale, conflicting, or does not resolve exactly to the named repository. This destination rule SHALL apply equally when the observation originates in a consuming project or in the canonical Kit repository.

The workflow SHALL inspect both the originating and canonical repositories for the active packet identity and matching open draft pull requests. Packet path and slug, canonical repository, pull-request base repository and branch, and pull-request head repository and branch SHALL agree. A new packet with no packet or pull-request match MAY receive a new intake. A later approved enhancement SHALL require exactly one canonical active packet. When exactly one matching open draft pull request exists, the enhancement SHALL reuse its dedicated intake branch and pull request. When the canonical active packet is present on the default branch and no matching open draft pull request exists, the enhancement SHALL use a new dedicated branch and draft pull request based on the current default branch. Multiple packet identities, multiple matching pull requests, or conflicting packet or pull-request evidence SHALL stop for a sanitized manual handoff without mutation.

Each approved enhancement SHALL create a new local `improvement:` checkpoint rather than amend an earlier packet checkpoint. Neither a new packet nor an enhancement SHALL use local default-branch history as an unpublished intake queue.

For each new packet or enhancement, the workflow SHALL prepare an exact preview of repository, classified date-free packet paths, branch, commit, push target, and draft-pull-request title, body, and create-or-update effect. A successful local packet checkpoint for a Governance Kit packet SHALL be an intermediate capture state: the workflow SHALL proceed directly to the exact remote preview and SHALL NOT report the capture workflow as complete while the publication decision remains unresolved. Local packet write and checkpoint authority SHALL remain distinct from remote authorization. The workflow SHALL treat one separate exact owner authorization as sufficient for the unchanged, already-previewed ordered sequence of branch push followed by draft-pull-request creation or update. If that authorization is absent, the workflow SHALL return `Approval required` with the exact preview. Changed remote details, fork maintainer edits, merge, and lifecycle effects SHALL retain their own applicable qualification and approval. Cleanup SHALL also retain its own applicable qualification and approval except for the narrow standing local terminal-hygiene authority defined by `Improvement intake reconciles terminal local residue conservatively`. That carve-out applies only to exact OSGK-owned intake after current terminal integration evidence and every conservative local predicate pass; it SHALL NOT authorize remote deletion, misroute cleanup, active intake, closed-unmerged unique work, ambiguous, divergent, dependency-bearing or recovery-bearing state, packet-content mutation, or lifecycle mutation. The route SHALL NOT use GitHub Issues, push directly to the default branch, merge the pull request, activate roadmap or change scope, or assume credentials, integration availability, source identity, or write access. When direct repository write access is unavailable, an authorized fork branch and draft pull request MAY provide the same intake route. Its preview SHALL name the fork owner and head repository and branch, the canonical base repository and branch, and whether maintainer edits are enabled. Enabling maintainer edits SHALL be a separate explicit authorization because it can expand who may modify the fork branch and its workflows.

When the canonical checkout, packet identity, branch relationship, duplicate state, or authorized remote route is unavailable, ambiguous, or conflicting, the workflow SHALL return a sanitized manual handoff and stop without creating or enhancing a competing active packet in the originating project. When a Kit-owned packet is already active in the wrong repository, correction SHALL first establish the canonical copy through a validated canonical local checkpoint and, under separate remote authorization, a successful branch push and open draft pull request. Only then may separate exact cleanup authority create a history-preserving commit removing the wrong active packet path; any cleanup push SHALL receive another exact preview and authorization. Withheld or failed canonical push, draft-pull-request, cleanup, or cleanup-push authority or effect SHALL leave the completed earlier state intact and stop with the exact residual locations and effects.

#### Scenario: New Kit-owned proposal is routed before capture
- **WHEN** ownership classification identifies a new sanitized proposal as Governance Kit-owned
- **THEN** the workflow qualifies the canonical Kit checkout and dedicated intake route before naming or writing the active packet and creates no project-local active fallback

#### Scenario: Existing Kit-owned proposal is enhanced through its canonical intake
- **WHEN** an approved observation materially strengthens a canonical Governance Kit-owned proposal with exactly one matching open draft pull request
- **THEN** the workflow uses the existing dedicated branch and draft pull request for the enhancement checkpoint and update preview

#### Scenario: Merged Kit-owned packet receives a later enhancement
- **WHEN** an approved observation materially strengthens exactly one canonical active packet on the default branch and no matching open draft pull request exists
- **THEN** the workflow uses a new dedicated enhancement branch and prepares a new draft-pull-request preview without requiring the earlier intake pull request to remain open

#### Scenario: Kit-local discovery still uses dedicated intake
- **WHEN** a Governance Kit-owned proposal is discovered while working in the canonical Kit repository
- **THEN** the workflow uses a dedicated intake branch and draft pull request rather than committing the active packet to the local default branch

#### Scenario: Local capture continues to publication approval
- **WHEN** a Governance Kit packet has received its approved local checkpoint and its remote publication decision remains unresolved
- **THEN** the workflow immediately presents the exact remote preview and returns `Approval required` rather than `Complete`

#### Scenario: Kit proposal is previewed without submission authority
- **WHEN** a sanitized Kit-owned packet is ready for preview but exact authorization for the push-and-draft-pull-request sequence is absent, whether or not separately authorized local capture has completed
- **THEN** the workflow returns the destination, files, branch, commit, and draft-pull-request preview, performs at most the separately authorized local effects, reports `Approval required`, and stops without a GitHub write

#### Scenario: Exact draft-PR submission is authorized
- **WHEN** the owner authorizes the unchanged previewed ordered branch-push and draft-pull-request create-or-update sequence
- **THEN** the workflow performs only that ordered sequence, returns the draft-pull-request link, and does not merge or activate lifecycle scope

#### Scenario: Publication details change after approval
- **WHEN** the push target, branch, draft-pull-request create-or-update effect, title, body, or another disclosed remote detail changes after authorization
- **THEN** the workflow stops before the changed effect and requests exact authorization for a revised preview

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

## ADDED Requirements

### Requirement: Improvement intake reconciles terminal local residue conservatively
Improvement Capture or one bounded shared maintenance operation SHALL derive current local state on demand and may remove an OSGK-created improvement worktree and local branch only when terminal integration is proved either by containment of the exact intake head in qualified integration or by an exact verified merged-pull-request record whose repository, head ref, recorded head SHA, qualified base, and merged state agree with the expected intake and whose integration result is present in qualified base history. The expected tip SHALL remain unchanged, every destructive predicate SHALL be rechecked, and the worktree and branch SHALL be clean, unoccupied, unambiguous, nondivergent, and carry no unique, dependency, or recovery value. Open draft pull requests, closed-unmerged unique work, and any unsafe or uncertain state SHALL be retained. This standing local-hygiene authority SHALL NOT authorize remote deletion, and reconciliation failure SHALL NOT block unrelated intake or development.

#### Scenario: Exact merged intake converges
- **WHEN** exact commit containment or an exact verified merged-pull-request record proves qualified integration and every local cleanup predicate still holds
- **THEN** its local worktree and branch may be removed safely and rerunning reconciliation reports no further effect

#### Scenario: Closed intake is not treated as merged
- **WHEN** an improvement pull request is closed without an exact verified merged state and qualified integration result
- **THEN** reconciliation retains its local state and does not infer integration from closure

#### Scenario: Active or unique intake is retained
- **WHEN** the draft pull request remains open or the closed-unmerged head contains unique work
- **THEN** reconciliation retains the worktree and branch with the reason

#### Scenario: Cleanup race cancels removal
- **WHEN** the branch tip or another qualifying fact changes after inspection
- **THEN** destructive cleanup is cancelled and the state is retained
