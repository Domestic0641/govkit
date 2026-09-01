## Purpose

Define the human-auditable boundary between the distributable governance kit and repository maintenance content.
## Requirements
### Requirement: Include-only distributable payload
The kit SHALL define its complete bootstrap payload in
`.openspec-kit/distribution.txt` as a short, human-written namespace list
containing exactly `.openspec-kit/` and the
`.agents/skills/osgk-*/` custom-skill namespace. The declaration SHALL exclude
the source repository's generated `.agents/skills/openspec-*/` integration and
all other project-owned agent skills without requiring a generated manifest,
per-file inventory, ownership database, or hash ledger.

#### Scenario: Human audits the bootstrap payload
- **WHEN** a human reads `.openspec-kit/distribution.txt`
- **THEN** the complete payload and custom-skill namespace are evident from the two approved entries without consulting generated state or a per-file inventory

#### Scenario: Generated upstream integration is excluded
- **WHEN** the source repository contains version-matched `.agents/skills/openspec-*` workflows
- **THEN** they remain project-owned source integration and are not part of the distributable bootstrap payload

#### Scenario: Undelivered capability is absent
- **WHEN** the distributable `osgk-*` skill namespace is enumerated
- **THEN** it contains only implemented custom skills and no placeholder directory for an absent future skill

### Requirement: Maintenance content remains outside distribution
The repository SHALL keep its maintenance `openspec/`, `roadmaps/`, `maintenance/`, root `README.md`, root `AGENTS.md`, and `docs/` outside the distributable payload.

#### Scenario: Boundary is checked
- **WHEN** the two listed payload directories are enumerated
- **THEN** no maintenance OpenSpec state, live roadmap, maintenance evidence, or root project instruction and documentation content is included

### Requirement: Repository-scoped skill location
The canonical repository-scoped custom skills SHALL exist only under
`.agents/skills/` with the `osgk-` namespace. The delivered skill set SHALL
contain `osgk-roadmap-develop`, `osgk-change-initiate`,
`osgk-change-update`, `osgk-change-execute`, `osgk-change-review`,
`osgk-change-complete`, `osgk-plan-review`, `osgk-manage-documentation`, and
`osgk-improvement-capture` without unprefixed aliases or duplicate permanent
custom skill trees. Human orientation SHALL distinguish the six phase-entering
governed roadmap and lifecycle skills from supporting `osgk-plan-review` and
the read-only-first `osgk-manage-documentation` and
`osgk-improvement-capture`, and SHALL distinguish all custom skills from
generated `openspec-*` workflows. Installation and upgrade
SHALL be presented through the repository-root `osgk` command rather than a
custom skill. Installer-owned copies in selected tool-specific repository
roots SHALL be verified managed projections of this one canonical namespace,
not additional source trees, and shared qualified roots SHALL be deduplicated.

#### Scenario: Codex discovers custom and upstream skills
- **WHEN** Codex starts in the source repository after OpenSpec 1.8 adoption
- **THEN** all nine custom `osgk-*` skills and the selected generated `openspec-*` workflows are discoverable from `.agents/skills/` without identity collisions

#### Scenario: Supported tool root is qualified
- **WHEN** a prescribed supported tool is included in the compatibility contract
- **THEN** actual OpenSpec generation and OSGK discovery are proved in its repository-local roots before the installer may project the custom skills there

#### Scenario: Multiple tools share a projection root
- **WHEN** selected supported tools resolve to the same repository-local custom-skill root
- **THEN** the installer treats it as one managed projection without creating duplicate canonical skill trees

#### Scenario: Codex discovers the custom skills
- **WHEN** Codex starts in the repository after direct Plan Review and documentation management support exist
- **THEN** all nine delivered custom skills are discoverable from their canonical `.agents/skills/osgk-<name>/SKILL.md` paths without duplicate permanent copies

#### Scenario: Custom skill is distributed
- **WHEN** the namespace-filtered bootstrap payload is enumerated
- **THEN** every delivered custom skill is included once and no generated upstream workflow or unprefixed custom alias is included

#### Scenario: Installed selected tool discovers the projected skills
- **WHEN** installation completes supported OpenSpec setup for an approved selected tool and projects the canonical custom namespace into its qualified repository-local root
- **THEN** that tool discovers the nine verified `osgk-*` skills alongside its unchanged generated `openspec-*` workflows without adding either generated integration or another source root to the distributable payload

### Requirement: Release-candidate distribution surfaces are internally consistent

The canonical include-only distribution inventory SHALL enumerate every
kit-owned source surface required by the supported package and installed
product and SHALL exclude maintenance-only content. The packed payload,
package metadata, installed custom skill set, managed agent block, product
documentation, compatibility declaration, release evidence, and source tree
at the candidate commit SHALL agree with that inventory and with one package
identity and version.

Validation SHALL fail when a required distributed surface is absent,
unexpected content enters the payload, a delivered skill or document claims a
capability not present in the payload, or package-facing identity differs
across supported release surfaces.

The distributed product SHALL include the canonical dated improvement-packet
guidance and templates and SHALL NOT include the retired Future Ideas template
or advertise Future Ideas as a supported intake. Maintenance-only migrated
project packets and archives SHALL remain outside the distributable payload.

#### Scenario: Candidate payload agrees with its inventory
- **WHEN** the supported package is built from the release-candidate commit
- **THEN** its verified inventory, package metadata, installed surfaces, documentation, compatibility inputs, and release evidence agree exactly with the canonical distribution boundary

#### Scenario: Distribution surface drifts
- **WHEN** a required file is missing, maintenance content is included, or package identity differs across a supported surface
- **THEN** release-candidate validation fails with the mismatched surface identified

#### Scenario: Retired Future Ideas intake remains in the payload
- **WHEN** the package contains the Future Ideas template or current installed guidance links to Future Ideas as an intake
- **THEN** release-candidate validation fails until the retired surface is removed and the canonical improvement-packet route is present

### Requirement: Pi isolated review is one explicitly installed narrow plugin

Qualified Pi support SHALL use the canonical `Domestic0641/openspec-governance-kit` Git repository pinned to the exact immutable supported annotated release tag and explicitly installed once at user scope, currently `pi install git:github.com/Domestic0641/openspec-governance-kit@v1.5.4` for the dependency-backed implementation. Immutable `v1.5.3` and its historical implementation evidence SHALL remain unchanged. Before publication, every current protocol, plugin, preflight, guidance, test, commit, and tree identity SHALL agree on `v1.5.4`; only that annotated tag SHALL be pushed after complete release qualification and fresh canonical verification. No branch, GitHub Release, npm publication, force operation, or other ref effect is authorized. A minimal root `package.json` SHALL declare only the Pi extension at `.openspec-kit/pi/package/extensions/index.ts` and MAY declare the exact pinned upstream web package as a runtime dependency consumed only as library code. Dependency resources SHALL NOT be added to the Pi manifest or registered as extensions, skills, prompts, themes, or tools. Canonical OSGK policy implementation, notices, tests, and protocol SHALL remain under the existing `.openspec-kit/` payload. Release validation SHALL bind the Git source identity, tag, commit, tree, kit version, root manifest, and protocol revision through the existing `osgk-release` mechanism. Removal SHALL use `pi remove git:github.com/Domestic0641/openspec-governance-kit`; update SHALL install a newly reviewed immutable tag. No npm publication, package lock, packed integrity, second version, or parallel release channel SHALL be introduced. The plugin SHALL register `osgk_isolated_review(packet, profile, model, reasoning)` plus bounded `web_search(query)` and result-scoped `web_read(url)` through Pi's native extension mechanism and SHALL fail closed outside a compatible OSGK-managed repository. The web tools SHALL expose no provider, model, endpoint, credential, header, direct-fetch, or arbitrary-URL controls and SHALL fail closed rather than replace a conflicting registered tool. Its review route SHALL NOT expose arbitrary agents, tools, cwd, multiple tasks, chain, parallel, resume, follow-up, persistent sessions, or cross-harness dispatch.

The plugin MAY use a pinned compatible `pi-subagents` programmatic primitive internally only after bounded qualification proves prohibited generic capabilities are unavailable to the admitted route and every isolation/runtime contract passes without a fork, broad modification, large compatibility layer, or material complexity increase. Otherwise it SHALL contain the already-qualified narrow fresh-`AgentSession` implementation. The internal choice SHALL remain replaceable and SHALL NOT become the governance contract.

Project-owned `.openspec-kit/config/pi-isolated-review-protocol.json` SHALL establish a narrow version handshake containing its schema, exact compatible kit/plugin versions, profile IDs, and contract revision. A duplicate executable project-local extension projection SHALL NOT remain unless it has a separately proved purpose. Paseo or another host MAY observe ordinary Pi lifecycle but SHALL NOT own creation, authority, isolation, or correctness.

#### Scenario: Restricted pi-subagents delegation passes
- **WHEN** the pinned programmatic primitive structurally enforces every bounded qualification contract
- **THEN** the installed OSGK plugin uses it internally while exposing only the fixed OSGK interface

#### Scenario: Route A boundary fails
- **WHEN** any prohibited capability remains available, a consequential contract fails, or adoption requires disproportionate modification or machinery
- **THEN** qualification records the reason, stops work on pi-subagents, and packages the existing narrow adapter implementation instead

#### Scenario: Successor release is qualified and installed
- **WHEN** the dependency-backed candidate passes complete release qualification and fresh canonical tag, commit, tree, package, and protocol verification
- **THEN** only annotated tag `v1.5.4` is published and the user package is explicitly upgraded to that exact Git pin before hosted qualification

#### Scenario: Successor release or upgrade fails
- **WHEN** identity, qualification, publication destination, canonical verification, dependency installation, upgrade, or post-upgrade compatibility fails
- **THEN** the sequence stops without another ref effect or acceptance claim and retains the prior package state or manual fallback

#### Scenario: Plugin is absent or incompatible
- **WHEN** the exact installed package or project protocol relationship cannot be established
- **THEN** governed automatic review fails closed, reports one exact user-run installation or update instruction, and retains manual fallback

#### Scenario: Project is not compatible OSGK
- **WHEN** the plugin starts outside an OSGK-managed repository or cannot validate its protocol/profile state
- **THEN** it remains inactive or refuses governed use

#### Scenario: Ordinary Pi host loads plugin
- **WHEN** terminal Pi or Pi hosted through RPC starts with its ordinary installed package environment
- **THEN** the same narrow capability registers without per-launch OSGK arguments or a custom host command wrapper

#### Scenario: Duplicate project executable has no purpose
- **WHEN** the installed plugin owns runtime execution and no separate project-local executable need is proved
- **THEN** the canonical/projected adapter executable surfaces and their projection operations are removed while project protocol/profile material remains
