# Verify a source-ready setup checkpoint

This is not an installation guide. It is release-maintainer verification after
Change Execute has qualified the source change and evidence scope.

Run these checks from a normal clean full clone with exact OpenSpec 1.8.0.
They prepare evidence only within an already qualified Change Execute run and
do not tag, push, publish, deploy, build a package, or create a second package
checkpoint.

## Verify OpenSpec, source behavior, and documentation

```sh
openspec --version
openspec validate --specs --strict --json
openspec validate --changes --strict --json
node --test tests/osgk-bootstrap.test.mjs tests/toolkit-sync.test.mjs
node --test tests/openspec-documentation.test.mjs tests/toolkit-documentation.test.mjs tests/distribution-boundary.test.mjs tests/first-usable-release.test.mjs
node --test tests/*.test.mjs
git diff --check
```

These checks cover links, the distribution boundary, direct-source
qualification, the retained target engine, and the root command. A known
unexplained failure blocks the checkpoint.

## Verify the immutable source checkpoint

After the checks are green, create one clean `execute:` source-ready commit.
Record its exact commit and tree, confirm the canonical remote and full
non-promisor history, then invoke the real root command against authorized
disposable projects:

```sh
git status --short
git rev-parse HEAD HEAD^{tree}
git rev-parse --is-shallow-repository
./osgk '/absolute/path/to/authorized-disposable-project'
```

Record create/install/upgrade or `already-current`, approvals, changed paths,
checkpoint parents and trees, installed-state blob, final clean statuses, and
cleanup ownership. Human usability and representative cancellation/failure
observation remain separate Human Acceptance after Change Review.
