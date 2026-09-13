<!-- Generated from .openspec-kit/config/agent-actions/facts.json; do not edit. -->
# Agent-action fact catalog

This is an observation catalog, not an authority or readiness source. Consumers select only the facts they admit.

## Consumer selections

- `frame-confirmation`: `repository.identity`, `worktree.identity`, `git.branch`, `git.head`, `git.changes`, `runtime.codex-paseo`, `session.binding`, `checkpoint.frame`
- `plan-review.preflight`: `openspec.runtime`, `openspec.health`, `openspec.schema`, `change.identity`, `plan.artifacts`, `plan.progress`

## Facts

### `repository.identity`

- Supplier: `git`
- Source: git rev-parse --show-toplevel
- Freshness: `session-binding`
- Failure: `unknown`
- Limitation: Identifies a repository; it does not establish authority or readiness.

### `worktree.identity`

- Supplier: `git`
- Source: realpath(repository root)
- Freshness: `session-binding`
- Failure: `blocker`
- Limitation: Identifies the canonical worktree only.

### `git.branch`

- Supplier: `git`
- Source: git branch --show-current
- Freshness: `every-confirmation`
- Failure: `unknown`
- Limitation: Branch identity does not activate a phase.

### `git.head`

- Supplier: `git`
- Source: git rev-parse HEAD
- Freshness: `every-confirmation`
- Failure: `blocker`
- Limitation: Observed HEAD is distinct from the trusted checkpoint.

### `git.changes`

- Supplier: `git`
- Source: git status --porcelain=v1 -z
- Freshness: `every-confirmation`
- Failure: `blocker`
- Limitation: Dirt requires semantic attribution; presence alone proves no authority.

### `runtime.codex-paseo`

- Supplier: `environment`
- Source: CODEX_THREAD_ID and PASEO_AGENT_ID
- Freshness: `every-confirmation`
- Failure: `unsupported`
- Limitation: Environment bindings identify only the supported adapter.

### `session.binding`

- Supplier: `caller`
- Source: current user, repository, worktree, Codex thread, Paseo agent
- Freshness: `every-confirmation`
- Failure: `blocker`
- Limitation: A matching binding permits lookup, not inheritance or authority.

### `checkpoint.frame`

- Supplier: `filesystem`
- Source: .osgk/governed-frame.yaml at observed HEAD
- Freshness: `head-bound`
- Failure: `qualified-absence`
- Limitation: File presence associates committed content only; it authenticates no governed event.

### `openspec.runtime`

- Supplier: `osgk-preflight`
- Source: OpenSpec compatibility preflight
- Freshness: `invocation`
- Failure: `unknown`
- Limitation: Runtime identity does not establish plan quality.

### `openspec.health`

- Supplier: `osgk-preflight`
- Source: OpenSpec Doctor
- Freshness: `invocation`
- Failure: `blocker`
- Limitation: Health does not establish readiness.

### `openspec.schema`

- Supplier: `osgk-preflight`
- Source: OpenSpec schema diagnostics
- Freshness: `invocation`
- Failure: `conflict`
- Limitation: Schema identity does not establish plan quality.

### `change.identity`

- Supplier: `openspec`
- Source: Status and Apply Instructions
- Freshness: `invocation`
- Failure: `conflict`
- Limitation: Identity agreement grants no authority.

### `plan.artifacts`

- Supplier: `openspec-status`
- Source: Status artifact inventory
- Freshness: `invocation`
- Failure: `unknown`
- Limitation: Artifact presence is structural only.

### `plan.progress`

- Supplier: `openspec-apply`
- Source: Apply task progress
- Freshness: `invocation`
- Failure: `unknown`
- Limitation: Task state is not proof, review, or acceptance.
