## Accepted OpenSpec integration baseline

`adopt-openspec-1-8` completed and archived at
`openspec/changes/archive/2026-08-08-adopt-openspec-1-8/`, with completion
checkpoint `c5c653b`. The installation plan must consume these accepted facts:

- `.openspec-kit/config/openspec-compatibility.json` requires exact globally
  resolved `@fission-ai/openspec` 1.8.0 and records command, structured-output,
  schema, template, supported-tool, selected-tool, and repository-local root
  contracts.
- `.openspec-kit/bin/openspec-preflight.mjs` resolves the executable, requires
  exact version and accepted contracts, consumes Doctor, and admits only the
  next governed OpenSpec mutation boundary. Missing, wrong, shadowed, or
  incompatible runtime state stops with all known facts.
- The accepted architecture preserves generated bare `openspec` commands and
  permissions. It prohibits a private launcher, bundled runtime, product
  dependency, command rewrite, private/unexported initializer adapter,
  monkeypatch, self-update, and machine-wide default store.
- Codex and Pi passed real repository-local discovery and fresh-session
  workflow trials. Codex is the selected source/default tool; Pi is supported
  but its qualification required a stronger model/reasoning configuration.
- `.openspec-kit/config/openspec-generation/openspec/config.json` selects a
  custom, skills-only profile with Propose, Explore, New, Continue, Apply,
  Update, Fast Forward, Sync, Archive, and Verify.
- Supported setup runs with isolated `XDG_CONFIG_HOME` and applicable agent
  homes such as `CODEX_HOME`, because OpenSpec generation can otherwise read or
  clean user-global configuration and legacy agent files. An owned canary may
  validate generation, but its files are never copied into a real repository.
- Source generated `openspec-*` workflows are project-owned and excluded from
  distribution. The distributable payload is exactly `.openspec-kit/` and
  `.agents/skills/osgk-*/`.

The prior installation research about a project-private package, runtime
preparation, internal `InitCommand` adapter, visual selector, `core`/`both`,
projection-only replay, generated-command composition, and additive refresh is
superseded. It must not be used as implementation evidence.

## Exact global prerequisite help

Toolkit Sync does not install or configure OpenSpec. It first runs the accepted
preflight. When exact 1.8.0 is absent or incompatible, it reports the resolved
path, detected/required version, failed contracts, the official rerunnable exact
global package command, and the required retry, then returns control without
invoking npm or changing package, network, credential/proxy, cache, prefix,
executable, or other user-global state.

The owner establishes the prerequisite through separately governed environment
administration. A later Toolkit Sync invocation repeats complete preflight;
package-manager success does not establish admission. Implementation must
establish the displayed official command from current primary documentation,
but package-manager effects and rollback stay outside Toolkit Sync and target
plan identities. It must not use OpenSpec self-update, modify a product package,
claim continuous PATH binding, or treat external prerequisite administration as
target authority.

Primary accepted sources are:

- `.openspec-kit/docs/openspec-integration.md`;
- `openspec/specs/openspec-runtime-integration/spec.md`;
- `.openspec-kit/config/openspec-compatibility.json`;
- `.openspec-kit/config/openspec-generation/openspec/config.json`; and
- the archived adoption proposal, design, evidence, and Plan Review.

## Canonical repository identity

The source repository's sanitized identity is
`Domestic0641/openspec-governance-kit`. Source and target use one parser but
different policy: source identity is fixed; the target owner confirms whether
sanitized `Domestic0641/finance` may enter durable provenance.

Supported transports are credential-free HTTPS, GitHub's literal `git@` scp
form, and `ssh://git@github.com/` with literal `git`, default transport, and no
password, query, fragment, alias, or nondefault port. Other userinfo, tokens,
local roots, ambiguous multiple identities, unsupported hosts, and sensitive
components fail before display, hashing, evidence, or installed state. A
canonical remote identity is owner-trusted policy evidence, not cryptographic
proof of authorship.

## Qualified Finance target

Read-only qualification on 2026-08-06 established private
`Domestic0641/finance`:

- branch `main` at commit
  `45a7cca9c465b22f9cb423b652f9b215d9759edf`;
- local `main` synchronized with `origin/main` and clean Git status;
- 70 tracked files under three top-level project paths;
- real Finance project material and Python tooling; and
- no `.openspec-kit/`, `.agents/`, `.codex/`, `.pi/`, `.roadmap-kit/`,
  `openspec/`, `AGENTS.md`, `CLAUDE.md`, `.github/`, root `package.json`, or
  root `README.md` collision.

Qualification read Git identity/status, tracked path names, and exact
allowlisted collision paths. It did not read Finance records or product
contents. The commit, tree, clean status, selected-tool roots, and applicable
Git attributes/configuration must be rechecked before target planning and apply.

The target proves installation into a real clean non-Node project and tracked-
object preservation outside approved paths. It cannot prove preservation of
pre-existing CI, root instructions, OpenSpec state, product package metadata,
or agent skills because those surfaces were absent.

## Historical classifier evidence

Owner-authorized 2026-07-29 inspection remains bounded evidence for
recognizers and false-positive guards. It read Git identity/status and
allowlisted governance entry points, not product data.

- `finance-tracker` exposes direct Roadmap Kit 0.2.0 manifest/lock and related
  lifecycle identity; it is a recognized-legacy canary and roadmap item 10's
  separate legacy acceptance target.
- `dagster-etl` combines runtime metadata with legacy workflows and contains
  transient `.roadmap-kit/.tmp` fixtures that must be excluded.
- Former `openspec-roadmap-kit` source state and
  `meeting-recording-coverter` prove legacy recognition cannot depend on one
  old runtime directory.
- `openspec-roadmap-kit-maintenance` proves maintenance identity is distinct
  from a consumer eligible for migration.
- `meta-agent` proves generic agent instructions, roadmaps, OpenSpec state, or
  similar skill names cannot establish kit ownership.

Direct high-specificity predicates may establish identity alone: a complete
current install state with matching managed identity, a complete old manifest,
an old lock/inventory tying paths to the legacy lifecycle, or the distinct
maintenance marker. Generic surfaces require a defined correlation across at
least two categories. Unknown or conflicting evidence becomes `ambiguous`;
incomplete recognized identity becomes `damaged-or-partial`.

## Classifier and upgrade handoff boundary

The classifier contract supplies exact normalized values or hashes, path
allowlists, exclusions, stable reason codes, and precedence. Production logic
may not invent a sufficient threshold outside that contract. Git internals, dependencies, caches, ordinary transient ignored state, nested
fixtures, generated evidence, and product data are excluded. Ignored content is
blocking only when its path overlaps planned or governance-owned roots or can
affect Git/OpenSpec configuration, callbacks, or installation behavior; its
contents remain unread.

Only clean Finance-like state with no blocking match or collision may become
`clean-install`. Current, legacy, damaged, partial, ambiguous, dirty, or
colliding state remains read-only.

The item 10 handoff begins with content-free path/type/size/status inventory
across the full repository. It then presents repository-wide text search and
candidate-content inspection scope for explicit read approval. Agent judgment
may inspect plausible relationships only after that approval and must propose a
per-path preserve, replace, remove, merge, or unresolved disposition. Every
write requires later exact approval. Installation performs no upgrade read or
write.

## Canonical plans and public provenance

The earlier phrase “canonical SHA-256” was insufficient. The corrected contract
uses RFC 8785 canonical JSON for two unhashed payloads:

- execution payload binds the normalized local target root and exact private
  execution facts; and
- an independently allowlisted public payload excludes local roots, raw
  transports, credentials, temporary paths, command output, and execution-only
  state.

Each digest excludes both identity fields. Only after computing
`executionPlanId` and `publicPlanId` does the envelope include them. Set-like
arrays have defined order, operation arrays retain behavior order, and paths
use NFC-normalized UTF-8 POSIX form. Unpaired Unicode and normalization, case,
or filesystem equivalence ambiguity fail closed.

Installed state needs only canonical source/target identities and commits,
`publicPlanId`, exact runtime/compatibility identity and preflight summary,
payload roots, nine custom skill names, exact contract-selected tools and qualified
roots, generated setup result, managed block, validation, and the UTC
`assessedAt` timestamp already bound into the approved plans. A resolved local
OpenSpec executable path may remain as informational evidence, but later use or
upgrade always runs fresh preflight and never treats that old path as portable
identity or drift. Installed state is not an authority record or ownership
database.

## Supported setup and OSGK projection

Before accepted supported setup runs in a canary, Toolkit Sync presents an
exact contained temporary effect: source/runtime identity, owned root and creation marker, isolated generation settings and agent homes,
exact clean-source `selectedTools`, no-update/telemetry environment, expected
generated paths, validation, cleanup identity, and failure output. Assessment
Direction must cover it. The root is created atomically under an owned temporary
parent with an unpredictable name and recorded filesystem identity; cleanup
never follows links and refuses a changed identity or type. The helper writes
neither Git repository, copies no canary file, cleans only the unchanged root it
created, and stops on cleanup uncertainty.

After exact target approval, supported `init` or `update` runs directly in the
unchanged target with the accepted custom skills-only profile and the same
clean-source `selectedTools` list. The current list is Codex. Pi remains
supported but is not selectable during assessment; changing the list requires
a separately governed source-contract change before source-ready finalization.

Generated workflows remain upstream-owned project integration with unchanged
bare commands and permissions. The installer projects only the nine canonical
`osgk-*` skills from the trusted source commit into qualified repository-local
roots, deduplicates shared roots, and verifies hashes. Unknown, empty,
global-only, unqualified, changed-shape, or colliding destinations stop.

This direct supported route supersedes private selector capture, internal API
use, target-hidden replay, and byte rewriting. A later change to selected tools
must use separately qualified supported update or roadmap item 10; this change
adds no quick refresh path.

## Remaining implementation-time checks

- Reconfirm compatibility contract, generated profile/shape, selected/supported
  tools, source payload, managed block, and exact preflight behavior.
- Determine and document the official rerunnable global 1.8.0 package command,
  report it without execution, and prove no package/network/global state enters
  Toolkit Sync or either target plan identity.
- Prove canary Direction, creation identity, temporary path containment,
  no-update/telemetry environment, cleanup failure, and direct setup use the
  same exact contract-selected inputs, while normal user
  OpenSpec and agent files remain unchanged, generated command/permission shape
  is preserved, and shared selected roots are deduplicated.
- Recheck Finance identity, commit, tree, clean state, allowlisted collisions,
  selected roots, and Git callback/attribute controls under the same contained
  Git environment used from the first assessment command. Drift requires a new
  plan identity or stop.
- Keep historical canary reads within their prior governance-only scope;
  unavailable canaries are limitations, not passing evidence.
- Do not begin Finance product planning or implementation until the owner
  independently selects an outcome and installed Initiate, Plan Review, and
  Execute qualify it.

## Execution correction: isolated Finance Codex worktree

Owner Direction after source-ready checkpoint `21c075b` requires every Finance
write to occur in a dedicated linked worktree. The corrected plan uses
`/home/ubuntu/Dev/finance-codex-toolkit-installation` on branch
`codex/toolkit-installation`, based on exact qualified commit `45a7cca9`. This
adds explicit common-Git-directory registration and branch/ref effects but
keeps the installation outcome and roadmap relationship unchanged. Assessment
must prove path, branch, and registration absence; bind both roots and the
common Git directory; prove the primary checkout unchanged; and retain the
worktree for the later separately authorized Finance lifecycle. Cleanup,
pruning, relocation, checkout switching, and branch deletion remain outside
installation authority.
