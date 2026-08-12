# Prepare and verify a supported source release

This is the project-owned procedure for a release maintainer or agent. It is
not an installation guide and is not part of the distributed Governance Kit.
The first supported source release is the annotated tag `v0.3.0`; V0.1 is the
product-state label, not another version.

Run these checks from a normal clean full clone with exact OpenSpec 1.8.0.
During Change Execute, these steps may create only the absent unpublished local
candidate tag. If later review invalidates it, delete that local tag before
creating its replacement. They do not push, publish, deploy, build a package,
or create another source identity.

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

## Prepare the local candidate

After the checks are green, create the already-authorized clean local Change
Execute checkpoint, whose commit subject starts with `execute:`.
Record its exact commit and tree and confirm the canonical remote and full
non-promisor history. Verify that `v0.3.0` is absent locally and from the
canonical remote, then create an annotated local candidate at that exact
commit and detach a normal full canonical-shaped clone at the tag:

```sh
if git show-ref --verify --quiet refs/tags/v0.3.0; then echo 'local tag already exists; stop'; exit 1; fi
if git ls-remote --exit-code --tags origin refs/tags/v0.3.0; then echo 'canonical tag already exists; stop'; exit 1; fi
git tag -a v0.3.0 <exact-execute-commit> -m 'OpenSpec Governance Kit v0.3.0'
git clone --no-local . /absolute/path/to/disposable-release-clone
git -C /absolute/path/to/disposable-release-clone remote set-url origin https://github.com/Domestic0641/openspec-governance-kit.git
git -C /absolute/path/to/disposable-release-clone checkout --detach v0.3.0
```

The conditionals treat a found ref as the stop condition and allow an absent
ref to continue safely even in a fail-fast shell. The tag name, annotation, or
signature never replaces exact commit, tree, history, predecessor, or
compatibility qualification. If review later
changes payload, behavior, release documentation, or a proof assumption, delete
only the unpublished local candidate, create it at the replacement source, and
repeat every invalidated check.

From the detached candidate clone, invoke the real command against authorized
disposable projects and record installation, `already-current`, supported
predecessor upgrade, unsupported predecessor refusal, cleanup, and clean state:

```sh
git status --short
git rev-parse HEAD HEAD^{tree}
git rev-parse --is-shallow-repository
./osgk '/absolute/path/to/authorized-disposable-project'
```

## Preview and perform the separately approved release operation

Change Review must first report the exact source stable. With the canonical
tag still absent, present the owner with the tag name, source commit and tree,
canonical remote, this exact command, the local evidence and limitations, and
the permanent never-move/delete consequence:

```sh
git push origin refs/tags/v0.3.0:refs/tags/v0.3.0
```

Do not run it unless the owner separately approves those exact facts. Never
force, push a branch, create a GitHub Release, publish a package, or deploy.
After an approved push, make a fresh normal full clone from the canonical URL,
resolve `v0.3.0` to the recorded commit and tree, repeat the required release
journey, and preserve the result for final Human Acceptance.

If the push fails or the remote tag conflicts, stop without moving or deleting
the remote ref. A published supported tag is immutable by policy. A defect
requires a later superseding release tag; it is never repaired by rewriting or
deleting `v0.3.0`.
