## ADDED Requirements

### Requirement: Roadmap entry inventories cleanup candidates as a numbered step
Roadmap Develop Authoring SHALL begin with a numbered step that runs `./osgk branch-cleanup --sweep --dry-run --json` from the checkout where the session started. The initial approval request SHALL list each merged `roadmap/*`, `improvement/*` and `change/*` candidate with its tip, worktree and retention reason, and ask for exact release, including the current roadmap branch after publication.

#### Scenario: Merged roadmap worktrees remain from earlier work
- **WHEN** a roadmap revision starts and two merged `roadmap/*` branches with worktrees remain
- **THEN** the initial approval request lists both with tip, worktree and reason, and asks the owner to release them by exact branch

#### Scenario: Owner does not release a candidate
- **WHEN** the owner's approval omits a listed candidate
- **THEN** that candidate stays in place and the return reports it as kept

#### Scenario: Entry has no approval to attach the release to
- **WHEN** entry is review-only and no Authoring approval will be requested
- **THEN** the workflow asks for exact release separately and keeps every candidate the owner does not release

### Requirement: Roadmap publication runs a numbered publish and clean up procedure
After stable Review, and only when publication was authorized, Roadmap Develop SHALL run `./osgk integrate-paths`, write the release file, run `./osgk integrate` with `--release-file` and `--operation-id` from the checkout where the session started and never from the roadmap worktree, then delete the release file. A manual `git merge` or `git push` SHALL NOT substitute.

#### Scenario: Authorized stable roadmap is published
- **WHEN** Review returns stable and the initial approval covers publication and cleanup
- **THEN** the agent calls `./osgk integrate` with a release file from the session-start checkout and performs no manual merge or push

#### Scenario: Integrate stops
- **WHEN** `./osgk integrate` returns `stopped` or `partial`
- **THEN** R stays pending, the agent reports the command's reason, and no manual merge or push is attempted

### Requirement: Roadmap return reports every cleanup candidate
Roadmap Develop's return SHALL report every cleanup candidate as removed, or as kept with the command's own reason. Without publication authority it SHALL report the roadmap branch as kept and unpublished.

#### Scenario: Cleanup keeps a held candidate
- **WHEN** the embedded cleanup keeps a candidate because it is Paseo-held
- **THEN** the return names that candidate as kept with the command's reason

#### Scenario: Publication was not authorized
- **WHEN** Review is stable but the owner did not authorize publication
- **THEN** the return reports the roadmap branch as kept and unpublished
