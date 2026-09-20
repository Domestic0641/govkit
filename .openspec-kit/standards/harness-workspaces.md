# Harness workspace adapters

Use this standard only for version-sensitive workspace and session placement
in Codex, Pi, and Paseo. Operations owns universal Git identity, lineage,
authority, and safety. Isolated-agent profiles own reviewer role, model,
packet, tool, and fallback semantics. A harness supplies placement or transfer;
it never grants lifecycle authority or makes its metadata more authoritative
than Git.

## Continue from Change Initiate

After admission, Change Initiate asks Operations to find or create the exact
governed branch and workspace. If the current session is already rooted in a
workspace that can be adopted safely, attach or reuse it and continue. If the
branch is checked out in another eligible workspace, use a supported transfer.
When the active harness cannot transfer the session safely, prepare the exact
workspace and return one fresh-session handoff containing its path, branch,
trusted checkpoint, next lifecycle action, and unresolved decisions. Never ask
the owner to reconstruct routine branch or worktree state.

## Compose supported harnesses

Codex and Pi may operate at the same time on different machines or workspaces.
Paseo may host either or both; it is a workspace manager, not an alternative
governance authority. Before cross-machine reliance, apply the selected
repository publication policy and verify the exact remote tip. Every process
must independently pass Operations' common Git checks on entry and handoff.

### Codex

Treat a managed worktree as detached until Git proves otherwise. Attach the
governed branch only when its exact tip is qualified and it is not checked out
elsewhere. Use supported Handoff for Worktree/Local transfer. Permanent
worktrees and `.worktreeinclude` are optional; copy only selected ignored setup
files and never credentials or broad private machine state.

### Pi

Start a fresh session in the selected worktree or resume a session already
rooted there. Do not rely on a shell `cd`, `process.chdir()`, or an extension to
move a live session unless the installed version is directly shown to rebuild
commands, Git identity, context files, extensions, autocomplete, and displayed
branch for the new directory. When that proof is absent, use the exact
fresh-session handoff rather than implying transparent continuation.

### Paseo

#### Paseo workspace admission

Apply this rule before change-relative mutation. First probe applicability;
apply admission only when the probe reports Paseo evidence. Native Codex and
Pi operation keeps its existing adapter and needs no Paseo installation,
workspace, replacement session, or archive.

Before change-relative scaffold creation, protected planning writes,
implementation, presiding review or acceptance records, or completion
mutation, run `.openspec-kit/bin/paseo-workspace-admission.mjs`. Operations
supplies Git identity, branch, checkpoint, worktree, dirt, publication, and
active-operation facts. This adapter supplies Paseo project/workspace,
provider, CLI/daemon/active-client compatibility, capabilities, and placement
facts. It uses public `paseo --host <qualified-target> ls --json` for usable
daemon RPC evidence and public `provider ls --json` through the same launcher
and explicit target for provider availability. It does not invoke aggregate
`status --json`; absent daemon-version identity remains a compatibility
warning. The lifecycle consumer supplies its intended effect and required
checkpoint. Exact agent identity may be observed for provider handoff,
postcondition verification, or completion cleanup.

The machine-readable result is exactly `admitted-here`,
`manual-handoff`, `workspace-created`, `read-only-remote`, or `blocked`.
Consumers must not reinterpret `blocked`. If `PASEO_CLI` is present, validate
and use that exact launcher; only when it is absent may the adapter resolve
`paseo` from `PATH`. Both public evidence commands use the same explicit
qualified daemon target. A failed or malformed command, implicit, conflicting,
or inconsistent target, or missing, disabled, error, or unavailable provider
blocks with exact diagnostics. Environment variables, active-agent presence,
and aggregate status fallback providers do not substitute. Admission requires
the declared capability contract for the selected provider/session plus
provider availability; those capabilities are a declared baseline rather than
an independent runtime probe. The observed CLI, daemon, and active-client
versions provide diagnostic context rather than a version gate. The client kind and version are
caller-supplied qualification inputs rather
than independently observed active-client facts.
Command availability,
shell `cd`, `git -C`, or process-directory rebinding is insufficient. The
tested baseline is CLI `0.8.0`, daemon `0.8.0`, and iOS `0.8.0`. A different
version or client produces a warning, not a stop. OSGK assumes compatibility
when the required capabilities pass and no concrete incompatible behavior is
known; concrete incompatibility still blocks admission.
Codex and Pi are qualified by provider/session availability and the required
capabilities, not by a universal model allowlist. A model whose identity
differs from the tested journey does not by itself block admission; a specific
model is treated as unsupported only when model-specific incompatible
behavior is recorded. The tested Pi journey recorded that the installed
default model failed and that an explicit fallback worked; those facts remain
bounded evidence for that journey, not a general rule about other models.

Keep repository Local on the qualified default branch. Use `branch-off` from
the qualified base only for initial creation. Reuse the one exact workspace
for an established change; when it is absent, use `checkout-branch` for the
qualified existing branch and checkpoint. Never recreate an established
change from the default branch. A same-named published branch may establish a
missing local ref only at the exact verified checkpoint; never derive that ref
from the default branch. Verify the canonical worktree, then return a copyable
fresh-session handoff. Do not start, resume, configure, wait for, or monitor a
replacement Codex or Pi agent. Preserve exact structured
recovery diagnostics for missing lineage, compatibility warnings, missing
capabilities, duplicate, dirty, divergent, nested, or active-Git state.

When OSGK manages Paseo workspace creation, OSGK supplies the governed
`change/<change-name>` branch and workspace identity. Creation omits
first-agent naming context, the returned workspace's exact identity, branch,
checkpoint, and cleanliness are verified, and only then is a manual
fresh-session handoff returned. Paseo hosts the workspace; it does not rename
or replace the OSGK-managed identity. A missing-workspace reconstruction
follows the same create -> verify -> handoff order. Multiple active destination
agents are an ambiguity stop resolved by the owner, not by automatic selection.
Do not supply a prompt or naming payload whose only purpose is to let
Paseo name the workspace.

Internal isolated review consumes its frozen packet without a durable Paseo
workspace. True cross-machine or owner-operated external review uses a
separately authorized and verified remote checkpoint. OpenSpec archival remains
ordinary Change Complete work. Completion retains the Paseo workspace and
backing worktree by default, even after every archive-safety guard passes;
safety is not archive authority. Report the exact retained workspace and
request no decision unless the owner wants it removed.

A later exact owner Direction may name that workspace for archival after
disclosure that Paseo archive ends workspace activity, releases the backing
worktree, and may run configured teardown while retaining agent history.
Re-run admission and every integration, publication, cleanliness, recovery,
occupancy, shared-reference, terminal, service, lock, and Git-operation guard
immediately before `paseo workspace archive`. Verify the workspace is inactive,
its worktree is released, and history remains; then apply ordinary merged-branch
cleanup if still eligible. A failed or ambiguous guard retains the workspace.
Never delete its directory directly.

For initial creation, use `branch-off` from an explicitly fetched origin ref.
For an established change, search existing workspaces first and use
`checkout-branch` at the qualified published checkpoint. If an unpublished
checkpoint is unavailable on this machine, stop rather than recreate it from
the default branch. A remote-aware comparison, view, or review that derives
change identity from a published default branch is remote reliance: before its
consumer treats the governed branch as bounded to its own change, verify that
the published comparison base contains the qualified local base. A verified
sufficient relationship is current; only an insufficient or unknown
relationship that cannot be corrected safely means the view cannot establish a
bounded diff. Paseo `0.8.0` has a known upstream display defect where a
`checkout-branch` workspace can show an incorrect Files/Changes base; this does
not alter OSGK's Git lineage, does not change admission, and must not be
repaired by editing Paseo-private metadata. Operations owns the qualified ref,
Git mechanics, and lifecycle consequence.
A project may use `paseo.json` for non-secret setup, teardown, scripts, or
services. Paseo archive or teardown runs only after exact owner Direction for
the named workspace and fresh integration, cleanup, and recovery
qualification. Passing guards alone retains the workspace.

#### Refuse Local change mutation

The admission decision never admits a change mutation requested from the
current matching repository Local checkout. Instead it returns the placement
correction onto the same branch and checkpoint:

- the exact existing Paseo-owned workspace, when one exists;
- workspace creation with existing-branch semantics, when that workspace is
  absent and the established branch and required checkpoint are available; or
- a blocking result that preserves state, when they are not.

Admission does not admit the Local workspace and does not shift routine
placement back to the owner.

#### Detect applicability and stop unplaced mutation

Run the admission command's fail-safe probe (`paseo-workspace-admission.mjs
--probe`) before change-relative mutation. The probe reads the Paseo harness
environment (`PASEO_AGENT_ID`, `PASEO_AGENT_CWD`) and resolves a `paseo`
executable on `PATH`. It never invokes Paseo, needs no caller-supplied client,
provider, change, or checkpoint input, changes no state, and always exits `0`.
It returns exactly `not-paseo`, `paseo-active`, or `paseo-present-unusable`
with the fields and reason behind the outcome.

No Paseo evidence returns the fail-safe `not-paseo`, so a native run is never
stopped. Present but inconsistent evidence, such as a `PASEO_AGENT_CWD` that
disagrees with the working directory, returns `paseo-present-unusable`; the gate
then stops rather than mutating. Inherited or stale evidence is handled
conservatively for the same reason: present evidence makes the gate apply.

The probe fields were observed on one Linux Paseo-hosted Pi session at CLI
`0.8.0`. The bounded real-use observation must confirm them for the supported
journey; treat that one-host observation as a limitation rather than a
guarantee.

#### Gate preflight on the admitted placement

Ordinary existing-change preflight and bootstrap admission report the probe
outcome. When the probe reports Paseo evidence, preflight requires the admitted
placement for the exact change, branch, checkpoint, and workspace: the run's
current workspace is the one Paseo-owned workspace holding
`change/<change-name>` at the qualified checkpoint. Preflight stops before the
governed OpenSpec mutation when the placement does not hold, including when:

- the current workspace is the repository Local checkout holding the change
  branch;
- the branch or checkpoint differs from the qualified identity; or
- the qualified branch or checkpoint is unavailable.

When one qualified workspace exists, preflight reports it as the exact
correction instead of asking the owner to reconstruct placement. Bootstrap
applies the same requirement to the proposed `change/<change-name>` branch
before the scaffold. The gate proves the admitted placement; it does not
require or persist a record that the admission command ran, adds no required
preflight argument, and invokes no Paseo mutating operation. A `not-paseo`
result continues unchanged.

## Configure only what improves the project

Ordinary local Git needs no OSGK-specific extension. Codex Handoff,
`.worktreeinclude`, a Pi extension, Paseo, and `paseo.json` are optional and
version-qualified. Install or configure them only when they materially improve
the project's actual workflow. None supplies repository credentials, standing
publication authority, or a universal promise of seamless session transfer.
