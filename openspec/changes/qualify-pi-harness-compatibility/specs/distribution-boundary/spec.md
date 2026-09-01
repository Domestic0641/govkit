## ADDED Requirements

### Requirement: Pi isolated review is one explicitly installed narrow plugin

Qualified Pi support SHALL use kit-owned npm package `openspec-governance-kit-pi`, released at the exact compatible kit version and explicitly installed once at user scope with `pi install npm:openspec-governance-kit-pi@<exact-version>`. Canonical source, manifest, lockfile, extension entry, notices, tests, and packed-artifact validation SHALL live under `.openspec-kit/pi/package/` and therefore remain inside the existing complete `.openspec-kit/` payload. Release validation SHALL bind package version, packed integrity, kit version, and protocol revision. Removal SHALL use `pi remove npm:openspec-governance-kit-pi`; update SHALL use a newly pinned exact-version install, not an unpinned package update. The plugin SHALL register only `osgk_isolated_review(packet, profile, model, reasoning)` through Pi's native extension mechanism and SHALL fail closed outside a compatible OSGK-managed repository. Its public route SHALL NOT expose arbitrary agents, tools, cwd, multiple tasks, chain, parallel, resume, follow-up, persistent sessions, or cross-harness dispatch.

The plugin MAY use a pinned compatible `pi-subagents` programmatic primitive internally only after bounded qualification proves prohibited generic capabilities are unavailable to the admitted route and every isolation/runtime contract passes without a fork, broad modification, large compatibility layer, or material complexity increase. Otherwise it SHALL contain the already-qualified narrow fresh-`AgentSession` implementation. The internal choice SHALL remain replaceable and SHALL NOT become the governance contract.

Project-owned `.openspec-kit/config/pi-isolated-review-protocol.json` SHALL establish a narrow version handshake containing its schema, exact compatible kit/plugin versions, profile IDs, and contract revision. A duplicate executable project-local extension projection SHALL NOT remain unless it has a separately proved purpose. Paseo or another host MAY observe ordinary Pi lifecycle but SHALL NOT own creation, authority, isolation, or correctness.

#### Scenario: Restricted pi-subagents delegation passes
- **WHEN** the pinned programmatic primitive structurally enforces every bounded qualification contract
- **THEN** the installed OSGK plugin uses it internally while exposing only the fixed OSGK interface

#### Scenario: Route A boundary fails
- **WHEN** any prohibited capability remains available, a consequential contract fails, or adoption requires disproportionate modification or machinery
- **THEN** qualification records the reason, stops work on pi-subagents, and packages the existing narrow adapter implementation instead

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
