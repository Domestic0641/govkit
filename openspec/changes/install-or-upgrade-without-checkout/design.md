## Context

See [proposal.md](proposal.md) for motivation and confirmed scope. The current
root `osgk` command already owns target classification, exact disclosure,
interactive approval, mutation, validation, checkpointing, and failure
reporting, but its source qualifier requires a complete clean canonical clone.
Item 1 established a contained GitHub CLI identity and secret-handling boundary
for the private canonical repository. The accepted release identity remains an
annotated tag plus exact commit and tree; recognized upgrades also require a
bounded set of predecessor Git objects and source-side evidence.

The owner confirmed the minimum-sufficient direction on 2026-09-02: start with
authenticated minimal Git acquisition, not a new release artifact, and stop
for plan reconciliation if focused feasibility evidence disproves that route.
The roadmap and archived source-free improvement packet provide the strategic
and advisory bases respectively.

## Goals / Non-Goals

**Goals:**

- Remove the user's need to prepare or retain a Governance Kit checkout while
  retaining the accepted Git release and installer trust chains.
- Give external bootstrap and installed-repository upgrade one acquisition
  implementation and one incoming-installer handoff.
- Keep credentials, temporary material, targets, and mutation authority inside
  explicit and independently verifiable boundaries.
- Prove the user's complete Linux, macOS, and Windows journeys with the least
  elaborate faithful mix of fixtures, platform checks, and bounded human
  observation.

**Non-Goals:**

- Public distribution, package registries, a general authentication framework,
  arbitrary version selection, unattended mutation, damaged-state repair, or
  persistent caching.
- Replacing the Toolkit Sync engine, weakening target approval, or letting an
  older installed launcher interpret a newer payload.
- Creating a GitHub Release or other publication effect under planning or
  execution authority. Such a fallback requires reconciled planning and later
  separate publication authority.

## Decisions

### Use a bounded temporary Git repository as the release container

The acquisition layer creates an unpredictable single-owner directory outside
the target, initializes a callback-neutral Git repository, and uses contained
GitHub CLI identity through a process exposing only allowlisted read operations
to discover and fetch the selected annotated tag plus
only the supported predecessor refs and objects declared by release evidence.
It disables prompts, hooks, includes, URL rewrites, filters, replacement and
alternate objects, submodules, and lazy network access. After fetch, it proves
that the object database is complete for the declared closure and contains no
unapproved ref or object reachability before materializing the incoming tree.

This keeps commit, tree, tag-object, and predecessor verification in Git's
native identity model and requires no duplicate manifest authority. A normal
full clone is rejected as the supported terminal route because it defeats the
confirmed lightweight outcome. A GitHub source archive is rejected because it
does not preserve the accepted annotated-tag and predecessor object claims.

### Make feasibility the first execution gate

Before changing public commands, execution builds a disposable canonical-shaped
repository with multiple supported tagged predecessors and proves that the
contained fetch can acquire a deterministic, non-shallow, non-promisor closure,
operate offline after acquisition, and satisfy the current source and upgrade
qualifiers after their smallest necessary input-boundary refactor.

Support means every accepted identity and predecessor claim remains provable
without unrelated history. Contradiction means a required claim cannot be
reconstructed from explicitly fetchable immutable Git refs or objects under
the private server contract. An inconclusive result also stops. Neither result
permits silently fetching full history or weakening a claim. A contradiction
returns to Plan Review and Change Update to consider the smallest private
artifact; it does not authorize building or publishing one.

This is deterministic feasibility validation, not a scored experiment: the
required observations and pass/stop rules are exact, and no statistical
inference or persistent proof apparatus is needed.

### Keep bootstrap small, inspectable, and release-bound

Getting Started supplies platform-appropriate bootstrap commands that use
GitHub CLI to resolve the private repository and frozen stable tag, write a
small launcher to an owned local temporary file, display the selected
non-secret identity and launcher digest, and execute it only after its content
is bound to that immutable tag. POSIX retrieval uses the non-JSON raw media
type so GitHub CLI writes response bytes without JSON escape processing;
PowerShell continues to decode the Contents API base64 field. Both paths verify
the resulting Git blob before execution. The launcher contains acquisition
coordination, not installation policy. Linux/macOS and PowerShell syntax may
differ, but their identity, consent, redaction, and cleanup states share one
protocol and fixture model.

Mutable `curl | sh`, GitHub CLI extensions, globally installed packages, and
package-manager bootstraps are rejected: they either execute unfrozen content
or create a second installation lifecycle. Implementation must prefer a GitHub
CLI API/download operation whose output is written and verified before local
execution. Focused evidence includes content whose source spelling is changed
by JSON-aware raw output but preserved by the selected byte path. If current
GitHub behavior cannot make that binding trustworthy,
the feasibility gate stops for plan reconciliation.

### Install one repository-bound launcher

The distributable payload adds a small launcher whose candidate target is the
exact Git root structurally containing that launcher. It performs no semantic
installed-state classification or target writes. It calls the shared
acquisition layer, passes the frozen candidate target, and invokes the acquired
release's root installer, which alone decides whether state is recognized,
current, damaged, or unsupported. Failure to bind one containing Git root points
to external bootstrap without interpreting installed state.

The installed launcher may be old, so its acquisition protocol is deliberately
small and versioned. The incoming release validates compatibility before using
the target. Automatic launcher self-update and a second updater are rejected.

### Adapt qualification inputs without splitting authority

Source qualification gains an admitted bounded-source class whose proof is the
verified temporary Git repository, exact allowed refs/object closure, clean
materialized tree, and the existing distribution/release evidence. Downstream
assessment receives the same authoritative commit, tree, payload, and
predecessor facts it receives today. The incoming `osgk` coordinator remains
the sole owner of classification through checkpoint verification; acquisition
cannot construct or approve a helper mutation plan.

### Treat cleanup as a terminal result

Acquisition records the temporary root's canonical path, owner, device, type,
and expected descendant inventory. Cleanup reopens and compares those facts
without following links. A mismatch retains the path and reports it through a
bounded escaped field; it never recursively deletes uncertainty. Installer
failure and approved target changes remain governed by the existing failure
ledger and are never rolled back as acquisition cleanup.

### Preserve evidence labels and user starting points

Automated Evidence uses focused deterministic checks for release discovery,
object closure, offline verification, hostile Git configuration, redaction,
target binding, frozen-release drift, and cleanup. One complete external
install journey and one installed upgrade followed by `already-current` prove
the two new public handoffs. Existing incoming-installer tests remain the
owner of unchanged target classes, cancellation, interruption, post-write
failure, checkpoint, and recovery behavior. Platform-native CI or honestly
labeled emulation covers only distinct Linux, macOS, and Windows launcher/path
risks. Broader suites run when a named shared or release boundary changes, not
after every local correction or automatically during every publication.
Release publication therefore runs only the focused release-critical profile
in the detached candidate clone before the push: OpenSpec and accepted-
specification checks, runtime-dependency verification, the fast tier, and
release-delta integrity. The four integration files remain available under
their affected-change and deliberate-run triggers. The
post-push fresh canonical clone retains exact annotated-tag, commit, tree,
history-completeness, and clean-checkout verification but does not rerun the
same behavioral suite against the identical qualified tree. Human Acceptance
begins at the documented external and installed commands and assesses whether
the actor can identify the account, release, target, effect, and actionable
failure without maintaining a source checkout.

Real private downloads or credential changes are separately authorized
operational observations. Fixture results prove modeled behavior only; they do
not prove production access or permission scope. Earlier accepted installer,
upgrade, and Item 1 evidence may be reused only for unchanged claims with its
original conditions and limitations.

Retained verification follows the family-level account in the active
`proportional-test-evidence-architecture` improvement: every material family
must protect an accepted claim and credible recurring risk, add unique value,
use the cheapest faithful level, have an intentional trigger, and state when
it should be narrowed or retired. Test construction effort does not give a
fixture permanent product scope.

## Risks / Trade-offs

- **Git servers may not expose arbitrary predecessor objects through a bounded
  fetch** → Fetch only advertised immutable supported tags first; make exact
  object-closure feasibility the initial stop/go gate.
- **A minimal Git repository could accidentally become partial or contact the
  network during proof** → Reject shallow/promisor state, disable lazy fetch,
  snapshot object/ref inventories, and rerun verification offline.
- **The initial launcher has a bootstrap trust problem** → Acquire it through
  GitHub CLI, bind it to the frozen annotated tag and digest before execution,
  and stop rather than execute mutable streamed content.
- **Cross-platform launchers may drift semantically** → Keep platform shells
  as thin adapters over one Node acquisition protocol and exercise their
  distinct quoting, permissions, path, interruption, and cleanup behavior.
- **Old installed launchers may not understand future acquisition metadata** →
  Version the narrow handoff, let the incoming release decide compatibility,
  and fail with an upgrade instruction instead of guessing.
- **Temporary cleanup is vulnerable to local races** → Bound claims to the
  ordinary single-owner, non-privileged-concurrent-adversary model; retain and
  report uncertainty rather than claiming adversarial deletion safety.

## Migration Plan

1. Prove the minimal Git acquisition premise in disposable fixtures before
   altering public entry points. Stop for plan reconciliation on contradiction
   or inconclusive evidence.
2. Refactor source qualification only enough to admit the verified bounded
   temporary repository while preserving existing full-clone behavior during
   development and all downstream identities.
3. Add the shared acquisition coordinator and thin external platform adapters;
   then add the repository-bound installed launcher to the distribution.
4. Exercise the new entry points and existing root-checkout path in focused
   tests. Update Getting Started and Toolkit Setup only after commands and
   failure outputs are stable.
5. Release qualification may prepare local candidate evidence, but any private
   publication or production acquisition remains separately authorized.

Before acceptance, rollback is ordinary Git restoration to the reviewed-plan
base. No implementation step may delete user targets, credentials, published
refs, or an unverified temporary path.

## Documentation Plan

| Scope element | Audience and lasting need | Document and location | Action | References to update | Proof |
| --- | --- | --- | --- | --- | --- |
| External bootstrap and repository-bound upgrade entry points | New and existing Kit users need copyable commands and a clear choice based on where they start | `.openspec-kit/docs/getting-started.md` | UPDATE | Root `README.md`, `docs/README.md`, and installed setup orientation only where they link to or summarize the entry path | Documentation command tests plus Human Acceptance starting outside and inside a recognized repository |
| Authentication, immutable acquisition, target approval, failure, and cleanup details | Operators troubleshooting setup need one complete secret-safe reference | Root `docs/toolkit-setup.md` | UPDATE | Root Getting Started links and any renamed command references | Link/command checks, focused documentation tests, and representative failure observation |
| Installed repository launcher | Installed users need project-neutral orientation to find the canonical current procedure | Existing `.openspec-kit/docs/getting-started.md` | UPDATE | Distribution inventory and canonical root guidance link | Distribution-boundary tests and inspection of an installed disposable target |
| Candidate qualification for source-free setup | Release maintainers need to know which entry-point evidence is required and which external effects remain separately authorized | Existing project-owned release-readiness guidance under `docs/` as resolved from the documentation neighborhood | UPDATE | Release checklist links and focused test commands | Release documentation tests, link checks, and strict agreement with accepted specs |
| Source-repository orientation | Prospective users need a concise explanation of what the Kit is, where to understand its operation, prerequisites, and the three supported setup choices before entering detailed commands | Root `README.md` | UPDATE | Canonical Getting Started, Toolkit Setup, installed Kit orientation, and maintainer documentation | In-context writing evaluation, link checks, and focused documentation assertions |
| Installed-project orientation | Existing users need upgrade and `already-current` as the primary operational entry point, with fresh installation delegated to the canonical repository guide | `.openspec-kit/README.md` | UPDATE | Installed Getting Started and primary owner-action references | In-context writing evaluation, distribution validation, and focused documentation assertions |

No new standalone guide is planned: the existing progressive-disclosure path
already separates the concise starting journey from detailed setup mechanics.
Execution must inspect the documentation neighborhood before editing and may
narrow reference updates when direct links show they are unaffected.

The long platform bootstrap blocks remain canonical in root Getting Started
because they visibly establish initial launcher identity before execution. The
READMEs summarize prerequisites and installation choices but do not duplicate
those blocks. A shorter command that streams downloaded content, omits blob
binding, or hides the same ceremony is not an improvement. A true one-command
entry point requires a separately planned trusted distribution mechanism and
is not part of this correction.
