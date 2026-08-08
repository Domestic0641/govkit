## Context

See `proposal.md` for motivation and scope. OpenSpec 1.8 adoption is complete
at `c5c653b`. The accepted source now has eight canonical `osgk-*` skills,
ten generated `openspec-*` workflows, a namespace-filtered two-entry payload,
an exact-version compatibility preflight, a prescribed supported/selected-tool
contract, and isolated supported generation configuration.

The owner-selected target remains private `Domestic0641/finance` at qualified
clean commit `45a7cca9c465b22f9cb423b652f9b215d9759edf`. Qualification read Git metadata,
tracked path names, and allowlisted governance collision surfaces, not Finance
content. The target has no kit, OpenSpec, root agent instruction, CI, or root
package collision. Those absent surfaces are limitations, not preservation
proof.

The previous installation plan predated accepted adoption. Its private runtime,
launcher, internal `InitCommand` adapter, interactive selector, command rewrite,
source skill rename, and additive refresh are superseded. The corrected plan
uses the accepted global runtime and supported generation architecture while
retaining the clean-target classifier, exact plans, preservation, provenance,
recovery, and real-target proof.

## Goals / Non-Goals

**Goals:**

- Assess one trusted source and one clean target without repository mutation.
- Make global prerequisite, target writes, supported OpenSpec setup, validation,
  checkpoint, recovery, and later Finance lifecycle authority explicit.
- Install the exact namespace payload, managed block, generated upstream
  integration, and verified OSGK projections without changing product work.
- Bind every write to deterministic plans and preserve one recoverable linked
  source/target proof.
- Refuse non-clean governance and provide only the separately governed upgrade
  handoff.

**Non-Goals:**

- Source OpenSpec adoption, runtime version selection, private runtime
  packaging, command rewriting, private initializer APIs, or custom tool
  selectors.
- Same-version add-agent refresh, integration removal, upgrade, repair, or
  legacy migration.
- Product package changes, bundled Node, OpenSpec self-update, machine-wide
  default stores, release, push, publication, or deployment.
- Reading or hashing Finance contents merely to prove preservation.
- A controller, lifecycle database, per-file ownership ledger, generic package
  manager, or replacement for supported OpenSpec setup.

## Decisions

### Use one supporting skill and one deterministic helper

`.agents/skills/osgk-toolkit-sync/SKILL.md` owns owner interaction,
Governance declarations, plan explanation, retained approval stops, target
checkpoint coordination, linked evidence, and recovery routing. It enters no
lifecycle phase.

`.openspec-kit/bin/toolkit-sync.mjs` owns deterministic repository identity,
Git state, payload enumeration, classifier evaluation, canonical plan
encoding, path containment, drift checks, bounded copies, supported setup
orchestration, validation, preservation evidence, and structured failure
results. It never grants authority, stages, commits, pushes, publishes, accepts,
or cleans a failure automatically.

This split keeps judgment in the workflow and deterministic mechanics in one
narrow implementation. A controller or hidden state service adds no value.

### Trust one canonical source identity and sanitize both repositories

One parser reduces source and target transports to a canonical GitHub
`owner/repository` identity. It accepts credential-free HTTPS, GitHub's exact
`git@github.com:owner/repository` form, and
`ssh://git@github.com/owner/repository` with literal `git`, default transport,
and no password, query, fragment, alias, or nondefault port. Sensitive,
unsupported, local-path, multiple-identity, or ambiguous transports fail before
display, hashing, evidence, or installed state.

The source role requires `Domestic0641/openspec-governance-kit`. The target role
requires owner confirmation that sanitized `Domestic0641/finance` may enter
both repositories' durable evidence. Raw transports and local roots remain
execution-private. Assessment binds clean source and target commits and trees;
remote identity is policy evidence, not cryptographic authorship proof.

### Make classification data-driven and fail closed

`.openspec-kit/config/toolkit-fingerprints.json` uses schema
`governance-fingerprint/v1`. Each predicate records stable ID, exact allowlisted
path, evidence type and comparison, exclusion, direct or correlated role,
reason code, malformed behavior, and class effect. Production and tests load
the same contract.

Precedence is:

1. unsafe path or conflicting ownership -> `ambiguous`;
2. incomplete current or legacy identity -> `damaged-or-partial`;
3. one complete current identity -> `current-installation`;
4. one direct legacy rule or complete multi-category correlation ->
   `recognized-legacy`;
5. clean Git state with no blocking match or collision -> `clean-install`;
6. anything else -> `ambiguous`.

The classifier reads only Git metadata and allowlisted governance surfaces and
excludes Git internals, dependencies, caches, generated evidence, nested
fixtures, ordinary ignored transient paths, and product data. Ignored content
blocks only when its path overlaps a planned or governance-owned root or can
affect Git/OpenSpec configuration, callbacks, or installation behavior. Only
`clean-install` may produce an approval-eligible installation plan. All other
classes write nothing and route to the roadmap item 10 upgrade assessment.

### Use two canonical plan identities

Assessment emits unhashed `toolkit-installation-execution-payload/v1`. It binds
the local target root, sanitized identities, commits and trees, classifier,
exact operations, runtime contract and preflight, supported selected tools,
qualified deduplicated roots, managed block, setup effects, validation,
checkpoint inputs, recovery, and one UTC `assessedAt` value fixed before the
plans are presented. `assessedAt` is the installed-state timestamp; apply does
not invent a later time-dependent target byte.

The helper derives an independently allowlisted
`toolkit-installation-public-payload/v1` with the same `assessedAt` and without
local roots, raw transports, credentials, temporary paths, command output, or
execution-only fields. RFC
8785 canonical UTF-8 encoding and SHA-256 produce `executionPlanId` and
`publicPlanId` from the two unhashed payloads. Only afterward does
`toolkit-installation-plan/v1` envelope them.

Object keys follow RFC 8785. Set-like arrays sort by stable ID or
NFC-normalized POSIX relative path; operation arrays preserve behavior order.
Local roots use one canonical file-URL form. Unpaired Unicode,
normalization/case/filesystem collisions, alternate separators, and ambiguous
equivalence fail closed. Apply recomputes both identities and resolves the same
runtime target root. Only the public payload and ID may be committed.

### Treat exact global OpenSpec as a retained prerequisite gate

The installed payload already contains
`.openspec-kit/bin/openspec-preflight.mjs` and the accepted compatibility
contract. Before any governed OpenSpec mutation, Toolkit Sync runs that
preflight. Exact 1.8.0, executable identity, Doctor health, schema/templates,
and every consumed structured contract must pass. A successful check admits
only its next governed mutation boundary.

If OpenSpec is absent, wrong, shadowed, or contract-incompatible, Toolkit Sync
shows all known facts and the official rerunnable exact-version global
installation command, then returns control. It never invokes npm, contacts a
registry, changes package/cache/prefix/executable/user-global state, or includes
that external administration in target plan identities. The owner establishes
the prerequisite through separately governed environment administration and
retries Toolkit Sync; the retry repeats full preflight. Toolkit Sync never uses
OpenSpec self-update, packages a private runtime, redirects ordinary OpenSpec
into a project-private home, or modifies a product package.

Alternative rejected: preserving the old private launcher would duplicate and
contradict the accepted runtime architecture and make generated workflows
nonstandard.

### Use supported OpenSpec setup and preserve generated workflows

The compatibility contract declares exact version, candidate tools, proved
supported tools, selected tools, generated shape, and repository-local roots.
The tracked generation configuration selects the custom skills-only profile
with all ten upstream workflows composed by OSGK. Codex and Pi are supported;
the exact clean-source `selectedTools` list currently contains Codex and binds
both target plan identities. Assessment does not choose from `supportedTools`.
Changing the selected subset requires a separately governed source-contract
change before source-ready finalization.

Before any canary write, Toolkit Sync inspects and presents one exact contained
assessment-support effect: source/runtime identity, owned temporary root and
creation marker, isolated `XDG_CONFIG_HOME` and applicable agent homes,
contract-selected tools and generation config, no-update/telemetry environment,
expected generated paths, validation, cleanup identity, and failure output.
Assessment Direction must name that effect. The helper rechecks it, creates the
root atomically with an unpredictable name under an owned temporary parent,
records its filesystem identity, never follows links during cleanup, and
refuses cleanup if its root identity or type changes. It writes neither Git
repository, copies no canary file, removes only the unchanged root it created,
and stops on cleanup uncertainty. The canary establishes
expected roots, generated shape, preservation behavior, and planned target
effects while proving normal user configuration remains unchanged.

After target approval and a fresh preflight, apply runs supported `openspec
init` or `openspec update` directly in the unchanged real target using the same
accepted generation configuration and selected IDs. This upstream process has
target-write authority only after the owner approved its exact path/effect
plan. Generated `openspec-*` commands and permissions remain unchanged. The
helper validates the generated shape and operation scope, then projects the
nine source-canonical `osgk-*` skills into every approved qualified repository
root and deduplicates shared roots.

Unknown, empty, global-only, unqualified, or changed-shape selections stop.
Unexpected setup cleanup or target drift becomes a failed partial operation
with exact recovery information; it is never hidden by copying canary bytes.

Alternatives rejected:

- importing or monkeypatching `InitCommand` uses a nonpublic boundary;
- parsing terminal selection output invents a selector contract;
- rewriting bare commands forks generated integration;
- copying canary output makes the canary an unsupported installer; and
- a separate additive refresh broadens this installation outcome. Later tool
  changes use a separately qualified supported update or the upgrade workflow.

### Install only the namespace payload and one managed block

`.openspec-kit/distribution.txt` contains exactly `.openspec-kit/` and
`.agents/skills/osgk-*/`. The helper enumerates tracked regular files from the
clean source commit and rejects links, special files, untracked payload,
escapes, case collisions, and source self-installation. It does not copy source
`openspec/`, roadmaps, root source docs, generated source `openspec-*`, tests,
or maintenance evidence.

The canonical managed root block is generated from the kit template. If an
allowlisted existing target `AGENTS.md` exists, assessment binds its blob and
exact post-append hash; any incompatible marker or ownership uncertainty
blocks. Finance has no such file and receives a new canonical block. Generated
OpenSpec integration is project-owned target state; projected `osgk-*` files
remain verified installer-managed copies of one canonical source namespace.

### Require clean target state and callback-free Git proof

Assessment records target identity, branch, commit, tree, and clean status.
Apply repeats them. Tracked, staged, or untracked dirt blocks the clean-install
route. Ignored transient content is permitted only when it is outside planned
and governance-owned roots and cannot affect Git/OpenSpec configuration,
callbacks, or installation behavior; otherwise it blocks with a stable reason.
Preservation compares tracked Git object identity outside exact operations and
validates the scoped diff and staging set; it does not open product contents
merely to hash them.

From the first source or target Git invocation through checkpointing, Toolkit
Sync uses one contained Git environment. It clears inherited Git overrides,
uses empty system/global config and attributes, rejects local includes and
replacement/graft mechanisms, disables hooks/signing/pagers/editors/
maintenance/filesystem monitors, and rejects filters, EOL transforms,
encoding, `ident`, or any transformation applicable to planned paths. It uses
bounded plumbing for identity evidence, stages exact paths, compares index
blobs with planned bytes, commits under the same contained configuration, and
verifies parent, tree, path set, and post-commit status.
Sensitive configuration values never enter approval or evidence.

### Write minimal public installed state last

After payload, managed block, exact runtime preflight, supported setup,
projections, links, plan identities, preservation, and validation pass, write
`.openspec-kit/install-state.json` last. It contains only schema/success,
canonical source and target identities and commits, `publicPlanId`, exact
runtime/compatibility identity and preflight summary, payload roots, nine
custom skill names, exact contract-selected tools and qualification,
deduplicated roots, generated setup result, managed-block identity, validation,
and the assessment timestamp already frozen into both approved plans.

It excludes raw remotes, credentials, package command output, private plan
state, product hashes, per-file ownership, compatibility promises beyond the
exact recorded contract, and authority. The resolved executable path may be
retained as an informational local observation, but it is never a portable
runtime identity, replay input, drift condition, or upgrade gate; every later
use runs a fresh preflight. The helper reports
checkpoint candidates but does not stage or commit.

### Link immutable source and target checkpoints

The source sequence is:

1. implement and validate source installation behavior;
2. finalize an immutable source-ready `execute:` checkpoint;
3. assess unchanged Finance from that checkpoint and present the exact plan;
4. after target Direction, apply, validate, and create one callback-free
   explicit-path Finance checkpoint;
5. resume source Execute in a linked successor, record target baseline,
   checkpoint, `publicPlanId`, lifecycle result, and limitations; and
6. return completed source delivery automatically to Change Review.

Owner Direction after source-ready checkpoint `21c075b` invalidates only the
direct-target execution mechanism and its plan identities. Change Update and
stable Plan Review precede a bounded Execute correction. That correction uses
a new linked immutable source checkpoint; it never amends `21c075b`. Finance
assessment and installation depend only on the corrected checkpoint.

If review invalidates installed behavior, correction uses a new source
checkpoint. Reusing Finance requires separate destructive authority to revert
the known target checkpoint and remove only verified installer-created
untracked state, then prove the original baseline before reassessment. Without
that authority, evidence remains invalid and no cleanup occurs.

### Isolate every Finance write in one dedicated Codex worktree

After read-only assessment confirms the primary Finance checkout is clean at
the qualified baseline, installation creates exactly one linked worktree at
`/home/ubuntu/Dev/finance-codex-toolkit-installation` on new branch
`codex/toolkit-installation`, based on
`45a7cca9c465b22f9cb423b652f9b215d9759edf`. Creation is part of the approved
target plan because it writes the Finance common Git directory: one worktree
registration plus one branch/ref. The helper binds both checkout roots, the
shared common Git directory, worktree HEAD, branch, commit, and tree. It refuses
an existing path, branch, registration, locked/prunable entry, baseline drift,
or identity mismatch.

All payload, managed block, supported OpenSpec setup, projections, installed
state, validation, staging, checkpointing, and the later Finance lifecycle run
from the dedicated worktree. The primary checkout must retain its branch, HEAD,
index, worktree status, and bytes. The worktree is retained after installation
because the separately authorized Finance lifecycle depends on it. Installation
never removes or prunes the worktree, deletes its branch, switches either
checkout, or performs cleanup; those effects require later exact authority.

### Prove a genuine installed lifecycle without implicit authority

After installation, a fresh selected-agent session proves discovery of all
nine `osgk-*` and generated upstream skills and passes exact runtime preflight.
Toolkit Sync then stops. The owner must select one legitimate Finance outcome;
installed Change Initiate qualifies its planning scope, automatic Plan Review
must become stable, and a later exact Execute Direction qualifies product
mutation. Completed delivery returns automatically to Change Review.

Installation Direction never supplies product authority. No suitable outcome
means Automated Evidence 4 and source delivery remain incomplete. The proof
stops before acceptance, completion, push, or publication unless separately
directed.

### Preserve the upgrade privacy boundary

A non-clean class receives only the accepted item 10 handoff. Upgrade begins
with content-free full-repository path/type/size/status inventory. It presents
repository-wide text-search and candidate-inspection scope for exact read
approval. Only then may agent judgment inspect plausible governance
relationships and propose per-path preserve/replace/remove/merge/unresolved
dispositions. Every write requires later exact approval. Installation performs
none of those reads or writes.

## Documentation Plan

### Install from one source prompt

- **Scope element:** Source/target qualification, classifier, read-only plan,
  global prerequisite help, target approval, supported setup, projection,
  checkpoint, recovery, and independent Finance lifecycle.
- **Audience and lasting need:** Project owners need one safe entry point;
  agents need exact effects and stops.
- **Document and location:** Add
  `.openspec-kit/docs/toolkit-installation.md`; keep executable routing in
  `.agents/skills/osgk-toolkit-sync/SKILL.md`.
- **Action:** ADD.
- **References to update:** `.openspec-kit/README.md`, managed block/template,
  and `docs/README.md`.
- **Proof:** Link and neighborhood checks, fresh-reader check, and Finance use.

### Explain accepted OpenSpec integration during installation

- **Scope element:** Exact global preflight/help, compatibility selected tools,
  isolated generation-only settings, unchanged generated workflows, OSGK
  projections, and ownership.
- **Audience and lasting need:** Installed users must distinguish prerequisites,
  generated integration, project state, and custom payload.
- **Document and location:** Installation guide plus concise links to
  `.openspec-kit/docs/openspec-integration.md`; essential admission and
  ownership rules in the managed block.
- **Action:** UPDATE.
- **References to update:** Kit README, Toolkit Sync skill, installed-state
  explanation, and recovery guidance.
- **Proof:** Preflight cases, generated-shape checks, global-file comparison,
  selected-agent discovery, private-runtime stale-term search, and fresh-reader
  check.

### Explain classifier, provenance, and recovery

- **Scope element:** Classes/reasons, two canonical payloads and digest envelope,
  public state, callback-neutral Git, failures, and exact recovery.
- **Audience and lasting need:** Owners and maintainers need to interpret
  refusals, approvals, provenance, and recovery choices.
- **Document and location:** Installation guide with machine-readable contracts
  beside helper configuration below `.openspec-kit/`.
- **Action:** ADD.
- **References to update:** Toolkit Sync skill, tests, and evidence mapping.
- **Proof:** Shared-corpus tests, serialization/redaction fixtures, failure
  injection, and fresh-reader check.

### Preserve the upgrade handoff

- **Scope element:** Metadata-first inventory, separately approved content read,
  judgment-led disposition, uncertainty, and exact write approval.
- **Audience and lasting need:** Owners need to know why installation refuses
  non-clean state and where upgrade begins.
- **Document and location:** Installation guide refusal section; mechanics stay
  with roadmap item 10.
- **Action:** ADD.
- **References to update:** Classifier output and roadmap link.
- **Proof:** Refusal fixtures and fresh-reader check.

### Keep Finance product documentation unchanged

- **Scope element:** Finance code, data, product docs, CI, and packages.
- **Audience and lasting need:** Finance users continue to rely on project-owned
  content.
- **Document and location:** Existing target surfaces.
- **Action:** NONE.
- **Reason:** Installation owns only approved kit, managed instruction,
  project-owned OpenSpec setup, generated workflows, and checkpoints.
- **Proof:** Git object, scoped diff, staging, and absent-surface evidence
  without product-content reads.

## Risks / Trade-offs

- **Credential-bearing repository identity leaks** -> sanitize both roles before
  display, hashing, or persistence and reject ambiguity.
- **Classifier and tests diverge** -> use one data contract and fail unknown
  combinations closed.
- **Plan hashes vary by platform** -> use explicit unhashed schemas, RFC 8785,
  normalized paths, defined order, and collision rejection.
- **Global prerequisite changes between checks** -> run fresh preflight at every
  governed mutation admission and document that it is not continuous binding.
- **Global package help becomes installer-owned administration** -> report the
  official command and return control without executing it; only a later retry
  after external administration reruns preflight.
- **Canary writes escape assessment authority or cleanup** -> require an exact
  contained temporary effect, creation marker, isolated homes, no-update/
  telemetry environment, and identity-bound cleanup before target planning.
- **Supported setup touches user-global files** -> isolate OpenSpec and all
  agent homes during generation and compare the normal files before/after.
- **Generated output or cleanup drifts** -> canary first, approve exact paths,
  run supported setup only after target authority, validate shape/diff, and
  report partial effects without fabricated success.
- **OSGK projection collides or duplicates a shared root** -> qualify roots,
  deduplicate, compare canonical hashes, and refuse unowned destinations.
- **Git invokes callbacks or transforms bytes** -> bind attributes/config,
  disable callbacks, verify index blobs and checkpoint identity, and stop on
  unprovable behavior.
- **Clean-target proof overstates privacy** -> use Git objects and scoped
  operations, not product scans, and name absent-surface limitations.
- **Source review invalidates installed Finance** -> use immutable source-ready
  checkpoint and separate exact recovery authority.
- **Installed proof expands into product work** -> stop for independently
  selected Initiate and Execute authority and never infer acceptance.

## Migration Plan

1. Requalify accepted OpenSpec integration, distribution, source inventory,
   classifier evidence, clean Finance target, and current plan.
2. Implement shared identity, classifier, canonical plan schemas, payload
   enumeration, drift checks, and deterministic tests.
3. Implement diagnostic-only global preflight/help, approval-bound contained
   canary effects, supported direct target setup for the exact contract-selected
   tools, selected-root OSGK projection, validation, installed state, and
   structured failure/recovery reporting.
4. Add `osgk-toolkit-sync`, managed-block installer additions, installation
   guide, kit/source indexes, and focused checks.
5. Run source tests, strict validation, direct delta archive applicability,
   distribution/integration checks, links, fresh-reader review, and finalize an
   immutable source-ready checkpoint.
6. From that checkpoint, rerun preflight; if the prerequisite is absent,
   report external help and return control. After successful retry, approve the
   contained canary effect, reassess Finance, present the exact target plan, and
   stop for required target Direction.
7. After approval, run supported target setup, project canonical OSGK skills,
   validate preservation, create the explicit Finance checkpoint, and verify
   selected-agent discovery and runtime preflight.
8. Stop for a separate Finance outcome; after independent Initiate and Execute
   authority, exercise the automatic review route, record linked source
   evidence, and return to source Change Review.

Rollback before another repository depends on the source checkpoint is ordinary
Git restoration. Target revert or untracked cleanup is never automatic and
requires exact authority. After accepted completion, behavior changes require a
new governed change.
