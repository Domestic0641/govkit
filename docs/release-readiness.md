# Verify the first usable release candidate

Run these checks from a clean source checkout with exact OpenSpec 1.8.0. They
prepare evidence only within an already qualified Change Execute run. This
checklist is not a lifecycle entry point or authority grant, and it does not
tag, push, publish, or deploy.

## Verify OpenSpec and source behavior

```sh
openspec --version
openspec validate --specs --strict --json
openspec validate --changes --strict --json
test ! -e openspec/changes/strengthen-project-exploration
node --test tests/*.test.mjs
git diff --check
```

The accepted specifications and every supported active change must pass. A
known unexplained failure blocks the candidate.

## Verify documentation and distribution

```sh
node --test tests/openspec-documentation.test.mjs tests/toolkit-documentation.test.mjs tests/distribution-boundary.test.mjs tests/first-usable-release.test.mjs
```

These checks cover links, supported guidance, payload inventory, delivered
skills, and the single `@domestic0641/osgk@0.3.0` identity.

## Build the immutable local package

After the source checks are green, create one clean `execute:` source-ready
commit. From that immutable commit run:

```sh
mkdir -p /absolute/path/to/package-output
node .openspec-kit/bin/pack-osgk.mjs . /absolute/path/to/package-output
```

Record the package name and version, source commit and tree, compatibility
revision, inventory, bundle refs, hashes, and modes from the command result.
Use the disposable installation procedure in
[getting started](../.openspec-kit/docs/getting-started.md) against that exact
tarball. The test package is bound to the source-ready commit and is not a
publishable substitute for a package rebuilt and revalidated from the later
final accepted/taggable commit.
