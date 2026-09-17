## Context

See [proposal.md](proposal.md) for the observed problem and confirmed outcome.
The current Pi contract overloads one value with two meanings: `plugin.tag` and
the extension's compiled `PLUGIN_TAG` are both the current extension release and
the compatibility identity. The preflight separately compares the installed
package release with `plugin.installSpec`. As a result every extension release
becomes a new compatibility boundary.

Direct repository evidence:

- Canonical `main` at `cd25161674b7541bf38c50a7c3c952388273947f` declares
  `plugin.tag` and `PLUGIN_TAG` `v1.10.1`.
- The released extension tag `v1.12.0` (`f4c7a3e8fbf96d08ff786f218719d4f5a99aeba2`)
  declares `plugin.tag`, `PLUGIN_TAG`, and `installSpec` `v1.12.0`.
- The Pi runtime contract is otherwise the same across those releases except for
  one additive supported model (`gpt-6-astra`), so no Pi protocol incompatibility
  separates them.
- With the released `v1.12.0` extension and the `v1.10.1` protocol, the runtime
  guard fails with `incompatible-osgk-protocol`, and the preflight reports the
  installed package as older and recommends the `v1.10.1` package (a downgrade).

The compatibility floor for this correction is therefore `v1.12.0`: it is the
released extension identity, its runtime contract differs from `v1.10.1` only
additively, and the existing equality guard can admit exactly the extensions
whose compiled compatibility tag equals the protocol tag. Extensions released
before `v1.12.0` carry distinct compiled tags and stay outside this
compatibility generation; admitting them would require changing the equality
guard into version negotiation, which the confirmed outcome excludes.

## Goals / Non-Goals

**Goals:**

- Make the Pi compatibility tag mean "minimum supported extension in this
  compatibility generation" and keep it stable across compatible releases.
- Keep the recommended extension release as the moving `installSpec`.
- Let the preflight report a compatible older extension as ready while advising
  an upgrade, and keep a genuinely older or incompatible extension
  action-required.
- Keep release binding honest about two independent truths without forcing a new
  compatibility generation for every extension release.
- Preserve fail-closed runtime compatibility and explicit user management of the
  Pi package.

**Non-Goals:**

- A new compatibility field, `recommendedTag`, registry, manifest, or version
  catalog.
- Generalized capability negotiation, a handshake service, or a remote lookup.
- Automatic install, upgrade, downgrade, removal, configuration, credential,
  authentication, or trust of the user-scoped Pi package.
- DEV/PROD Pi compatibility architecture, another lifecycle step, CLI action,
  approval gate, or runtime service.
- Supporting arbitrary Pi versions or newer extensions against arbitrary older
  Kits.
- Any release-preparation redesign beyond the Pi binding predicate.

## Decisions

### 1. Reuse the existing Pi tag as the compatibility generation

`plugin.tag` is the lowest supported extension release in the current
compatibility generation, and the extension's `PLUGIN_TAG` identifies that same
generation. Both stay stable until an intentionally breaking Pi-contract change.
Adding a compatibility field was rejected because the existing field can carry
the meaning once it stops tracking every release. Change the held value and its
meaning; do not change the equality guard.

For this correction the generation is `v1.12.0`: canonical `main` moves
`plugin.tag` and `PLUGIN_TAG` from `v1.10.1` to `v1.12.0`, matching the released
extension, and future compatible extensions keep `v1.12.0` while `installSpec`
advances.

### 2. Keep `installSpec` as the moving recommendation

`plugin.installSpec` identifies the extension release users should install now.
It may advance while the compatibility tag is unchanged. For example, a later
Kit may declare generation `v1.12.0` and recommend `...@v1.14.0`; an installed
`v1.12.0`, `v1.13.0`, or `v1.14.0` extension is inside the known range.

### 3. Keep runtime compatibility fail-closed

The runtime still requires agreement on the compatibility generation and every
other compatibility-bearing protocol field (schema, contract revision, plugin
source, provider, profiles). The semantic change is only what `PLUGIN_TAG`
means. Replacing the assertion with permissive semantic-version inference was
rejected because a numerically newer extension may introduce a breaking
contract, and removing fail-closed compatibility was rejected because the
defect is identity semantics, not the stop itself.

### 4. Preflight separates readiness from recommendation inside the known range

Use semantic-version comparison only inside the finite range defined by
`plugin.tag` (floor) and the release named by `plugin.installSpec`
(recommendation):

| Installed extension | Status | Recommendation |
| --- | --- | --- |
| absent | action-required | install |
| below floor | action-required | upgrade |
| floor ≤ installed < recommended | ready | upgrade |
| installed == recommended | ready | none |
| installed > recommended | indeterminate | indeterminate |
| malformed / ambiguous / unreadable / unavailable | indeterminate | indeterminate |

The "ready + upgrade" row is the important new case: the extension keeps
working and the user is advised that a newer extension exists, with no package
mutation. The "newer than recommended" row reports indeterminate rather than
claiming compatibility or recommending a downgrade, because the Kit predates
that extension; the extension's own runtime guard remains authoritative when Pi
loads it. The preflight stays read-only and prints the exact user-run install
command only for install or upgrade.

### 5. Release binding checks two independent truths

For changed Pi extension surfaces:

- the project protocol's compatibility tag SHALL equal the extension's
  compatibility tag; and
- the recommended install specification SHALL identify the candidate release.

The compatibility tag does not have to equal the candidate release. This
preserves runtime compatibility integrity and release currency independently.
The candidate release itself and `installSpec` already carry the moving release
identity, so no separate extension release constant is added. The existing
predecessor comparison and `pi-release-binding-mismatch` failure are preserved.

### 6. Define one breaking-compatibility rule

Advance the compatibility tag only when the Pi runtime contract changes in a way
that should make extensions from the previous generation stop working: an
incompatible protocol schema, required runtime field, profile contract, required
provider/runtime assumption, or handshake-semantics change. The responsible
future change decides whether its specific modification breaks compatibility. A
compatible feature, a new supported model, a documentation improvement, or a
release alone does not advance the floor.

## Risks / Trade-offs

- **[Forgetting to advance the compatibility tag on a breaking change]** →
  Make the compatibility meaning explicit in release/runtime guidance and cover
  the breaking-generation case in focused tests.
- **[Treating every extension change as breaking]** → Release binding no longer
  requires the compatibility tag to equal the candidate, so an ordinary
  compatible extension release can proceed.
- **[Newer extension used with an older Kit]** → Standalone preflight reports
  indeterminate instead of assuming compatibility or recommending a downgrade;
  no generalized reverse-compatibility solution is added.
- **[Older extensions below the floor]** → They fail closed, which is the
  intended behavior for a genuinely outside-generation extension.

## Documentation Plan

Audience: Pi users, Kit maintainers, and release maintainers. Need: understand
that Pi extensions belong to a compatibility generation, that a Kit may
recommend a newer extension without requiring it, and that upgrade is required
only below the floor or on a real incompatibility.

- **Canonical compatibility explanation:** Update
  `.openspec-kit/docs/openspec-integration.md` and
  `.openspec-kit/standards/isolated-agent-profiles.md` only where they describe
  extension identity as exact equality rather than a compatibility generation.
  Keep detailed mechanics with the protocol/preflight owner.
- **User journey:** Update `.openspec-kit/docs/install-or-upgrade.md` with the
  compatible-older-but-upgrade-recommended outcome and the plain-language rule.
- **Pi package entry point:** Update `.openspec-kit/pi/package/README.md` so
  "recommends installation or upgrade" reflects the advisory-upgrade case.
- **Release guidance:** Update `docs/release-readiness.md`, which currently
  requires the protocol and extension identities to name the candidate tag, so
  it instead requires matching compatibility identity plus the candidate in the
  recommended install specification.
- **Consumers:** `toolkit-installation` and `toolkit-upgrade` already describe a
  thin read-only post-operation recommendation with install, upgrade, no-action,
  and indeterminate outcomes; they remain accurate and receive no delta.
- **Proof:** Focused Pi and release tests; link and structure checks; strict
  OpenSpec validation. No new testing guide is created because the correction
  extends existing small test families whose purpose and trigger do not change.
