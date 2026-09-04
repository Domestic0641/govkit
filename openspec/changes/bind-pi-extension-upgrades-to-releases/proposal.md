## Why

The accepted release-bundled updater preserved Pi's fail-closed compatibility classifier but stopped surfacing it during the supported install-or-upgrade journey, and the replacement release builder did not preserve the Pi-surface identity gate. Without correcting those two integration points, users can miss a required explicit Pi action and a release can carry inconsistent Pi identities.

## What Changes

- Keep Pi separately user-managed and keep compatibility inspection read-only.
- Attach the existing exact classifier result after install, upgrade, and `already-current` outcomes in the current updater.
- Enforce Pi protocol/self-identity binding in the current release-bundle builder before release effects.
- Keep `install-or-upgrade.md` as the one canonical user journey and explain automatic advice there.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `openspec-runtime-integration`: retain exact human/structured Pi compatibility classification.
- `release-readiness`: bind changed Pi surfaces in the current bundle builder.
- `toolkit-installation`: surface the read-only Pi recommendation after installation.
- `toolkit-upgrade`: surface it after upgrade and `already-current`.

## Impact

The current updater, current release-bundle builder, canonical installed guidance, focused updater/release/Pi tests, and these lifecycle artifacts change. No release is published and no Pi installation is mutated.
