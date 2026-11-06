# Add caller branch prefixes

## Why

The dagster-etl `etl-change` controller names its branches `job/<id>` and
`project/<name>`. Two kit helpers accept only the kit's own branch families:

- `paseo-workspace.mjs` refuses any branch other than `change/<name>`
  ("Canonical branch mismatch: expected change/kit-probe").
- `./osgk branch-cleanup` retains `job/*` as "excluded branch".

So the controller cannot provision a Paseo workspace for a job branch through
the kit, and a merged job branch is never cleaned up. The probes and their
output are in dagster-etl change `add-change-job-git-workflow`
(`kit-request.md` and `evidence/` at e8741405).

## What Changes

- `paseo-workspace.mjs` gains `--branch-prefix <segment>` (default `change`).
  The expected branch becomes `<segment>/<change>`. This applies to
  `--apply`, the default `--branch`, the `--title` check and
  `--verify-session`. The segment must be one safe ref component.
- `./osgk branch-cleanup` gains a repeatable `--eligible-prefix <prefix/>`. A
  declared prefix adds an eligible branch family for that run. Every other
  retention guard still applies, and `archive/` and the default branch can
  never be selected.
- `./osgk integrate` gains the same repeatable `--eligible-prefix`. It is
  passed only to integrate's post-publication cleanup. The request said
  integrate needed no change. Without this option, integrate reports
  `integrated` but always keeps a merged `job/*` branch as "excluded branch",
  so the caller needs a second `branch-cleanup` call with its own release
  evidence. With it, one integrate call cleans up using integrate's own
  release evidence.
- A declared family still needs exact release evidence, and a branch held by
  a Paseo workspace is still kept.
- Without the new options, every helper behaves exactly as it does now.

No breaking changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `default-branch-integration`: cleanup accepts caller-declared eligible
  branch families, and integrate passes them to its cleanup.
- `governed-work`: the Paseo provisioning helper accepts a caller branch
  prefix. `change/<name>` remains the default.

## Impact

- Code: `.openspec-kit/bin/paseo-workspace.mjs`,
  `.openspec-kit/lib/governed-workspace.mjs`,
  `.openspec-kit/lib/branch-cleanup.mjs`, `.openspec-kit/lib/integrate.mjs`.
- Tests: `tests/governed-workspace.test.mjs`, `tests/branch-cleanup.test.mjs`,
  `tests/default-branch-integration.test.mjs`.
- Docs: `.openspec-kit/standards/operations-and-handoffs.md`,
  `.openspec-kit/standards/harness-workspaces.md` and the help text of each
  helper.
- Requester: after release, dagster-etl installs the upgrade to use the
  options. That installation is out of scope here.

## Non-goals

- No allowed-prefix list for `paseo-workspace.mjs`. One prefix per call is
  enough.
- No configuration file. Prefixes are per-call arguments.
- No change to `integrate-paths`, which already accepts any branch.
- No dagster-etl edits, no merges or pushes outside the normal lifecycle, and
  no Windows host actions.

## Evidence and Acceptance Plan

- Automated Evidence 1: `paseo-workspace.mjs --branch-prefix job` accepts the
  branch `job/<change>` for creation inspection, preparation and
  `--verify-session`. It still refuses a branch that does not match the
  prefix, and the `--title` rule still holds.
- Automated Evidence 2: without `--branch-prefix`, the helper's expected
  branch and errors are unchanged (`change/<change>`).
- Automated Evidence 3: unsafe `--branch-prefix` values are refused before
  any Git or Paseo effect (no ref, worktree or Paseo change and no launcher
  call). These are: empty; containing `/`, `..`, `@{`, whitespace or control
  characters, or any of `~^:?*[]\`; starting with `-` or `.`; or ending in
  `.lock` or `.`.
- Automated Evidence 4: `branch-cleanup --eligible-prefix job/` makes a
  contained, safe `job/x` eligible with both `--branch` and `--sweep`. Without
  the option, `job/x` is retained as "excluded branch". An undeclared family
  such as `project/y` stays excluded while `job/` is declared.
- Automated Evidence 5: `--eligible-prefix` values are refused when they do
  not end in exactly one `/`, contain unsafe characters, or have `archive` as
  their first segment (`archive/`, `archive/x/`). A
  declared prefix never makes the default branch eligible, and it does not
  bypass retention of unmerged, current or Paseo-held branches.
- Automated Evidence 6: in a fixture with a local bare remote and a `job/x`
  branch, `integrate --eligible-prefix job/` removes `job/x` after verified
  publication and reports `integrated`. Without the option, integrate also
  reports `integrated` but keeps `job/x` as "excluded branch". Integrate
  rejects an unsafe `--eligible-prefix` before any effect.
- Automated Evidence 7: the full existing test suite passes and
  `openspec validate add-caller-branch-prefixes --strict` passes.
- Human Acceptance 1: the owner confirms that the new option names and help
  text meet the dagster-etl request, including the item 3 departure.

No agent-behaviour surface changes. The documentation adds options and
changes no workflow instruction, so no behaviour change is expected and no
live check is needed.

## Origin

- **Owner direction:** the owner asked for a small, backward-compatible kit
  change requested by dagster-etl change `add-change-job-git-workflow`
  (`kit-request.md` on branch `change/add-change-job-git-workflow` @
  e8741405) and directed governed treatment. The owner approved the plan,
  including item 3 (the `integrate` pass-through). Before approving, the owner
  asked whether item 3 added undue risk. The answer was no: it only passes
  values through, runs after publication is verified, and leaves every guard
  unchanged. Plan Review round 1 (RF1) found that the reason first given for
  item 3 (integrate would report `partial`) was wrong. The owner then chose to
  keep item 3 on the corrected reason ("A"): without it integrate succeeds but
  always leaves the branch for a second cleanup call.
- **Roadmap relationship:** standalone, chosen by the owner after a
  disclosure. No active roadmap covers branch-prefix handling in these
  helpers. `action-framework-conversion` lists these helpers among later
  conversion work, so that work must carry the new options over. No roadmap
  bytes are written.
- **Improvement packet scan:** no packet is relevant, so none was used or
  changed. These were judged unrelated: `persist-isolated-review-results`,
  `add-bounded-cheap-classifier`, `area-based-test-selection`,
  `cross-platform-line-endings`, `domain-packs`,
  `optimize-harness-context-compaction`.
- **Baselines:** the smallest complete outcome is that callers can provision
  workspaces for, and clean up, their own branch families while defaults
  stay as they are. The smallest complete plan is the two requested options.
  The one addition, the `integrate` pass-through, stays because without it
  integrate's built-in cleanup always keeps these branches, forcing a second
  cleanup call with separate release evidence. An
  allowed-prefix list and a configuration file were considered and rejected
  as unneeded.
- **Publication policy:** `balanced`, reused from root `AGENTS.md`.
- **Return to the requester at completion:** the kit commit or version, the
  option names, the item 3 departure, that removal still needs exact release
  evidence (`--release-file`/`--operation-id`, or integrate's same-operation
  release) and a branch with no Paseo workspace, and the exact upgrade command
  from `.openspec-kit/docs/install-or-upgrade.md`.
