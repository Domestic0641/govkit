# Claude workers start in bypass mode

## Why
Today, workers launched on Paseo with the `claude` provider start without a mode setting, so they default to prompting for permission and stall on unattended tasks. Automated contract and unit tests cover both Paseo launch paths (local service and CLI fallback) and non-`claude` providers.

## What changes
- Workers launched on Paseo with the `claude` provider start in bypass mode (`bypassPermissions`) so they run unattended without blocking on permission prompts.
- Both Paseo launch paths (the local service request with finish notification and the `paseo run` CLI fallback) set bypass mode for `claude` workers.
- Workers launched with other providers (such as `pi`, `codex`, or `claude-bridge`) do not receive the `claude` bypass mode setting.

## You will see
- A `claude` worker started by govkit on Paseo runs in `bypassPermissions` mode without pausing for tool permissions.
- Existing launch contract and unit tests verify the `modeId` / `--mode` argument for `claude` and its absence for other providers.

## Not included
- Changing permission modes for providers other than `claude`.
- Making the `claude` permission mode configurable per plan or role.

## Depends on
none

## Capability: sessions
### Added requirements
#### Requirement: Claude workers on Paseo start in bypass mode
When govkit starts a worker on Paseo with the `claude` provider, it starts the session in `bypassPermissions` mode so the worker runs unattended.

##### Scenario: Claude worker started with finish notice
- WHEN govkit starts a `claude` worker on Paseo through the local service (`create_agent`)
- THEN the request sets `settings.modeId` to `bypassPermissions`.

##### Scenario: Claude worker started via Paseo CLI fallback
- WHEN govkit starts a `claude` worker through `paseo run`
- THEN the command includes `--mode bypassPermissions`.

##### Scenario: Non-Claude worker is unchanged
- WHEN govkit starts a worker on Paseo with a provider other than `claude` (such as `pi` or `codex`)
- THEN neither `settings.modeId` nor `--mode` is set to `bypassPermissions`.

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-19
- session: b34acb2a-e230-44c3-86ba-73e6cc8d1c83
- authority: Yes
- base: 86de2d9ef5c779c94a3096203eb43a59101af392
- summary: Start Claude workers on Paseo in bypassPermissions mode
- status: wanted
- note:
