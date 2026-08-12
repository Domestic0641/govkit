# Upgrade a recognized current Governance Kit installation

Use the canonical source checkout's root `osgk` command to move one valid current
installation to one exact incoming source commit. The `osgk` CLI qualifies
that clean full checkout, then invokes the Toolkit Sync
workflow internally for assessment and apply. `osgk-toolkit-sync` is the
agent-facing workflow name used for maintainer diagnostics; owners normally
run the `osgk` command from the getting-started guide. This release does not
migrate arbitrary historical, legacy,
damaged, partial, Roadmap Kit, or locally modified installations.

A later release is selected only by the exact supported tag named by its
documentation. The selected tag resolves one incoming commit and tree; it is
not a latest-version resolver and does not prove predecessor compatibility.
The retained committed predecessor evidence and required object closure still
control recognized-current upgrade. Selecting the same exact released source
preserves the existing `already-current` no-op.

For the exact command, begin with [the single-command three-path getting-started
guide](getting-started.md).

## What Toolkit Sync accepts

Toolkit Sync recognizes only these predecessor states:

The terms `v1` and `v2` below name tool-owned installation-record formats.
Owners do not identify, edit, or repair these records; the utility validates
them and either recommends a route or stops safely.

- A valid v1 state is accepted when incoming source evidence identifies its
  original public plan, source release, installation baseline, result
  checkpoint, and result tree. The target must still contain that checkpoint,
  its exact state blob and managed paths, and the required predecessor source
  objects.
- A valid v2 state is accepted when its committed public plan, applied-from
  baseline, operation paths, state blob, and managed identities locate exactly
  one result checkpoint in target ancestry.

When complete v2 recognition succeeds and its recorded source commit and tree
equal the incoming source, `osgk` reports `already-current` and exits
successfully without a mutation plan, approval prompt, write, or checkpoint.
Matching source fields never bypass the rest of v2 recognition.

In both cases, later commits may change project-owned files. They must not
change the installed state, managed `AGENTS.md` block, kit payload, generated
OpenSpec workflows, projected Governance Kit skills, or managed configuration.

Malformed v1/v2, an unsupported future schema, missing or uncommitted state,
missing evidence or Git objects, ambiguous checkpoints, non-ancestry, legacy
or Roadmap Kit markers, partial installation, and local managed-file drift all
stop without an upgrade plan. Toolkit Sync does not search unrelated history,
inspect product content, infer ownership, merge local wrappers, or repair the
target.

## What invocation permits the agent to read

When you run `osgk` and name a target—or explicitly invoke the agent-facing
`osgk-toolkit-sync` workflow for maintainer diagnostics—you authorize one
read-only `recognized-current-assessment/v1`. No additional read approval is
required. The assessment contains:

- callback-neutral Git identity, commit, tree, clean status, ancestry, refs,
  worktrees, registrations, remotes, and configuration safety metadata;
- the exact installed state and committed public predecessor evidence;
- every predecessor and incoming distribution path;
- the managed `AGENTS.md` block;
- generated `openspec-*` and projected `osgk-*` paths;
- Git/OpenSpec configuration that can change execution behavior; and
- exact incoming destination and collision paths.

Every content entry identifies its normalized repository-relative path,
expected regular-file type, no-follow rule, maximum size, and UTF-8 or binary
treatment. Product files, data, ordinary documentation, dependencies, caches,
and ignored or untracked contents are outside the manifest and remain unopened.
If assessment needs anything else, it stops unsupported instead of widening
its reads.

Assessment authorizes no write, staging, checkpoint, recovery, remote change,
package administration, push, publication, or product work. Direct-source
qualification provides no portable artifact, tarball digest, registry
identity, or offline bundle: trust is bound to the exact canonical clean
checkout and its complete local object graph.

## What the upgrade plan contains

Assessment creates two deterministic RFC 8785 JSON payloads and their SHA-256
identities:

- The private execution plan contains local roots, current branch, optional
  private ref, all worktree/common-Git facts, exact predecessor observations,
  and every replay input needed to mutate safely.
- The public plan contains portable source and target identity class, commits
  and trees, predecessor public identity, operation inventory, runtime
  contract, safe topology marker, validation and checkpoint intent, and the
  fixed assessment time.

The public plan omits raw remotes, local paths, arbitrary refs, credentials,
product contents or hashes, command output, temporary paths, and other
execution-only values. A local-only target gets a `local-only` marker plus Git
object facts; it never receives an invented hosted identity or path digest.

Apply recomputes both plans. Any changed source or target commit, tree, status,
remote identity, predecessor fact, runtime, operation, topology, validation,
checkpoint, or recovery input invalidates approval before writes.

## What exact mutation approval covers

After read-only assessment, the agent must present and obtain Direction naming:

- the sanitized target identity class and immutable incoming source;
- predecessor identity and both plan IDs;
- every ordered file write or removal;
- supported OpenSpec update and selected tool roots;
- direct current-branch or optional-worktree topology;
- contained Git, validation, staging, and local checkpoint steps; and
- the dirty-state failure ledger and non-destructive recovery boundary.

For an owner running `osgk`, this Direction is the displayed mutation plan and
the interactive `approve` response described in Getting Started.

Direct operation on the clean current branch is normal. Optional worktree
isolation must be requested explicitly and binds the common Git directory,
every existing checkout and registration, an absent root, and one new private
ref. Toolkit Sync never changes a remote and never pushes or publishes.

## How apply and checkpointing work

The incoming helper replays the unchanged plan, updates the exact tracked kit
payload, replaces only the managed instruction block, runs supported OpenSpec
`update --force` under isolated generation configuration, verifies generated
workflows, projects the canonical incoming `osgk-*` skills, checks the scoped
diff and preserved Git topology, writes the public plan, and writes v2 state
last.

The helper does not stage or commit. The governing agent stages only the exact
approved paths with the same callback-neutral Git environment, verifies index
blobs against planned bytes, creates one explicit local checkpoint, and checks
its parent, tree, changed path set, state blob, clean status, and position at
target `HEAD`.

The state file saying `success` is not enough. It becomes valid only when its
exact blob is in that verified checkpoint at `HEAD`. Every later Toolkit Sync
invocation fails closed on dirty, uncommitted, differently committed, or
non-`HEAD` state.

## What happens on failure

Assessment failure changes nothing. Apply failure preserves the exact partial
state and reports completed operations, changed paths, missing successful
checkpoint, and two choices: retain and inspect, or request separate authority
for an exact recovery. It never resets, checks out, cleans, retries, removes a
worktree/ref, pushes, or publishes automatically.

Checkpoint failure leaves the state invalid even if the helper wrote it. A
later recovery needs exact owner approval. If the repository is unsupported
rather than partially mutated, the owner and agent may handle a manual cleanup
as a separate governed project change and retry Toolkit Sync after a clean
checkpoint.

Read [Install into a clean project](toolkit-installation.md) for the shared
source, runtime, generated-integration, payload, approval, and preservation
contracts.
