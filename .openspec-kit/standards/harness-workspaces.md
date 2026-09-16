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
checkpoint. Admission does not admit, block, or claim workspace safety from
agent counts or statuses; the owner is responsible for avoiding concurrent
target work. Exact agent identity may still be observed for provider handoff,
postcondition verification, or completion cleanup.

The machine-readable result is exactly `admitted-here`,
`replacement-started`, `workspace-created`, `read-only-remote`, or `blocked`.
Consumers must not reinterpret `blocked`. Admission requires an exact
evidence-backed CLI/daemon/active-client tuple and all required capabilities;
the client kind and version are caller-supplied qualification inputs rather
than independently observed active-client facts.
Another client's result, independent minimum versions, command availability,
shell `cd`, `git -C`, or process-directory rebinding is insufficient. The
supported tuple is exactly CLI `0.8.0`, daemon `0.8.0`, and iOS `0.8.0`,
qualified by the Codex, Pi, archive, and retained-history journeys. Desktop is
unsupported until separately identified and tested.
Codex uses its qualified default. Pi is supported only with explicit model
`openai-codex/gpt-5.6-sol`; admission blocks another or absent Pi model because
the installed default failed the conformance journey.

Keep repository Local on the qualified default branch. Use `branch-off` from
the qualified base only for initial creation. Reuse the one exact workspace
for an established change; when it is absent, use `checkout-branch` for the
qualified existing branch and checkpoint. Never recreate an established
change from the default branch. Start or resume the selected provider with the
canonical worktree as its actual startup directory. Preserve exact structured
recovery diagnostics for missing identity or lineage, version skew, missing
capabilities, duplicate, dirty, divergent, nested, or active-Git state. Other
agent records in the workspace are not an admission blocker.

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
the default branch. Before Paseo presents or reviews a branch as bounded, verify
that its published comparison base contains the qualified local base. Report a
verified sufficient base as current; when the relationship is insufficient or
unknown and cannot safely be corrected, report that the view cannot establish a
bounded diff. Operations owns the policy and Git mechanics for any correction.
A project may use `paseo.json` for non-secret setup,
teardown, scripts, or services. Paseo archive or teardown runs only when OSGK's
integration, cleanup, and recovery guards permit it.

## Configure only what improves the project

Ordinary local Git needs no OSGK-specific extension. Codex Handoff,
`.worktreeinclude`, a Pi extension, Paseo, and `paseo.json` are optional and
version-qualified. Install or configure them only when they materially improve
the project's actual workflow. None supplies repository credentials, standing
publication authority, or a universal promise of seamless session transfer.
