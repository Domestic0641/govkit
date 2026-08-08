# Install the Governance Kit from a trusted source

Use Toolkit Sync when a Git project has no Governance Kit or OpenSpec state.
It deliberately refuses upgrades, repairs, and ambiguous ownership. The route
is target-read-only during assessment; generation validation uses a separately
approved, contained temporary canary described below.

From a clean canonical source checkout whose sanitized remote is exactly
`Domestic0641/openspec-governance-kit`, ask the agent:

> Use `osgk-toolkit-sync` to assess `<target repository>` for a clean install.

Assessment writes neither source nor target. The installer reduces credential-free GitHub remotes
to `owner/repository`, binds both commits and trees, and never puts a raw remote
or local target path into durable public evidence. Confirm the sanitized target
identity before it may be recorded.

## What assessment proves

The versioned fingerprint contract checks only allowlisted governance entry
points and Git metadata. It reports `clean-install`, `current-installation`,
`recognized-legacy`, `damaged-or-partial`, or `ambiguous`, with stable reason
codes. Ordinary ignored caches outside governance and planned roots are not
opened or treated as dirt. Ignored Git/OpenSpec/configuration or planned-root
overlap blocks.

Non-clean results do not trigger migration. Upgrade starts with content-free
path/type/size/status metadata, then asks before broad text search or candidate
content reads, and asks again before any write.

Assessment creates two RFC 8785 canonical plans. The execution plan binds the
normalized local target root and other private replay facts. The public plan is
an allowlist projection and excludes those facts. Both bind one UTC
`assessedAt`; apply reuses that time, so a delayed apply creates no new
time-dependent target byte. A resolved OpenSpec executable path is only a
local observation: fresh preflight, not the old path, admits later work.

## Runtime and generated integration

The exact prerequisite is globally resolved `@fission-ai/openspec@1.8.0`.
Toolkit Sync runs the accepted preflight. If it fails, the workflow reports:

```sh
npm install --global @fission-ai/openspec@1.8.0
```

This is help, not an action. Toolkit Sync never invokes npm or changes global
package, network, cache, prefix, executable, proxy, credential, OpenSpec, or
agent state. Retry later; the retry reruns the full preflight.

Before assessment relies on generation, the workflow separately asks to make
one unpredictable temporary canary beneath a named owned parent. It discloses
the creation marker and filesystem identity, isolated OpenSpec and agent homes,
no-update/telemetry settings, exact selected tools, expected generated paths,
validation, cleanup, and failure output. Cleanup never follows links and stops
if the created directory's type or filesystem identity changes.

After target approval, supported `openspec init` or `update` runs directly in
the target with isolated generation-only configuration. The compatibility
contract—not an assessment-time menu—selects tools (currently Codex). Generated
`openspec-*` skills remain project-owned upstream output. All nine custom
`osgk-*` skills are hash-verified projections from the source-canonical
namespace into qualified repository-local roots; shared roots are deduplicated.

## Approve and recover

Target Direction must name the sanitized target, immutable source commit, both
plan IDs, every payload and managed-block write, supported OpenSpec setup,
selected tools and roots, runtime result, callback-neutral Git procedure,
validation, target checkpoint, identity disclosure, and recovery boundary.
Apply recomputes every input and refuses drift before writing.

For the qualified Finance installation, Direction also names the isolated
worktree `/home/ubuntu/Dev/finance-codex-toolkit-installation`, branch
`codex/toolkit-installation`, and the common-Git-directory registration/ref
effects. The installer creates them from the exact baseline and performs every
payload, setup, staging, checkpoint, and later lifecycle action there. It proves
the primary checkout unchanged. The worktree is retained; removal, pruning,
relocation, branch deletion, or checkout switching requires later authority.

Before approving, check that the presented Direction includes:

- the sanitized target and source commit;
- both exact plan IDs and the frozen assessment time;
- every payload, managed-block, setup, projection, and installed-state path;
- selected tools and qualified repository-local roots;
- runtime preflight, callback-neutral Git, validation, and checkpoint steps;
- public identity disclosure; and
- failure reporting and the exact recovery boundary.

The payload is exactly `.openspec-kit/`, the canonical managed `AGENTS.md`
block, generated project OpenSpec state, and custom-skill projections. It does
not include source roadmaps, active changes, tests, generated source skills,
product packages, or product data. Public installed state—the minimal
`.openspec-kit/install-state.json` provenance record—is written last.

On failure, the helper lists completed and failed operations, changed paths,
missing success state, and recovery choices: retain the partial state for
inspection or request new authority for an exact recovery operation. It never stages, commits, pushes,
publishes, recursively cleans uncertain paths, or performs destructive recovery.
The governing workflow checkpoints only exact approved target paths under the
same callback-neutral Git environment.

After installation, a fresh selected-agent session proves runtime and skill
discovery, then stops. The owner must independently choose a genuine target
outcome, authorize Change Initiate, obtain stable Plan Review, and later give
exact Execute Direction. Installation grants none of that product authority.

See [OpenSpec integration](openspec-integration.md) for generated-workflow
ownership and runtime contracts, and [Governance](../GOVERNANCE.md) for the
permission and lifecycle model.
