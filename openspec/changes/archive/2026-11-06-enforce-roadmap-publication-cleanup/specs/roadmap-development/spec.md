## ADDED Requirements

### Requirement: Roadmap entry inventory is a numbered step with exact release
Refining "Roadmap entry and integration invoke safe cleanup", Roadmap Develop SHALL run the entry inventory as a numbered step, list each merged `roadmap/*`, `improvement/*` and `change/*` candidate with tip, worktree and retention reason in the initial approval request, and ask for exact release.

#### Scenario: Merged roadmap worktrees remain from earlier work
- **WHEN** a roadmap revision starts and two merged `roadmap/*` branches with worktrees remain
- **THEN** the initial approval request lists both with tip, worktree and reason, and asks the owner to release them by exact branch

#### Scenario: Owner does not release a candidate
- **WHEN** the owner's approval omits a listed candidate
- **THEN** that candidate stays in place and the return reports it as kept

#### Scenario: Entry is review-only
- **WHEN** entry is review-only and no Authoring approval will be requested
- **THEN** the workflow asks a separate exact release approval for the listed candidates and keeps and reports the rest

### Requirement: Released leftovers are cleaned by exact branch
Roadmap Develop SHALL clean each owner-released leftover with `./osgk branch-cleanup --branch` and a release file from a neutral checkout other than the roadmap worktree, independent of whether publication happens, and SHALL never clean the current roadmap branch this way.

#### Scenario: Owner releases a leftover
- **WHEN** the owner's approval releases a listed leftover by exact branch
- **THEN** the agent runs `./osgk branch-cleanup --branch` for it with a release file and reports the command's result, whether or not publication later happens

### Requirement: Roadmap publication follows a numbered procedure
Refining "Roadmap publication composes the shared direct integration command", Roadmap Develop SHALL complete the Operations publication checks, confirm each `./osgk integrate-paths` path is in the approved roadmap scope, and run `./osgk integrate` with `--release-file` and `--operation-id` from a neutral checkout other than the roadmap worktree. Manual `git merge` or `git push` SHALL NOT substitute.

#### Scenario: Authorized stable roadmap is published
- **WHEN** Review is stable and the initial approval covers publication and cleanup
- **THEN** the agent calls `./osgk integrate` with a release file from a neutral checkout other than the roadmap worktree and performs no manual merge or push

#### Scenario: Session started in the roadmap worktree
- **WHEN** the session-start checkout is the roadmap worktree
- **THEN** the agent runs `./osgk integrate` from the repository's primary checkout instead

#### Scenario: A reported path is outside the approved scope
- **WHEN** `./osgk integrate-paths` reports a path outside the approved roadmap scope
- **THEN** publication stops, R stays pending and the agent reports the path

#### Scenario: Integrate stops
- **WHEN** `./osgk integrate` returns `stopped` or `partial`
- **THEN** R stays pending, the agent reports the command's reason, and no manual merge or push is attempted

### Requirement: Roadmap return reports every cleanup candidate
Roadmap Develop's return SHALL report every cleanup candidate and the current roadmap branch as removed, or as kept with the command's own reason, and SHALL report the command's local default outcome. Without publication authority it SHALL report the roadmap branch as kept and unpublished.

#### Scenario: Cleanup keeps a held candidate
- **WHEN** cleanup keeps a candidate because it is Paseo-held
- **THEN** the return names that candidate as kept with the command's reason

#### Scenario: Publication was not authorized
- **WHEN** Review is stable but the owner did not authorize publication
- **THEN** the return reports the roadmap branch as kept and unpublished
