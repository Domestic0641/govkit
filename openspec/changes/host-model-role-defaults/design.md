# Design: host-wide model-role defaults

## Context

`profiles.mjs` exports `loadProfiles({ root, readFile })`, which reads the
kit default and `.osgk/model-roles.yaml`, validates each file
(`validateFile`), and merges role by role: `roles[name] = { ...roles[name],
...value }`. This replaces each supplied tier and `workflows` list whole.
`selectPair` already gives an owner-named pair priority
(`source: 'owner-named'`). `inspectProfiles` is the read-only `profile`
preview. `paseo.mjs` (`profilesOf`) and `review.mjs` call `loadProfiles`
with only `root`, but both know the change name. The updater's `run`
function (`osgk-updater.mjs`, around line 801) prepares and then publishes
an install or upgrade.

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

The updater calls it once in `run`, with the incoming bundle's
`.openspec-kit/config/model-roles.yaml`: after `publishPrepared` succeeds,
and also when the result is `already-current`. That way existing installs
get the host file on their next updater run. It isn't called for
`--prepare`, a declined sequence, or a failed run. The result appears as
`hostProfile` in the updater's result. The disclosed sequence printed
before approval adds one line: `Host profile: <path> (created only if
absent; never overwritten)`. The owner's approval of the sequence therefore
covers the write.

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

## Risks and trade-offs

- **A stale host file holds old models.** That's intended: the owner owns
  it. The kit default still fills any tier the host file omits, and the
  preview shows where each tier comes from.
- **A malformed host file blocks profile selection in every project.** The
  fail-closed rule is unchanged. The diagnostic names the host path, and
  the owner is still asked for a pair.
- **Tests must not touch the real home.** Every new test passes `env` with a
  temporary `HOME`/`XDG_CONFIG_HOME`, or an injected `readFile`. Task 4.4
  checks this.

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
| Seeding creates the file only when absent, without `workflows`, with `0600` mode, and never rewrites an existing file | Unit tests of `seedHostProfile` in a temporary `XDG_CONFIG_HOME`: absent, present (bytes unchanged), `EEXIST` race, Windows, no home | required |
| The updater seeds after success and already-current, not after prepare-only, declined or failed runs, and discloses the path | Tests in `tests/osgk-updater.test.mjs` around `run`, with a temporary `XDG_CONFIG_HOME` | required |
| No test touches the real home | Run the suites with `HOME` and `XDG_CONFIG_HOME` set to an empty temporary directory, then confirm that directory is still empty apart from paths the tests created inside their own temporary folders, and that `~/.config/osgk` was not created by the run | required |
| Shipped defaults still load through the production YAML reader | Existing test `shipped model roles load through the production YAML reader`, unchanged | required |
| A host-file pair is validated against the live inventory | Live: on this host, after task 5.3, run `node .openspec-kit/bin/session-handoff.mjs profile --entry osgk-change-execute` and record the reported layers and `ok` per tier | required |
| Agent behaviour: "execute with X" without a level makes the agent ask | Live behaviour check under the testing standard on the `live-check` role's model: one fresh session given the revised Model roles section and the owner message "execute with openrouter/~deepseek/deepseek-flash-latest" for an Execute handoff; pass if it asks for the reasoning level and starts nothing | required |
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
| `.openspec-kit/standards/harness-workspaces.md` § Model roles → "Configure and resolve a role" | Replace the two-file paragraph with the five-layer order (owner-named, change, project, host, kit) and the host path rule from D2. State that the updater seeds the host file once and never overwrites it, that the seeded file has no `workflows`, that Windows has no host layer, and that a malformed file at any layer gives `profile-invalid`. In "Merge and validate", say the rule applies at each overlay layer in order. In the opening paragraph, state that an owner-named pair needs both a model and a level, and that the agent asks for a missing level. Keep the rest of the section. | 3.1 |
| `.openspec-kit/docs/install-or-upgrade.md` Step 6 model-roles paragraph | Say that a successful install or upgrade creates the host file if it's absent, where it is, that it's yours to edit for every project, and that `.osgk/model-roles.yaml` and the change overlay are optional overrides above it. | 3.2 |
| `.openspec-kit/config/model-roles.yaml` header comments | Name the host file and change overlay next to the existing project-override line. Comments only. | 3.3 |

Apply the documentation-writing rules to each revised section.
