## MODIFIED Requirements

### Requirement: Installation begins with an exact trusted source and read-only target assessment
The kit SHALL provide one repository-root interactive bootstrap utility and
documented command-first quickstart paths. Assessment SHALL run from a full,
clean, committed source checkout whose sanitized canonical repository identity
is exactly `Domestic0641/openspec-governance-kit`, bind its commit and tree,
require every predecessor object named by the supported release-evidence graph,
and inspect one distinct owner-selected target Git repository without writing
either Git repository. The utility SHALL reject a dirty, shallow or incomplete,
partial/promisor, wrong-identity, submodule-bearing, callback-unsafe,
source-equals-target, or unsafely nested source before target inspection.
Missing predecessor objects SHALL stop with actionable full-clone guidance and
SHALL NOT weaken recognized-current validation. It SHALL detect
partial/promisor configuration before predecessor or tree traversal, prevent
lazy object acquisition, make no remote contact, and leave the source object
database unchanged.

Invoking the repository-root utility and naming the target SHALL authorize the
read-only Git metadata and allowlisted repository-content inspection necessary
to classify the target and produce the installation assessment/plan. It SHALL
require no second target-read approval and SHALL authorize no target mutation.

Source and target SHALL use one canonical GitHub identity parser. It SHALL
accept only credential-free HTTPS, GitHub's literal `git@` scp form, or
`ssh://git@github.com/` with literal `git`, default transport, and no password,
query, fragment, alias, or nondefault port. The source role SHALL require the
exact trusted identity. The target role SHALL accept either one safe canonical
GitHub identity under that parser or no remote. A local-only target SHALL be
identified publicly by a non-secret local-only marker plus Git object facts;
raw local roots SHALL remain execution-private. Missing target remote state
SHALL NOT be ambiguous by itself. Credentialed, unsupported, multiple, or
conflicting target remotes SHALL fail closed, and safe target identity
disclosure SHALL require owner confirmation. The utility SHALL NOT add,
remove, or change a target remote.

Selection, assessment, repository state, and invocation SHALL NOT grant global
package installation, target installation, OpenSpec setup, staging,
checkpoint, recovery, upgrade, push, publication, or product-work authority.
Before assessment uses a supported-generation canary, the utility SHALL
disclose the owned temporary root class, isolated OpenSpec and agent homes,
selected contract, no-update and telemetry environment, expected generated
paths, validation, cleanup identity, and failure behavior. Invoking the utility
SHALL authorize that bounded temporary canary without a second prompt; it
writes only its owned temporary root and neither source nor target. The engine
SHALL create the root atomically with an unpredictable name, record its
filesystem identity, avoid link-following cleanup, remove only a completely
reverified unchanged owned tree, and refuse cleanup on root or descendant
identity/type/device uncertainty.

#### Scenario: Trusted source and target are assessed
- **WHEN** an owner invokes installation through the repository-root command from a canonical clean full source checkout and names one distinct clean target Git repository with one safe GitHub identity
- **THEN** assessment reports the sanitized exact source-bound target plan, writes neither Git repository, and requests no authority broader than the listed later effects

#### Scenario: Trusted source and local-only target are assessed
- **WHEN** an owner names one distinct clean target Git repository with an initial commit and no remote
- **THEN** assessment uses privacy-safe local-only public identity, keeps its root private, requires no hosted repository, and writes neither repository

#### Scenario: Source clone is incomplete or unsafe
- **WHEN** source qualification finds dirt, a wrong or ambiguous identity, a submodule, unsafe Git callbacks, an unsafe source/target relationship, or a missing required predecessor object
- **THEN** the utility stops before target inspection or mutation, reports a privacy-safe reason and full-clone remedy when applicable, and does not broaden the accepted source contract

#### Scenario: Canary cleanup identity changes
- **WHEN** the approved temporary root becomes a link, changes filesystem identity or type, or cannot be verified without following a link
- **THEN** cleanup stops without recursive deletion and reports the retained path and uncertainty

#### Scenario: Invocation reaches assessment without setup prompts
- **WHEN** the owner invokes the repository-root utility and identifies one target
- **THEN** direct source qualification and the contained generation canary run under invocation authority, assessment requires no additional approval, and the workflow stops only at unsupported state, failure, cancellation, or the exact target-mutation gate

#### Scenario: Repository identity is unsafe or ambiguous
- **WHEN** a source or target remote contains sensitive transport data, cannot reduce to one permitted identity, conflicts across selected remotes, or the source resolves to another repository
- **THEN** assessment fails closed without displaying, hashing, or persisting the sensitive transport or local root and without planning target writes

#### Scenario: Project adds a remote later
- **WHEN** a local-only project later adds a Git remote outside the setup utility
- **THEN** the next installation or upgrade assessment treats that as fresh target identity and the utility does not rewrite it automatically

### Requirement: Runtime admission uses the accepted exact global prerequisite
Before any governed OpenSpec mutation, installation SHALL invoke
`.openspec-kit/bin/openspec-preflight.mjs` and require the globally resolved
CLI to report exact version 1.8.0 and pass the accepted command and structured-
output contracts. Missing, shadowed, unverifiable, older, newer, or contract-
incompatible runtime state SHALL stop before governed OpenSpec mutation and
report all known executable, detected-version, required-version, failed-
contract, and rerun facts.

When the exact prerequisite is unavailable, the setup utility SHALL report one
official rerunnable command to install exact `@fission-ai/openspec@1.8.0`
globally plus every known path, version, contract, and rerun fact, then return
control without invoking npm, contacting a registry, or changing package,
network, credential/proxy, cache, prefix, executable, or other user-global
state. The owner SHALL establish that prerequisite through separately governed
environment administration. A later repository-root utility invocation SHALL
rerun complete preflight; external package-manager success SHALL NOT substitute
for runtime admission or enter either target plan identity. The installer SHALL
NOT use OpenSpec self-update, add a private launcher or bundled runtime, modify
a product package, rewrite generated commands, or configure a machine-wide
default store.

#### Scenario: Exact global prerequisite is already available
- **WHEN** the resolved OpenSpec CLI is exact and every required contract passes
- **THEN** installation records the accepted preflight result and continues through its remaining authority and safety gates without package mutation

#### Scenario: Global prerequisite needs external administration
- **WHEN** preflight reports a missing or incompatible runtime
- **THEN** the workflow reports the official exact-version command and known facts and returns control without package, network, or user-global mutation

#### Scenario: External package installation does not prove admission
- **WHEN** the owner later retries after separately administering the global prerequisite
- **THEN** the workflow runs a fresh preflight and continues only if path, version, Doctor health, schema, templates, and required contracts pass

### Requirement: Installation uses the namespace payload and supported generated integration
The installer SHALL treat `.openspec-kit/distribution.txt` as the exact
human-written payload boundary and derive concrete payload files from tracked
regular files in the clean source commit. It SHALL install only
`.openspec-kit/`, the eight source-canonical `.agents/skills/osgk-*/` workflows
projected into approved qualified roots, the canonical managed `AGENTS.md`
block, minimal installed state, and project-owned OpenSpec setup produced
through the accepted supported integration contract.

The installer SHALL reject source self-installation, links, untracked payload
content, path traversal, case collisions, unsupported path types, and any path
outside a canonical root. It SHALL NOT copy source `openspec/`, roadmaps, root
source documentation, generated source `.agents/skills/openspec-*`, tests,
maintenance records, or product-package content.

After the separate contained canary effect is approved, the engine MAY run
supported OpenSpec setup in the exact owned temporary root solely to validate
the contract-selected roots, generated shape, preservation behavior, and
operation plan. It SHALL use isolated OpenSpec and agent homes, disable update
checks and telemetry, record exact generated paths, write neither Git
repository, copy no canary file into the target, and clean only proved owned
paths. After exact target approval, apply SHALL run supported OpenSpec `init`
or `update` directly in the unchanged target with the accepted custom,
skills-only generation configuration and the exact clean-source
`selectedTools` IDs. It SHALL isolate `XDG_CONFIG_HOME` and every applicable
agent home/configuration root, including `CODEX_HOME`, verify normal user
OpenSpec and agent files remain unchanged, and preserve generated `openspec-*`
workflow commands and permissions without rewriting or forking them.

The selected tools SHALL equal the exact `selectedTools` list in the clean
trusted source compatibility contract—currently Codex—and SHALL be bound in
both plan identities. Every selected tool SHALL already be behaviorally
supported through real repository-local discovery and public fresh-session
trials. Changing the selected subset requires a separately governed source
contract change before source-ready finalization; assessment SHALL NOT choose
from `supportedTools`. Unknown, empty, global-only, or unqualified tools SHALL
fail closed. The installer SHALL project all eight canonical `osgk-*` skills
into each approved repository-local selected-tool root, deduplicate shared
roots, compare every projected hash, and refuse any overwrite of an unrelated
or project-owned path.

#### Scenario: Source payload and generated integration are safe
- **WHEN** the exact source payload is regular and supported target setup produces only the approved selected-tool paths
- **THEN** target state contains unchanged generated `openspec-*` workflows and one verified projection of every `osgk-*` skill per deduplicated qualified root

#### Scenario: Generated setup or a path is unsafe
- **WHEN** setup needs a global-only or unqualified tool, generated shape drifts, user-global state changes, a source path escapes or links, or a destination collides
- **THEN** installation stops, records exact completed and remaining effects, and does not report success or weaken the approved boundary

#### Scenario: Shared selected-tool root is deduplicated
- **WHEN** more than one contract-selected tool resolves to the same qualified repository-local skill root
- **THEN** the installer writes and verifies one OSGK projection at that root
