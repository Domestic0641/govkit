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

Apply this rule only when Paseo is the active outer harness. Native Codex and
Pi operation keeps its existing adapter and needs no Paseo installation,
workspace, replacement session, or archive.

Before change-relative scaffold creation, protected planning writes,
implementation, presiding review or acceptance records, or completion
mutation, run `.openspec-kit/bin/paseo-workspace-admission.mjs`. Operations
supplies Git identity, branch, checkpoint, worktree, dirt, publication, and
active-operation facts. This adapter supplies Paseo project/workspace,
provider, CLI/daemon/active-client compatibility, capabilities, and placement
facts. The lifecycle consumer supplies its intended effect and required
checkpoint. Exact agent identity may be observed for provider handoff,
postcondition verification, or completion cleanup.

The lifecycle consumer also supplies `--comparison-base <ref>` separately from
branch and checkpoint. An independent change uses its already-qualified
published default ref; a dependency-bearing change uses its already-qualified
prerequisite ref. Admission resolves that ref and computes one Git merge base
with the governed tip, then reports cumulative files and the complete commit
list from that same SHA. A same-named remote topic branch, tracking
configuration, `pushRemote`, or prior published topic checkpoint is a
publication destination, not a comparison-base selector.

The machine-readable result is exactly `admitted-here`,
`replacement-started`, `workspace-created`, `read-only-remote`, or `blocked`.
Consumers must not reinterpret `blocked`. Admission requires all required
capabilities; the observed CLI, daemon, and active-client versions provide
diagnostic context rather than a version gate. The client kind and version are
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
change from the default branch. Start or resume the selected provider with the
canonical worktree as its actual startup directory. Preserve exact structured
recovery diagnostics for missing lineage, compatibility warnings, missing
capabilities, duplicate, dirty, divergent, nested, or active-Git state.

Internal isolated review consumes its frozen packet without a durable Paseo
workspace. True cross-machine or owner-operated external review uses a
separately authorized and verified remote checkpoint. After integration and
all cleanup guards pass, ask Paseo to archive its workspace and verify inactive
state, worktree release, and retained history; never delete its directory
directly.

For initial creation, use `branch-off` from an explicitly fetched origin ref.
For an established change, search existing workspaces first and use
`checkout-branch` at the qualified published checkpoint. If an unpublished
checkpoint is unavailable on this machine, stop rather than recreate it from
the default branch. Before Paseo presents or reviews a branch as bounded,
verify the qualified comparison ref and its Git relationship independently.
OSGK's Git result is authoritative. Use Paseo's Changes/Commits panel as
evidence only when its effective comparison base is shown to agree. Otherwise
record the panel as unverified presentation evidence without failing an
otherwise correct workspace admission or ordinary execution. Operations owns
the qualified ref, Git mechanics, and lifecycle consequence.
A project may use `paseo.json` for non-secret setup,
teardown, scripts, or services. Paseo archive or teardown runs only when OSGK's
integration, cleanup, and recovery guards permit it.

## Configure only what improves the project

Ordinary local Git needs no OSGK-specific extension. Codex Handoff,
`.worktreeinclude`, a Pi extension, Paseo, and `paseo.json` are optional and
version-qualified. Install or configure them only when they materially improve
the project's actual workflow. None supplies repository credentials, standing
publication authority, or a universal promise of seamless session transfer.
