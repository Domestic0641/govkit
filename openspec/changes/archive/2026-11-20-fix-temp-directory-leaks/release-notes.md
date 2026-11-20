# Release notes (draft for the owner)

Draft text for the body of the next Kit release. The owner confirms it, including the list of consumer repositories, before any use. Nothing is published by this change.

## Fixed

- `./osgk integrate` no longer leaves an empty `osgk-integrate-*` folder in the system temporary folder when `git worktree add` fails. The stop is reported as before, with no recovery worktree. A merge that stops still keeps and reports its recovery worktree.

## Changed guidance

- The testing standard (`.openspec-kit/standards/testing-and-evidence.md`, "Fixtures") now says that tests must remove the temporary folders, worktrees and processes they create, and that a project should prove this, for example with a runner that fails on leftover entries.

## Taking the fix

Projects that vendor the Kit (ADR, adr-production, dagster-etl and paseo-remote-exec) take both changes by running their own `./osgk upgrade`.

The Kit's own test fixes and runner guard are not distributed. Consumer test suites are not changed by this release.
