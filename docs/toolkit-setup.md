# Set up or update the Governance Kit

This guide is the detailed reference for source-free bootstrap, the installed
upgrade launcher, and the incoming repository-root `osgk` command.
For the short journey, start with [Get started with the Governance
Kit](getting-started.md). Accepted OpenSpec specifications remain the normative
behavior contracts; this guide explains the supported setup paths.

## Authenticate and freeze the release

The supported external commands in Getting Started use GitHub CLI and one
explicit absolute target. GitHub CLI must have exactly one active, secure login
for `github.com` that can read the private canonical repository. Setup never
switches accounts, broadens scopes, exposes the token or private URL, offers a
write operation, or treats broader account permissions as publication
approval.

Bootstrap resolves the highest stable SemVer annotated tag once. It displays
the non-secret host/account, tag, commit, tree, endpoint fingerprint, and local
launcher SHA-256 before incoming execution. Moving `main`, a lightweight tag,
tag drift, a missing digest, and mutable streamed content are refused.

The launcher creates an unpredictable single-owner temporary Git repository
outside the target. It fetches only the selected tag and any advertised stable
predecessor tag needed by release evidence. It rejects shallow or promisor
state, extra refs, unreachable objects, submodules, hooks, filters, includes,
URL rewrites, replacements, alternates, and lazy network access. Verification
then runs offline over the exact tag, commit, tree, distribution, compatibility,
and predecessor closure.

Before acquisition, bootstrap leases the canonical existing Git root or the
canonical absent target and its parent filesystem identity. It rechecks that
lease before target inspection and, for an existing target, again before the
approved mutation. Resolution or filesystem-identity drift stops instead of
handing a different target to the incoming installer.

The bounded repository, not a source archive, package, or retained checkout,
preserves Git identity. A normal canonical full clone remains accepted for
source maintenance, but it is no longer required for ordinary setup.

The exact runtime prerequisite is `@fission-ai/openspec@1.8.0`. A contained
generation canary verifies OpenSpec and selected-agent integration without
writing source or target. Runtime failure reports the requirement; the utility
does not install global packages.

## Understand target classification

Read-only assessment classifies one named target:

- an absent path may use create-and-install;
- a clean Git project without Governance Kit state may use install;
- a valid recognized-current installation may use upgrade or
  `already-current`; and
- legacy, damaged, partial, ambiguous, divergent, or unsupported state stops.

The `governance-fingerprint/v1` classifier reads only allowlisted governance
paths and callback-neutral Git metadata. It does not search product files,
infer ownership, merge wrappers, or devise cleanup. Invocation authorizes
qualification, the canary, and assessment, but no target write, recovery,
remote effect, package administration, push, publication, or product work. No
second target-read approval is required for this bounded assessment.

## Create or install into a clean project

For an absent target, the command asks before creating the local Git project
and again before installing. Success leaves two clean local commits and no
remote. Failure before creation completes leaves the target absent.

For an existing clean Git project, the target must be its root, be on a branch
with a commit, and contain no Governance Kit or OpenSpec state. It may have one
safe GitHub identity or no remote; the utility never creates or changes one.
Successful installation creates one verified local commit.

The payload is the tracked `.openspec-kit/` distribution, managed `AGENTS.md`
block, generated `openspec-*` integration, and projected `osgk-*` workflows.
Source roadmaps, active changes, tests, source documentation, packages, and
product data are excluded.

## Upgrade or report already-current

Recognized-current setup accepts only verified predecessor state:

- A valid v1 record identifies its original public plan, source release,
  baseline, result checkpoint and tree, committed state blob and managed paths,
  with required predecessor source objects present.
- A valid v2 record binds its committed public plan, applied-from baseline,
  operation paths, state blob, and managed identities to exactly one result
  checkpoint in target ancestry.

For v2, an ordinary linear rebase of that checkpoint remains recognizable when
the latest repository is clean, the recorded applied-from commit remains in the
bounded first-parent history, every intervening commit changes only
project-owned paths, and the replayed checkpoint reproduces every recorded
managed identity. A merge gap, ambiguous replay, or any intervening managed
change—including one later restored—stops unsupported. Do not restore obsolete
ancestry or edit installed state to make an upgrade pass.

For both formats, the complete root `AGENTS.md` identity proves the exact
historical result checkpoint. After that checkpoint, only its one marked
Governance Kit block is a managed surface. Later project commits may change
instructions before or after the block. Recognition validates the checkpoint
and current block against the predecessor source and refuses missing,
duplicate, malformed, reversed, or changed boundaries. Upgrade replaces only
that block and preserves every surrounding byte, including whitespace and the
presence or absence of a final newline.

The v1 and v2 labels name tool-owned record formats. Owners do not select, edit,
or repair them. A later supported tag selects one exact incoming commit and
tree. It is not a latest-version resolver and does not prove predecessor
compatibility. Upgrade still requires committed predecessor evidence and
object closure.

The installed command is `node .openspec-kit/bin/osgk-upgrade.mjs`. It resolves
exactly the Git root structurally containing that launcher and passes only that
candidate to the same acquisition path. It never interprets installed state or
uses old installed mutation logic. Failure to bind one root directs the user
to external bootstrap.

If complete v2 recognition records the same incoming commit and tree, setup
returns `already-current` without a mutation plan, approval, write, or
checkpoint. Malformed or future records, missing or uncommitted state, absent
objects, ambiguous checkpoints, non-ancestry, managed drift, legacy markers,
or partial installation stop unsupported. Matching a tag never bypasses this.

## Review and approve the exact plan

Install and upgrade assessment creates deterministic private and public plans
with SHA-256 identities. The private plan binds local roots, branch or optional
worktree facts, and replay inputs. The public plan contains only safe portable
source, target, operation, runtime, topology, validation, checkpoint, and
recovery facts; it omits raw remotes, paths, credentials, arbitrary refs,
product content, and temporary values.

Before mutation, the command displays the exact plan and asks the owner to type
`approve`. Apply recomputes every bound fact and refuses drift before writes.
Replay means this recomputation: apply proceeds only when the newly observed
facts reproduce the approved plan exactly; it never reuses stale approval.
Direct operation on the clean current branch is normal. Optional linked
worktree isolation must be explicitly requested and binds the common Git
directory, all checkouts and registrations, one absent root, and one new ref.

## Apply and verify the checkpoint

Apply writes only disclosed paths, replaces only the validated managed block in
root `AGENTS.md`, runs supported OpenSpec generation under isolated settings,
verifies workflows, and writes the public plan and installed state last. The
complete assessed input remains bound to replay, so a project-owned edit after
approval also stops before writes. Contained Git disables callbacks, hooks,
signing, pagers, editors, maintenance, replacement objects, and unsafe
configuration or transforms.

The helper reports checkpoint candidates but does not stage or commit. The
governing agent stages approved paths, verifies index bytes, creates one local
checkpoint, and verifies its parent, tree, changed paths, state blob, clean
status, and position at target `HEAD`. Installed state is valid only when its
exact blob is committed in that verified checkpoint.

## Stop and recover safely

Assessment failure changes nothing. Failure after writes reports completed
operations, changed paths, the missing successful checkpoint, and two choices:
retain and inspect, or request separate exact recovery authority. It never
automatically resets, checks out, cleans, retries, removes a worktree or ref,
pushes, or publishes.

Do not delete governance files merely to make an unsupported target pass. A
manual cleanup is a separate governed project change, followed by a clean
checkpoint and a fresh setup invocation.

Acquisition cleanup is separate from target recovery. It rechecks the owned
temporary root, device, type, links, and descendant inventory. An unchanged
tree is removed. Any mismatch retains only that `file:` path and reports
`acquisition-cleanup-uncertain`; setup never recursively deletes an uncertain
path or discards the incoming installer's target result. Authentication,
discovery, fetch, integrity, incoming-installer, interruption, and cleanup
failures expose only their stable code and allowlisted recovery fields.

For runtime and generated-workflow ownership, read [Use OpenSpec with the
Governance Kit](../.openspec-kit/docs/openspec-integration.md). For permission
and lifecycle boundaries, read
[Governance](../.openspec-kit/GOVERNANCE.md).
