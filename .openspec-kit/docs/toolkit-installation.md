# Install the Governance Kit into a clean Git project

Use Toolkit Sync when a clean Git project has no Governance Kit or OpenSpec
state. The target may have one safe GitHub identity or no remote. Toolkit Sync
never creates or changes its remote.

For exact commands, start with [Get started with the Governance
Kit](getting-started.md). That guide covers a new local repository, an existing
clean repository, and a recognized-current upgrade. Keep the clean canonical
source clone separate from the target; do not clone the kit inside the project
that will receive it.

## What invoking Toolkit Sync authorizes

From a clean source checkout whose sanitized identity is exactly
`Domestic0641/openspec-governance-kit`, ask the agent:

> Use `osgk-toolkit-sync` to assess `<target repository>` for a clean install
> on its current branch.

Naming the target authorizes the bounded read-only classifier assessment. It
requires no second target-read approval and writes neither repository. It does
not authorize the generation canary, target mutation, staging, checkpoint,
recovery, package administration, remote effects, product work, push, or
publication.
At this point the agent may inspect only the bounded governance surfaces; it
cannot create the canary or change the target.

The same safe parser accepts credential-free HTTPS, GitHub's literal `git@`
form, and `ssh://git@github.com/`. Credentialed, aliased, conflicting, or
otherwise unsafe remotes fail closed without displaying the sensitive value.
A target with no remote is recorded publicly as `local-only` plus commit and
tree facts. Its absolute path and branch remain private.

## How a target is classified

The shared `governance-fingerprint/v1` contract checks only allowlisted
governance entry points and callback-neutral Git metadata. It returns one of:

- `clean-install`: eligible for installation;
- `current-installation`: route to the recognized-current upgrade assessment;
- `recognized-legacy`;
- `damaged-or-partial`; or
- `ambiguous`.

Only `clean-install` may install. Valid current state routes to [the focused
upgrade workflow](toolkit-upgrade.md). Every other non-clean result stops as
unsupported. Toolkit Sync does not broaden reads, perform a repository-wide
search, infer ownership, merge wrappers, or devise a cleanup plan.

Ordinary ignored content outside governance, configuration, and planned roots
is not opened and does not make the target dirty. Ignored overlap with a
managed or execution-affecting path blocks with a stable reason.

## Runtime and contained generation

The exact global prerequisite is `@fission-ai/openspec@1.8.0`. Toolkit Sync
runs the accepted structured preflight. If it fails, it reports this command:

```sh
npm install --global @fission-ai/openspec@1.8.0
```

This is help, not an action. Toolkit Sync never invokes npm or changes package,
network, cache, prefix, executable, proxy, credential, normal OpenSpec, or
agent state. A later invocation reruns full preflight.

Before assessment relies on generated integration, the workflow asks for exact
approval to create one unpredictable canary under a named owned temporary
parent. It discloses the creation marker and filesystem identity, isolated
OpenSpec and agent homes, no-update and telemetry settings, selected tools,
expected paths, validation, identity-bound no-follow cleanup, and failure
output. The canary writes neither Git repository. If its identity or type
changes, cleanup stops and retains it.

The clean source compatibility contract selects the tools—currently Codex.
After later target approval, supported OpenSpec `init` runs directly in the
target under isolated generation settings. Generated `openspec-*` workflows
remain project-owned upstream output. Canonical incoming `osgk-*` skills are
verified and projected into every qualified repository-local selected-tool
root.

## Plans and exact approval

Assessment creates deterministic v2 private and public plans. Both use RFC
8785 canonical JSON and SHA-256 identities and share one fixed `assessedAt`
time. The private plan binds local roots, current branch, optional private ref,
and replay facts. The public plan contains only portable safe identity,
operation, runtime, topology-marker, validation, checkpoint, and recovery
facts. It excludes raw remotes, paths, arbitrary refs, credentials, command
output, temporary values, and product content.

Direct mutation on the exact clean current branch is normal. Optional linked
worktree isolation must be selected explicitly and binds every existing
worktree/registration, the common Git directory, one absent root, and one new
private ref. An occupied or changed fact refuses before payload writes.

Target mutation requires exact Direction naming:

- safe target disclosure, immutable source, and both plan IDs;
- every tracked and untracked target path;
- managed block, selected tools/roots, and supported OpenSpec setup;
- direct or optional-worktree topology;
- runtime, contained Git, validation, staging, and local checkpoint; and
- failure reporting and the non-destructive recovery boundary.

Apply recomputes every bound input and refuses drift before writing.

## Payload, preservation, and checkpoint success

The payload is exactly tracked `.openspec-kit/` files from the distribution
manifest, the canonical managed `AGENTS.md` block, project-owned generated
OpenSpec state, and projected custom workflows. It excludes source roadmaps,
active changes, tests, source documentation, product packages, and product
data.

The contained Git environment clears inherited overrides, disables callbacks,
hooks, signing, pagers, editors, maintenance, and replacement objects, and
rejects dangerous local configuration, grafts, filters, encodings, and
attribute transforms. Preservation checks the target commit/tree, exact
operation allowlist, scoped diff, index blobs, refs/registrations, and all
existing checkouts without reading product contents merely to hash them.

The helper writes the portable public plan and then v2 installed state last. It
reports exact checkpoint candidates but does not stage or commit. The governing
agent stages only approved paths, verifies index bytes, creates one explicit
local checkpoint, and verifies its parent, tree, changed path set, state blob,
clean status, and position at target `HEAD`.

Installed state is not valid merely because the file says `success`. Its exact
blob must be contained in the verified approved checkpoint at `HEAD`. Every
later install or upgrade fails closed otherwise.

## Failure, recovery, and later work

Failure after writes reports completed operations, changed paths, missing
successful checkpoint, and two choices: retain and inspect, or request new
authority for exact recovery. Toolkit Sync never automatically resets,
checks out, cleans, retries, removes a worktree/ref, stages, commits, pushes, or
publishes.

An unsupported repository may receive a manual cleanup commit through a
separate governed target change. That is permissible, but Toolkit Sync does
not silently perform it. Retry only after the target is clean and checkpointed.

After successful installation, a fresh selected-agent session proves runtime
and workflow discovery, then stops. The owner must independently authorize any
product roadmap, plan, execution, acceptance, completion, push, or publication.

Read [Use OpenSpec with the Governance Kit](openspec-integration.md) for the
generated-workflow and runtime contracts, and [Governance](../GOVERNANCE.md)
for permission and lifecycle boundaries.
