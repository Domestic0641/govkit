# Host-wide model-role defaults with project and change overlays

## Why

`loadProfiles` reads only two files: the kit's shipped defaults
(`.openspec-kit/config/model-roles.yaml`) and one optional project overlay
(`.osgk/model-roles.yaml`). Someone who wants the same models in every
project must copy the overlay into each project and each worktree, and the
copies drift apart. On 2026-10-30 the owner found this in dagster-etl: four
checkouts of one project held three different executor settings, and the
other kit projects fell back to the shipped default. There was also no way
to tell which file had supplied a pair.

## What Changes

Model selection resolves in this order, highest priority first:

1. **A model the owner names in chat** ("execute with X"). It applies to that
   launch only and beats every file. `selectPair` already accepts an
   owner-named pair; this change makes it the stated top layer in the
   standard. The live model-inventory check still applies.
2. **A change overlay**, `openspec/changes/<name>/model-roles.yaml`. It applies
   only to launches for that change and is archived with the change.
3. **A project overlay**, `.osgk/model-roles.yaml`. Optional, unchanged.
4. **A host file**, `$XDG_CONFIG_HOME/osgk/model-roles.yaml`, or
   `~/.config/osgk/model-roles.yaml` when `XDG_CONFIG_HOME` is unset. It
   applies to every project on the host. The kit updater creates it from
   the shipped defaults after a completed install or upgrade (published or
   local-only) if it doesn't exist, and never overwrites it.
5. **The kit's shipped defaults**, unchanged.

Layers 2–4 use today's overlay rule: each named tier, `workflows` list and
`launch-approval` value is replaced whole, with no field-level merge. A
malformed file at any layer still gives `profile-invalid:<reason>`. The
`profile` preview reports which layer supplied each tier.

The seeded host file holds each role's tiers and `launch-approval`, but no
`workflows` lists, so a later kit release that adds a workflow mapping isn't
hidden by a stale copy. The owner can still add `workflows` there.

## Origin

- **Owner direction (2026-10-30, Pi session
  `01a18abf-5d37-728b-abb6-b86b87af11b7`):** "osgk ships with defaults that
  get installed as global host setting on first osgk install. this can then
  be edited by the user to impact all hosted projects. then there should be
  a project specific overlay that any given project can adopt if it chooses.
  also the user should be able to say 'execute with x model' in chat and
  that should override any of the default settings. ideally would also have
  a change specific overlay."
- **Confirmation:** the owner confirmed the protected meaning above (the
  five layers, the seeding rule, the boundaries and the evidence approach),
  the standalone roadmap route, and separate stopgap commits in
  dagster-etl, with "decisions: yes / yes / yes". The stopgap commits are
  outside this change and are not part of its scope.
- **Roadmap relationship: standalone.** Item 1 of the Owner-configured
  models roadmap (Done) built the shipped-defaults-plus-project-overlay
  design that this change extends. No roadmap item covers a host layer.
  The owner was told, and accepted, that the change records its own origin,
  the roadmap gets no edits or status changes, and the roadmap's wording
  ("configures models once per project") stays out of date until someone
  updates it through Roadmap Develop.
- **Improvement packet scan:** the active packets
  (`add-bounded-cheap-classifier`, `cross-platform-line-endings`,
  `domain-packs`, `optimize-harness-context-compaction`) are unrelated. None
  is used or dispositioned.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: the layered role-profile requirement, the
  `launch-approval` requirement, and the owner-named-model requirement change.
  New requirements cover host-file seeding and layer reporting in the
  preview.

## Boundaries and non-goals

- Linux and macOS paths only. On Windows the host layer is neither read nor
  seeded, as the roadmap defers Windows. Launches and the `profile` preview
  already run only on Linux, so on macOS the seeded file waits for future
  launch support.
- Once seeded, the host file stops later kit model updates from reaching
  that host's projects until the owner edits it or deletes it and reruns
  the updater. The documentation explains this.
- No field-level merge, no settings command, no host-wide registry or UI,
  and no per-role host permissions.
- Existing project overlays aren't migrated. They stay valid, and a project
  can delete its overlay to use the host file.
- The owner-named pair keeps its current form, a model and a reasoning
  level. See design D5.
- Planning and tests write nothing in the real home directory. Tests use a
  temporary home. Creating this host's real host file is one planned,
  owner-approved step during execution (task 5.3).

## Impact

- **Code:** `.openspec-kit/lib/session-handoff/profiles.mjs`,
  `.openspec-kit/lib/session-handoff/paseo.mjs` and `review.mjs` (pass the
  change name), and `.openspec-kit/bin/osgk-updater.mjs` (seed after
  a completed run, and report the host path in the preview and result).
- **Docs and standards:** the Model roles section of
  `.openspec-kit/standards/harness-workspaces.md`,
  `.openspec-kit/docs/install-or-upgrade.md`, and the header comment of
  `.openspec-kit/config/model-roles.yaml`.
- **Tests:** `tests/session-handoff.test.mjs`, `tests/osgk-updater.test.mjs`.
- **Release payload:** files that already ship change. No new file is added
  to `.openspec-kit/distribution.txt`.
- **Host effects:** one run of the `profile` preview on this host and one
  owner-approved creation of `~/.config/osgk/model-roles.yaml` (tasks 5.2,
  5.3). No Windows host actions.
