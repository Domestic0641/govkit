## MODIFIED Requirements

### Requirement: Pi isolated review is one explicitly installed narrow plugin

Qualified Pi support SHALL use the canonical `Domestic0641/openspec-governance-kit` Git repository pinned to an exact immutable supported annotated release tag and explicitly installed at user scope. Immutable historical tags and their implementation evidence SHALL remain unchanged. When the Pi runtime/package surface changes, the project-owned compatibility protocol's required tag MUST agree with the ordinary OSGK candidate tag before publication; its install specification MUST be derived from that same tag, while unchanged Pi surfaces MAY retain their previous reviewed tag. Documentation SHALL direct users to the compatibility check and tests SHALL derive identity expectations from the protocol rather than owning copied tag strings. No branch, GitHub Release, npm publication, force operation, or other ref effect is authorized. A minimal root `package.json` SHALL declare only the Pi extension at `.openspec-kit/pi/package/extensions/index.ts` and MAY declare the exact pinned upstream web package as a runtime dependency consumed only as library code. Dependency resources SHALL NOT be added to the Pi manifest or registered as extensions, skills, prompts, themes, or tools. Canonical OSGK policy implementation, notices, tests, and protocol SHALL remain under the existing `.openspec-kit/` payload. Release validation SHALL bind the Git source identity, candidate tag, commit, tree, kit version, root manifest, and protocol revision through the existing `osgk-release` mechanism. Installation and update SHALL use `pi install` with the exact compatible tag; removal SHALL use `pi remove git:github.com/Domestic0641/openspec-governance-kit`. No npm publication, package lock, packed integrity, second version, or parallel release channel SHALL be introduced. The plugin SHALL register `osgk_isolated_review(packet, profile, model, reasoning)` plus bounded `web_search(query)` and result-scoped `web_read(url)` through Pi's native extension mechanism and SHALL fail closed outside a compatible OSGK-managed repository. The web tools SHALL expose no provider, model, endpoint, credential, header, direct-fetch, or arbitrary-URL controls and SHALL fail closed rather than replace a conflicting registered tool. Its review route SHALL NOT expose arbitrary agents, tools, cwd, multiple tasks, chain, parallel, resume, follow-up, persistent sessions, or cross-harness dispatch.

The installed extension SHALL retain its own immutable self-tag independently of the project's required protocol tag. When the Pi runtime/package surface changes, both values MUST identify the ordinary OSGK candidate before publication; tests SHALL inspect these two authoritative values without owning another tag.

The plugin MAY use a pinned compatible `pi-subagents` programmatic primitive internally only after bounded qualification proves prohibited generic capabilities are unavailable to the admitted route and every isolation/runtime contract passes without a fork, broad modification, large compatibility layer, or material complexity increase. Otherwise it SHALL contain the already-qualified narrow fresh-`AgentSession` implementation. The internal choice SHALL remain replaceable and SHALL NOT become the governance contract.

Project-owned `.openspec-kit/config/pi-isolated-review-protocol.json` SHALL establish a narrow version handshake containing its schema, exact compatible kit/plugin versions, profile IDs, and contract revision. A duplicate executable project-local extension projection SHALL NOT remain unless it has a separately proved purpose. Paseo or another host MAY observe ordinary Pi lifecycle but SHALL NOT own creation, authority, isolation, or correctness.

#### Scenario: Restricted pi-subagents delegation passes
- **WHEN** the pinned programmatic primitive structurally enforces every bounded qualification contract
- **THEN** the installed OSGK plugin uses it internally while exposing only the fixed OSGK interface

#### Scenario: Route A boundary fails
- **WHEN** any prohibited capability remains available, a consequential contract fails, or adoption requires disproportionate modification or machinery
- **THEN** qualification records the reason, stops work on pi-subagents, and packages the existing narrow adapter implementation instead

#### Scenario: Successor release is qualified and installed
- **WHEN** an OSGK candidate changes any Pi-owned package surface
- **THEN** the compatibility protocol and extension self-tag identify that candidate release and the protocol derives the exact install specification from it

#### Scenario: User adopts the advanced package
- **WHEN** compatibility reports install or upgrade for a reviewed published tag
- **THEN** the user explicitly runs the exact `pi install` command before automatic Pi support is claimed

#### Scenario: Package surfaces do not change
- **WHEN** an OSGK candidate has no Pi-owned delta
- **THEN** the existing reviewed Pi package identity remains valid without a synthetic tag advance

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
