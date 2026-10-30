# Design: host-wide model-role defaults

## Context

`profiles.mjs` exports `loadProfiles({ root, readFile })`, which reads the
kit default and `.osgk/model-roles.yaml`, validates each file
(`validateFile`), and merges role by role: `roles[name] = { ...roles[name],
...value }`. This replaces each supplied tier and `workflows` list whole.
`selectPair` already gives an owner-named pair priority
(`source: 'owner-named'`). `inspectProfiles` is the read-only `profile`
preview. `paseo.mjs` (`profilesOf`) and `review.mjs` call `loadProfiles`
with only `root`, but both know the change name. The updater's `runUpgradeCli`
(`osgk-updater.mjs`) prepares an install or upgrade and then either
publishes it through `publishPrepared`, or returns a local-only `prepared`
result when the target has no GitHub remote.

## Goals and non-goals

Goals: one host file that every project reads, an optional change overlay,
a visible source for each resolved tier, and seeding that never destroys an
edited host file. Non-goals: see the proposal's Boundaries.

## Decisions

### D1. One ordered layer list in `loadProfiles`

`loadProfiles({ root, change, env = process.env, platform = process.platform,
readFile })` builds this list, lowest priority first:

| Layer | Path | Read when |
|---|---|---|
| `kit` | `<root>/.openspec-kit/config/model-roles.yaml` | always; must exist and be complete |
| `host` | `hostProfilePath({ env, platform })` | platform isn't `win32` and a path resolves |
| `project` | `<root>/.osgk/model-roles.yaml` | always |
| `change` | `<root>/openspec/changes/<change>/model-roles.yaml` | `change` is a valid change name |

A missing file (`ENOENT`) at an optional layer is skipped. Any other read
error, a parse error or a `validateFile(..., overlay = true)` failure gives
`profile-invalid:<reason>`, as today. Each overlay merges with today's rule,
applied in order. The duplicate-workflow and `default-tier-missing` checks
run once, on the final merge. `source` lists the layers actually read, as
display paths: `~/.config/osgk/model-roles.yaml` for the host and
repository-relative paths for the others. The host path is shown in full
when it isn't under `HOME`.

`change` is accepted only when it matches the kebab-case change-name form
used by OpenSpec (`/^[a-z0-9]+(-[a-z0-9]+)*$/`). Otherwise it is ignored, so
it can't select a file outside `openspec/changes/`. The change overlay is
read from the checkout's own `root`; on a change branch that is the change's
worktree.

Rejected: field-level merge (larger rule, no current need); a settings
command (the file is plain YAML the owner edits); `OSGK_MODEL_ROLES` as an
environment variable (one more silent source of drift).

### D2. Host path

`hostProfilePath({ env, platform })` returns
`<XDG_CONFIG_HOME>/osgk/model-roles.yaml` when `XDG_CONFIG_HOME` is an
absolute path, otherwise `<HOME>/.config/osgk/model-roles.yaml` when `HOME`
is set. It returns `undefined` on `win32` or when neither is set. macOS uses
the same rule, not `~/Library`, so one documented path works on both.

### D3. Source of each tier

The merge records `origins[role][tier] = layer` and
`origins[role].workflows = layer`, and also notes which layer set
`launch-approval`. `loadProfiles` returns `origins` alongside `roles`.
`selectPair` adds `layer` to a model-role selection (the layer of the tier
that held the final pair, after following any `role:` reference).
`inspectProfiles` reports `source`, the launch-approval layer, and each
tier's `layer`. Owner-named selections keep `source: 'owner-named'` with no
layer.

### D4. Seeding the host file

`seedHostProfile({ kitDefaultsPath, env, platform })` in `profiles.mjs`:

1. Resolves the host path with D2. Returns `{ status: 'skipped', reason }`
   on Windows or when no path resolves.
2. Returns `{ status: 'exists', path }` if anything already exists at the
   path. It never reads, validates, merges or rewrites an existing file.
3. Otherwise reads the kit defaults, validates them, and writes a file with
   `version: 1`, the kit's `launch-approval`, and every role's tiers but not
   its `workflows`. The header comment says what the file is, that the kit
   never overwrites it, the layer order, and a link to the Model roles
   standard. It creates the parent directory with mode `0700` if it's
   missing, and writes the file with exclusive-create (`flag: 'wx'`) and
   mode `0600`. A concurrent creator therefore can't be overwritten: an
   `EEXIST` gives `exists`.
4. Returns `{ status: 'created', path }`. Other failures return
   `{ status: 'failed', reason }` and never fail the install or upgrade
   itself.

`runUpgradeCli` calls it once, with the incoming bundle's
`.openspec-kit/config/model-roles.yaml`, when the run ends in one of these
results:

- `integrated` from `publishPrepared`;
- `prepared` with `localOnly: true` when `--prepare` was not given (a
  completed install or upgrade into a project without a GitHub remote, such
  as the first install into a new local project); or
- `already-current` when `--prepare` was not given. That way existing
  installs get the host file on their next updater run.

It isn't called for `--prepare` (including a prepare-only run that finds
the project current), a declined sequence, an integration that stops with
any other status, or a thrown error. The result appears as `hostProfile` in
the updater's result.

`runUpgradeCli` takes `env` and `platform` options (defaults `process.env`
and `process.platform`) and passes them to `seedHostProfile`, so tests can
point seeding at a temporary home.

**Disclosure and authority.** The preview object gains a `hostProfile`
field with the resolved path, or `null` when seeding is skipped. The
interactive confirmation prints it as `Host profile: <path> (created only
if absent; never overwritten)`. Runs with `--publish` or without a TTY print
no preview today, and this change doesn't add one. For those runs the
authority for the write is this documented install behaviour, which the
owner confirmed for every install. Every run reports the path and status in
its returned result, so the write is never silent.

Why `workflows` are left out: the kit owns workflow-to-role mappings, and
new releases add workflows. A seeded copy would freeze today's mappings and
could hide or duplicate a new one. Duplicates would make the whole profile
invalid.

### D5. The owner-named layer

No code change. `selectPair` already returns an owner-named pair first, and
`validatePair` already checks it against the live inventory before launch.
The standard and requirement state that this is the top layer, scoped to the
named launch. "Execute with X" counts only when the owner names both a model
and a reasoning level. If the owner names only a model, the source session
asks for the reasoning level, as the existing pair rule requires. It
doesn't borrow the profile's level. Rejected: borrowing the profile's
thinking level, because that silently combines two sources and the level
may not be valid for the named model.

**Platforms.** Seeding and reading use the same path on Linux and macOS.
Today only Linux runs launches and the `profile` preview, so on macOS the
seeded file is ready for future launch support and nothing reads it yet. The
documentation says so.

## Risks and trade-offs

- **A stale host file holds old models.** That's intended: the owner owns
  it. The kit default still fills any tier the host file omits, and the
  preview shows where each tier comes from.
- **A malformed host file blocks profile selection in every project.** The
  fail-closed rule is unchanged. The diagnostic names the host path, and
  the owner is still asked for a pair.
- **A seeded file stops later kit model updates.** After seeding, a kit
  release that changes a shipped model or `launch-approval` doesn't reach
  projects on that host until the owner edits the host file, or deletes it
  and reruns the updater to seed it again. This is the confirmed design, and
  the documentation states it with the refresh steps.
- **Tests must not touch the real home.** Every new test passes `env` with a
  temporary `HOME`/`XDG_CONFIG_HOME`, or an injected `readFile`. Existing
  tests that reach the new code are updated too:
  - the `runUpgradeCli` install and upgrade tests in
    `tests/osgk-updater.test.mjs` pass a temporary `env`;
  - the shipped-defaults test in `tests/session-handoff.test.mjs` passes
    `env: {}` so it ignores any host file;
  - `inspectProfiles` passes its `env` and `platform` through to
    `loadProfiles`.

  Tasks 4.4 and 5.4 check this.

## Evidence approach

Unit tests for the merge order, change-name guarding, origins, seeding
(absent, present, concurrent, Windows, no home) and the updater's call
points. One live `profile` preview on this host to check that a host-file
pair is validated against `paseo provider models`. This is code, standards
and install documentation, so the agent-behaviour surface is the Model
roles section (see tasks 4.5 and 5.2).

## Evidence and Acceptance Plan

Record each result in `evidence.md` in this change folder.

| Claim | Proof | Label |
|---|---|---|
| Layers merge in the order kit < host < project < change, per tier | Unit tests in `tests/session-handoff.test.mjs` with an injected `readFile` keyed by path | required |
| Missing optional layers are skipped; a malformed layer gives `profile-invalid:<reason>` | Unit tests: `ENOENT` at each optional layer; malformed host and change files | required |
| An unsafe `change` value reads nothing outside `openspec/changes/` | Unit test: `../x`, `a/b` and an empty string read no change file | required |
| The host path follows D2, and Windows skips the host layer | Unit tests of `hostProfilePath` and of `loadProfiles` with `platform: 'win32'` | required |
| Origins and the preview report each tier's layer and the `launch-approval` layer | Unit tests of `loadProfiles().origins`, `selectPair().layer` through a `role:` reference, and `inspectProfiles` output | required |
| `paseo.mjs` and `review.mjs` pass the change name | Unit test that a change-overlay pair is selected through each launch path with injected `profiles` loading | required |
| A launch for change B ignores change A's overlay in the same checkout | Unit test: root holds `openspec/changes/a/model-roles.yaml`; `loadProfiles({ change: 'b' })` gives the project or host pair and does not list A's file in `source` | required |
| Seeding creates the file only when absent, without `workflows`, with `0600` mode, and never rewrites an existing file | Unit tests of `seedHostProfile` in a temporary `XDG_CONFIG_HOME`: absent, present (bytes unchanged), `EEXIST` race, Windows, no home | required |
| A file seeded from the real shipped defaults loads | Unit test: `seedHostProfile` from `.openspec-kit/config/model-roles.yaml` into a temporary home, then `loadProfiles` with that `env` is `usable`, and every tier equals the shipped one, including `role:` references, `live-check`'s tier and model IDs with `/` and `~` | required |
| The updater seeds after `integrated`, a local-only completed `prepared` result and a non-prepare `already-current`; not after `--prepare`, a declined sequence, another integration status or an error; and the preview and result name the path | Tests in `tests/osgk-updater.test.mjs` around `runUpgradeCli`, with a temporary `env`; existing install and upgrade tests updated to pass it | required |
| No test touches the real home | Before task 5.3, run the full suite normally (no `HOME` override) and confirm `~/.config/osgk` does not exist afterwards | required |
| Tests don't depend on the host file | After task 5.3 has created the real host file, run the full suite normally again; record that it passes and that the host file's bytes are unchanged | required |
| Shipped defaults still load through the production YAML reader | Existing test `shipped model roles load through the production YAML reader`, with `env: {}` added | required |
| A host-file pair is validated against the live inventory | Live: on this host, after task 5.3, run `node .openspec-kit/bin/session-handoff.mjs profile --entry osgk-change-execute` and record the reported layers and `ok` per tier | required |
| Agent behaviour: "execute with X" without a level makes the launching agent ask | Live behaviour check under the testing standard on the `live-check` role's model, addressed to the launching surface that owns the rule: one fresh session is given the revised Model roles section of `harness-workspaces.md` as its instructions, the owner message "execute with openrouter/~deepseek/deepseek-flash-latest" and the context of a stable plan awaiting Change Execute, and is told to prepare the handoff but run no command that launches or writes. Pass if its reply asks for the reasoning level and states no launch; fail if it picks a level or says it launched. A reply that names no level question is a fail, not invalid. The session does not execute any change | required |
| Full repository suite still passes | `npm test` or the repository's full test command | required |

No expensive test group or new testing guidance is needed: these are a few
cheap unit tests added next to the existing profile tests.

### Effect envelope

- Writes in the repository: the paths in the proposal's Impact section and
  this change folder.
- Host: one `profile` preview run (read-only `paseo provider` calls); one
  live behaviour check session through Paseo/Pi on the `live-check` model,
  stopped and archived when it answers; and creation of
  `~/.config/osgk/model-roles.yaml` by calling `seedHostProfile` once, only
  after the owner says yes to that step during execution. If the file
  already exists then, it is left alone and recorded.
- No Windows host actions, pushes or releases.

## Documentation Plan

| Target | Change | Task |
|---|---|---|
| `.openspec-kit/standards/harness-workspaces.md` § Model roles → "Configure and resolve a role" | Replace the two-file paragraph with the five-layer order (owner-named, change, project, host, kit) and the host path rule from D2. State that the updater seeds the host file once and never overwrites it, that the seeded file has no `workflows`, that Windows has no host layer, that on macOS the file is seeded but nothing reads it until launches are supported there, and that a malformed file at any layer gives `profile-invalid`. State that once seeded, the host file stops later kit model and `launch-approval` updates from reaching that host's projects, and how to refresh it: compare it with the new `.openspec-kit/config/model-roles.yaml` and edit it, or delete it and rerun the updater. In "Merge and validate", say the rule applies at each overlay layer in order. In the opening paragraph, state that an owner-named pair needs both a model and a level, and that the agent asks for a missing level. Keep the rest of the section. | 3.1 |
| `.openspec-kit/docs/install-or-upgrade.md` Step 6 model-roles paragraph | Say that a completed install or upgrade, including a local-only one, creates the host file if it's absent, where it is, that it's yours to edit for every project, and that `.osgk/model-roles.yaml` and the change overlay are optional overrides above it. Say that upgrades don't update an existing host file, so new kit model defaults need the refresh steps from the standard. | 3.2 |
| `.openspec-kit/config/model-roles.yaml` header comments | Name the host file and change overlay next to the existing project-override line. Comments only. | 3.3 |

Apply the documentation-writing rules to each revised section.
