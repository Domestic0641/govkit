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
  `sync`, and `archive`. It omits `new`, `continue`, `ff`, and `verify`, which
  the Governance Kit composes. The prior plan accidentally omitted `ff` from
  its custom selection while requiring Fast-forward in Change Initiate; the
  corrected tracked generation configuration includes it. Verify remains
  critical advisory evidence for Change Review even though it is omitted from
  core.
- OpenSpec profile, custom workflow selection, and delivery configuration are
  global-only in 1.8 and stored below the XDG configuration root. `init
  --profile custom` does not supply the custom workflow list or delivery mode.
  The selected design points `XDG_CONFIG_HOME` to one tracked kit-owned config
  only for supported `init/update` generation, leaves the user's normal profile
  unchanged, and uses the CLI resolved from `PATH` for ordinary execution.
- Every generated 1.8 skill declares `allowed-tools: Bash(openspec:*)` and its
  workflow examples invoke bare `openspec`. In this source environment that
  token currently resolves to the machine-installed 1.6.0 binary. Repository
  prose cannot change shell resolution, so governed mutation requires a
  fail-closed exact-version and feature-contract preflight. The superseded
  durable-qualification design added no useful protection while exact 1.8.0 is
  required, so it is removed. The former 1.6.0 resolution could not execute
  this plan.
- OpenSpec 1.8 has no top-level `apply` or `verify` command. Both
  `openspec apply --help` and `openspec verify --help` fall back to general help
  and exit zero, so they cannot prove command presence. Generated Apply requests
  `instructions apply`; generated Verify consumes that packet and performs
  advisory agent inspection. Their presence and behavior belong to generated-
  tool qualification.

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

**Leverage:** Put project-neutral Governance Kit ownership context and
artifact-quality rules in the reusable config; keep repository identity,
architecture, commands, paths, and conventions project-owned. Put
Apply/Archive reminders there only when additive. Keep authority, gates,
safety, and lifecycle routing in Governance and OSGK skills. Treat injected
context as required prompt input and guidance as advisory, never as permission,
state, completion evidence, or an override.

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

**Leverage:** Change Complete shall invoke the exact-version-preflighted CLI with an
explicit change name, `--json`, and `--yes` only after OSGK acceptance and
authority guards pass, record structured failure details, and never parse
human prompts or retry with broader flags.

### `openspec update` self-update and `defaultStore`

**Accurate, but not suitable here.** Version 1.7 added npm update offers and a
machine-wide `defaultStore` fallback.

**Disposition:** Do not use either. This kit release requires globally resolved
exact OpenSpec 1.8.0 and a repo-local planning root. Self-update would bypass review and
could silently change every repository sharing the global CLI; a machine
default could resolve the wrong planning state. Leave machine configuration
unchanged and fail on any version or required-contract drift.

## Additional underused 1.8 surfaces

Exact 1.8 package and CLI inspection found these additional opportunities:

- **Fast-forward (`ff`): adopt now.** It is already required by the accepted
  adaptive planning contract when a partial plan's remainder is clear. Include
  its generated workflow in the custom profile and exercise it. This is a plan
  correction, not optional expansion.
- **`doctor --json`: adopt now with a narrow blocking rule.** It reports root
  relationship health and store/reference problems without a custom checker.
  Run it after exact-version resolution and block only on explicit unhealthy or
  error results; preserve unfamiliar warnings for disposition instead of
  inventing a local health engine.
- **`context --json`: adopt conditionally, not routinely.** It clearly reports
  root role, members, and store selection. For the current single-root project,
  `status` already supplies root and action context; always calling both would
  duplicate evidence. Use `context` when root/store/member selection is
  ambiguous or later store support is deliberately added.
- **`show --json --deltas-only`: adopt now as structured inventory.** It
  supplies a structured delta and scenario inventory that can reduce Markdown
  parsing in archive-applicability checks. It cannot replace judgment about
  notes, migration meaning, or owner authority, so retain focused comparison
  for those questions and prove output parity before removing parsing.
- **`schemas --json` and `templates --json`: adopt in version requalification.**
  They can prove the selected schema and template origins during upgrade or
  generated-integration maintenance. They add little value to every normal
  lifecycle invocation once status/instructions have resolved concrete paths.
- **Stores and `defaultStore`: deliberately defer.** Explicit stores can serve
  standalone shared specification repositories, but this kit currently
  governs repository-local state. A default store risks silently selecting the
  wrong authority root.
- **Custom schemas: deliberately defer.** They could encode another artifact
  graph, but the Governance Kit's distinctive value is authority and review,
  not a different Markdown build graph. A custom schema now would add migration
  and compatibility cost without an observed artifact-model gap.
- **Bulk archive: deliberately exclude.** OSGK requires one reviewed and
  explicitly accepted change per completion action. Bulk archive would combine
  authority, warning, rollback, roadmap, and checkpoint decisions that are
  intentionally separate.
- **Onboard: optional generated aid, not governance.** It can teach upstream
  OpenSpec through a narrated example, but it does not install or explain the
  Governance Kit's authority model. Reconsider it only as a documentation or
  onboarding outcome with a real adopter scenario.
- **Worksets and interactive `view`: user conveniences only.** They may help a
  maintainer navigate multiple roots, but they are personal local views and
  should not become governance state, evidence, or required automation.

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
- Supported generation intentionally uses the global bare executable. A common
  exact-version preflight closes the version-selection gap without rewriting
  generated command tokens or permissions. Generated-shape checks still fail
  if upstream changes that supported contract.
- Source `openspec/config.yaml` is not part of the distributable payload. A
  canonical template below `.openspec-kit/templates/` is therefore required to
  carry reusable project-neutral context and rules to the later installer;
  item 9 owns preservation-aware composition with target-owned configuration.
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
version/build identity, integrity, Node engine, tool target, profile, delivery behavior, config
schema, status/instruction JSON, archive behavior, generated workflow set, or
supported executable-token/permission shape changes. Any required reliance on
an unexported API, silent machine-global mutation, or generated-command rewrite
is a plan defect and returns through Change Update.

## Generation isolation observation

An isolated-repository OpenSpec 1.8.0 `init` canary with only
`XDG_CONFIG_HOME` isolated still removed six legacy files from the user's
global Codex prompt directory. The files were immediately regenerated from the
cached exact OpenSpec 1.6.0 package and restored; the normal OpenSpec
configuration and source worktree remained unchanged. Upstream implementation
inspection confirmed cleanup respects `CODEX_HOME`. Therefore every supported
generation or update trial must isolate both the OpenSpec configuration root
and applicable agent homes, then compare the user's global files before and
after. Repository isolation alone is not sufficient.
