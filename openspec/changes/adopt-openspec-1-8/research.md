## Research scope

This record preserves the version-sensitive evidence used to plan the source
repository's move from OpenSpec 1.6.0 to 1.8.0. It does not authorize package
installation, implementation, global configuration, archive, or external
target access.

Primary sources:

- [OpenSpec 1.7.0 release](https://github.com/Fission-AI/OpenSpec/releases/tag/v1.7.0)
- [OpenSpec 1.8.0 release](https://github.com/Fission-AI/OpenSpec/releases/tag/v1.8.0)
- [OpenSpec 1.8.0 CLI reference](https://github.com/Fission-AI/OpenSpec/blob/v1.8.0/docs/cli.md)
- [OpenSpec 1.8.0 OPSX configuration](https://github.com/Fission-AI/OpenSpec/blob/v1.8.0/docs/opsx.md)
- npm package `@fission-ai/openspec@1.8.0`, inspected from the published
  registry tarball on 2026-08-07

## Verified package baseline

- Version: `1.8.0`.
- Node engine: `>=20.19.0`.
- Tarball:
  `https://registry.npmjs.org/@fission-ai/openspec/-/openspec-1.8.0.tgz`.
- Integrity:
  `sha512-xtKj5hI/kBgxJjIsCk1r3LnPbwqS41/xnDy8JTtz1B78S0Ydj276GBR4BxYkd6WUpspPA07T0BjcgmUBYgl3zA==`.
- Codex uses the shared `.agents/skills/` target and recognizes legacy
  `.codex/skills/` during migration.
- The built-in `core` profile contains `propose`, `explore`, `apply`, `update`,
  `sync`, and `archive`. It omits `new`, `continue`, and `verify`, which the
  Governance Kit composes. A tracked project-private custom profile is
  therefore required.
- OpenSpec global profile and delivery configuration is stored below the XDG
  configuration root. A private launcher can isolate it without mutating the
  user's normal profile.
- Every generated 1.8 skill declares `allowed-tools: Bash(openspec:*)` and its
  workflow examples invoke bare `openspec`. In this source environment that
  token currently resolves to the machine-installed 1.6.0 binary. Repository
  prose cannot change shell resolution or the declared skill permission, so a
  deterministic version-bound composition is required for private routing.

## 1.7 and 1.8 feature assessment

### `skip_specs: true`

**Accurate.** Valid change metadata can declare that no specification-level
behavior changes. Status marks the specs artifact `skipped`, validation rejects
a conflicting marker plus delta files, and archive can proceed without deltas.

**Leverage:** Change Initiate shall select it only for a qualified refactor,
maintenance, tooling, or documentation outcome that preserves every accepted
behavior contract. Plan Review rechecks that claim. If requirements change,
the marker is removed and normal deltas are required. This adoption change
itself cannot use the marker.

### Project context, artifact rules, and operation guidance

**Accurate with a boundary.** `openspec/config.yaml` supports one `context`
string, per-artifact `rules`, and advisory `operations.apply.guidance` and
`operations.archive.guidance`. Artifact instructions receive context/rules;
`openspec instructions apply|archive --json` returns context and applicable
operation guidance. The inputs influence agents but do not enforce policy.

**Leverage:** Put concise project facts and artifact-quality rules in config;
put Apply/Archive reminders there only when they are additive. Keep authority,
gates, safety, and lifecycle routing in Governance and the OSGK skills. Treat
injected context as required prompt input and guidance as advisory, never as
permission, state, completion evidence, or an override.

### Nested specification paths

**Accurate.** Capability paths such as
`specs/<area>/<capability>/spec.md` are preserved through discovery,
validation, Apply-facing artifacts, archive, and view in 1.8.

**Leverage:** Remove flat-path assumptions from OSGK procedures and tests and
use schema-reported concrete paths. Do not reorganize current accepted specs
merely to exercise the feature; prove it with the smallest nested canary.

### Safer archive validation and notes

**Accurate.** Strict validation detects a `MODIFIED` requirement that omits an
accepted scenario. Archive also warns before a merge would drop requirement
notes and validates rebuilt specifications before writing.

**Leverage:** Replace the OSGK-wide unconditional manual scenario comparison
with 1.8 strict validation and transactional archive. Keep focused direct
comparison for an upstream warning, a changed runtime contract, capability
retirement, or another unresolved applicability question. Warnings never count
as success automatically.

### Capability retirement

**Accurate.** Valid metadata with `retire_capabilities: true` permits archive
to remove the accepted spec when its last requirement is deliberately removed.
The archive implementation verifies the authorization and protects
unaccounted content.

**Leverage:** Allow only when the approved plan explicitly names the retired
capability, migration or deletion outcome, recovery evidence, and owner
authority. Never infer retirement from an empty result.

### Nested task progress

**Accurate.** Indented Markdown task checkboxes count in status, Apply
progress, and archive's incomplete-task guard.

**Leverage:** Make CLI-reported progress canonical and remove local top-level-
only task counting. Avoid checkbox examples inside `tasks.md`, because the
upstream parser intentionally counts every matching line, including examples.

### Noninteractive archive diagnostics

**Accurate.** JSON/noninteractive archive failures name the blocking condition
and a rerunnable command carrying required flags such as `--yes` and
`--skip-specs`.

**Leverage:** Change Complete shall invoke the exact private CLI with an
explicit change name, `--json`, and `--yes` only after OSGK acceptance and
authority guards pass, record structured failure details, and never parse
human prompts or retry with broader flags.

### `openspec update` self-update and `defaultStore`

**Accurate, but not suitable here.** Version 1.7 added npm update offers and a
machine-wide `defaultStore` fallback.

**Disposition:** Do not use either. The kit needs an exact reviewed private
runtime and repo-local planning root. Self-update would bypass review and
reproducibility; a machine default could silently resolve the wrong planning
state. Disable update checks in the launcher and leave machine configuration
unchanged.

## Compatibility and duplication findings

- Moving generated Codex skills to `.agents/skills/` collides with the current
  directory-wide distribution declaration. Prefixing custom skills `osgk-*`
  and distributing only that namespace preserves source discovery and keeps
  generated upstream integration out of the kit payload.
- OpenSpec 1.8's `core` profile is insufficient for OSGK. Selecting it would
  silently remove incremental planning and verification workflows.
- `InitCommand` is not a supported public package export. No plan may
  monkeypatch it or capture private method returns. Source integration uses
  supported `init`, `update`, config, status, instructions, validate, and
  archive CLI surfaces only.
- Supported generation alone cannot select the private executable. After exact
  1.8 output is generated, a bounded composition must rewrite recognized
  executable bare CLI tokens plus the corresponding permission declaration,
  bind pristine/composed hashes, and fail on ambiguity, residue, or upstream
  template drift. This is narrower than maintaining a fork of workflow text.
- Upstream now owns nested task progress, nested capability discovery,
  scenario-loss validation, archive mutation/rollback, retirement, and
  noninteractive rerun diagnostics. OSGK should retain policy and guards, not
  duplicate these mechanics.
- OpenSpec project context and operation guidance are prompt inputs, not a
  policy engine. They can reduce repeated boilerplate but cannot replace
  Governance declarations, authority, Plan Review, Change Review, acceptance,
  or checkpoints.
- OpenSpec 1.8 strict all-item validation currently exposes scenario omissions
  in the untouched pending `strengthen-project-exploration` plan. Adoption can
  require its own deltas and every accepted spec to pass while recording that
  diagnostic for the future plan's required Change Update; editing it here
  would violate the approved overlap boundary.

## Requalification triggers

Reinspect the exact package and generated output before implementation if the
pin, integrity, Node engine, tool target, profile, delivery behavior, config
schema, status/instruction JSON, archive behavior, generated workflow set, or
recognized executable-token/permission shape changes. Any required reliance
on an unexported API, machine-global state, or unbounded text rewrite is a plan
defect and returns through Change Update.
