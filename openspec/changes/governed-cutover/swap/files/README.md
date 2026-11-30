# OpenSpec Governance Kit

The OpenSpec Governance Kit governs AI-assisted software changes. It takes an
objective from an idea through a planned change, its review, its execution,
the review of the delivery and its completion. Along the way it keeps the
scope, the owner's authority, the evidence and any open decisions visible.

The kit is built as an action framework. [`framework.md`](.openspec-kit/framework.md)
is the normative text: it defines the actions, rules, records and commands.
The cards an agent works from and the rule block in `AGENTS.md` are rendered
from it. The kit's commands run through one entry point, `./osgk`.

This repository is the kit's source, and the kit governs its own development
here.

## The earlier kit (v1)

Change `governed-cutover` replaced the earlier kit (v1) with this one. v1
was made of the `osgk-*` agent skills and the standards and tools under the
old `.openspec-kit/`. Read it at the tag `v1-final`. Archived changes,
roadmaps and improvement packets were not rewritten, so their links to v1
files resolve only at that tag.

## Use the kit in a project

- [Kit overview](.openspec-kit/README.md): what the kit holds, its commands,
  its records and its checks.
- To install, run `node <kit>/bin/install.mjs --project <folder>`, where
  `<kit>` is a copy of the kit folder. It:
  - copies the paths that
    [`install-manifest.txt`](.openspec-kit/install-manifest.txt) lists into
    the project's `.openspec-kit/`;
  - writes the root `osgk` wrapper, the Pi extension file
    `.pi/extensions/osgk-session.js` and the rule block of `AGENTS.md`;
  - adds `/ideas/` and `/follow-ups/` to `.gitignore`;
  - prints every path it wrote, and commits nothing.

  It refuses a folder that is not the root of a Git checkout, a project that
  still holds v1, and a project whose `.openspec-kit/` is the kit being
  copied. It replaces an earlier v2 installation without asking.
- The kit needs the OpenSpec CLI at exactly version 1.14.1, found as
  `OSGK_OPENSPEC_CLI` or as `openspec` on the path. The kit does not install
  or prepare it.
- Sessions run in Pi. The owner's installation uses the Paseo adapter; see
  [harness adapters](.openspec-kit/docs/harness-adapters.md).
- Windows is not supported. The `.cmd` launchers were removed with v1.
- No release of this kit has been published since the cutover. The first is
  the release step of the action-framework idea.

## Maintain the kit

- [Maintainer documentation index](docs/README.md): where to find the
  maintenance guides and records of this repository.
- [`AGENTS.md`](AGENTS.md): how an agent finds its way around this
  repository, followed by the kit's rule block.
- [Changing the kit](.openspec-kit/docs/changing-the-kit.md): which copy of
  the kit governs, how to test an edited copy, what to do about a defect in
  the governing kit found during a change, how to revert a merged kit change,
  and how to undo the cutover.
- [Test rules and test groups](docs/testing.md).

The payload is exactly what `install-manifest.txt` lists. It leaves out this
repository's own maintenance content: `openspec/`, `roadmaps/`,
`improvements/`, `docs/`, `tests/`, `scripts/`, this `README.md` and
`AGENTS.md`. It also leaves out parts of the kit folder itself, among them its
`README.md`, design documents, checkers and trace.

### Which copy of the kit governs

When the primary checkout holds this kit, as it always does in this
repository, the kit there, on the default branch, governs every change,
including a change to the kit itself. The `osgk` wrapper and
`.pi/extensions/osgk-session.js` run that copy even when a session works in a
linked change worktree. An edited kit in a worktree is only tested: run by
path in no-model checks, or in a throwaway project built by the test
environment builder (see [test environment](.openspec-kit/docs/test-environment.md)).
`./osgk` prints a warning when the primary checkout is not on the default
branch or has uncommitted changes under `.openspec-kit/`.

On a change branch, the rule block in `AGENTS.md`, the `osgk` wrapper and
`.pi/extensions/osgk-session.js` must equal the default branch's.
`osgk agents-block check --entry-files` fails when they differ. The one
exception is the change's completion, which regenerates them from the branch's
kit right after archiving, before its pre-integration check. Do not edit these three by hand.

### Generated OpenSpec integration

`.agents/skills/openspec-*/` holds the workflows that OpenSpec generates, at
exactly `@fission-ai/openspec@1.14.1`. They belong to this project and are not
part of the kit's payload.

### Repository line endings

Text files use LF. `.cmd` and `.bat` files, if any are added, use CR LF.
`.gitattributes` sets these endings on checkout even with
`core.autocrlf=true`. Files that Git detects as binary, and the kit's
`vendor/` files, are left unconverted. `.editorconfig` asks editors for the
same endings. No machine-wide Git setting is needed.

These settings do not rewrite files already in a working tree. Do not
renormalize a working tree with uncommitted changes; scope any conversion as
its own work. A test fixture that depends on exact bytes needs its own
exception in `.gitattributes`.

These are settings for this repository, not for projects that install the
kit. Other projects may use other checkout settings, so the kit's text readers
give the same result for LF and CR LF input.
