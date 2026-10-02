<!-- Generated from .openspec-kit/config/agent-actions/facts.yaml; do not edit. -->
# Agent-action fact catalog

This catalog supplies observations, not authority or readiness. The action definition selects facts by operation. Confirmation selects the current-state procedure. No-state acquisition and reset add the target catalog; healthy continuation uses only its declared facts. Lifecycle diagnostics remain with their workflow owners.

## Owner view

Use this table to understand what the agent can observe. A fact can inform qualification, but its value cannot decide authority or readiness.

| Fact | Label | Presenter | What it tells the agent | How obtained | When refreshed and included | If unavailable | What it cannot decide |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `repository.identity` | Repository root | `path` | absolute repository-root path string | git rev-parse --show-toplevel | session-binding; always | unknown | Identifies the local filesystem root, not a remote or global repository identity; grants no authority. |
| `worktree.identity` | Canonical worktree | `path` | canonical absolute worktree path string | realpath(repository root) | session-binding; always | blocker | Identifies the canonical worktree only. |
| `git.branch` | Git branch | `branch` | branch-name string or null for detached HEAD | git branch --show-current | every-confirmation; always | unknown | Branch identity does not activate a phase. |
| `git.head` | Observed commit | `scalar` | 40-character lowercase hexadecimal commit ID | git rev-parse HEAD | every-confirmation; always | blocker | Observed HEAD is distinct from the trusted checkpoint. |
| `git.changes` | Worktree changes | `git-porcelain` | array of Git porcelain-v1 status lines | git status --porcelain=v1 --untracked-files=all | every-confirmation; always | blocker | Dirt requires semantic attribution; presence alone proves no authority. |
| `runtime.codex-paseo` | Codex through Paseo adapter | `fields` | status plus nullable Codex-thread and Paseo-agent identifiers | CODEX_THREAD_ID and PASEO_AGENT_ID | every-confirmation; always | unsupported | Environment bindings identify only the supported development adapter. |
| `session.binding` | Session binding | `binding` | repository/worktree and nullable Codex-thread/Paseo-agent object | current user, repository, worktree, Codex thread, Paseo agent | every-confirmation; always | blocker | A matching binding permits lookup, not inheritance or authority. |
| `checkpoint.frame` | Historical committed frame snapshot | `multiline` | qualified absent status or committed UTF-8 snapshot content | git show observed HEAD root governed-frame snapshot | head-bound; always | qualified-absence | File presence associates committed content only; it authenticates no governed event. |
| `target.catalog` | Governed target candidates | `target-catalog` | compact governed target and placement inventory | repository roadmap, improvement, change and Git worktree inventory | invocation; always | blocker | Candidate identities and placement are evidence, not owner meaning or workflow readiness. |
| `openspec.runtime` | OpenSpec runtime | `fields` | structured OpenSpec version and compatibility status | OpenSpec compatibility preflight | invocation; openspec-target | unknown | Runtime identity does not establish plan quality. |
| `openspec.health` | OpenSpec health | `fields` | structured Doctor health status | OpenSpec Doctor | invocation; openspec-target | blocker | Health does not establish readiness. |
| `openspec.schema` | OpenSpec schema agreement | `fields` | selected schema identity and source | OpenSpec schema diagnostics | invocation; openspec-target | conflict | Schema identity does not establish plan quality. |
| `change.identity` | Change identity agreement | `fields` | matching selected change identity and root | Status and Apply Instructions | invocation; openspec-change | conflict | Identity agreement grants no authority. |
| `plan.artifacts` | Planning artifacts | `table` | ordered structured artifact inventory | Status artifact inventory | invocation; openspec-change | unknown | Artifact presence is structural only. |
| `plan.progress` | Apply progress | `fields` | structured total complete remaining tasks and state | Apply task progress | invocation; openspec-change | unknown | Task state is not proof review or acceptance. |

## Available base facts

The catalog makes these facts available. Each procedure declares its selection; availability does not require every supplier to run:

- `repository.identity`
- `worktree.identity`
- `git.branch`
- `git.head`
- `git.changes`
- `runtime.codex-paseo`
- `session.binding`
- `checkpoint.frame`
- `target.catalog`

## Maintainer details

The fields below connect each owner-visible fact to its implementation and validation contract.

### `repository.identity`

- Label: Repository root
- Presenter: `path`
- Value contract: absolute repository-root path string
- Supplier: `git`
- Implementation: `repository.identity`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.repository.identity.selector:always`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.repository.identity.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.repository.identity.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.repository.identity.provenance`
- Source: git rev-parse --show-toplevel
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.repository.identity.freshnessHandler:session-binding`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.repository.identity.failureHandler:unknown`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.repository.identity.selector:always`
- Limitation: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### `worktree.identity`

- Label: Canonical worktree
- Presenter: `path`
- Value contract: canonical absolute worktree path string
- Supplier: `git`
- Implementation: `worktree.identity`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.worktree.identity.selector:always`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.worktree.identity.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.worktree.identity.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.worktree.identity.provenance`
- Source: realpath(repository root)
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.worktree.identity.freshnessHandler:session-binding`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.worktree.identity.failureHandler:blocker`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.worktree.identity.selector:always`
- Limitation: Identifies the canonical worktree only.

### `git.branch`

- Label: Git branch
- Presenter: `branch`
- Value contract: branch-name string or null for detached HEAD
- Supplier: `git`
- Implementation: `git.branch`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.branch.selector:always`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.branch.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.branch.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.branch.provenance`
- Source: git branch --show-current
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.branch.freshnessHandler:every-confirmation`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.branch.failureHandler:unknown`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.branch.selector:always`
- Limitation: Branch identity does not activate a phase.

### `git.head`

- Label: Observed commit
- Presenter: `scalar`
- Value contract: 40-character lowercase hexadecimal commit ID
- Supplier: `git`
- Implementation: `git.head`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.head.selector:always`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.head.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.head.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.head.provenance`
- Source: git rev-parse HEAD
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.head.freshnessHandler:every-confirmation`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.head.failureHandler:blocker`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.head.selector:always`
- Limitation: Observed HEAD is distinct from the trusted checkpoint.

### `git.changes`

- Label: Worktree changes
- Presenter: `git-porcelain`
- Value contract: array of Git porcelain-v1 status lines
- Supplier: `git`
- Implementation: `git.changes`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.changes.selector:always`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.changes.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.changes.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.changes.provenance`
- Source: git status --porcelain=v1 --untracked-files=all
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.changes.freshnessHandler:every-confirmation`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.changes.failureHandler:blocker`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.git.changes.selector:always`
- Limitation: Dirt requires semantic attribution; presence alone proves no authority.

### `runtime.codex-paseo`

- Label: Codex through Paseo adapter
- Presenter: `fields`
- Value contract: status plus nullable Codex-thread and Paseo-agent identifiers
- Supplier: `environment`
- Implementation: `runtime.codex-paseo`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.runtime.codex-paseo.selector:always`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.runtime.codex-paseo.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.runtime.codex-paseo.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.runtime.codex-paseo.provenance`
- Source: CODEX_THREAD_ID and PASEO_AGENT_ID
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.runtime.codex-paseo.freshnessHandler:every-confirmation`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.runtime.codex-paseo.failureHandler:unsupported`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.runtime.codex-paseo.selector:always`
- Limitation: Environment bindings identify only the supported development adapter.

### `session.binding`

- Label: Session binding
- Presenter: `binding`
- Value contract: repository/worktree and nullable Codex-thread/Paseo-agent object
- Supplier: `caller`
- Implementation: `session.binding`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.session.binding.selector:always`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.session.binding.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.session.binding.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.session.binding.provenance`
- Source: current user, repository, worktree, Codex thread, Paseo agent
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.session.binding.freshnessHandler:every-confirmation`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.session.binding.failureHandler:blocker`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.session.binding.selector:always`
- Limitation: A matching binding permits lookup, not inheritance or authority.

### `checkpoint.frame`

- Label: Historical committed frame snapshot
- Presenter: `multiline`
- Value contract: qualified absent status or committed UTF-8 snapshot content
- Supplier: `git`
- Implementation: `checkpoint.frame`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.checkpoint.frame.selector:always`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.checkpoint.frame.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.checkpoint.frame.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.checkpoint.frame.provenance`
- Source: git show observed HEAD root governed-frame snapshot
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.checkpoint.frame.freshnessHandler:head-bound`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.checkpoint.frame.failureHandler:qualified-absence`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.checkpoint.frame.selector:always`
- Limitation: File presence associates committed content only; it authenticates no governed event.

### `target.catalog`

- Label: Governed target candidates
- Presenter: `target-catalog`
- Value contract: compact governed target and placement inventory
- Supplier: `git`
- Implementation: `target.catalog`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.target.catalog.selector:always`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.target.catalog.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.target.catalog.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.target.catalog.provenance`
- Source: repository roadmap, improvement, change and Git worktree inventory
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.target.catalog.freshnessHandler:invocation`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.target.catalog.failureHandler:blocker`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.target.catalog.selector:always`
- Limitation: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

### `openspec.runtime`

- Label: OpenSpec runtime
- Presenter: `fields`
- Value contract: structured OpenSpec version and compatibility status
- Supplier: `osgk-preflight`
- Implementation: `openspec.runtime`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.runtime.selector:openspec-target`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.runtime.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.runtime.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.runtime.provenance`
- Source: OpenSpec compatibility preflight
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.runtime.freshnessHandler:invocation`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.runtime.failureHandler:unknown`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.runtime.selector:openspec-target`
- Limitation: Runtime identity does not establish plan quality.

### `openspec.health`

- Label: OpenSpec health
- Presenter: `fields`
- Value contract: structured Doctor health status
- Supplier: `osgk-preflight`
- Implementation: `openspec.health`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.health.selector:openspec-target`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.health.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.health.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.health.provenance`
- Source: OpenSpec Doctor
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.health.freshnessHandler:invocation`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.health.failureHandler:blocker`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.health.selector:openspec-target`
- Limitation: Health does not establish readiness.

### `openspec.schema`

- Label: OpenSpec schema agreement
- Presenter: `fields`
- Value contract: selected schema identity and source
- Supplier: `osgk-preflight`
- Implementation: `openspec.schema`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.schema.selector:openspec-target`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.schema.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.schema.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.schema.provenance`
- Source: OpenSpec schema diagnostics
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.schema.freshnessHandler:invocation`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.schema.failureHandler:conflict`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.openspec.schema.selector:openspec-target`
- Limitation: Schema identity does not establish plan quality.

### `change.identity`

- Label: Change identity agreement
- Presenter: `fields`
- Value contract: matching selected change identity and root
- Supplier: `openspec`
- Implementation: `change.identity`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.change.identity.selector:openspec-change`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.change.identity.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.change.identity.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.change.identity.provenance`
- Source: Status and Apply Instructions
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.change.identity.freshnessHandler:invocation`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.change.identity.failureHandler:conflict`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.change.identity.selector:openspec-change`
- Limitation: Identity agreement grants no authority.

### `plan.artifacts`

- Label: Planning artifacts
- Presenter: `table`
- Value contract: ordered structured artifact inventory
- Supplier: `openspec-status`
- Implementation: `plan.artifacts`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.artifacts.selector:openspec-change`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.artifacts.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.artifacts.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.artifacts.provenance`
- Source: Status artifact inventory
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.artifacts.freshnessHandler:invocation`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.artifacts.failureHandler:unknown`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.artifacts.selector:openspec-change`
- Limitation: Artifact presence is structural only.

### `plan.progress`

- Label: Apply progress
- Presenter: `fields`
- Value contract: structured total complete remaining tasks and state
- Supplier: `openspec-apply`
- Implementation: `plan.progress`
- Collector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- Selector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.progress.selector:openspec-change`
- Projector: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.progress.projector`
- Validator: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.progress.validator`
- Provenance: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.progress.provenance`
- Source: Apply task progress
- Freshness: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.progress.freshnessHandler:invocation`
- Failure: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.progress.failureHandler:unknown`
- Applicability: `.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry.plan.progress.selector:openspec-change`
- Limitation: Task state is not proof review or acceptance.
