## Context

The repository distributes two human-auditable roots: `.agents/skills/` and
`.openspec-kit/`. The accepted custom inventory now contains eight unprefixed
skills. This change renames them with the `osgk-` prefix and adds
`osgk-toolkit-sync` as the ninth. The current lifecycle skills also compose
upstream `openspec-*` skills, but those generated skills are outside the source
payload. A consumer therefore needs both the custom payload and version-
matched upstream integration before it can exercise the installed lifecycle.

The preserved plan predated the accepted intake and review architecture and
hard-coded OpenSpec 1.6.0. Current primary evidence and local package
inspection establish OpenSpec 1.8.0, Node.js 20.19.0 or newer, an interactive
supported-tool selector, `init --tools <comma-separated IDs>` for deterministic
replay, per-tool skill locations including shared `.agents/skills`, and
telemetry and update-check controls. OpenSpec and coding-agent behavior is
version-sensitive, so the locked version, selected tool IDs, and generated
output are reviewed together.

The owner selected the private `Domestic0641/finance` repository. Read-only
qualification on 2026-08-06 established clean `main` commit
`45a7cca9c465b22f9cb423b652f9b215d9759edf`, synchronized with `origin/main`,
with 70 tracked files and no `.openspec-kit/`, `.agents/`, `.codex/`,
`.roadmap-kit/`, `openspec/`, root agent instruction, CI, root package, or root
README collision. Qualification read only Git metadata, path names, and
allowlisted governance surfaces; finance contents were not read.

Roadmap Develop checkpoint `a336084` makes `finance` the installation and
normal-upgrade target, leaves item 8 Proposed until this plan is corrected and
reviewed, and defers installation writes until Execute presents an exact plan.

## User experience

The owner gives one source-clone prompt and selects a target repository. The
supporting workflow prepares its private OpenSpec runtime when needed, assesses
the target without changing it, and opens the pinned OpenSpec installer's
interactive tool selector in an owned temporary projection. The owner chooses
the coding agents through that upstream interface. Assessment then shows one
combined plan for the OSGK payload, private runtime, project-owned OpenSpec
initialization, every selected tool location, validation, and checkpoint.

After approval, apply replays the recorded tool IDs in a new disposable
projection, verifies the exact composed output, and lets the narrow helper copy
only those approved bytes into the project. A later request to configure
another coding agent reopens the same selector only with the exact trusted
source and a clean valid current installation, then adds only approved new
collision-free repository integrations. Legacy, damaged, partial, dirty,
drifted, or ambiguous installations stop for the future upgrade workflow.

## Goals / Non-Goals

**Goals:**

- Assess one trusted source and one clean real target without writing.
- Make every write, ignored runtime effect, network origin, validation,
  checkpoint, and recovery choice explicit before approval.
- Install the nine `osgk-*` skills, kit payload, private OpenSpec runtime,
  project-owned upstream OpenSpec integration for every owner-selected
  qualified repository-local coding agent, and managed block without changing
  product work or user-global state.
- Reuse OpenSpec's interactive selector and provide an additive current-install
  refresh when the owner begins using another supported coding agent.
- Use deterministic source trust, classification, plan serialization,
  preservation proof, and drift checks to authorize writes.
- Produce one recoverable linked source/target proof and exercise a genuine
  installed automatic lifecycle in `finance`.

**Non-Goals:**

- Legacy migration, kit-version upgrade, damaged-state repair, arbitrary
  merging, removal of prior agent integrations, or a compatibility matrix.
- Product-package changes, bundled Node, global OpenSpec/npm installation or
  configuration, release/tag automation, push, or publication.
- Reading or hashing finance contents for preservation proof.
- A controller, ownership database, per-file installed inventory, hidden plan
  store, custom OpenSpec artifact engine, or replacement for upstream skills.

## Decisions

### Use one supporting skill and one deterministic helper

`.agents/skills/osgk-toolkit-sync/SKILL.md` owns owner interaction, Governance
declarations, source acquisition, assessment explanation, approval stops,
checkpoint coordination, and recovery routing. It enters no lifecycle phase.

`.openspec-kit/bin/toolkit-sync.mjs` owns canonical paths, source/target Git
identity, remote sanitization, payload enumeration, classifier evaluation,
canonical plan encoding, drift detection, bounded file operations, runtime
installation, staged upstream initialization, validation, and structured
results. It never stages, commits, pushes, publishes, accepts, or cleans a
failure automatically.

This separation keeps judgment inspectable and deterministic mechanics out of
prose. A general controller remains unnecessary.

### Trust one canonical source identity and redact transport details

One parser reduces both source and target transports to a canonical GitHub
`owner/repository` identity. It accepts credential-free HTTPS, GitHub's exact
`git@github.com:owner/repository` form, and
`ssh://git@github.com/owner/repository` with literal `git`, default transport,
and no password, query, fragment, alias, or nondefault port. Other userinfo,
tokens, local-path remotes, ambiguous multiple identities, and unsupported
hosts fail before display, hashing, evidence, or installed state.

The source role requires `Domestic0641/openspec-governance-kit`. The target
role requires the owner to confirm that sanitized `Domestic0641/finance` may
appear in both repositories' durable evidence. Raw transports and local roots
remain execution-private. Tests exercise both roles from the same parser so
target privacy cannot lag source trust.

Assessment binds the source commit and Git tree. Execute later finalizes the
source implementation checkpoint before any target result depends on it.
Repository identity is owner-trusted policy, not a claim that an arbitrary Git
remote authenticates authorship.

### Make classification data-driven and fail closed

Add `.openspec-kit/config/toolkit-fingerprints.json` with schema
`governance-fingerprint/v1`. Each predicate contains:

- stable ID and exact allowlisted relative path;
- evidence type, such as marker value, JSON field, normalized line, or skill
  metadata identity;
- exact comparison value or hash and normalization rule;
- exclusions and whether the predicate is direct or correlated;
- correlation group, required distinct categories, and reason code; and
- malformed, conflict, and class effect.

Production and tests load the same file. The helper applies this precedence:

1. unsafe path, ownership collision, or contradictory valid identities ->
   `ambiguous`;
2. partial or malformed current/legacy identity -> `damaged-or-partial`;
3. one complete current identity -> `current-installation`;
4. one direct legacy rule or complete multi-category correlation ->
   `recognized-legacy`;
5. clean Git state plus no blocking match/collision -> `clean-install`;
6. anything else -> `ambiguous`.

The corpus covers the historical maintenance, former-adopter, no-runtime
legacy, generic-governance, partial, transient, and clean observations already
authorized in `research.md`. It is intentionally smaller than a fixture
ecosystem.

### Bootstrap the private runtime before write-free target assessment

A fresh source clone has tracked runtime metadata but no ignored dependencies.
Before assessment can stage upstream OpenSpec output, the helper performs a
read-only preparation inspection and the skill presents an exact preliminary
effect: source commit, lock and integrity, configured registry origins,
ignored source runtime/home/config/cache paths, owned temporary paths,
environment controls, validation, cleanup identity, and failure output.

Only exact owner Direction permits this preparation. The helper rechecks the
inputs, writes no target, and creates only approved ignored source paths and
owned temporary paths. Assessment later uses the validated runtime, creates an
owned temporary staging projection, and removes only temporary paths whose
creation identity it can prove. A cleanup uncertainty is reported and stops;
it is never broadened into destructive authority. This preserves one source
prompt while making its two permission stops explicit.

### Use two canonical plan identities

Assessment emits `toolkit-installation-execution-payload/v1`. The execution payload
contains the exact local target root required to prevent applying to a
different checkout. The public projection removes local roots, raw remotes,
credentials, temporary paths, and other execution-private fields.

The helper derives an independently named allowlisted
`toolkit-installation-public-payload/v1` from the unhashed execution payload.
Both use RFC 8785 JSON Canonicalization Scheme UTF-8 bytes without either
digest field. SHA-256 produces `executionPlanId` and `publicPlanId`; only then
does `toolkit-installation-plan/v1` envelope the payloads and identities.

Object ordering follows RFC 8785. Set-like arrays sort by stable ID or NFC
UTF-8 normalized POSIX relative path; ordered operations retain execution
order. Local roots use a canonical file-URL form. Volatile timestamps, process
data, command output, unpaired Unicode, and strings or paths that collide under
normalization, case folding, or either participating filesystem are excluded
or rejected as specified by the schema.

Apply recomputes and compares both identities plus the exact runtime target
root. Approval displays both. Only the public projection and `publicPlanId`
may enter committed target state or source evidence.

### Require a clean target and prove preservation with Git objects

The installation route supports only a clean target at assessment and apply.
This matches the roadmap's demonstrably clean boundary and removes the old
unrelated-dirt ambiguity.

The helper records the target repository identity, branch, commit, tree, and
clean status. It enumerates exact planned operations and checks every tracked
path outside them retains its Git object identity. After apply it inspects the
scoped diff and staged set. It neither reads nor hashes product contents merely
to make a broad byte-preservation claim.

An existing root `AGENTS.md` is an allowlisted governance surface. If present
and compatible, the plan binds its Git blob plus the exact composed-output hash.
Untracked content, any dirt, delivered-skill collision, marker ambiguity, or
unprovable ownership blocks installation. The selected `finance` target has no
such surface, so the real case creates the canonical block as a new file.

### Contain the OpenSpec runtime and npm effects

Add an exact OpenSpec 1.8.0 package and lock below
`.openspec-kit/runtime/`. The reviewed npm artifact requires Node.js 20.19.0 or
newer. The helper requires Node, npm, and Git and uses the lockfile's integrity
and registry URLs.

Runtime installation uses `npm ci --ignore-scripts --no-audit --no-fund` with
the exact lock and explicit configured registry origins. Every child receives
an environment built from an allowlist: inherited npm/token/authentication,
credential-helper, certificate, and proxy settings are removed; user/global
npm config files are explicit and empty; prefix, home, config, cache, and
temporary paths live below approved ignored `.openspec-kit/runtime/`
locations. A required credential or proxy is a new effect and stops rather
than being inherited silently. The private launcher always sets:

- `OPENSPEC_TELEMETRY=0`;
- `OPENSPEC_NO_UPDATE_CHECK=1`;
- `DO_NOT_TRACK=1`; and
- project-private HOME, USERPROFILE, XDG, npm config/cache/prefix, TMPDIR, TMP,
  and TEMP locations.

The launcher invokes the locked package entry directly. Tests compare the
normal user home/config tree before and after. The helper rejects non-HTTPS
lock URLs and declared resolved URLs outside the approved allowlist before
invoking npm. npm can still own process-level transport on platforms
without egress enforcement, so evidence distinguishes configured and
lock-declared origins, actually observed destinations when available, and the
remaining redirect/egress limitation. It never infers that configuration
alone proves every connection. Product packages and global installations
remain untouched.

### Generate upstream skills through the pinned OpenSpec installer

Custom skills require upstream `openspec-propose`, `openspec-apply-change`,
`openspec-update-change`, `openspec-verify-change`, synchronization, and
archive workflows. Copying the source repository's `.codex/skills` would
couple consumers to source-generated maintenance state and can drift from the
installed runtime.

Instead, after the separate source-runtime preparation gate, assessment creates
an owned isolated staging projection of the exact post-kit/pre-init target and
invokes the pinned private runtime's interactive `init` path with the contained
environment. The owner uses OpenSpec's visual terminal selector. The helper
uses a version-bound adapter around the pinned exported `InitCommand`: it calls
the real interactive selection method, records that method's exact returned
IDs in memory, and lets the same command finish in the projection. The adapter
also binds the pinned tool metadata table, explicit `core` profile, explicit
`both` delivery mode, shared-root reconciliation, `.openspec-target` markers,
and every generated path. It rejects an empty selection, an ID not returned by
the selector, a global-only destination, a destination requiring unapproved
user configuration, or any tool whose repository-local discovery contract has
not been proved from current primary evidence. This version-specific internal
adapter is tested against OpenSpec 1.8.0 and fails closed after any pin or
export-shape change.

The helper then deterministically composes the generated UTF-8 skill and
command files so every executable bare `openspec` invocation uses
`node .openspec-kit/bin/openspec.mjs`. The transformation operates only on the
pinned generation manifest and exact recognized command-token forms, records
before/after hashes, and rejects unrecognized, ambiguous, or remaining bare
invocations. These files are recorded as OSGK-composed upstream-derived
integration rather than pristine upstream-owned bytes. The helper projects the
nine source-canonical `osgk-*` skills into each qualified repository skill root
and compares their hashes before and after staging.

The approval plan presents kit installation and project-owned OpenSpec
initialization as separate named effects and binds the selected tool IDs and
every destination. One owner Direction may opt into both only by naming both
plan sections and identities. Immediately before writing, apply rebuilds the
approved pre-initialization governance projection, invokes the adapter there
noninteractively with the recorded comma-separated IDs, applies the same
private-command composition, and compares every byte and operation with the
approved plan. Only the contained helper then copies approved regular bytes to
the unchanged real target. The upstream process never receives the target path
or target-write authority. Any output, custom-skill, or target drift refuses
before the first target write.
Without the initialization opt-in, the kit may be installed but cannot satisfy
this change's real lifecycle proof.

This delegates upstream generation without silently broadening distribution
or reimplementing OpenSpec.

### Add coding-agent integrations without upgrading the kit

`osgk-toolkit-sync` exposes one additive tool-configuration route for a valid
`current-installation`. It requires a clean target worktree and index and an
exact clean trusted source checkout at the source repository identity and
commit recorded by installed state. It derives OSGK bytes only from that
checkout, then validates the successful install state, current managed block,
pinned runtime, existing selected tool set, and every existing OSGK and
upstream-derived integration before opening the same pinned interactive
OpenSpec selector through the version-bound adapter in an owned temporary
projection. The new selection is the union of prior and newly selected tool
IDs; omission never means removal.

Assessment permits only previously absent, collision-free repository-local
destinations, deduplicates roots shared by multiple agents, recomputes both
plan identities, and stops for exact approval. Apply rebuilds and verifies the
projection, adds only the previewed composed upstream and `osgk-*` files,
validates all prior integrations remain byte-identical, and writes the expanded
selected-tool set to public installed state last. It cannot refresh an existing
integration, change the kit or OpenSpec version, remove an integration, repair
drift, migrate legacy state, or write product files. Missing/untrusted source,
target dirt, a destination collision, or any invalid current identity writes
nothing and routes to upgrade.

The root managed block documents the private command and ownership boundary,
but it is not treated as a universal command interceptor. Custom skills invoke
the private launcher explicitly, and every copied upstream-derived workflow is
composed and verified as described above. This makes runtime routing portable
across qualified selected agents instead of assuming that each agent reads or
enforces root `AGENTS.md`. Source checks inspect every generated command
occurrence, and fresh runs in distinct supported integration modes prove both
discovery and private invocation in practice.

### Write minimal public installed state last

After payload, runtime, upstream integration, marker, links, preservation,
plan identity, and diff validation pass, write
`.openspec-kit/install-state.json` last. Its allowlist is:

- schema and successful result;
- canonical source and target repository identities and commits;
- `publicPlanId`;
- OpenSpec package/version, selector-adapter identity, explicit profile and
  delivery mode, approved configured registry origins, and the recorded egress-
  observation limitation;
- payload roots, nine `osgk-*` skill names, upstream-derived skill names,
  managed block identity, selected OpenSpec tool IDs and qualification results,
  and deduplicated repository skill roots;
- project-owned initialization result;
- validation summary and timestamp.

It excludes local paths, raw remotes, credentials, private plan fields,
product hashes, per-file ownership, compatibility claims, and authority.

### Use linked immutable checkpoints and explicit correction recovery

The source/target sequence is:

1. Implement and validate all source behavior and deterministic evidence.
2. Finalize an immutable source-ready `execute:` checkpoint before target
   assessment uses it.
3. Assess the unchanged finance target from that checkpoint and present the
   complete target plan.
4. After exact approval, apply, validate, and create one explicit-path target
   installation checkpoint containing the approved tracked paths under the
   plan's callback-free Git configuration. Ignored runtime state remains
   identified but uncommitted.
5. Resume source Execute in a linked successor, record the target baseline,
   target checkpoint, `publicPlanId`, lifecycle result, and limitations, then
   return the completed delivery to automatic Change Review.

The target never depends on an amendable source commit. If review later finds
a source defect that invalidates the target, correction creates a new source
checkpoint. Reusing the target requires separate exact destructive authority
to revert the known target checkpoint and remove only verified ignored runtime
roots, then prove the original clean baseline before reassessment. Otherwise
the target evidence remains explicitly invalid. This is a pre-acceptance
correction path, not general upgrade.

Target assessment binds applicable repository attributes and local Git
configuration without reading product content. Before staging, the skill uses
owned empty global Git config and attributes file with system config/attributes
disabled, rejects local include directives, inspects repository and
`.git/info` attributes applicable to planned paths, uses an owned empty hooks
path, disables signing, pagers, editors, filesystem monitors and automatic
maintenance, and rejects any filter, text/EOL transform,
`working-tree-encoding`, `ident`, or other attribute that can transform a
planned path. It stages exact paths only, compares index blobs with planned
unfiltered bytes, commits with the same contained configuration, and verifies
the parent, tree, path set, and absence of post-commit mutation. A callback or
configuration it cannot disable or prove irrelevant blocks checkpointing and
is included by stable key and reason, without sensitive values, in the approval
and failure records.

### Prove a genuine installed lifecycle without implicit acceptance

After installation and separately approved upstream initialization, prove
discovery and direct private invocation in distinct selected qualified
integration modes, then start one selected coding agent in `finance` and stop
until the owner selects and authorizes one legitimate target outcome. That
Direction enters installed Change
Initiate; its stable plan and a later exact Direction independently gate
installed Change Execute. Installation authority never supplies either. Use
only the selected outcome and exact scope, then record skill discovery, root
instruction loading, automatic Plan Review, Execute, and automatic Change
Review. Stop before human acceptance and completion unless separately
directed. If no suitable outcome is authorized, report the lifecycle proof as
incomplete rather than inventing work.

This satisfies the accepted installed-project proof delegated by the review
architecture. A read-only skill invocation alone is insufficient.

### Preserve a full-repository, judgment-led upgrade handoff

The clean installer does not decide a legacy migration. When it detects
current drift, legacy, damaged, partial, or ambiguous governance, its handoff
states that the future upgrade must sweep the full repository before proposing
writes. The first stage inventories tracked, untracked, and relevant ignored
path names, types, sizes, and Git status across the complete repository and
identifies binary, generated, dependency, cache, and data surfaces without
opening their contents or treating them as kit-owned by location alone. It
then presents the proposed repository-wide text-search patterns, exclusions,
candidate-content inspection scope, and privacy limitations for explicit owner
read approval.

Only after that approval may the future upgrade search regular text for
OpenSpec, OSGK, Roadmap Kit, agent, wrapper, command, instruction, CI, script,
package, documentation, and managed-marker relationships; inspect plausible
candidate contents; and follow references that expand the set. Agent judgment
then proposes a per-path disposition: preserve, replace as proven kit-owned,
merge, migrate or rename, leave untouched, or request a specific decision.
Ordinary product or sensitive data content remains unopened unless it is
within the approved inspection scope. Uncertainty stays visible. The owner
approves the complete proposed write and preservation set before any upgrade
mutation. This change records that roadmap-aligned handoff but implements no
upgrade read or write.

## Documentation Plan

### Install and initialize from one source prompt

- **Scope element:** Source acquisition, preliminary runtime preparation,
  assessment, upstream visual tool selection, two target-plan approval
  sections, installation, additive coding-agent refresh, project-owned OpenSpec
  initialization, callback-free checkpoints, recovery, and the separately
  authorized first lifecycle.
- **Audience and lasting need:** Project owners need one safe entry point;
  agents need exact decisions, effects, and stops.
- **Document and location:** Add the complete procedure at
  `.openspec-kit/docs/toolkit-installation.md`; keep executable agent routing
  in `.agents/skills/osgk-toolkit-sync/SKILL.md`.
- **Action:** `ADD`.
- **References to update:** `.openspec-kit/README.md` and `docs/README.md`.
- **Proof:** Documentation-neighborhood inspection, consequential fresh-reader
  check, link validation, finance use, and Human Acceptance 1-3.

### Private runtime and upstream composition

- **Scope element:** OpenSpec 1.8.0 lock, fresh-clone bootstrap, project-private
  environment, telemetry/update/configured-network controls and limitations,
  private launcher, upstream skill generation, and ownership boundary.
- **Audience and lasting need:** Installed agents and maintainers must invoke
  the right CLI and distinguish custom, upstream, and project-owned content.
- **Document and location:** Explain the complete contract in the installation
  guide; put the essential private-launcher rule in the managed agent block;
  update all CLI-consuming custom skills and `.openspec-kit/README.md`.
- **Action:** `UPDATE`.
- **References to update:** Synchronized root managed block and every custom
  skill that invokes or delegates OpenSpec.
- **Proof:** Root/template parity, bare-CLI search, exact version/environment
  observation, generated-token composition fixtures, multi-tool upstream/OSGK
  hash checks, distinct agent-mode private invocation, trusted-source additive
  tool refresh, and a fresh installed run.

### Coding-agent selection and later refresh

- **Scope element:** Upstream visual selector, version-bound exact-ID capture,
  qualified repository-local tool roots, explicit generation mode, projection-
  only deterministic replay, private-command composition, trusted-source clean-
  target additive refresh, and refusal of invalid or global-effect state.
- **Audience and lasting need:** Project owners need to choose agents through a
  familiar interface and add another agent later without upgrading or
  reinstalling the kit.
- **Document and location:** Installation guide and `osgk-toolkit-sync` skill.
- **Action:** `ADD`.
- **References to update:** Kit README, managed block, installed-state schema,
  approval output, and evidence mapping.
- **Proof:** Interactive adapter observation, projection replay byte parity,
  adapter-drift/global-target refusal, multi-agent discovery fixtures, shared-
  root deduplication, private CLI invocation in distinct integration modes, and
  a real trusted-source additive refresh after the finance installation.

### Classifier, plan identity, provenance, and recovery reference

- **Scope element:** Class/reason codes, separate unhashed plan payloads and
  digest envelope, shared source/target identity and redaction, public installed
  state, linked callback-free checkpoints, partial failure, and exact
  pre-acceptance recovery.
- **Audience and lasting need:** Owners and maintainers need to interpret a
  refusal, approve safely, audit provenance, and choose recovery.
- **Document and location:** Installation guide with machine-readable schemas
  beside helper configuration under `.openspec-kit/`.
- **Action:** `ADD`.
- **References to update:** Toolkit Sync skill, tests, and evidence mappings.
- **Proof:** Shared-corpus tests, canonical serialization fixtures,
  credential-redaction tests, failure injection, and fresh-reader check.

### Upgrade handoff

- **Scope element:** Full-repository candidate sweep, judgment-led per-path
  dispositions, uncertainty, and exact owner approval before future migration.
- **Audience and lasting need:** Owners and the future upgrade workflow need to
  understand why legacy or damaged state is refused and what the later
  assessment must inspect.
- **Document and location:** Installation guide's refusal and upgrade-handoff
  section; detailed upgrade mechanics remain with `add-toolkit-upgrade`.
- **Action:** `ADD`.
- **References to update:** Classifier reason output and roadmap trace.
- **Proof:** Fresh-reader check and handoff fixtures for current drift, legacy,
  damaged, partial, and ambiguous states.

### Source orientation and accepted behavior

- **Scope element:** Discovery of installation documentation and the new and
  modified capability contracts.
- **Audience and lasting need:** Source maintainers and reviewers need one
  indexed path to the guide and archive-applicable specifications.
- **Document and location:** Update `docs/README.md`; synchronize accepted
  behavior later from this change's two delta specifications.
- **Action:** `UPDATE`.
- **References to update:** Kit README and evidence map.
- **Proof:** Link resolution, strict OpenSpec validation, direct delta
  comparison, and documentation-neighborhood check.

### Finance product work

- **Scope element:** Finance code, data, ledgers, documentation, and any other
  product-owned content.
- **Audience and lasting need:** Finance users continue to rely on it unchanged.
- **Document and location:** Existing project-owned target surfaces.
- **Action:** `NONE`.
- **Reason:** Installation owns only the exact approved kit, upstream OpenSpec,
  agent block, runtime, and checkpoint paths.
- **Proof:** Git object/tree, clean-status, scoped-diff, and staging evidence
  without reading product contents.

## Implementation and Evidence Boundaries

Source implementation may change only the paths named by the corrected tasks:
the nine renamed `osgk-*` skill directories and Toolkit Sync helper/config/
runtime/docs; the managed template/root copy and kit README needed for private
runtime and multi-tool composition; focused maintenance tests; `docs/README.md`;
and this change's execution records. It may not change accepted specifications
until completion.

Target reads remain Git metadata, path names, allowlisted governance surfaces,
and only Git attributes/configuration needed to prove callback-free staging and
checkpointing. Target writes remain unavailable until Execute presents and
receives exact Direction for the unchanged plan. No current Direction
authorizes source-runtime preparation, installation, upstream initialization,
staging, checkpoint, recovery, a finance lifecycle outcome, or finance-content
mutation.

Minimum evidence dependencies are the finalized source commit, canonical
remote identity, distribution declaration and tracked payload, classifier
contract, managed-block template, runtime lock and npm metadata, OpenSpec 1.8.0
behavior, accepted governance and distribution specifications, target commit
and clean status, and the exact plan identities. Drift repeats only affected
checks; any bound plan drift invalidates target approval.

## Risks / Trade-offs

- **A credential-bearing source or target leaks into output or state** -> use
  one parser for supported transport forms, reject sensitive/ambiguous
  components, require target disclosure confirmation, and use canonical
  repository identity everywhere durable.
- **Classifier logic diverges from tests** -> one versioned data contract drives
  both; conflicts and unknowns fail closed.
- **Canonical hashes vary by platform or become self-referential** -> separate
  unhashed payload schemas and envelope, RFC 8785 encoding, NFC POSIX relative
  paths, defined array order, canonical local file URLs, and collision rejection
  retain exact local-root binding without feeding identities into themselves.
- **Fresh-clone assessment hides runtime effects** -> stop first on a contained
  source-preparation effect and keep its permission separate from target
  assessment and apply.
- **npm or OpenSpec writes outside approved paths or uses inherited secrets**
  -> construct an allowlisted child environment, reject proxy/credential
  dependencies, redirect home/config/cache/temp paths, disable lifecycle
  extras, telemetry, and update checks, and compare normal user state before
  and after. Report configured and observed network boundaries without claiming
  unavailable process-level enforcement.
- **Git checkpoint invokes project or user callbacks** -> bind attributes and
  local config, disable hooks/signing/maintenance/monitors, reject transforming
  filters, and verify exact index blobs, parent, tree, and path set.
- **Upstream init overwrites custom skills or target files** -> run it only in
  owned projections, enumerate and compose output, bind exact bytes, compare
  all hashes, and let only the helper copy approved regular files.
- **Interactive and replayed tool selections diverge** -> bind normalized tool
  IDs captured from the pinned interactive method and staged outputs in both
  plan identities, replay the exact set in a new projection, deduplicate shared
  roots, and refuse adapter or output drift.
- **Agent refresh becomes an implicit upgrade or removal** -> require a valid
  current install, exact trusted source, clean target, same pinned versions,
  and collision-free new repository roots; union prior and selected tool IDs,
  add only approved paths, and route dirt, drift, repair, removal, or version
  change to upgrade.
- **A legacy upgrade misses a modified wrapper or unexpected integration** ->
  require a complete metadata inventory, explicit read approval before text
  search and candidate inspection, transitive agent judgment, visible
  uncertainty, and owner approval for every proposed disposition.
- **Source review invalidates an installed target** -> immutable source-ready
  checkpoint, linked evidence successor, and exact owner-approved revert/
  cleanup/reinstall route; never amend the depended-on source commit.
- **Ignored runtime remains after Git revert** -> identify exact ignored roots
  in plan and failure output; remove them only under separate destructive
  Direction after containment and baseline verification.
- **Clean-target proof overstates privacy** -> use Git objects and scoped
  operations, not finance-content scans; report absent-surface limitations.
- **Installed lifecycle example expands into product work** -> stop for a
  separately owner-selected target outcome, let installed Initiate and Execute
  qualify their own scopes, and stop before acceptance or completion.

## Migration Plan

1. Requalify the accepted architecture, source inventory, OpenSpec 1.8.0/npm
   contract, canonical remote, and clean finance target.
2. Add the shared repository parser, runtime-preparation gate, runtime lock,
   private launcher, allowlisted environment, classifier contract, unhashed
   plan payloads/digest envelope, and focused tests.
3. Add assessment/apply mechanics, the version-bound upstream selector adapter,
   projection-only deterministic replay, private-command composition, qualified
   multi-tool OSGK projection, trusted-source additive tool refresh,
   provenance, validation, failure reporting, and exact recovery planning.
4. Rename the existing skills with `osgk-`, add `osgk-toolkit-sync`, update
   CLI-consuming custom skills, the managed block, kit README, installation
   guide, and source documentation index.
5. Run source tests, archive-applicability comparison, runtime/network/global-
   state checks, and documentation checks; finalize a source-ready checkpoint.
6. From a fresh clone, stop for source-runtime preparation if needed; then
   reassess finance, present both named target effects, callback-free Git
   procedure and exact plan identities, and stop for Direction.
7. After approval, rebuild and verify the composed upstream projection, copy
   only approved bytes for the selected agents through the helper, validate,
   and create the callback-free explicit target checkpoint.
8. From the trusted source and clean target, exercise one collision-free
   additive coding-agent refresh through the pinned selector and exact approval
   without changing kit versions or prior integrations.
9. Stop for one separate owner-selected finance outcome, run its independently
   authorized fresh-session lifecycle, create the linked source evidence
   checkpoint, and return automatically to Change Review.

Source rollback uses an ordinary revert before another repository depends on
the source checkpoint. Target rollback or cleanup is never automatic and
requires exact path authority as described above.

## Open Questions

None. The current plan fixes the trusted source, qualified target, runtime
version, upstream composition, classifier and serializer contracts,
permissions, checkpoint sequence, recovery boundary, and required proof.
Implementation must stop for Change Update if current primary evidence changes
any of those decisions before delivery.
