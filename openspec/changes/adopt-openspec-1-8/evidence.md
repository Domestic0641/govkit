# Evidence

This record preserves execution evidence for `adopt-openspec-1-8`. Automated
Evidence labels refer to the stable proposal. Change Review and Human
Acceptance remain pending.

## Execution baseline

- Reviewed execution base: `5f95958509fa7916aa4d9a366f56c57e559575b3`
  after the task-1.1 workflow-probe correction.
- Resolved command: `/home/ubuntu/.hermes/node/bin/openspec`; canonical target:
  `/home/ubuntu/.hermes/node/lib/node_modules/@fission-ai/openspec/bin/openspec.js`.
- Runtime/package: `@fission-ai/openspec@1.8.0`; Node `v22.22.2`; package engine
  `>=20.19.0`; npm integrity
  `sha512-xtKj5hI/kBgxJjIsCk1r3LnPbwqS41/xnDy8JTtz1B78S0Ydj276GBR4BxYkd6WUpspPA07T0BjcgmUBYgl3zA==`.
- OpenSpec 1.8 reports the `spec-driven` package schema and package templates
  for Proposal, Specs, Design, and Tasks. Doctor reports one healthy nearest
  root; Context reports this repository as `openspec_root`.
- Strict target validation passes. All-item strict validation reports 13/14:
  the only failure is the preserved `strengthen-project-exploration` scenario
  loss in `change-update` and `governed-work`.
- No Finance or other external repository was accessed.

## Nonsemantic placement inventory

- Source-generated OpenSpec integration currently consists of 12
  `.codex/skills/openspec-*` directories.
- Custom Governance Kit integration consists of eight `.agents/skills/`
  directories. No guidance content was classified or mapped during this
  inventory.
- Current distribution declaration includes `.agents/skills/` and
  `.openspec-kit/`; namespace narrowing belongs to outcome 4.
- The installation successor overlaps `distribution-boundary` and must remove
  duplicated source-adoption/runtime work after this change is accepted.
- `strengthen-project-exploration` changes `change-initiation`,
  `change-update`, `distribution-boundary`, `governed-work`,
  `project-exploration`, and `roadmap-development`; its four overlapping
  accepted capabilities require later Change Update/rebase, including the
  already reported omitted scenarios. Neither pending plan was changed.

## Automated Evidence 1 — exact runtime outcome

### Previous behavior

The repository originally had no shared executable/version/contract preflight.
The first implementation at `1a3c246` fixed that gap but added minimum-version,
compatible-newer, durable qualification-cache, and bootstrap machinery. The
owner selected the simpler exact-version architecture; corrected plan
checkpoint `17878d4` supersedes that machinery while retaining the useful
command and structured-output checks.

### Delivered behavior

- `.openspec-kit/config/openspec-compatibility.json` declares exact required
  version 1.8.0, contract revision, candidate/empty supported/selected tool sets,
  real CLI commands, and consumed JSON meanings.
- `.openspec-kit/bin/openspec-preflight.mjs` resolves and canonicalizes the
  executable, requires exact semantic version 1.8.0, checks real command usage,
  exercises eight structured contracts, and detects executable drift. It has
  no qualification record, cache key, future-version admission, or bootstrap
  mode.
- The superseded qualification template was removed. No
  `.openspec-kit-state/` runtime record is created or distributed.
- The generation-only OpenSpec config selects custom, skills-only delivery and
  the ten required workflows. Telemetry is disabled in that isolated config so
  reading it does not add a machine identifier.

### Commands and observations

- `node --test tests/openspec-preflight.test.mjs`: 7/7 pass, covering exact
  success, absent executable, invalid/older/newer versions, missing command,
  and incompatible structured output.
- `node .openspec-kit/bin/openspec-preflight.mjs --change
  adopt-openspec-1-8 --json`: passes with `status: ready`, version and required
  version both `1.8.0`, plus canonical package/executable/repository facts.
- `XDG_CONFIG_HOME=.openspec-kit/config/openspec-generation openspec config
  list --json`: returns the tracked custom skills-only profile. Its SHA-256 is
  unchanged before/after (`6f58ef21d73f7102d857f84fcdae3e4118bbf99ded826e0f1a6c89ceffd68265`).
- Normal global config SHA-256 remains
  `d12ba586ac006fa75a15341ade3d787dd541aa7640d4933ad8025f847930c214`.
- A prior generation canary proved that isolated repository plus isolated
  `XDG_CONFIG_HOME` was insufficient: OpenSpec 1.8 removed six global Codex
  legacy prompts. Execution stopped; the prompts were regenerated from the
  cached exact OpenSpec 1.6.0 package and restored. Their current hashes are
  `62a357...` (apply), `575810...` (archive), `5157eb...` (explore),
  `887ef2...` (propose), `2f052d...` (sync), and `6393a0...` (verify).
  There were no pre-removal hashes, so byte identity with the former files
  cannot be independently proven. The corrected plan requires isolated agent
  homes such as `CODEX_HOME` plus before/after global hashes for all future
  generation work.

### Improvement, limitations, and rollback

The corrected outcome keeps deterministic fail-closed evidence for seven
important runtime cases while deleting one template and all qualification
state, cache, bootstrap, platform/architecture-key, repository-key, and
future-version branches. This is smaller and easier to audit without adding a
launcher, dependency, command rewrite, package install, or global
configuration change. It does not yet prove generated shapes, Codex, or Pi;
that remains outcome 3. Rollback is ordinary Git restoration of the runtime
script, configuration, tests, template, tasks, and evidence. No additional
machine-global rollback is needed; the earlier recovered prompts remain a
documented limitation and safety input.

## Remaining evidence

- Automated Evidence 2–6: pending later outcomes.
- Human Acceptance 1–2: pending stable Change Review.
