## Why

The `pi-progress-visibility` delivery changed the Pi extension, but release
`v1.9.0` retained the `v1.5.4` compatibility pin. The compatibility preflight
therefore reports `ready` for an extension that does not contain the newly
released behavior, while installation and upgrade guidance leaves Pi users to
discover a separate required action.

## What Changes

- Make Pi compatibility print one concise human-readable recommendation by
  default: install, upgrade, none, or an honest indeterminate result, with the
  exact command whenever an action is required. Preserve explicit structured
  output for automation.
- After Governance Kit install, upgrade, and `already-current`, check Pi
  compatibility when Pi is available and surface the recommendation without
  mutating the user-level Pi installation.
- Put the Pi extension step in canonical fresh-install and installed-upgrade
  guidance.
- Make release qualification detect changes to the Pi runtime/package surface
  and refuse publication unless the project-required protocol tag and the
  installed extension's self-tag both name the candidate release.
- Correct the stale package binding through the next immutable patch release,
  `v1.9.1`; publication remains a separately approved operation.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `distribution-boundary`: Bind changed Pi package surfaces to the candidate
  release rather than a stale historical tag.
- `openspec-runtime-integration`: Make Pi compatibility results distinguish
  install, upgrade, current, and indeterminate states.
- `release-readiness`: Refuse a release whose changed Pi package is not bound
  consistently to the candidate tag.
- `toolkit-installation`: Surface the applicable Pi extension action after
  installation without performing global mutation.
- `toolkit-upgrade`: Surface the applicable Pi extension action after upgrade
  and `already-current` without performing global mutation.

## Impact

The change affects the Pi compatibility protocol and preflight, one shared
post-operation coordinator hook, release qualification, canonical and
installed setup documentation, and existing focused test owners. It introduces
no separate Pi release channel, no automatic `pi install`, new test family,
publication, or installed-project mutation.

## Evidence and Acceptance Plan

### Automated Evidence 1: Compatibility recommendations

Focused fixtures shall prove absent package → `install`, mismatched tag →
`upgrade`, exact tag → `none`, unavailable Pi → skipped/not applicable, and
unsafe or unreadable state → indeterminate. Default CLI output must be
human-readable, explicit structured output must represent the same result, and
only install/upgrade results may expose an action command.

### Automated Evidence 2: Install and upgrade handoff

One focused shared-hook fixture shall prove that install, upgrade, and
`already-current` outcomes receive the incoming compatibility result, preserve
the verified repository checkpoint, and never execute a Pi package mutation.
It shall not repeat three full installation journeys.

### Automated Evidence 3: Release binding

A release fixture shall reproduce the `v1.9.0` defect by changing a Pi-owned
surface without advancing its compatibility tag and must observe refusal before
tag creation or push. A candidate-bound compatibility contract must pass,
while releases with no Pi runtime/package delta remain unaffected. The protocol
and extension self-tag are the two necessary handshake identities;
documentation and tests shall consume or inspect them rather than own another
version identity.

### Human Acceptance 1: Pi-user setup and upgrade journey

A Pi user follows the canonical install or installed-upgrade entry point,
receives one clear install/upgrade/no-action result without hunting for another
guide, and explicitly runs any recommended user-level Pi command themselves.

### Human Acceptance 2: Corrected published package identity

After separately authorized publication of `v1.9.1`, an older installed Pi
package is reported as requiring upgrade; after the owner runs the disclosed
command, a fresh check reports no action required and loads the progress-
visibility behavior. Publication and live user-level installation are retained
gates and are not authorized by this plan.
