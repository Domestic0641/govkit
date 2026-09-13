<!-- Generated from .openspec-kit/config/agent-actions/facts.json; do not edit. -->
# Agent-action fact catalog

This is an observation catalog, not an authority or readiness source. Consumers select only the facts they admit.

## Consumer selections

- `frame-confirmation`: `repository.identity`, `worktree.identity`, `git.branch`, `git.head`, `git.changes`, `runtime.codex-paseo`, `session.binding`, `checkpoint.frame`
- `plan-review.preflight`: `openspec.runtime`, `openspec.health`, `openspec.schema`, `change.identity`, `plan.artifacts`, `plan.progress`

## Facts

### `repository.identity`

- Value contract: absolute repository-root path string
- Supplier: `git`
- Source: git rev-parse --show-toplevel
- Freshness: `session-binding`
- Failure: `unknown`
- Limitation: Identifies a repository; it does not establish authority or readiness.

### `worktree.identity`

- Value contract: canonical absolute worktree path string
- Supplier: `git`
- Source: realpath(repository root)
- Freshness: `session-binding`
- Failure: `blocker`
- Limitation: Identifies the canonical worktree only.

### `git.branch`

- Value contract: branch-name string or null for detached HEAD
- Supplier: `git`
- Source: git branch --show-current
- Freshness: `every-confirmation`
- Failure: `unknown`
- Limitation: Branch identity does not activate a phase.

### `git.head`

- Value contract: 40-character lowercase hexadecimal commit ID
- Supplier: `git`
- Source: git rev-parse HEAD
- Freshness: `every-confirmation`
- Failure: `blocker`
- Limitation: Observed HEAD is distinct from the trusted checkpoint.

### `git.changes`

- Value contract: array of Git porcelain-v1 status lines
- Supplier: `git`
- Source: git status --porcelain=v1 --untracked-files=all
- Freshness: `every-confirmation`
- Failure: `blocker`
- Limitation: Dirt requires semantic attribution; presence alone proves no authority.

### `runtime.codex-paseo`

- Value contract: status plus nullable Codex-thread and Paseo-agent identifiers
- Supplier: `environment`
- Source: CODEX_THREAD_ID and PASEO_AGENT_ID
- Freshness: `every-confirmation`
- Failure: `unsupported`
- Limitation: Environment bindings identify only the supported adapter.

### `session.binding`

- Value contract: repository/worktree and nullable Codex-thread/Paseo-agent object
- Supplier: `caller`
- Source: current user, repository, worktree, Codex thread, Paseo agent
- Freshness: `every-confirmation`
- Failure: `blocker`
- Limitation: A matching binding permits lookup, not inheritance or authority.

### `checkpoint.frame`

- Value contract: qualified absent status or committed UTF-8 snapshot content
- Supplier: `git`
- Source: git show <observed-head>:.osgk/governed-frame.yaml
- Freshness: `head-bound`
- Failure: `qualified-absence`
- Limitation: File presence associates committed content only; it authenticates no governed event.

### `openspec.runtime`

- Value contract: structured OpenSpec version and compatibility status
- Supplier: `osgk-preflight`
- Source: OpenSpec compatibility preflight
- Freshness: `invocation`
- Failure: `unknown`
- Limitation: Runtime identity does not establish plan quality.

### `openspec.health`

- Value contract: structured Doctor health status
- Supplier: `osgk-preflight`
- Source: OpenSpec Doctor
- Freshness: `invocation`
- Failure: `blocker`
- Limitation: Health does not establish readiness.

### `openspec.schema`

- Value contract: selected schema identity and source
- Supplier: `osgk-preflight`
- Source: OpenSpec schema diagnostics
- Freshness: `invocation`
- Failure: `conflict`
- Limitation: Schema identity does not establish plan quality.

### `change.identity`

- Value contract: matching selected change identity and root
- Supplier: `openspec`
- Source: Status and Apply Instructions
- Freshness: `invocation`
- Failure: `conflict`
- Limitation: Identity agreement grants no authority.

### `plan.artifacts`

- Value contract: ordered structured artifact inventory
- Supplier: `openspec-status`
- Source: Status artifact inventory
- Freshness: `invocation`
- Failure: `unknown`
- Limitation: Artifact presence is structural only.

### `plan.progress`

- Value contract: structured total, complete, remaining, tasks and state
- Supplier: `openspec-apply`
- Source: Apply task progress
- Freshness: `invocation`
- Failure: `unknown`
- Limitation: Task state is not proof, review, or acceptance.
