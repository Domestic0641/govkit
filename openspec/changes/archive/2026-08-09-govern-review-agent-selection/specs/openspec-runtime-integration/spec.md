## MODIFIED Requirements

### Requirement: Exact global OpenSpec runtime prerequisite

The Governance Kit SHALL resolve `openspec` from the invoking environment's
`PATH` and require the resolved CLI to report the exact machine-readable
version selected by that kit installation, 1.8.0 for this release, before any
governed OpenSpec mutation. The preflight SHALL report the canonical resolved
path when present and detected and required versions when available. It SHALL
fail closed when the command is absent, shadowed by an unverifiable executable,
or reports any different version.

Numeric admission SHALL NOT establish compatibility by itself. The kit SHALL
check required commands and critical structured contracts, preserve the
resolved executable identity throughout each preflight, require a fresh
successful preflight at every governed OpenSpec mutation admission point, and
stop when the exact runtime lacks a required surface. Failure output SHALL
include every executable-path, detected/required-version, failed-contract, and
remediation or rerun fact known at the failure point. The retained upstream
bare-command contract SHALL be documented as an admission guarantee rather
than a binding of one executable across an entire multi-command agent run.
Behavioral canaries SHALL prove the initial source adoption and installation
without adding durable future-version qualification state or rerunning
state-changing canaries before every ordinary mutation.

The source adoption SHALL preserve upstream's bare `openspec` command contract
and SHALL NOT add a private launcher, bundled runtime, product package
dependency, command remapping, self-update, or machine-wide default-store
configuration. A future isolated runtime requires a separate governed outcome.

The installed preflight utility SHALL support two explicit admission modes:

- existing-change admission, which validates repository Doctor health,
  Status, required artifact Instructions, planning root, schema, templates,
  and structured contracts for the named change; and
- new-change bootstrap admission, which validates the executable, exact
  version, Doctor health, required commands, planning root, selected schema,
  templates, and all contracts that do not require an existing change.

Bootstrap admission SHALL NOT call Status, change-scoped Instructions, or any
other command whose contract requires the target change to exist. It MUST
require an explicit proposed change name and selected schema, use supported
read-only discovery to confirm that the name is not already in use, and emit
structured results that distinguish skipped change-dependent checks from
passed checks. Bootstrap SHALL NOT duplicate OpenSpec's change-name parser;
the upstream scaffold command remains authoritative for name syntax.

After a successful bootstrap admission, the workflow MAY create only the
initial change scaffold. It MUST then run existing-change admission before any
substantive artifact mutation. A version mismatch, failed Doctor result,
missing required command, malformed structured response, root mismatch,
schema mismatch, missing template, or failed contract MUST stop the workflow
with an actionable diagnostic.

If the upstream scaffold rejects the proposed name, the workflow SHALL stop
without planning-artifact mutation and report that diagnostic; it SHALL NOT
retry under a rewritten name without owner authority.

#### Scenario: Existing change passes exact preflight

- **WHEN** the named change exists and every exact-version and structured
  contract check passes
- **THEN** the utility admits the governed mutation and reports the resolved
  executable, version, root, schema, and checked contracts

#### Scenario: New change receives bootstrap admission

- **WHEN** the proposed change does not exist and the workflow invokes
  bootstrap admission with its name and schema
- **THEN** the utility performs every applicable exact-version and structured
  check without invoking change Status or change-scoped Instructions

#### Scenario: Scaffold is followed by ordinary admission

- **WHEN** bootstrap admission succeeds and the workflow creates the initial
  scaffold
- **THEN** the next governed mutation requires successful existing-change
  admission for that new change

#### Scenario: Wrong OpenSpec version is installed

- **WHEN** the globally resolved executable does not report the pinned exact
  version
- **THEN** both admission modes fail before governed OpenSpec mutation

#### Scenario: Bootstrap structured contract is malformed

- **WHEN** Doctor, schemas, templates, context, or another bootstrap response
  is missing required structured fields or supplies a required container or
  scalar with the wrong type
- **THEN** bootstrap admission fails with the command and exact contract path
  identified rather than falling through to a generic preflight error

#### Scenario: Existing change is passed to bootstrap mode

- **WHEN** bootstrap admission receives a change name already in use
- **THEN** it stops and directs the caller to existing-change admission

#### Scenario: Upstream rejects an invalid change name

- **WHEN** bootstrap admission passes but the upstream scaffold rejects the
  proposed name's syntax
- **THEN** the workflow reports the upstream diagnostic and creates no
  planning artifact or rewritten-name retry

#### Scenario: Exact global prerequisite is available

- **WHEN** the globally resolved executable reports the pinned exact version
  and every applicable structured contract passes
- **THEN** the selected admission mode may succeed without installing or
  replacing OpenSpec

#### Scenario: Global prerequisite is missing or version-mismatched

- **WHEN** no global executable resolves or its version differs from the pin
- **THEN** preflight stops with the detected path/version facts and rerunnable
  remediation guidance

#### Scenario: Exact runtime contract is incompatible

- **WHEN** the exact-version executable lacks a required command or structured
  meaning
- **THEN** preflight stops and identifies the failed contract

#### Scenario: Mutation admission is rechecked

- **WHEN** a later governed OpenSpec mutation begins for an existing change
- **THEN** ordinary existing-change admission runs again rather than relying on
  an earlier bootstrap or cached result

#### Scenario: Source adoption does not install globally

- **WHEN** this repository adopts or validates the runtime contract
- **THEN** it does not install, upgrade, downgrade, or reconfigure global
  OpenSpec as part of admission
