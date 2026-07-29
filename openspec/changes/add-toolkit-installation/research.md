## Legacy-governance fingerprint inspection

### Scope and method

On 2026-07-29 the owner authorized read-only inspection of existing
repositories under `C:\Users\jonat\AppData\Roaming\DataSync` and `C:\Dev`.
Inspection was limited to Git identity and status plus governance-bearing
entry points and metadata: root agent instructions, `.roadmap-kit/`,
`.openspec-kit/`, `.agents/`, `.codex/skills/`, `roadmaps/`, `openspec/`, and
related validation or workflow names. Product files and repository data were
not read.

The sample is evidence for deterministic recognizers and false-positive
guards, not a promise to migrate every observed historical state.

### Observed target classes

| Repository | Observed governance evidence | Planning implication |
| --- | --- | --- |
| `C:\Dev\property-tax` | No root agent instructions, kit root, skill root, roadmaps, OpenSpec state, package file, or CI surface at qualification | Primary `clean-install` acceptance target; its unrelated dirty path remains part of the bound target state |
| `C:\Dev\finance-tracker` | Roadmap Kit 0.2.0 manifest and lock, managed-file hashes, legacy lifecycle and upgrade skills, standards, roadmap scripts/templates, root and local instructions, and OpenSpec state | Strong `recognized-legacy` target; installation must refuse it, while roadmap item 7 owns the approved migration |
| `C:\Users\jonat\AppData\Roaming\DataSync\dagster-etl` | Roadmap Kit runtime and metadata plus legacy skills, standards, roadmaps, scripts, schemas, CI, and active OpenSpec work | Strong `recognized-legacy` target; also shows that transient `.roadmap-kit/.tmp` fixture repositories must not become primary scan evidence |
| `C:\Users\jonat\AppData\Roaming\DataSync\openspec-roadmap-kit` | Legacy root instructions, lifecycle skills, standards, roadmaps/scripts/templates, and OpenSpec schemas, but no `.roadmap-kit/` root | Proves that legacy recognition cannot depend on the old runtime directory alone |
| `C:\Dev\meeting-recording-coverter` | Legacy Roadmap Kit root instructions, lifecycle skills, standards, roadmaps, and OpenSpec state without a `.roadmap-kit/` root | A second correlated legacy signature without old runtime metadata |
| `C:\Dev\openspec-roadmap-kit` | Roadmap Kit 0.2.0 manifest, lock and inventory plus legacy lifecycle, upgrade, standards, and roadmap surfaces | Strong source-era legacy signature |
| `C:\Dev\openspec-roadmap-kit-maintenance` | Distinct `.roadmap-kit/maintenance.json`, maintenance-specific lifecycle skills, maintenance instructions, and accepted kit-maintenance capabilities | Proves that a `.roadmap-kit/` path is not one undifferentiated legacy class; maintenance/source states must be refused without pretending they are adopters |
| `C:\Dev\meta-agent` | Project-specific agent instructions, a differently described `roadmap-develop` skill, roadmaps, and OpenSpec state | Proves that generic `AGENTS.md`, `roadmaps/`, `openspec/`, or a same-named skill is not sufficient by itself to identify Roadmap Kit ownership |

### Fingerprint model derived from the sample

Direct, high-specificity evidence can classify a target by itself:

- a valid current `.openspec-kit/install-state.json`;
- exact current Governance Kit managed-block markers or delivered-skill
  identity;
- a Roadmap Kit manifest whose kit name identifies `openspec-roadmap-kit`;
- a Roadmap Kit lock or inventory whose managed paths identify the old
  lifecycle payload; or
- the distinct Roadmap Kit maintenance marker.

Weak, generic surfaces require a correlated semantic signature. Examples are
root instructions, `.agents/standards/`, `.codex/skills/`, `roadmaps/`,
roadmap scripts/templates, and `openspec/`. A legacy correlation may use exact
old lifecycle skill descriptions, old upgrade or documentation skill names,
known Roadmap Kit instruction language, and multiple old managed path
relationships. A generic directory or shared skill name alone must not make a
target legacy.

The assessor must enumerate only allowlisted governance surfaces and stable
metadata fields. It must exclude `.git/`, dependency directories, ignored
caches, `.roadmap-kit/.tmp/`, nested test fixtures, generated evidence, and
product data. Every reported match needs a stable fingerprint identifier,
source path, evidence type, and the classification effect it caused.

### Required installation classifications

- `clean-install`: no current or recognized legacy kit is present, no damaged
  kit evidence exists, and the assessor can prove that all observed
  governance-bearing surfaces are compatible and non-colliding.
- `current-installation`: valid current provenance or an exact current
  installed signature is present.
- `recognized-legacy`: a direct old-kit signature or a sufficient correlated
  legacy signature is present.
- `damaged-or-partial`: current or recognized legacy evidence is incomplete,
  internally inconsistent, or has broken ownership markers.
- `ambiguous`: governance-bearing evidence exists but the assessor cannot
  prove its ownership or compatibility.

Only `clean-install` is eligible for installation apply. Every other class is
read-only in this change and routes to the later upgrade workflow or an owner
decision. Apply must recompute the classification with the rest of the plan;
any classification or fingerprint drift invalidates approval.

### Migration handoff

This installation change builds the shared observation and classification
contract, not a reconciliation engine. The later upgrade change will consume
the same evidence to map each relevant surface as current-kit-owned,
recognized-legacy-owned, project-owned, duplicate, conflicting, obsolete, or
unknown. It can then propose a target-specific migration plan. Unknown or
conflicting ownership remains an explicit owner decision; it is never resolved
by installing a second governance system beside it.
