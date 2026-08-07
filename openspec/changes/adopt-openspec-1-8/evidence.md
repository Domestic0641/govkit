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

## Automated Evidence 1 — runtime compatibility outcome

### Previous behavior

The repository had no shared executable/version/contract preflight. Bare
generated commands could resolve the installed 1.6 runtime, and semantic
version alone could not prove required structured behavior.

### Delivered behavior

- `.openspec-kit/config/openspec-compatibility.json` declares the 1.8.0
  minimum, contract revision, candidate/empty supported/selected tool sets,
  real CLI commands, and consumed JSON meanings.
- `.openspec-kit/bin/openspec-preflight.mjs` resolves and canonicalizes the
  executable, checks semantic version and real command usage, exercises eight
  structured contracts, detects executable drift, and either verifies an
  exact local qualification record or permits only exact-1.8.0 bootstrap.
- `.openspec-kit/templates/openspec-runtime-qualification.json` is an empty
  distributable schema. Successful evidence belongs under nonpayload
  `.openspec-kit-state/` and is not created by this outcome.
- The generation-only OpenSpec config selects custom, skills-only delivery and
  the ten required workflows. Telemetry is disabled in that isolated config so
  reading it does not add a machine identifier.

### Commands and observations

- `node --test tests/openspec-preflight.test.mjs`: 7/7 pass, covering exact
  minimum bootstrap, absent executable, invalid/older versions, a shadowed or
  contract-incomplete newer executable, missing newer qualification, and an
  exactly matching qualified newer runtime.
- `node .openspec-kit/bin/openspec-preflight.mjs --change
  adopt-openspec-1-8 --bootstrap`: passes with `qualified: false` and the exact
  canonical package/executable/repository facts.
- `XDG_CONFIG_HOME=.openspec-kit/config/openspec-generation openspec config
  list --json`: returns the tracked custom skills-only profile. Its SHA-256 is
  unchanged before/after (`6f58ef21d73f7102d857f84fcdae3e4118bbf99ded826e0f1a6c89ceffd68265`).
- Normal global config SHA-256 remains
  `d12ba586ac006fa75a15341ade3d787dd541aa7640d4933ad8025f847930c214`.

### Improvement, limitations, and rollback

The outcome adds deterministic fail-closed evidence for seven important
runtime cases and removes the prior wrong-runtime ambiguity without a launcher,
dependency, command rewrite, package install, or global configuration change.
It does not yet qualify generated shapes, Codex, or Pi, so ordinary governed
mutation remains unqualified; that is intentionally owned by outcome 3.
Rollback is removal of the five new runtime/configuration/test surfaces and
restoration of this task/evidence update from Git. No machine-global rollback
is needed.

## Remaining evidence

- Automated Evidence 2–6: pending later outcomes.
- Human Acceptance 1–2: pending stable Change Review.
