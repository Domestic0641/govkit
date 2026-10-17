# Use OpenSpec with the Governance Kit

The Governance Kit uses upstream OpenSpec for artifact and lifecycle mechanics
and adds governance around authority, review, evidence, and owner decisions.
OpenSpec is a prerequisite, not part of the kit payload.

## Check the runtime before governed work

For an owner: governed OpenSpec writes require the exact project-selected version and a
healthy project root. If the agent reports a missing, different, unhealthy, or
contract-incompatible runtime, stop and install or repair that prerequisite as
a separate action; the lifecycle workflow will not change global tooling for
you. The structured mechanics below are maintainer reference detail.

The source now selects a qualified shared `@fission-ai/openspec@1.14.1` generation.
Older installations retain their accepted 1.8.0 shared or legacy global prerequisite. Read the
project contract before choosing either route. Generated workflows intentionally
call the bare `openspec` command. Before a governed workflow mutates OpenSpec artifacts or
lifecycle records, run a fresh preflight:

```sh
node .openspec-kit/bin/openspec-preflight.mjs --change <change-name>
```

For a proposed name that does not yet exist, use the explicit bootstrap mode:

```sh
node .openspec-kit/bin/openspec-preflight.mjs --change <change-name> --bootstrap --schema <schema-name>
```

The preflight resolves the shared package or retained legacy command from the
project contract, requires its exact `requiredOpenSpecVersion` (1.14.1 in this source), and checks the
command and structured-output contract recorded in
`.openspec-kit/config/openspec-compatibility.json`, and consumes Doctor health.
On Windows, it follows native executable-suffix lookup and invokes a standard
npm `openspec.cmd` launcher through `cmd.exe`; operators do not need to change
PowerShell execution policy or machine configuration.
Existing-change preflight uses Status for the selected root and action context,
and calls Context only when that relationship is missing, ambiguous, or
inconsistent. Bootstrap preflight uses Doctor's root plus read-only List,
Schemas, and Templates contracts; it does not call Status or change-scoped
Instructions. It rejects a name already in use but leaves name syntax to
`openspec new change`. A missing,
different, or contract-incompatible runtime is a stop: report the detected and
required versions. Do not install, upgrade, wrap, or rewrite a user's global
command as an incidental workflow action.

Bootstrap success qualifies only bootstrap-safe runtime, root, schema,
template, and unused-local-name facts. It does not certify GitHub absence or
authorize a scaffold. New identities separately require the
[creation duplication procedure](../standards/operations-and-handoffs.md#check-duplication-before-creating-a-target)
before branch/worktree/scaffold effects. Existing-target preflight remains local
and does not invoke that scan. For a
Paseo-hosted initiation, Change Initiate next uses the existing workspace
helper. It creates an absent branch/worktree together from the qualified local
default, checks out an eligible unoccupied existing branch with a comparison
warning, or reuses an exact workspace, without switching the primary checkout.
An occupied foreign checkout is not automatically attached; native Git work
remains available and Paseo-bound work reports the limitation. The helper then
returns a terminal whole-response continuation when provisioning succeeds. In the
fresh owner-started destination session, read-only exact Paseo verification and
generic Git placement must both pass before creation of the standard upstream scaffold, and
ordinary existing-change preflight must run immediately afterward before any
planning artifact is written. Every successful preflight qualifies only its
stated next boundary. Run it again before a later governed OpenSpec mutation,
even in the same agent run. Because generated workflows
intentionally retain the bare command, the check proves identity within
preflight but does not bind one executable continuously between checks.

Ordinary preflight verifies generic Git placement. Bootstrap reports source
checkout facts but grants no mutation authority because the canonical branch
and destination do not exist yet. Change-relative mutation must run in the one
registered non-primary worktree holding the canonical change branch at its
required checkpoint. Missing, wrong, duplicate, primary, or active-operation
placement stops before OpenSpec mutation. Ordinary dirt is neutral here and is
handled separately by the lifecycle owner. Paseo environment, daemon,
provider, model, version, and client facts are not preflight inputs, so ordinary
preflight does not prove actual Paseo session placement. A Paseo-bound agent
must separately pass Harness Workspaces' startup-cwd and `PASEO_AGENT_CWD`
check at every change lifecycle mutation boundary. The qualified isolated
roadmap lane instead uses command working directory in the current session.
When such an agent starts outside the
destination workspace, eligible Harness transfer occurs before generic mutation
placement; an ordinary Git worktree is not a substitute. The first successful
handoff response includes the workspace action and complete receiving-agent
continuation. Optional workspace creation and owner handoff belong to
[Harness workspace provisioning](../standards/harness-workspaces.md#paseo-workspace-provisioning).

The retained legacy prerequisite is shared by repositories on the same `PATH`.
Shared-contract callers instead use the project-selected generation described
in [Shared runtime preparation and invocation](#shared-runtime-preparation-and-invocation).
Retained Codex bare commands have legacy/global admission only when the older
kit requires that global version; they have no automatic shared-generation binding. Do not change global tooling to bypass either route.

## Distinguish generated and governed workflows

OpenSpec generates repository-local skills into the public discovery root
for each prescribed tool. The compatibility contract lists `codex` and `pi` as
supported and selects `codex` for source generation. Codex discovers
`.agents/skills`; current trusted Pi 0.84.4 also discovers `.agents/skills`.
Unknown, global-only, empty, or
unqualified tool selections fail closed.

The source tracks upstream-generated workflows in `.agents/skills/openspec-*`.
Regenerate an initialized source checkout through the pinned public update route:

1. Qualify the current contract and runtime with fresh preflight.
2. Create temporary OpenSpec and Codex configuration roots. Copy only
   `.openspec-kit/config/openspec-generation/openspec/config.json` into
   `<tmp>/config/openspec/config.json`.
3. Run `XDG_CONFIG_HOME=<tmp>/config CODEX_HOME=<tmp>/codex ./osgk runtime exec -- update --force`.
4. Inspect the full diff and verify exactly the ten tracked `openspec-*` skills,
   with changes confined to those files and no `.codex/skills` or `.pi/skills`
   output. Keep bare `openspec` commands; never hand-edit generated files.

Pi is the supported harness for generated workflow execution. Keep
`selectedTools: ["codex"]` as the qualified `.agents/skills` generation location,
which Pi also discovers. Under a pin differing from the global install, Codex
qualification covers generation and fresh-session skill discovery only, not
execution of generated bare commands. Codex users must use
`./osgk runtime exec -- <OpenSpec argv>` for the project-selected package.
Older-kit consumers whose required version matches global 1.8.0 retain their
accepted bare-command route.

The kit-owned workflows remain in `.agents/skills/osgk-*`. The exact payload,
including managed entry exceptions, is declared in `distribution.txt`;
generated `openspec-*` integration remains outside it.

The current `osgk` install and recognized-current upgrade paths project the
canonical `osgk-*` skills into qualified selected-tool roots. They deduplicate
shared roots, verify projection hashes, and remove only a verified managed
projection. They do not mutate global tool configuration. Use the installed
[install and upgrade page](install-or-upgrade.md) to reach the canonical
repository's complete target qualification, approval, checkpoint, and recovery
instructions.

Pi compatibility is separate from OpenSpec source-tool selection. Keep
`selectedTools: ["codex"]`; do not duplicate generated or Governance Kit skills
into `.pi/skills`. The Pi extension requires stable Pi 0.84.4 or newer with
compatible interfaces, approved project trust and one actually loaded compatible
project-bundled extension. Intended source is qualified by consumer managed
integrity or the exact documented source-development route, not a universal
missing-state bypass. File preparation is not loading or session proof.

Follow the [agent Pi qualification and legacy transition](pi-integration-agent.md).
Toolkit installation manages the local entry/source but changes no Pi packages,
credentials, trust, global settings or running sessions. Isolated review follows
the separate [local/external reviewer procedure](../standards/isolated-agent-profiles.md).
Ordinary research may use independently selected, explicitly approved tools;
missing material external evidence remains a disclosed limitation, not invented
findings.

## Preserve the generated workflow profile

The project selects OpenSpec's `spec-driven` schema. For a new target, Change
Initiate bootstrap-admits the proposed name, uses upstream New only for its
scaffold, ordinary-admits that scaffold, and then follows Propose's complete-
plan artifact cadence from Status onward. Continue completes an existing
artifact set and is the exceptional item-by-item cadence after an admitted
scaffold. Apply implements the tasks, Verify checks delivery,
Sync updates accepted specs, and Archive performs the lifecycle transaction.
Generated setup uses the public OpenSpec custom, skills-only profile and the
workflow selection qualified for the prescribed tool. Source maintainers must
validate the tracked compatibility contract and inspect generated diffs before
committing a refresh.

Project-specific artifact context and rules belong in `openspec/config.yaml`.
This source repository's `rules.tasks` entry is project-owned and is not
distributed to consumers.
Context and operation guidance are prompt inputs only. They cannot grant
authority, change an approved plan, prove implementation, waive validation, or
override Governance, owner direction, or CLI-reported state.

## Keep reusable guidance evidence-based

Before changing reusable OpenSpec guidance, inspect its current canonical
owners and directly affected behavior. Evaluation evidence can support a
candidate, but it does not choose the destination, authorize mutation, or
override Governance and owner decisions. Keep experiment-specific results in
their owning change evidence rather than enduring installed-user guidance.

## Use structured diagnostics and feature policy

Governed workflows consume OpenSpec's structured Status, Instructions, Show,
Doctor, Context, Schemas, and Templates results according to the compatibility
contract. Unknown warnings are preserved for governance disposition rather
than silently reclassified. Runtime or generated-integration requalification
also verifies that the selected schema and resolved templates agree.

The shared agent-action fact catalog may supply applicable OpenSpec observations
through the existing authoritative preflight, Status, and Apply Instructions
sources. It does not invoke every OpenSpec supplier on every response. Those
commands remain the owners of runtime, schema, artifact, dependency, task,
completion, and template behavior. The catalog preserves observations and
limitations; it does not determine routing, authority, readiness, or a Plan
Review gate. The former separate Plan Review fact command and consumer are
retired.

Treat `skip_specs` as a lifecycle policy, not a convenient archive flag. It is
valid only when the planned change does not alter accepted behavior. Use the
schema-reported nested artifact paths and CLI-reported nested task progress.
For a qualified correction to a complete plan, upstream `openspec-update-change`
still owns revisions of existing artifacts. If the exact correction requires a
missing child under an already-completed schema glob that upstream Update
cannot express, `osgk-change-update` may create only that child after checking
current Status and instructions, exact authority, dependencies, path and glob
containment, absence, collisions, and `skip_specs` compatibility. It then
reconciles affected existing artifacts, checks archive applicability, strictly
validates, and returns to Plan Review. This does not open a new top-level
artifact or a general file-creation route.
Do not infer planning completeness from Apply readiness: an optional artifact
can still block Archive. Retired behavior must use explicit supported delta
operations and preserve the archive-applicability checks in the operations
standard.

## Let upstream Archive own the transaction

After stable Change Review and explicit Human Acceptance,
`osgk-change-complete` guards authority, exact input, strict validation, delta
applicability, task state, and destination safety. It then delegates the
mutation to:

```sh
node .openspec-kit/bin/openspec-native.mjs archive <change-name> --json --yes
```

OpenSpec owns spec synchronization, archive movement, warnings, and rollback.
The governance workflow verifies the structured result and final repository
state; it does not recreate the transaction with local copy or move logic.
Use `--skip-specs` only when the reviewed feature policy permits it. Immediately after the real archive, [Change Complete](../../.agents/skills/osgk-change-complete/SKILL.md#procedure) compares synchronized spec bytes with the saved rehearsal digests before any correction, link or evidence effect. Completion resolves only mechanically verified problems; anything needing judgment stops with its assessment and recommendation under the [judged-stop procedure](../../.agents/skills/osgk-change-complete/SKILL.md#mechanical-resolution-and-judged-stops).

## Troubleshoot safely

- **Command missing or wrong version:** report the resolved command and exact
  required version; do not repair global state automatically.
- **Contract or generated shape differs:** stop, preserve the structured
  output, and requalify the runtime or generated integration through a governed
  change.
- **Doctor is unhealthy:** stop. Preserve unfamiliar warnings exactly and
  disposition consequential ones through Governance.
- **Root or member relationship is ambiguous:** use structured Context and
  continue only when it resolves the same selected relationship.
- **Apply is ready but Archive refuses:** complete any remaining schema-reported
  artifact, such as optional Design, through the applicable upstream workflow.
- **Archive fails:** inspect its structured diagnostics and verify rollback and
  final state before retrying. Do not perform a second manual transaction.

Before acceptance, rollback is ordinary Git restoration to the reviewed-plan
base. It never means installing, deleting, or rewriting user-global
configuration. After acceptance and archive, changing the runtime contract or
accepted behavior requires a new governed change.


## Shared runtime preparation and invocation

This source selects shared OpenSpec 1.14.1; older consumers retain their accepted shared or global 1.8.0 contract. Historical Linux and Windows observations belong to the archived `select-project-openspec-runtime` change and retain their original sources and limits. Its final cross-host cleanup/retention reconciliation was owner-waived, not passed. The combined project-scoped Pi and project-pinned OpenSpec candidate requires its own bounded review; this guide authorizes no release, host activation or extension change.

For a project declaring `openspec-shared-v1`, `requiredOpenSpecVersion` remains the version authority and `runtimeDescriptor` identifies qualified manifest/lock metadata under the kit config directory. One external generation is reused across matching projects/worktrees; package trees and host receipts are not distributed. Digests cover delivered LF bytes, not platform-rewritten files.

1. Inspect the required version and descriptor. Do not change the pin or select a global alternative to bypass refusal.
2. Check the descriptor's Node engine (currently >=20.19.0) and, on Windows, the fixed Windows PowerShell ACL prerequisite described below. Separately authorize disclosed package/download/cache/store effects. Installed shared-contract projects use `./osgk runtime prepare --approve` (`osgk.cmd` on Windows after that host is qualified). The flag records an explicit operation; it does not obtain owner approval itself.
3. For a blank target or an older kit lacking runtime commands, use the same preparer from the **verified incoming bundle**, before applying its payload: `node <verified-bundle-root>/.openspec-kit/bin/openspec-runtime.mjs prepare --incoming-root <verified-bundle-root> --approve`. Verify the release/source by the normal installation procedure first; an arbitrary directory is not a trusted release. Missing generation stops installation; after approved preparation, retry the updater’s qualification/admission sequence. Preparation never edits target/global installations. A missing incoming runtime retains the verified extracted bundle and reports the exact preparer argv; keep that recovery material until approved preparation and fresh installer admission have succeeded.
4. For installation into a genuinely blank OpenSpec target only, separately authorized `init --tools none` may establish initial root structure/configuration in the owned inactive installer worktree after incoming source/package qualification. It creates no tool workflows or change. Complete bootstrap preflight against that actual root must pass before selected-tool generation, and final successful admission before success state/commit. Ambiguous, partial, pointer-backed or existing unhealthy roots stop instead; existing roots require full incoming-package admission before public update/generation. Failed Doctor health is never treated as healthy. This first-root prerequisite adds no ordinary preflight mode.
5. Require complete package-aware preflight, including actual package/generation identity. Missing state, malformed metadata, path escapes or incomplete receipts refuse without download or fallback. Correct a reported placement/root/structured-contract failure directly; preparing another package cannot waive it.
6. Use the qualified native Pi Bash boundary for automatic generated bare commands. It selects at invocation PWD, including after cd, and preserves native output/cancellation and Governance context. Elsewhere use `./osgk runtime exec -- <OpenSpec argv>`. Retained Codex bare commands retain legacy/global 1.8.0 admission only for older-kit consumers whose required version matches that install; they do not bind a differing shared generation. Custom tools, direct PowerShell/CMD and environment-reset shells are not intercepted.

Linux storage is `$XDG_DATA_HOME/osgk/rt`, default `~/.local/share/osgk/rt`; Windows storage is `%LOCALAPPDATA%\osgk\rt`. The store must be user-private. Windows requires usable Windows PowerShell for fixed, no-profile ACL inspection. Separately approved preparation may initialize only a newly created owned store; existing unsafe permissions refuse without repair. Missing/unusable PowerShell refuses. No execution policy is changed or bypassed, and OpenSpec is never launched through PowerShell. Version plus qualified manifest/lock digest distinguishes generations. Numeric version, npm success and a readiness marker alone are insufficient. A receipt does not resist malicious edits by the same user.

Preparation uses scripts-disabled pinned npm ci, a generation-scoped writer, staging and qualification before rename/publication. A competing writer refuses. Failure retains exact incomplete staging for disclosed recovery. Verify that a stale writer has terminated before separately approved cleanup of its exact owned staging/marker; never steal a live/unknown writer or delete complete generations. Damaged complete generations refuse: a reviewed replacement generation is needed, not in-use overwrite. Keep working shared generations and global 1.8.0. No automatic repair or retirement occurs during invocation.
