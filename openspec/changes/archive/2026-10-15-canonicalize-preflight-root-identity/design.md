# Design

## Context

`openspec-preflight.mjs` sets `projectRoot = resolve(args.root ?? process.cwd())`.
It compares Doctor (`resolve(doctor.root.path) !== projectRoot`), Status
(`needsContext`) and Context (`contextResolvesStatus`) roots with lexical
`resolve()`. It publishes `git rev-parse --show-toplevel` without
canonicalization. The same file already uses `realpath()` from
`node:fs/promises` for executable identity.

## Goals / Non-Goals

**Goals:**

- One real-folder identity for every compared root.
- `repositoryIdentity` reports the real Git top level.
- A structured failure when a required root cannot be resolved.

**Non-Goals:**

- Case-insensitive matching, inode or volume registries, caches, or a shared
  path-identity module.
- Changes to runtime selection, Git placement evaluation, branch or remote
  identity, workspace helpers or Windows launch rules.

## Decisions

### 1. One local canonicalization helper

Add one async helper in `openspec-preflight.mjs`, for example
`canonicalRoot(role, path)`. It returns `await realpath(resolve(path))`. On any
error it calls
`fail('root_unresolvable', { failedContract: 'root.<role>', role, path, reason: error.code ?? error.message })`.
Roles are `project`, `git`, `doctor`, `status` and `context`. The existing
`fail()` and `reportFailure()` add the usual remediation. `root_unresolvable`
does not match the runtime/package pattern, so the remediation correctly says
to fix the root or placement.

Alternative rejected: canonicalizing only `repositoryIdentity`. Doctor, Status
and Context comparisons would still produce false conflicts.

### 2. Canonicalize before every comparison

- `projectRoot` becomes the canonical project root before the configuration
  path is derived from it.
- Doctor: canonicalize `doctor.root.path` when present (bootstrap comparison).
- Status: when `status.root.path` is a non-empty string, canonicalize it before
  `needsContext` compares it. Missing or incomplete Status facts keep the
  current rule that Context runs.
- Context: canonicalize `context.root.path` when it is a non-empty string, then
  compare it with `projectRoot` and the canonical Status root. The existing
  shape checks (missing path or role → `context_unresolved`) are unchanged.
- `needsContext` and `contextResolvesStatus` take already-canonical values and
  compare them with strict equality. They stay synchronous.
- `repositoryIdentity` is `canonicalRoot('git', <show-toplevel output>)`.

Reported fields that echo upstream output (`doctorRoot`, `statusRoot`,
`context`) keep the raw upstream values so diagnostics show what OpenSpec said.

### 3. Fail closed rather than fall back

A path that cannot be resolved never compares as equal or unequal. It stops
with `root_unresolvable`. Real, different folders keep their existing failure
codes.

### 4. Placement output is unchanged

`placementAdmission` and `bootstrapSourceInspection` use the shared Git
placement module. Its accepted linked-worktree behavior is the baseline and is
not modified.

## Risks / Trade-offs

- **Platform behavior:** Node's native `realpath` expands Windows short names
  and resolves junctions. That is expected to fix the recorded Windows
  symptom, but no Windows host run is planned; this remains a stated
  limitation.
- **Case-only differences** on case-insensitive filesystems are out of scope.
  `realpath` usually returns the stored case, but no guarantee is claimed.
- **Changed failure for missing paths:** a Doctor root that does not exist now
  reports `root_unresolvable` rather than `doctor_root_mismatch`. This is the
  intended stricter contract. The existing test that used the nonexistent
  `/different-root` moves to a real separate directory.

## Migration Plan

None. The change is internal to one script and its tests.

## Documentation Plan

No documentation changes. `docs/testing.md` already describes the
`openspec-preflight` group's purpose (root and structured-contract fail-closed
diagnosis) and trigger; the four cases do not change its purpose, trigger or
shared setup. The delta specification records the behavior contract.

## Accepted specification applicability

- `openspec-runtime-integration` / "OpenSpec preflight uses generic Git
  placement": MODIFIED. The requirement body gains canonical identity and the
  unresolvable-root failure; all five scenarios are kept verbatim and three
  scenarios are added.
- "Doctor and context results are consumed without competing classifiers":
  unchanged-compatible. Preflight still consumes Doctor and Context structured
  results; canonicalization adds no competing classifier.
- "Preflight fails closed on unverifiable commands and preserves launch facts"
  and "Only the first-root exception precedes admission and failures report
  every known fact": unchanged-compatible. The new failure uses the same
  structured report with all known facts.
- "New-change placement precedes scaffolding and preflight ignores Paseo
  admission": unchanged-compatible.

## Testing approach

Four cases are added to `tests/openspec-preflight.test.mjs`, reusing
`createFixture`, `invoke`/`invokeBootstrap` and `assertFailure`. A symbolic
link to the fixture is passed through the existing `--root` argument. The
cases are cheap and follow the existing group, so no testing-guide update is
needed.
