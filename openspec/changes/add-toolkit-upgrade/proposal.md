## Why

The kit can be installed once but cannot yet carry a valid recognized current
installation to a later exact source release. Its setup guidance also overfits
the original Finance proof by implying a hosted target and mandatory worktree.
Closing the first production loop requires three clear paths: create a local
Git repository and install, install into an existing clean repository, and
upgrade a recognized current installation.

The first owner walkthrough showed that documentation plus environment
variables and agent prompts is not a usable product entry point. The loop also
requires one interactive utility that obtains its own trusted source, asks for
the target, recommends the eligible route, preserves the mutation gate, and
completes the approved operation.

General migration across unknown historical versions, Roadmap Kit state,
damaged or partial installs, and divergent wrapper skills is not required for
that loop and is deferred to the messy/variant-upgrade future idea.

**Roadmap:** [OpenSpec Governance Kit V1 item 10](../../../roadmaps/openspec-governance-kit-v1-roadmap.md#10-add-toolkit-upgrade).

## What Changes

- Extend the incoming-source Toolkit Sync engine with a recognized-current
  upgrade assessment and apply route. The target must have valid supported
  installed state and recorded provenance; unsupported, malformed, legacy,
  damaged, partial, or locally divergent state fails closed without mutation.
- Treat invocation of Toolkit Sync for a named target as authority for the
  read-only inspection necessary to classify it and produce the exact
  installation or upgrade plan. Require separate exact approval before any
  target write, staging, checkpoint, recovery, remote effect, push, or
  publication.
- Bind the immutable incoming source, bounded v1/v2 predecessor evidence graph,
  exact invocation-authorized assessment manifest, target commit/tree/status,
  payload operations, runtime, mutation topology, validation, checkpoint,
  failure, recovery, and private/public plan identities. Refuse drift before
  writes and never open unrelated product contents.
- Preserve project-owned files and Git state, reuse the accepted payload,
  OpenSpec integration, managed block, tool projection, and contained Git
  contracts, and treat installed state as successful only when its exact blob
  is in the verified approved checkpoint at target `HEAD`.
- Permit targets with one safe canonical GitHub identity or no remote. Toolkit
  Sync never creates or changes a target remote and never commits private local
  roots or arbitrary refs as public evidence.
- Make exact clean-current-branch mutation normal. Permit linked-worktree
  isolation only when explicitly selected and approved; preserve all existing
  checkout/common-Git state.
- Publish `.openspec-kit/docs/getting-started.md` with exact commands for new
  local creation/install, existing clean install, and recognized-current
  upgrade. Publish focused upgrade detail at
  `.openspec-kit/docs/toolkit-upgrade.md` and update all entry links.
- Add one locally packable `@domestic0641/osgk` bootstrap utility. One `npx`
  invocation asks for or accepts the target, creates and verifies an exact
  source clone from the package's verified Git bundle in an identity-bound
  operating-system temporary directory outside the target, classifies the
  target, recommends install or
  recognized-current upgrade, or creates a new local Git project and then
  installs the kit. It presents one plain-language approval per knowable
  mutation boundary, delegates installation/upgrade to the existing Toolkit
  Sync engine, verifies each local checkpoint, and safely removes its temporary
  clone. Registry publication remains a separate external action.
- Constrain the locally packed artifact to four exact regular files, no npm
  lifecycle scripts or dependencies, fixed size ceilings, and a source bundle
  whose declared refs and reachable-object closure are exact. Invoke the local
  tarball with package-manager script execution disabled. Render every approval
  from a versioned canonical disclosure with terminal-control escaping and bind
  the in-process `approve` response to its recomputed plan identity.
- Prove disposable setup paths and one real recognized-current Finance upgrade.

## Capabilities

### New Capabilities

- `toolkit-upgrade`: Assess and deterministically upgrade one valid recognized
  current installation from its recorded predecessor to one exact incoming
  source, with exact mutation approval, replay, preservation, checkpoint-bound
  success, and non-destructive failure/recovery.

### Modified Capabilities

- `toolkit-installation`: Permit a distinct local-only target, use the clean
  current branch normally with optional approved worktree isolation, protect
  private path/ref identity, and publish the exact three-path quickstart.

## Impact

- `.agents/skills/osgk-toolkit-sync/SKILL.md` and
  `.openspec-kit/bin/toolkit-sync.mjs`, plus the thin bootstrap entry point and
  local package metadata.
- Versioned plan/state, recognized-current classification, replay,
  preservation, checkpoint, failure, and recovery contracts under
  `.openspec-kit/config/`.
- Focused Toolkit Sync, schema, topology, distribution, and documentation tests
  under `tests/`.
- `.openspec-kit/docs/getting-started.md`,
  `.openspec-kit/docs/toolkit-installation.md`,
  `.openspec-kit/docs/toolkit-upgrade.md`, `.openspec-kit/README.md`, `README.md`,
  and `docs/README.md`.
- Accepted `toolkit-upgrade` and `toolkit-installation` specifications after
  completion.
- `strengthen-project-exploration` still overlaps distributed workflow
  inventory and must requalify after this change executes first.
- Excluded: unknown/legacy/damaged/partial migration, Roadmap Kit archaeology,
  candidate/disposition or merge engines, private assessment-packet workflows,
  semantic-review agents, generic compatibility matrices, repository templates,
  hosted-repository creation, remote mutation, registry publication, release
  automation, product
  change, destructive recovery, push, or publication.

## Evidence and Acceptance Plan

### Automated Evidence 1: Recognized-current assessment is exact and read-only

- **Check:** Exercise valid installed-state recognition, v1/v2 checkpoint and
  ancestry graphs with later project-only commits, the exact invocation-
  authorized manifest, unopened product sentinels, plan determinism,
  unsupported-state refusal, and no target mutation during assessment.
- **Expected result:** A valid current installation produces one exact plan;
  malformed, unsupported, legacy, damaged, or partial state fails closed; no
  extra read approval or target write occurs.

### Automated Evidence 2: Approved upgrade is deterministic and preserving

- **Check:** Exercise unchanged and drifted replay, direct and optional-worktree
  topology, payload/runtime/integration reuse, callbacks, collisions, partial
  and checkpoint failure, HEAD-bound installed success, preservation, and
  recovery in disposable repositories.
- **Expected result:** Only the exact approved write set occurs; drift refuses
  before writes; project and Git state remain within approved effects; failed
  checkpoints never become successful installation state.

### Automated Evidence 3: Three quickstart paths are executable

- **Check:** Pack the bootstrap locally, invoke it through `npx` against a new
  local target, existing clean target, and valid recognized-current target,
  and separately exercise helper assessment/apply integrations.
- **Expected result:** No target needs GitHub, source and target remain distinct,
  no environment variable or manual helper argument is required, the temporary
  clone remains outside the target and is safely removed, route recommendation
  is correct, direct branch is normal, worktree isolation is explicit,
  assessment needs no second read approval, and mutation still stops for exact
  approval. This proves one-command behavior after acquisition of the verified
  local tarball; it does not claim registry discovery, publication, or internet
  delivery.

### Automated Evidence 4: Finance closes the real upgrade loop

- **Check:** Under separately authorized target mutation, replay the valid
  Finance installed predecessor against the immutable incoming source and
  verify operations, preservation, checkpoint, installed provenance, runtime,
  and workflow discovery.
- **Expected result:** Finance records the exact new source at verified `HEAD`,
  preserves its project work and existing Git topology, and remains stopped
  before separately authorized product work.

### Automated Evidence 5: Source contracts and documentation stay coherent

- **Check:** Run the source suite, strict OpenSpec validation, distribution and
  link checks, exact-command tests, UTF-8 decoding, archive applicability, and
  `git diff --check`.
- **Expected result:** Implementation, deltas, payload, guides, entry points,
  and workflow inventories agree without messy-migration machinery.

### Human Acceptance 1: The three pathways are clear

- **Observation:** The owner invokes the single utility and reviews its target
  selection, route recommendation, prompts, assessment behavior, mutation
  stop, temporary-source cleanup, and expected result for all three paths.
- **Expected result:** A new owner can create/install locally, install into an
  existing clean repo, or upgrade a recognized current repo without GitHub or
  redundant read approval.
- **Timing:** After stable Change Review and before acceptance.

### Human Acceptance 2: Finance upgrade is understandable and usable

- **Observation:** Review the recognized predecessor, exact plan, mutation
  approval, preservation proof, verified checkpoint/state, and one separately
  authorized governed action in Finance.
- **Expected result:** The owner can identify what was read, what changed, why
  it was safe, where mutation authority began, and whether the single-command
  experience is suitable for repeated use.
- **Timing:** After stable Change Review and before acceptance.
