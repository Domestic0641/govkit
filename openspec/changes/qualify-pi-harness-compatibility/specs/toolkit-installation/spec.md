## ADDED Requirements

### Requirement: Toolkit Sync detects but never manages the global Pi plugin

Toolkit Sync SHALL NOT silently install, update, remove, configure, credential, authenticate, or trust a global Pi package. Pi compatibility MAY require one explicitly user-installed pinned/versioned OSGK Pi package. A separate read-only Pi compatibility preflight MAY use `pi list` and the plugin handshake to detect the exact `openspec-governance-kit-pi` npm source/version and compatible `.openspec-kit/config/pi-isolated-review-protocol.json` state, report only allowlisted package/protocol/Pi/cwd readiness facts, provide the exact pinned installation/update/removal instruction, return control, and revalidate later. Bootstrap target assessment SHALL NOT inspect this global state, and no raw settings, package home, unrelated package, credential, or command output enters a durable plan.

Toolkit Sync SHALL project the protocol marker as an ordinary `.openspec-kit/` payload asset and retain only project-owned protocol/profile assets required by OSGK. It SHALL remove the executable adapter projection operation when the installed plugin makes it duplicative, while preserving existing collision, drift, recovery, approval, scoped-diff, and checkpoint rules for remaining assets. It SHALL NOT redesign selected tools or add Pi to `selectedTools`.

#### Scenario: Plugin prerequisite is missing
- **WHEN** assessment cannot find the exact compatible installed OSGK Pi package
- **THEN** it reports the required version and exact user-run installation instruction, performs no global effect, and returns control

#### Scenario: User installs the prerequisite
- **WHEN** the user later performs the installation or update
- **THEN** a new assessment revalidates package identity and the project protocol relationship before automatic review is claimed

#### Scenario: Executable projection is obsolete
- **WHEN** the installed plugin provides the selected runtime implementation and no separate project-local executable purpose exists
- **THEN** Toolkit Sync no longer projects `.pi/extensions/osgk-isolated-review.ts` and preserves only required project-owned protocol/profile material
