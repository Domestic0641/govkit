# Use OpenSpec with the Governance Kit

The Governance Kit uses upstream OpenSpec for artifact and lifecycle mechanics
and adds governance around authority, review, evidence, and owner decisions.
OpenSpec is a prerequisite, not part of the kit payload.

## Check the runtime before governed work

Installations currently require the globally resolved
`@fission-ai/openspec@1.8.0`. Generated workflows intentionally call the bare
`openspec` command. Before a governed workflow mutates OpenSpec artifacts or
lifecycle records, run a fresh admission check:

```sh
node .openspec-kit/bin/openspec-preflight.mjs --change <change-name>
```

For a proposed name that does not yet exist, use the explicit bootstrap mode:

```sh
node .openspec-kit/bin/openspec-preflight.mjs --change <change-name> --bootstrap --schema <schema-name>
```

The preflight resolves the command, requires exact version `1.8.0`, checks the
command and structured-output contract recorded in
`.openspec-kit/config/openspec-compatibility.json`, and consumes Doctor health.
Existing-change admission uses Status for the selected root and action context,
and calls Context only when that relationship is missing, ambiguous, or
inconsistent. Bootstrap admission uses Doctor's root plus read-only List,
Schemas, and Templates contracts; it does not call Status or change-scoped
Instructions. It rejects a name already in use but leaves name syntax to
`openspec new change`. A missing,
different, or contract-incompatible runtime is a stop: report the detected and
required versions. Do not install, upgrade, wrap, or rewrite a user's global
command as an incidental workflow action.

Bootstrap success permits only creation of the standard upstream scaffold.
Change Initiate must then run ordinary existing-change admission before writing
any planning artifact. Every successful preflight admits only the immediately following governed
mutation boundary. Run it again before a later governed OpenSpec mutation,
even in the same agent run. Because generated workflows intentionally retain
the bare command, the check proves identity within preflight but does not bind
one executable continuously between checks.

The global prerequisite is shared by every repository on the same `PATH`.
This kit does not yet provide per-project OpenSpec runtimes. If repositories
need incompatible versions, stop and resolve that machine-level constraint
outside the governed change.

## Distinguish generated and governed workflows

OpenSpec 1.8 generates repository-local skills into the public discovery root
for each prescribed tool. The compatibility contract lists `codex` and `pi` as
supported and selects `codex` for source generation. Codex discovers
`.agents/skills`; Pi discovers `.pi/skills`. Unknown, global-only, empty, or
unqualified tool selections fail closed.

The source repository directly generates the selected upstream workflows into
`.agents/skills/openspec-*`. Those files are upstream-owned: regenerate them
with `openspec init . --tools codex --profile custom --no-animation` after
validating the tracked generation configuration; use the corresponding public
update flow when refreshing an initialized project. Do not hand-edit or rewrite
generated commands. The kit's custom workflows are the separately owned
`.agents/skills/osgk-*` namespace. Only `.openspec-kit/` and
`.agents/skills/osgk-*/` are distributed.

A future installation workflow may project canonical `osgk-*` skills into
qualified tool roots. It must deduplicate shared roots and may remove only a
verified managed projection. This source-adoption work does not implement that
installer or mutate global tool configuration.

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
Context and operation guidance are prompt inputs only. They cannot grant
authority, change an approved plan, prove implementation, waive validation, or
override Governance, owner direction, or CLI-reported state.

## Maintain guidance with measured evidence

Before adding reusable injected guidance, map the complete current guidance
surface: Governance, managed agent instructions, standards, `osgk-*` skills,
kit documentation and templates, OpenSpec configuration, and behavioral tests.
Session-output review may identify candidates, but it does not decide their
destination or authorize a change.

Evaluate one candidate at a time against baseline, injection-only, and final
conditions. Calibrate the evaluator, use the recorded behavior rubric, keep raw
trial evidence in the active change, and stop for the owner before injection,
removal, or the next candidate. A failed or inconclusive candidate keeps all
existing owners and guidance.

For this source adoption, C01 was a common `context` candidate summarizing the
OpenSpec/Governance responsibility boundary and writing guidance. C02 was a
`rules.proposal` candidate for outcome boundaries, dependency closure,
documentation effects, evidence, and acceptance planning. Each failed its
controlled evaluation and the owner rejected each candidate, then confirmed
**no injection**. No live project context, artifact rule, operation guidance,
duplicate-guidance removal, or reusable configuration template was added. All
existing guidance owners remain. The evaluation harness remains maintenance
evidence; it is not a prompt template or predetermined text for another
project.

## Use structured diagnostics and feature policy

Governed workflows consume OpenSpec's structured Status, Instructions, Show,
Doctor, Context, Schemas, and Templates results according to the compatibility
contract. Unknown warnings are preserved for governance disposition rather
than silently reclassified. Runtime or generated-integration requalification
also verifies that the selected schema and resolved templates agree.

Treat `skip_specs` as a lifecycle policy, not a convenient archive flag. It is
valid only when the planned change does not alter accepted behavior. Use the
schema-reported nested artifact paths and CLI-reported nested task progress.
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
openspec archive <change-name> --json --yes
```

OpenSpec owns spec synchronization, archive movement, warnings, and rollback.
The governance workflow verifies the structured result and final repository
state; it does not recreate the transaction with local copy or move logic.
Use `--skip-specs` only when the reviewed feature policy permits it.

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
