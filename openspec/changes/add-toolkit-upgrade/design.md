## Context

The accepted installer provides one incoming-source Toolkit Sync helper,
clean-install classifier, canonical plans, exact OpenSpec admission, contained
generation/Git, installed state, and Finance proof. It cannot upgrade that
truthful installed state to a later source release. Its generic setup path also
inherits hosted-target and mandatory-worktree assumptions from the original
Finance acceptance run.

The first owner walkthrough of the implemented quickstart failed before
assessment because it required manually exporting and debugging a target path
variable. Documentation cannot turn that internal orchestration surface into a
usable installer. The corrected design adds one thin public coordinator while
retaining Toolkit Sync as the sole assessment/apply engine.

The product-ready loop is smaller than generalized migration:

```text
new local repo ─┐
existing clean ─┼─> install recorded release ─> recognized-current upgrade
                ┘

legacy / damaged / partial / divergent ─> unsupported; future messy upgrade
```

No target is accessed during planning. `strengthen-project-exploration`
overlaps workflow inventory and must requalify after this change executes.

## Goals / Non-Goals

**Goals:**

- Extend the existing helper rather than add another installer/upgrader.
- Support local-only targets and exact command-first setup paths.
- Treat skill invocation for a named target as read-only assessment authority.
- Upgrade only a valid recognized current installed state.
- Separate assessment from exact mutation approval and deterministic replay.
- Use direct clean-current-branch mutation normally and optional worktree
  isolation explicitly.
- Preserve project/Git state and make success depend on verified `HEAD`.
- Prove the real install-to-upgrade loop in Finance.
- Provide one interactive command that obtains the exact source, identifies
  the target, recommends the eligible route, preserves exact mutation gates,
  and completes and verifies the approved operation.

**Non-Goals:**

- Unknown historical versions, Roadmap Kit migration, damaged/partial repair,
  divergent wrappers, repository archaeology, candidate/disposition/merge
  planning, semantic-review workers, private assessment-packet protocols, or
  generic `no-safe-plan` machinery.
- Repository templates, hosting/remote changes, moving-branch source
  selection, release automation, global package mutation, product work,
  destructive recovery, push, registry publication, or publication.

## Decisions

### Extend Toolkit Sync with a narrow recognized-current route

Keep `.openspec-kit/bin/toolkit-sync.mjs` as the deterministic engine and
`.agents/skills/osgk-toolkit-sync/SKILL.md` as the authority boundary. Use
explicit `install-assess`, `install-apply`, `upgrade-assess`, and
`upgrade-apply` modes. Assessment validates one supported current predecessor
and derives exact operations; apply replays them. Unsupported state stops with
focused guidance rather than invoking a migration planner.

### Put one thin bootstrap coordinator in front of Toolkit Sync

Package one `osgk` executable locally as `@domestic0641/osgk`. The executable
owns only interaction and orchestration: target selection, exact temporary
source acquisition, route recommendation, concise disclosure, plan-bound
confirmation, delegation to the existing engine, exact staging/checkpoint
verification, and safe temporary cleanup. It does not reimplement classifier,
plan, payload, OpenSpec, preservation, or upgrade behavior and therefore is not
a second installer engine.

The command accepts an optional target and otherwise prompts with the current
directory as default. It needs no environment variable, prepared source clone,
helper JSON, copied plan ID, or agent-authored shell sequence. A locally packed
artifact proves the experience in this change. Registry publication and its
visibility remain a separate external decision.

Each package release embeds one exact canonical source commit and tree. The
coordinator creates an unpredictable identity-bound root under the operating
system temporary directory, proves canonical containment outside the target,
clones only the canonical repository, checks out the embedded commit detached,
and verifies remote identity, commit, tree, and clean state. It stops before
clone creation if the root could resolve inside the target; it never edits
`.gitignore` to hide a nested clone. Cleanup compares marker, type, device, and
inode, follows no links, removes only the unchanged owned root after every safe
terminal outcome, and retains and reports it on uncertainty. Ordinary npm
cache is disclosed but is not the source clone or a cleanup target.

Invocation authorizes this bounded bootstrap lifecycle and the contained
generation canary so the next human decision is meaningful: after assessment,
the coordinator recommends create/install, install, upgrade, or unsupported
and displays the exact plan in plain language. For an absent target, it first
obtains approval for directory creation, `main` Git initialization, a minimal
README, and a command-scoped-identity initial commit; only that real checkpoint
allows an exact clean-install plan to be calculated and presented as the
second meaningful approval in the same utility run. Existing install and
upgrade need only their exact plan confirmation. Noninteractive operation
fails closed unless it supplies every applicable confirmation contract.

### Make invocation the assessment authority

The owner invokes Toolkit Sync from the trusted source and names a target. That
act authorizes one mechanically derived `recognized-current-assessment/v1`
manifest—no second inventory/search/content-read approval and no semantic-
review agent. The manifest includes callback-neutral Git identity/status/
ancestry/worktree/ref/remote/configuration metadata; exact installed state and
linked public evidence; predecessor/incoming distribution paths; managed
`AGENTS.md` block; recorded generated OpenSpec/custom-skill projections; and
exact destination/collision paths. Every content entry binds normalized path,
type, no-follow, size, and encoding/binary rules. Unrelated product/data/docs,
dependencies, caches, ignored and untracked contents are never opened; a need
outside the manifest stops unsupported rather than widening reads. Sentinel
tests prove that boundary.

Assessment remains read-only. The workflow presents the recognized predecessor,
source/target facts, exact writes, topology, validation, checkpoint, failure,
and recovery boundary. Only a later exact owner response authorizes mutation.
Drift returns to a fresh invocation-authorized assessment.

### Support only installed-state versions consumed by this loop

“Version only the compatibility states this change consumes” means:

| Input | Handling |
| --- | --- |
| Valid installed state v1 with authoritative linked source evidence | Verify the bounded evidence graph; assess and emit v2 after approved success. |
| Valid installed state v2 | Interpret and upgrade under v2 rules. |
| Malformed v1/v2 or unsupported future schema | Fail closed without mutation. |
| Legacy, Roadmap Kit, damaged, partial, missing, ambiguous, or divergent state | Unsupported by this release; defer messy migration. |

No unapplied-plan migration, compatibility matrix, or ownership inference is
needed.

The predecessor graph solves a necessary product-loop detail without becoming
history archaeology. For v1 it links the installed baseline/state/source/public
plan to source-side evidence naming the installation result checkpoint; that
checkpoint must have the baseline as parent and be an ancestor of current
`HEAD`. For v2 the public plan/state supplies applied-from baseline, source,
operation paths, and managed identities so exactly one matching ancestor
checkpoint can be located. In both cases the state blob and all managed,
generated, projected, and managed-block surfaces must remain exact through
later ancestry; later commits may affect only project-owned paths. Inspection
uses Git objects and managed paths only. Missing evidence/objects, ambiguous
checkpoint, non-ancestry, or managed drift stops unsupported.

### Keep public evidence portable

Private execution plans bind exact roots, refs, remotes, and local runtime
facts needed for replay. Committed public plans and installed state retain only
safe source/target identity class, commits, predecessor/public plan IDs,
operation inventory, runtime contract, topology marker, validation/checkpoint
result, and assessment time. They omit raw paths/remotes, arbitrary refs,
credentials, product contents/hashes, command output, and temporary values.

This is ordinary evidence minimization. The removed “private packet lifecycle”
was a separate transport/storage subsystem needed by broad content-search and
semantic-review workflows; the narrowed assessment does not need it. Normal
process-local data handling and redacted diagnostics remain required.

### Make direct current-branch mutation normal and worktree isolation optional

Direct plans bind the clean current checkout/private branch, baseline, exact
staging, checkpoint, and failure ledger. Apply uses the contained Git
environment, mutates only approved paths, and never auto-resets or cleans.

Optional worktree plans separately bind every existing checkout, worktree,
registration/ref, common Git directory, exact absent path/private new ref, and
sole new effects. Finance's retained installation worktree is existing topology
to preserve, not a default.

### Reuse accepted payload and integration behavior

Upgrade reuses distribution-manifest payload derivation, canonical managed
block composition, exact incoming OpenSpec preflight, isolated supported
update, upstream-generated `openspec-*` ownership, dynamic canonical `osgk-*`
projection, callback-neutral Git, exact object/index/diff proof, and
installed-state-last.

The helper writes the planned state blob last, but it becomes valid success
only after the governing skill creates and verifies the approved checkpoint at
target `HEAD`. Checkpoint failure leaves dirty state plus an exact ledger;
every later consumer fails closed and recovery needs new authority.

### Publish and test three exact pathways

Make the single locally packed utility the primary entry point in
`.openspec-kit/docs/getting-started.md` for:

1. fail-closed local repo creation and install, using command-scoped Git
   identity and no remote;
2. existing clean repository install; and
3. valid recognized-current upgrade.

Add `.openspec-kit/docs/toolkit-upgrade.md` for predecessor recognition,
assessment, mutation approval, replay, topology, checkpoint success,
unsupported-state stop, and recovery. Update source/kit README and docs index
links. Execute the locally packed command directly; test helper mechanics
separately; use a fresh reader and Human Acceptance for target selection,
recommendation, prompt/gate comprehension, and temporary cleanup.

### Sequence source and Finance proof without hidden authority

Finish the local package, bootstrap integration evidence, and immutable
embedded source checkpoint. Invoking the utility for Finance then authorizes
temporary source acquisition and its read-only assessment. Exact Finance
mutation still needs separate approval. If Finance is
not a valid recognized predecessor, stop and report incomplete real-use proof;
do not expand into messy migration. After successful upgrade, one product
governed action needs separate authority. Link only portable evidence back to a
source successor.

## Documentation Plan

### Add the three-path quickstart

- **Location/action:** ADD `.openspec-kit/docs/getting-started.md`.
- **Content:** one locally packable `npx` command, target selection, automatic
  route recommendation, invocation-authorized bootstrap/assessment, mutation
  stop, temporary-source cleanup, expected result, and links.
- **Proof:** local package execution, helper integrations, fresh-reader review,
  and Human Acceptance 1.

### Add the focused upgrade guide

- **Location/action:** ADD `.openspec-kit/docs/toolkit-upgrade.md`.
- **Content:** valid predecessor/evidence graph, bounded assessment manifest and
  read exclusions, supported state table, public/private plan facts, mutation
  approval, topology, replay, HEAD-bound success, unsupported-state stop,
  failure, and recovery.
- **Proof:** link/command checks, focused tests, and fresh-reader review.

### Correct installation and entry guidance

- **Locations/action:** MODIFY `.openspec-kit/docs/toolkit-installation.md`,
  `.openspec-kit/README.md`, `README.md`, and `docs/README.md`.
- **Content:** local-only target, direct default, optional worktree, no target
  remote requirement, three routes, and assessment-versus-mutation authority.
- **Proof:** link checks and the shared fresh-reader packet.

## Risks / Trade-offs

- **The public command needs a distribution channel.** This change builds and
  tests a local npm package without publishing it. Registry publication,
  visibility, credentials, naming availability, and release operations remain
  separately approved external work.
- **Bootstrap downloads and executes code.** Package version, canonical source
  commit/tree, source identity, detached checkout, and fresh runtime checks
  bind the trust chain. Network or verification failure stops before target
  writes.
- **Temporary cleanup can be unsafe.** Link-safe identity checks remove only
  the unchanged root created by the invocation; uncertainty retains and
  reports it. The utility never puts its clone in the target or hides it with
  ignore mutation.

- **Unsupported existing repositories cannot upgrade now.** This is deliberate:
  fail closed and preserve messy migration as future work.
- **Direct mutation makes failure visible in the active checkout.** Clean
  baseline, exact staging/checkpoint proof, retained ledger, no destructive
  recovery, and optional worktree isolation constrain it.
- **Invocation permits repository reads.** The target and purpose are explicit;
  output remains minimized/redacted; mutation authority remains separate.
- **Schema transition can reject questionable predecessor state.** Exact v1/v2
  recognition avoids fabricating provenance and keeps the first loop testable.

## Migration Plan

1. Requalify accepted installer/runtime/distribution behavior and overlap.
2. Implement local-only identity, direct/optional topology, and v2 public/private
   plan/state schemas while preserving accepted installation clauses.
3. Implement recognized-current assessment, unsupported-state refusal,
   deterministic apply, HEAD-bound success, failure, and recovery.
4. Publish and test quickstart, installation correction, and upgrade guide.
5. Build and locally pack the bootstrap coordinator; prove target selection,
   temporary source acquisition/cleanup, route recommendation, approval,
   delegation, checkpointing, and failure behavior.
6. Complete disposable proof and freeze an immutable package/source checkpoint.
7. Invoke Finance through the utility; if recognized, obtain exact mutation approval,
   apply/checkpoint/verify, and link portable evidence. Otherwise stop.
8. Run review and request Human Acceptance. Any target recovery needs new exact
   authority.
