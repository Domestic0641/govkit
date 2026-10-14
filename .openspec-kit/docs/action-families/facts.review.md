<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Available facts

[Overview](README.md) · [Catalog source](../../config/agent-actions/facts.yaml)

A fact ID names reusable collection code. The command selects routing/safety observations; the action selects additional observations. A value already collected in the invocation is reused. Catalog availability does not cause collection.

| Fact | Meaning | Source | Limit |
| --- | --- | --- | --- |
| `repository.identity` | Repository root: absolute repository-root path string | git rev-parse --show-toplevel | Identifies the local filesystem root, not a remote or global repository identity; grants no authority. |
| `worktree.identity` | Canonical worktree: canonical absolute worktree path string | realpath(repository root) | Identifies the canonical worktree only. |
| `git.branch` | Git branch: branch-name string or null for detached HEAD | git branch --show-current | Branch identity does not activate a phase. |
| `git.branch-target` | Branch target: change target object for the current change branch or null | named openspec/changes/<name>/.openspec.yaml path checks for the current change branch | Evidence only; it does not select the target. |
| `git.head` | Observed commit: 40-character lowercase hexadecimal commit ID | git rev-parse HEAD | Observed HEAD is distinct from the trusted checkpoint. |
| `git.changes` | Worktree changes: array of Git porcelain-v1 status lines | git status --porcelain=v1 --untracked-files=all | Dirt requires semantic attribution; presence alone proves no authority. |
| `runtime.pi-paseo` | Pi through Paseo adapter: qualified Pi adapter status and nullable native session/call identities | project-trusted pinned Pi bash context and separately observed Paseo identity | Native identity permits correlation only; no support or authority is inferred from environment IDs. |
| `session.binding` | Session binding: repository/worktree and nullable native Pi session/call object | repository, worktree and qualified native Pi session/call metadata | A matching binding permits lookup, not inheritance or authority. |
| `target.catalog` | Governed target candidates: compact governed target and placement inventory | current checkout and present qualified same-repository registered worktree target inventory | Candidate identities and placement are evidence, not owner meaning or workflow readiness. |
| `target.selected` | Selected local target: named local target sources and default-branch placement | named kind/identity markers and archives in present qualified same-repository worktrees | Local evidence only; unseen archives remain unknown and receiving workflow admission is separate. |
| `openspec.runtime` | OpenSpec runtime: structured OpenSpec version and compatibility status | OpenSpec compatibility preflight | Runtime identity does not establish plan quality. |
| `openspec.health` | OpenSpec health: structured Doctor health status | OpenSpec Doctor | Health does not establish readiness. |
| `openspec.schema` | OpenSpec schema agreement: selected schema identity and source | OpenSpec schema diagnostics | Schema identity does not establish plan quality. |
| `change.identity` | Change identity agreement: matching selected change identity and root | Status and Apply Instructions | Identity agreement grants no authority. |
| `plan.artifacts` | Planning artifacts: ordered structured artifact inventory | Status artifact inventory | Artifact presence is structural only. |
| `plan.progress` | Apply progress: structured total complete remaining tasks and state | Apply task progress | Task state is not proof review or acceptance. |

[Supplier and provenance details](../generated/agent-action-facts.md) are available separately. Facts are evidence, not permission.
