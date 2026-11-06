# Fix session launch placement

## Why

The session-handoff helper can't launch a Change Initiate continuation from
the default branch, and it has no route for launching one from another
project. Both failures leave the owner to open the session by hand, and the
improvised workarounds have started sessions in the wrong place.

- **From `main`.** `deriveTarget` (`.openspec-kit/bin/session-handoff.mjs:24-29`)
  reads the change from the caller's branch. On `main` this gives
  `change: null`, so `startLifecycle` refuses with
  `handoff-authority-or-identity-missing`
  (`.openspec-kit/lib/session-handoff/paseo.mjs:145-147`) before any
  placement check runs. Initiate always provisions from the primary checkout,
  so this always happens. It happened live while initiating this change. Paseo agent
  `440e569b-af9c-4865-96c6-6083de143472` ran with `Cwd`
  `/home/ubuntu/Dev/openspec-governance-kit` on `main`. After
  `paseo-workspace --apply`, its `start --entry osgk-change-initiate` returned
  `refused / handoff-authority-or-identity-missing`, and the owner had to open
  the continuation session by hand.
- **From another project.** `NON_CHANGE_ENTRIES` (`paseo.mjs:18`) covers only
  Improvement Capture and Roadmap Develop. In Pi session
  `01a1ae94-856a-777c-b558-27b8fb7c2631`, a dagster-etl agent improvised
  `paseo run --cwd <kit>`. Paseo ignores `--cwd`, so the session started in
  dagster-etl with its prompt already sent. A retry with `--workspace` worked.
- **Tests missed it.** `tests/session-handoff.test.mjs` passes
  `branch: 'change/x'` directly. No test runs the command from a
  default-branch checkout.

## What Changes

- `session-handoff.mjs start --entry osgk-change-initiate` accepts
  `--target <name>`. With it, the helper works from any checkout of the
  project:
  - **The change has a registered worktree:** if the worktree's HEAD equals
    the default branch's HEAD (the state straight after provisioning), the
    helper binds the change, branch and checkpoint from that worktree and
    launches there. Every existing placement check still applies. Otherwise
    it refuses.
  - **No worktree exists:** the helper launches into the project's default
    workspace through the existing non-change route, with a packet naming the
    target and `osgk-change-initiate`. The receiving session provisions the
    branch and worktree through Initiate. This is the cross-project route.
- **Guards:**
  - `--target` must be a kebab-case name.
  - A caller on a `change/*` branch must name that same change.
  - A failed worktree lookup refuses before any Paseo command.
  - Both routes use Initiate's existing approval.
  - Without `--target`, every entry behaves exactly as it does now.
  - The Initiate source-session reference stays required.
- **Documentation:**
  - The Initiate skill's launch step uses `--target`.
  - `harness-workspaces.md` describes the Initiate `--target` form in the
    owner-approved and cross-project sections.
  - The direct `paseo run` fallback never passes the prompt at launch. It
    starts the session with a hold message, confirms the `Cwd` with
    `paseo inspect`, then gives the owner the prompt to send. The `paseo
    send` ban is unchanged.
  - The helper's usage text gains the new form.

No breaking changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: the helper launches a named Initiate target from any
  checkout. A direct launch holds its prompt for the owner.

## Impact

- Code: `.openspec-kit/bin/session-handoff.mjs`,
  `.openspec-kit/lib/session-handoff/paseo.mjs`.
- Tests: `tests/session-handoff.test.mjs`.
- Docs: `.agents/skills/osgk-change-initiate/SKILL.md`,
  `.openspec-kit/standards/harness-workspaces.md`, `docs/testing.md` (the
  `session-handoff` row's setup).
- Overlap: `action-framework` item R (Proposed) will replace this helper with
  one launch interface. R must keep this behaviour.

## Non-goals

- No separate `--change` option.
- No model or provider pre-validation beyond the existing `validatePair`.
- No `job/*` or other caller prefix support in `session-handoff`.
- No change to how other entries derive their target.
- No dagster-etl edits (it picks the fix up with its next kit upgrade), no
  roadmap writes, and no Windows host actions.

## Evidence and Acceptance Plan

- **Automated Evidence 1:** a command-level test runs the real `main()` with
  `cwd` set to the `main` checkout of a fixture Git repository. The fixture
  has a registered `change/demo` worktree. Paseo is a stub executable through
  `PASEO_CLI`. `start --entry osgk-change-initiate --target demo` returns
  `launched`. The stub's `run` received the change workspace's
  `--workspace`, and the packet names `change/demo@<worktree HEAD>`. If
  the worktree HEAD is moved ahead of `main`, the helper refuses with zero
  Paseo calls.
- **Automated Evidence 2:** the same fixture without a `change/demo` worktree
  launches into the default workspace. The packet names target `demo` and
  `osgk-change-initiate` at the primary checkout's branch and commit, with
  Initiate's source-session wording.
- **Automated Evidence 3:** from a `change/other` worktree, `--target demo`
  is refused before any Paseo command. An invalid name (`Demo_1`) and a failing
  worktree lookup are also refused before any Paseo command. An Initiate
  approval source (`owner-request` with the confirmed-meaning words) is
  accepted on the default-workspace route.
- **Automated Evidence 4:** without `--target`, an Initiate start from `main`
  still refuses with `handoff-authority-or-identity-missing`. Start from
  `change/demo` still launches into that worktree as before. The existing
  non-change and lifecycle tests pass unchanged.
- **Automated Evidence 5:** a source session that can't be read still returns
  the manual fallback (`source-session-unavailable`) on both new routes.
- **Automated Evidence 6:** the full suite (every file in
  `scripts/test-inventory.mjs`) and
  `openspec validate fix-session-launch-placement --strict` pass.
- **Live Check 1 (owner-chosen, change claim):** this checks the Initiate
  skill's launch-step text and the helper together.
  - **Setup:** a scratch copy of the delivered tip, with a scratch Paseo
    project and workspaces.
  - **Run:** in a real Pi session in the scratch primary checkout on `main`,
    the agent completes Initiate provisioning for a small fixture change and
    launches the continuation.
  - **Pass:** the agent uses `start --entry osgk-change-initiate --target
    <name>`, the result is `launched`, and `paseo inspect` shows the
    launched session's `Cwd` is the change worktree.
  - **Runs:** one, using the `live-check` role pair.
  - **Regression recreation:** skipped. Paseo agent `440e569b` already shows
    the failure under the same conditions.
- **Mechanical proof (change claim):** the cross-project route in
  `harness-workspaces.md` is the documented command form. Automated Evidence 2
  proves it.
- **Direct `paseo run` fallback text (change claim): waived by the owner** in
  Plan Review round 1 ("2 and 3 agree"). The text adds a hold and a check
  before an existing step and removes no safeguard. Record it as waived, not
  passed.
- **Preserve claim:** other entries and `--target`-less Initiate behave as
  before. Automated Evidence 4 proves this.
- **Human Acceptance 1:** the owner confirms that the next real Initiate from
  `main` launches without manual help. This is observed, not required for
  completion.

## Origin

- **Owner direction:** in READ-ONLY, the owner asked why sessions start on the
  wrong branch and pointed to Pi session `01a1ae94` (dagster-etl). They chose
  a standalone fix to follow `add-caller-branch-prefixes` (archived at
  `main@c23ca0ea`). They then directed "now you can initiate, the other helper
  related change is merged" and confirmed the plan with "Standalone with live
  check". In this continuation session, the owner asked that the plan also
  cover the failure that forced a manual open of this session. The diagnosis
  under Why shows it is the same `main`-branch failure, and Automated
  Evidence 1 and Live Check 1 cover it.
- **Roadmap relationship:** standalone, an informed owner decision.
  `action-framework` item R (Proposed) overlaps it and must keep this
  behaviour. The change is not recorded or sequenced on any roadmap, and no
  roadmap bytes are written.
- **Improvement packet scan:** no packet is relevant, so none was used or
  changed. These were judged unrelated: `persist-isolated-review-results`,
  `add-bounded-cheap-classifier`, `area-based-test-selection`,
  `cross-platform-line-endings`, `domain-packs`,
  `optimize-harness-context-compaction`.
- **Simplicity record:**
  - **Baseline:** launching from `main` into a registered worktree.
  - **Kept addition:** the default-workspace route when no worktree exists.
    It is the only helper route for the observed cross-project failure, and it
    reuses the existing non-change path.
  - **Rejected:** a separate `--change` option, model pre-validation,
    `job/*` prefix support, extending `--work` placement, and amending the
    `paseo send` ban. The owner asked for the minimum sufficient fix.
- **Publication policy:** `balanced`, reused from root `AGENTS.md`.
