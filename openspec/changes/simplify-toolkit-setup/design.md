## Context

See `proposal.md` for motivation and confirmed scope. The current public
coordinator already selects one of create-and-install, install, upgrade,
already-current, or unsupported and delegates target assessment/apply to
Toolkit Sync. Its first half, however, assumes execution from an extracted npm
package: it verifies four package files, validates a manifest and Git bundle,
creates a temporary source repository from that bundle, and removes it later.

The package boundary was designed for a portable artifact that might be
obtained independently of the source repository. The only current operator is
the repository maintainer, who starts from a clone. The source repository
already contains the exact distribution manifest, release-evidence graph,
coordinator, engine, and predecessor history needed to perform the operation.

The installed state records source commit/tree rather than requiring the npm
package version to drive upgrade recognition. Direct source use can therefore
preserve deterministic plans and target proof while removing artifact
construction and reconstruction.

## Goals / Non-Goals

**Goals:**

- Make one root command the complete human entry point after cloning.
- Preserve a single coordinator and a single Toolkit Sync mutation engine.
- Make direct-source trust explicit and fail closed on incomplete history.
- Remove package-only code, contracts, tests, and maintenance obligations.
- Retain exact source identity, commit/tree, approval, replay, preservation,
  checkpoint, privacy, and recovery guarantees.

**Non-Goals:**

- Supporting npm, another package registry, standalone tarballs, copied
  launchers, curl-pipe-shell installation, global installation, or execution
  from arbitrary source directories.
- Authenticating Git commits cryptographically or adding signing
  infrastructure. The supported trust boundary is the maintainer's canonical
  clone over ordinary Git transport.
- Fetching, repairing, converting, or deepening a clone automatically.
- Expanding recognized-current compatibility or migrating messy/variant state.
- Changing Toolkit Sync's target plan schemas, payload ownership, mutation
  topology, or recovery semantics except where source acquisition fields must
  stop referring to a package.

## Decisions

### Put a thin executable at the repository root

Add `osgk` as a small executable launcher that resolves its own repository
root and invokes `.openspec-kit/bin/osgk.mjs` without accepting a caller-supplied
source. Require one explicit target argument for the supported root command;
the old current-directory default would select the source during the documented
invocation and is therefore retired. Keep optional worktree arguments
compatible with the current coordinator.

This is clearer than documenting a `node .openspec-kit/bin/...` command and
keeps internal layout out of the user contract. A shell launcher is acceptable
only if it forwards arguments exactly and introduces no second policy layer;
otherwise the root entry may be the coordinator itself. The implementation
shall choose the smallest portable executable consistent with the existing
Node 22 prerequisite.

Alternative considered: retain `npm exec` and add a wrapper that builds the
tarball automatically. Rejected because it hides rather than removes the
self-referential package checkpoint, artifact output, npm staging, and
package-verification maintenance.

### Qualify the containing clone instead of reconstructing one

Move source qualification to the beginning of the coordinator. Resolve the
real Git root containing the entry point, establish the existing contained Git
environment, and verify:

- one canonical credential-free source identity;
- exact committed `HEAD` and tree with no tracked or untracked dirt;
- no source/target equality or unsafe nesting;
- the distribution manifest and every selected payload path;
- the release-evidence graph and every referenced predecessor commit object;
- no submodules or callback-capable Git mechanisms used by the existing
  source trust contract.

Detect shallow state and partial-clone/promisor configuration before any
predecessor or tree traversal. Reject them even when a requested object happens
to be locally present, and defensively disable lazy object acquisition where
the installed Git supports doing so. Qualification must be observable as no
remote contact and no object-store growth.

Return privacy-safe reason codes. For missing history, say that a normal full
clone is required; do not run `fetch` because that adds network, credential,
moving-ref, and source-mutation effects to an installer invocation.

Alternative considered: accept any clean local copy and hash its files.
Rejected because it discards the canonical repository identity and Git-object
provenance used by installed-state recognition.

### Preserve temporary isolation only for the generation canary and project creation

The source-bundle clone disappears. The supported-generation canary still
needs isolated OpenSpec and agent homes, and absent-project creation still
needs the atomic sibling staging directory. Retain their identity-bound,
no-follow cleanup rules. Do not retain generalized source-clone cleanup code
or npm-cache messaging after their last consumer is removed.

### Keep Toolkit Sync authoritative for target behavior

The coordinator supplies the qualified source root directly to the existing
`installAssess`, `upgradeAssess`, `installApply`, and `upgradeApply` exports.
It continues to create and verify the resulting Git checkpoint. Source
qualification must not duplicate target classification, canonical plans,
payload generation, OpenSpec integration, preservation, installed-state, or
recovery behavior already owned by Toolkit Sync.

Only package-derived source facts are removed or renamed. Source commit/tree,
predecessor evidence, execution/public plan identities, and safe public
provenance remain.

### Delete the portable-package boundary as one coherent removal

Remove the packer, package template, manifest/bundle acquisition functions,
package inventory limits, package version identity, and their tests. Update the
distribution payload so no removed package-only file is installed or promised.
Keep historical archived evidence intact; it truthfully describes the former
accepted release.

Do not keep an undocumented fallback package path. Two front doors would
preserve the maintenance burden and make it unclear which path supplies
acceptance evidence. A future need for external distribution must establish a
new artifact, signing/integrity, version, and publication contract deliberately.

### Treat the source commit/tree as the release identity

Getting Started and release-readiness evidence shall bind the exact clean Git
commit and tree used by the root command. A source-ready execution checkpoint
may still be necessary before mutating an external target, but there is no
second package construction checkpoint or tarball digest.

This preserves immutability for one run: source qualification happens before
assessment and exact source facts enter both plans; replay rejects later dirt
or identity drift. It does not provide a transferable artifact checksum or
cryptographic authorship proof, and documentation must not claim either.

## Documentation Plan

| Scope element | Audience and lasting need | Document and location | Action | References to update | Proof |
| --- | --- | --- | --- | --- | --- |
| Clone-and-run entry point and three routes | Sole maintainer needs one copyable start-to-result path | `.openspec-kit/docs/getting-started.md` | UPDATE | `README.md`, `.openspec-kit/README.md`, `docs/README.md`, installation and upgrade guides | Documentation tests invoke/match the real root command, link checks pass, and a restricted-packet fresh-reader check is dispositioned |
| Direct-source trust, incomplete history, approval, failure, and recovery | Maintainer and agents need exact operating constraints | `.openspec-kit/docs/toolkit-installation.md` and `.openspec-kit/docs/toolkit-upgrade.md` | UPDATE | Getting Started and Kit README | Focused contract tests and fresh human walkthrough agree with behavior |
| Source-ready verification without package construction | Kit maintainer needs honest release evidence | `docs/release-readiness.md` | UPDATE | Source documentation index and Getting Started | Checklist commands run from a clean clone and no package claim remains |
| Retired npm artifact identity | No current consumer; retaining guidance would be misleading | Package-specific passages and `.openspec-kit/package/package.json` | DELETE | All current implementation, configuration, tests, and user-documentation references; accepted specs pending completion sync and active/archived records are intentional exceptions | Execution proves no current operational dependency; Change Complete separately proves synchronized accepted specs contain only clone-and-run |
| Historical package decisions and evidence | Auditors may need truthful history | Archived OpenSpec changes | NONE | None | Archives remain unchanged; current entry points clearly supersede them |

## Risks / Trade-offs

- **No portable self-contained release artifact** → State this explicitly and
  require a canonical clone; revisit distribution only for an evidenced
  consumer.
- **Remote identity is not cryptographic authorship** → Keep exact clean
  commit/tree binding and make no signature claim. The previous unsigned
  tarball digest also required an external trusted digest channel.
- **Shallow or filtered clones may omit supported predecessor objects** →
  Reject shallow and partial/promisor configuration before object traversal,
  disable lazy acquisition defensively, check every required object before
  target inspection, and give a full-clone remedy without fetching
  automatically.
- **Running from a whole repository increases the pre-entry input surface** →
  Resolve the containing canonical Git root, retain strict Git/source
  qualification, and derive installed payload only from
  `.openspec-kit/distribution.txt`.
- **Deleting package tests could accidentally delete target-safety coverage** →
  Classify each existing bootstrap test as package-only, source-qualification,
  route, approval, replay, failure, or checkpoint coverage; remove only the
  first class and adapt the rest to the real root command.
- **A future public distribution becomes new work** → Accept this consequence
  now rather than maintaining speculative registry readiness.

## Migration Plan

1. Add and test the root entry while refactoring the coordinator to direct
   source qualification.
2. Adapt all route and safety tests to the qualified clone and verify the full
   create/install/upgrade loop before deleting package acquisition code.
3. Remove the packer, package template, package-only tests, and live package
   references in one commit so no supported half-state remains.
4. Run focused and complete validation, then perform Human Acceptance directly
   from a normal clean clone.

Before Human Acceptance, run the documentation standard's independent
fresh-reader check over the rewritten entry path and disposition its comments
and limitations separately from lifecycle review and owner acceptance.

Rollback before acceptance is an ordinary source revert to the pre-change
checkpoint. No migration is required in already installed projects: their
v1/v2 source commit/tree and predecessor evidence remain supported. The
retired tarball is not converted or preserved as an operational fallback.
